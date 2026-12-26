// 고스트 줄여 담기 점검: node tools/ghost.mjs
import { squeeze, path } from '../src/ghost.js';
let bad = 0; const T = (n, ok, x = '') => { if (!ok) bad++; console.log(ok ? '통과' : '실패', n, x); }, r2 = (d) => d.map((r) => r.map((v) => Math.round(v * 100) / 100)), eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const lap = (n) => { let t = 0, x = -812.337, z = 455.1, p = 3.1; return Array.from({ length: n }, (_, i) => { t += .1 + Math.random() * .016; const v = 5 + 4 * Math.sin(i / 40); p += Math.sin(i / 25) * .05 + (i % 300 === 0 ? -6.283 : 0); x += Math.sin(p) * v; z += Math.cos(p) * v; return [t, x, z, p]; }); };
const g = { team: 3, time: 91.234567, at: 1766700000000, d: lap(900) }, q = squeeze(g), a = JSON.stringify({ ...g, d: r2(g.d) }).length, b = JSON.stringify(q).length;
T('담았다 풀면 그대로', eq(path(q), r2(g.d))); T('기록과 팀은 그대로', q.time === g.time && q.team === 3 && q.at === g.at); T('네 배 넘게 줄어든다', a / b > 4, `${a} → ${b}`);
T('두 번 줄여도 같다', squeeze(q) === q); T('예전 고스트도 읽는다', path({ d: [[1, 2, 3, 4]] }).length === 1); T('빈 것과 깨진 것', eq(path(null), []) && eq(path({ z: '%%' }), []) && path({ z: q.z.slice(0, 401) + '=' .repeat(3) }).length < 200 && squeeze({ d: [] }).z === undefined);
T('멀리 튀는 점', eq(path(squeeze({ d: [[0, -5000, 5000, -9.99], [.1, 5000, -5000, 9.99], [600, 0, 0, 0]] })), [[0, -5000, 5000, -9.99], [.1, 5000, -5000, 9.99], [600, 0, 0, 0]]));
console.log(bad ? `${bad}개 실패` : '모두 통과'); process.exit(bad ? 1 : 0);
