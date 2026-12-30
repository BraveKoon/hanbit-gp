// 플레이어 저장 데이터: 설정, 기록, 레벨, 크레딧, 퀘스트, 스토리 진행
import { DAILY, FEATS, STEP } from './quests.js';
const KEY = 'hanbit-gp-1', KEY2 = 'hanbit-gp-2', AK = 'hanbit-gp-acct', LS = globalThis.localStorage, SS = globalThis.sessionStorage;
const read = (k, box = LS) => { try { return JSON.parse(box?.getItem(k) || 'null'); } catch { return null; } };
const OWN = ['gfx', 'vol', 'school']; // 기기마다 다른 설정이라 계정에 올리지 않는다
// 첫 버전의 기록은 에이펙스 파크 기록으로 옮긴다
const mig = (old) => { const o = (m) => Object.fromEntries(Object.entries(m || {}).map(([k, v]) => ['hanbit:' + k, v])); return { best: o(old.best), bs: o(old.bs), ghost: old.ghost?.d ? { ['hanbit:' + old.ghost.cond]: { ...old.ghost, at: 0 } } : {} }; };
const make = (p = {}, old = {}) => ({
  name: '', xp: 0, credits: 0, livery: 'team', owned: ['team'], story: { done: 0, trust: 0, seen: [] }, stats: {}, feats: {}, daily: null, ...p,
  set: { track: 'melbourne', laps: 3, level: 'normal', cond: 'day', gfx: 'auto', team: 0, vol: .8, field: 20, tyre: 'auto', quali: 0, school: 'off', ...old.set, ...p.set }, rec: p.rec || mig(old),
});
// 로그인한 상태는 한 덩어리(AK)로 저장한다: 아이디, 접속 열쇠, 마지막으로 서버와 맞춘 상태(base), 기록(p)
const box = [SS, LS].find((b) => read(AK, b)?.p), saved = box && read(AK, box);
export const hooks = { save: null }, acct = { key: AK, cur: saved ? { id: saved.id, token: saved.token, keep: box === LS, base: saved.base } : null, drop() { acct.cur = null; for (const b of [SS, LS]) try { b?.removeItem(AK); } catch { /* 저장소 없음 */ } } };
const local = () => make(read(KEY2) || {}, read(KEY) || {});
export const profile = saved ? make(saved.p) : local(); delete profile.set.mode;
const store = (put) => { try { put(); return true; } catch { // 저장 공간이 부족하면 가장 오래된 고스트부터 버린다
  const g = Object.entries(profile.rec.ghost || {}).sort((a, b) => (a[1].at || 0) - (b[1].at || 0))[0]; if (!g) return false; delete profile.rec.ghost[g[0]]; return store(put); } };
