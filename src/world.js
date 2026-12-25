import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HW, clamp } from './track.js';
import { rng, canvas, ctex, noiseTexture, patch } from './tex.js';
const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const BRANDS = [['HANBIT', '#0b2a6b', '#fff'], ['NAMU OIL', '#0c5c38', '#ffe26a'], ['VOLTA', '#111', '#e8ff3c'], ['MIRINAE', '#5a1a8a', '#fff'], ['SORA AIR', '#e9f2fa', '#0a5fb4'], ['KESTREL', '#c4161c', '#fff'], ['DURU TYRES', '#f2c200', '#151515'], ['ONNURI BANK', '#0e7f8c', '#fff'], ['PULSAR', '#151a22', '#ff6a2b'], ['BADA', '#e8ecef', '#c4161c']];
export const CONDITIONS = {
  day: { sun: [.45, .62, .35], sunCol: 0xfff1dc, sunI: 3.9, hemi: .35, env: .88, fog: 0xb9cbdc, fogD: .00042, expo: 1.02, cloud: .46, wet: 0, top: [.13, .30, .66], hor: [.62, .75, .88], sunset: 0, lamp: 0 },
  sunset: { sun: [-.80, .17, .42], sunCol: 0xffa860, sunI: 3.6, hemi: .28, env: .85, fog: 0xd9a988, fogD: .00055, expo: .98, cloud: .52, wet: 0, top: [.14, .22, .46], hor: [.98, .58, .34], sunset: 1, lamp: 1 },
  rain: { sun: [.3, .7, .4], sunCol: 0xcfd8e2, sunI: .75, hemi: .55, env: .95, fog: 0x8b969f, fogD: .0016, expo: 1.0, cloud: 1.0, wet: 1, top: [.33, .37, .42], hor: [.55, .59, .63], sunset: 0, lamp: 1 },
};

const skyFS = `varying vec3 vP; uniform vec3 sunD,top,hor; uniform float cloud,sunset,wet; uniform sampler2D nz;
float fb(vec2 p){return texture2D(nz,p).r*.6+texture2D(nz,p*2.3+.3).g*.28+texture2D(nz,p*6.1).b*.12;}
void main(){vec3 d=normalize(vP);float h=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.55));float s=max(dot(d,sunD),0.);
c+=mix(vec3(1.,.9,.7),vec3(1.,.45,.15),sunset)*(pow(s,6.)*.16*(1.+sunset)+pow(s,90.)*.35)*(1.-wet);
if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fb(p*.075+.13);float n2=fb((p+sunD.xz*.5)*.075+.13);float cv=smoothstep(1.02-cloud*.92,1.20-cloud*.66,n*1.55);cv=mix(cv,1.,wet*.55);
vec3 lit=mix(vec3(1.02,1.,.98),vec3(1.25,.72,.48),sunset);vec3 shd=mix(vec3(.60,.66,.74),vec3(.42,.33,.42),sunset);vec3 cc=mix(shd,lit,clamp(.55+(n-n2)*4.5,0.,1.));cc=mix(cc,vec3(.50,.54,.58)*(.75+n*.6),wet);
c=mix(c,cc,cv*smoothstep(.015,.16,d.y)*.92);}
c+=vec3(1.,.93,.8)*smoothstep(.99965,.9999,s)*14.*(1.-wet);
float a=atan(d.x,d.z);float m1=.040+.075*texture2D(nz,vec2(a*.31831*.5,.21)).r+.022*texture2D(nz,vec2(a*1.2732*.5,.6)).g;float m2=.012+.060*texture2D(nz,vec2(a*.63662*.5,.77)).r+.014*texture2D(nz,vec2(a*2.5465*.5,.3)).g;
vec3 fogc=hor*.96;c=mix(c,mix(vec3(.20,.29,.36),fogc,.62),smoothstep(m1+.0016,m1-.0016,d.y));c=mix(c,mix(vec3(.11,.19,.16),fogc,.40),smoothstep(m2+.0016,m2-.0016,d.y));
gl_FragColor=vec4(c,1.);}`;

