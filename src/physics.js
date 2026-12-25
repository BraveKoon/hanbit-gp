import { clamp, HW } from './track.js';
// 2020년대 F1 머신 제원에 맞춘 차량 동역학 (ISO 좌표: x 전방, y 왼쪽, 요 왼쪽 +)
export const P = {
  m: 800, Iz: 1050, L: 3.6, a: 1.96, b: 1.64, h: .27, rho: 1.2, ClA: 4.7, CdA: 1.36, aeroF: .445,
  mu: 1.78, muR: 1.05, B: 20, C: 1.42, power: 640e3, ers: 120e3, ersMax: 4e6, brake: 42e3, bias: .575,
  gears: [92, 131, 167, 202, 237, 273, 310, 352].map((v) => v / 3.6), rpmMax: 12000, rpmIdle: 4500, g: 9.81,
};
const SURF = [1, .96, .52, .5, .9], SDRAG = [0, 0, .09, .42, .01];

export class Car {
  constructor(T, assists = {}) {
    this.T = T; this.as = { tc: 1, abs: 1, stab: 1, ...assists } /* 0 꺼짐 ~ 1 완전 개입 */;
    Object.assign(this, { x: 0, z: 0, y: 0, psi: 0, vx: 0, vy: 0, r: 0, steer: 0, gear: 1, rpm: P.rpmIdle, thr: 0, brk: 0, ax: 0, ay: 0, shift: 0, ers: P.ersMax, ersOn: false, drs: false, wear: 0, dmg: 0, tow: 0, dirty: 0, wet: 0, temp: 80, slipF: 0, slipR: 0, spin: 0, lock: 0, surf: [0, 0, 0, 0], hit: 0, scrape: 0, rev: false, p: {}, skill: 1, tyreGrip: 1 });
  }
  place(s, d) { const o = this.T.pos(s, d); Object.assign(this, { x: o.x, z: o.z, y: o.y, psi: o.psi, vx: 0, vy: 0, r: 0, steer: 0, gear: 1, rpm: P.rpmIdle, rev: false }); this.T.project(this.x, this.z, -1, this.p); }
  get v() { return Math.hypot(this.vx, this.vy); }
  aymax(v = this.vx) { return P.mu * this.grip() * (P.g + .5 * P.rho * P.ClA * (1 - this.dirty) * v * v / P.m); }
  grip() { return (1 - .30 * this.wet) * (1 - .10 * this.wear) * this.tyreGrip * (1 - .12 * Math.max(0, (70 - this.temp) / 70)); }
  // inp: thr, brk 0..1, steer -1..1 (왼쪽 +), raw: 조향각 직접 지정
  step(dt, inp) {
    const T = this.T, p = this.p, vx = this.vx, avx = Math.abs(vx), v2 = vx * vx + this.vy * this.vy;
    T.project(this.x, this.z, p.i, p);
    // 바퀴별 노면
    const st = Math.sin(this.psi), ct = Math.cos(this.psi); let gf = 0, gr = 0, dragS = 0;
    const along = -st * p.tx - ct * p.tz;
    const latF = (-st) * p.tz - (-ct) * p.tx; // 전방 벡터의 횡방향 성분
    for (let w = 0; w < 4; w++) {
      const lon = w < 2 ? P.a : -P.b, lt = (w & 1 ? -1 : 1) * .8, d = p.d + lon * latF + lt * along;
      const s = T.surface(p, d); this.surf[w] = s; const wetK = s >= 2 && s < 4 ? 1 - .25 * this.wet : 1;
      (w < 2) ? gf += SURF[s] * wetK / 2 : gr += SURF[s] * wetK / 2; dragS += SDRAG[s] / 4;
    }
    // 공력
    const q = .5 * P.rho * v2, dirty = 1 - this.dirty, dm = 1 - .25 * this.dmg;
    const Fd = q * P.ClA * (this.drs ? .86 : 1) * dirty * dm, drag = q * P.CdA * (this.drs ? .80 : 1) * (1 - this.tow) * (1 + .15 * this.dmg);
    const vk = T.at(T.grade, p), dt2 = 6, ia = (p.i + dt2) % T.N, ib = (p.i - dt2 + T.N) % T.N;
    const kv = (T.grade[ia] - T.grade[ib]) / (2 * dt2 * T.ds); // 수직 곡률 -> 압축/뜸
    const W = Math.max(.3 * P.m * P.g, P.m * (P.g + kv * v2)), lt = P.m * this.axf * P.h / P.L || 0;
    const Ff = Math.max(400, W * P.b / P.L + Fd * P.aeroF - lt), Fr = Math.max(400, W * P.a / P.L + Fd * (1 - P.aeroF) + lt);
    const G = P.mu * this.grip(), Df = G * gf * Ff * (1 - .035 * (Ff / 9000 - .5)), Dr = G * P.muR * gr * Fr * (1 - .035 * (Fr / 11000 - .5));
    // 조향
    let tgt;
    if (inp.raw !== undefined) tgt = clamp(inp.raw, -.33, .33);
    else {
      const lim = clamp(P.L * this.aymax(avx) * .97 / Math.max(v2, 30) + .062, 0, .32); tgt = inp.steer * lim;
      if (this.as.stab && vx > 8) { const beta = Math.atan2(this.vy - P.b * this.r, vx); const ex = Math.sign(beta) * Math.max(0, Math.abs(beta) - .055); tgt = clamp(tgt + ex * 1.15 * this.as.stab, -.33, .33); }
    }
    const rate = inp.raw !== undefined ? 3.2 : 2.6 - clamp(avx / 90, 0, 1) * 1.2; this.steer += clamp(tgt - this.steer, -rate * dt, rate * dt);
    const del = this.steer, lx = Math.max(avx, 4), dir = vx < -.5 ? -1 : 1;
    const af = del * dir - Math.atan2(this.vy + P.a * this.r, lx), ar = -Math.atan2(this.vy - P.b * this.r, lx);
    this.slipF = af; this.slipR = ar;
    const lowf = clamp(v2 / 9, 0, 1), wb = 1 - .2 * this.wet;
    let Fyf = Df * Math.sin(P.C * Math.atan(P.B * wb * af)), Fyr = Dr * Math.sin(P.C * Math.atan(P.B * 1.08 * wb * ar));
    // 변속기 / 엔진
    let thr = clamp(inp.thr, 0, 1), brk = clamp(inp.brk, 0, 1);
    if (!this.rev && vx < 1 && brk > .5 && thr < .1 && inp.canReverse) this.rev = true; if (this.rev && (thr > .1 || vx > 1.5)) this.rev = false;
    if (this.rev) { thr = brk * .4; brk = 0; }
    this.thr = thr; this.brk = brk; const gv = P.gears, top = gv[this.gear - 1];
    const wheelV = avx * (1 + this.spin * .25), rt = clamp(wheelV / top * P.rpmMax, P.rpmIdle + (avx < 14 ? thr * 5200 : 0), P.rpmMax + 300);
    this.rpm += (rt - this.rpm) * clamp(dt * 28, 0, 1);
    if (this.shift > 0) this.shift -= dt;
    else if (inp.manual) { if (inp.up && this.gear < 8) { this.gear++; this.shift = .03; } if (inp.down && this.gear > 1 && avx / gv[this.gear - 2] < 1.03) { this.gear--; this.shift = .05; } }
    else if (avx / top > .975 && this.gear < 8) { this.gear++; this.shift = .03; } else if (this.gear > 1 && avx / gv[this.gear - 2] < .86) { this.gear--; this.shift = .05; }
    const rn = this.rpm / P.rpmMax, curve = clamp(.42 + 1.0 * rn - .42 * Math.max(0, rn - .55) ** 1.0 * 1.0 - (rn > .97 ? (rn - .97) * 6 : 0), .3, 1.0);
    const useE = inp.ers && this.ers > 0 && thr > .8 && vx > 25; this.ersOn = !!useE;
    let pw = P.power * curve + (useE ? P.ers : 0); if (useE) this.ers -= P.ers * dt;
    let Fx = this.shift > 0 || rn > 1.018 ? 0 : thr * pw * .95 / Math.max(avx, gv[0] * .5) * (this.rev ? -.3 : 1);
    if (thr < .05 && avx > 5) Fx -= Math.sign(vx) * 1700 * rn * (this.gear < 8 ? 1.2 : 1);
    // 제동 + 회생
    const Fb = brk * P.brake; let Bf = Fb * P.bias, Br = Fb * (1 - P.bias);
    if (brk > .05 && vx > 15) this.ers = Math.min(P.ersMax, this.ers + 330e3 * brk * dt); else if (thr < .95 && vx > 20) this.ers = Math.min(P.ersMax, this.ers + 40e3 * dt);
    const room = (Fy, D) => D * Math.sqrt(Math.max(.10, 1 - .92 * (Fy / D) ** 2));
    let lock = 0, spin = 0; const rf = room(Fyf, Df), rr = room(Fyr, Dr);
    if (Bf > rf) { if (this.as.abs >= 1) Bf = rf * .97; else { lock = clamp((Bf / rf - 1) * 1.4, 0, 1) * (1 - this.as.abs); Bf = lock > .25 ? Df * .84 : rf; Fyf *= 1 - .75 * lock; } }
    let Rx = Fx - Br * Math.sign(vx);
    if (Math.abs(Rx) > rr) { const lv = Rx > 0 ? this.as.tc : this.as.abs; if (lv >= 1) { Rx = Math.sign(Rx) * rr * .95; if (Fx > rr) spin = .06; } else { const e = clamp((Math.abs(Rx) / rr - 1) * 1.2, 0, 1) * (1 - lv); if (Rx > 0) spin = e; else lock = Math.max(lock, e); Rx = Math.sign(Rx) * (rr * .97 + (Dr * .85 - rr * .97) * (1 - lv)); Fyr *= 1 - .45 * e; } }
    this.spin += (spin - this.spin) * clamp(dt * 12, 0, 1); this.lock += (lock - this.lock) * clamp(dt * 15, 0, 1);
    const Xf = -Bf * Math.sign(vx);
    Fyf *= Math.sqrt(Math.max(.05, 1 - (Xf / (Df * 1.02)) ** 2 * .8)); Fyr *= Math.sqrt(Math.max(.05, 1 - (Rx / (Dr * 1.02)) ** 2 * .8));
    const cd = Math.cos(del), sd = Math.sin(del), grav = -P.m * P.g * vk * along, roll = -Math.sign(vx) * (160 + dragS * P.m * P.g * clamp(avx / 6, 0, 1) + dragS * 25 * avx) * Math.min(1, avx);
    const bankA = T.at(T.bank, p) * P.g * .9;
    let ax = (Rx + Xf * cd - Fyf * sd - Math.sign(vx) * drag + grav + roll) / P.m, ay = (Fyf * cd + Xf * sd + Fyr) / P.m + (Math.abs(p.d) < HW ? bankA * along : 0);
    if (v2 < .6 && thr < .05) { this.vx *= .9; this.vy *= .8; this.r *= .8; ax = ay = 0; }
    const rd = (P.a * (Fyf * cd + Xf * sd) - P.b * Fyr) / P.Iz - this.r * (1.2 + avx * .035);
    if (brk > 0 && Math.sign(vx + ax * dt) !== Math.sign(vx) && Math.abs(vx) < 1.5) { this.vx = 0; ax = 0; }
    this.vx += (ax + this.vy * this.r) * dt; this.vy += (ay - this.vx * this.r) * dt; this.r += rd * dt;
    if (lowf < 1) { const kk = (1 - lowf) * clamp(dt * 12, 0, 1); this.vy *= 1 - kk; this.r += (this.vx * Math.tan(del) / P.L - this.r) * kk; }
    this.axf = (this.axf || 0) + (ax - (this.axf || 0)) * clamp(dt * 14, 0, 1); this.ax = ax; this.ay = ay;
    this.psi += this.r * dt; const s = Math.sin(this.psi), c = Math.cos(this.psi);
    this.x += (-s * this.vx - c * this.vy) * dt; this.z += (-c * this.vx + s * this.vy) * dt;
    // 타이어 온도 / 마모
    const work = (Math.abs(af) + Math.abs(ar)) * avx + (lock + spin) * 8;
    this.temp += ((62 + work * 9 + avx * .35 - 25 * this.wet) - this.temp) * dt * .06; this.wear = clamp(this.wear + work * dt * 7e-5 * (this.wearK ?? 1), 0, 1);
    this.walls(dt);
  }
  walls() {
    const T = this.T, p = this.p; T.project(this.x, this.z, p.i, p); this.scrape *= .9;
    const S = p.d > 0 ? T.L : T.R, lim = T.at(S.w, p) - 1.15, over = Math.abs(p.d) - lim; if (over <= 0) return;
    const sg = Math.sign(p.d), nx = -p.tz * sg, nz = p.tx * sg; // 안쪽 법선
    this.x += nx * over; this.z += nz * over; const w = this.worldV(), vn = w.x * nx + w.z * nz;
    if (vn < 0) {
      const im = -vn; let tx = w.x - vn * nx, tz = w.z - vn * nz; const fr = clamp(1 - .012 * im - .004, .5, 1); tx *= fr; tz *= fr;
      this.setWorldV(tx + nx * im * .22, tz + nz * im * .22); const dir = Math.atan2(-p.tx, -p.tz); let e = dir - this.psi; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(e) < 1.4) this.r += e * Math.min(im, 10) * .22;
      if (im > 3) { this.hit = Math.max(this.hit, im); this.dmg = clamp(this.dmg + (im - 3) * .022 * (this.dmgK ?? 1), 0, 1); } this.scrape = 1;
    }
    p.d = sg * lim;
  }
  worldV() { const s = Math.sin(this.psi), c = Math.cos(this.psi); return { x: -s * this.vx - c * this.vy, z: -c * this.vx + s * this.vy }; }
  setWorldV(x, z) { const s = Math.sin(this.psi), c = Math.cos(this.psi); this.vx = -s * x - c * z; this.vy = -c * x + s * z; }
}

