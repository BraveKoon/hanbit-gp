// 계정: 로그인, 그리고 기록을 서버와 맞추기. 로그인하지 않으면 지금까지처럼 이 기기에만 저장한다
import { profile, acct, hooks, core, load, guest, forget, writeAcct, tidy } from './profile.js';
import { merge, ghosts } from './merge.js'; import { squeeze } from './ghost.js';
import { server } from './link.js';
const enc = new TextEncoder();
export const ID = /^[a-z0-9_]{4,16}$/, status = { s: acct.cur ? (acct.cur.token ? 'wait' : 'auth') : 'none' }; // none, wait, ok, off, auth
let idle = () => true, changed = () => { }, timer = 0, busy = null, seen = 0;

async function call(act, b, quick) {
  if (!server.url) throw new Error('off'); const c = new AbortController(), to = setTimeout(() => c.abort(), 15000);
  try { const r = await fetch(`${server.url.replace(/^ws/, 'http')}/a/${act}`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b), keepalive: !!quick, signal: c.signal }); return await r.json(); } catch { throw new Error('server'); } finally { clearTimeout(to); }
}
const ask = async (act, b) => { const r = await call(act, b); if (r.error) throw Object.assign(new Error(r.error), { wait: r.wait }); return r; };
// 비밀번호는 이 기기에서 풀기 어려운 값으로 바꾼 뒤에만 보낸다
async function lock(id, pw) { const k = await crypto.subtle.importKey('raw', enc.encode(pw.normalize('NFC')), 'PBKDF2', false, ['deriveBits']), b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('hanbit-gp:' + id), iterations: 600000 }, k, 256)); return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }

const times = () => Object.fromEntries(Object.entries(profile.rec.ghost || {}).map(([k, g]) => [k, g.time]));
const pack = (all) => { const g = {}, gt = all ? {} : acct.cur?.base.gt || {}; for (const [k, v] of Object.entries(profile.rec.ghost || {})) if (v.time !== gt[k]) g[k] = JSON.stringify(squeeze(v)); return { core: core(), ghosts: g }; };
export const dirty = () => { const c = acct.cur; if (!c) return false; const p = pack(); return p.core !== c.base.core || Object.keys(p.ghosts).length > 0; };
const read = (r) => ({ core: tidy(JSON.parse(r.core)), ghosts: Object.fromEntries(Object.entries(r.ghosts || {}).map(([k, v]) => [k, JSON.parse(v)])) });
const setBase = (rev, c, gt) => { acct.cur.base = { rev, core: c, gt, pend: [] }; };
// 올리기 전에 무엇을 올리는지 적어 둔다. 답을 못 받아도 다음에 서버의 번호와 견줘 같은 기록을 두 번 더하지 않는다
const note = (c) => { const pid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-6); acct.cur.base.pend = [...acct.cur.base.pend || [], { pid, core: c }].slice(-4); writeAcct(); return pid; };
const mark = (s) => { if (status.s === s) return; status.s = s; changed(false); };

