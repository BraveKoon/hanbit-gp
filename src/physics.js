import { clamp, HW } from './track.js';
import { TYRES, wetGrip, wearGrip, isRain } from './tyres.js';
import { BASE } from './specs.js';
// 온도에 따른 성능. 브레이크는 350~850도에서 가장 잘 듣고, 엔진은 85~118도에서 제 출력이 난다
export const brakeK = (t) => (t < 350 ? .70 + .30 * clamp((t - 60) / 290, 0, 1) : 1 - .48 * clamp((t - 850) / 400, 0, 1));
export const engineK = (t) => (t < 85 ? 1 - .0012 * (85 - t) : 1 - .0055 * clamp(t - 118, 0, 30));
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
    // 타이어(종류, 바퀴별 마모, 수명 랩)와 파손: 앞날개 좌우, 뒷날개, 바닥, 서스펜션, 펑크. off는 떨어져 나간 부품 비트(0,1 앞날개 2 뒷날개 3~6 바퀴)
    Object.assign(this, { ty: 1, tw: [0, 0, 0, 0], life: 8, fw: [0, 0], rw: 0, fl: 0, su: [0, 0, 0, 0], flat: [0, 0, 0, 0], off: 0, dead: false, lane: 0, jack: 0 });
    // 사양과 온도: bt 앞뒤 브레이크, et 엔진, bw 브레이크 마모, ew 엔진 손상. 바깥 환경은 env()로 넣는다
    Object.assign(this, { sp: BASE, bt: [330, 300], et: 96, bw: 0, ew: 0, air: 24, trk: 38, road: 1, rho: 1 });
  }
  place(s, d) { const o = this.T.pos(s, d); Object.assign(this, { x: o.x, z: o.z, y: o.y, psi: o.psi, vx: 0, vy: 0, r: 0, steer: 0, gear: 1, rpm: P.rpmIdle, rev: false, lane: d < -12.6 ? 1 : 0 }); this.T.project(this.x, this.z, -1, this.p); }
  env(K, road, rho) { this.air = K.air; this.trk = K.tr; this.road = road; this.rho = rho; }
  brkK(i = 0) { return brakeK(this.bt[i]) * (1 - .22 * this.bw); }
  engK() { return engineK(this.et) * (1 - .14 * this.ew); }
  get v() { return Math.hypot(this.vx, this.vy); }
  aymax(v = this.vx) { return P.mu * this.grip() * (P.g + .5 * P.rho * P.ClA * this.sp.aero * this.rho * this.aeroK() * (1 - this.dirty) * v * v / P.m); }
  aeroK() { return Math.min(1 - .32 * (this.fw[0] + this.fw[1]), 1 - .55 * this.rw) * (1 - .20 * this.fl); }
  // 마모를 뺀 접지력: 타이어 종류, 노면 물기, 온도
  base() { const t = TYRES[this.ty]; return t.mu * wetGrip(this.ty, this.wet) * this.tyreGrip * (1 - .22 * Math.max(0, (t.warm - this.temp) / t.warm)) * (1 - .0030 * Math.max(0, this.temp - t.hot)) * (1 + (this.road - 1) * (1 - this.wet)); }
  grip() { const f = this.flat; return this.base() * wearGrip(this.wear) * (1 - .3 * Math.max(f[0] + f[1], f[2] + f[3]) / (f[0] + f[1] > 1 || f[2] + f[3] > 1 ? 2 : 1)); }
  // 속도 계획용: 날개를 잃으면 고속에서 더 줄어든다
  pace() { return this.grip() * (.35 + .65 * this.aeroK() * this.sp.aero * this.rho); }
  fit(ty) { this.ty = ty; this.tw.fill(0); this.flat.fill(0); this.wear = 0; this.temp = 72; }
  tally() { const m = Math.max; this.dmg = clamp(.22 * (this.fw[0] + this.fw[1]) + .35 * this.rw + .25 * this.fl + .45 * m(...this.su) + .3 * m(...this.flat), 0, 1); }
  // 충격 im(m/s)이 차 기준 (f 앞, l 왼쪽) 방향에서 들어왔을 때의 파손. lon은 닿은 곳의 앞뒤 위치
  hurt(im, f, l, lon = f) {
    if (this.dead || this.noDmg) return; const e = (im - 2.2) * (this.dmgK ?? 1); if (e <= 0) return; const F = clamp((f - .12) / .45, 0, 1), B = clamp((-f - .3) / .4, 0, 1), S = Math.abs(l), sd = l > 0 ? 0 : 1, both = 1 - S;
    if (F > 0 && lon > 0) { this.fw[sd] = clamp(this.fw[sd] + e * .125 * F, 0, 1); this.fw[1 - sd] = clamp(this.fw[1 - sd] + e * .125 * F * (.25 + .75 * both), 0, 1); this.su[sd] += Math.max(0, e - 8) * .06 * F; this.su[1 - sd] += Math.max(0, e - 11) * .05 * F * both; }
    if (B > 0) { this.rw = clamp(this.rw + e * .075 * B, 0, 1); this.su[2 + sd] += Math.max(0, e - 9) * .06 * B; }
    const w = (lon < 0 ? 2 : 0) + sd; if (S > .5) { this.su[w] += Math.max(0, e - 4.2) * .062 * S; this.fl = clamp(this.fl + Math.max(0, e - 2) * .035 * S, 0, 1); if (e > 5 && Math.random() < .3) this.flat[w] = 1; }
    for (let i = 0; i < 2; i++) if (this.fw[i] > .5) { this.fw[i] = 1; this.off |= 1 << i; } if (this.rw > .75) { this.rw = 1; this.off |= 4; }
    for (let i = 0; i < 4; i++) if (this.su[i] >= 1) { this.su[i] = 1; this.off |= 8 << i; this.dead = true; } if (e > 22) { this.dead = true; if (!(this.off >> 3)) { const k = (B > 0 ? 2 : 0) + sd; this.su[k] = 1; this.off |= 8 << k; } } this.tally(); // 주행 불능이면 바퀴 하나는 반드시 빠진다
  }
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
    const q = .5 * P.rho * this.rho * v2, sp = this.sp, dirty = 1 - this.dirty, dm = 1 - .20 * this.fl, fwK = 1 - .32 * (this.fw[0] + this.fw[1]), rwK = 1 - .55 * this.rw, su = this.su, fl4 = this.flat, tw = this.tw;
    const Fd = q * P.ClA * sp.aero * (this.drs ? .86 : 1) * dirty * dm, drag = q * P.CdA * sp.drag * (this.drs ? .80 : 1) * (1 - this.tow) * (1 + .10 * this.fl - .10 * this.rw);
    const vk = T.at(T.grade, p), dt2 = 6, ia = (p.i + dt2) % T.N, ib = (p.i - dt2 + T.N) % T.N;
    const kv = (T.grade[ia] - T.grade[ib]) / (2 * dt2 * T.ds); // 수직 곡률 -> 압축/뜸
    const W = Math.max(.3 * P.m * P.g, P.m * (P.g + kv * v2)), lt = P.m * this.axf * P.h / P.L || 0;
    const Ff = Math.max(400, W * P.b / P.L + Fd * P.aeroF * fwK - lt), Fr = Math.max(400, W * P.a / P.L + Fd * (1 - P.aeroF) * rwK + lt);
    const G0 = P.mu * this.base() * (this.dead ? .6 : 1); gf *= wearGrip((tw[0] + tw[1]) / 2) * (1 - .3 * (fl4[0] + fl4[1])) * (1 - .22 * (su[0] + su[1])); gr *= wearGrip((tw[2] + tw[3]) / 2) * (1 - .3 * (fl4[2] + fl4[3])) * (1 - .22 * (su[2] + su[3])); dragS += .018 * (fl4[0] + fl4[1] + fl4[2] + fl4[3]) + (this.off >> 3 ? .12 : 0);
    const G = G0, Df = G * gf * Ff * (1 - .035 * (Ff / 9000 - .5)), Dr = G * P.muR * gr * Fr * (1 - .035 * (Fr / 11000 - .5));
    // 조향
    let tgt;
    if (inp.raw !== undefined) tgt = clamp(inp.raw, -.33, .33);
    else {
      const lim = clamp(P.L * this.aymax(avx) * .97 / Math.max(v2, 30) + .062, 0, .32); tgt = inp.steer * lim;
      if (this.as.stab && vx > 8) { const beta = Math.atan2(this.vy - P.b * this.r, vx); const ex = Math.sign(beta) * Math.max(0, Math.abs(beta) - .055); tgt = clamp(tgt + ex * 1.15 * this.as.stab, -.33, .33); }
    }
    tgt += (su[0] - su[1]) * .022 + (fl4[0] - fl4[1]) * .008; // 휜 서스펜션과 펑크는 그쪽으로 쏠린다
    const rate = inp.raw !== undefined ? 3.2 : 2.6 - clamp(avx / 90, 0, 1) * 1.2; this.steer += clamp(tgt - this.steer, -rate * dt, rate * dt);
    const del = this.steer, lx = Math.max(avx, 4), dir = vx < -.5 ? -1 : 1;
    const af = del * dir - Math.atan2(this.vy + P.a * this.r, lx), ar = -Math.atan2(this.vy - P.b * this.r, lx);
    this.slipF = af; this.slipR = ar;
    const lowf = clamp(v2 / 9, 0, 1), wb = 1 - .2 * this.wet;
    let Fyf = Df * Math.sin(P.C * Math.atan(P.B * wb * af)), Fyr = Dr * Math.sin(P.C * Math.atan(P.B * 1.08 * wb * ar));
    // 변속기 / 엔진
    let thr = this.dead ? 0 : clamp(inp.thr, 0, 1), brk = clamp(inp.brk, 0, 1);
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
    const ek = this.engK(); let pw = P.power * curve * sp.pw * ek * (1 - (1 - this.rho) * .25) + (useE ? P.ers * sp.el : 0); if (useE) this.ers -= P.ers * dt;
    let Fx = this.shift > 0 || rn > 1.018 ? 0 : thr * pw * .95 / Math.max(avx, gv[0] * .5) * (this.rev ? -.3 : 1);
    if (thr < .05 && avx > 5) Fx -= Math.sign(vx) * 1700 * rn * (this.gear < 8 ? 1.2 : 1);
    // 제동 + 회생
    const Fb = brk * P.brake; let Bf = Fb * P.bias * this.brkK(0), Br = Fb * (1 - P.bias) * this.brkK(1);
    if (brk > .05 && vx > 15) this.ers = Math.min(P.ersMax, this.ers + 330e3 * sp.el * brk * dt); else if (thr < .95 && vx > 20) this.ers = Math.min(P.ersMax, this.ers + 40e3 * dt);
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
    this.temp += ((62 + (this.trk - 38) * .55 + work * 9 / sp.ty + avx * .35 - 25 * this.wet) - this.temp) * dt * .06;
    // 브레이크: 제동 일이 열이 되고 바람이 식힌다. 앞차 바로 뒤에서는 덜 식는다
    const bt = this.bt, wind = 1 - .30 * Math.min(1, this.tow * 2 + this.dirty * 2), bc = (.020 + .00098 * avx * wind) * sp.bc * (1 + .5 * this.wet), hf = Math.min(Bf, Df) * avx * (1 - .4 * lock), hr = Math.min(Br, Dr) * avx; bt[0] += (hf / 1800 - (bt[0] - this.air) * bc) * dt; bt[1] += (hr / 1600 - (bt[1] - this.air) * bc) * dt; if (bt[0] > 960 && this.bw < 1) this.bw = Math.min(1, this.bw + (bt[0] - 960) * 1.6e-5 * dt * 10);
    // 엔진: 쓴 출력만큼 데워지고 라디에이터로 들어오는 바람이 식힌다
    const load = thr * (.35 + .65 * rn) * (useE ? 1.16 : 1) * (this.shift > 0 ? .5 : 1) + .14 * rn, ec = (.009 + .00054 * avx * wind) * sp.cool * (1 + .04 * this.wet) * (1 - .25 * this.fl); this.et += (4.95 * load - (this.et - this.air) * ec) * dt; if (this.et > 128 && this.ew < 1) this.ew = Math.min(1, this.ew + (this.et - 128) * 2.4e-4 * dt);
    const t = TYRES[this.ty], base = avx * dt / T.len * .88 / this.life / sp.ty * (1 + .012 * Math.max(0, this.temp - t.hot) + .004 * Math.max(-12, this.trk - 38)) * (this.wearK ?? 1) * (.5 + .5 * Math.min(4, work / 2.6)) * (t.rain ? 1 + 2.4 * Math.max(0, 1 - this.wet / .22) : 1 - .35 * this.wet), ly = clamp(ay / 45, -1, 1) * .45, bk = brk * .3;
    if (base > 0) { tw[0] += base * (1 - ly + bk + lock * 4); tw[1] += base * (1 + ly + bk + lock * 4); tw[2] += base * (1 - ly + thr * .1 + spin * 4); tw[3] += base * (1 + ly + thr * .1 + spin * 4); for (let i = 0; i < 4; i++) if (tw[i] >= 1) { tw[i] = 1; if (!fl4[i] && avx > 30 && Math.random() < dt * .12) { fl4[i] = 1; this.tally(); } } this.wear = (tw[0] + tw[1] + tw[2] + tw[3]) / 4; }
    this.walls(dt);
  }
  walls() {
    const T = this.T, p = this.p; T.project(this.x, this.z, p.i, p); this.scrape *= .9;
    const S = p.d > 0 ? T.L : T.R, Pt = T.pit, r = T.rel(p.s); let lim = T.at(S.w, p) - 1.15, sg = Math.sign(p.d);
    if (r > Pt.in0 && r < Pt.out1) { if (r < Pt.wall0 || r > Pt.wall1) { this.lane = p.d < -12.6 ? 1 : 0; if (p.d < 0) lim = Pt.outer(r) - 1.15; } else if (this.lane) { if (-p.d < Pt.inner) { sg = 1; lim = -Pt.inner; } else { sg = -1; lim = Pt.outer(r) - 1.15; } } } else this.lane = 0; // 피트월 안쪽과 바깥쪽
    const over = p.d * sg - lim; if (over <= 0) return;
    const nx = -p.tz * sg, nz = p.tx * sg; // 안쪽 법선
    this.x += nx * over; this.z += nz * over; const w = this.worldV(), vn = w.x * nx + w.z * nz;
    if (vn < 0) {
      const im = -vn; let tx = w.x - vn * nx, tz = w.z - vn * nz; const fr = clamp(1 - .012 * im - .004, .5, 1); tx *= fr; tz *= fr;
      this.setWorldV(tx + nx * im * .22, tz + nz * im * .22); const dir = Math.atan2(-p.tx, -p.tz); let e = dir - this.psi; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(e) < 1.4) this.r += e * Math.min(im, 10) * .22;
      if (im > 2.2) { this.hit = Math.max(this.hit, im); const s = Math.sin(this.psi), c = Math.cos(this.psi), f = nx * s + nz * c, l = nx * c - nz * s; this.hurt(im, f, l, this.vx >= 0 ? 1 : -1); } this.scrape = 1;
    }
    p.d = sg * lim;
  }
  worldV() { const s = Math.sin(this.psi), c = Math.cos(this.psi); return { x: -s * this.vx - c * this.vy, z: -c * this.vx + s * this.vy }; }
  setWorldV(x, z) { const s = Math.sin(this.psi), c = Math.cos(this.psi); this.vx = -s * x - c * z; this.vy = -c * x + s * z; }
}

