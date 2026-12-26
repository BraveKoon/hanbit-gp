// 고스트 경로 줄여 담기. 창을 닫는 순간에 보낼 수 있는 양은 64KB뿐이라, 숫자를 글자로 늘어놓지 않고 직전 값과의 차이만 담는다(약 5분의 1)
// 점 하나는 [랩 시간, x, z, 방향]이고 소수 둘째 자리까지 남긴다. 위치는 차이의 차이를 담아 더 짧다
const zig = (n) => (n < 0 ? -2 * n - 1 : 2 * n), zag = (n) => (n % 2 ? -(n + 1) / 2 : n / 2);
export function squeeze(g) {
  if (!g.d?.length) return g; const out = [], put = (n) => { n = zig(n); while (n > 127) { out.push(n % 128 + 128); n = Math.floor(n / 128); } out.push(n); }; let a = [0, 0, 0, 0], vx = 0, vz = 0;
  for (const r of g.d) { const q = r.map((v) => Math.round(v * 100)), x = q[1] - a[1], z = q[2] - a[2]; put(q[0] - a[0]); put(x - vx); put(z - vz); put(q[3] - a[3]); vx = x; vz = z; a = q; }
  let s = ''; for (const b of out) s += String.fromCharCode(b); return { ...g, d: [], z: btoa(s) }; // 빈 d는 예전 버전이 열려 있는 기기가 멈추지 않게 남긴다
}
export function path(g) {
  if (!g?.z) return g?.d || []; const d = []; let s, i = 0; try { s = atob(g.z); } catch { return d; }
  const get = () => { let n = 0, m = 1, b; do { b = s.charCodeAt(i++); n += (b & 127) * m; m *= 128; } while (b > 127); return zag(n); }; let t = 0, x = 0, z = 0, r = 0, vx = 0, vz = 0;
  while (i < s.length) { t += get(); x += vx += get(); z += vz += get(); r += get(); if (Number.isNaN(t + x + z + r)) break; d.push([t / 100, x / 100, z / 100, r / 100]); } return d;
}
