// 온라인 매치: 모두가 게임 서버(server/)에 붙고, 서버는 방장과 참가자 사이의 메시지를 전달한다.
// 각자 자기 머신을 계산하고, 방장은 AI까지 계산해 모두의 상태를 10Hz로 나눠준다. 서버가 받는 메시지 수가 하루 무료 한도를 정하므로 꼭 필요한 만큼만 보낸다.
import { HW, clamp } from './track.js';
import { TRACKS } from './tracks.js';
import { TEAMS } from './teams.js';
import { HostLink, joinLink } from './link.js';
const VER = 6, MAX = 8, ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const STRIDE = 19, HEAD = 3, RATE = 10, FIELDS = [0, 8, 14, 22];
const rid = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => ABC[b % ABC.length]).join('');
// 상대가 보낸 값은 믿지 않고 형식을 맞춘다
const nick = (v, n = 12) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f<>&"'`]/g, '').trim().slice(0, n) : '') || '드라이버';
const int = (v, a, b, d = a) => (Number.isInteger(v) && v >= a && v <= b ? v : d);
const one = (v, L, d = L[0]) => (L.includes(v) ? v : d);
const num = (v, a, b) => (Number.isFinite(v) ? clamp(v, a, b) : a);
export const cleanRules = (r = {}) => ({ track: one(r.track, TRACKS.map((t) => t.id)), laps: one(r.laps, [2, 3, 5, 10, 15], 3), cond: one(r.cond, ['day', 'sunset', 'night', 'rain', 'mixed']), field: one(r.field, FIELDS, 14), ai: one(r.ai, ['easy', 'normal', 'pro'], 'normal') });
const cleanPlayer = (p) => ({ pid: String(p?.pid || '').slice(0, 8), name: nick(p?.name), team: int(p?.team, 0, TEAMS.length - 1), host: !!p?.host, ping: int(p?.ping, 0, 5000) });
const cleanGrid = (g) => (Array.isArray(g) ? g.slice(0, 22) : []).map((e) => ({ ti: int(e?.ti, 0, TEAMS.length - 1), name: nick(e?.name, 24), code: nick(e?.code, 3), num: int(e?.num, 0, 99), sk: num(e?.sk, .8, 1.1), pid: e?.pid ? String(e.pid).slice(0, 8) : null }));

