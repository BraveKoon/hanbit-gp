// 화면 후처리: 장면을 한 번만 그리고(MSAA), 작은 해상도로 빛 번짐을 만든 뒤, 마지막 한 번에 합친다.
// 모바일 GPU는 화면 크기의 패스를 오갈 때마다 메모리를 통째로 옮기므로 큰 패스를 둘로 줄였다
import * as THREE from 'three';
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mat = (fragmentShader, uniforms, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...o });
const N = 5;
// 11비트 실수 색: 용량이 절반이라 모바일에서 빠르다. 여러 표본으로 그릴 수 있는 기기에서만 쓴다
function packed(R) {
  const gl = R.getContext(); if (!gl.getExtension('EXT_color_buffer_float')) return false; let ok = false; const fb = gl.createFramebuffer(), rb = gl.createRenderbuffer(), old = gl.getParameter(gl.FRAMEBUFFER_BINDING), orb = gl.getParameter(gl.RENDERBUFFER_BINDING);
  gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, 2, gl.R11F_G11F_B10F, 8, 8); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rb); ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE && gl.getError() === 0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, old); gl.bindRenderbuffer(gl.RENDERBUFFER, orb); gl.deleteFramebuffer(fb); gl.deleteRenderbuffer(rb); return ok;
}
export class Post {
  constructor(R, lens, lite) {
    this.R = R; this.bloom = true; this.w = this.h = 4; const f = lite && packed(R) ? { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type } : { type: THREE.HalfFloatType };
    this.main = new THREE.WebGLRenderTarget(4, 4, { ...f, samples: 2, stencilBuffer: false, resolveDepthBuffer: false }); this.b = Array.from({ length: N }, () => new THREE.WebGLRenderTarget(4, 4, { ...f, depthBuffer: false }));
    const T = () => ({ t: { value: null }, p: { value: new THREE.Vector2() } });
    // 밝은 곳만 골라 1/4 크기로
    this.pick = mat('varying vec2 v;uniform sampler2D t;uniform vec2 p;vec3 s(vec2 o){return texture2D(t,v+o*p).rgb;}void main(){vec3 c=(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.25;gl_FragColor=vec4(min(c,vec3(60.))*smoothstep(1.25,1.32,dot(c,vec3(.299,.587,.114))),1.);}', T());
    this.down = mat('varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.5;c+=(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb)*.125;gl_FragColor=vec4(c,1.);}', T());
    this.up = mat('varying vec2 v;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb)/6.;c+=(texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v-vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v-vec2(0.,p.y*2.)).rgb)/12.;gl_FragColor=vec4(c,1.);}', T(), { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
    this.lens = mat(lens.fragmentShader, lens.uniforms); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.q = new THREE.Mesh(g, this.lens); this.q.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.q); this.s.matrixWorldAutoUpdate = false; this.c = new THREE.Camera();
  }
  get uniforms() { return this.lens.uniforms; }
  setSamples(n) { if (this.main.samples !== n) { this.main.samples = n; this.main.dispose(); } }
  setSize(w, h) { w = Math.max(4, Math.floor(w)); h = Math.max(4, Math.floor(h)); this.w = w; this.h = h; this.main.setSize(w, h); this.b.forEach((t, i) => t.setSize(Math.max(2, w >> i + 2), Math.max(2, h >> i + 2))); this.lens.uniforms.px.value.set(1 / w, 1 / h); }
  pass(m, src, dst) { this.q.material = m; if (src) { m.uniforms.t.value = src.texture; m.uniforms.p.value.set(1 / src.width, 1 / src.height); } this.R.setRenderTarget(dst); this.R.render(this.s, this.c); }
  render(scene, cam) {
    const R = this.R, b = this.b, U = this.lens.uniforms, ac = R.autoClear, sh = R.shadowMap.autoUpdate; R.setRenderTarget(this.main); R.render(scene, cam); R.shadowMap.autoUpdate = false;
    if (this.bloom) { this.pass(this.pick, this.main, b[0]); for (let i = 1; i < N; i++) this.pass(this.down, b[i - 1], b[i]); R.autoClear = false; for (let i = N - 1; i > 0; i--) this.pass(this.up, b[i], b[i - 1]); R.autoClear = ac; }
    U.tDiffuse.value = this.main.texture; U.tBloom.value = b[0].texture; U.bl.value = this.bloom ? .094 : 0; this.pass(this.lens, null, null); R.shadowMap.autoUpdate = sh;
  }
}