// 차량 간 충돌: 앞/중/뒤 3개의 원
const OFF = [1.75, 0, -1.7], RAD = .98;
export const last = { im: 0, a: 0, b: 0, da: false, db: false }; // 마지막 충돌: 세기, 각 차의 닿은 곳(앞+), 새로 부서졌는지
const broken = (c) => c.off * 64 + (c.dead ? 32 : 0) + c.flat[0] + c.flat[1] + c.flat[2] + c.flat[3];
export function collide(A, B) {
  const dx = B.x - A.x, dz = B.z - A.z; if (dx * dx + dz * dz > 34 || (A.T.cross && Math.abs(A.p.s - B.p.s) > 200 && Math.abs(A.p.s - B.p.s) < A.T.len - 200)) return 0; /* 다리 위아래는 부딪히지 않는다 */ let best = 0, bx, bz, ra, rb;
  const as = Math.sin(A.psi), ac = Math.cos(A.psi), bs = Math.sin(B.psi), bc = Math.cos(B.psi);
  for (const i of OFF) for (const j of OFF) { const ex = B.x - bs * j - A.x + as * i, ez = B.z - bc * j - A.z + ac * i, d = Math.hypot(ex, ez), o = 2 * RAD - d; if (o > best) { best = o; bx = ex / (d || 1); bz = ez / (d || 1); ra = i; rb = j; } }
  if (best <= 0) return 0;
  A.x -= bx * best / 2; A.z -= bz * best / 2; B.x += bx * best / 2; B.z += bz * best / 2;
  const va = A.worldV(), vb = B.worldV(), vn = (vb.x - va.x) * bx + (vb.z - va.z) * bz; if (vn >= 0) return 0;
  const im = -vn * .62; A.setWorldV(va.x - bx * im, va.z - bz * im); B.setWorldV(vb.x + bx * im, vb.z + bz * im);
  const la = -ac * bx + as * bz, lb = -bc * bx + bs * bz; A.r = clamp(A.r - la * im * ra * .10, -3, 3); B.r = clamp(B.r + lb * im * rb * .10, -3, 3);
  if (-vn > 2.5) { A.hit = Math.max(A.hit, -vn); B.hit = Math.max(B.hit, -vn); const h = -vn * .66, qa = broken(A), qb = broken(B); A.hurt(h, -(as * bx + ac * bz), -(ac * bx - as * bz), ra); B.hurt(h, bs * bx + bc * bz, bc * bx - bs * bz, rb); last.da = broken(A) !== qa; last.db = broken(B) !== qb; }
  last.im = -vn; last.a = ra; last.b = rb; return -vn;
}

// 접지력별 속도 계획 묶음: at(s, 접지력)
export function speedSet(T) {
  const g0 = .34, st = .06, L = Array.from({ length: 13 }, (_, i) => speedProfile(T, 0, g0 + st * i)); return { lap: speedProfile(T).lap, lapAt(g) { const f = clamp((g - g0) / st, 0, 11.999), i = f | 0; return L[i].lap + (L[i + 1].lap - L[i].lap) * (f - i); }, at(s, g = 1) { const f = clamp((g - g0) / st, 0, 11.999), i = f | 0, a = L[i].at(s); return a + (L[i + 1].at(s) - a) * (f - i); } };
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
