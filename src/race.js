// 경기 규칙과 진행: 피트스톱, 타이어 전략, 가상 세이프티카, 청색기, 접촉 페널티, 변하는 날씨. 화면과 무관해서 Node에서도 돈다
import { HW, clamp } from './track.js';
import { P, last } from './physics.js';
import { climate, tickClimate, roadGrip, airK } from './climate.js';
import { specOf } from './specs.js';
import { bestTyre, wetGrip, lifeLaps, isRain } from './tyres.js';
export const LIMIT = 80 / 3.6; // 피트레인 제한 속도
export const isGP = (laps) => laps >= 5 && laps < 900; // 5랩부터 그랑프리 규칙, 그 아래는 스프린트
export const points = (laps) => (isGP(laps) ? [25, 18, 15, 12, 10, 8, 6, 4, 2, 1] : [8, 7, 6, 5, 4, 3, 2, 1]);
export const usedBoth = (e) => e.used > 7 || [1, 2, 4].filter((b) => e.used & b).length > 1; // 비 타이어를 썼으면 의무 교체 면제
const sm = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

export function makeRace(T, set, laps, wet = 0, o = {}) { return { T, set, laps, wet, rain: wet, gp: isGP(laps), vsc: 0, lock: -1, on: true, ...o }; }
export function initCar(e, R, ty) { e.used = 1 << ty; e.stops = 0; e.pit = { st: 0, ty, t: 0, I: { thr: 0, brk: 0, raw: 0, ers: false } }; e.car.fit(ty); e.car.temp = 84; e.car.life = lifeLaps(ty, R.laps); e.car.wet = R.wet; }

// ---------- 날씨 ----------
// [경기 진행 비율, 노면 물기, 빗줄기]
const SKY = [
  [[0, 0, 0], [.26, 0, .15], [.34, .22, .6], [.46, .6, .85], [.7, .92, 1], [1, .85, .7]],
  [[0, .6, .55], [.18, .55, .3], [.34, .38, 0], [.52, .12, 0], [.66, 0, 0], [1, 0, 0]],
  [[0, 0, 0], [.18, 0, .2], [.28, .3, .7], [.42, .58, .7], [.55, .5, .1], [.72, .14, 0], [.84, 0, 0], [1, 0, 0]],
];
// 기온, 습도, 노면 온도를 한 걸음 진행하고 모든 차에 알린다. dt가 0이면 시작값으로 맞춘다
export function tickAir(R, all, dt) { const K = R.K; R.kt = (R.kt || 0) + dt; if (dt && R.kt < .25) return; tickClimate(K, clamp((R.time || 0) / (R.dur || 300), 0, 1), R.wet, R.rain, dt ? R.kt : 0); R.kt = 0; const g = roadGrip(K), a = airK(K); for (const e of all) e.car.env(K, g, a); }
export const setAir = (R, id, cond, seed) => { R.K = climate(id, cond, seed); return R; };
export const fitSpec = (e, id) => { e.car.sp = specOf(id); };
export function weather(R, t) { const L = SKY[R.seed % 3], u = clamp(t / R.dur + (rnd(R.seed) - .5) * .08, 0, 1); let i = 0; while (i < L.length - 2 && L[i + 1][0] < u) i++; const a = L[i], b = L[i + 1], f = clamp((u - a[0]) / (b[0] - a[0]), 0, 1); R.wet = a[1] + (b[1] - a[1]) * f; R.rain = a[2] + (b[2] - a[2]) * f; }

// ---------- AI 전략 ----------
export function startTyre(R, i) { if (R.wet > .1) return bestTyre(R.wet, 1, R.laps); if (!R.gp) return rnd(i + 3) < .75 ? 0 : 1; const q = rnd(i + 1.3); return q < .5 ? 1 : q < .82 ? 0 : 2; }
export function plan(e, R) { const u = [.40, .54, .68][e.car.ty] ?? .5; e.plan = R.gp ? clamp(Math.round(R.laps * u - 1 + (rnd(e.id * 3.1 + R.laps) - .5) * Math.max(1, R.laps * .16)), 1, R.laps - 2) : 99; }
// 이번 랩에 들어갈지 정한다. 추천할 타이어 번호, 아니면 -1
export function advise(e, R) {
  const c = e.car, left = R.laps - e.lap - 1; if (left < 1) return -1; const need = R.gp && !usedBoth(e), dry = R.wet < .19, best = bestTyre(R.wet, left, R.laps, need && dry && !isRain(c.ty) ? c.ty : -1);
  if (c.flat.some((f) => f) || c.fw[0] + c.fw[1] > .75 || c.rw > .7) return best;
  if (best !== c.ty && (isRain(best) || isRain(c.ty)) && wetGrip(best, R.wet) - wetGrip(c.ty, R.wet) > .05) return best;
  if (c.wear > .74 && left >= 2) return best; if (need && dry && (left === 1 || e.lap >= e.plan || (R.vsc > 2 && c.wear > .25) || c.wear > .66)) return best; return -1;
}

