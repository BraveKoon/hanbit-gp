// 서킷 데이터: 다각형 + 코너 반경 -> 부드러운 중심선, 고저차, 런오프, 연석, 레이싱 라인
import { TRACKS } from './tracks.js'; import { CIRCUITS } from './circuits.js';
export const HW = 7; // 도로 반폭 (m)
const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

function fillet(V) {
  const out = [], n = V.length, apex = [];
  for (let i = 0; i < n; i++) {
    const [px, pz] = V[(i + n - 1) % n], [x, z, R] = V[i], [qx, qz] = V[(i + 1) % n];
    let ax = px - x, az = pz - z, bx = qx - x, bz = qz - z;
    const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz);
    ax /= la; az /= la; bx /= lb; bz /= lb;
    const ang = Math.acos(clamp(ax * bx + az * bz, -1, 1));
    const t = R / Math.tan(ang / 2);
    const sx = x + ax * t, sz = z + az * t, ex = x + bx * t, ez = z + bz * t;
    let mx = ax + bx, mz = az + bz; const ml = Math.hypot(mx, mz); mx /= ml; mz /= ml;
    const cd = R / Math.sin(ang / 2), cx = x + mx * cd, cz = z + mz * cd;
    let a0 = Math.atan2(sz - cz, sx - cx), a1 = Math.atan2(ez - cz, ex - cx), da = a1 - a0;
    while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    const m = Math.max(4, Math.ceil(Math.abs(da) * R / 2));
    for (let j = 0; j <= m; j++) { const a = a0 + da * j / m; out.push([cx + Math.cos(a) * R, cz + Math.sin(a) * R]); }
    apex.push([cx - mx * R, cz - mz * R]);
  }
  return { pts: out, apex };
}
// 실제 서킷: 저장된 점을 구심 Catmull-Rom 곡선으로 잇는다
const unpack = (id) => CIRCUITS[id].pts ||= CIRCUITS[id].P.split(',').map((p) => p.split(' ').map((v) => parseInt(v, 36) / 5));
function spline(P) {
  const n = P.length, out = [], h = (a, b) => Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1])) || 1e-3;
  for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n], t1 = h(a, b), t2 = t1 + h(b, c), t3 = t2 + h(c, d), m = Math.max(1, Math.ceil((t2 - t1) ** 2)), L = (p, q, x, y, t) => [(p[0] * (y - t) + q[0] * (t - x)) / (y - x), (p[1] * (y - t) + q[1] * (t - x)) / (y - x)];
    for (let j = 0; j < m; j++) { const t = t1 + (t2 - t1) * j / m, A1 = L(a, b, 0, t1, t), A2 = L(b, c, t1, t2, t), A3 = L(c, d, t2, t3, t); out.push(L(L(A1, A2, 0, t2, t), L(A2, A3, t1, t3, t), t1, t2, t)); } }
  return out;
}
function resample(pts, n) {
  const m = pts.length, L = [0];
  for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % m]; L.push(L[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const T = L[m], out = []; let j = 0;
  for (let i = 0; i < n; i++) {
    const s = T * i / n; while (L[j + 1] < s) j++;
    const f = (s - L[j]) / (L[j + 1] - L[j] || 1), a = pts[j % m], b = pts[(j + 1) % m];
    out.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]);
  }
  return { pts: out, len: T };
}
function blur(arr, r, it = 1) {
  const n = arr.length; let a = Float64Array.from(arr);
  for (let k = 0; k < it; k++) {
    const b = new Float64Array(n); let sum = 0;
    for (let j = -r; j <= r; j++) sum += a[(j + n) % n];
    for (let i = 0; i < n; i++) { b[i] = sum / (2 * r + 1); sum += a[(i + r + 1) % n] - a[(i - r + n) % n]; }
    a = b;
  }
  return a;
}