export class Net {
  constructor(me) { this.me = { name: nick(me.name), team: int(me.team, 0, TEAMS.length - 1) }; this.players = []; this.conns = new Map(); this.rules = cleanRules(); this.seq = 0; this.stage = 'idle'; this.lag = 0; }
  // ----- 방장 -----
  async create(code = rid(5), pub = false) {
    this.link = new HostLink(code, (c) => this.accept(c), () => this.lost()); await this.link.open(); this.host = true; this.code = code; this.pub = pub; this.pid = 'H' + rid(4); this.players = [{ ...this.me, pid: this.pid, host: true, ping: 0 }]; this.stage = 'lobby';
    this.beat = setInterval(() => this.pulse(), 1000); return this;
  }
  accept(c) {
    let pid = null; c.on('data', (d) => {
      if (d instanceof ArrayBuffer) { if (pid) this.fromClient(pid, d); return; } const m = parse(d); if (!m) return;
      if (m.k === 'hi' && !pid) { const why = m.v !== VER ? 'ver' : this.players.length >= MAX ? 'full' : this.stage !== 'lobby' ? 'busy' : ''; if (why) { c.send(JSON.stringify({ k: 'no', why })); setTimeout(() => c.close(), 400); return; } pid = 'P' + rid(4); this.conns.set(pid, { c, seen: performance.now(), lag: .05 }); this.players.push({ pid, name: nick(m.name), team: int(m.team, 0, TEAMS.length - 1), host: false, ping: 0 }); c.send(JSON.stringify({ k: 'ok', pid, code: this.code, pub: this.pub })); this.room(); return; }
      const q = this.conns.get(pid); if (!q) return; q.seen = performance.now();
      if (m.k === 'pong') { const r = performance.now() - num(m.t, 0, 1e12); q.lag = clamp(r / 2000, 0, .4); const p = this.players.find((x) => x.pid === pid); if (p) p.ping = Math.round(clamp(r, 0, 5000)); }
      else if (m.k === 'team') { const p = this.players.find((x) => x.pid === pid); if (p) p.team = int(m.team, 0, TEAMS.length - 1); this.room(); }
      else if (m.k === 'ready' && m.seq === this.seq) { q.ready = true; this.tryGo(); }
      else if (m.k === 'fin') { const i = this.grid?.findIndex((g) => g.pid === pid) ?? -1; if (i >= 0) this.relayFin(i, num(m.t, 0, 1e5), num(m.b, 0, 1e4), int(m.p, 0, 600, 0), int(m.l, 0, 99)); }
    });
    c.on('close', () => { if (pid) this.drop(pid); });
  }
  drop(pid) { const q = this.conns.get(pid); if (!q || this.stage === 'closed') return; this.conns.delete(pid); try { q.c.close(); } catch { /* 이미 닫힘 */ } const p = this.players.find((x) => x.pid === pid); this.players = this.players.filter((x) => x.pid !== pid); this.all({ k: 'left', pid, name: p?.name }); this.onLeft?.(pid, p?.name || ''); this.room(); this.tryGo(); }
  pulse() { const n = performance.now(); if (n - (this.beatAt || n) > 3000) for (const q of this.conns.values()) q.seen = n; this.beatAt = n; // 화면이 꺼졌다 돌아온 사이의 침묵은 세지 않는다
    const idle = this.stage === 'lobby', due = n - (this.pingAt || 0) > (idle ? 10000 : 3000); if (due) this.pingAt = n; for (const [pid, q] of this.conns) { if (n - q.seen > (idle ? 35000 : 12000)) { this.drop(pid); continue; } if (due) q.c.send(JSON.stringify({ k: 'ping', t: n })); } if (!idle) return; const had = this.auto; this.auto = this.pub && this.players.length > 1 ? (this.auto ?? 31) - 1 : undefined; if (this.auto === 0) { this.auto = undefined; this.start(); } else if (this.auto !== undefined || had !== undefined || due) this.room(); } // 공개 방은 두 명부터 30초 뒤 자동 출발
  all(m) { const s = JSON.stringify(m); for (const q of this.conns.values()) if (q.c.open) q.c.send(s); }
  room() { this.all({ k: 'room', players: this.players, rules: this.rules, stage: this.stage, auto: this.auto }); this.onRoom?.(); }
  setRules(r) { this.rules = cleanRules({ ...this.rules, ...r }); this.room(); }
  start() { // 사람은 무작위로 앞쪽 절반에 섞고 나머지는 AI
    const used = {}, hum = this.players.map((p) => { const s = used[p.team] = (used[p.team] ?? -1) + 1, d = TEAMS[p.team].d[s % 2]; return { ti: p.team, name: p.name, num: d[2], pid: p.pid, sk: 1 }; }), bots = []; TEAMS.forEach((t, i) => t.d.forEach((d, j) => { if ((used[i] ?? -1) < j) bots.push({ ti: i, name: d[0], code: d[1], num: d[2], pid: null, sk: t.pace * (1 - j * .003) }); }));
    hum.forEach((h) => { const a = h.name.replace(/[^A-Za-z0-9]/g, ''); h.code = a.length > 1 ? a.slice(0, 3).toUpperCase() : h.name.slice(0, 2); }); bots.sort((a, b) => b.sk - a.sk); const n = Math.max(0, Math.min(this.rules.field, 20) - hum.length), grid = bots.slice(0, n); hum.sort(() => Math.random() - .5); hum.forEach((h, i) => grid.splice(Math.min(grid.length, Math.round(n * .35) + i), 0, h));
    this.grid = grid; this.seq++; this.stage = 'load'; this.hold = .4 + Math.random() * 1.7; this.seed = Math.random() * 1e6 | 0; this.pingAt = 0; this.selfReady = false; for (const q of this.conns.values()) q.ready = false; this.all({ k: 'load', seq: this.seq, seed: this.seed, grid, rules: this.rules }); this.onLoad?.(this.cfg()); clearTimeout(this.goT); this.goT = setTimeout(() => this.tryGo(true), 30000);
  }
  cfg() { return { mode: 'online', track: this.rules.track, laps: this.rules.laps, cond: this.rules.cond, seed: this.seed, level: this.level, aiK: { easy: .87, normal: .925, pro: .985 }[this.rules.ai] / { easy: .87, normal: .925, pro: .985 }[this.level], grid: this.grid, pid: this.pid }; }
  tryGo(force) { if (!this.host || this.stage !== 'load' || !(this.selfReady && (force || [...this.conns.values()].every((q) => q.ready)))) return; clearTimeout(this.goT); this.stage = 'race'; for (const q of this.conns.values()) q.c.send(JSON.stringify({ k: 'go', hold: this.hold, lag: q.lag })); this.onGo?.(0); }
  fromClient(pid, buf) { const q = this.conns.get(pid), a = floats(buf); if (!q || !a || !this.grid) return; q.seen = performance.now(); const i = this.grid.findIndex((g) => g.pid === pid); if (a.length < HEAD + STRIDE || a[HEAD] !== i || !(a[1] > (q.ts ?? -1) || a[1] < 1)) return; q.ts = a[1]; this.onState?.(a.slice(0, HEAD + STRIDE), q.lag); }
  relayFin(i, t, b, p, l) { this.all({ k: 'fin', i, t, b, p, l }); this.onFin?.(i, t, b, p, l); }
  // ----- 참가자 -----
  async join(code, onStep = () => { }) {
    this.code = code; const c = this.up = await joinLink(code, onStep && (() => onStep('away')), () => this.stage === 'closed'); return new Promise((ok, no) => {
      const to = setTimeout(() => fail('server'), 12000), fail = (w) => { clearTimeout(to); this.close(); no(new Error(w)); }; c.on('close', () => { if (this.stage === 'idle') fail('none'); else this.lost(); }); this.seen = performance.now();
      c.on('data', (d) => {
        this.seen = performance.now(); if (d instanceof ArrayBuffer) { const a = floats(d); if (a && (a[1] > (this.ts ?? -1) || a[1] < 1)) { this.ts = a[1]; this.onState?.(a, this.lag); } return; } const m = parse(d); if (!m) return;
        if (m.k === 'no') fail(m.why); else if (m.k === 'ok') { clearTimeout(to); this.pid = String(m.pid); this.pub = !!m.pub; this.stage = 'lobby'; this.beat = setInterval(() => { if (this.far !== 'lobby' && performance.now() - this.seen > 20000) this.lost(); }, 1000); ok(this); }
        else if (m.k === 'ping') c.send(JSON.stringify({ k: 'pong', t: m.t })); else if (m.k === 'room') { this.players = (Array.isArray(m.players) ? m.players : []).slice(0, MAX).map(cleanPlayer); this.rules = cleanRules(m.rules); this.auto = Number.isInteger(m.auto) ? clamp(m.auto, 0, 60) : undefined; this.far = m.stage; this.onRoom?.(); }
        else if (m.k === 'load') { this.seq = m.seq; this.seed = int(m.seed, 0, 1e6); this.rules = cleanRules(m.rules); this.grid = cleanGrid(m.grid); this.ts = -1; this.goAt = 0; if (this.grid.some((g) => g.pid === this.pid)) this.onLoad?.(this.cfg()); }
        else if (m.k === 'go') { this.hold = num(m.hold, .2, 3); this.lag = num(m.lag, 0, .4); this.goAt = performance.now(); this.onGo?.(this.lag); } else if (m.k === 'fin') this.onFin?.(int(m.i, 0, 19), num(m.t, 0, 1e5), num(m.b, 0, 1e4), int(m.p, 0, 600, 0), int(m.l, 0, 99)); else if (m.k === 'left') this.onLeft?.(String(m.pid), nick(m.name));
      });
      c.send(JSON.stringify({ k: 'hi', v: VER, ...this.me }));
    });
  }
  lost() { if (this.stage === 'closed' || this.stage === 'idle') return; this.close(); this.onLost?.(); }
  // ----- 공통 -----
  setTeam(t) { this.me.team = t; if (this.host) { this.players[0].team = t; this.room(); } else if (this.up?.open) this.up.send(JSON.stringify({ k: 'team', team: t })); }
  ready() { if (this.host) { this.selfReady = true; this.tryGo(); } else this.up?.send(JSON.stringify({ k: 'ready', seq: this.seq })); }
  back() { if (this.host && this.stage !== 'lobby') { this.stage = 'lobby'; this.room(); } }
  state(a) { if (!this.host) this.up?.send(a.buffer); else if (this.conns.size) this.link.cast(a.buffer); }
  fin(e) { const b = e.best || 0; if (this.host) this.all({ k: 'fin', i: e.id, t: e.fin, b, p: e.pen, l: e.lap }); else if (e.me) this.up?.send(JSON.stringify({ k: 'fin', t: e.fin, b, p: e.pen, l: e.lap })); }
  close() { this.stage = 'closed'; clearInterval(this.beat); clearTimeout(this.goT); this.link?.close(); this.up?.close(); }
}
const parse = (d) => { if (typeof d !== 'string' || d.length > 20000) return null; try { const m = JSON.parse(d); return m && typeof m === 'object' ? m : null; } catch { return null; } };
const floats = (b) => { if (b.byteLength % 4 || b.byteLength > 4 * (HEAD + 22 * STRIDE)) return null; const a = new Float32Array(b); for (const v of a) if (!Number.isFinite(v)) return null; return a[0] === 1 ? a : null; };