// ---------- 피트레인 자동 주행 ----------
export function pitPath(T, s, box) { const Q = T.pit, r = T.rel(s), m = Q.mid(r) / -Q.lane, L = T.line.dAt(s); let K = Q.lead && r < Q.in1 ? L + (-5.4 - L) * sm((r - Q.in0 + Q.lead) / Math.max(40, Q.lead - 30)) : L; let d = K + (Q.lane - K) * m; if (box !== null) d += (Q.box - Q.lane) * sm((r - box + 27) / 23) * (1 - sm((r - box - 4) / 25)); return d; }
// 피트 절차를 진행하고 조작값을 돌려준다. null이면 평소처럼 달린다
export function pitDrive(e, dt, all, R, auto) {
  const c = e.car, T = R.T, Q = T.pit, q = e.pit, r = T.rel(c.p.s), v = Math.max(c.vx, 0), I = q.I; if (c.dead || !R.on) return null;
  if (q.st < 2) {
    const inn = r > Q.in0 - 2 - Q.lead && r < Q.in0 + 60 - Q.lead * .3, lane = c.lane && r > Q.wall0 && r < Q.lim1; if (q.st === 1 && auto && inn) q.st = 2; else if (lane && r >= Q.lim0) q.st = 2; else return null;
    q.over = 0; if (!auto && c.v > LIMIT + 1.2 && r < Q.lim0 + 6) { q.over = 1; q.speed = c.v * 3.6; }
  }
  if (q.st === 3) return hold(e, dt, all, R);
  const box = Q.boxS(e.ti); let cap; if (r < Q.lim0) cap = Math.sqrt(LIMIT * LIMIT + 2 * 25 * Math.max(0, Q.lim0 - r - 3)); else if (r < Q.lim1) cap = LIMIT - .35; else cap = R.set.at(c.p.s + v * .1, c.pace()) * .9;
  if (r < Q.lim0) cap = Math.min(cap, R.set.at(c.p.s + v * .1, c.pace()) * (Q.lead ? .88 : .95));
  if (Q.lead && r < Q.lim0) cap = Math.min(cap, Math.sqrt((R.wet > .1 ? 30 : 36) ** 2 + 2 * (R.wet > .1 ? 11 : 17) * Math.max(0, Q.in0 + 8 - r))); // 입구가 짧은 서킷은 미리 줄이고 오른쪽에 붙는다
  if (auto && q.st === 2 && r > Q.wall0 + 1 && r < Q.lim1 && !c.lane) { q.st = e.me ? 1 : 0; if (e.dr) e.dr.off = c.p.d - T.line.dAt(c.p.s); return null; } // 입구를 놓치면 그대로 달린다
  if (q.st === 2) {
    let stop = box; for (const o of all) if (o !== e && o.ti === e.ti && !o.gone && o.pit && o.car.lane) { const g = T.rel(o.car.p.s); if (g > r && g < box + 3 && o.car.v < 12) stop = box - 8.8; } // 팀 동료가 먼저 작업 중이면 뒤에서 기다린다
    const g = stop - r; if (g < -5) q.st = 4; else { cap = Math.min(cap, g > .25 ? Math.sqrt(12 * g) : 0); if (g < 1 && v < 1.6 && stop === box) { c.vx = c.vy = c.r = 0; q.st = 3; q.serve = e.pen; q.wing = c.fw[0] + c.fw[1] > .12; q.fix = c.rw > .2 || c.fl > .45 || Math.max(...c.su) > .3; q.work = 2.0 + rnd(R.time + e.id) * .8 + (rnd(R.time * 1.7 + e.id) < .06 ? 2.4 : 0) + (q.wing ? 4.5 : 0) + (q.fix ? 5 : 0); q.t = 0; return hold(e, dt, all, R); } }
  }
  for (const o of all) { if (o === e || o.gone) continue; const g = T.rel(o.car.p.s) - r, far = T.real && r < Q.lim0 && o.pit?.st > 1, w = far && g > 9 ? 9 : 2.3, vo = Math.max(0, o.car.vx); if (g > 0 && g < (far ? 110 : 45) && Math.abs(o.car.p.d - c.p.d) < w) cap = Math.min(cap, g < 7.4 ? 0 : Math.sqrt(vo * vo + 14 * (g - 7.4))); }
  const Ld = 4.5 + v * .28, s1 = c.p.s + Ld, o = T.pos(s1, pitPath(T, s1, q.st === 2 || r > box - 1 ? box : null), q.o || (q.o = {})), dx = o.x - c.x, dz = o.z - c.z, sn = Math.sin(c.psi), cs = Math.cos(c.psi), f = -sn * dx - cs * dz, l = -cs * dx + sn * dz, k = 2 * l / Math.max(9, f * f + l * l);
  I.raw = clamp(P.L * k + (k * v - c.r) * .05, -.33, .33); const d = cap - v; I.thr = d > 0 ? clamp(d * .35 + (v < 3 ? .12 : 0), 0, 1) : 0; I.brk = d < -.4 ? clamp(-d * .22, 0, 1) : 0; if (cap === 0 && v < 1) { c.vx *= .8; I.brk = 1; }
  if (r > Q.out1 - 30 || (!auto && r > Q.wall1 + 40)) { q.st = 0; c.lane = 0; if (e.dr) e.dr.off = c.p.d - T.line.dAt(c.p.s); }
  return I;
}
function hold(e, dt, all, R) { // 정차: 받은 페널티를 먼저 채우고 작업한다
  const c = e.car, q = e.pit, I = q.I; I.thr = 0; I.brk = 1; I.raw = 0; c.vx = c.vy = c.r = 0; q.t += dt; const w = q.t - q.serve; c.jack = w > 0 && w < q.work ? 1 : 0;
  if (w > q.work * .5 && !q.done) { q.done = 1; c.fit(q.ty); c.life = lifeLaps(q.ty, R.laps); e.used |= 1 << q.ty; e.stops++; if (q.wing) { c.fw.fill(0); c.off &= ~3; } if (q.fix) { c.rw = 0; c.fl *= .4; c.su.fill(0); c.off &= ~4; } c.tally(); }
  if (w >= q.work) { const r = R.T.rel(c.p.s), busy = all.some((o) => { if (o === e || !o.car.lane || o.gone) return false; const g = R.T.rel(o.car.p.s) - r; return g > -15 && g < 6 && o.car.v > 5 && o.car.p.d > -21.6; }); if (!busy || w > q.work + 2.5) { q.st = 4; q.done = 0; c.jack = 0; e.pen -= q.serve; e.served = (e.served || 0) + q.serve; q.last = q.t; } } // 옆을 지나는 차가 없을 때 출발
  return I;
}

