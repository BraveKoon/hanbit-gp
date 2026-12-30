// 실제 서킷 좌표(bacinger/f1-circuits, MIT)를 게임용 중심선으로 바꿔 src/circuits.js를 만든다
// 사용: node tools/tracks.mjs <f1-circuits.geojson>
import fs from 'node:fs';
const G = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), HW = 7;
// id: [원본 id, 출발선 이동(m), 거꾸로]
const SRC = { melbourne: ['au-1953'], shanghai: ['cn-2004'], suzuka: ['jp-1962'], miami: ['us-2022'], montreal: ['ca-1978'], monaco: ['mc-1929', 2440], barcelona: ['es-1991'], spielberg: ['at-1969'], silverstone: ['gb-1948'], spa: ['be-1925'], hungaroring: ['hu-1986'], zandvoort: ['nl-1948'], monza: ['it-1922'], madrid: ['es-2026'], baku: ['az-2016'], sepang: ['my-1999'], singapore: ['sg-2008', 0, 1], cota: ['us-2012'], mexico: ['mx-1962'], interlagos: ['br-1940'], vegas: ['us-2023'], lusail: ['qa-2004'], yas: ['ae-2009'], sakhir: ['bh-2002'], jeddah: ['sa-2021'] };
const hyp = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export function spline(P, step = 2) { // 구심 Catmull-Rom
  const n = P.length, out = []; for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n], t1 = Math.sqrt(hyp(a, b)) || 1e-3, t2 = t1 + (Math.sqrt(hyp(b, c)) || 1e-3), t3 = t2 + (Math.sqrt(hyp(c, d)) || 1e-3), m = Math.max(1, Math.ceil(hyp(b, c) / step));
    for (let j = 0; j < m; j++) { const t = t1 + (t2 - t1) * j / m, L = (p, q, x, y) => [0, 1].map((k) => (p[k] * (y - t) + q[k] * (t - x)) / (y - x)), A1 = L(a, b, 0, t1), A2 = L(b, c, t1, t2), A3 = L(c, d, t2, t3), B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3); out.push(L(B1, B2, t1, t2)); } } return out;
}
const length = (P) => P.reduce((s, p, i) => s + hyp(p, P[(i + 1) % P.length]), 0);
function even(P, st) { const T = length(P), n = Math.round(T / st), out = []; let j = 0, acc = 0, d = hyp(P[0], P[1]); for (let i = 0; i < n; i++) { const s = T * i / n; while (acc + d < s) { acc += d; j++; d = hyp(P[j % P.length], P[(j + 1) % P.length]); } const u = (s - acc) / (d || 1), a = P[j % P.length], b = P[(j + 1) % P.length]; out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } return out; }
const kap = (P, i, h = 3) => { const n = P.length, a = P[(i - h + n) % n], b = P[i], c = P[(i + h) % n], x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = c[0] - b[0], y2 = c[1] - b[1]; return 2 * (x1 * y2 - y1 * x2) / (Math.hypot(x1, y1) * Math.hypot(x2, y2) * hyp(a, c) || 1); };
const out = [];
for (const [id, [src, shift = 0, rev]] of Object.entries(SRC)) {
  const f = G.features.find((x) => x.properties.id === src), c = f.geometry.coordinates.slice(0, -1), lat = c[0][1] * Math.PI / 180, want = f.properties.length; if (rev) c.reverse().unshift(c.pop());
  let P = even(spline(c.map(([lo, la]) => [(lo - c[0][0]) * 111320 * Math.cos(lat), -(la - c[0][1]) * 110574])), 2); if (shift) { const k = Math.round(shift / 2); P = P.slice(k).concat(P.slice(0, k)); }
  const n = P.length, q = (i) => ((i % n) + n) % n, cross = [];
  for (let i = 0; i < n; i++) for (let j = i + 60; j < n - (i < 60 ? 60 - i : 0); j++) { const a = P[i], b = P[q(i + 1)], d = P[j], e = P[q(j + 1)], o = (p, r, s) => (r[0] - p[0]) * (s[1] - p[1]) - (r[1] - p[1]) * (s[0] - p[0]); if (hyp(a, d) < 6 && o(a, b, d) * o(a, b, e) < 0 && o(d, e, a) * o(d, e, b) < 0) cross.push([i, j]); }
  // 너무 급한 곳은 펴고, 너무 가까운 구간은 서로 밀어낸다
  const R = 11.5, D = 2 * HW + 6; let rmin = 0, dmin = 0; const byX = (i, j) => cross.some(([a, b]) => { const g = (x, y) => Math.min(Math.abs(x - y), n - Math.abs(x - y)); return (g(i, a) < 50 && g(j, b) < 50) || (g(i, b) < 50 && g(j, a) < 50); });
  for (let it = 0; it < 500; it++) {
    const M = P.map((p) => [0, 0]); let bad = 0; rmin = 1e9; dmin = 1e9;
    for (let i = 0; i < n; i++) { const k = Math.abs(kap(P, i)); rmin = Math.min(rmin, 1 / (k || 1e-9)); if (k > 1 / R) { bad = 1; for (let j = -6; j <= 6; j++) { const m = q(i + j), a = P[q(m - 2)], b = P[q(m + 2)], w = .12 * (1 - Math.abs(j) / 7); M[m][0] += ((a[0] + b[0]) / 2 - P[m][0]) * w; M[m][1] += ((a[1] + b[1]) / 2 - P[m][1]) * w; } } }
    if (it % 4 === 0) for (let i = 0; i < n; i += 2) for (let j = i + 45; j < n; j += 2) { if (n - j + i < 45) continue; const d = hyp(P[i], P[j]); if (d > D + 40) { j += Math.floor((d - D) / 5) * 2; continue; } if (d >= D || byX(i, j)) { continue; } dmin = Math.min(dmin, d); bad = 1; const w = (D - d) / d * .25, dx = (P[i][0] - P[j][0]) * w, dz = (P[i][1] - P[j][1]) * w; for (let m = -14; m <= 14; m++) { const u = .25 * (1 + Math.cos(Math.PI * m / 15)); M[q(i + m)][0] += dx * u * .3; M[q(i + m)][1] += dz * u * .3; M[q(j + m)][0] -= dx * u * .3; M[q(j + m)][1] -= dz * u * .3; } }
    if (!bad) break; P = P.map((p, i) => [p[0] + M[i][0], p[1] + M[i][1]]);
  }
  const sc = want / length(P); P = P.map((p) => [p[0] * sc, p[1] * sc]); P = even(P, 2);
  // 출발선이 (130, 0)에서 +x를 보게 돌린다. rot은 지도를 다시 북쪽 위로 그릴 각도
  const h = Math.atan2(P[8][1] - P[P.length - 8][1], P[8][0] - P[P.length - 8][0]), co = Math.cos(-h), si = Math.sin(-h), o = P[0]; P = P.map(([x, y]) => [(x - o[0]) * co - (y - o[1]) * si + 130, (x - o[0]) * si + (y - o[1]) * co]);
  const keep = []; let last = -99; for (let i = 0; i < P.length; i++) { let k = 0; for (let j = -8; j <= 8; j++) k = Math.max(k, Math.abs(kap(P, (i + j + P.length) % P.length, 4))); if (i - last >= (k > 1 / 40 ? 3 : k > 1 / 120 ? 5 : k > 1 / 600 ? 9 : 26)) { keep.push(P[i]); last = i; } }
  const S = P.length * 2; console.log(id.padEnd(12), 'len', length(P).toFixed(0), '점', keep.length, '최소 반경', rmin.toFixed(1), '간격', dmin > 1e8 ? 'ok' : dmin.toFixed(1), cross.length ? '교차 ' + cross.map((x) => x.map((v) => (v / n).toFixed(4))).join('/') : '');
  out.push(`  ${id}: { rot: ${h.toFixed(3)},${cross.length ? ` cross: [${cross[0].map((v) => (v / n).toFixed(4))}],` : ''} P: '${keep.map((p) => p.map((v) => Math.round(v * 5).toString(36)).join(' ')).join(',')}' },`); void S;
}
fs.writeFileSync(new URL('../src/circuits.js', import.meta.url), `// tools/tracks.mjs가 만든 파일. 직접 고치지 않는다\n// 원본: https://github.com/bacinger/f1-circuits, Copyright (c) 2019-2025 Tomislav Bacinger, MIT License (public/THIRD_PARTY.txt)\n// P: 0.2 m 단위 좌표(36진수), rot: 지도를 북쪽 위로 돌리는 각도, cross: 입체 교차 위치(랩 비율)\nexport const CIRCUITS = {\n${out.join('\n')}\n};\n`);
