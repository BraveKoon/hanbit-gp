// 계정: 아이디 하나가 Durable Object 하나다. 이메일이나 이름은 받지 않는다.
// 비밀번호 원문은 서버에 오지 않는다. 브라우저가 PBKDF2로 바꾼 값(key)을 받아 소금을 쳐서 한 번 더 바꿔 저장한다.
import { DurableObject } from 'cloudflare:workers';
const DAY = 864e5, LIFE = 180 * DAY, SESS = 12, CORE = 64e3, GHOST = 16e4, GHOSTS = 160, BODY = 3e6;
const ID = /^[a-z0-9_]{4,16}$/, KEY = /^[\w-]{43}$/, GK = /^[a-z0-9]{1,20}:[a-z]{1,12}$/, ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const enc = new TextEncoder(), hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''), rnd = (n) => crypto.getRandomValues(new Uint8Array(n));
const sha = async (t) => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));
const derive = async (key, salt) => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 10000 }, await crypto.subtle.importKey('raw', enc.encode(key), 'PBKDF2', false, ['deriveBits']), 256));
const same = (a, b) => { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const recovery = () => { let s = ''; while (s.length < 16) for (const b of rnd(24)) if (b < 248 && s.length < 16) s += ALPHA[b % 31]; return s; }; // 약 79비트
const plain = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const secret = async (key) => { const salt = hex(rnd(16)); return { salt, hash: await derive(key, salt) }; };

export class Account extends DurableObject {
  async run(act, b) { const f = this['do_' + act]; return f ? f.call(this, b, Date.now()) : { error: 'bad' }; }
  get(k) { return this.ctx.storage.get(k); }
  put(k, v) { return this.ctx.storage.put(k, v); }
  async data() { const g = await this.ctx.storage.list({ prefix: 'g:' }); return { rev: await this.get('rev'), pids: await this.get('pids') || [], core: await this.get('core'), ghosts: Object.fromEntries([...g].map(([k, v]) => [k.slice(2), v])) }; }
  async session(now, only) { const token = hex(rnd(32)), h = await sha(token), L = only ? [] : (await this.get('sess') || []).filter((s) => now - s.at < LIFE); L.push({ h, at: now }); await this.put('sess', L.slice(-SESS)); return token; }
  async who(b, now) { // 로그인 상태 확인. 하루에 한 번만 사용 시각을 고쳐 쓴다
    if (typeof b.token !== 'string' || b.token.length !== 64) return null; const h = await sha(b.token), L = await this.get('sess') || [], s = L.find((x) => same(x.h, h)); if (!s || now - s.at > LIFE) return null;
    if (now - s.at > DAY) { s.at = now; await this.put('sess', L); } return s;
  }
  async check(key, now) { // 비밀번호 확인. 먼저 실패로 세어 두고 맞으면 지운다(동시에 여러 번 찔러도 센다)
    const f = await this.get('fail') || { n: 0, at: 0, until: 0 }; if (f.until > now) return { error: 'slow', wait: Math.ceil((f.until - now) / 1000) };
    const auth = await this.get('auth'); if (auth) { const n = now - f.at > 36e5 ? 1 : f.n + 1; await this.put('fail', { n, at: now, until: n > 5 ? now + Math.min(9e5, 3e4 * 2 ** (n - 6)) : 0 }); }
    const hash = await derive(key, auth?.salt || 'none'); if (!auth || !same(hash, auth.hash)) return { error: 'wrong' }; await this.ctx.storage.delete('fail'); return null;
  }
  async write(b) { // pid는 올리기마다 다른 번호. 답을 못 받은 기기가 나중에 자기 것이 들어갔는지 알아본다.
    // 본문은 게임이 만든 JSON 문자열 그대로 보관한다
    if (typeof b.core !== 'string' || b.core.length > CORE) return false; const G = Object.entries(b.ghosts || {}); if (G.length > GHOSTS || G.some(([k, v]) => !GK.test(k) || typeof v !== 'string' || v.length > GHOST)) return false;
    if (G.length) { const have = await this.ctx.storage.list({ prefix: 'g:' }); if (new Set([...have.keys(), ...G.map(([k]) => 'g:' + k)]).size > GHOSTS) return false; }
    const rev = (await this.get('rev') || 0) + 1; const pids = [...await this.get('pids') || [], String(b.pid || '').slice(0, 20)].slice(-20); await this.ctx.storage.put({ rev, pids, core: b.core, ...Object.fromEntries(G.map(([k, v]) => ['g:' + k, v])) }); return rev;
  }
  async do_signup(b, now) {
    if (!KEY.test(b.key)) return { error: 'bad' }; const code = recovery(), auth = { ...await secret(b.key), code: await sha(code), t: now };
    if (await this.get('auth')) return { error: 'taken' }; const rev = await this.write(b); if (!rev) return { error: 'big' }; await this.put('auth', auth); return { token: await this.session(now, true), rev, code };
  }
  async do_login(b, now) { if (!KEY.test(b.key)) return { error: 'wrong' }; const e = await this.check(b.key, now); return e || { token: await this.session(now), ...await this.data() }; }
  async do_reset(b, now) {
    if (!KEY.test(b.key)) return { error: 'bad' }; const h = await sha(plain(b.code)), code = recovery(), next = { ...await secret(b.key), code: await sha(code) }, auth = await this.get('auth'); if (!auth || !same(h, auth.code)) return { error: 'code' };
    await this.put('auth', { ...auth, ...next }); await this.ctx.storage.delete('fail'); return { token: await this.session(now, true), code, ...await this.data() };
  }
  async do_pull(b, now) { if (!await this.who(b, now)) return { error: 'auth' }; const rev = await this.get('rev'); return rev === b.rev ? { rev } : this.data(); }
  async do_push(b, now) { if (!await this.who(b, now)) return { error: 'auth' }; if (await this.get('rev') !== b.rev) return { error: 'stale', ...await this.data() }; const rev = await this.write(b); return rev ? { rev } : { error: 'big' }; }
  async do_logout(b, now) { const s = await this.who(b, now); if (s) await this.put('sess', (await this.get('sess')).filter((x) => x.h !== s.h)); return { ok: 1 }; }
  async do_password(b, now) { if (!await this.who(b, now)) return { error: 'auth' }; if (!KEY.test(b.next)) return { error: 'bad' }; const e = await this.check(b.key, now); if (e) return e; const n = await secret(b.next); await this.put('auth', { ...await this.get('auth'), ...n }); return { token: await this.session(now, true) }; }
  async do_code(b, now) { if (!await this.who(b, now)) return { error: 'auth' }; const e = await this.check(b.key, now); if (e) return e; const code = recovery(), h = await sha(code); await this.put('auth', { ...await this.get('auth'), code: h }); return { code }; }
  async do_delete(b, now) { if (!await this.who(b, now)) return { error: 'auth' }; const e = await this.check(b.key, now); if (e) return e; await this.ctx.storage.deleteAll(); return { ok: 1 }; }
}

// 같은 곳에서 너무 많이 시도하면 막는다. 학교처럼 여럿이 한 주소를 쓰는 곳을 생각해 넉넉하게 둔다
const CAP = { signup: [40, 36e5], login: [150, 6e5], reset: [30, 6e5] };
export class Gate extends DurableObject {
  async hit(act) { const [max, span] = CAP[act], now = Date.now(); let g = await this.ctx.storage.get(act); if (!g || now - g.t > span) g = { t: now, n: 0 }; if (g.n >= max) return Math.ceil((g.t + span - now) / 1000); g.n++; await this.ctx.storage.put(act, g); if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(now + 36e5); return 0; }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

export async function account(req, env, act, ok) {
  const from = req.headers.get('Origin') || ''; if (!ok(from)) return new Response('forbidden', { status: 403 });
  const H = { 'Access-Control-Allow-Origin': from, Vary: 'Origin', 'Cache-Control': 'no-store', 'Content-Type': 'application/json' }, say = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method !== 'POST') return say({ error: 'bad' }, 405); if (+req.headers.get('Content-Length') > BODY) return say({ error: 'big' }, 413);
  let b; try { const t = await req.text(); if (t.length > BODY) return say({ error: 'big' }, 413); b = JSON.parse(t); } catch { return say({ error: 'bad' }, 400); }
  if (!b || typeof b !== 'object' || !ID.test(b.id)) return say({ error: act === 'login' ? 'wrong' : 'bad' });
  if (CAP[act]) { const ip = (env.DEV && req.headers.get('X-Test-Net')) || req.headers.get('CF-Connecting-IP') || 'local', net = ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip, wait = await env.GATE.get(env.GATE.idFromName(net)).hit(act); if (wait) return say({ error: 'slow', wait }); }
  return say(await env.ACCOUNT.get(env.ACCOUNT.idFromName(b.id)).run(act, b));
}