// ---------- 깃발 ----------
// 가상 세이프티카: 차가 멈추면 모두 느려지고, 치우면 해제. 해제 뒤 선두가 한 랩을 돌 때까지 DRS 금지
export function callVsc(R, t) { if (R.host === false) return; R.vsc = Math.max(R.vsc, t); }
export function tickVsc(R, dt, lead) { R.va = R.vsc > 0 ? (R.va || 0) + dt : 0; if (R.vsc > 0) { if (R.host !== false) R.vsc = Math.max(0, R.vsc - dt); R.lock = lead + 1; } }
// 켜진 순간 급제동하지 않게 제한 속도를 몇 초에 걸쳐 내린다
export const vscCap = (R, s) => Math.max(Math.min(54, R.set.at(s, .9) * .62), 92 - 8 * (R.va || 0));
// 한 바퀴 앞선 차가 바로 뒤에 붙었는지
export function blueFor(e, all, L) { for (const o of all) { if (o === e || o.gone || o.out || o.fin || o.car.lane || o.prog - e.prog < L * .6) continue; const g = (o.prog - e.prog) % L; if (g > L - 48 || g < 0) return o; } return null; }
export function yellowAhead(e, all, T) { for (const o of all) { if (o === e || o.gone || o.car.lane || o.car.v > 9 || o.fin) continue; let g = o.car.p.s - e.car.p.s; if (g < 0) g += T.len; if (g < 260 && Math.abs(o.car.p.d) < HW + 6) return o; } return null; }
// 접촉 책임: 앞부분으로 상대의 옆이나 뒤를 세게 받은 쪽. [책임, 초] 또는 null
export function blame(A, B, lap) { const { im, a, b } = last; if (im < 7) return null; const f = a > 0 && b <= 0 ? A : b > 0 && a <= 0 ? B : null; if (!f) return null; const bad = f === A ? last.db : last.da; if (!bad && im < 9.5) return null; if (lap < 1 && !bad) return null; return [f, bad ? 10 : 5]; }

// 결과 정리: 완주, 리타이어(DNF), 실격(DSQ)
export function classify(all, R, t) {
  const pt = points(R.laps); return [...all].map((e) => { const dq = R.gp && !e.out && !usedBoth(e) && e.car.ty < 3 && !R.wetRace, down = e.fin ? Math.max(0, R.laps - e.lap) : 0; return { e, st: e.out && !e.fin ? 'DNF' : dq ? 'DSQ' : '', down, t: e.fin || t + e.pen + Math.max(0, R.laps * R.T.len - e.prog) / 62 }; })
    .sort((a, b) => (a.st ? 1 : 0) - (b.st ? 1 : 0) || (a.st === 'DSQ' ? 1 : 0) - (b.st === 'DSQ' ? 1 : 0) || (a.st ? b.e.prog - a.e.prog : a.down - b.down || a.t - b.t)).map((r, i) => ({ ...r, pts: r.st ? 0 : pt[i] || 0 }));
}