export class World {
  constructor(T, renderer) {
    this.T = T; this.R = renderer; this.scene = new THREE.Scene(); this.noise = noiseTexture();
    this.u = { nz: { value: this.noise }, uWet: { value: 0 }, uLine: { value: 1 }, uTime: { value: 0 } };
    this.sky(); this.lights(); this.road(); this.verge(); this.terrain(); this.barriers(); this.stands(); this.pit(); this.trees(); this.props();
  }
  sky() {
    this.skyU = { sunD: { value: new THREE.Vector3() }, top: { value: new THREE.Vector3() }, hor: { value: new THREE.Vector3() }, cloud: { value: .4 }, sunset: { value: 0 }, wet: { value: 0 }, nz: { value: this.noise } };
    this.skyScene = new THREE.Scene(); this.skyScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 64, 48), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: this.skyU, vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: skyFS })));
    this.skyRT = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.skyCam = new THREE.CubeCamera(.1, 100, this.skyRT); this.pm = new THREE.PMREMGenerator(this.R);
  }
  lights() {
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = true; const c = this.sun.shadow.camera; c.left = c.bottom = -52; c.right = c.top = 52; c.near = 1; c.far = 420; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -.00025; this.sun.shadow.normalBias = .035;
    this.hemi = new THREE.HemisphereLight(0xcfe0f2, 0x4a5236, .3); this.scene.add(this.sun, this.sun.target, this.hemi);
  }
  setCondition(name) {
    const c = CONDITIONS[name]; this.cond = c; const U = this.skyU; this.sunDir = new THREE.Vector3(...c.sun).normalize(); U.sunD.value.copy(this.sunDir); U.top.value.set(...c.top); U.hor.value.set(...c.hor); U.cloud.value = c.cloud; U.sunset.value = c.sunset; U.wet.value = c.wet;
    const tm = this.R.toneMapping; this.R.toneMapping = THREE.NoToneMapping; this.skyCam.update(this.R, this.skyScene); this.env?.dispose(); this.env = this.pm.fromCubemap(this.skyRT.texture); this.R.toneMapping = tm;
    this.scene.background = this.skyRT.texture; this.scene.environment = this.env.texture; this.scene.environmentIntensity = c.env; this.scene.fog = new THREE.FogExp2(c.fog, c.fogD);
    this.sun.color.set(c.sunCol); this.sun.intensity = c.sunI; this.hemi.intensity = c.hemi; this.u.uWet.value = c.wet; this.R.toneMappingExposure = c.expo;
    for (const m of this.lamps || []) m.emissiveIntensity = c.lamp ? m.userData.on : m.userData.off;
  }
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
      fp: `varying vec4 vT; varying vec3 vW; uniform sampler2D nz; uniform float uWet,uLine; float gPud;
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
      normal: `{float e=.012;vec2 p=vW.xz*.9;float a=texture2D(nz,p).b;vec2 gd=vec2(texture2D(nz,p+vec2(e,0.)).b-a,texture2D(nz,p+vec2(0.,e)).b-a);float k=.55*(1.-.94*gPud)*(1.-.5*uWet)*clamp(1.-length(vViewPosition)/60.,0.,1.);normal=normalize(normal+(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz*k);}`,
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
      fp: `varying vec4 vT; varying vec3 vW; uniform sampler2D nz; uniform float uWet; float gR,gB;
vec3 grassC(vec3 w){vec4 a=texture2D(nz,w.xz*.0043),b=texture2D(nz,w.xz*.041),c=texture2D(nz,w.xz*.33),d=texture2D(nz,w.xz*1.7);vec3 g=mix(vec3(.060,.115,.022),vec3(.135,.175,.045),clamp(a.r*1.1+b.g*.55-.35,0.,1.));g*=.55+.55*c.b+.38*d.a;return g;}
float bn(float x,float a,float b){float w=fwidth(x)*.75+.004;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`,
      color: `{float e=vT.x,s=vT.y,kb=vT.z,ty=vT.w;vec4 n1=texture2D(nz,vW.xz*.09),n2=texture2D(nz,vW.xz*.55),n3=texture2D(nz,vW.xz*2.3);
vec3 gr=grassC(vW);gr*=.90+.20*smoothstep(-.1,.1,sin(e*.72));vec3 tar=vec3(.120,.120,.124)*(.7+.35*n1.g)*(.7+.5*n2.b);vec3 grv=vec3(.42,.355,.26)*(.55+.55*n2.b)*(.55+.75*n3.a)*(.85+.3*n1.g);
float isG=smoothstep(.35,.65,1.-abs(ty-1.)+(n1.g-.5)*.4)*smoothstep(2.4,2.9,e+(n2.b-.5)*.9);float isT=smoothstep(1.35,1.65,ty);
vec3 c=gr;gR=1.;gB=1.;c=mix(c,grv,isG);c=mix(c,tar,isT);gR=mix(gR,.9,isT);
float str=isT*bn(e,1.5,2.5);c=mix(c,vec3(.05,.20,.36)*(.7+.5*n2.b),str*.85);
float worn=smoothstep(.55,.0,e)*(1.-isT)*(1.-step(.5,kb));c=mix(c,vec3(.17,.135,.085)*(.6+.7*n2.b),worn*.75);
float K=step(.5,kb)*(1.-smoothstep(1.28,1.33,e));float q=fract(s/3.);float w=fwidth(s/3.)*1.2+.003;float rw=smoothstep(.5-w,.5+w,q)*(1.-smoothstep(1.-w,1.,q));vec3 kc=mix(vec3(.60,.022,.022),vec3(.74,.73,.70),rw);kc*=.70+.42*n2.b;kc=mix(kc,vec3(.06),(.30*n1.g+.20*smoothstep(.75,.15,e))*.8);
c=mix(c,kc,K);gR=mix(gR,.55,K);gB=1.-K;c*=1.-.38*uWet;diffuseColor.rgb*=c;}`,
      rough: `roughnessFactor=mix(gR,min(gR,.42),uWet*(.35+.65*max(1.-gB,smoothstep(1.35,1.65,vT.w))));`,
      normal: `{float e=.01;vec2 p=vW.xz*1.3;float a=texture2D(nz,p).b;vec2 gd=vec2(texture2D(nz,p+vec2(e,0.)).b-a,texture2D(nz,p+vec2(0.,e)).b-a);normal=normalize(normal+(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz*2.4*gB*clamp(1.-length(vViewPosition)/70.,0.,1.));}`,
    });
    for (const sg of [1, -1]) { const S = sg > 0 ? T.L : T.R; this.chunk((a, b) => this.ribbon((ii, i) => { const w = S.w[ii] - HW, K = S.kerb[ii], ty = S.type[ii], s = i * T.ds; return [0, .3, .7, 1.05, 1.32, 2.6, Math.max(2.8, w * .5), Math.max(3, w), w + 4, w + 7].map((e, j) => [sg * (HW + e), j === 9 ? -5 : 0, e, s, K, ty]); }, a, b, 1, sg < 0), this.vergeMat); }
  }
  initHeight() {
    const T = this.T, st = 9, pts = []; for (let i = 0; i < T.N; i += st) pts.push([T.x[i], T.z[i], T.y[i], i]); this.hp = pts;
    const n = this.noise.image.data, S = 512, f = (x, y, ch) => { x = ((x % 1) + 1) % 1 * S; y = ((y % 1) + 1) % 1 * S; const i = x | 0, j = y | 0, u = x - i, v = y - j, g = (a, b) => n[((b % S) * S + a % S) * 4 + ch] / 255; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; }; this.nf = f;
    this.ground = (x, z) => {
      let a = 0, b = 0, m = 1e18, mi = 0; for (const p of pts) { const d = (p[0] - x) ** 2 + (p[1] - z) ** 2; const w = 1 / (d * d + 1e4); a += w * p[2]; b += w; if (d < m) { m = d; mi = p[3]; } }
      const d = Math.sqrt(m), dx = x - T.x[mi], dz = z - T.z[mi], left = dx * T.tz[mi] - dz * T.tx[mi] > 0, bw = (left ? T.L : T.R).w[mi]; const pit = !left && z > 0 && z < 75 && x > -420 && x < 420;
      const near = 1 - ss(bw + 1, bw + 22, d); let h = a / b; h = h * (1 - near) + T.y[mi] * near;
      h += ss(45, 260, d) * (f(x * .0011, z * .0011, 0) - .45) * 30 + ss(260, 1100, d) * (20 + 90 * f(x * .0006 + .4, z * .0006, 0)); return { h: h - .30 - 1.6 * (pit ? 1 : near), d, bw, mi, left, pit };
    };
  }
  terrain() {
    this.initHeight(); const n = 190, S = 3600, cx = 0, cz = 480, g = new THREE.PlaneGeometry(S, S, n, n); g.rotateX(-Math.PI / 2); g.translate(cx, 0, cz); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, this.ground(p.getX(i), p.getZ(i)).h); g.computeVertexNormals();
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 1 }), this.u, { vp: 'varying vec3 vW;', v: 'vW=position;', fp: 'varying vec3 vW;uniform sampler2D nz;uniform float uWet;', color: `{vec4 a=texture2D(nz,vW.xz*.0043),b=texture2D(nz,vW.xz*.041),c=texture2D(nz,vW.xz*.33),d=texture2D(nz,vW.xz*1.7),l=texture2D(nz,vW.xz*.0011);vec3 g=mix(vec3(.060,.115,.022),vec3(.135,.175,.045),clamp(a.r*1.1+b.g*.55-.35,0.,1.));g=mix(g,vec3(.19,.175,.075),smoothstep(.52,.75,l.r+a.g*.12)*.6);g*=.55+.55*c.b+.38*d.a;g=mix(g,vec3(.032,.062,.022)*(.6+b.g),smoothstep(26.,60.,vW.y+30.*(b.g-.5)));diffuseColor.rgb*=g*(1.-.3*uWet);}` });
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; this.scene.add(mesh);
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
      const S = sg > 0 ? T.L : T.R, kind = (i) => S.type[i] ? 1 : (T.k[i] === 0 || Math.abs(T.k[i]) < .0022) && Math.floor(i / 90) % 3 !== 1 ? 0 : 2; let a = 0;
      while (a < T.N) { const k = kind(a); let b = a + 1; while (b < T.N && kind(b) === k && b - a < 160) b++; const H = k === 1 ? 1.25 : 1.05, per = [40, 6, 4][k]; const g = this.ribbon((ii, i) => { const w = S.w[ii], u = sg * i * T.ds / per; return [[sg * w, -.3, u, 0], [sg * w, H, u, 1], [sg * (w + (k === 1 ? .9 : .28)), H, u, 1], [sg * (w + (k === 1 ? .9 : .28)), -.6, u, 0]]; }, a, b, 1, sg > 0); const m = new THREE.Mesh(g, mats[k]); m.castShadow = m.receiveShadow = true; this.scene.add(m);
        if (!(sg < 0 && this.inPit(a * T.ds))) { const f = new THREE.Mesh(this.ribbon((ii, i) => { const w = S.w[ii] + .5, u = i * T.ds / 1.6; return [[sg * w, H - .1, u, 0], [sg * w, 3.6, u, 1.6], [sg * (w - .45), 4.2, u, 2]]; }, a, b, 1), fm); f.renderOrder = 3; this.scene.add(f); for (let i = a - a % 4; i < b; i += 4) { const q = T.pos(i * T.ds, sg * (S.w[i] + .56)); posts.push([q.x, q.y + 1.9, q.z, q.psi]); } } a = b; }
    }
    const pg = new THREE.InstancedMesh(new THREE.BoxGeometry(.09, 4.2, .09), new THREE.MeshStandardMaterial({ color: 0x8a9196, roughness: .5, metalness: .6 }), posts.length), o = new THREE.Object3D(); posts.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.y = p[3]; o.updateMatrix(); pg.setMatrixAt(i, o.matrix); }); pg.castShadow = false; this.scene.add(pg);
  }
  inPit(s) { const L = this.T.len; s = ((s % L) + L) % L; return s < 290 || s > L - 330; }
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
    stand(-420, -130, 1, 22, 3, 1); stand(-120, 130, 1, 26, 3, 1); stand(140, 330, 1, 18, 3, 1); stand(C[0] - 90, C[0] + 45, 1, 14, 3, 0); stand(C[1] - 25, C[1] + 70, -1, 12, 3, 0); stand(C[4] - 60, C[4] + 60, 1, 14, 3, 1); stand(C[7] - 130, C[7] - 20, 1, 16, 3, 1); stand(C[8] - 40, C[8] + 60, -1, 12, 3, 0); stand(C[11] - 50, C[11] + 50, -1, 10, 3, 0); stand(C[13] - 60, C[13] + 50, 1, 14, 3, 1); stand(C[15] - 60, C[15] + 70, 1, 18, 3, 1); void sm;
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
    const bt = ctex(1024, 96, (g, w, h) => { g.fillStyle = '#0b2a6b'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '800 64px "Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HANBIT INTERNATIONAL CIRCUIT', w / 2, h / 2 + 4); }); const bp = T.pos(gs - .37, 0), bn = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2 + 4, 1.0), new THREE.MeshStandardMaterial({ map: bt, roughness: .6 })); bn.position.set(bp.x, bp.y + 7.75, bp.z); bn.rotation.y = bp.psi; this.scene.add(bn);
    this.startLights = []; const housing = new THREE.MeshStandardMaterial({ color: 0x0c0d0e, roughness: .7 }); for (let i = 0; i < 5; i++) { const d = (2 - i) * 1.5; box(gs - .2, d, .95, 1.75, .35, housing, 5.45, false); const lm = new THREE.MeshStandardMaterial({ color: 0x250404, emissive: 0xff1408, emissiveIntensity: 0, roughness: .4 }); this.startLights.push(lm); for (let j = 0; j < 2; j++) { const q = T.pos(gs - .39, d), m = new THREE.Mesh(new THREE.CircleGeometry(.31, 24), lm); m.position.set(q.x, q.y + 5.9 + j * .84, q.z); m.rotation.y = q.psi; this.scene.add(m); } }
    void U; void teams;
  }
  trees() {
    const T = this.T, r = rng(11), N = 4, S = 512;
    const atlas = ctex(S * N, S, (g) => { for (let k = 0; k < N; k++) { const cx = k * S + S / 2, con = k === 3; g.fillStyle = '#3a2d20'; g.fillRect(cx - 9, S * .62, 18, S * .38); const cl = []; if (con) for (let i = 0; i < 2600; i++) { const t = Math.pow(r(), .7), y = 20 + t * 440, w = 14 + t * 120 * (.75 + .25 * Math.sin(t * 40)); cl.push([cx + (r() - .5) * 2 * w, y, 5 + r() * 8, t]); } else { const bl = []; for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 135; bl.push([cx + Math.cos(a) * q * 1.12, 205 + Math.sin(a) * q * .98, 48 + r() * 48]); } for (let i = 0; i < 6200; i++) { const b = bl[r() * bl.length | 0], a = r() * 6.28, q = Math.sqrt(r()) * b[2]; cl.push([b[0] + Math.cos(a) * q, b[1] + Math.sin(a) * q, 3.5 + r() * 6, (Math.sin(a) * q / b[2] + 1) / 2 * .6 + (b[1] - 60) / 300 * .4]); } }
      cl.sort((a, b) => (b[3] + r() * .5) - (a[3] + r() * .5)); for (const [x, y, s, t] of cl) { const L = (con ? 17 : 24) + (1 - t) * 20 + r() * 9, H = (con ? 128 : [92, 84, 74][k]) + r() * 14; g.fillStyle = `hsl(${H},${con ? 26 : 38}%,${L * .72}%)`; g.beginPath(); g.ellipse(x, y, s, s * .62, r() * 3, 0, 7); g.fill(); } } });
    atlas.generateMipmaps = true; const quads = []; for (let k = 0; k < N; k++) { const gs = []; for (let a = 0; a < 3; a++) { const g = new THREE.PlaneGeometry(1, 1); g.translate(0, .5, 0); g.rotateY(a * Math.PI / 3); const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, (k + .01 + uv.getX(i) * .98) / N); const n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < 4; i++) { const v = new THREE.Vector3(p.getX(i) * 1.1, .55 + p.getY(i) * .5, p.getZ(i) * 1.1).normalize(); n.setXYZ(i, v.x, v.y, v.z); } gs.push(g); } quads.push(mergeGeometries(gs)); }
    const mat = new THREE.MeshStandardMaterial({ map: atlas, alphaTest: .42, side: THREE.DoubleSide, roughness: 1 }); mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; mat.customProgramCacheKey = () => 'tree';
    const lists = [[], [], [], []]; let tries = 0, c = 0; while (c < 5200 && tries++ < 60000) { const x = -1500 + r() * 3000, z = -900 + r() * 2700, den = this.nf(x * .0035, z * .0035, 0); if (den < .44 + r() * .12) continue; const q = this.ground(x, z); if (q.d < q.bw + 13 || q.pit) continue; if (q.d < 80) { const L = T.N; if (this.standZones.some(([a, b, sg, w]) => (sg > 0) === q.left && q.d < q.bw + w && [q.mi, q.mi - L].some((m) => m > a - 14 && m < b + 14))) continue; } const con = this.nf(x * .002 + .5, z * .002, 0) > .5; const k = con && r() < .75 ? 3 : r() * 3 | 0; lists[k].push([x, q.h - .4, z, (k === 3 ? 11 : 8.5) + r() * 7, r() * 6.28, r()]); c++; }
    const o = new THREE.Object3D(), col = new THREE.Color(); lists.forEach((L, k) => { const cells = {}; for (const t of L) (cells[Math.floor(t[0] / 500) + ',' + Math.floor(t[2] / 500)] ??= []).push(t); for (const cell of Object.values(cells)) { const m = new THREE.InstancedMesh(quads[k], mat, cell.length); cell.forEach((t, i) => { o.position.set(t[0], t[1], t[2]); o.rotation.y = t[4]; o.scale.set(t[3] * (k === 3 ? .72 : 1), t[3], t[3] * (k === 3 ? .72 : 1)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, col.setHSL(.2 + t[5] * .08, .25, .72 + t[5] * .25)); }); m.computeBoundingSphere(); this.scene.add(m); } });
  }
  props() {
    const T = this.T, st = new THREE.MeshStandardMaterial({ color: 0x3a4147, roughness: .5, metalness: .6 });
    const board = (s, d, tex, w, h, y, face = 1) => { const p = T.pos(s, d), g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .12), [st, st, st, st, new THREE.MeshStandardMaterial({ map: tex, roughness: .7 }), st]); m.position.y = y + h / 2; m.castShadow = true; g.add(m); for (const x of [-w * .4, w * .4]) { const q = new THREE.Mesh(new THREE.BoxGeometry(.1, y + .6, .1), st); q.position.set(x, y / 2 - .3, -.02); g.add(q); } g.position.set(p.x, p.y, p.z); g.rotation.y = p.psi; this.scene.add(g); return m; };
    const num = (n) => ctex(128, 128, (g) => { g.fillStyle = '#f3f3f0'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#111'; g.font = `800 ${n > 99 ? 72 : 92}px "Saira Condensed",Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 70); }); const nt = { 150: num(150), 100: num(100), 50: num(50) };
    const slow = [0, 1, 2, 4, 6, 7, 8, 10, 13, 15]; for (const c of slow) { const co = T.corners[c], left = T.k[co.i] > 0, sd = left ? -1 : 1, off = c === 0 ? 45 : 38; for (const n of [150, 100, 50]) { const s = co.s - off - n, i = ((Math.round(s / T.ds) % T.N) + T.N) % T.N, w = (sd > 0 ? T.L : T.R).w[i]; if (Math.abs(T.k[i]) < .006) board(s, sd * Math.min(w - .8, HW + 5), nt[n], 1.1, 1.1, .9); } }
    // 광고 아치
    const arch = (s, br) => { const [t, bg, fg] = BRANDS[br], tex = ctex(1024, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = '800 104px "Saira Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t + '   ' + t, w / 2, h / 2 + 6); }), i = Math.round(s / T.ds) % T.N, L = T.L.w[i] + 1.4, R = T.R.w[i] + 1.4, W = L + R, p = T.pos(s, (L - R) / 2), g = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(W, 2.4, 1.6), [st, st, st, st, new THREE.MeshStandardMaterial({ map: tex, roughness: .6 }), new THREE.MeshStandardMaterial({ map: tex, roughness: .6 })]); m.position.y = 8.2; m.castShadow = true; g.add(m); for (const x of [-W / 2, W / 2]) { const q = new THREE.Mesh(new THREE.BoxGeometry(1.3, 11, 1.6), m.material[5]); q.material = new THREE.MeshStandardMaterial({ color: bg, roughness: .6 }); q.position.set(x, 3.9, 0); q.castShadow = true; g.add(q); } g.position.set(p.x, p.y, p.z); g.rotation.y = p.psi; this.scene.add(g); };
    arch(T.corners[1].s + 110, 2); arch(T.corners[3].s + 140, 4); arch(T.corners[7].s + 170, 6); arch(T.corners[13].s + 130, 5);
    // 도로 옆 대형 광고판
    const r = rng(3); for (let s = 420; s < T.len - 640; s += 95 + r() * 90) { const i = Math.round(s / T.ds), sg = r() < .5 ? 1 : -1, S = sg > 0 ? T.L : T.R; if (this.standZones.some(([a, b, q]) => q === sg && i > a - 20 && i < b + 20)) continue; const [t, bg, fg] = BRANDS[r() * 10 | 0]; const tex = ctex(512, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `800 ${t.length > 8 ? 78 : 100}px "Saira Condensed",Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 6); }); const m = board(s, sg * (S.w[i] + 5), tex, 11, 2.75, 2.6); m.parent.rotation.y += sg * -.35; }
    // 조명탑
    const lm = new THREE.MeshStandardMaterial({ color: 0xdfe6ea, emissive: 0xfff2d8, emissiveIntensity: .1 }); lm.userData = { on: 9, off: .1 }; this.lamps.push(lm); const tow = [], o = new THREE.Object3D(); for (let s = 0; s < T.len; s += 178) { const i = Math.round(s / T.ds) % T.N, sg = Math.floor(s / 178) % 2 ? 1 : -1; if (this.inPit(s) && sg < 0) continue; if (this.standZones.some(([a, b, q]) => q === sg && [i, i - T.N].some((m) => m > a - 5 && m < b + 5))) continue; const p = T.pos(s, sg * ((sg > 0 ? T.L : T.R).w[i] + 8)); tow.push([p.x, p.y, p.z, p.psi + (sg > 0 ? -1 : 1) * Math.PI / 2]); }
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(.16, .32, 26, 8), st, tow.length), head = new THREE.InstancedMesh(new THREE.BoxGeometry(4.2, 1.5, .4), lm, tow.length); tow.forEach((t, i) => { o.rotation.set(0, 0, 0); o.position.set(t[0], t[1] + 11.5, t[2]); o.updateMatrix(); pole.setMatrixAt(i, o.matrix); o.position.y = t[1] + 24.5; o.rotation.set(0, t[3], 0); o.updateMatrix(); head.setMatrixAt(i, o.matrix); }); this.scene.add(pole, head);
  }
}