// 차량 간 충돌: 앞/중/뒤 3개의 원
const OFF = [1.75, 0, -1.7], RAD = .98;
export function collide(A, B) {
  const dx = B.x - A.x, dz = B.z - A.z; if (dx * dx + dz * dz > 34) return 0; let best = 0, bx, bz, ra, rb;
  const as = Math.sin(A.psi), ac = Math.cos(A.psi), bs = Math.sin(B.psi), bc = Math.cos(B.psi);
  for (const i of OFF) for (const j of OFF) { const ex = B.x - bs * j - A.x + as * i, ez = B.z - bc * j - A.z + ac * i, d = Math.hypot(ex, ez), o = 2 * RAD - d; if (o > best) { best = o; bx = ex / (d || 1); bz = ez / (d || 1); ra = i; rb = j; } }
  if (best <= 0) return 0;
  A.x -= bx * best / 2; A.z -= bz * best / 2; B.x += bx * best / 2; B.z += bz * best / 2;
  const va = A.worldV(), vb = B.worldV(), vn = (vb.x - va.x) * bx + (vb.z - va.z) * bz; if (vn >= 0) return 0;
  const im = -vn * .62; A.setWorldV(va.x - bx * im, va.z - bz * im); B.setWorldV(vb.x + bx * im, vb.z + bz * im);
  const la = -ac * bx + as * bz, lb = -bc * bx + bs * bz; A.r = clamp(A.r - la * im * ra * .10, -3, 3); B.r = clamp(B.r + lb * im * rb * .10, -3, 3);
  if (-vn > 2.5) { for (const c of [A, B]) { c.hit = Math.max(c.hit, -vn); c.dmg = clamp(c.dmg + (-vn - 2.5) * .02 * (c.dmgK ?? 1), 0, 1); } }
  return -vn;
}