// 서버에서 받은 기록을 이 기기 것과 합쳐 화면에 반영한다
function take(r, how) {
  const t = read(r), c = acct.cur, sent = c.base.pend?.find((x) => r.pids?.includes(x.pid)), last = sent?.core || c.base.core, b = last ? JSON.parse(last) : null, mine = JSON.parse(core()), g = profile.rec.ghost;
  const next = how === 'fresh' ? t.core : merge(how === 'guest' ? null : b, mine, t.core, how === 'guest'); next.rec = { best: {}, bs: {}, ...next.rec, ghost: how === 'fresh' ? t.ghosts : ghosts(g, t.ghosts) };
  load(next); setBase(r.rev, how === 'fresh' ? core() : r.core, Object.fromEntries(Object.entries(t.ghosts).map(([k, v]) => [k, v.time]))); writeAcct(); changed(true);
}
export function sync(force) { return (busy ||= run(force).finally(() => { busy = null; })); }
async function run(force) {
  clearTimeout(timer); if (!acct.cur || !acct.cur.token) return; if (!force && !idle()) { later(4000); return; }
  try {
    for (let i = 0; i < 4; i++) {
      const c = acct.cur, id = { id: c.id, token: c.token, rev: c.base.rev }, d = dirty(), p = d && pack(), gt = times(); if (d) p.pid = note(p.core); const r = await call(d ? 'push' : 'pull', { ...id, ...p }); if (acct.cur !== c) return; seen = Date.now();
      if (r.error === 'auth') { c.token = ''; writeAcct(); mark('auth'); return; } if (r.error && r.error !== 'stale') { mark('off'); later(6e5); return; }
      if (r.core) { if (!force && !idle()) { later(4000); return; } take(r); if (dirty()) continue; } else if (d) { setBase(r.rev, p.core, gt); writeAcct(); if (dirty()) { later(4000); } }
      mark('ok'); return;
    }
    later(5000);
  } catch { mark('off'); later(30000); }
}
const later = (t) => { clearTimeout(timer); timer = setTimeout(() => sync(), t); };
const size = (o) => enc.encode(JSON.stringify(o)).length;
const flush = () => { if (!acct.cur?.token || !dirty()) return; const c = acct.cur, all = pack(), p = { core: all.core, ghosts: {} }, rev = c.base.rev, now = times(), gt = { ...c.base.gt }; let left = 60000 - size(p); // 브라우저가 닫히는 창에 허락하는 양은 64KB. 작은 고스트부터 들어가는 만큼 담는다
  for (const [k, v] of Object.entries(all.ghosts).sort((a, b) => a[1].length - b[1].length)) { left -= size({ [k]: v }); if (left < 0) break; p.ghosts[k] = v; gt[k] = now[k]; }
  p.pid = note(p.core); call('push', { id: c.id, token: c.token, rev, ...p }, true).then((r) => { if (r.rev && !r.error && acct.cur === c && c.base.rev === rev) { setBase(r.rev, p.core, gt); writeAcct(); if (dirty()) later(2000); else mark('ok'); } }).catch(() => { }); }; // 창이 닫힐 때. 못 보낸 것은 다음에 열 때 보낸다

function enter(id, token, keep) { acct.cur = { id, token, keep, base: { rev: 0, core: '', gt: {} } }; }
export const hasGuest = () => guest.some();
export async function signup(id, pw, keep) { // 지금까지 이 기기에서 하던 기록이 계정으로 옮겨 간다
  const p = pack(true), gt = times(), r = await ask('signup', { id, key: await lock(id, pw), ...p }); enter(id, r.token, keep); setBase(r.rev, p.core, gt); if (writeAcct()) forget(); mark('ok'); changed(true); return r.code;
}
export async function login(id, pw, keep, join) { return into(id, await ask('login', { id, key: await lock(id, pw) }), keep, join); }
export async function reset(id, code, pw, keep, join) { const r = await ask('reset', { id, code, key: await lock(id, pw) }); await into(id, r, keep, join); return r.code; }
async function into(id, r, keep, join) {
  const back = acct.cur?.id === id; if (back) { acct.cur.token = r.token; acct.cur.keep = keep; take(r); } else { const twin = r.core === core(), mix = !acct.cur && !twin && guest.some() && await join(); enter(id, r.token, keep); take(r, mix ? 'guest' : 'fresh'); if (mix) { status.s = 'wait'; await sync(true); if (status.s === 'ok') forget(); } else if (twin) forget(); }
  writeAcct(); if (status.s !== 'off') status.s = 'ok'; seen = Date.now(); changed(true); if (dirty()) later(500);
}
export async function logout(sure) { // 아직 못 올린 기록이 있으면 먼저 올리고, 안 되면 물어본다
  const c = acct.cur; if (!c) return true; if (!sure && dirty()) { if (busy) await busy; await sync(true); if (dirty()) return false; }
  if (c.token) call('logout', { id: c.id, token: c.token }, true).catch(() => { }); leave(); return true;
}
function leave() { clearTimeout(timer); acct.drop(); guest.back(); status.s = 'none'; changed(true); }
const me = async (pw) => ({ id: acct.cur.id, token: acct.cur.token, key: await lock(acct.cur.id, pw) });
export async function password(pw, next) { const r = await ask('password', { ...await me(pw), next: await lock(acct.cur.id, next) }); acct.cur.token = r.token; writeAcct(); }
export const newCode = async (pw) => (await ask('code', await me(pw))).code;
export async function remove(pw) { await ask('delete', await me(pw)); leave(); }

export function initAccount(o) {
  idle = o.idle; changed = o.changed; hooks.save = () => { if (!acct.cur) return; if (!dirty()) return; if (status.s === 'ok') mark('wait'); later(4000); };
  addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); else if (acct.cur && Date.now() - seen > 20000) sync(); });
  addEventListener('online', () => sync()); addEventListener('storage', (e) => { if (e.key === acct.key && idle() && !!e.newValue !== !!acct.cur) location.reload(); }); // 다른 탭에서 로그인하거나 로그아웃했을 때
  if (acct.cur?.token) sync();
}