// 아무나 들어오는 공개 방: 정해진 이름 몇 개를 차례로 두드려 보고, 비어 있으면 그 이름으로 방을 연다
export async function quickMatch(me) {
  for (let i = 1; i <= 6; i++) { const n = new Net(me); try { return await n.join('PUB' + i, null); } catch (e) { if (e.message === 'none') { const h = new Net(me); try { return await h.create('PUB' + i, true); } catch (x) { h.close(); if (x.message !== 'taken') throw x; } } else if (!['full', 'busy', 'ver', 'taken', 'away'].includes(e.message)) throw e; } }
  throw new Error('full');
}

// ---------- 머신 상태 묶기 ----------
export function packCar(e, a, k) { const c = e.car; a.set([e.id, c.x, c.z, c.psi, c.vx, c.vy, c.r, c.steer, c.thr, c.brk, c.rpm, c.gear, (c.drs ? 1 : 0) | (c.ersOn ? 2 : 0) | (c.lock > .3 ? 4 : 0) | (c.rev ? 8 : 0), e.lap, e.lapT, c.dmg, c.ty | (c.lane ? 8 : 0) | (c.jack ? 16 : 0) | (c.dead ? 32 : 0) | (c.off & 127) << 6 | (c.flat[0] | c.flat[1] << 1 | c.flat[2] << 2 | c.flat[3] << 3) << 13, c.wear, e.pen], k); }
export function applyCar(e, a, k, lag, T) {
  const c = e.car, n = e.net, psi = a[k + 3], s = Math.sin(psi), q = Math.cos(psi), vx = clamp(a[k + 4], -40, 110), vy = clamp(a[k + 5], -40, 40), t = Math.min(.25, lag + .02), x = a[k + 1] + (-s * vx - q * vy) * t, z = a[k + 2] + (-q * vx + s * vy) * t;
  c.vx = vx; c.vy = vy; c.r = clamp(a[k + 6], -4, 4); c.steer = clamp(a[k + 7], -.4, .4); c.thr = clamp(a[k + 8], 0, 1); c.brk = clamp(a[k + 9], 0, 1); c.rpm = clamp(a[k + 10], 0, 13000); c.gear = clamp(Math.round(a[k + 11]), 1, 8); const f = a[k + 12] | 0; c.drs = !!(f & 1); c.ersOn = !!(f & 2); c.lock = f & 4 ? .6 : 0; c.rev = !!(f & 8); c.dmg = clamp(a[k + 15], 0, 1);
  const b = clamp(a[k + 16] | 0, 0, 131071); c.ty = Math.min(4, b & 7); c.lane = b >> 3 & 1; c.jack = b >> 4 & 1; if (b & 32) c.dead = true; c.off = b >> 6 & 127; for (let i = 0; i < 4; i++) { c.flat[i] = b >> 13 + i & 1; c.su[i] = c.off >> 3 + i & 1; } c.fw[0] = c.off & 1; c.fw[1] = c.off >> 1 & 1; c.rw = c.off >> 2 & 1; c.wear = clamp(a[k + 17], 0, 1); c.tw.fill(c.wear); if (!e.fin) e.pen = clamp(Math.round(a[k + 18]), 0, 600); // 타이어, 피트, 파손
  const lap = clamp(Math.round(a[k + 13]), -1, 99); if (!e.fin && e.lap !== lap) e.lap = lap; if (!e.fin) e.lapT = Math.max(0, a[k + 14]);
  let dp = psi + c.r * t - c.psi; dp = Math.atan2(Math.sin(dp), Math.cos(dp)); const ex = x - c.x, ez = z - c.z; if (ex * ex + ez * ez > 200 || Math.abs(dp) > 1) { c.x = x; c.z = z; c.psi = psi; n.ex = n.ez = n.ep = 0; T.project(c.x, c.z, -1, c.p); } else { n.ex = ex; n.ez = ez; n.ep = dp; } n.at = performance.now();
}
export function moveRemote(e, dt, T) {
  const c = e.car, n = e.net, stale = n.at ? performance.now() - n.at > 1200 : false; if (stale) { c.vx *= 1 - dt * 2; c.vy *= 1 - dt * 2; } const w = c.worldV(), k = Math.min(1, dt * 9); c.x += w.x * dt + n.ex * k; c.z += w.z * dt + n.ez * k; c.psi += c.r * dt + n.ep * k; n.ex *= 1 - k; n.ez *= 1 - k; n.ep *= 1 - k;
  T.project(c.x, c.z, c.p.i, c.p); const s = T.surface(c.p, c.p.d); c.surf.fill(s); c.ax = c.thr * 8 - c.brk * 30; c.ay = c.vx * c.r; void HW;
}
