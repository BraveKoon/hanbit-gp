import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HW, clamp } from './track.js';
import { PitLane } from './pitlane.js';
import { rng, canvas, ctex, noiseTexture, patch } from './tex.js';
const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const BRANDS = [['HANBIT', '#0b2a6b', '#fff'], ['NAMU OIL', '#0c5c38', '#ffe26a'], ['VOLTA', '#111', '#e8ff3c'], ['MIRINAE', '#5a1a8a', '#fff'], ['SORA AIR', '#e9f2fa', '#0a5fb4'], ['KESTREL', '#c4161c', '#fff'], ['DURU TYRES', '#f2c200', '#151515'], ['ONNURI BANK', '#0e7f8c', '#fff'], ['PULSAR', '#151a22', '#ff6a2b'], ['BADA', '#e8ecef', '#c4161c']];
// 테마: 지면 색(어두운 풀, 밝은 풀, 마른 풀, 먼 산), 나무 배치
export const THEMES = {
  forest: { g: [[.060, .115, .022], [.135, .175, .045], [.19, .175, .075], [.032, .062, .022]], trees: 5200, dens: .44, con: .5, hill: 1 },
  alpine: { g: [[.050, .098, .028], [.105, .150, .050], [.17, .155, .070], [.030, .056, .030]], trees: 7600, dens: .36, con: .12, hill: 1.7, peak: 430 },
  desert: { g: [[.40, .275, .150], [.52, .375, .215], [.46, .29, .15], [.36, .215, .115]], trees: 900, dens: .5, con: 9, hill: .75, palm: 1 },
  city: { g: [[.055, .092, .030], [.105, .135, .048], [.12, .12, .10], [.040, .052, .034]], trees: 700, dens: .42, con: 9, hill: .12, city: 1 },
};
export const CONDITIONS = {
  day: { sun: [.45, .62, .35], sunCol: 0xfff1dc, sunI: 3.9, hemi: .35, env: .88, fog: 0xb9cbdc, fogD: .00042, expo: 1.02, cloud: .46, wet: 0, top: [.13, .30, .66], hor: [.62, .75, .88], sunset: 0, lamp: 0 },
  sunset: { sun: [-.80, .17, .42], sunCol: 0xffa860, sunI: 3.6, hemi: .28, env: .85, fog: 0xd9a988, fogD: .00055, expo: .98, cloud: .52, wet: 0, top: [.14, .22, .46], hor: [.98, .58, .34], sunset: 1, lamp: 1 },
  night: { sun: [.32, .86, .30], sunCol: 0xdfe8ff, sunI: 2.1, hemi: .30, env: 1.0, fog: 0x0b1220, fogD: .00062, expo: 1.12, cloud: .35, wet: 0, top: [.006, .010, .026], hor: [.050, .058, .095], sunset: 0, lamp: 1, night: 1 },
  mixed: { sun: [.32, .66, .40], sunCol: 0xe9eef2, sunI: 1.7, hemi: .45, env: .92, fog: 0x9aa6b0, fogD: .0009, expo: 1.0, cloud: .92, wet: 0, sky: .5, top: [.24, .32, .44], hor: [.58, .65, .72], sunset: 0, lamp: 1 },
  rain: { sun: [.3, .7, .4], sunCol: 0xcfd8e2, sunI: .75, hemi: .55, env: .95, fog: 0x8b969f, fogD: .0016, expo: 1.0, cloud: 1.0, wet: 1, top: [.33, .37, .42], hor: [.55, .59, .63], sunset: 0, lamp: 1 },
};

// 조명탑 불빛이 노면과 잔디에 떨어지는 자리 (uLD 간격)
const POOL = 'if(uLamp>.001){float q=(fract(vT.y/uLD+.5)-.5)*uLD;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.93,.80)*uLamp*exp(-q*q/820.);}';
const skyFS = `varying vec3 vP; uniform vec3 sunD,top,hor,mA; uniform float cloud,sunset,wet,night; uniform sampler2D nz;
float fb(vec2 p){return texture2D(nz,p).r*.6+texture2D(nz,p*2.3+.3).g*.28+texture2D(nz,p*6.1).b*.12;}
void main(){vec3 d=normalize(vP);float h=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.55));float s=max(dot(d,sunD),0.);
c+=mix(vec3(1.,.9,.7),vec3(1.,.45,.15),sunset)*(pow(s,6.)*.16*(1.+sunset)+pow(s,90.)*.35)*(1.-wet);
if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fb(p*.075+.13);float n2=fb((p+sunD.xz*.5)*.075+.13);float cv=smoothstep(1.02-cloud*.92,1.20-cloud*.66,n*1.55);cv=mix(cv,1.,wet*.55);
vec3 lit=mix(vec3(1.02,1.,.98),vec3(1.25,.72,.48),sunset);vec3 shd=mix(vec3(.60,.66,.74),vec3(.42,.33,.42),sunset);vec3 cc=mix(shd,lit,clamp(.55+(n-n2)*4.5,0.,1.));cc=mix(cc,vec3(.50,.54,.58)*(.75+n*.6),wet);
c=mix(c,cc,cv*smoothstep(.015,.16,d.y)*.92);}
c+=vec3(1.,.93,.8)*smoothstep(.99965,.9999,s)*14.*(1.-wet);
float a=atan(d.x,d.z);float m1=.040+.075*texture2D(nz,vec2(a*.31831*.5,.21)).r+.022*texture2D(nz,vec2(a*1.2732*.5,.6)).g;float m2=.012+.060*texture2D(nz,vec2(a*.63662*.5,.77)).r+.014*texture2D(nz,vec2(a*2.5465*.5,.3)).g;
if(night>.5){c=mix(hor,top,pow(smoothstep(0.,.55,h),.6));vec2 sp=d.xz/(d.y+.35)*46.;vec2 id=floor(sp);float hs=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);float st=smoothstep(.16,.0,length(fract(sp)-.5))*step(.972,hs);c+=vec3(.75,.85,1.)*st*(hs-.97)*26.*smoothstep(.05,.3,d.y);float cl=fb(d.xz/(d.y+.16)*.075+.13);c+=hor*.55*smoothstep(.45,.75,cl)*smoothstep(.02,.2,d.y);}
vec3 fogc=hor*.96;c=mix(c,mix(vec3(.20,.29,.36)*(1.-night*.93),fogc,.62),smoothstep(m1+.0016,m1-.0016,d.y));c=mix(c,mix(mA*(1.-night*.93),fogc,.40),smoothstep(m2+.0016,m2-.0016,d.y));
gl_FragColor=vec4(c,1.);}`;

// 야자수: 휜 줄기와 깃털 모양 잎
function palm(g, cx, S, r) {
  const top = S * .30, bx = cx + (r() - .5) * 40; g.lineCap = 'round'; g.clearRect(cx - S / 2, 0, S, S);
  for (let i = 0; i < 60; i++) { const t = i / 60, y = S - t * (S - top), x = bx + (cx - bx) * Math.sin(t * 1.57); g.strokeStyle = `hsl(30,${24 + r() * 8}%,${24 + (i % 2) * 7 + r() * 5}%)`; g.lineWidth = 19 - t * 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 8); g.stroke(); }
  for (let f = 0; f < 21; f++) { const a = -Math.PI * (.02 + .96 * (f / 20)) + (r() - .5) * .2, L = 150 + r() * 60, drop = 95 + r() * 80; for (let i = 4; i < 46; i++) { const t = i / 46, x = cx + Math.cos(a) * L * t, y = top + Math.sin(a) * L * .62 * t + drop * t * t, w = 40 * Math.sin(Math.min(1, t * 1.25) * Math.PI * .82 + .25); for (const q of [-1, 1]) { g.strokeStyle = `hsl(${72 + r() * 22},${34 + r() * 12}%,${19 + r() * 16}%)`; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 12 + q * w * .28, y + w * .75); g.stroke(); } } }
}

