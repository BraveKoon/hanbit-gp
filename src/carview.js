import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp } from './track.js';
import { ctex } from './tex.js';
import { TYRES } from './tyres.js';
// 재질 이름 -> [색, 거칠기, 금속성, id]
const MT = { paint: ['#fff', .34, .25, 0], accent: ['#fff', .34, .25, 1], carbon: ['#17181a', .42, .35, 2], dark: ['#050505', .95, 0, 3], metal: ['#8a817a', .32, 1, 3], halo: ['#101113', .4, .4, 2], suit: ['#1a1c22', .9, 0, 3], accent2: ['#e8b90c', .5, 0, 3], mirror: ['#aeb8c2', .06, 1, 3], visor: ['#0a0d14', .06, .9, 3], helmet: ['#fff', .22, .1, 4], rainlight: ['#400', .5, 0, 5], tyre: ['#0d0d0d', .86, 0, 6], rim: ['#6d7076', .34, .8, 3], hub: ['#b9bcc2', .3, 1, 3] };
let G = null;
const FLAP = [1.020, 2.548], OPEN = .74; // DRS 플랩: 뒤쪽 위 모서리를 축으로 앞쪽이 들려 틈이 열린다
// DRS 작동기와 연결봉
function rod() { const g = new THREE.BoxGeometry(.05, .05, .20).toNonIndexed(); g.deleteAttribute('uv'); g.translate(0, .945, 2.30); const n = g.attributes.position.count; g.setAttribute('aC', new THREE.BufferAttribute(new Float32Array(n * 3).fill(.02), 3)); const M = new Float32Array(n * 3); for (let i = 0; i < n; i++) M.set([.35, .5, 3], i * 3); g.setAttribute('aM', new THREE.BufferAttribute(M, 3)); return g; }
// 떨어져 나간 부품 비트(0 왼쪽 앞날개, 1 오른쪽 앞날개, 2 뒷날개)를 뺀 차체
const bodyOf = (m) => (G.bodies[m] ||= mergeGeometries([G.core, ...G.part.filter((_, i) => !(m >> i & 1))]));
export const partGeo = (b) => (b < 2 ? G.part[b] : b === 2 ? G.crash : b < 5 ? G.wf : G.wr);
export async function loadCar() {
  const L = new GLTFLoader(), base = import.meta.env.BASE_URL, [a, b] = await Promise.all([L.loadAsync(base + 'models/car.glb'), L.loadAsync(base + 'models/wheels.glb')]); a.scene.updateMatrixWorld(true); b.scene.updateMatrixWorld(true);
  const take = (root, f, dz = 0, dy = 0) => { const gs = []; root.traverse((m) => { if (!m.isMesh || !f(m.name)) return; const g = new THREE.BufferGeometry(), src = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry; g.setAttribute('position', src.attributes.position.clone()); g.setAttribute('normal', src.attributes.normal.clone()); g.applyMatrix4(m.matrixWorld); g.translate(0, dy, dz); const n = g.attributes.position.count, [c, r, me, id] = MT[m.material.name] || MT.carbon, col = new THREE.Color(c), C = new Float32Array(n * 3), M = new Float32Array(n * 3); for (let i = 0; i < n; i++) { col.toArray(C, i * 3); M[i * 3] = r; M[i * 3 + 1] = me; M[i * 3 + 2] = id; } g.setAttribute('aC', new THREE.BufferAttribute(C, 3)); g.setAttribute('aM', new THREE.BufferAttribute(M, 3)); gs.push(g); }); return mergeGeometries(gs); };
  const DRV = ['helmet', 'visor', 'driver'], SEP = ['steering', 'rwflap', ...DRV, 'headrest'], FW = ['fw1', 'fw2', 'fw3', 'fw4', 'fwend'], RW = ['rw1', 'rwend'];
  const half = (g, sg) => { const n = g.attributes.position.count, P = g.attributes.position.array, keep = []; for (let i = 0; i < n; i += 3) if (Math.sign(P[i * 3] + P[i * 3 + 3] + P[i * 3 + 6] || 1) === sg) keep.push(i, i + 1, i + 2); const o = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'aC', 'aM']) { const a = g.attributes[k].array, b = new Float32Array(keep.length * 3); keep.forEach((v, j) => { b[j * 3] = a[v * 3]; b[j * 3 + 1] = a[v * 3 + 1]; b[j * 3 + 2] = a[v * 3 + 2]; }); o.setAttribute(k, new THREE.BufferAttribute(b, 3)); } return o; }; // 앞날개를 좌우로 나눈다
  const st = a.scene.getObjectByName('steering'), sp = new THREE.Vector3(0, .6, -.455); void st;
  const stay = (sg) => { const A = new THREE.Vector3(sg * .43, .715, -.5), B = new THREE.Vector3(sg * .25, .575, -.42), g = new THREE.CylinderGeometry(.008, .010, A.distanceTo(B), 8).toNonIndexed(); g.deleteAttribute('uv'); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), A.clone().sub(B).normalize())); g.translate(...A.add(B).multiplyScalar(.5).toArray()); const n = g.attributes.position.count, C = new Float32Array(n * 3).fill(.01), M = new Float32Array(n * 3); for (let i = 0; i < n; i++) M.set([.4, .3, 2], i * 3); g.setAttribute('aC', new THREE.BufferAttribute(C, 3)); g.setAttribute('aM', new THREE.BufferAttribute(M, 3)); return g; };
  const fw = take(a.scene, (n) => FW.includes(n)), core = mergeGeometries([take(a.scene, (n) => ![...SEP, ...FW, ...RW].includes(n)), stay(1), stay(-1), rod(0)]);
  G = { core, bodies: {}, part: [half(fw, -1), half(fw, 1), take(a.scene, (n) => RW.includes(n))], driver: take(a.scene, (n) => DRV.includes(n) || n === 'headrest'), flap: take(a.scene, (n) => n === 'rwflap', -FLAP[1], -FLAP[0]), steer: take(a.scene, (n) => n === 'steering', .455, -.6), sp, wf: take(b.scene, (n) => n.startsWith('wf_')), wr: take(b.scene, (n) => n.startsWith('wr_'), -1) };
  G.crash = take(a.scene, (n) => [...RW, 'rwflap'].includes(n));
  const side = (col, word) => ctex(512, 512, (g, w) => { g.clearRect(0, 0, w, w); g.translate(w / 2, w / 2); const R = w / 2, ring = (r, l, c) => { g.strokeStyle = c; g.lineWidth = l; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }; for (const o of [0, Math.PI]) { g.strokeStyle = col; g.lineWidth = 24; g.beginPath(); g.arc(0, 0, R * .80, o + .55, o + Math.PI - .55); g.stroke(); g.fillStyle = '#e9e9e6'; g.font = '800 44px "Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; const t = word; for (let i = 0; i < t.length; i++) { g.save(); g.rotate(o + (i - (t.length - 1) / 2) * .15 + Math.PI / 2 - Math.PI / 2); g.translate(0, -R * .80); g.fillText(t[i], 0, 0); g.restore(); } } ring(R * .97, 2, 'rgba(120,120,120,.35)'); ring(R * .70, 2, 'rgba(120,120,120,.3)'); });
  G.ring = new THREE.CircleGeometry(.345, 48); G.ring.rotateY(Math.PI / 2); G.ringMat = TYRES.map((t) => new THREE.MeshStandardMaterial({ map: side(t.col, ['SOFT', 'MEDIUM', 'HARD', 'INTER', 'WET'][TYRES.indexOf(t)]), transparent: true, roughness: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  { const g = new THREE.RingGeometry(.236, .345, 48, 1), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / .69, .5 + p.getY(i) / .69); g.rotateY(Math.PI / 2); G.ring = g; }
  G.blob = new THREE.PlaneGeometry(2.5, 6.4); G.blob.rotateX(-Math.PI / 2); G.blobMat = new THREE.MeshBasicMaterial({ map: ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.filter = 'blur(13px)'; g.fillStyle = 'rgba(0,0,0,.80)'; g.fillRect(24, 30, w - 48, h - 60); }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  G.wheelMat = carMat(null); return G;
}
function decals(t, num, code) {
  return ctex(1024, 1024, (g, w) => { g.clearRect(0, 0, w, w); const lum = (c) => { const q = new THREE.Color(c); return q.r * .3 + q.g * .6 + q.b * .1; }, ink = lum(t.c1) > .35 ? '#10141c' : '#ffffff', F = '"Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.fillStyle = ink; g.font = `800 ${t.sp.length > 6 ? 190 : 230}px ${F}`; g.fillText(t.sp, 512, 140); // 사이드포드 (v .75~1)
    g.font = `800 250px ${F}`; g.fillStyle = t.c3; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 16; g.strokeText(num, 250, 395); g.fillText(num, 250, 395); g.fillStyle = '#fff'; g.font = `800 120px ${F}`; g.fillText(code, 600, 395); g.font = `700 54px ${F}`; g.fillText('DURU TYRES', 868, 395); // 엔진 커버 (v .5~.75)
    g.font = `800 330px ${F}`; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 22; g.strokeText(num, 256, 780); g.fillText(num, 256, 780); // 노즈
    g.fillStyle = '#fff'; g.font = `800 150px ${F}`; g.fillText(t.sp, 768, 640); // 리어윙
  });
}
export function carMat(t, num, code) {
  const C = (c) => new THREE.Color(c || '#000'), u = { c1: { value: C(t?.c1) }, c2: { value: C(t?.c2) }, c3: { value: C(t?.c3) }, pat: { value: t?.pat ?? 0 }, dec: { value: t ? decals(t, num, code) : null }, uRain: { value: 0 }, uDirt: { value: 0 } };
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, clearcoat: t ? 1 : 0, clearcoatRoughness: .06, roughness: .4, metalness: .2 }); m.userData.u = u; const live = !!t;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aC,aM;varying vec3 vC,vM,vO,vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=aC;vM=aM;vO=position;vNo=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vC,vM,vO,vNo;uniform vec3 c1,c2,c3;uniform float pat,uRain,uDirt;uniform sampler2D dec;
float aa(float x){float w=fwidth(x)*.7+1e-4;return smoothstep(-w,w,x);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n{vec3 c=vC;float id=floor(vM.z+.5);${live ? `
if(id<1.5){vec3 p=vO;float x=abs(p.x);float a,b;
if(pat<.5){float q=p.y-.34-.30*(p.z-.55)*step(-9.,p.z)+(x-.3)*.18;a=aa(-q+smoothstep(.2,2.4,p.z)*.42-.04);b=aa(.018-abs(-q+smoothstep(.2,2.4,p.z)*.42-.055));if(p.z<-1.35){a=aa(-p.z-2.18);b=aa(.012-abs(-p.z-2.17));}}
else if(pat<1.5){float q=.275+.035*p.z-p.y+.10*smoothstep(-.6,-2.5,p.z)*-1.;a=aa(q);b=aa(.011-abs(q));if(p.y>.62&&p.z>.2){a=aa(p.z-1.05-(p.y-.6)*.9);b=aa(.014-abs(p.z-1.05-(p.y-.6)*.9));}}
else{float wd=.055+.05*smoothstep(-2.4,.2,p.z);a=aa(wd-x)*step(.12,vNo.y);b=aa(.013-abs(x-wd-.022))*step(.12,vNo.y);if(x>.36){float q=p.z*.8-p.y*1.3-.02;a=aa(q-.55);b=max(aa(.022-abs(q-.50)),aa(.012-abs(q-.42)));}}
c=mix(c1,c2,a);c=mix(c,c3,b);if(id>.5){c=mix(c2,c3,aa(.02-abs(p.y-.80))*step(1.9,p.z));if(p.z<-1.9)c=mix(c2,c3,aa(x-.80));}
float sx=sign(p.x);vec3 N=normalize(vNo);vec4 t=vec4(0.);
if(id<.5&&abs(N.x)>.42){if(x>.42&&p.z>-.36&&p.z<1.02&&p.y<.62){vec2 q=vec2((p.z+.36)/1.38,(p.y-.245)/.34);if(sx>0.)q.x=1.-q.x;if(q.y>0.&&q.y<1.)t=texture2D(dec,vec2(q.x,.75+q.y*.25));}
else if(x<.25&&p.z>.42&&p.z<1.75&&p.y>.5){float yy=.725-.10*smoothstep(.5,1.75,p.z);vec2 q=vec2((p.z-.42)/1.33,(p.y-yy)/.28+.5);if(sx>0.)q.x=1.-q.x;if(q.y>0.&&q.y<1.)t=texture2D(dec,vec2(q.x,.5+q.y*.25));}}
if(id<.5&&N.y>.35&&p.z<-1.62&&p.z>-2.02&&x<.125)t=texture2D(dec,vec2(.25-p.x*1.55,.24+(p.z+1.82)*1.1));
if(id<.5&&p.z>-.2&&p.z<.2&&p.y<.2&&N.z>.2&&x<.46&&p.y>-.04)t=texture2D(dec,vec2(.75+p.x*.52,.375+(p.y-.075)*.85));
c=mix(c,t.rgb,t.a);}
if(id>3.5&&id<4.5){vec3 p=vO;c=mix(c1,c2,aa(p.y-.79));c=mix(c,c3,aa(.012-abs(p.y-.79)));c=mix(c,c3,aa(.018-abs(p.x)));}` : ''}
if(id>1.5&&id<2.5){vec2 w=vO.xz*170.;vec2 f=fract(w);float k=step(.5,mod(floor(w.x)+floor(w.y),2.));float fade=clamp(1.-length(vViewPosition)/5.,0.,1.);c*=1.+(k-.5)*.55*fade;}
if(id>5.5){float r=length(vO.yz);c*=.8+.5*smoothstep(.352,.36,r);c=mix(c,c*2.0+.01,smoothstep(.350,.358,r)*.6);}
diffuseColor.rgb=mix(c,vec3(.14,.12,.09),uDirt*.5*clamp(1.-vO.y*1.4,0.,1.));}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vM.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n' + (live ? 'material.clearcoat*=(vM.z<1.5||(vM.z>3.5&&vM.z<4.5))?1.:0.;' : ''))
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(vM.z>4.5&&vM.z<5.5)totalEmissiveRadiance+=vec3(9.,.12,.08)*uRain;');
  }; m.customProgramCacheKey = () => 'car' + live; return m;
}
const Z = new THREE.Vector3(), Yv = new THREE.Vector3(), Xv = new THREE.Vector3(), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion();
export class CarView {
  constructor(t, num, code, hi) {
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); const mat = this.mat = carMat(t, num, code), add = (g, m = mat, p = this.body) => { const q = new THREE.Mesh(g, m); q.castShadow = q.receiveShadow = true; p.add(q); return q; };
    this.shell = add(bodyOf(0)); this.mask = 0; this.ty = -1; this.driver = add(G.driver); this.flap = add(G.flap); this.flap.position.set(0, FLAP[0], FLAP[1]); this.steer = add(G.steer); this.steer.position.copy(G.sp); this.axis = new THREE.Vector3(0, Math.cos(1.2566), Math.sin(1.2566));
    this.wheels = [[-.845, -1.8, 'wf'], [.845, -1.8, 'wf'], [-.797, 1.8, 'wr'], [.797, 1.8, 'wr']].map(([x, z, k], i) => { const p = new THREE.Group(); p.position.set(x, .36, z); this.root.add(p); const f = new THREE.Group(); if (x < 0) f.rotation.y = Math.PI; p.add(f); const w = add(G[k], G.wheelMat, f), r = new THREE.Mesh(G.ring, G.ringMat[1]); r.position.x = (k === 'wf' ? .152 : .202) + .0055; w.add(r); return { p, w, r, a: 0, left: x < 0 }; });
    this.blob = new THREE.Mesh(G.blob, G.blobMat); this.blob.position.y = .02; this.blob.renderOrder = 2; this.root.add(this.blob); this.roll = this.pitch = this.heave = 0; this.fl = 0; this.hi = hi;
    if (hi) { this.mirT = new THREE.WebGLRenderTarget(384, 144, { type: THREE.HalfFloatType }); this.mirCam = new THREE.PerspectiveCamera(17, 384 / 144, .3, 900); const mm = new THREE.MeshBasicMaterial({ map: this.mirT.texture }); this.mir = [-1, 1].map((sg) => { const g = new THREE.PlaneGeometry(.150, .058), uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, 1 - (uv.getX(i) * .62 + (sg > 0 ? 0 : .38))); const m = new THREE.Mesh(g, mm); m.position.set(sg * .47, .74, -.4595); m.visible = false; this.body.add(m); return m; }); this.lcd = document.createElement('canvas'); this.lcd.width = 256; this.lcd.height = 144; this.lt = new THREE.CanvasTexture(this.lcd); this.lt.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(.125, .070), new THREE.MeshBasicMaterial({ map: this.lt, toneMapped: true })); s.rotation.x = -(Math.PI / 2 - 1.2566) * 1; s.position.copy(this.axis).multiplyScalar(.0175); this.steer.add(s); this.leds = []; for (let i = 0; i < 12; i++) { const m = new THREE.MeshBasicMaterial({ color: 0x111111 }), l = new THREE.Mesh(new THREE.CircleGeometry(.0034, 10), m); l.rotation.x = s.rotation.x; l.position.set((i - 5.5) * .0105, 0, 0).addScaledVector(this.axis, .0178).addScaledVector(new THREE.Vector3(0, Math.sin(1.2566), -Math.cos(1.2566)), .0425); this.steer.add(l); this.leds.push(m); } }
  }
  // 파손과 타이어 종류를 모델에 반영
  sync(c) {
    if (this.mask !== c.off) { const m = this.mask = c.off; this.shell.geometry = bodyOf(m & 7); this.flap.visible = !(m & 4); this.wheels.forEach((w, i) => { w.w.visible = !(m >> (3 + i) & 1); }); } if (this.ty !== c.ty) { this.ty = c.ty; for (const w of this.wheels) w.r.material = G.ringMat[c.ty]; }
  }
  place(T, c, dt, t) {
    this.sync(c);
    const o = this.o || (this.o = {}), s = Math.sin(c.psi), k = Math.cos(c.psi); const mx = c.x - s * .16, mz = c.z - k * .16; T.project(mx, mz, c.p.i, o);
    const H = (lon, lat) => { const q = this.q || (this.q = {}); T.project(mx - s * lon - k * lat, mz - k * lon + s * lat, o.i, q); return T.height(q); };
    const fl = H(1.8, .84), fr = H(1.8, -.84), rl = H(-1.8, .8), rr = H(-1.8, -.8), y = (fl + fr + rl + rr) / 4; Z.set(s * 3.6, (rl + rr - fl - fr) / 2, k * 3.6).normalize(); Xv.set(k * 1.64, (fr + rr - fl - rl) / 2, -s * 1.64).normalize(); Yv.crossVectors(Z, Xv).normalize(); Xv.crossVectors(Yv, Z); M4.makeBasis(Xv, Yv, Z); Q.setFromRotationMatrix(M4);
    this.root.position.set(mx, this.yy = this.yy === undefined || dt === 0 ? y : y, mz); this.root.quaternion.copy(Q);
    const v = Math.abs(c.vx), n = Math.sin(t * 61 + mx) * .5 + Math.sin(t * 97) * .5, kb = c.surf.some((q) => q === 1) ? 1 : c.surf.some((q) => q > 1) ? 1.6 : .22, e = clamp(dt * 11, 0, 1);
    this.pitch += (clamp(-c.ax * .00028, -.006, .012) + n * kb * Math.min(v, 60) * .000055 - this.pitch) * e; this.roll += (clamp(c.ay * .00042, -.02, .02) - this.roll) * e; this.heave += (-Math.min(.022, v * v * 3.0e-6) + n * kb * Math.min(v, 60) * .00012 - this.heave) * e;
    this.body.rotation.set(-this.pitch, 0, -this.roll); this.body.position.y = this.heave; this.fl += ((c.drs ? OPEN : 0) - this.fl) * clamp(dt * 14, 0, 1); this.flap.rotation.x = this.fl; const wo = c.off >> 3; this.sg = (this.sg || 0) + ((wo ? 1 : 0) - (this.sg || 0)) * clamp(dt * 9, 0, 1); if (wo) { const L = (wo & 1 || wo & 4 ? 1 : 0) - (wo & 2 || wo & 8 ? 1 : 0), Fz = (wo & 3 ? 1 : 0) - (wo & 12 ? 1 : 0); this.body.rotation.x -= Fz * .035 * this.sg; this.body.rotation.z += L * .05 * this.sg; this.body.position.y -= .055 * this.sg; } if (c.jack) this.lift = Math.min(1, (this.lift || 0) + dt * 6); else this.lift = Math.max(0, (this.lift || 0) - dt * 9); this.root.position.y += .09 * this.lift; this.steer.quaternion.setFromAxisAngle(this.axis, c.steer * 5.5);
    for (let i = 0; i < 4; i++) { const w = this.wheels[i]; let av = c.vx / .36; if (i > 1) av *= 1 + c.spin * .8; if (c.lock > .3 && i < 2) av *= 1 - c.lock; w.a += av * dt; w.w.rotation.x = w.left ? w.a : -w.a; const su = c.su[i]; w.p.rotation.z = su * .16 * (w.left ? -1 : 1); w.p.position.y = c.flat[i] ? .315 : .36; if (i < 2) w.p.rotation.y = c.steer + su * .14 * (w.left ? 1 : -1); }
  }
  mirrors(R, scene) { const c = this.mirCam; this.body.updateWorldMatrix(true, false); c.position.set(0, .98, 2.75).applyMatrix4(this.body.matrixWorld); this.body.getWorldQuaternion(c.quaternion); c.rotateY(Math.PI); const su = R.shadowMap.autoUpdate, tm = R.toneMapping; R.shadowMap.autoUpdate = false; R.toneMapping = THREE.NoToneMapping; R.setRenderTarget(this.mirT); R.clear(); R.render(scene, c); R.setRenderTarget(null); R.shadowMap.autoUpdate = su; R.toneMapping = tm; }
  detail(d) { const n = d < 45; for (const w of this.wheels) w.r.visible = n; const f = d < 220; this.driver.visible = f && !this.cockpit; this.steer.visible = f; this.blob.visible = f; for (const m of [this.driver, this.steer, this.flap]) m.castShadow = d < 14; this.shell.castShadow = d < 55; for (const w of this.wheels) w.w.castShadow = d < 32; }
  display(c, info) {
    const g = this.lcd.getContext('2d'); g.fillStyle = '#05070a'; g.fillRect(0, 0, 256, 144); const F = '"Saira Condensed",Arial'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = `800 92px ${F}`; g.fillText(c.rev ? 'R' : c.v < .5 && c.thr === 0 ? 'N' : c.gear, 128, 72); g.font = `700 40px ${F}`; g.fillText(Math.round(c.v * 3.6), 48, 40); g.fillStyle = info.dc || '#ddd'; g.font = `700 34px ${F}`; g.fillText(info.delta || '', 206, 40); g.fillStyle = '#8b98a5'; g.font = `600 22px ${F}`; g.fillText('L' + info.lap, 48, 82); g.fillText('P' + info.pos, 206, 82); g.fillStyle = '#1c242c'; g.fillRect(10, 118, 236, 16); g.fillStyle = c.ersOn ? '#ffe14a' : '#34d17a'; g.fillRect(10, 118, 236 * c.ers / 4e6, 16); if (c.drs) { g.fillStyle = '#25e07b'; g.fillRect(176, 96, 62, 20); g.fillStyle = '#000'; g.font = `800 18px ${F}`; g.fillText('DRS', 207, 107); } this.lt.needsUpdate = true;
    const r = clamp((c.rpm / 12000 - .80) / .17, 0, 1) * 12, bl = c.rpm > 11750 && performance.now() % 120 < 60; this.leds.forEach((m, i) => m.color.set(i < r && !bl ? (i < 4 ? 0x20ff50 : i < 8 ? 0xff2818 : 0x3a5cff) : 0x101214));
  }
}
