// 두 기기에서 따로 쌓인 기록 합치기. base는 마지막으로 서버와 맞춘 상태, mine은 이 기기, theirs는 서버
const num = (x) => (Number.isFinite(x) ? x : 0), eq = (a, b) => JSON.stringify(a) === JSON.stringify(b), uni = (...L) => [...new Set(L.flatMap((x) => x || []))];
const keys = (a, b) => uni(Object.keys(a || {}), Object.keys(b || {})), low = (a, b) => (a > 0 && b > 0 ? Math.min(a, b) : a || b || 0);
const each = (a, b, f) => Object.fromEntries(keys(a, b).map((k) => [k, f(a?.[k], b?.[k], k)]));
const story = (a = {}, b = {}) => ({ ...b, ...a, done: Math.max(num(a.done), num(b.done)), trust: Math.max(num(a.trust), num(b.trust)), seen: uni(a.seen, b.seen), picks: { ...b.picks, ...a.picks }, tries: each(a.tries, b.tries, (x, y) => Math.max(num(x), num(y))) });
function daily(a, b) {
  if (!a || !b) return a || b || null; if (a.k !== b.k) { const t = (d) => d.k.split('-').reduce((s, x) => s * 100 + +x, 0); return t(a) > t(b) ? a : b; }
  return { ...a, q: a.q.map((x) => { const y = b.q.find((z) => z.id === x.id); return y ? { ...x, n: Math.max(x.n, y.n), got: x.got || y.got ? 1 : 0 } : x; }) };
}
// guest: 로그인 전에 이 기기에서 하던 기록을 계정에 보탤 때. 이름과 설정은 계정 것을 쓴다
export function merge(base, mine, theirs, guest) {
  const b = base || {}, sum = (k) => Math.max(0, num(theirs[k]) + num(mine[k]) - num(b[k])), pick = (k) => (guest ? theirs[k] ?? mine[k] : eq(mine[k], b[k]) ? theirs[k] : mine[k]);
  return {
    name: guest ? theirs.name || mine.name : pick('name'), xp: sum('xp'), credits: sum('credits'), livery: pick('livery'), owned: uni(theirs.owned, mine.owned), story: story(mine.story, theirs.story),
    stats: each(mine.stats, theirs.stats, (x, y, k) => (k === 'top' ? Math.max(num(x), num(y)) : Math.max(0, num(y) + num(x) - num(b.stats?.[k])))), feats: { ...theirs.feats, ...mine.feats }, daily: daily(mine.daily, theirs.daily),
    set: guest ? { ...mine.set, ...theirs.set } : each(mine.set, theirs.set, (x, y, k) => (x === undefined || (y !== undefined && eq(x, b.set?.[k])) ? y : x)),
    rec: { best: each(mine.rec?.best, theirs.rec?.best, low), bs: each(mine.rec?.bs, theirs.rec?.bs, (x, y) => (x && y ? x.map((v, i) => low(v, y[i])) : x || y)) },
  };
}
// 고스트는 더 빠른 쪽을 남긴다
export const ghosts = (a, b) => each(a, b, (x, y) => (x && y ? (x.time <= y.time ? x : y) : x || y));
