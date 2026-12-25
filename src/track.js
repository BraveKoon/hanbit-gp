// 서킷 데이터: 다각형 + 코너 반경 -> 부드러운 중심선, 고저차, 런오프, 연석, 레이싱 라인
import { TRACKS } from './tracks.js';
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
  const f = fillet(def.V);
  let { pts, len } = resample(f.pts, 5400);
  let X = blur(pts.map((p) => p[0]), 7, 3), Z = blur(pts.map((p) => p[1]), 7, 3);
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
  const ys = blur(y, 45, 3); { const y0 = ys[0]; y.set(ys.map((v) => v - y0)); }
  const bank = blur(Float64Array.from(k, (c) => clamp(c * 2.2, -.055, .055)), 12, 2);
  const grade = new Float64Array(N); for (let i = 0; i < N; i++) grade[i] = (y[(i + 1) % N] - y[(i + N - 1) % N]) / (2 * ds);

  // 다른 구간까지의 최소 거리
  const near = new Float64Array(N).fill(1e9);
  for (let i = 0; i < N; i += 3) for (let j = 0; j < N; j += 3) {
    let g = Math.abs(i - j); g = Math.min(g, N - g); if (g * ds < 170) continue;
    const d = Math.hypot(x[i] - x[j], z[i] - z[j]); if (d < near[i]) near[i] = d;
  }
  for (let i = 0; i < N; i++) near[i] = near[i - i % 3];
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
      type[i] = def.street ? 2 : out > .55 ? 1 : 0;
      const s = i * ds, c = k[i] * sg;
      if (s < 330 || s > len - 620) w[i] = Math.min(w[i], sg > 0 ? (def.street ? HW + 3.5 : HW + 7) : HW + 4.5);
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
  const T = { def, near, N, ds, len, x, y, z, tx, tz, psi, k, bank, grade, L, R, apex: f.apex };
  T.corners = f.apex.map((a, n) => { let b = 0, m = 1e9; for (let i = 0; i < N; i++) { const d = Math.hypot(x[i] - a[0], z[i] - a[1]); if (d < m) { m = d; b = i; } } return { i: b, s: b * ds, n }; }).sort((a, b) => a.s - b.s);
  T.corners.forEach((c, i) => { c.num = i + 1; });
  T.sectors = [len * .335, len * .665];
  T.drs = def.drs ? def.drs(T) : autoDrs(T); // {det 감지, on 시작, off 끝}

  // 피트레인(오른쪽, d<0). 위치는 출발선 기준이라 앞쪽이 음수
  const pit = T.pit = { in0: -480, in1: -330, wall0: -345, wall1: 175, lim0: -270, lim1: 150, out0: 160, out1: 310, lane: -18.35, box: -24.1, inner: 15.2, boxS: (i) => -193 + 34 * i };
  T.rel = (s) => (s > len / 2 ? s - len : s);
  pit.mid = (r) => (r <= pit.in0 || r >= pit.out1 ? 0 : r < pit.in1 ? smooth((r - pit.in0) / (pit.in1 - pit.in0)) : r > pit.out0 ? 1 - smooth((r - pit.out0) / (pit.out1 - pit.out0)) : 1) * -pit.lane; // 트랙 중앙에서 피트레인 중앙까지
  pit.outer = (r) => Math.max(R.w[((Math.round(r / ds) % N) + N) % N], pit.mid(r) + 4.3 + 5 * smooth((r + 232) / 12) * (1 - smooth((r - 124) / 12)));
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
  return T;
}

// 가장 긴 직선 두 곳을 DRS 구간으로
function autoDrs(T) {
  const { N, k, ds, len } = T, run = []; let s0 = 0; while (Math.abs(k[s0]) < .0024) s0++;
  for (let i = 0; i < N;) { const a = s0 + i; if (Math.abs(k[a % N]) >= .0024) { i++; continue; } let b = a; while (b - s0 < N && Math.abs(k[b % N]) < .0024) b++; run.push([a, b]); i = b - s0; }
  return run.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, 2).filter((r) => (r[1] - r[0]) * ds > 330).map(([a, b]) => ({ det: (a * ds - 110 + len) % len, on: (a * ds + 85) % len, off: (b * ds - 130) % len }));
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
  if (def.shape) return def.shape; const { pts } = fillet(def.V), n = pts.length; let len = 0, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  pts.forEach((p, i) => { const q = pts[(i + 1) % n]; len += Math.hypot(q[0] - p[0], q[1] - p[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); });
  return def.shape = { len, turns: def.V.length, d: 'M' + pts.map((p) => p[0].toFixed(0) + ' ' + p[1].toFixed(0)).join('L') + 'Z', box: `${x0 - 70} ${z0 - 70} ${x1 - x0 + 140} ${z1 - z0 + 140}` };
}
