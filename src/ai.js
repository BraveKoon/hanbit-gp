import { clamp, HW } from './track.js';
import { P } from './physics.js';
// 봇 드라이버. 저마다 성격(공격성, 침착함, 라인 버릇)이 있고, 앞차가 갑자기 서도 멈출 수 있는 속도로 따라가며, 뒤에 차가 붙어 있으면 부드럽게 줄인다
const EDGE = HW - 1.05, gapS = (T, a, b) => { let g = a - b; if (g > T.len / 2) g -= T.len; if (g < -T.len / 2) g += T.len; return g; };
const latV = (o) => { const w = o.worldV(); return w.x * o.p.tz - w.z * o.p.tx; }; // 트랙 가로 방향 속도(왼쪽 +)
export class Driver {
  constructor(car, prof, skill, seed) {
    this.car = car; this.prof = prof; this.skill = skill; this.off = 0; this.seed = seed; this.inp = { thr: 0, brk: 0, raw: 0, ers: false }; this.o = {}; this.stuck = 0; this.react = .15 + (seed % 1) * .25; this.near = [];
    this.rs = Math.floor((seed + 1) * 1e6) || 1; const r = () => this.rnd(); r(); this.agg = .2 + .8 * r(); this.calm = .3 + .7 * r(); this.habit = (r() - .5) * .9; this.apex = (r() - .5) * 7; this.save = 1 + 1.6 * r(); this.day = 1 + (r() + r() - 1) * .009; // day: 그날의 컨디션
   
    this.ci = -1; this.pf = this.pfT = 1; this.lb = this.lbT = this.habit; this.form = 0; this.slip = 0; this.bk = 0; this.def = null;
  }
  rnd() { this.rs = (this.rs * 48271) % 2147483647; return this.rs / 2147483647; }
  // 다음 코너. 코너마다 라인과 제동점을 조금씩 바꾸고, 드물게 실수한다
  corner(T, s, t, press) {
    const C = T.corners, n = C.length; if (this.ci < 0) { this.ci = 0; let m = 1e9; C.forEach((c, i) => { const g = (c.s - s + T.len) % T.len; if (g < m) { m = g; this.ci = i; } }); this.fresh(t, press); }
    if (gapS(T, C[this.ci].s, s) < -8) { this.ci = (this.ci + 1) % n; this.fresh(t, press); } return C[this.ci];
  }
  fresh(t, press) {
    const r = () => this.rnd() - .5; this.def = null; this.form = clamp(this.form + r() * .004, -.007, .007); this.pfT = 1 + this.form + r() * .022 * (1.2 - this.calm); this.lbT = this.habit + r() * 1.1;
    if (t > 25 && this.rnd() < (.006 + .016 * (1 - this.calm)) * (press ? 1.8 : 1) * (1 + 2 * this.car.wet)) this.slip = -1; // 제동이 늦어 바깥으로 밀린다
  }
  // others: 같은 필드의 엔트리들 {car, prog}
  update(dt, me, all, t) {
    const c = this.car, T = c.T, p = c.p, v = Math.max(c.vx, 1), inp = this.inp, near = this.near, L = (s) => T.line.dAt(s + this.apex) + this.lb;
    let want = 0, cap = 1e9, lo = -EDGE, hi = EDGE, tail = null, tg = -99; const myD = p.d; near.length = 0;
    for (const e of all) { if (e === me || e.gone) continue; const g = gapS(T, e.car.p.s, p.s); if (g > -30 && g < 150 && (g < 90 || v - e.car.vx > 12)) near.push([g, e.car]); }
    near.sort((x, y) => x[0] - y[0]);
    for (const [g, o] of near) if (g < -4 && g > tg && !o.lane && Math.abs(o.p.d - myD) < 2.4) { tg = g; tail = o; } // 바로 뒤에 붙은 차
    const press = tail && tg > -16, co = this.corner(T, p.s, t, press), dc = gapS(T, co.s, p.s), side = Math.sign(T.k[co.i]) || 1, bend = Math.max(Math.abs(T.k[p.i]), Math.abs(T.k[(p.i + Math.round(v * .35 / T.ds)) % T.N])), straight = bend < .0025, M = bend > .003 ? 2.95 : 2.6; // M: 옆 차와 두는 간격
    this.pf += (this.pfT - this.pf) * clamp(dt * 1.5, 0, 1); this.lb += (this.lbT - this.lb) * clamp(dt * .8, 0, 1);
    if (this.slip < 0 && dc < 25) this.slip = 1.7; else if (this.slip > 0) this.slip = Math.max(0, this.slip - dt);
    const lineA = L(p.s + 4 + v * .45);
    // 1) 나란히 달리는 차에게는 한 대 폭을 남긴다. 빠르게 다가오는 뒤차 앞으로도 끼어들지 않는다
    for (const [g, o] of near) { const cl = o.vx - v; if (g < 6.4 && g > -6.6 - clamp(cl * .7, 0, 14)) { const od = o.p.d; if (Math.abs(od - myD) < 1.7 && g < -5) continue; if (myD >= od) lo = Math.max(lo, od + M); else hi = Math.min(hi, od - M); } }
    // 2) 앞차: 가까워지면 안쪽이나 빈 쪽을 노리고, 못 지나가면 멈출 수 있는 간격을 지킨다
    const bm = .8 * (14 + .0052 * v * v) * Math.min(1, c.pace()) * Math.sqrt(Math.max(.12, 1 - Math.min(1, bend * v * v / c.aymax(v)) ** 2)), first = t < 28; let blocked = false, hunt = false;
    for (const [g, o] of near) if (g >= 5.2) {
      const od = o.p.d, cl = v - o.vx, my = clamp(lineA + this.off, lo, hi), far = 12 + v * .28 + Math.max(0, cl) * 1.6; if (o.lane) continue; if (g < 32 && Math.abs(od - myD) < 5) hunt = true;
      if (!straight && cl < 9 && g > 5.6) this.pass = 0; if (g < far && !blocked && cl > -1.5 && Math.abs(my - od) < 2.7) {
        const rl = Math.min(hi, EDGE) - od, rr = od - Math.max(lo, -EDGE), dive = dc > 0 && dc < 260 ? 1.2 + 1.8 * this.agg : 0;
        if (!this.pass) this.pass = rl + (side > 0 ? dive : 0) > rr + (side < 0 ? dive : 0) ? 1 : -1; const go = (straight && !(first && dc < 160)) || cl > 9 || (g < 6.6 && Math.abs(od - myD) > 2.2);
        if ((this.pass > 0 ? rl : rr) < 2.6) this.pass = -this.pass; if (go && (this.pass > 0 ? rl : rr) >= 2.6) { want = od + this.pass * 2.75 - lineA; this.passT = 1.2 + this.agg; } blocked = true;
      }
      const ov = latV(o) * .45, tt = clamp((g - 5.6) / Math.max(cl, 1), .15, 1.1), mv = myD + clamp(my - myD, -5.5 * tt, 5.5 * tt); // 닿을 때쯤의 가로 위치까지 겹치는지 본다
      const w = M - .3; if (Math.abs(od - myD) < w || (Math.abs(od + ov * Math.min(1, tt * 2) - mv) < w && (g < 18 || cl > 6))) {
        const gap = g - (straight ? 6.1 : 6.8) - (first ? 1.2 : 0), tau = first ? .09 : .055, x = bm * tau, ob = -o.ax > 12 ? 1 : .94; cap = Math.min(cap, gap > 0 ? -x + Math.sqrt(x * x + 2 * bm * gap + o.vx * o.vx * ob) : o.vx + gap * 1.4);
      }
    }
    // 3) 방어: 직선에서 한 번만 안쪽으로 옮긴다. 이미 옆에 온 차를 밀지는 않는다
    if (!blocked && !me.blue && tail && tg < -7 && tg > -24 && t > 20 && straight && dc > 90 && dc < 420 && this.agg > .45 && this.def === null && tail.vx > v + .3) this.def = side * (1.2 + 2.2 * this.agg);
    if (this.def !== null && !blocked) { if (dc < 70) this.def = 0; if (this.def) want = this.def - lineA; }
    if (me.blue && !blocked) want = (lineA > 0 ? -1 : 1) * 3.2; // 청색기: 레이싱 라인을 비켜준다
    if (this.slip > 0) want += -side * 1.5 * Math.min(1, this.slip); if (lo > hi) { const m = (lo + hi) / 2; lo = hi = clamp(m, -EDGE, EDGE); }
    want = clamp(lineA + want, lo, hi) - lineA;
    for (const [g, o] of near) if (g > (straight ? .8 : .3) && g < (straight ? 5.6 : 6.4) && Math.abs(o.p.d - myD) < M + (straight ? -.1 : .35)) cap = Math.min(cap, Math.max(o.vx - (straight ? 1.2 : 2.2) - (M - .1 - Math.abs(o.p.d - myD)) * 5, v - (straight ? 5 : 9))); // 옆이 좁아지면 뒤에 있는 쪽이 양보
    if ((this.passT = (this.passT || 0) - dt) < 0) this.pass = 0; const wide = Math.abs(want) > Math.abs(this.off), rate = (this.def && !blocked ? 2.4 : wide ? 5.5 : 2.6) * dt; this.off += clamp(want - this.off, -rate, rate);
    // 조향: 앞쪽 라인 지점을 향한 순수 추종 + 요 감쇠
    const Ld = 5.5 + v * .30, tgS = p.s + Ld, wob = Math.sin(t * .7 + this.seed * 9) * .12, lim = HW - .95, td = clamp(clamp(L(tgS) + this.off + wob, lo - .3, hi + .3), -lim, lim), q = T.pos(tgS, td, this.o);
    const dx = q.x - c.x, dz = q.z - c.z, s = Math.sin(c.psi), cc = Math.cos(c.psi), fx = -s * dx - cc * dz, ly = -cc * dx + s * dz, L2 = fx * fx + ly * ly;
    const kap = 2 * ly / Math.max(L2, 9), ay = v * v * kap, am = c.aymax(v);
    let del = P.L * kap + clamp(ay / am, -1.05, 1.05) * .012 + (kap * v - c.r) * .07; const beta = Math.atan2(c.vy - P.b * c.r, v); if (Math.abs(beta) > .09) del += (beta - Math.sign(beta) * .09) * 1.2;
    inp.raw = clamp(del, -.32, .32);
    // 속도: 코너가 정하는 목표(vt)는 바로 따르고, 깃발이나 펑크처럼 갑자기 생긴 제한(soft)은 뒤차가 피할 수 있게 서서히 따른다
    const sk = this.skill * this.day * this.pf * (1 - .02 * Math.min(1, Math.abs(this.off) / 3)), gk = c.pace(), offTrack = Math.abs(p.d) > HW + 1.2, bk0 = 1 - c.brkK(0), early = bk0 * 1.1 + Math.max(0, c.bt[0] - 900) * .0004, // 브레이크가 덜 들으면 일찍 밟는다
       late = this.slip < 0 ? 1.05 : this.slip > 0 ? .95 : 1;
    const turn = Math.min(this.prof.at(p.s + v * .06, gk), this.prof.at(p.s + v * ((press ? .20 : .16) + early), gk) + 6) * sk * late * (1 - .10 * c.dirty) * (1 - .05 * c.dmg) * (t < 28 ? .93 : 1);
    let soft = 1e9; if (c.flat.some((f) => f)) soft = Math.min(turn * .8, 45); if (me.vcap) soft = Math.min(soft, me.vcap); if (me.blue) soft = Math.min(soft, turn * .95); if (offTrack) soft = Math.min(soft, 38);
    if (soft < v) { this.sl = Math.max(soft, Math.min(this.sl ?? v, v + .5) - (tail ? 5 : 8) * dt); soft = this.sl; } else this.sl = undefined;
    const vt = Math.min(turn, soft, cap), e = vt - v, hot = cap < turn && e < -3; let bk = e < -.9 ? clamp((-e - .5) * .34, 0, 1) : 0; if (soft < turn && soft <= cap) bk = Math.min(bk, .3);
    this.bk += clamp(bk - this.bk, -16 * dt, (hot ? 30 : press ? 5.5 : 12) * dt); inp.thr = (c.et > 124 && straight && v > 74 ? .82 : 1) * (e > -.4 && this.bk < .05 ? clamp(.45 + e * .45, 0, 1) : 0); inp.brk = this.bk;
    if (Math.abs(c.slipR) > .13) inp.thr *= .4; inp.ers = straight && v > 40 && c.et < 121 && c.ers > (hunt || press ? .25e6 : this.save * 1e6);
    // 멈춰버린 경우 트랙으로 복귀
    if (c.lane || c.dead) this.stuck = 0; else if (t > 3 && c.v < 2.5) { this.stuck += dt; if (this.stuck > 3.2) { this.stuck = 0; const ps = p.s; c.place(ps, clamp(p.d, -4, 4)); c.vx = 12; } } else this.stuck = 0;
    return inp;
  }
}