export function buildTrack(def = TRACKS[0]) {
  const real = !def.V, f = real ? { pts: spline(unpack(def.id)) } : fillet(def.V);
  let { pts, len } = resample(f.pts, real ? 7000 : 5400);
  let X = blur(pts.map((p) => p[0]), real ? 3 : 7, 3), Z = blur(pts.map((p) => p[1]), real ? 3 : 7, 3);
  const dense = Array.from(X, (x, i) => [x, Z[i]]);
  // 출발선이 s=0 이 되도록 회전
  let st = 0, bd = 1e9; dense.forEach((p, i) => { const d = Math.hypot(p[0] - 130, p[1]); if (d < bd) { bd = d; st = i; } });
  const rot = dense.slice(st).concat(dense.slice(0, st));
  let tot = 0; for (let i = 0; i < rot.length; i++) { const q = rot[(i + 1) % rot.length]; tot += Math.hypot(q[0] - rot[i][0], q[1] - rot[i][1]); }
  const N = Math.round(tot / 2), r2 = resample(rot, N); len = r2.len;
  const ds = len / N;
  const x = new Float64Array(N), z = new Float64Array(N), y = new Float64Array(N), tx = new Float64Array(N), tz = new Float64Array(N), psi = new Float64Array(N);
  r2.pts.forEach((p, i) => { x[i] = p[0]; z[i] = p[1]; });
  for (let i = 0; i < N; i++) {
    const a = (i + N - 1) % N, b = (i + 1) % N; let dx = x[b] - x[a], dz = z[b] - z[a]; const l = Math.hypot(dx, dz);
    tx[i] = dx / l; tz[i] = dz / l; psi[i] = Math.atan2(-tx[i], -tz[i]);
  }
  let k = new Float64Array(N);
  for (let i = 0; i < N; i++) { let d = psi[(i + 1) % N] - psi[(i + N - 1) % N]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; k[i] = d / (2 * ds); }
  k = blur(k, 2, 2);
  const H = def.H; // 고저차 키포인트
  for (let i = 0; i < N; i++) {
    const u = i / N; let j = H.length - 1; while (j > 0 && H[j][0] > u) j--;
    const a = H[j], b = H[(j + 1) % H.length], e = b[0] <= a[0] ? 1 : b[0];
    y[i] = lerp(a[1], b[1], smooth((u - a[0]) / (e - a[0])));
  }
  // 나란히 붙은 구간끼리는 높이 차이를 옹벽으로 버틸 만큼만 남긴다
  if (real) {
    const X0 = CIRCUITS[def.id].cross, arc = (i, j) => { const g = Math.abs(i - j) % N; return Math.min(g, N - g) * ds; }, at = (i) => X0 && Math.min(arc(i, X0[0] * N), arc(i, X0[1] * N)) < 130, P = [];
    for (let i = 0; i < N; i += 4) for (let j = i + 85; j < N; j += 4) { if (arc(i, j) < 170 || at(i) || at(j)) continue; const d = Math.hypot(x[i] - x[j], z[i] - z[j]); if (d < 80) P.push([i, j, Math.max(0, d - 30) * .65]); }
    for (let q = 0; q < 14 && P.length; q++) { const b = blur(y, 30, 2); y.set(b); const up = new Float64Array(N), n = new Float64Array(N); for (const [i, j, m] of P) { const e = y[i] - y[j], o = Math.abs(e) - m; if (o <= 0) continue; const v = Math.sign(e) * o * .5; for (let k = -2; k < 2; k++) { const a = (i + k + N) % N, c = (j + k + N) % N; up[a] -= v; n[a]++; up[c] += v; n[c]++; } } for (let i = 0; i < N; i++) if (n[i]) y[i] += up[i] / n[i]; }
  }
  const ys = blur(y, real ? 24 : 45, 3); { const y0 = ys[0]; y.set(ys.map((v) => v - y0)); }
  const bank = blur(Float64Array.from(k, (c) => clamp(c * 2.2, -.055, .055)), 12, 2);
  const grade = new Float64Array(N); for (let i = 0; i < N; i++) grade[i] = (y[(i + 1) % N] - y[(i + N - 1) % N]) / (2 * ds);

  // 다른 구간까지의 최소 거리
  const near = new Float64Array(N).fill(1e9);
  for (let i = 0; i < N; i += 3) for (let j = 0; j < N; j += 3) {
    let g = Math.abs(i - j); g = Math.min(g, N - g); if (g * ds < 170) continue;
    const d = Math.hypot(x[i] - x[j], z[i] - z[j]); if (d < near[i]) near[i] = d;
  }
  for (let i = 0; i < N; i++) near[i] = near[i - i % 3];
  // 입체 교차: over는 다리 위 구간, under는 그 아래 구간
  const X0 = real && CIRCUITS[def.id].cross, cross = X0 ? { under: Math.round(X0[0] * N), over: Math.round(X0[1] * N) } : null, arc = (i, j) => { const g = Math.abs(i - j) % N; return Math.min(g, N - g) * ds; };
  if (cross) { cross.x = x[cross.over]; cross.z = z[cross.over]; for (let i = 0; i < N; i++) if (arc(i, cross.over) < 75 || arc(i, cross.under) < 75) near[i] = 1e9; }
  const pit = pitOf({ N, ds, len, k, near }, real);
  // 피트 옆을 지나는 구간은 피트 건물까지 침범하지 않게 한다
  const pitGap = new Float64Array(N).fill(1e9), pitSide = new Int8Array(N);
  for (let r = pit.in0; r < pit.out1; r += 4) { const j = ((Math.round(r / ds) % N) + N) % N, need = r > pit.a - 6 && r < pit.b + 6 ? 28.5 + pit.depth + 1.5 : 25.5; for (let i = 0; i < N; i++) { const dx = x[j] - x[i], dz = z[j] - z[i], d = Math.hypot(dx, dz); if (d > 120 || arc(i, j) < 170 || (x[i] - x[j]) * tz[j] - (z[i] - z[j]) * tx[j] > 0) continue; if (d - need < pitGap[i]) { pitGap[i] = d - need; pitSide[i] = dx * tz[i] - dz * tx[i] > 0 ? 1 : -1; } } }
  // 방호벽 거리 (L: d>0, R: d<0) 와 런오프 종류 0 잔디 1 자갈 2 아스팔트
  const side = (sg) => {
    const w = new Float64Array(N), type = new Uint8Array(N), kerb = new Float64Array(N);
    for (let i = 0; i < N; i++) {
      let out = 0, inn = 0;
      for (let j = -14; j <= 55; j++) { const c = k[(i - j + N) % N] * sg; const g = j < 0 ? 1 + j / 14 : 1 - j / 55; if (c < 0) out = Math.max(out, clamp(-c * 60, 0, 1) * g); else inn = Math.max(inn, c); }
      for (let j = 0; j <= 30; j++) { const c = k[(i + j) % N] * sg; if (c < 0) out = Math.max(out, clamp(-c * 60, 0, 1) * (1 - j / 30)); }
      w[i] = def.street ? HW + 3 + 7 * out : HW + 9 + 24 * out;
      if (inn > 1 / 200) w[i] = Math.min(w[i], HW + 9);
      if (inn > 0) w[i] = Math.min(w[i], .72 / inn);
      if (near[i] < 200) w[i] = Math.min(w[i], near[i] / 2 - 3);
      if (pitSide[i] === sg) w[i] = Math.min(w[i], pitGap[i]);
      if (cross) { const a = Math.min(arc(i, cross.over), arc(i, cross.under)); if (a < 60) w[i] = Math.min(w[i], HW + 1.7 + Math.max(0, a - 34) * .3); }
      w[i] = Math.max(w[i], HW + .8);
      type[i] = def.street ? 2 : out > .55 ? 1 : 0;
      const s = i * ds, c = k[i] * sg;
      if (s < Math.max(pit.out1 + 20, 200) || s > len + pit.in0 - 140) w[i] = Math.min(w[i], sg > 0 ? (def.street ? HW + 3.5 : HW + 7) : HW + 4.5);
      if (c > 1 / 260) kerb[i] = 1;                              // 안쪽 연석
      let ex = 0; for (let j = 8; j < 34; j++) if (-k[(i - j + N) % N] * sg > 1 / 170) ex = 1; if (ex && Math.abs(k[i]) < 1 / 130) kerb[i] = 1; // 출구 연석
    }
    // 고속 코너 바깥은 아스팔트 런오프
    for (let i = 0; i < N; i++) if (type[i] === 1) { let mk = 0; for (let j = -40; j <= 40; j++) mk = Math.max(mk, Math.abs(k[(i + j + N) % N])); if (mk > 1 / 48 || mk < 1 / 95) type[i] = 2; }
    // 끊김 정리
    const kb = blur(kerb, 6, 1); for (let i = 0; i < N; i++) kerb[i] = kb[i] > .5 ? 1 : 0;
    return { w: blur(w, 10, 2), type, kerb: blur(kerb, 3, 1) };
  };
  const L = side(1), R = side(-1);
  const T = { def, near, N, ds, len, x, y, z, tx, tz, psi, k, bank, grade, L, R, cross, real, rot: real ? CIRCUITS[def.id].rot : 0 };
  if (real) f.apex = apexes(T);
  T.corners = f.apex.map((a, n) => { let b = 0, m = 1e9; for (let i = 0; i < N; i++) { const d = Math.hypot(x[i] - a[0], z[i] - a[1]); if (d < m) { m = d; b = i; } } return { i: b, s: b * ds, n }; }).sort((a, b) => a.s - b.s);
  T.corners.forEach((c, i) => { c.num = i + 1; });
  if (real) T.stands = standsAt(T);
  T.sectors = [len * .335, len * .665];
  T.drs = def.drs ? def.drs(T) : autoDrs(T); // {det 감지, on 시작, off 끝}

  // 피트레인(오른쪽, d<0). 위치는 출발선 기준이라 앞쪽이 음수
  T.pit = pit;
  T.rel = (s) => (s > len / 2 ? s - len : s);
  pit.mid = (r) => (r <= pit.in0 || r >= pit.out1 ? 0 : r < pit.in1 ? smooth((r - pit.in0) / (pit.in1 - pit.in0)) : r > pit.out0 ? 1 - smooth((r - pit.out0) / (pit.out1 - pit.out0)) : 1) * -pit.lane; // 트랙 중앙에서 피트레인 중앙까지
  pit.outer = (r) => Math.max(R.w[((Math.round(r / ds) % N) + N) % N], pit.mid(r) + 4.3 + 5 * smooth((r - pit.w0) / pit.wl) * (1 - smooth((r - pit.w1) / 12)));
  pit.open = (r) => (r > pit.in0 && r < pit.wall0) || (r > pit.wall1 && r < pit.out1);

  T.project = (px, pz, hint, out = {}) => {
    let b = -1, bd = 1e18;
    if (hint >= 0) for (let j = -14; j <= 14; j++) { const i = (hint + j + N) % N, d = (px - x[i]) ** 2 + (pz - z[i]) ** 2; if (d < bd) { bd = d; b = i; } }
    if (hint < 0 || bd > 60 * 60) { bd = 1e18; for (let i = 0; i < N; i++) { const d = (px - x[i]) ** 2 + (pz - z[i]) ** 2; if (d < bd) { bd = d; b = i; } } }
    const dx = px - x[b], dz = pz - z[b];
    const along = dx * tx[b] + dz * tz[b];
    const f = along / ds, i0 = f >= 0 ? b : (b + N - 1) % N, u = clamp(f >= 0 ? f : 1 + f, 0, 1), i1 = (i0 + 1) % N;
    let nx = lerp(tx[i0], tx[i1], u), nz = lerp(tz[i0], tz[i1], u); const l = Math.hypot(nx, nz); nx /= l; nz /= l;
    const cx = lerp(x[i0], x[i1], u), cz = lerp(z[i0], z[i1], u);
    out.i = b; out.i0 = i0; out.u = u; out.s = ((i0 + u) * ds) % len; out.tx = nx; out.tz = nz;
    out.d = (px - cx) * nz - (pz - cz) * nx; // 왼쪽이 +
    return out;
  };
  const at = (a, p) => lerp(a[p.i0], a[(p.i0 + 1) % N], p.u);
  T.at = at;
  T.height = (p, d = p.d) => {
    const ad = Math.abs(d), S = d > 0 ? L : R; let h = at(y, p) - clamp(d, -HW, HW) * at(bank, p);
    if (ad > HW) { const e = ad - HW, kb = at(S.kerb, p); if (e < 1.3) h += kb * .055 * Math.sin(Math.min(1, e / 1.3) * Math.PI * .8); h -= .018 * e; }
    return h;
  };
  T.surface = (p, d) => { // 0 도로 1 연석 2 잔디 3 자갈 4 아스팔트 런오프
    const ad = Math.abs(d), S = d > 0 ? L : R; if (ad <= HW + .15) return 0;
    if (d < 0) { const r = T.rel(p.s); if (r > pit.in0 && r < pit.out1 && (pit.open(r) || ad > 12)) return ad > pit.mid(r) - 4 ? 0 : 4; }
    if (ad < HW + 1.4 && S.kerb[p.i] > .4) return 1; const t = S.type[p.i];
    if (t && ad > HW + 2.6) return t === 1 ? 3 : 4; return t === 2 ? 4 : 2;
  };
  T.pos = (s, d, o = {}) => {
    const f = (((s % len) + len) % len) / ds, i0 = Math.floor(f) % N, u = f - Math.floor(f), i1 = (i0 + 1) % N;
    const nx = lerp(tx[i0], tx[i1], u), nz = lerp(tz[i0], tz[i1], u);
    o.x = lerp(x[i0], x[i1], u) + nz * d; o.z = lerp(z[i0], z[i1], u) - nx * d; o.i0 = i0; o.i = i0; o.u = u; o.d = d; o.s = s;
    o.psi = Math.atan2(-nx, -nz); o.y = T.height(o, d); return o;
  };
  T.line = racingLine(T);
  { let r = 0; while (r > -420 && Math.abs(k[(Math.round((r - 8) / ds) + N) % N]) < 1 / 260) r -= 4; T.runup = Math.min(420, Math.max(60, -r - 10)); } // 타임 트라이얼 출발 위치
  // 바다: 서킷 전체의 바깥쪽 반평면 x·a + z·b > D
  if (def.sea !== undefined || !real && def.street) { const q = def.sea * Math.PI / 180, e = real ? [Math.sin(q), -Math.cos(q)] : [0, -1], c = Math.cos(T.rot), s = Math.sin(T.rot), a = real ? e[0] * c + e[1] * s : 0, b = real ? -e[0] * s + e[1] * c : -1; let D = -1e9; for (let i = 0; i < N; i++) D = Math.max(D, x[i] * a + z[i] * b); T.sea = { a, b, D: D + (def.shore ?? 75) }; }
  return T;
}