export function writeAcct() { const c = acct.cur, b = c.keep ? LS : SS; if (!store(() => b.setItem(AK, JSON.stringify({ id: c.id, token: c.token, base: c.base, p: profile })))) return false; try { (c.keep ? SS : LS)?.removeItem(AK); } catch { /* 저장소 없음 */ } return true; }
export function saveProfile() { if (acct.cur) writeAcct(); else store(() => LS?.setItem(KEY2, JSON.stringify(profile))); hooks.save?.(); }
const sorted = (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((x) => [x, v[x]])) : v); // 순서가 달라서 바뀐 것처럼 보이지 않게
// 계정에 올리는 내용. 고스트는 커서 따로 올린다
export const core = () => { const { set, rec, ...p } = profile; return JSON.stringify({ ...p, set: Object.fromEntries(Object.entries(set).filter(([k]) => !OWN.includes(k))), rec: { best: rec.best || {}, bs: rec.bs || {} } }, sorted); };
export const tidy = (d) => { const o = d && typeof d === 'object' ? d : {}; for (const k of ['xp', 'credits']) o[k] = Math.max(0, +o[k] || 0); o.name = String(o.name || '').replace(/[<>&"'`]/g, '').slice(0, 12); return o; };
// 다른 기록으로 갈아 끼운다. 다른 파일이 profile과 profile.set을 쥐고 있으므로 알맹이만 바꾼다
export function load(p) { const own = Object.fromEntries(OWN.map((k) => [k, profile.set[k]])), n = make(p), set = profile.set; for (const k in profile) if (k !== 'set') delete profile[k]; for (const k in set) delete set[k]; Object.assign(set, n.set, own); Object.assign(profile, { ...n, set }); }
export const guest = { some: () => { const p = acct.cur ? local() : profile; return p.xp > 0 || p.story.done > 0 || Object.values(p.rec.best || {}).some(Boolean); }, back: () => load(local()) };
export const forget = () => { for (const k of [KEY, KEY2]) LS?.removeItem(k); };
export const recKey = (track, cond) => track + ':' + cond;

// 레벨 n -> n+1 에 필요한 경험치
export const need = (n) => 400 + n * 120;
export function level(xp = profile.xp) { let n = 1; while (xp >= need(n)) { xp -= need(n); n++; } return { n, xp, need: need(n) }; }
export function addXp(xp, cr = 0) { const a = level().n; profile.xp += xp; profile.credits += cr; saveProfile(); const b = level().n; return b > a ? b : 0; }

// ---------- 리버리 ----------
export const LIVERIES = [
  { id: 'team', name: '팀 기본', cost: 0 },
  { id: 'gold', name: '골드 러시', cost: 900, c1: '#c9962b', c2: '#14110b', c3: '#fff2c4', pat: 1, ui: '#e3b04a' },
  { id: 'mint', name: '민트 스플릿', cost: 600, c1: '#8fe3cf', c2: '#17323a', c3: '#ff5c7a', pat: 0, ui: '#7fe0c8' },
  { id: 'heat', name: '히트맵', cost: 1200, c1: '#ff5a1f', c2: '#3b0a57', c3: '#ffd23a', pat: 2, ui: '#ff7a3c' },
  { id: 'dancheong', name: '단청', cost: 1600, c1: '#0f6b5c', c2: '#b3261e', c3: '#f2b632', pat: 2, ui: '#27a58f' },
  { id: 'ink', name: '수묵', cost: 1600, c1: '#e9e6de', c2: '#1b1b1d', c3: '#b3261e', pat: 1, ui: '#e4dfd2' },
  { id: 'night', name: '해무만 네온', level: 6, c1: '#12122b', c2: '#ff2d8a', c3: '#22e6ff', pat: 1, ui: '#ff4d9d' },
  { id: 'champ', name: '챔피언 화이트', story: 1, c1: '#f7f7f4', c2: '#c9a24a', c3: '#0d1f4d', pat: 0, ui: '#e9d9a8' },
];
export function liveryState(l) { if (l.id === 'team' || profile.owned.includes(l.id)) return 'own'; if (l.level) return level().n >= l.level ? 'own' : 'lock'; if (l.story) return profile.story.done >= 8 ? 'own' : 'lock'; return profile.credits >= l.cost ? 'buy' : 'poor'; }
export function buyLivery(id) { const l = LIVERIES.find((x) => x.id === id); if (!l || liveryState(l) !== 'buy') return false; profile.credits -= l.cost; profile.owned.push(id); saveProfile(); return true; }
export function liveryOf(team, id, any) { const l = LIVERIES.find((x) => x.id === id); return !l || l.id === 'team' || (!any && liveryState(l) !== 'own') ? team : { ...team, c1: l.c1, c2: l.c2, c3: l.c3, pat: l.pat, ui: l.ui }; }

// ---------- 퀘스트 ----------
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export function daily(now = new Date()) { // 날짜로 정해지는 오늘의 퀘스트 3개
  const k = dayKey(now); if (profile.daily?.k !== k) { let h = 2166136261; for (const c of k) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const pool = [...DAILY.keys()], ids = []; while (ids.length < 3) { h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0; const i = pool.splice(h % pool.length, 1)[0]; if (!ids.some((j) => DAILY[j].stat === DAILY[i].stat)) ids.push(i); } profile.daily = { k, q: ids.map((i) => ({ id: DAILY[i].id, n: 0, got: 0 })) }; saveProfile(); }
  return profile.daily.q.map((s) => ({ ...DAILY.find((d) => d.id === s.id), s })).filter((q) => q.stat);
}
export const feats = () => FEATS.map((f) => ({ ...f, s: { n: Math.min(f.n, f.val ? f.val(profile, level().n) : profile.stats[f.stat] || 0), got: profile.feats[f.id] || 0 } }));
export const claimable = () => [...daily(), ...feats()].filter((q) => !q.s.got && q.s.n >= q.n).length;
// 경기 통계 e를 모든 퀘스트에 반영하고, 이번에 새로 끝난 퀘스트를 돌려준다
export function questEvents(e) {
  const done = [], before = new Set(feats().filter((f) => f.s.n >= f.n).map((f) => f.id)), inc = {}, max = new Set(['top']);
  for (const [k, f] of Object.entries(STEP)) { const v = f(e); if (v) inc[k] = v; }
  const add = (cur, k) => (max.has(k) ? Math.max(cur, inc[k] || 0) : cur + (inc[k] || 0));
  for (const q of daily()) { const was = q.s.n >= q.n, s = profile.daily.q.find((x) => x.id === q.id); s.n = Math.min(q.n, add(s.n, q.stat)); if (!was && s.n >= q.n) done.push(q); }
  for (const k in inc) profile.stats[k] = add(profile.stats[k] || 0, k);
  for (const f of feats()) if (f.s.n >= f.n && !before.has(f.id)) done.push(f);
  saveProfile(); return done;
}
export function claim(id) {
  const q = [...daily(), ...feats()].find((x) => x.id === id); if (!q || q.s.got || q.s.n < q.n) return null;
  const s = profile.daily.q.find((x) => x.id === id); if (s) s.got = 1; else profile.feats[id] = 1; const lv = addXp(q.xp, q.cr); return { q, lv };
}
