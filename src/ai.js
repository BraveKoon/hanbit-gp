import { clamp, HW } from './track.js';
import { P } from './physics.js';
export class Driver {
  constructor(car, prof, skill, seed) { this.car = car; this.prof = prof; this.skill = skill; this.off = 0; this.seed = seed; this.inp = { thr: 0, brk: 0, raw: 0, ers: false }; this.o = {}; this.stuck = 0; this.react = .15 + (seed % 1) * .25; }
  // others: 같은 필드의 엔트리들 {car, prog}
  update(dt, me, all, t) {
    const c = this.car, T = c.T, p = c.p, v = Math.max(c.vx, 1), inp = this.inp;
    let want = 0, cap = 1e9, lo = -HW + 1.05, hi = HW - 1.05; const myD = p.d, La = 4 + v * .45, lineA = T.line.dAt(p.s + La);
    const near = this.near || (this.near = []); near.length = 0;
    for (const e of all) {
      if (e === me || e.gone) continue; let g = e.car.p.s - p.s; if (g > T.len / 2) g -= T.len; if (g < -T.len / 2) g += T.len;
      if (g > -7.5 && g < 90) near.push([g, e.car]);
    }
    // 1) 나란히 달리는 차: 그 차가 차지한 차선을 피한다
    for (const [g, o] of near) if (Math.abs(g) < 6.4) { const od = o.p.d; if (myD >= od) lo = Math.max(lo, od + 2.55); else hi = Math.min(hi, od - 2.55); }
    // 2) 앞차: 빠르게 접근 중이면 빈 쪽으로 추월, 아니면 거리 유지
    near.sort((x, y) => x[0] - y[0]); let blocked = false;
    for (const [g, o] of near) if (g >= 6.4) {
      const od = o.p.d, clos = v - o.vx; if (g > 12 + v * .28 + Math.max(0, clos) * 1.6) continue;
      if (!blocked && clos > -1.5 && Math.abs(lineA + this.off - od) < 2.7) {
        const rl = Math.min(hi, HW - 1.05) - od, rr = od - Math.max(lo, -HW + 1.05);
        if (!this.pass) { const nk = T.k[(p.i + 45) % T.N]; this.pass = rl + (nk > .003 ? 1.5 : 0) > rr + (nk < -.003 ? 1.5 : 0) ? 1 : -1; }
        if ((this.pass > 0 ? rl : rr) < 2.6) this.pass = -this.pass; if ((this.pass > 0 ? rl : rr) >= 2.6) { want = od + this.pass * 2.75 - lineA; this.passT = 1.5; } blocked = true;
      }
      const conflict = Math.abs(od - myD) < 2.3 || (Math.abs(clamp(lineA + this.off, lo, hi) - od) < 2.2 && g < 16);
      if (conflict) { const gap = g - 6.6 - v * .045; cap = Math.min(cap, gap > 0 ? Math.sqrt(o.vx * o.vx + 2 * 11 * gap) : o.vx + gap * 1.2); }
    }
    if (me.blue && !blocked) want = (lineA > 0 ? -1 : 1) * 3.2; // 청색기: 레이싱 라인을 비켜준다
    if (lo > hi) { const m = (lo + hi) / 2; lo = hi = clamp(m, -HW + 1.05, HW - 1.05); }
    want = clamp(lineA + want, lo, hi) - lineA;
    // 옆이 좁아지면 뒤에 있는 쪽이 양보
    for (const [g, o] of near) if (g > .8 && g < 6.4 && Math.abs(o.p.d - myD) < 2.5) cap = Math.min(cap, o.vx - 1.5 - (2.5 - Math.abs(o.p.d - myD)) * 6);
    if ((this.passT = (this.passT || 0) - dt) < 0) this.pass = 0;
    this.off += clamp(want - this.off, -(Math.abs(want) > Math.abs(this.off) ? 5.5 : 2.6) * dt, (Math.abs(want) > Math.abs(this.off) ? 5.5 : 2.6) * dt);
    // 조향: 앞쪽 라인 지점을 향한 순수 추종 + 요 감쇠
    const Ld = 5.5 + v * .30, tgS = p.s + Ld, wob = Math.sin(t * .7 + this.seed * 9) * .12;
    const lim = HW - .95, td = clamp(T.line.dAt(tgS) + this.off + wob, -lim, lim), q = T.pos(tgS, td, this.o);
    const dx = q.x - c.x, dz = q.z - c.z, s = Math.sin(c.psi), cc = Math.cos(c.psi), fx = -s * dx - cc * dz, ly = -cc * dx + s * dz, L2 = fx * fx + ly * ly;
    const kap = 2 * ly / Math.max(L2, 9), ay = v * v * kap, am = c.aymax(v);
    let del = P.L * kap + clamp(ay / am, -1.05, 1.05) * .012 + (kap * v - c.r) * .07; const beta = Math.atan2(c.vy - P.b * c.r, v); if (Math.abs(beta) > .09) del += (beta - Math.sign(beta) * .09) * 1.2;
    inp.raw = clamp(del, -.32, .32);
    // 속도
    const sk = this.skill * (1 - .02 * Math.min(1, Math.abs(this.off) / 3)), gk = c.pace(), offTrack = Math.abs(p.d) > HW + .5;
    let vt = Math.min(this.prof.at(p.s + v * .06, gk), this.prof.at(p.s + v * .16, gk) + 6) * sk * (1 - .10 * c.dirty) * (1 - .05 * c.dmg); if (c.flat.some((f) => f)) vt = Math.min(vt * .8, 45); if (me.vcap) vt = Math.min(vt, me.vcap); if (me.blue) vt *= .94; if (offTrack) vt = Math.min(vt, 32); if (t < 28) vt *= .93; vt = Math.min(vt, cap);
    const e = vt - v; inp.thr = e > -.4 ? clamp(.45 + e * .45, 0, 1) : 0; inp.brk = e < -.9 ? clamp((-e - .5) * .34, 0, 1) : 0;
    if (Math.abs(c.slipR) > .13) inp.thr *= .4; inp.ers = c.ers > 1.2e6 && Math.abs(T.k[p.i]) < .002 && v > 40;
    // 멈춰버린 경우 트랙으로 복귀
    if (c.lane || c.dead) this.stuck = 0; else if (t > 3 && c.v < 2.5) { this.stuck += dt; if (this.stuck > 3.2) { this.stuck = 0; const ps = p.s; c.place(ps, clamp(p.d, -4, 4)); c.vx = 12; } } else this.stuck = 0;
    return inp;
  }
}
