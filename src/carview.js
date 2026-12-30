import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshoptSimplifier as MS } from 'three/addons/libs/meshopt_simplifier.module.js';
import { clamp } from './track.js';
import { ctex } from './tex.js';
import { TYRES } from './tyres.js';
import { LOGOS } from './logos.js'; import { SPON } from './sponsors.js';
// 재질 이름 -> [색, 거칠기, 금속성, id]. 꼭짓점 aM의 셋째 칸에는 id에서 구운 그늘(최대 .45)을 뺀 값이 들어간다
const MT = { paint: ['#fff', .34, .25, 0], accent: ['#fff', .34, .25, 1], carbon: ['#17181a', .42, .35, 2], dark: ['#050505', .95, 0, 3], metal: ['#8a817a', .32, 1, 3], halo: ['#101113', .4, .4, 2], suit: ['#1a1c22', .9, 0, 3], accent2: ['#e8b90c', .5, 0, 3], mirror: ['#aeb8c2', .06, 1, 3], visor: ['#0a0d14', .06, .9, 3], helmet: ['#fff', .22, .1, 4], rainlight: ['#400', .5, 0, 5], tyre: ['#0d0d0d', .86, 0, 6], ring: ['#000', .8, 0, 3], tint: ['#fff', .5, .35, 3], rim: ['#101114', .24, .6, 3], hub: ['#b0b3b8', .32, 1, 3], nut: ['#b8231f', .3, .85, 3], drum: ['#26272b', .5, .35, 3] };
let G = null; const SH = {}; // G: 모든 차가 함께 쓰는 부품, SH: 팀별 차체. 이름은 public/models/cars의 파일 이름과 같다
const BODY = new Set(['MCL', 'FER', 'MER', 'RBR', 'AMR', 'AUD', 'CAD', 'RBU']); export const shapeOf = (t) => t.shape || (BODY.has(t.id) ? t.id : 'GEN'); const real = (t) => !t.cus && BODY.has(t.id); // real: 원본 도색 그림이 있는 팀
const OPEN = .62, WR = .376, WX = [.822, .781]; // DRS 플랩: 뒤쪽 위 모서리를 축으로 앞쪽이 들려 틈이 열린다
// 같은 꼭짓점을 합쳐 색인을 만든다. soft면 각진 곳의 법선도 하나로 합쳐 더 많이 줄일 수 있게 한다. cell을 주면 그 크기 격자로 뭉쳐 멀리서 쓸 가벼운 모양을 만든다
function weld(g, cell = 0, soft = false) {
  const A = ['position', 'normal', 'aC', 'aM'].map((k) => g.attributes[k].array), [P, N, C, M] = A, n = P.length / 3, ids = new Map(), at = new Map(), out = [[], [], [], []], ix = [], seen = new Set(), q = cell ? 1 / cell : 2e4, id = new Uint32Array(n), pid = cell ? new Uint32Array(n) : null, sum = [], own = [];
  for (let i = 0; i < n; i++) {
    const j = i * 3, pk = Math.round(P[j] * q) + ',' + Math.round(P[j + 1] * q) + ',' + Math.round(P[j + 2] * q); let nk; if (cell) { const a = Math.abs(N[j]), b = Math.abs(N[j + 1]), c = Math.abs(N[j + 2]), m = a > b && a > c ? 0 : b > c ? 1 : 2; nk = m * 2 + (N[j + m] > 0 ? 1 : 0); let p = at.get(pk); if (p === undefined) { at.set(pk, p = sum.length); sum.push([0, 0, 0, 0]); } const s = sum[p]; s[0] += P[j]; s[1] += P[j + 1]; s[2] += P[j + 2]; s[3]++; pid[i] = p; } else nk = soft ? 0 : Math.round(N[j] * 200) + ',' + Math.round(N[j + 1] * 200) + ',' + Math.round(N[j + 2] * 200);
    const key = pk + '|' + nk + '|' + Math.round(M[j + 2]) + ',' + Math.round(C[j] * 255) + ',' + Math.round(M[j] * 50); let v = ids.get(key); if (v === undefined) { ids.set(key, v = out[0].length / 3); A.forEach((a, k) => out[k].push(a[j], a[j + 1], a[j + 2])); own.push(cell ? pid[i] : 0); } else if (cell || soft) { out[1][v * 3] += N[j]; out[1][v * 3 + 1] += N[j + 1]; out[1][v * 3 + 2] += N[j + 2]; } id[i] = v;
  }
  for (let i = 0; i < n; i += 3) { if (cell && (pid[i] === pid[i + 1] || pid[i + 1] === pid[i + 2] || pid[i] === pid[i + 2])) continue; if (cell) { let [a, b, c] = [id[i], id[i + 1], id[i + 2]]; while (a > b || a > c) [a, b, c] = [b, c, a]; const k = a + ',' + b + ',' + c; if (seen.has(k)) continue; seen.add(k); } ix.push(id[i], id[i + 1], id[i + 2]); }
  if (cell) own.forEach((p, v) => { const s = sum[p], N = out[1], L = Math.hypot(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]) || 1; for (let k = 0; k < 3; k++) { out[0][v * 3 + k] = s[k] / s[3]; N[v * 3 + k] /= L; } });
  if (soft) for (let N = out[1], i = 0; i < N.length; i += 3) { const L = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= L; N[i + 1] /= L; N[i + 2] /= L; }
  const o = new THREE.BufferGeometry(); ['position', 'normal', 'aC', 'aM'].forEach((k, i) => o.setAttribute(k, new THREE.Float32BufferAttribute(out[i], 3))); o.setIndex(ix); return o;
}
// 9~34m의 다른 차가 쓰는 모양: 곡면과 윤곽을 지키며 면만 k배로 줄인다
function thin(g, k, err) {
  if (!MS.supported) return g; const A = ['position', 'normal', 'aC', 'aM'].map((q) => g.attributes[q].array), [ix] = MS.simplifyWithAttributes(new Uint32Array(g.index.array), A[0], 3, A[1], 3, [.4, .4, .4], null, Math.floor(g.index.count * k / 3) * 3, err, []), at = new Map(), out = [[], [], [], []], id = [];
  for (const v of ix) { let n = at.get(v); if (n === undefined) { at.set(v, n = at.size); out.forEach((o, i) => o.push(A[i][v * 3], A[i][v * 3 + 1], A[i][v * 3 + 2])); } id.push(n); }
  const o = new THREE.BufferGeometry(); ['position', 'normal', 'aC', 'aM'].forEach((q, i) => o.setAttribute(q, new THREE.Float32BufferAttribute(out[i], 3))); o.setIndex(id); return o;
}
// 멀리 있는 차: 차체, 드라이버, 바퀴를 한 덩어리로. m은 떨어져 나간 부품 비트, lv는 1(34m~) 또는 2(120m~)
const lodOf = (S, m, lv) => (S.lods[lv + ':' + m] ||= (() => { const L = S.far[lv]; return mergeGeometries([L.core, L.drv, ...L.part.filter((_, i) => !(m >> i & 1)), ...G.far[lv].filter((_, i) => !(m >> i + 3 & 1)), ...(lv > 1 && !(m & 4) ? [L.flap] : [])]); })());
// 떨어져 나간 부품 비트(0 왼쪽 앞날개, 1 오른쪽 앞날개, 2 뒷날개)를 뺀 차체
const bodyOf = (S, m, full = true) => { const L = full && S.full || S.mid; return (L.bodies[m] ||= mergeGeometries([L.core, ...L.part.filter((_, i) => !(m >> i & 1))])); };
export const partGeo = (b, v) => { const L = v.S.full || v.S.mid; return b < 2 ? L.part[b] : b === 2 ? (L.crash ||= mergeGeometries([L.part[2], L.flap.clone().translate(0, ...v.S.x.flap)])) : b < 5 ? G.wf : G.wr; };
// GLB에서 이름이 f에 맞는 조각들을 모아 한 덩어리(색인 있음)로
function take(root, f, dy = 0, dz = 0) {
  const gs = []; root.traverse((m) => { if (!m.isMesh || !f(m.userData.name || m.name)) return; const g = new THREE.BufferGeometry(), src = m.geometry, n = src.attributes.position.count; for (const k of ['position', 'normal']) { const a = src.attributes[k], q = new Float32Array(n * 3); for (let i = 0; i < n; i++) { q[i * 3] = a.getX(i); q[i * 3 + 1] = a.getY(i); q[i * 3 + 2] = a.getZ(i); } g.setAttribute(k, new THREE.BufferAttribute(q, 3)); } g.setIndex([...src.index.array]); const ao = src.attributes._ao, tc = src.attributes._col, vw = ao?.itemSize > 1; g.applyMatrix4(m.matrixWorld); if (dy || dz) g.translate(0, dy, dz);
    const [c, r, me, id] = MT[m.material.name] || MT.carbon, col = new THREE.Color(c), C = new Float32Array(n * 3), M = new Float32Array(n * 3); for (let i = 0; i < n; i++) { if (tc) col.setRGB(tc.getX(i), tc.getY(i), tc.getZ(i), THREE.SRGBColorSpace); col.toArray(C, i * 3); M[i * 3] = r; M[i * 3 + 1] = me; M[i * 3 + 2] = id + (vw ? Math.round(ao.getY(i) * 255) * 8 : 0) - (ao ? 1 - ao.getX(i) : 0) * .45; } g.setAttribute('aC', new THREE.BufferAttribute(C, 3)); g.setAttribute('aM', new THREE.BufferAttribute(M, 3)); gs.push(g); }); return mergeGeometries(gs);
}
// 앞날개를 좌우로 나눈다
function half(g, sg) { const P = g.attributes.position.array, I = g.index.array, at = new Map(), ix = [], out = [[], [], [], []], K = ['position', 'normal', 'aC', 'aM'], A = K.map((k) => g.attributes[k].array); for (let t = 0; t < I.length; t += 3) { if (Math.sign(P[I[t] * 3] + P[I[t + 1] * 3] + P[I[t + 2] * 3] || 1) !== sg) continue; for (let j = 0; j < 3; j++) { const v = I[t + j]; let n = at.get(v); if (n === undefined) { at.set(v, n = at.size); out.forEach((o, i) => o.push(A[i][v * 3], A[i][v * 3 + 1], A[i][v * 3 + 2])); } ix.push(n); } } const o = new THREE.BufferGeometry(); K.forEach((k, i) => o.setAttribute(k, new THREE.Float32BufferAttribute(out[i], 3))); o.setIndex(ix); return o; }
const DRV = ['helmet', 'visor', 'driver'], few = (g, k, e) => thin(weld(g.toNonIndexed(), 0, true), k, e), chunky = (g) => weld(g.toNonIndexed(), .13), REF = [.655, -.71]; // REF: 핸들과 드라이버의 자리를 잡은 차의 핸들 가운데
const glb = async (url) => { const a = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'models/' + url); a.scene.updateMatrixWorld(true); return a; };
let shared; const base = new Promise((r) => { shared = r; }); // 공용 부품이 준비될 때까지 팀 차체가 기다린다
export async function loadCar() {
  const [a, b] = await Promise.all([glb('base.glb'), glb('wheels.glb')]), W = (k, w) => take(b.scene, (n) => n.startsWith(k) && (n === k + '_ring') === w); await MS.ready;
  G = { driver: take(a.scene, (n) => DRV.includes(n)), steer: take(a.scene, (n) => n === 'steering'), sp: new THREE.Vector3(0, .6976, -.6417), wf: W('wf', false), wr: W('wr', false), ring: { wf: W('wf', true).toNonIndexed(), wr: W('wr', true).toNonIndexed() } };
  G.mid = { driver: thin(G.driver, .35, .02), wf: thin(G.wf, .28, .02), wr: thin(G.wr, .28, .02) };
  { const mv = (g, x, z, turn) => { g = g.clone(); if (turn) g.rotateY(Math.PI); g.translate(x, WR, z); return g; }, M = G.mid, wf = few(M.wf, .30, .05), wr = few(M.wr, .30, .05), far = [mv(wf, -WX[0], -1.8, 1), mv(wf, WX[0], -1.8), mv(wr, -WX[1], 1.8, 1), mv(wr, WX[1], 1.8)]; G.far = { 1: far, 2: far.map(chunky) }; G.drv = few(M.driver, .5, .05); shared(); }
  // 타이어 옆면: 2026 피렐리 공식 사진의 배치. 위에 PIRELLI, 아래에 P ZERO(비 타이어는 CINTURATO), 양옆에 체커 깃발이 초승달로 이어지는 띠
  const side = (col, rain) => { const S = CarView.lite ? 512 : 1024; return ctex(S, S, (g, w) => { g.clearRect(0, 0, w, w); g.translate(w / 2, w / 2); g.scale(w / .724, w / .724); g.fillStyle = g.strokeStyle = col; // 여기부터 단위는 m
    const cell = (a0, a1, r0, r1, k, q = -k) => { g.beginPath(); g.arc(0, 0, r1, a0 + k, a1 + k, a1 < a0); g.arc(0, 0, r0, a1 + q, a0 + q, a1 > a0); g.closePath(); g.fill(); };
    for (const o of [-2.304, .532]) { const D = -.078, R0 = .279, H = .0172; for (let c = 0; c < 7; c++) for (let r = 0; r < 3; r++) if (c && (c + r) % 2 === 0 && !(c > 4 && r === 0)) cell(o + c * D, o + (c + 1) * D, R0 + r * H, R0 + (r + 1) * H, .055 * (r - .5), .055 * (r - 1.5)); for (let i = 0; i < 6; i++) { const a = o + 7.3 * D - i * .125, k = 1 - i / 7; cell(a, a - .055 * (.6 + .4 * k), R0 + .010 + .005 * i, R0 + .010 + .005 * i + .017 * k, .008); }
      g.beginPath(); for (let i = 0; i <= 30; i++) { const a = o + 5 * D - i / 30 * 1.06, r = R0 + 3 * H - .002 * (i / 30) ** 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } for (let i = 30; i >= 0; i--) { const a = o + 5 * D - i / 30 * 1.06, r = R0 + 3 * H - .002 * (i / 30) ** 2 - .0165 * (1 - i / 30) ** .8; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); }
    { const z = .212 / 647, P = SPON.pirelli.p; g.save(); g.translate(0, -.287); g.scale(z, z); g.translate(-405.5, -106.5); P.forEach(([d, q, m], i) => { if (!i) return; g.save(); if (m) g.transform(...m); g.fillStyle = q === '#fee102' ? '#0e0e0e' : col; g.fill(new Path2D(d)); g.restore(); }); g.restore(); }
    if (rain) { g.font = `800 48px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; [...'CINTURATO'].forEach((q, i) => { g.save(); g.rotate(Math.PI + (i - 4) * .125); g.translate(0, -.303); g.transform(1.25, 0, -.28, 1, 0, 0); g.scale(.00092, .00092); g.fillText(q, 0, 0); g.restore(); }); }
    else { const B = 'M.05 1V.6H.95Q1.3 .6 1.3 .3T.95 0H.1', A = { P: B, Z: 'M0 0H1.35L.05 1H1.4', E: 'M1.3 0H.05V1H1.3M.05 .5H1.15', R: B + 'M.7 .6L1.25 1', O: 'M.35 0H1Q1.35 0 1.35 .3V.7Q1.35 1 1 1H.35Q0 1 0 .7V.3Q0 0 .35 0Z' }; g.lineJoin = 'miter'; [['P', -2.15], ['Z', -.72], ['E', .24], ['R', 1.2], ['O', 2.16]].forEach(([q, i]) => { g.save(); g.rotate(Math.PI + i * .232); g.translate(0, -.307); g.transform(1, 0, -.32, 1, 0, 0); g.scale(.029, .029); g.translate(-.67, -.5); g.lineWidth = .31; g.stroke(new Path2D(A[q])); g.restore(); }); }
    g.lineWidth = .0012; for (const [r, a] of [[.352, .35], [.256, .3]]) { g.strokeStyle = `rgba(120,120,120,${a})`; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } }); };
  for (const g of Object.values(G.ring)) { const p = g.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = .5 - p.getZ(i) / .724; uv[i * 2 + 1] = .5 + p.getY(i) / .724; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.deleteAttribute('aC'); g.deleteAttribute('aM'); }
  G.ringMat = TYRES.map((t) => new THREE.MeshStandardMaterial({ map: side(t.col, t.rain), transparent: true, roughness: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  G.blob = new THREE.PlaneGeometry(2.5, 6.4); G.blob.rotateX(-Math.PI / 2); G.blobMat = new THREE.MeshBasicMaterial({ map: ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.filter = 'blur(13px)'; g.fillStyle = 'rgba(0,0,0,.80)'; g.fillRect(24, 30, w - 48, h - 60); }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  G.wheelMat = carMat(null); G.wheelMatR = carMat(null); G.wheelMatR.userData.u.rb.value = 1; // R: 맥라렌의 무지갯빛 휠 테두리
  { const p = G.steer.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = .5 + p.getX(i) / .3044; uv[i * 2 + 1] = .5 + (p.getY(i) + .0397) / .1884; } G.steer.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); const t = await new THREE.TextureLoader().loadAsync(import.meta.env.BASE_URL + 'models/steering.png'); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; G.steerMat = new THREE.MeshStandardMaterial({ map: t, roughness: .55, metalness: .1 }); }
  return G;
}
// 팀 차체 불러오기. full이면 내 차용 자세한 모양까지. 같은 것을 두 번 받지 않는다
const once = (S, k, f) => S['_' + k] ||= f().catch((e) => { S['_' + k] = null; throw e; });
export const hasShape = (t, full) => { const S = SH[shapeOf(t)]; return !!(S?.mid && (!full || S.full) && (!real(t) || S.tex?.[full ? 1 : 0])); };
export function loadShape(t, full) {
  const id = shapeOf(t), S = SH[id] ||= { id, tex: [] }, jobs = [once(S, 'lite', async () => {
    const [a] = await Promise.all([glb(`cars/${id}-m.glb`), base]), X = S.x = a.parser.json.asset.extras, set = (lv) => { const q = (k) => take(a.scene, (n) => n === k + '_' + lv), fw = q('fw'); return { core: take(a.scene, (n) => ['core', 'light', 'glass'].some((k) => n === k + '_' + lv)), part: [half(fw, -1), half(fw, 1), take(a.scene, (n) => n === 'rw_' + lv || n === 'rwlight_' + lv)], flap: take(a.scene, (n) => n === 'flap_' + lv, -X.flap[0], -X.flap[1]), bodies: {} }; }, m = set(1), f = set(2), at = (g) => g.clone().translate(0, ...X.flap);
    S.dz = X.steer[1] - REF[1]; S.dy = X.steer[0] - REF[0]; const drv = G.drv.clone().translate(0, S.dy * .4, S.dz), far = { core: f.core, part: f.part, drv, flap: at(f.flap) }; S.lods = {}; S.far = { 1: far, 2: { core: chunky(far.core), drv: chunky(drv), part: far.part.map(chunky), flap: chunky(far.flap) } }; S.mid = m;
  })];
  if (full) jobs.push(once(S, 'full', async () => { const a = await glb(`cars/${id}.glb`), X = a.parser.json.asset.extras, fw = take(a.scene, (n) => n === 'fw'); S.full = { core: take(a.scene, (n) => ['core', 'light', 'glass'].includes(n)), part: [half(fw, -1), half(fw, 1), take(a.scene, (n) => n === 'rw' || n === 'rwlight')], flap: take(a.scene, (n) => n === 'flap', -X.flap[0], -X.flap[1]), bodies: {} }; }));
  // 도색 그림: 내 차는 크게, 다른 차는 작게 줄여 메모리를 아낀다
  if (real(t)) { const k = full ? 1 : 0; jobs.push(once(S, 'tex' + k, async () => { const im = new Image(); im.src = import.meta.env.BASE_URL + `models/cars/${id}.webp`; await im.decode(); const n = CarView.lite ? (k ? 1024 : 512) : k ? 2048 : 1024, x = ctex(n, n, (g) => { g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, n, n); }); x.flipY = false; x.wrapS = x.wrapT = THREE.ClampToEdgeWrapping; x.anisotropy = k ? 8 : 2; x.needsUpdate = true; S.tex[k] = x; })); }
  return Promise.all(jobs);
}
// 휴대폰: 지금 쓰지 않는 차체의 자세한 모양을 비운다
export function trimShapes(keep) { if (!CarView.lite) return; for (const S of Object.values(SH)) if (S.id !== shapeOf(keep) && S.full) { const L = S.full; for (const g of [L.core, ...L.part, L.flap, L.crash, ...Object.values(L.bodies)]) g?.dispose(); S.full = S._full = null; S.tex[1]?.dispose(); S.tex[1] = S._tex1 = null; } }
const PATHS = new Map(), gray = (c) => { const q = new THREE.Color(c); return Math.max(q.r, q.g, q.b) - Math.min(q.r, q.g, q.b) < .05; }, ink4 = (c) => (lum(c) > .35 ? '#10141c' : '#ffffff'), on = (l, c) => { const a = lum(l || c) + .05, b = lum(c) + .05; return Math.max(a / b, b / a) > 2 ? l : ink4(c); }, lum = (c) => { const q = new THREE.Color(c); return q.r * .3 + q.g * .6 + q.b * .1; };
// 로고 한 조각을 가운데가 (x, y)인 자리에 높이 h, 너비 w를 넘지 않게 그린다. sq는 가로로 늘어나는 자리에서 미리 눌러 두는 비율
function logo(g, L, x, y, w, h, col, sq = 1) {
  const k = Math.min(w / sq / L.b[2], h / L.b[3]); let p = PATHS.get(L); if (!p) PATHS.set(L, p = new Path2D(L.d)); g.save(); g.translate(x, y); g.scale(k * sq, k); g.translate(-L.b[0] - L.b[2] / 2, -L.b[1] - L.b[3] / 2); g.beginPath(); g.rect(...L.b); g.clip(); if (L.m) g.transform(...L.m); g.fillStyle = col; g.fill(p, L.eo ? 'evenodd' : 'nonzero'); g.restore(); return k * sq * L.b[2];
}
// 스폰서 로고. key는 'visa', 색을 정해 둔 'visa#1434cb', 글자만 쓰는 't:TWG AI' 꼴. 바탕 bg와 비슷해서 안 보이는 조각은 흰색이나 검은색으로 바꾼다
const F = '"Saira Condensed",Arial', asp = (k) => { const S = SPON[k.split('#')[0]]; return S ? S.b[2] / S.b[3] : (k.length - 2) * .46; };
function spon(g, key, x, y, w, h, bg, sq = 1) {
  const [k, fc] = key.split('#'), S = SPON[k], lb = lum(bg) + .05, la = fc ? lum('#' + fc) + .05 : lb, c = Math.max(la / lb, lb / la) > 1.8 ? fc : '', ink = c ? '#' + c : ink4(bg); if (!S) { g.save(); g.translate(x, y); g.scale(sq, 1); g.font = `800 ${h * 1.3}px ${F}`; g.fillStyle = ink; g.fillText(k.slice(2), 0, h * .06, w / sq); g.restore(); return; }
  const z = Math.min(w / sq / S.b[2], h / S.b[3]); g.save(); g.translate(x, y); g.scale(z * sq, z); g.translate(-S.b[0] - S.b[2] / 2, -S.b[1] - S.b[3] / 2);
  for (const [d, col, m, eo, keep] of S.p) { let p = PATHS.get(d); if (!p) PATHS.set(d, p = new Path2D(d)); const a = col ? lum(col) + .05 : 0; g.save(); if (m) g.transform(...m); g.fillStyle = S.full || keep ? col : fc || !col || Math.max(a / lb, lb / a) < 3 ? ink : col; g.fill(p, eo ? 'evenodd' : 'nonzero'); g.restore(); } g.restore();
}
// 여러 로고를 넓이가 비슷해 보이게 맞춰 한 줄로 늘어놓는다
function spons(g, L, x, y, w, h, bg, sq = 1) { const H = L.map((k) => h * clamp((3 / asp(k)) ** .4, .45, 1)), W = L.map((k, i) => H[i] * asp(k) * sq), gap = h * .4 * sq, s = Math.min(1, w / (W.reduce((a, b) => a + b, 0) + gap * (L.length - 1))); let X = x - (W.reduce((a, b) => a + b, 0) + gap * (L.length - 1)) * s / 2; L.forEach((k, i) => { spon(g, k, X + W[i] * s / 2, y, W[i] * s, H[i] * s, bg, sq); X += (W[i] + gap) * s; }); }
// 노란 방패 위의 검은 말
function shield(g, L, x, y, h, sq = 1) {
  const w = h * .76; g.save(); g.translate(x, y); g.scale(sq, 1); g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.bezierCurveTo(w * .52, h * .12, w * .34, h * .36, 0, h / 2); g.bezierCurveTo(-w * .34, h * .36, -w * .52, h * .12, -w / 2, -h / 2); g.clip(); g.fillStyle = '#ffdf1b'; g.fillRect(-w, -h, w * 2, h * 2); ['#0a8f3c', '#fff', '#d3121c'].forEach((c, i) => { g.fillStyle = c; g.fillRect(-w / 2 + i * w / 3, -h / 2, w / 3 + 1, h * .07); }); g.restore(); logo(g, L, x, y - h * .02, w, h * .68, '#0b0b0b', sq); return w * sq;
}
function decals(t, num, code, S = 1024) {
  return ctex(S, S, (g, w) => { g.clearRect(0, 0, w, w); g.scale(S / 1024, S / 1024); const ink = ink4(t.c1), P = t.sps || {}, Q = LOGOS[t.id], mc = on(t.lc, t.c1), tx = Q && t.lc && gray(t.lc) ? mc : ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const mark = (x, y, w, h, c = mc, sq = 1) => (t.id === 'FER' ? shield(g, Q.mark, x, y, h, sq) : logo(g, Q.mark || Q.word, x, y, w, h, c, sq));
    if (!Q) { g.fillStyle = ink; g.font = `800 ${t.sp.length > 6 ? 190 : 230}px ${F}`; g.fillText(t.sp, 512, 140); } // 사이드포드 (v .75~1)
    else if (P.side) spons(g, P.side, 540, 124, 760, 170, t.c1);
    else if (Q.solo || !Q.mark) logo(g, Q.word, 540, 122, 800, 172, mc);
    else { const M = Q.mark, mw = t.id === 'FER' ? 146 : Math.min(330, 180 * M.b[2] / M.b[3]); g.font = `800 176px ${F}`; const tw = Q.word ? 470 : Math.min(560, g.measureText(t.box).width), x0 = 512 - (mw + 44 + tw) / 2; mark(x0 + mw / 2, 134, mw, 192); const x = x0 + mw + 44 + tw / 2; if (Q.word) logo(g, Q.word, x, 136, tw, 120, tx); else { g.fillStyle = tx; g.fillText(t.box, x, 142, tw); } }
    g.font = `800 250px ${F}`; g.fillStyle = t.c3; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 16; const nx = Q ? 320 : 250; g.strokeText(num, nx, 395); g.fillText(num, nx, 395); if (Q) mark(660, 396, Q.mark ? 250 : 340, 150); else { g.fillStyle = '#fff'; g.font = `800 120px ${F}`; g.fillText(code, 560, 395); spon(g, 'pirelli', 800, 397, 190, 56, t.c1); } // 엔진 커버 (v .5~.75)
    g.save(); g.translate(256, 640); g.scale(1, .566); g.font = `800 330px ${F}`; const nc = ink4(t.pat === 2 ? t.c2 : t.c1); g.fillStyle = nc; g.strokeStyle = nc === '#ffffff' ? 'rgba(0,0,0,.6)' : 'rgba(255,255,255,.7)'; g.lineWidth = 22; g.strokeText(num, 0, 0); g.fillText(num, 0, 0); g.restore(); // 노즈. 가로 1587px/m, 세로 696px/m
    if (Q) { const base = t.pat === 1 ? t.c1 : t.c2; mark(256, 866, t.pat === 2 ? 165 : 270, 105, on(t.lc, base), 2.28); if (P.nose) spons(g, P.nose, 256, 764, t.pat === 2 ? 150 : 250, 54, base, 2.28); }
    // 바지보드, 노즈 옆, 앞날개 끝판, 뒷날개 끝판: 256×112 네 칸. 셰이더의 자리와 짝이 맞아야 한다
    for (const [L, x, y, sq, bg] of [[P.bb, 640, 856, 1.35, t.c1], [P.ns, 896, 856, .51, t.c1], [P.fe, 640, 968, .83, t.pat ? t.c1 : t.c2], [P.re, 896, 968, .70, t.c2]]) if (L) spons(g, L, x, y, 214, 76, bg, sq); if (!Q) { spon(g, 'pirelli', 640, 968, 190, 60, t.pat ? t.c1 : t.c2, .83); spon(g, 't:' + t.sp, 640, 856, 200, 60, t.c1, 1.35); spon(g, 't:' + t.sp, 896, 856, 200, 60, t.c1, .51); spon(g, 't:' + t.box, 896, 968, 200, 60, t.c2, .70); }
    if (P.rw) spons(g, P.rw, 768, 640, 420, 150, t.c1, .5); else if (Q?.word) logo(g, Q.word, 768, 640, 420, 150, mc, .5); else { g.fillStyle = tx; g.font = `800 150px ${F}`; if (Q) { g.save(); g.translate(768, 640); g.scale(.62, 1); g.fillText(t.box, 0, 0, 690); g.restore(); } else g.fillText(t.sp, 768, 640); } // 리어윙. 가로가 2.8배로 늘어난다
  });
}
// 원본 도색 위에 얹는 번호: 왼쪽 칸은 노즈, 오른쪽 칸은 엔진 커버 지느러미. 칸은 정사각형이라 실제 자리의 비율만큼 미리 눌러 그린다
function numTex(num, X) { return ctex(256, 128, (g) => { g.clearRect(0, 0, 256, 128); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = X.nc || '#fff'; g.font = `800 150px ${F}`; g.lineJoin = 'round'; const put = (x, w, h, edge) => { const tw = g.measureText(num).width / 150 * 1.42, k = Math.min(1, w / h / tw); g.save(); g.translate(x, 64 + 6); g.scale(h / w * k, k); g.beginPath(); g.rect(-64 * w / h / k, -76 / k, 128 * w / h / k, 146 / k); g.clip(); if (edge) { g.strokeStyle = lum(g.fillStyle) > .3 ? 'rgba(0,0,0,.55)' : '#fff'; g.lineWidth = 12; g.strokeText(num, 0, 0); } g.fillText(num, 0, 0); g.restore(); }; if (X.nose) put(64, X.nose[2] * 2, X.nose[1] - X.nose[0]); if (X.side) put(192, X.side[1] - X.side[0], X.side[3] - X.side[2], 1); }); }
const HEL = 'if(id>3.5&&id<4.5){vec3 p=vO;c=mix(c1,c2,aa(p.y-.79));c=mix(c,c3,aa(.012-abs(p.y-.79)));c=mix(c,c3,aa(.018-abs(p.x)));}';
// 구워 둔 도색(tools/car-bake.mjs): 면마다 정해진 칸 번호로 그림 자리를 계산한다. 칸 경계에서 줄이 생기지 않게 미분값을 직접 넘긴다
const LIV = `float w=floor(floor(vM.z+.5)/8.+.01);if(id<2.5&&w>.5){vec3 p=vO,a=dFdx(vO),b=dFdy(vO);vec2 q,dx,dy;if(w<1.5){q=p.zx+vec2(3.05,1.088);dx=a.zx;dy=b.zx;}else if(w<3.5){q=vec2(p.z+3.05,1.299-p.y+(w<2.5?2.175:3.44375));dx=vec2(a.z,-a.y);dy=vec2(b.z,-b.y);}else{q=vec2(p.x+(w<4.5?1.088:3.988),5.8325-p.y);dx=vec2(a.x,-a.y);dy=vec2(b.x,-b.y);}
c=textureGrad(liv,q/5.8,dx/5.8,dy/5.8).rgb;vec4 t=vec4(0.);float x=abs(p.x);if(w<1.5&&x<nb.z&&p.z>nb.x&&p.z<nb.y)t=texture2D(dec,vec2(.25-p.x/nb.z*.25,(p.z-nb.x)/(nb.y-nb.x)));else if(w>1.5&&w<3.5&&x<.2&&p.z>nb.w&&p.z<sb.x&&p.y>sb.y&&p.y<sb.z){float u=(p.z-nb.w)/(sb.x-nb.w);t=texture2D(dec,vec2(.5+.5*(p.x>0.?1.-u:u),(p.y-sb.y)/(sb.z-sb.y)));}c=mix(c,t.rgb,t.a);}`;
// share를 주면 색과 데칼을 나눠 쓰는 먼 차용 재질(코팅 반사 없음)
export function carMat(t, num, code, share, S, B, tex) {
  const C = (c) => new THREE.Color(c || '#000'), u = share || { c1: { value: C(t?.c1) }, c2: { value: C(t?.c2) }, c3: { value: C(t?.c3) }, pat: { value: t?.pat ?? 0 }, dec: { value: t ? (tex ? numTex(num, B.x) : decals(t, num, code, S)) : null }, liv: { value: tex || null }, nb: { value: new THREE.Vector4(9, 9, 0, 0).set(...(B?.x.nose || [9, 9.1, .1]), B?.x.side?.[0] ?? 9) }, sb: { value: new THREE.Vector4(...(B?.x.side?.slice(1, 4) || [9.1, 9, 9.1]), 0) }, uRain: { value: 0 }, uDirt: { value: 0 }, rb: { value: 0 } };
  const live = !!t, lv = !!tex, gloss = live && !share, m = gloss ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, clearcoat: 1, clearcoatRoughness: .06, roughness: .4, metalness: .2 }) : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4, metalness: .2 }); m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aC,aM;centroid varying vec3 vC,vM;varying vec3 vO,vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=aC;vM=aM;vO=position;vNo=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n/* 면 밖으로 넘친 값 때문에 재질 번호가 바뀌어 점이 튀지 않게 centroid */centroid varying vec3 vC,vM;varying vec3 vO,vNo;uniform vec3 c1,c2,c3;uniform float pat,uRain,uDirt,rb;uniform sampler2D dec;${lv ? 'uniform sampler2D liv;uniform vec4 nb,sb;' : ''}
#define MID mod(floor(vM.z+.5),8.)
float aa(float x){float w=fwidth(x)*.7+1e-4;return smoothstep(-w,w,x);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n{vec3 c=vC;float id=MID;${lv ? LIV + HEL : live ? `
if(id<1.5){vec3 p=vO;float x=abs(p.x);float a,b;if(p.z<-1.9&&x>.62&&p.y>.38)id=0.;
if(pat<.5){float q=p.y-.34-.30*(p.z-.55)*step(-9.,p.z)+(x-.3)*.18;a=aa(-q+smoothstep(.2,2.4,p.z)*.42-.04);b=aa(.018-abs(-q+smoothstep(.2,2.4,p.z)*.42-.055));if(p.z<-1.35){a=aa(-p.z-2.18);b=aa(.012-abs(-p.z-2.17));}}
else if(pat<1.5){float q=.275+.035*p.z-p.y+.10*smoothstep(-.6,-2.5,p.z)*-1.;a=aa(q);b=aa(.011-abs(q));if(p.y>.62&&p.z>.2){a=aa(p.z-1.05-(p.y-.6)*.9);b=aa(.014-abs(p.z-1.05-(p.y-.6)*.9));}}
else{float wd=.055+.05*smoothstep(-2.4,.2,p.z);a=aa(wd-x)*step(.12,vNo.y);b=aa(.013-abs(x-wd-.022))*step(.12,vNo.y);if(x>.36){float q=p.z*.8-p.y*1.3-.02;a=aa(q-.55);b=max(aa(.022-abs(q-.50)),aa(.012-abs(q-.42)));}}
c=mix(c1,c2,a);c=mix(c,c3,b);if(id>.5){c=mix(c2,c3,aa(.02-abs(p.y-.80))*step(1.9,p.z));if(p.z<-1.9)c=mix(c2,c3,aa(x-.80));}
if(id<.5&&p.y<.06&&p.z>-.30&&p.z<.06&&x<.62)c=c1;float sx=sign(p.x);vec3 N=normalize(vNo);vec4 t=vec4(0.);
if(id<.5&&abs(N.x)>.42){if(x>.42&&p.z>-.40&&p.z<.50&&p.y<.70){vec2 q=vec2((p.z+.40)/.90,(p.y-.505+.17*(p.z-.05))/.225+.5);if(sx>0.)q.x=1.-q.x;if(q.y>0.&&q.y<1.)t=texture2D(dec,vec2(q.x,.75+q.y*.25));}
else if(x<.27&&p.z>.24&&p.z<1.26&&p.y>.6){float yy=.885-.07*smoothstep(.4,1.3,p.z);vec2 q=vec2((p.z-.24)/1.02,(p.y-yy)/.24+.5);if(sx>0.)q.x=1.-q.x;if(q.y>0.&&q.y<1.)t=texture2D(dec,vec2(q.x,.5+q.y*.25));}}
if(abs(N.x)>.42){vec4 q=vec4(-1.);
if(id<.5&&x>.66&&x<.75&&p.z>-2.72&&p.z<-2.24&&p.y>.245&&p.y<.42)q=vec4((p.z+2.72)/.48,(p.y-.245)/.175,.5,0.);
else if(id>.5&&x>.5&&p.z>2.02&&p.z<2.54&&p.y>.815&&p.y<.975)q=vec4((p.z-2.02)/.52,(p.y-.815)/.16,.75,0.);
else if(id<.5&&x>.79&&p.z>-.935&&p.z<-.545&&p.y>.295&&p.y<.525)q=vec4((p.z+.935)/.39,(p.y-.295)/.23,.5,.1094);
else if(id<.5&&x<.3&&p.z>-1.72&&p.z<-1.0&&p.y>.585&&p.y<.745)q=vec4((p.z+1.72)/.72,(p.y-.585)/.16,.75,.1094);
if(q.x>=0.){if(sx>0.)q.x=1.-q.x;t=texture2D(dec,q.zw+q.xy*vec2(.25,.1094));}}
if(id<.5&&N.y>.35&&p.z<-1.79&&p.z>-2.5&&x<.125)t=texture2D(dec,vec2(.25-p.x*1.55,.015+(p.z+2.5)*.68));
if(id<.5&&p.z>-.2&&p.z<.03&&p.y<.02&&p.y>-.13&&N.z>.2&&x<.46)t=texture2D(dec,vec2(.75+p.x*.62,.375+(p.y+.045)*1.75));
c=mix(c,t.rgb,t.a);if(id<.5){float d=9.;if(p.y>.62&&p.z>.12)d=min(abs(p.z-.36+(p.y-.8)*.3),abs(p.z-1.22));else if(x>.40&&p.z>-.7&&p.z<1.6)d=min(abs(p.z+.52),abs(p.z-1.05-(p.y-.4)*.5));else if(p.z<-.9&&p.z>-1.5)d=abs(p.z+1.18);c*=1.-.62*(1.-aa(d-.0022))*clamp(1.6-length(vViewPosition)/9.,0.,1.);}}
` + HEL : ''}
${live ? '' : 'if(rb>.5&&vO.x>.1&&id<3.5){float r=length(vO.yz);if(r>.2265&&r<.25){vec3 h=.5+.5*cos(6.2832*(atan(vO.y,vO.z)/6.2832+vec3(0.,.33,.67)));c=mix(h*h*.8,vec3(.02,.12,.6),.15);}}'}
if(id>1.5&&id<2.5){vec2 w=vO.xz*170.;vec2 f=fract(w);float k=step(.5,mod(floor(w.x)+floor(w.y),2.));float fade=clamp(1.-length(vViewPosition)/5.,0.,1.);c*=1.+(k-.5)*.55*fade;}
if(id>5.5){float r=length(vO.yz);c*=.8+.5*smoothstep(.366,.375,r);c=mix(c,c*2.0+.01,smoothstep(.364,.373,r)*.6);}
diffuseColor.rgb=mix(c,vec3(.14,.12,.09),uDirt*.5*clamp(1.-vO.y*1.4,0.,1.));}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vM.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n' + (gloss ? '{float i=MID;material.clearcoat*=(i<1.5||(i>3.5&&i<4.5))?1.:0.;}' : ''))
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n{float ao=clamp(1.-(floor(vM.z+.5)-vM.z)/.45,0.,1.);ao=mix(ao,1.,.08);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(ao,1.,.55);reflectedLight.directSpecular*=mix(ao,1.,.3);' + (gloss ? 'clearcoatSpecularIndirect*=ao;' : '') + '}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(MID>4.5&&MID<5.5)totalEmissiveRadiance+=vec3(3.4,.02,.015)*uRain;');
  }; m.customProgramCacheKey = () => 'car' + live + gloss + lv; return m;
}
// 뒤쪽 빨간 불빛 번짐: 차 전부를 점 하나씩으로 한 번에 그린다. 뒤에서 볼 때만 보인다
export class TailLights {
  constructor(scene, n = 24) {
    const g = this.g = new THREE.BufferGeometry(); this.p = new Float32Array(n * 3); this.a = new Float32Array(n); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('a', new THREE.BufferAttribute(this.a, 1)); this.h = { value: 800 };
    this.m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { h: this.h }, vertexShader: 'attribute float a;uniform float h;varying float k;void main(){vec4 q=modelViewMatrix*vec4(position,1.);float s=.62*h*projectionMatrix[1][1]*.5/max(.5,-q.z);k=a*min(1.,s/7.+.25);q.xyz*=1.-.12/max(1.,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=a>0.?max(s,7.):0.;}', fragmentShader: 'varying float k;void main(){float r=length(gl_PointCoord-.5)*2.,f=max(0.,1.-r);gl_FragColor=vec4(vec3(1.,.05,.035)*(f*f*f*1.5+smoothstep(.22,.05,r)*1.2)*k,1.);}' })); this.m.frustumCulled = false; this.m.renderOrder = 9; scene.add(this.m);
  }
  update(list, eye, h) { this.h.value = h; let i = 0; for (const e of list) { if (i >= this.a.length) break; if (e.gone) continue; const r = e.v.root; e.v.body.updateWorldMatrix(true, false); /* 이번 프레임의 차 위치로. 안 그러면 빛이 한 박자 늦게 따라온다 */ P1.set(0, ...e.v.S.x.tail).applyMatrix4(e.v.body.matrixWorld); Z1.set(0, 0, 1).applyQuaternion(r.quaternion); E1.copy(eye).sub(P1).normalize(); this.a[i] = e.lamp * clamp(E1.dot(Z1) * 1.6 - .1, 0, 1); P1.toArray(this.p, i * 3); i++; } for (; i < this.a.length; i++) this.a[i] = 0; this.g.attributes.position.needsUpdate = this.g.attributes.a.needsUpdate = true; }
}
// 후미등 밝기: 주행 중 늘 켜져 있고, 비나 피트에서는 천천히, 감속해 전기를 모을 때는 빠르게 깜빡인다
export const lampOf = (c, wet, t) => (wet ? (t * 4 % 1 < .5 ? 1 : .12) : c.brk > .08 && Math.abs(c.vx) > 14 ? (t * 9 % 1 < .55 ? 1 : .25) : .5);
const Z = new THREE.Vector3(), Yv = new THREE.Vector3(), Xv = new THREE.Vector3(), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), X1 = new THREE.Vector3(), Y1 = new THREE.Vector3(), Z1 = new THREE.Vector3(), P1 = new THREE.Vector3(), E1 = new THREE.Vector3();
const MW = 384, MH = 98, BULGE = .5;
export class CarView {
  constructor(t, num, code, hi) {
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); const S = this.S = SH[shapeOf(t)], tex = real(t) ? S.tex[hi ? 1 : 0] || S.tex[1] || S.tex[0] : null, mat = this.mat = carMat(t, num, code, null, CarView.lite ? (hi ? 1024 : 512) : hi ? 2048 : 1024, S, tex), L = hi && S.full || S.mid, add = (g, m = mat, p = this.body) => { const q = new THREE.Mesh(g, m); q.renderOrder = -1; q.castShadow = q.receiveShadow = true; p.add(q); return q; };
    this.full = !!hi; this.shell = add(bodyOf(S, 0, this.full)); this.mask = 0; this.ty = -1; this.driver = add(hi ? G.driver : G.mid.driver); this.driver.position.set(0, S.dy * .4, S.dz); this.flap = add(L.flap); this.flap.position.set(0, ...S.x.flap); this.steer = add(G.steer, G.steerMat); this.steer.position.copy(G.sp).add(P1.set(0, S.dy, S.dz)); this.axis = new THREE.Vector3(0, 0, 1);
    this.wheels = [[-WX[0], -1.8, 'wf'], [WX[0], -1.8, 'wf'], [-WX[1], 1.8, 'wr'], [WX[1], 1.8, 'wr']].map(([x, z, k], i) => { const p = new THREE.Group(); p.position.set(x, WR, z); this.root.add(p); const f = new THREE.Group(); if (x < 0) f.rotation.y = Math.PI; p.add(f); const w = add(hi ? G[k] : G.mid[k], t.id === 'MCL' ? G.wheelMatR : G.wheelMat, f), r = new THREE.Mesh(G.ring[k], G.ringMat[1]); w.add(r); return { p, w, r, k, a: 0, left: x < 0 }; });
    this.far = add(lodOf(S, 0, 1), carMat(t, num, code, mat.userData.u, 0, S, tex)); this.far.visible = false; this.sh = add(this.far.geometry, G.ghost ||= new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); this.sh.visible = false; this.sm = 0; this.lv = 0; this.fm = 0;
    this.blob = new THREE.Mesh(G.blob, G.blobMat); this.blob.position.y = .02; this.blob.renderOrder = 2; this.root.add(this.blob); this.roll = this.pitch = this.heave = 0; this.fl = 0; this.hi = hi;
    if (hi) {
      // 거울 두 장: 한 그림의 아래 절반이 왼쪽, 위 절반이 오른쪽
      this.mirT = new THREE.WebGLRenderTarget(MW, MH * 2, { type: THREE.HalfFloatType }); this.mirT.scissorTest = true; this.mirCam = new THREE.PerspectiveCamera(); this.mirCam.matrixAutoUpdate = false; const mm = new THREE.MeshBasicMaterial({ map: this.mirT.texture, color: 0xdfe4ea });
      const X = S.x.mir; this.mir = [-1, 1].map((sg, k) => { const g = new THREE.PlaneGeometry(X[5], X[6]), uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, 1 - uv.getX(i), (uv.getY(i) + k) / 2); const m = new THREE.Mesh(g, mm); m.position.set(sg * X[0], X[1], X[2]); m.rotation.order = 'YXZ'; m.rotation.set(X[3], sg * X[4], 0); m.visible = false; this.body.add(m); return m; });
      this.lcd = document.createElement('canvas'); this.lcd.width = 256; this.lcd.height = 144; this.lt = new THREE.CanvasTexture(this.lcd); this.lt.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(.1026, .0593), new THREE.MeshBasicMaterial({ map: this.lt, toneMapped: true })); s.position.z = .0022; this.steer.add(s);
      this.leds = []; for (let i = 0; i < 12; i++) { const m = new THREE.MeshBasicMaterial({ color: 0x111111 }), l = new THREE.Mesh(new THREE.CircleGeometry(.0032, 10), m); l.position.set((i - 5.5) * .0085, .0385, .0125); this.steer.add(l); this.leds.push(m); }
    }
  }
  // 파손과 타이어 종류를 모델에 반영
  sync(c) {
    const b = this.full ? ((c.fw[0] > .12 ? 1 : 0) | (c.fw[1] > .12 ? 2 : 0) | (c.rw > .2 ? 4 : 0)) & ~c.off : 0; if (this.mask !== c.off || this.bent !== b) { const m = this.mask = c.off; this.bent = b; this.shell.geometry = bodyOf(this.S, (m | b) & 7, this.full); this.flap.visible = !((m | b) & 4); if (b && !this.loose) this.loose = [0, 1, 2].map((i) => { const q = new THREE.Mesh(partGeo(i, this), this.mat); q.renderOrder = -1; q.castShadow = q.receiveShadow = true; this.body.add(q); return q; }); this.loose?.forEach((q, i) => { q.visible = !!(b >> i & 1); }); this.wheels.forEach((w, i) => { w.w.visible = !(m >> (3 + i) & 1); }); } if (this.ty !== c.ty) { this.ty = c.ty; for (const w of this.wheels) w.r.material = G.ringMat[c.ty]; }
  }
  // 부서졌지만 아직 붙어 있는 날개: 붙은 자리를 축으로 처지고 흔들린다
  sag(c, t) {
    const j = Math.sin(t * 47) * Math.min(1, Math.abs(c.vx) / 50) * .03; for (let i = 0; i < 3; i++) { const q = this.loose[i]; if (!q.visible) continue; const k = clamp((i < 2 ? c.fw[i] : c.rw * .67) / .5, 0, 1), sg = i ? 1 : -1; if (i < 2) { q.rotation.set(-.05 * k, -sg * .3 * k, -sg * (.07 * k + j * k)); P1.set(0, .2, -2.45); } else { q.rotation.set(.10 * k, .05 * k, (this.tip ||= Math.random() < .5 ? -1 : 1) * .24 * k + j * k); P1.set(0, .45, 2.35); } q.position.copy(P1).sub(E1.copy(P1).applyEuler(q.rotation)); }
  }
  place(T, c, dt, t) {
    this.sync(c); if (this.bent) this.sag(c, t);
    const o = this.o || (this.o = {}), s = Math.sin(c.psi), k = Math.cos(c.psi); const mx = c.x - s * .16, mz = c.z - k * .16; T.project(mx, mz, c.p.i, o);
    const H = (lon, lat) => { const q = this.q || (this.q = {}); T.project(mx - s * lon - k * lat, mz - k * lon + s * lat, o.i, q); return T.height(q); };
    const fl = H(1.8, .84), fr = H(1.8, -.84), rl = H(-1.8, .8), rr = H(-1.8, -.8), y = (fl + fr + rl + rr) / 4; Z.set(s * 3.6, (rl + rr - fl - fr) / 2, k * 3.6).normalize(); Xv.set(k * 1.64, (fr + rr - fl - rl) / 2, -s * 1.64).normalize(); Yv.crossVectors(Z, Xv).normalize(); Xv.crossVectors(Yv, Z); M4.makeBasis(Xv, Yv, Z); Q.setFromRotationMatrix(M4);
    this.root.position.set(mx, this.yy = this.yy === undefined || dt === 0 ? y : y, mz); this.root.quaternion.copy(Q);
    const v = Math.abs(c.vx), n = Math.sin(t * 61 + mx) * .5 + Math.sin(t * 97) * .5, kb = c.surf.some((q) => q === 1) ? 1 : c.surf.some((q) => q > 1) ? 1.6 : .22, e = clamp(dt * 11, 0, 1);
    this.pitch += (clamp(-c.ax * .00028, -.006, .012) + n * kb * Math.min(v, 60) * .000055 - this.pitch) * e; this.roll += (clamp(c.ay * .00042, -.02, .02) - this.roll) * e; this.heave += (-Math.min(.022, v * v * 3.0e-6) + n * kb * Math.min(v, 60) * .00012 - this.heave) * e;
    this.body.rotation.set(-this.pitch, 0, -this.roll); this.body.position.y = this.heave; this.fl += ((c.drs ? OPEN : 0) - this.fl) * clamp(dt * 14, 0, 1); this.flap.rotation.x = this.fl; const wo = c.off >> 3; this.sg = (this.sg || 0) + ((wo ? 1 : 0) - (this.sg || 0)) * clamp(dt * 9, 0, 1); if (wo) { const L = (wo & 1 || wo & 4 ? 1 : 0) - (wo & 2 || wo & 8 ? 1 : 0), Fz = (wo & 3 ? 1 : 0) - (wo & 12 ? 1 : 0); this.body.rotation.x -= Fz * .035 * this.sg; this.body.rotation.z += L * .05 * this.sg; this.body.position.y -= .055 * this.sg; } const fl4 = c.flat; if (fl4[0] + fl4[1] + fl4[2] + fl4[3]) { this.body.rotation.z += (fl4[0] + fl4[2] - fl4[1] - fl4[3]) * .022; this.body.rotation.x -= (fl4[0] + fl4[1] - fl4[2] - fl4[3]) * .012; } if (c.jack) this.lift = Math.min(1, (this.lift || 0) + dt * 6); else this.lift = Math.max(0, (this.lift || 0) - dt * 9); this.root.position.y += .09 * this.lift; this.steer.quaternion.setFromAxisAngle(this.axis, c.steer * 5.5);
    for (let i = 0; i < 4; i++) { const w = this.wheels[i]; let av = c.vx / WR; if (i > 1) av *= 1 + c.spin * .8; if (c.lock > .3 && i < 2) av *= 1 - c.lock; w.a += av * dt; w.w.rotation.x = w.left ? w.a : -w.a; const su = c.su[i]; w.p.rotation.z = su * .27 * (w.left ? -1 : 1); w.p.position.y = c.flat[i] ? WR - .06 : WR; if (i < 2) w.p.rotation.y = c.steer + su * .14 * (w.left ? 1 : -1); }
  }
  // 거울 한 장(k: 0 왼쪽, 1 오른쪽)을 그린다. 눈을 거울면 너머로 옮긴 자리에서 거울 테두리를 창틀 삼아 뒤를 본다. 실제 거울처럼 볼록해서 조금 넓게 보인다
  mirrors(R, scene, eye, k) {
    const c = this.mirCam, m = this.mir[k], T = this.mirT, [, , , , , GW, GH] = this.S.x.mir; m.updateWorldMatrix(true, false); m.matrixWorld.extractBasis(X1, Y1, Z1); P1.setFromMatrixPosition(m.matrixWorld); E1.copy(eye).sub(P1); const h = E1.dot(Z1); if (h < .02) return;
    E1.addScaledVector(Z1, -2 * h).multiplyScalar(BULGE); const d = -E1.dot(Z1), x = E1.dot(X1), y = E1.dot(Y1), q = (d + .01) / d; // 카메라는 거울 뒤에서 +Z1을 본다. 오른쪽은 -X1
    c.matrixWorld.makeBasis(X1.clone().negate(), Y1, Z1.clone().negate()).setPosition(E1.add(P1)); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.matrixWorldAutoUpdate = false; c.projectionMatrix.makePerspective((x - GW / 2) * q, (x + GW / 2) * q, (GH / 2 - y) * q, (-GH / 2 - y) * q, d + .01, 700); c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const su = R.shadowMap.autoUpdate, tm = R.toneMapping; for (const g of this.mir) g.visible = false; R.shadowMap.autoUpdate = false; R.toneMapping = THREE.NoToneMapping; T.viewport.set(0, k * MH, MW, MH); T.scissor.copy(T.viewport); R.setRenderTarget(T); R.clear(); R.render(scene, c); R.setRenderTarget(null); R.shadowMap.autoUpdate = su; R.toneMapping = tm; for (const g of this.mir) g.visible = true;
  }
  detail(d) {
    const lv = d < (CarView.lite ? 24 : 34) ? 0 : d < (CarView.lite ? 85 : 120) ? 1 : 2, n = !lv; if (lv && (lv !== this.lv || this.fm !== this.mask)) { this.fm = this.mask; this.far.geometry = lodOf(this.S, this.mask, lv); } this.lv = lv; this.far.visible = !n; this.far.castShadow = d < (CarView.lite ? 36 : 60); const own = this.hi || d < (CarView.lite ? 5 : 9); if (n && own !== this.full) { this.full = own; const L = own ? G : G.mid; this.bent = -1; this.shell.geometry = bodyOf(this.S, this.mask & 7, own); this.flap.geometry = (own && this.S.full || this.S.mid).flap; this.loose?.forEach((q) => { q.visible = false; }); this.driver.geometry = L.driver; for (const w of this.wheels) w.w.geometry = L[w.k]; } this.shell.visible = n; this.steer.visible = n && own; this.flap.visible = lv < 2 && !((this.mask | (this.bent > 0 ? this.bent : 0)) & 4); if (this.bent > 0) for (let i = 0; i < 3; i++) this.loose[i].visible = n && !!(this.bent >> i & 1); this.driver.visible = n && !this.cockpit; this.blob.visible = d < 220;
    const cast = own && !CarView.lite, sh = n && !cast; const sl = CarView.lite || d > 16 ? 2 : 1, sk = this.mask * 4 + sl; if (sh && this.sm !== sk) { this.sm = sk; this.sh.geometry = lodOf(this.S, this.mask, sl); } this.sh.visible = sh; // 다른 차의 그림자는(모바일은 내 차도) 가벼운 모양으로 드리운다
    for (const w of this.wheels) { w.p.visible = n; w.w.castShadow = cast; } for (const m of [this.shell, this.driver, this.steer, this.flap, ...this.loose || []]) m.castShadow = cast;
  }
  dispose() { this.root.traverse((m) => { if (m.isMesh && m.geometry.type !== 'BufferGeometry') m.geometry.dispose(); }); this.mirT?.dispose(); this.lt?.dispose(); this.mat.userData.u.dec.value?.dispose(); this.mat.dispose(); this.far.material.dispose(); }
  display(c, info) {
    const g = this.lcd.getContext('2d'); g.fillStyle = '#05070a'; g.fillRect(0, 0, 256, 144); const F = '"Saira Condensed",Arial'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = `800 92px ${F}`; g.fillText(c.rev ? 'R' : c.v < .5 && c.thr === 0 ? 'N' : c.gear, 128, 72); g.font = `700 40px ${F}`; g.fillText(Math.round(c.v * 3.6), 48, 40); g.fillStyle = info.dc || '#ddd'; g.font = `700 34px ${F}`; g.fillText(info.delta || '', 206, 40); g.fillStyle = '#8b98a5'; g.font = `600 22px ${F}`; g.fillText('L' + info.lap, 48, 82); g.fillText('P' + info.pos, 206, 82); g.fillStyle = '#1c242c'; g.fillRect(10, 118, 236, 16); g.fillStyle = c.ersOn ? '#ffe14a' : '#34d17a'; g.fillRect(10, 118, 236 * c.ers / 4e6, 16); if (c.drs) { g.fillStyle = '#25e07b'; g.fillRect(176, 96, 62, 20); g.fillStyle = '#000'; g.font = `800 18px ${F}`; g.fillText('DRS', 207, 107); } this.lt.needsUpdate = true;
    const r = clamp((c.rpm / 12000 - .80) / .17, 0, 1) * 12, bl = c.rpm > 11750 && performance.now() % 120 < 60; this.leds.forEach((m, i) => m.color.set(i < r && !bl ? (i < 4 ? 0x20ff50 : i < 8 ? 0xff2818 : 0x3a5cff) : 0x101214));
  }
}