export function speedProfile(T, wet = 0, scale = 1) {
  const l = T.line, M = l.M, v = new Float64Array(M), mu = P.mu * (1 - .30 * wet) * .965 * scale, kd = .5 * P.rho * P.ClA / P.m, cap = 97, kc = .5 * P.rho * P.CdA / P.m;
  for (let i = 0; i < M; i++) { const den = Math.abs(l.k[i]) - mu * kd; v[i] = den > 0 ? Math.min(cap, Math.sqrt(mu * P.g / den)) : cap; }
  for (let q = 0; q < 2; q++) {
    for (let i = M - 1; i >= 0; i--) { const n = (i + 1) % M, u = v[n], al = u * u * Math.abs(l.k[i]), am = mu * (P.g + kd * u * u), ab = .86 * Math.sqrt(Math.max(.02, 1 - (al / am) ** 2)) * am + kc * u * u; v[i] = Math.min(v[i], Math.sqrt(u * u + 2 * ab * l.seg[i])); }
    for (let i = 0; i < M; i++) { const n = (i + 1) % M, u = Math.max(v[i], 5), al = u * u * Math.abs(l.k[i]), am = mu * (P.g + kd * u * u), tr = .55 * Math.sqrt(Math.max(.05, 1 - (al / am) ** 2)) * am, ac = Math.min(tr, 680e3 / P.m / u) - kc * u * u; v[n] = Math.min(v[n], Math.sqrt(Math.max(25, u * u + 2 * ac * l.seg[i]))); }
  }
  const at = (s) => { const f = (((s % T.len) + T.len) % T.len) / l.step, i = Math.floor(f) % M; return v[i] + (v[(i + 1) % M] - v[i]) * (f - Math.floor(f)); };
  let t = 0; for (let i = 0; i < M; i++) t += l.seg[i] / v[i];
  return { v, at, lap: t };
}