// 피트레인 치수. 출발 직선이 짧은 실제 서킷은 그 길이에 맞춰 줄인다
export const BOXES = 12;
function pitOf({ N, ds, len, k, near }, real) {
  const P = (in0, ramp, a, g, b, out) => { const in1 = in0 + ramp, lim0 = in1 + a, b0 = lim0 + b, lim1 = b0 + g * (BOXES - 1) + b * .8, out0 = lim1 + 8; return { a: b0 - g / 2 - 3, b: b0 + g * (BOXES - .5) + 3, depth: 15.8, lead: 0, w0: lim0 + 2, wl: 10, w1: lim1 - 14, in0, in1, wall0: in1 - 14, lim0, lim1, out0, wall1: out0 + 14, out1: out0 + out, lane: -18.35, box: -24.1, inner: 15.2, b0, gap: g, boxS: (i) => b0 + g * i }; };
  if (!real) return Object.assign(P(-480, 150, 60, 27.8, 77, 150), { w0: -232, lim1: 150, out0: 160, wall1: 175, out1: 310, wall0: -345 });
  const bad = (r) => { const i = ((Math.round(r / ds) % N) + N) % N; return Math.abs(k[i]) > 1 / 210 || near[i] < 47; }; let a = 0, b = 0; while (a > -560 && !bad(a - 4)) a -= 4; while (b < 380 && !bad(b + 4)) b += 4;
  // 차고 구간은 곧은 곳에, 진입로와 출구는 필요하면 코너에 걸친다
  const room = b - a, g = clamp((room - 210) / 14, 18, 26), core = 10 + 30 * 1.8 + g * 11, ramp = clamp((room - core) * .5 - 6, 84, 150), spare = Math.max(0, room - core - ramp * 2 - 8), s0 = room >= core + ramp * 2 ? a + spare * .45 : clamp(a + (room - core) * .5, -core + 30, -60) - ramp;
  const Q = P(Math.round(s0), Math.round(ramp), 10, g, 30, Math.round(ramp)); let m = 1e9; for (let r = Q.a; r < Q.b; r += 4) m = Math.min(m, near[((Math.round(r / ds) % N) + N) % N]); Q.depth = clamp(m - 28.5 - 11, 3.5, 15.8); Q.lead = Math.round(clamp((150 - Q.wall0 + Q.in0) * 1.8, 60, 145)); return Q;
}
// 곡률 봉우리를 코너로 본다: [x, z] 안쪽 꼭짓점
function apexes({ N, ds, x, z, k, tx, tz }) {
  const K = blur(k, 4, 2), pk = [], out = []; for (let i = 0; i < N; i++) { const a = Math.abs(K[i]); if (a < 1 / 230) continue; let top = 1; for (let j = -14; j <= 14 && top; j++) { const o = K[(i + j + N) % N]; if (j && o * K[i] > 0 && (Math.abs(o) > a || (Math.abs(o) === a && j < 0))) top = 0; } if (top) pk.push(i); }
  for (const i of pk) { const p = out.at(-1); if (p !== undefined && K[p] * K[i] > 0) { let m = 1; for (let j = p; j < i; j++) m = Math.min(m, Math.abs(K[j])); if (m > Math.min(Math.abs(K[p]), Math.abs(K[i])) * .55 || (i - p) * ds < 45) { if (Math.abs(K[i]) > Math.abs(K[p])) out[out.length - 1] = i; continue; } } out.push(i); } // 한 코너 안의 잔굴곡은 하나로 묶는다
  return out.map((i) => [x[i] + tz[i] * 6 * Math.sign(K[i]), z[i] - tx[i] * 6 * Math.sign(K[i])]);
}
// 관중석을 둘 만한 느린 코너를 고르게 고른다
function standsAt(T) { const n = 7, out = []; for (let j = 0; j < n; j++) { const a = T.len * (.06 + .88 * j / n), b = a + T.len * .88 / n; let m = -1, v = 0; T.corners.forEach((c, i) => { const q = Math.abs(T.k[c.i]); if (c.s >= a && c.s < b && T.near[c.i] > 110 && q > v) { v = q; m = i; } }); if (m >= 0) out.push(m); } return out; }