export class World {
  constructor(T, renderer) {
    this.T = T; this.R = renderer; this.scene = new THREE.Scene(); this.noise = (World.nz ||= noiseTexture()); this.th = THEMES[T.def.theme]; const V = (a) => ({ value: new THREE.Vector3(...a) });
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < T.N; i++) { x0 = Math.min(x0, T.x[i]); x1 = Math.max(x1, T.x[i]); z0 = Math.min(z0, T.z[i]); z1 = Math.max(z1, T.z[i]); } this.box = { x0, x1, z0, z1, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 };
    this.u = { nz: { value: this.noise }, uWet: { value: 0 }, uLine: { value: 1 }, uTime: { value: 0 }, gA: V(this.th.g[0]), gB2: V(this.th.g[1]), gC: V(this.th.g[2]), gD: V(this.th.g[3]), uNight: { value: 0 }, uLamp: { value: 0 }, uLD: { value: T.len / Math.round(T.len / 90) }, uSt: { value: T.def.street ? 1 : 0 }, uSnow: { value: this.th.peak ? 1 : 0 } };
    this.sky(); this.lights(); this.road(); this.verge(); this.terrain(); this.barriers(); this.stands(); this.pit(); this.trees(); this.props(); if (this.th.city) this.city(); this.bake();
  }
  // 움직이지 않는 상자, 판, 원판을 재질과 구역별로 합쳐 그리기 호출을 줄이고, 앞의 것이 뒤를 가리도록 순서를 정한다
  bake() {
    const S = this.scene, cells = new Map(), mats = new Map(), gone = []; S.updateMatrixWorld(true);
    const sig = (m) => (m.emissiveMap || m.emissive?.getHex() || m.userData.on ? m.uuid : [m.map?.uuid, m.color.getHex(), m.roughness, m.metalness, m.side, m.transparent, m.alphaTest, m.depthWrite, m.polygonOffset && m.polygonOffsetFactor + ',' + m.polygonOffsetUnits].join('|'));
    S.traverse((m) => {
      const t = m.geometry?.type; if (!m.isMesh || m.isInstancedMesh) return; const rib = t === 'BufferGeometry' && m.geometry.attributes.aT && m.material !== this.roadMat && m.material !== this.vergeMat; if (!rib && (!['BoxGeometry', 'PlaneGeometry', 'CircleGeometry'].includes(t) || m.geometry.parameters.width > 500 || m.geometry.parameters.height > 500)) return; gone.push(m); const g = m.geometry; let at = m.matrixWorld.elements.slice(12); if (rib) { g.computeBoundingSphere(); at = g.boundingSphere.center.toArray(); } const ix = g.index.array, L = Array.isArray(m.material) ? g.groups.map((q) => [m.material[q.materialIndex], ix.slice(q.start, q.start + q.count)]) : [[m.material, ix]];
      for (const [mt, idx] of L) { const k = sig(mt); if (!mats.has(k)) mats.set(k, mt); const key = [k, rib, Math.floor(at[0] / 350), Math.floor(at[2] / 350), m.castShadow, m.receiveShadow, m.renderOrder].join('#'), o = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'uv']) o.setAttribute(a, g.attributes[a].clone()); o.setIndex([...idx]); o.applyMatrix4(m.matrixWorld); if (!cells.has(key)) cells.set(key, { mt: mats.get(k), m, L: [] }); cells.get(key).L.push(o); }
    });
    for (const m of gone) { const p = m.parent; p.remove(m); if (p !== S && !p.children.length) S.remove(p); }
    for (const c of cells.values()) { const m = new THREE.Mesh(mergeGeometries(c.L), c.mt); m.castShadow = c.m.castShadow; m.receiveShadow = c.m.receiveShadow; m.renderOrder = c.m.renderOrder; S.add(m); }
    S.updateMatrixWorld(true); S.traverse((m) => { if (!m.isMesh) return; m.matrixAutoUpdate = false; if (m.material.transparent || m.renderOrder) return; m.renderOrder = m.material === this.roadMat ? 1 : m.material === this.vergeMat ? 2 : m.isInstancedMesh && m.material.alphaTest ? 4 : m.geometry.type === 'PlaneGeometry' && m.geometry.parameters.width > 500 ? 3 : 0; });
  }
  sky() {
    this.skyU = { sunD: { value: new THREE.Vector3() }, top: { value: new THREE.Vector3() }, hor: { value: new THREE.Vector3() }, cloud: { value: .4 }, sunset: { value: 0 }, wet: { value: 0 }, night: { value: 0 }, mA: { value: new THREE.Vector3(...(this.th.palm ? [.36, .24, .15] : [.11, .19, .16])) }, nz: { value: this.noise } };
    this.skyScene = new THREE.Scene(); this.skyScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 64, 48), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: this.skyU, vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: skyFS })));
    this.skyRT = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.skyCam = new THREE.CubeCamera(.1, 100, this.skyRT); this.pm = new THREE.PMREMGenerator(this.R);
  }
  lights() {
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = true; const c = this.sun.shadow.camera; c.left = c.bottom = -52; c.right = c.top = 52; c.near = 1; c.far = 420; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -.00025; this.sun.shadow.normalBias = .035;
    this.hemi = new THREE.HemisphereLight(0xcfe0f2, 0x4a5236, .3); this.scene.add(this.sun, this.sun.target, this.hemi);
  }
  setCondition(name) {
    const c = CONDITIONS[name]; this.cond = c; this.condName = name; const U = this.skyU; this.sunDir = new THREE.Vector3(...c.sun).normalize(); U.sunD.value.copy(this.sunDir); U.top.value.set(...c.top); U.hor.value.set(...c.hor); U.cloud.value = c.cloud; U.sunset.value = c.sunset; U.wet.value = c.sky ?? c.wet; U.night.value = c.night || 0; this.u.uNight.value = c.night ? 1 : c.lamp ? .45 : 0;
    const tm = this.R.toneMapping; this.R.toneMapping = THREE.NoToneMapping; this.skyCam.update(this.R, this.skyScene); this.env?.dispose(); this.env = this.pm.fromCubemap(this.skyRT.texture); this.R.toneMapping = tm;
    this.scene.background = this.skyRT.texture; this.scene.environment = this.env.texture; this.scene.environmentIntensity = c.env; this.scene.fog = new THREE.FogExp2(c.fog, c.fogD);
    this.sun.color.set(c.sunCol); this.sun.intensity = c.sunI; this.hemi.intensity = c.hemi; this.u.uWet.value = c.wet; this.R.toneMappingExposure = c.expo;
    this.u.uLamp.value = c.night ? .8 : name === 'day' ? 0 : c.wet ? .2 : .14; if (this.halo) this.halo.opacity = c.night ? .8 : name === 'day' ? .3 : .55;
    for (const m of this.lamps || []) m.emissiveIntensity = c.lamp ? m.userData.on : m.userData.off;
  }
  setWet(w) { this.u.uWet.value = w; } // 달리는 중에 바뀌는 노면 물기
  follow(p) { const s = 3; const x = Math.round(p.x / s) * s, z = Math.round(p.z / s) * s; this.sun.target.position.set(x, p.y, z); this.sun.position.set(x, p.y, z).addScaledVector(this.sunDir, 200); }

  // lats(i) -> [[횡거리, 높이보정, a0..a3]] 형태의 단면을 트랙을 따라 압출
  ribbon(lats, i0 = 0, i1 = this.T.N, step = 1, flip = false) {
    const T = this.T, pos = [], at = [], uv = [], idx = []; let cols = 0, rows = 0; const o = {};
    for (let i = i0; i <= i1; i += step) {
      const ii = ((i % T.N) + T.N) % T.N, L = lats(ii, i); cols = L.length; rows++; o.i0 = ii; o.i = ii; o.u = 0;
      for (const [d, dy, a, b, c, e] of L) { o.d = d; pos.push(T.x[ii] + T.tz[ii] * d, T.height(o, d) + dy, T.z[ii] - T.tx[ii] * d); at.push(a ?? d, b ?? i * T.ds, c ?? 0, e ?? 0); uv.push(a ?? 0, b ?? 0); }
    }
    for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) { const a = r * cols + c, b = a + 1, d = a + cols, e = d + 1; flip ? idx.push(a, b, d, b, e, d) : idx.push(a, d, b, b, d, e); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(at, 4)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  chunk(make, mat, n = 14, o = {}) { const T = this.T, L = Math.ceil(T.N / n / 2) * 2; for (let i = 0; i < T.N; i += L) { const m = new THREE.Mesh(make(i, Math.min(T.N, i + L)), mat); m.receiveShadow = true; m.castShadow = !!o.cast; if (o.order) m.renderOrder = o.order; this.scene.add(m); } }

  road() {
    const T = this.T, U = this.u;
    this.roadMat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, metalness: 0 }), U, {
      vp: 'attribute vec4 aT; varying vec4 vT; varying vec3 vW;', v: 'vT=aT; vW=(modelMatrix*vec4(position,1.)).xyz;',
      fp: `varying vec4 vT; varying vec3 vW; uniform sampler2D nz; uniform float uWet,uLine,uLamp,uLD; float gPud;
float bnd(float x,float a,float b){float w=fwidth(x)*.75+.004;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`,
      color: `{float d=vT.x,s=vT.y;vec4 n0=texture2D(nz,vW.xz*.011),n1=texture2D(nz,vW.xz*.09),n2=texture2D(nz,vW.xz*.55),n3=texture2D(nz,vW.xz*2.1);
vec3 c=vec3(.098,.099,.104)*(.80+.42*n0.r)*(.84+.32*n1.g)*(.72+.56*n2.b)*(.70+.60*n3.a);
float patchy=step(.60,texture2D(nz,vec2(s*.0021,floor(d/3.5)*.17)).r);c*=1.-.10*patchy;
float seam=bnd(abs(d),.0,.03);c*=1.-.35*seam;
float g=exp(-pow((d-vT.z)/1.75,2.));float st=texture2D(nz,vec2(d*.12,s*.0016)).g;c*=1.-(.42*g*(.6+.8*st));
float side=exp(-pow((abs(d-vT.z)-.82)/.36,2.));c*=1.-.16*side;
float w=bnd(abs(d),${(HW - .32).toFixed(2)},${(HW - .14).toFixed(2)});c=mix(c,vec3(.70,.70,.68)*(.72+.4*n2.b),w*.92);
c*=1.-.45*uWet;gPud=uWet*smoothstep(.40,.62,n0.r*.6+n1.g*.4+g*.05);c*=1.-.35*gPud;diffuseColor.rgb*=c;}`,
      rough: `{float n=texture2D(nz,vW.xz*.55).b;roughnessFactor=mix(.93-.20*exp(-pow((vT.x-vT.z)/1.75,2.))-.1*n,mix(.38,.055,gPud),uWet);}`,
      normal: `if(vViewPosition.z<60.){float e=.012;vec2 p=vW.xz*.9;float a=texture2D(nz,p).b;vec2 gd=vec2(texture2D(nz,p+vec2(e,0.)).b-a,texture2D(nz,p+vec2(0.,e)).b-a);float k=.55*(1.-.94*gPud)*(1.-.5*uWet)*clamp(1.-length(vViewPosition)/60.,0.,1.);normal=normalize(normal+(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz*k);}`, emissive: POOL,
    });
    const lat = [-HW, -HW * .5, 0, HW * .5, HW]; this.chunk((a, b) => this.ribbon((ii, i) => lat.map((d) => [d, 0, d, i * T.ds, T.line.dAt(ii * T.ds)]), a, b), this.roadMat);
    // 출발선, 그리드 (데칼)
    const dm = (tex) => new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, depthWrite: false });
    const decal = (s, d, w, l, mat) => { const g = new THREE.PlaneGeometry(w, l); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mat), p = T.pos(s, d); m.position.set(p.x, p.y + .012, p.z); m.rotation.y = p.psi; m.receiveShadow = true; m.renderOrder = 1; this.scene.add(m); return m; };
    const chk = ctex(1024, 64, (g, w, h) => { for (let i = 0; i < 64; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#e8e8e6' : '#141414'; g.fillRect(i * 16, j * 16, 16, 16); } }); decal(0, 0, HW * 2 - .5, .9, dm(chk));
    const gridT = ctex(128, 256, (g, w, h) => { g.fillStyle = '#ececea'; g.fillRect(4, 6, 120, 9); g.fillRect(4, 6, 9, 150); g.fillRect(115, 6, 9, 150); }); const gm = dm(gridT);
    for (let i = 0; i < 20; i++) decal(-12 - i * 8 + 1.0, i % 2 ? -2.8 : 2.8, 2.7, 5.6, gm);
    const word = (t, c = '#ececea') => dm(ctex(512, 256, (g, w, h) => { g.fillStyle = c; g.font = '800 200px "Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 10); }));
    const dr = word('DRS'); for (const z of T.drs) { decal(z.on, 0, 7, 7, dr); decal(z.on - 6, 0, HW * 2 - 1, .35, dm(ctex(8, 8, (g) => { g.fillStyle = '#eee'; g.fillRect(0, 0, 8, 8); }))); }
  }
  verge() {
    const T = this.T, U = this.u;
    this.vergeMat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }), U, {
      vp: 'attribute vec4 aT; varying vec4 vT; varying vec3 vW;', v: 'vT=aT; vW=(modelMatrix*vec4(position,1.)).xyz;',
      fp: `varying vec4 vT; varying vec3 vW; uniform sampler2D nz; uniform float uWet,uSt,uLamp,uLD; uniform vec3 gA,gB2; float gR,gB;
vec3 grassC(vec3 w){vec4 a=texture2D(nz,w.xz*.0043),b=texture2D(nz,w.xz*.041),c=texture2D(nz,w.xz*.33),d=texture2D(nz,w.xz*1.7);vec3 g=mix(gA,gB2,clamp(a.r*1.1+b.g*.55-.35,0.,1.));g*=.55+.55*c.b+.38*d.a;return g;}
float bn(float x,float a,float b){float w=fwidth(x)*.75+.004;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`,
      color: `{float e=vT.x,s=vT.y,kb=vT.z,ty=vT.w;vec4 n1=texture2D(nz,vW.xz*.09),n2=texture2D(nz,vW.xz*.55),n3=texture2D(nz,vW.xz*2.3);
vec3 gr=grassC(vW);gr*=.90+.20*smoothstep(-.1,.1,sin(e*.72));vec3 tar=vec3(.120,.120,.124)*(.7+.35*n1.g)*(.7+.5*n2.b);vec3 grv=vec3(.42,.355,.26)*(.55+.55*n2.b)*(.55+.75*n3.a)*(.85+.3*n1.g);
float isG=smoothstep(.35,.65,1.-abs(ty-1.)+(n1.g-.5)*.4)*smoothstep(2.4,2.9,e+(n2.b-.5)*.9);float isT=smoothstep(1.35,1.65,ty);
vec3 c=gr;gR=1.;gB=1.;c=mix(c,grv,isG);c=mix(c,tar,isT);gR=mix(gR,.9,isT);
float str=isT*(1.-uSt)*bn(e,1.5,2.5);c=mix(c,vec3(.05,.20,.36)*(.7+.5*n2.b),str*.85);
float worn=smoothstep(.55,.0,e)*(1.-isT)*(1.-step(.5,kb));c=mix(c,vec3(.17,.135,.085)*(.6+.7*n2.b),worn*.75);
float K=step(.5,kb)*(1.-smoothstep(1.28,1.33,e));float q=fract(s/3.);float w=fwidth(s/3.)*1.2+.003;float rw=smoothstep(.5-w,.5+w,q)*(1.-smoothstep(1.-w,1.,q));vec3 kc=mix(vec3(.60,.022,.022),vec3(.74,.73,.70),rw);kc*=.70+.42*n2.b;kc=mix(kc,vec3(.06),(.30*n1.g+.20*smoothstep(.75,.15,e))*.8);
c=mix(c,kc,K);gR=mix(gR,.55,K);gB=1.-K;c*=1.-.38*uWet;diffuseColor.rgb*=c;}`,
      rough: `roughnessFactor=mix(gR,min(gR,.42),uWet*(.35+.65*max(1.-gB,smoothstep(1.35,1.65,vT.w))));`,
      normal: `if(vViewPosition.z<70.){float e=.01;vec2 p=vW.xz*1.3;float a=texture2D(nz,p).b;vec2 gd=vec2(texture2D(nz,p+vec2(e,0.)).b-a,texture2D(nz,p+vec2(0.,e)).b-a);normal=normalize(normal+(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz*2.4*gB*clamp(1.-length(vViewPosition)/70.,0.,1.));}`, emissive: POOL,
    });
    for (const sg of [1, -1]) { const S = sg > 0 ? T.L : T.R; this.chunk((a, b) => this.ribbon((ii, i) => { const w = S.w[ii] - HW, K = S.kerb[ii], ty = S.type[ii], s = i * T.ds; return [0, .3, .7, 1.05, 1.32, 2.6, Math.max(2.8, w * .5), Math.max(3, w), w + 4, w + 7].map((e, j) => [sg * (HW + e), j === 9 ? -5 : 0, e, s, K, ty]); }, a, b, 1, sg < 0), this.vergeMat); }
  }
  initHeight() {
    const T = this.T, st = 9, pts = []; for (let i = 0; i < T.N; i += st) pts.push([T.x[i], T.z[i], T.y[i], i]); this.hp = pts;
    const n = this.noise.image.data, S = 512, f = (x, y, ch) => { x = ((x % 1) + 1) % 1 * S; y = ((y % 1) + 1) % 1 * S; const i = x | 0, j = y | 0, u = x - i, v = y - j, g = (a, b) => n[((b % S) * S + a % S) * 4 + ch] / 255; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; }; this.nf = f;
    this.ground = (x, z) => {
      let a = 0, b = 0, m = 1e18, mi = 0; for (const p of pts) { const d = (p[0] - x) ** 2 + (p[1] - z) ** 2; const w = 1 / (d * d + 1e4); a += w * p[2]; b += w; if (d < m) { m = d; mi = p[3]; } }
      const d = Math.sqrt(m), dx = x - T.x[mi], dz = z - T.z[mi], left = dx * T.tz[mi] - dz * T.tx[mi] > 0, bw = (left ? T.L : T.R).w[mi]; const pit = !left && z > 0 && z < 75 && x > -430 && x < 465;
      const near = 1 - ss(bw + 1, bw + 22, d); let h = a / b; h = h * (1 - near) + T.y[mi] * near;
      h += this.th.hill * (ss(45, 260, d) * (f(x * .0011, z * .0011, 0) - .45) * 30 + ss(260, 1100, d) * (20 + 90 * f(x * .0006 + .4, z * .0006, 0))); if (this.th.peak) { const e = 1 - Math.abs(f(x * .00085 + .13, z * .00085 + .4, 0) * 2 - 1), q = f(x * .0042, z * .0042, 1) - .5; h += ss(300, 1150, d) * this.th.peak * (.22 + e * e * .85 + q * .34); } if (this.th.palm) h += ss(40, 160, d) * Math.abs(f(x * .0032, z * .0018, 1) - .5) * 26; if (this.th.city) h -= ss(75, 120, -z) * 16; return { h: h - .30 - 1.6 * (pit ? 1 : near), d, bw, mi, left, pit };
    };
  }
  terrain() {
    this.initHeight(); const n = 190, S = 3600, cx = this.box.cx, cz = this.box.cz, g = new THREE.PlaneGeometry(S, S, n, n); g.rotateX(-Math.PI / 2); g.translate(cx, 0, cz); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, this.ground(p.getX(i), p.getZ(i)).h); g.computeVertexNormals();
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 1 }), this.u, { vp: 'varying vec3 vW;', v: 'vW=position;', fp: 'varying vec3 vW;uniform sampler2D nz;uniform float uWet,uSnow;uniform vec3 gA,gB2,gC,gD;', color: `{vec4 a=texture2D(nz,vW.xz*.0043),b=texture2D(nz,vW.xz*.041),c=texture2D(nz,vW.xz*.33),d=texture2D(nz,vW.xz*1.7),l=texture2D(nz,vW.xz*.0011);vec3 g=mix(gA,gB2,clamp(a.r*1.1+b.g*.55-.35,0.,1.));g=mix(g,gC,smoothstep(.52,.75,l.r+a.g*.12)*.6);g*=.55+.55*c.b+.38*d.a;g=mix(g,gD*(.6+b.g),smoothstep(26.,60.,vW.y+30.*(b.g-.5)));if(uSnow>.5){vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float up=abs(fn.y),hh=vW.y+70.*(b.g-.5)+40.*(a.r-.5);g=mix(g,vec3(.17,.165,.16)*(.55+.9*b.r),smoothstep(110.,190.,hh)*(1.-.4*smoothstep(.8,.95,up)));g=mix(g,vec3(.80,.84,.90),smoothstep(205.,265.,hh)*smoothstep(.52,.74,up+.12*b.b));}diffuseColor.rgb*=g*(1.-.3*uWet);}` });
    // 안 보이는 쪽은 건너뛰도록 타일로 나눈다
    const K = 5, w = n / K, ix = g.index.array, A = p.array, v = new THREE.Vector3(); for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) { const L = [], box = new THREE.Box3(); for (let j = a * w; j < (a + 1) * w; j++) for (let i = b * w; i < (b + 1) * w; i++) { const k = (j * n + i) * 6; for (let q = 0; q < 6; q++) { L.push(ix[k + q]); box.expandByPoint(v.fromArray(A, ix[k + q] * 3)); } } const t = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) t.setAttribute(k, g.attributes[k]); t.setIndex(L); t.boundingBox = box; t.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); const mesh = new THREE.Mesh(t, m); mesh.receiveShadow = true; mesh.renderOrder = 3; this.scene.add(mesh); }
  }
  barriers() {
    const T = this.T, ads = ctex(4096, 128, (g, w, h) => { const n = BRANDS.length, W = w / n; BRANDS.forEach(([t, bg, fg], i) => { g.fillStyle = bg; g.fillRect(i * W, 0, W + 1, h); g.fillStyle = fg; g.font = `800 ${t.length > 8 ? 62 : 84}px "Saira Condensed",Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, (i + .5) * W, h / 2 + 5); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(i * W, 0, 3, h); }); const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, 'rgba(255,255,255,.12)'); s.addColorStop(1, 'rgba(0,0,0,.42)'); g.fillStyle = s; g.fillRect(0, 0, w, h); }, { repeat: 1 });
    const tec = ctex(256, 128, (g, w, h) => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#c9ced2' : '#aab2b8'; g.fillRect(i * 64, 0, 64, h); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(i * 64, 0, 4, h); } g.fillStyle = '#b01b20'; g.fillRect(0, 44, w, 40); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 42, w, 3); g.fillRect(0, 84, w, 3); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(20,20,20,${Math.random() * .16})`; g.fillRect(Math.random() * w, Math.random() * h, Math.random() * 40, 2); } }, { repeat: 1 });
    const arm = ctex(256, 128, (g, w, h) => { for (let j = 0; j < 3; j++) { const y = j * 43; const l = g.createLinearGradient(0, y, 0, y + 43); l.addColorStop(0, '#5d6468'); l.addColorStop(.25, '#c3c9cc'); l.addColorStop(.5, '#7e868a'); l.addColorStop(.75, '#c0c6c9'); l.addColorStop(1, '#4b5155'); g.fillStyle = l; g.fillRect(0, y, w, 43); } g.fillStyle = '#5c6266'; g.fillRect(0, 0, 12, h); }, { repeat: 1 });
    const M = (t, r = .7, m = 0) => new THREE.MeshStandardMaterial({ map: t, roughness: r, metalness: m, side: THREE.DoubleSide }); const mats = [M(ads), M(tec), M(arm, .5, .5)];
    const fence = ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(150,158,164,.95)'; g.lineWidth = 1.6; for (let i = -8; i < 17; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16 + 128, 128); g.moveTo(i * 16, 0); g.lineTo(i * 16 - 128, 128); g.stroke(); } g.fillStyle = 'rgba(120,128,134,1)'; g.fillRect(0, 0, w, 4); g.fillRect(0, 62, w, 3); }, { repeat: 1 });
    const fm = new THREE.MeshStandardMaterial({ map: fence, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: .6, metalness: .3, opacity: .75 });
    const posts = [], cols = 15;
    for (const sg of [1, -1]) {
      const S = sg > 0 ? T.L : T.R, kind = (i) => sg < 0 && T.pit.open(T.rel(i * T.ds)) ? 3 : S.type[i] ? 1 : (T.k[i] === 0 || Math.abs(T.k[i]) < .0022) && Math.floor(i / 90) % 3 !== 1 ? 0 : 2; let a = 0;
      while (a < T.N) { const k = kind(a); let b = a + 1; while (b < T.N && kind(b) === k && b - a < 160) b++; if (k === 3) { a = b; continue; } const H = k === 1 ? 1.25 : 1.05, per = [40, 6, 4][k]; const g = this.ribbon((ii, i) => { const w = S.w[ii], u = sg * i * T.ds / per; return [[sg * w, -.3, u, 0], [sg * w, H, u, 1], [sg * (w + (k === 1 ? .9 : .28)), H, u, 1], [sg * (w + (k === 1 ? .9 : .28)), -.6, u, 0]]; }, a, b, 1, sg > 0); const m = new THREE.Mesh(g, mats[k]); m.castShadow = m.receiveShadow = true; this.scene.add(m);
        if (!(sg < 0 && this.inPit(a * T.ds))) { const f = new THREE.Mesh(this.ribbon((ii, i) => { const w = S.w[ii] + .5, u = i * T.ds / 1.6; return [[sg * w, H - .1, u, 0], [sg * w, 3.6, u, 1.6], [sg * (w - .45), 4.2, u, 2]]; }, a, b, 1), fm); f.renderOrder = 3; this.scene.add(f); for (let i = a - a % 4; i < b; i += 4) { const q = T.pos(i * T.ds, sg * (S.w[i] + .56)); posts.push([q.x, q.y + 1.9, q.z, q.psi]); } } a = b; }
    }
    const pg = new THREE.InstancedMesh(new THREE.BoxGeometry(.09, 4.2, .09), new THREE.MeshStandardMaterial({ color: 0x8a9196, roughness: .5, metalness: .6 }), posts.length), o = new THREE.Object3D(); posts.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.y = p[3]; o.updateMatrix(); pg.setMatrixAt(i, o.matrix); }); pg.castShadow = false; this.scene.add(pg);
  }
  inPit(s) { const L = this.T.len; s = ((s % L) + L) % L; return s < 325 || s > L - 500; }
  stands() {
    const T = this.T, r = rng(5), crowd = ctex(2048, 128, (g, w, h) => {
      g.clearRect(0, 0, w, h); const pal = ['#c8cdd2', '#e9e9e6', '#b8262b', '#1d3f86', '#20242b', '#d98a1d', '#2f6f4a', '#8d2f5e', '#5d6b79', '#e3c43c', '#111418', '#7ea6c9'], skin = ['#e0b08c', '#c98f68', '#f0c8a6', '#8c5a3c'];
      for (let x = 6; x < w; x += 27 + r() * 9) { if (r() < .10) continue; const y = 30 + r() * 14, c = pal[r() * pal.length | 0]; g.fillStyle = c; g.beginPath(); g.roundRect(x - 13, y + 20, 27, 90, 9); g.fill(); if (r() < .25) { g.strokeStyle = c; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 8, y + 34); g.lineTo(x - 13 - r() * 6, y - 14); g.moveTo(x + 9, y + 34); g.lineTo(x + 14 + r() * 6, y - 14); g.stroke(); } g.fillStyle = skin[r() * 4 | 0]; g.beginPath(); g.ellipse(x, y + 9, 8, 10.5, 0, 0, 7); g.fill(); g.fillStyle = r() < .4 ? pal[r() * pal.length | 0] : '#241a14'; g.beginPath(); g.ellipse(x, y + 4, 8.6, 7.5, 0, Math.PI, 0); g.fill(); }
    }, { repeat: 1 });
    const cm = new THREE.MeshStandardMaterial({ map: crowd, alphaTest: .5, roughness: 1, side: THREE.DoubleSide }), sm = new THREE.MeshStandardMaterial({ color: 0x9ea3a6, roughness: .9 }), rm = new THREE.MeshStandardMaterial({ color: 0xe4e8ea, roughness: .55, metalness: .1, side: THREE.DoubleSide }), stl = new THREE.MeshStandardMaterial({ color: 0x59636b, roughness: .5, metalness: .5 });
    const seat = [0x1d3f86, 0xb8262b, 0x2b3138].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, side: THREE.DoubleSide }));
    this.standZones = []; let q = 0;
    const stand = (s0, s1, sg, rows, gap, roof) => {
      const S = sg > 0 ? T.L : T.R, a = Math.round(s0 / T.ds), b = Math.round(s1 / T.ds); this.standZones.push([a, b, sg, gap + rows * .85 + 14]); const base = 1.4; let bw = 0; for (let i = a; i <= b; i++) bw = Math.max(bw, S.w[((i % T.N) + T.N) % T.N]);
      const y0 = (ii) => { const o = { i0: ii, i: ii, u: 0, d: 0 }; return -(T.height(o, sg * 40) - T.y[ii]); }; const L = (d, h, u, v) => [sg * (bw + gap + d), h, u, v]; void y0;
      const prof = (ii) => { const out = [L(0, -2, 0, 0), L(0, base, 0, 1)]; for (let k = 0; k < rows; k++) out.push(L(k * .85, base + k * .46, 0, 0), L((k + 1) * .85, base + k * .46, 0, 0)); out.push(L(rows * .85, base + rows * .46 + 1, 0, 0), L(rows * .85 + .3, -4, 0, 0)); return out; };
      const st = new THREE.Mesh(this.ribbon(prof, a, b, 2, sg < 0), seat[q++ % 3]); st.material.side = THREE.DoubleSide; st.castShadow = st.receiveShadow = true; this.scene.add(st);
      const gs = []; for (let k = 0; k < rows; k++) { const off = r(); gs.push(this.ribbon((ii, i) => { const u = i * T.ds / 36 + off; return [L(k * .85 + .42, base + k * .46 - .06, u, 0), L(k * .85 + .5, base + k * .46 + 1.18, u, 1)]; }, a, b, 4, sg < 0)); } const c = new THREE.Mesh(mergeGeometries(gs), cm); c.receiveShadow = true; this.scene.add(c);
      if (roof) { const H = base + rows * .46 + 4.2; const rf = new THREE.Mesh(this.ribbon((ii, i) => [L(-1.5, H + 1.6, 0, 0), L(rows * .85 + 1, H, 0, 0), L(rows * .85 + 1, H - .35, 0, 0), L(-1.5, H + 1.15, 0, 0), L(-1.5, H + 1.6, 0, 0)], a, b, 2, sg < 0), rm); rf.castShadow = true; this.scene.add(rf); const im = [], o = new THREE.Object3D(); for (let i = a; i <= b; i += 9) { const p = T.pos(i * T.ds, sg * (bw + gap + rows * .85 + .2)); im.push([p.x, p.y + H / 2, p.z, p.psi]); } const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(.35, H + 1, .5), stl, im.length); im.forEach((p, i) => { o.position.set(...p.slice(0, 3)); o.rotation.y = p[3]; o.updateMatrix(); pm.setMatrixAt(i, o.matrix); }); this.scene.add(pm); }
    };
    const C = T.corners.map((c) => c.s);
    stand(-420, -130, 1, 22, 3, 1); stand(-120, 130, 1, 26, 3, 1); stand(140, 330, 1, 18, 3, 1); if (T.def.stands) { const seen = []; T.def.stands.forEach((n, j) => { const c = T.corners[n], sg = T.k[c.i] > 0 ? -1 : 1; if (T.near[c.i] < 150 || seen.some((s) => Math.abs(s - c.s) < 190)) return; seen.push(c.s); stand(c.s - 62, c.s + 48, sg, 12 + (j % 3) * 3, 3, j % 2); }); } else { stand(C[0] - 90, C[0] + 45, 1, 14, 3, 0); stand(C[1] - 25, C[1] + 70, -1, 12, 3, 0); stand(C[4] - 60, C[4] + 60, 1, 14, 3, 1); stand(C[7] - 130, C[7] - 20, 1, 16, 3, 1); stand(C[8] - 40, C[8] + 60, -1, 12, 3, 0); stand(C[11] - 50, C[11] + 50, -1, 10, 3, 0); stand(C[13] - 60, C[13] + 50, 1, 14, 3, 1); stand(C[15] - 60, C[15] + 70, 1, 18, 3, 1); } void sm;
  }
  pit() {
    const T = this.T, U = this.u, teams = this.teamCols || []; const w0 = HW + 4.5, zB = w0 + 17; this.lamps = [];
    const box = (s, d, w, h, l, mat, y = 0, cast = true) => { const p = T.pos(s, d), m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), mat); m.position.set(p.x, p.y + y + h / 2, p.z); m.rotation.y = p.psi; m.castShadow = cast; m.receiveShadow = true; this.scene.add(m); return m; };
    const lane = new THREE.Mesh(this.ribbon((ii, i) => [[-(w0 + .3), .02, 0, i * T.ds, 99], [-(w0 + 6), .02, 0, i * T.ds, 99], [-(zB + 26), .02, 0, i * T.ds, 99]], -190, 160, 2, true), this.roadMat); lane.receiveShadow = true; this.scene.add(lane);
    const line = new THREE.MeshStandardMaterial({ color: 0xdedede, roughness: .8, polygonOffset: true, polygonOffsetFactor: -3 }); for (const e of [w0 + 4.2, w0 + 9.5]) { const m = new THREE.Mesh(this.ribbon(() => [[-e, .035], [-(e + .15), .035]], -188, 158, 2, true), line); m.receiveShadow = true; this.scene.add(m); }
    // 피트 건물 정면
    const names = ['TAEGEUK', 'SCARLATTI', 'ARGENT', 'TANGERINE', 'VERDANT', 'AZUR', 'NOCTURNE', 'GLACIER', 'VIOLETTA', 'COBALT'], cols = ['#12275c', '#b3121a', '#8d979e', '#e2650f', '#0c4a34', '#1b6fd0', '#17171a', '#dfe9ef', '#5b2a9c', '#123fae'];
    const draw = (em) => (g, w, h) => {
      g.fillStyle = em ? '#000' : '#d5d9dc'; g.fillRect(0, 0, w, h); const W = w / 10; for (let t = 0; t < 10; t++) for (let b = 0; b < 2; b++) { const x = t * W + b * W / 2 + 14, bw = W / 2 - 28; const l = g.createLinearGradient(0, h - 172, 0, h); l.addColorStop(0, em ? '#cfd8e0' : '#f2f5f7'); l.addColorStop(.35, em ? '#59626b' : '#8b949b'); l.addColorStop(1, em ? '#14171a' : '#3b4146'); g.fillStyle = l; g.fillRect(x, h - 168, bw, 168); g.fillStyle = em ? '#0a0a0a' : '#22262a'; for (let i = 0; i < 5; i++) g.fillRect(x + 12 + i * bw / 5, h - 90 - (i % 2) * 24, bw / 5 - 16, 90 + (i % 2) * 24); g.fillStyle = em ? '#000' : cols[t]; g.fillRect(x, h - 168, 7, 168); g.fillRect(x + bw - 7, h - 168, 7, 168); }
      for (let t = 0; t < 10; t++) { g.fillStyle = em ? '#000' : cols[t]; g.fillRect(t * W + 6, h - 228, W - 12, 54); g.fillStyle = em ? '#667' : t === 7 ? '#123' : '#fff'; g.font = '800 40px "Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(names[t], (t + .5) * W, h - 199); }
      for (let f = 0; f < 2; f++) { const y = 40 + f * 122; g.fillStyle = em ? '#201c14' : '#2a3a48'; g.fillRect(0, y, w, 88); for (let i = 0; i < 160; i++) { const x = i * w / 160; if (em) { if (((i * 7919) % 13) < 7) { g.fillStyle = 'rgba(255,214,150,.75)'; g.fillRect(x + 2, y, w / 160 - 4, 88); } } else { g.fillStyle = `rgba(170,205,230,${.10 + .22 * ((i * 37 % 11) / 11)})`; g.fillRect(x + 2, y, w / 160 - 4, 88); g.fillStyle = '#e4e8ea'; g.fillRect(x, y, 2, 88); } } }
    };
    const fac = new THREE.MeshStandardMaterial({ map: ctex(4096, 512, draw(0)), emissiveMap: ctex(4096, 512, draw(1)), emissive: 0xffffff, roughness: .45, metalness: .05 }); fac.userData = { on: 1.4, off: .04 }; this.lamps.push(fac);
    const wall = new THREE.MeshStandardMaterial({ color: 0xc9ced1, roughness: .8 }), Lb = 340, sc = -40; const p = T.pos(sc, -zB), f = new THREE.Mesh(new THREE.PlaneGeometry(Lb, 13), fac); f.position.set(p.x, 6.5, p.z - .02); f.rotation.y = p.psi - Math.PI / 2 + Math.PI; { const nrm = new THREE.Vector3(0, 0, 1).applyEuler(f.rotation); if (nrm.z > 0) f.rotation.y += Math.PI; } f.receiveShadow = true; this.scene.add(f);
    box(sc, -(zB + 8), 15.8, 13, Lb, wall); box(sc, -(zB + 5.5), 17, .5, Lb + 4, new THREE.MeshStandardMaterial({ color: 0xf0f2f3, roughness: .5 }), 13); box(sc, -(zB - 2.6), 5, .22, Lb, wall, 4.55); box(sc + 150, -(zB + 7), 13, 27, 15, new THREE.MeshStandardMaterial({ color: 0x33485a, roughness: .12, metalness: .7 })); box(sc + 150, -(zB + 7), 16, 1, 18, wall, 27);
    // 피트월 스탠드
    for (let i = 0; i < 10; i++) { const s = sc - Lb / 2 + (i + .5) * Lb / 10; box(s, -(w0 + 1.9), 1.5, 2.3, 5.5, new THREE.MeshStandardMaterial({ color: cols[i], roughness: .5 }), .02); box(s, -(w0 + 1.7), 2.4, .12, 6, wall, 2.9); }
    // 출발 신호 구조물
    const st = new THREE.MeshStandardMaterial({ color: 0x24292e, roughness: .5, metalness: .6 }), gs = 16; box(gs, HW + 2.2, .5, 8.2, .5, st, -.3); box(gs, -HW - 2.2, .5, 8.2, .5, st, -.3); box(gs, 0, HW * 2 + 4.9, 1.1, .7, st, 7.2);
    const bt = ctex(1024, 96, (g, w, h) => { g.fillStyle = '#0b2a6b'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '800 64px "Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(T.def.en, w / 2, h / 2 + 4); }); const bp = T.pos(gs - .37, 0), bn = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2 + 4, 1.0), new THREE.MeshStandardMaterial({ map: bt, roughness: .6 })); bn.position.set(bp.x, bp.y + 7.75, bp.z); bn.rotation.y = bp.psi; this.scene.add(bn);
    this.startLights = []; const housing = new THREE.MeshStandardMaterial({ color: 0x0c0d0e, roughness: .7 }); for (let i = 0; i < 5; i++) { const d = (2 - i) * 1.5; box(gs - .2, d, .95, 1.75, .35, housing, 5.45, false); const lm = new THREE.MeshStandardMaterial({ color: 0x250404, emissive: 0xff1408, emissiveIntensity: 0, roughness: .4 }); this.startLights.push(lm); for (let j = 0; j < 2; j++) { const q = T.pos(gs - .39, d), m = new THREE.Mesh(new THREE.CircleGeometry(.31, 24), lm); m.position.set(q.x, q.y + 5.9 + j * .84, q.z); m.rotation.y = q.psi; this.scene.add(m); } }
    this.crew = new PitLane(this); void U; void teams;
  }
  trees() {
    const T = this.T, th = this.th, r = rng(11), N = 4, S = 512;
    const atlas = ctex(S * N, S, (g) => { for (let k = 0; k < N; k++) { const cx = k * S + S / 2, con = k === 3; g.fillStyle = '#3a2d20'; g.fillRect(cx - 9, S * .62, 18, S * .38); if (th.palm) { palm(g, cx, S, r); continue; } const cl = []; if (con) for (let i = 0; i < 2600; i++) { const t = Math.pow(r(), .7), y = 20 + t * 440, w = 14 + t * 120 * (.75 + .25 * Math.sin(t * 40)); cl.push([cx + (r() - .5) * 2 * w, y, 5 + r() * 8, t]); } else { const bl = []; for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 135; bl.push([cx + Math.cos(a) * q * 1.12, 205 + Math.sin(a) * q * .98, 48 + r() * 48]); } for (let i = 0; i < 6200; i++) { const b = bl[r() * bl.length | 0], a = r() * 6.28, q = Math.sqrt(r()) * b[2]; cl.push([b[0] + Math.cos(a) * q, b[1] + Math.sin(a) * q, 3.5 + r() * 6, (Math.sin(a) * q / b[2] + 1) / 2 * .6 + (b[1] - 60) / 300 * .4]); } }
      cl.sort((a, b) => (b[3] + r() * .5) - (a[3] + r() * .5)); for (const [x, y, s, t] of cl) { const L = (con ? 17 : 24) + (1 - t) * 20 + r() * 9, H = (con ? 128 : [92, 84, 74][k]) + r() * 14; g.fillStyle = `hsl(${H},${con ? 26 : 38}%,${L * .72}%)`; g.beginPath(); g.ellipse(x, y, s, s * .62, r() * 3, 0, 7); g.fill(); } } });
    atlas.generateMipmaps = true; const quads = []; for (let k = 0; k < N; k++) { const gs = []; for (let a = 0; a < 3; a++) { const g = new THREE.PlaneGeometry(1, 1); g.translate(0, .5, 0); g.rotateY(a * Math.PI / 3); const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, (k + .01 + uv.getX(i) * .98) / N); const n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < 4; i++) { const v = new THREE.Vector3(p.getX(i) * 1.1, .55 + p.getY(i) * .5, p.getZ(i) * 1.1).normalize(); n.setXYZ(i, v.x, v.y, v.z); } gs.push(g); } quads.push(mergeGeometries(gs)); }
    const mat = new THREE.MeshStandardMaterial({ map: atlas, alphaTest: .42, side: THREE.DoubleSide, roughness: 1 }); mat.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv.x+=aK;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; mat.customProgramCacheKey = () => 'tree';
    const lists = [[], [], [], []]; let tries = 0, c = 0; while (c < th.trees && tries++ < 60000) { const B = this.box, x = B.x0 - 600 + r() * (B.x1 - B.x0 + 1200), z = B.z0 - 800 + r() * (B.z1 - B.z0 + 1500), den = this.nf(x * .0035, z * .0035, 0); if (den < th.dens + r() * .12 || (th.city && z < -70)) continue; const q = this.ground(x, z); if (q.d < q.bw + 13 || q.pit) continue; if (q.d < 80) { const L = T.N; if (this.standZones.some(([a, b, sg, w]) => (sg > 0) === q.left && q.d < q.bw + w && [q.mi, q.mi - L].some((m) => m > a - 14 && m < b + 14))) continue; } const con = this.nf(x * .002 + .5, z * .002, 0) > th.con; const k = con && r() < (th.con < .3 ? .9 : .75) ? 3 : r() * 3 | 0; lists[k].push([x, q.h - .4, z, (k === 3 ? 11 : 8.5) + r() * 7, r() * 6.28, r()]); c++; }
    const o = new THREE.Object3D(), col = new THREE.Color(), cells = {}; lists.forEach((L, k) => { for (const t of L) (cells[Math.floor(t[0] / 500) + ',' + Math.floor(t[2] / 500)] ??= []).push([...t, k]); }); { for (const cell of Object.values(cells)) { const g = quads[0].clone(); g.setAttribute('aK', new THREE.InstancedBufferAttribute(new Float32Array(cell.map((t) => t[6] / N)), 1)); const m = new THREE.InstancedMesh(g, mat, cell.length); cell.forEach((t, i) => { const k = t[6]; o.position.set(t[0], t[1], t[2]); o.rotation.y = t[4]; o.scale.set(t[3] * (k === 3 ? .72 : 1), t[3], t[3] * (k === 3 ? .72 : 1)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, col.setHSL(.2 + t[5] * .08, .25, .72 + t[5] * .25)); }); m.computeBoundingSphere(); this.scene.add(m); } }
  }
  props() {
    const T = this.T, st = new THREE.MeshStandardMaterial({ color: 0x3a4147, roughness: .5, metalness: .6 });
    const board = (s, d, tex, w, h, y, face = 1) => { const p = T.pos(s, d), g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .12), [st, st, st, st, new THREE.MeshStandardMaterial({ map: tex, roughness: .7 }), st]); m.position.y = y + h / 2; m.castShadow = true; g.add(m); for (const x of [-w * .4, w * .4]) { const q = new THREE.Mesh(new THREE.BoxGeometry(.1, y + .6, .1), st); q.position.set(x, y / 2 - .3, -.02); g.add(q); } g.position.set(p.x, p.y, p.z); g.rotation.y = p.psi; this.scene.add(g); return m; };
    const num = (n) => ctex(128, 128, (g) => { g.fillStyle = '#f3f3f0'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#111'; g.font = `800 ${n > 99 ? 72 : 92}px "Saira Condensed",Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 70); }); const nt = { 150: num(150), 100: num(100), 50: num(50) };
    const slow = T.corners.map((c, i) => i).filter((i) => Math.abs(T.k[T.corners[i].i]) > 1 / 95); for (const c of slow) { const co = T.corners[c], left = T.k[co.i] > 0, sd = left ? -1 : 1, off = c === 0 ? 45 : 38; for (const n of [150, 100, 50]) { const s = co.s - off - n, i = ((Math.round(s / T.ds) % T.N) + T.N) % T.N, w = (sd > 0 ? T.L : T.R).w[i]; if (Math.abs(T.k[i]) < .006 && w > HW + 5) board(s, sd * Math.min(w - .8, HW + 5), nt[n], 1.1, 1.1, .9); } }
    // 광고 아치
    const arch = (s, br) => { const [t, bg, fg] = BRANDS[br], tex = ctex(1024, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = '800 104px "Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t + '   ' + t, w / 2, h / 2 + 6); }), i = Math.round(s / T.ds) % T.N, L = T.L.w[i] + 1.4, R = T.R.w[i] + 1.4, W = L + R, p = T.pos(s, (L - R) / 2), g = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(W, 2.4, 1.6), [st, st, st, st, new THREE.MeshStandardMaterial({ map: tex, roughness: .6 }), new THREE.MeshStandardMaterial({ map: tex, roughness: .6 })]); m.position.y = 8.2; m.castShadow = true; g.add(m); for (const x of [-W / 2, W / 2]) { const q = new THREE.Mesh(new THREE.BoxGeometry(1.3, 11, 1.6), m.material[5]); q.material = new THREE.MeshStandardMaterial({ color: bg, roughness: .6 }); q.position.set(x, 3.9, 0); q.castShadow = true; g.add(q); } g.position.set(p.x, p.y, p.z); g.rotation.y = p.psi; this.scene.add(g); };
    { const A = T.def.id === 'hanbit' ? [[1, 110, 2], [3, 140, 4], [7, 170, 6], [13, 130, 5]] : [1, .32, .55, .8].map((f, j) => [Math.round(f * (j ? T.corners.length : 1)), 0, [2, 4, 6, 5][j]]); for (const [c, o, b] of A) { let s = T.corners[c % T.corners.length].s + o; if (!o) { let q = 60; while (q < 260 && Math.abs(T.k[Math.round((s + q) / T.ds) % T.N]) > .003) q += 10; s += q + 25; } arch(s, b); } }
    // 도로 옆 대형 광고판
    const r = rng(3), bb = []; for (let s = 420; s < T.len - 640; s += 95 + r() * 90) { const i = Math.round(s / T.ds), sg = r() < .5 ? 1 : -1, S = sg > 0 ? T.L : T.R; if (this.standZones.some(([a, b, q]) => q === sg && i > a - 20 && i < b + 20)) continue; const bi = r() * 10 | 0, [t, bg, fg] = BRANDS[bi]; const tex = bb[bi] ||= ctex(512, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `800 ${t.length > 8 ? 78 : 100}px "Saira Condensed",Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 6); }); const m = board(s, sg * (S.w[i] + 5), tex, 11, 2.75, 2.6); m.parent.rotation.y += sg * -.35; }
    // 조명탑: 낮에도 켜져 있다. 좌우 번갈아 세우고, 자리가 없으면 반대편, 피트 월, 관중석 뒤 순서로 찾는다
    const lens = (dot, bg) => ctex(320, 192, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = 32 + i * 64, y = 32 + j * 64, q = g.createRadialGradient(x, y, 2, x, y, 27); q.addColorStop(0, dot); q.addColorStop(.8, dot); q.addColorStop(1, bg); g.fillStyle = q; g.beginPath(); g.arc(x, y, 27, 0, 7); g.fill(); } });
    const lm = new THREE.MeshStandardMaterial({ map: lens('#e8eef2', '#14181c'), emissiveMap: lens('#ffffff', '#000000'), emissive: 0xfff1d6, roughness: .4 }); lm.userData = { on: 10, off: 6 }; this.lamps.push(lm);
    this.halo = new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,240,214,1)'); q.addColorStop(.25, 'rgba(255,232,196,.38)'); q.addColorStop(.6, 'rgba(255,226,184,.09)'); q.addColorStop(1, 'rgba(255,226,184,0)'); g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.fillStyle = q; g.fillRect(0, 0, w, w); }), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false });
    const n = Math.round(T.len / this.u.uLD.value), tow = [], out = T.def.street ? 4 : 7, stand = (sg, i) => this.standZones.find(([a, b, q]) => q === sg && [i, i - T.N].some((m) => m > a - 5 && m < b + 5)), W = (sg, i) => (sg > 0 ? T.L : T.R).w[i];
    for (let k = 0; k < n; k++) { const s = k * this.u.uLD.value, i = Math.round(s / T.ds) % T.N, free = (sg) => !(sg < 0 && this.inPit(s)) && !stand(sg, i), a = k % 2 ? 1 : -1; let sg = a, d = W(a, i) + out, h = 22; if (!free(a)) { sg = -a; d = W(sg, i) + out; if (!free(sg)) { if (s < 125 || s > T.len - 205) { sg = -1; d = HW + 5.2; h = 15; } else { sg = 1; const z = stand(1, i); d = W(1, i) + (z ? z[3] + 3 : out); h = 30; } } } const p = T.pos(s, sg * d), c = T.pos(s, 0); tow.push([p.x, p.y, p.z, Math.atan2(c.x - p.x, c.z - p.z), h]); }
    const part = (g, x, y, z) => { g.translate(x, y, z); return g; }, rig = mergeGeometries([part(new THREE.BoxGeometry(5.3, 3.3, .22), 0, 0, -.16), part(new THREE.BoxGeometry(5.7, .14, .5), 0, -1.75, 0), part(new THREE.BoxGeometry(5.7, .14, .5), 0, 1.75, .1), part(new THREE.BoxGeometry(.22, 3.6, .3), -1.5, 0, -.4), part(new THREE.BoxGeometry(.22, 3.6, .3), 1.5, 0, -.4), part(new THREE.BoxGeometry(3.2, .22, .5), 0, 0, -.6)]);
    const o = new THREE.Object3D(), im = (g, m) => new THREE.InstancedMesh(g, m, n), pole = im(new THREE.CylinderGeometry(.17, .36, 1, 8), st), foot = im(new THREE.CylinderGeometry(.75, .9, 1.2, 8), new THREE.MeshStandardMaterial({ color: 0x9aa0a4, roughness: .9 })), head = im(rig, st), lamp = im(new THREE.PlaneGeometry(5.1, 3.1), lm), halo = im(new THREE.PlaneGeometry(17, 14), this.halo); o.rotation.order = 'YXZ';
    tow.forEach(([x, y, z, yaw, h], i) => { const set = (m, dy, rx, f, sy) => { o.position.set(x + Math.sin(yaw) * f, y + dy, z + Math.cos(yaw) * f); o.rotation.set(rx, yaw, 0); o.scale.set(1, sy, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }; set(pole, h / 2 - 1.5, 0, 0, h + 3); set(foot, .2, 0, 0, 1); set(head, h, .42, .75, 1); set(lamp, h, .42, .77, 1); set(halo, h - .3, .3, 1.5, 1); }); pole.castShadow = head.castShadow = true; for (const m of [pole, foot, head, lamp, halo]) { m.computeBoundingSphere(); this.scene.add(m); }
  }
  // 도시: 창문이 켜지는 건물과 바다
  city() {
    const T = this.T, r = rng(21), L = [], B = this.box; let tries = 0;
    while (L.length < 620 && tries++ < 16000) {
      const x = B.x0 - 520 + r() * (B.x1 - B.x0 + 1040), z = -66 + r() * (B.z1 + 560), w = 16 + r() * 22, l = 16 + r() * 22, q = this.ground(x, z), rad = Math.hypot(w, l) / 2;
      if (q.pit || q.d < q.bw + rad + 7 || (z < 95 + rad && x > -470 && x < 470)) continue; const st = this.standZones.some(([a, b, sg, sw]) => (sg > 0) === q.left && q.d < q.bw + sw + rad + 4 && [q.mi, q.mi - T.N].some((m) => m > a - 26 && m < b + 26)); if (st || L.some((b) => Math.hypot(b[0] - x, b[1] - z) < (b[2] + w) * .62 + 5)) continue;
      const far = Math.min(1, q.d / 190); L.push([x, z, w, l, 9 + r() * 20 + far * (r() < .28 ? 60 + r() * 85 : 10 + r() * 34), q.h, T.psi[q.mi], r()]);
    }
    const m = patch(new THREE.MeshStandardMaterial({ roughness: .7, metalness: .05, emissive: 0xffffff }), this.u, {
      vp: 'attribute vec4 aB; varying vec3 vL,vN2; varying vec4 vB;', v: 'vL=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vN2=normal; vB=aB;',
      fp: `varying vec3 vL,vN2; varying vec4 vB; uniform float uNight; vec3 gE; float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}`,
      color: `{gE=vec3(0.);vec3 base=mix(mix(vec3(.30,.31,.33),vec3(.42,.38,.33),step(.5,vB.x)),vec3(.16,.21,.27),step(.72,vB.y));vec3 c=base;
if(abs(vN2.y)<.5){float u=abs(vN2.x)>.5?vL.z:vL.x;vec2 g=vec2(3.2,3.5);vec2 p=vec2(u,vL.y)/g+vec2(40.,0.);vec2 id=floor(p),f=fract(p);vec2 aa=fwidth(p)*.75+.001;float lod=smoothstep(.9,.3,max(aa.x,aa.y));float gl=step(.72,vB.y);vec2 lo=mix(vec2(.20,.28),vec2(.04,.10),gl),hi=mix(vec2(.80,.80),vec2(.96,.94),gl);vec2 a=smoothstep(lo-aa,lo+aa,f)*(1.-smoothstep(hi-aa,hi+aa,f));float w=mix(.42,a.x*a.y,lod);
c=mix(base,vec3(.045,.065,.085),w);float on=step(1.-.40-.22*vB.z,h1(id+floor(vB.xz*97.)+vN2.xz*13.));vec3 lc=mix(vec3(1.,.72,.40),vec3(.72,.86,1.),step(.62,h1(id.yy+vB.yz*31.)));float shop=1.-smoothstep(4.2,4.6,vL.y);vec3 sc=.5+.5*cos(6.283*(h1(floor(p.xx*.25)+vB.xy*53.)+vec3(0.,.33,.67)));
gE=uNight*(w*on*lc*.85*mix(.6,1.,h1(id))+shop*step(.35,fract(p.x*.25))*sc*.9);}
else c*=.6;diffuseColor.rgb=c;}`, emissive: 'totalEmissiveRadiance=gE;', rough: 'roughnessFactor=mix(roughnessFactor,.25,step(.72,vB.y));',
    });
    const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, .5, 0); g.setAttribute('aB', new THREE.InstancedBufferAttribute(new Float32Array(L.flatMap(() => [r(), r(), r(), r()])), 4)); const im = new THREE.InstancedMesh(g, m, L.length), o = new THREE.Object3D(); L.forEach((b, i) => { o.position.set(b[0], b[5] - 3, b[1]); o.rotation.y = Math.round(b[6] / (Math.PI / 2)) * Math.PI / 2; o.scale.set(b[2], b[4] + 3, b[3]); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; this.scene.add(im);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(4200, 1500), patch(new THREE.MeshStandardMaterial({ color: 0x0b2430, roughness: .16, metalness: .1 }), this.u, { vp: 'varying vec3 vW;', v: 'vW=(modelMatrix*vec4(position,1.)).xyz;', fp: 'varying vec3 vW;uniform sampler2D nz;uniform float uTime;', normal: '{vec2 p=vW.xz*.018;float t=uTime*.012;vec4 a=texture2D(nz,p+t),b=texture2D(nz,p*2.7-t*1.7);normal=normalize(normal+(viewMatrix*vec4((a.g+b.g-1.)*.30,0.,(a.r+b.b-1.)*.30,0.)).xyz);}' })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -4.2, -840); this.scene.add(sea);
  }
  dispose() { const tex = new Set(), done = new Set(); this.scene.traverse((m) => { m.geometry?.dispose(); for (const t of [].concat(m.material || [])) { if (done.has(t)) continue; done.add(t); for (const k of ['map', 'emissiveMap']) if (t[k]) tex.add(t[k]); t.dispose(); } if (m.isInstancedMesh) m.dispose(); }); tex.forEach((t) => t.dispose()); this.env?.dispose(); this.skyRT.dispose(); this.pm.dispose(); this.sun.shadow.map?.dispose(); }
}