// 가장 긴 직선들을 DRS 구간으로
function autoDrs(T) {
  const { N, k, ds, len } = T, run = []; let s0 = 0; while (Math.abs(k[s0]) < .0024) s0++;
  for (let i = 0; i < N;) { const a = s0 + i; if (Math.abs(k[a % N]) >= .0024) { i++; continue; } let b = a; while (b - s0 < N && Math.abs(k[b % N]) < .0024) b++; run.push([a, b]); i = b - s0; }
  return run.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, T.real ? 3 : 2).filter((r) => (r[1] - r[0]) * ds > (T.real ? 400 : 330)).map(([a, b]) => ({ det: (a * ds - 110 + len) % len, on: (a * ds + 85) % len, off: (b * ds - 130) % len }));
}

// K1999 방식 최소 곡률 라인
function racingLine(T) {
  const M = Math.round(T.len / 4), px = new Float64Array(M), pz = new Float64Array(M), nx = new Float64Array(M), nz = new Float64Array(M), d = new Float64Array(M), o = {};
  for (let i = 0; i < M; i++) { T.pos(i / M * T.len, 0, o); px[i] = o.x; pz[i] = o.z; nx[i] = -Math.cos(o.psi); nz[i] = Math.sin(o.psi); }
  const lim = HW - 1.15, X = (i) => px[i] + nx[i] * d[i], Zz = (i) => pz[i] + nz[i] * d[i];
  const curv = (ax, az, bx, bz, cx, cz) => { const x1 = cx - bx, y1 = cz - bz, x2 = ax - bx, y2 = az - bz, x3 = cx - ax, y3 = cz - az; const n = Math.sqrt((x1 * x1 + y1 * y1) * (x2 * x2 + y2 * y2) * (x3 * x3 + y3 * y3)); return n ? 2 * (x1 * y2 - x2 * y1) / n : 0; };
  for (let step = 64; step >= 1; step >>= 1) {
    const it = Math.round(60 * Math.sqrt(step));
    for (let q = 0; q < it; q++) for (let i = 0; i < M; i += step) {
      const p = (i - step + M) % M, pp = (p - step + M) % M, n = (i + step) % M, nn = (n + step) % M;
      const ax = X(p), az = Zz(p), bx = X(i), bz = Zz(i), cx = X(n), cz = Zz(n);
      const r0 = curv(X(pp), Zz(pp), ax, az, bx, bz), r1 = curv(bx, bz, cx, cz, X(nn), Zz(nn));
      const l0 = Math.hypot(bx - ax, bz - az), l1 = Math.hypot(cx - bx, cz - bz), tgt = (l0 * r1 + l1 * r0) / (l0 + l1);
      // 이웃을 잇는 직선 위로 옮긴 뒤 목표 곡률만큼 이동
      const ex = cx - ax, ez = cz - az, den = nx[i] * ez - nz[i] * ex; if (Math.abs(den) < 1e-6) continue;
      const d0 = ((ax - px[i]) * ez - (az - pz[i]) * ex) / den, h = .01;
      const dc = curv(ax, az, px[i] + nx[i] * (d0 + h), pz[i] + nz[i] * (d0 + h), cx, cz); if (Math.abs(dc) < 1e-9) continue;
      d[i] = clamp(d0 + h * tgt / dc, -lim, lim);
    }
    if (step > 1) for (let i = 0; i < M; i += step) { const e = i + step >= M ? M : i + step; for (let j = i + 1; j < e; j++) d[j] = lerp(d[i], d[e % M], (j - i) / (e - i)); }
  }
  const ds = blur(d, 2, 2), k = new Float64Array(M);
  for (let i = 0; i < M; i++) { d[i] = ds[i]; }
  for (let i = 0; i < M; i++) { const a = (i - 2 + M) % M, b = (i + 2) % M; k[i] = -curv(X(a), Zz(a), X(i), Zz(i), X(b), Zz(b)); }
  const kk = blur(k, 1, 2), step = T.len / M;
  const seg = new Float64Array(M); for (let i = 0; i < M; i++) { const b = (i + 1) % M; seg[i] = Math.hypot(X(b) - X(i), Zz(b) - Zz(i)); }
  return { M, step, d, k: kk, seg, v: null, dAt: (s) => { const f = (((s % T.len) + T.len) % T.len) / step, i = Math.floor(f) % M; return lerp(d[i], d[(i + 1) % M], f - Math.floor(f)); }, vAt: null };
}

// 메뉴용 서킷 외곽선: SVG path, 길이(m), 코너 수
export function outline(def) {
  if (def.shape) return def.shape; const C = !def.V && CIRCUITS[def.id], rc = C && Math.cos(C.rot), rs = C && Math.sin(C.rot), pts = C ? spline(unpack(def.id)).filter((p, i) => i % 6 === 0).map(([x, z]) => [x * rc - z * rs, x * rs + z * rc]) : fillet(def.V).pts, n = pts.length; let len = 0, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  pts.forEach((p, i) => { const q = pts[(i + 1) % n]; len += Math.hypot(q[0] - p[0], q[1] - p[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); });
  return def.shape = { len: def.km ? def.km * 1000 : len, turns: def.turns || def.V.length, d: 'M' + pts.map((p) => p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join('L') + 'Z', box: `${x0 - 70} ${z0 - 70} ${x1 - x0 + 140} ${z1 - z0 + 140}` };
}
