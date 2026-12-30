// 사고 때 떨어져 나가는 날개와 바퀴, 카본 조각. 튀고 구르다 멈추면 잠시 뒤 치워진다
import * as THREE from 'three';
import { partGeo } from './carview.js';
const A = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), M = new THREE.Matrix4(), S = new THREE.Vector3(), rnd = (a) => (Math.random() - .5) * 2 * a, centers = new Map();
const center = (g) => { if (!centers.has(g)) { g.computeBoundingBox(); centers.set(g, g.boundingBox.getCenter(new THREE.Vector3())); } return centers.get(g); };
export class Debris {
  constructor(scene, T) {
    this.scene = scene; this.T = T; this.big = []; this.n = 0; const N = this.N = 160, g = new THREE.TetrahedronGeometry(.09); g.scale(1, .22, 1.5); this.im = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: .5, metalness: .3 }), N); this.im.castShadow = true; this.im.frustumCulled = false; this.bits = Array.from({ length: N }, () => ({ t: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Vector3(), w: new THREE.Vector3(), s: 1 })); M.makeScale(0, 0, 0); for (let i = 0; i < N; i++) this.im.setMatrixAt(i, M); this.im.visible = false; scene.add(this.im);
  }
  // 부품 b(0,1 앞날개 2 뒷날개 3~6 바퀴)를 차에서 떼어 날린다
  part(v, c, b) {
    const g = partGeo(b, v), wheel = b > 2, src = wheel ? v.wheels[b - 3].w : v.body, m = new THREE.Mesh(g, wheel ? v.wheels[b - 3].w.material : v.mat), o = new THREE.Group(), k = wheel ? new THREE.Vector3() : center(g); m.castShadow = true; m.position.copy(k).negate(); o.add(m); if (wheel) { const r = new THREE.Mesh(v.wheels[b - 3].r.geometry, v.wheels[b - 3].r.material); r.position.copy(v.wheels[b - 3].r.position); m.add(r); }
    src.updateWorldMatrix(true, false); o.position.copy(k).applyMatrix4(src.matrixWorld); src.getWorldQuaternion(o.quaternion); this.scene.add(o); const w = c.worldV(), front = b < 2, j = front ? .95 : wheel ? .9 : .62, fx = front ? -Math.sin(c.psi) * 5 : 0, fz = front ? -Math.cos(c.psi) * 5 : 0; // 앞날개는 앞으로 솟구쳐서 뒤에서 봐도 보인다
    this.big.push({ o, wheel, r: wheel ? .376 : .10, v: new THREE.Vector3(w.x * j + fx + rnd(3), front ? 6 + Math.random() * 2.5 : wheel ? 3 + Math.random() * 3 : 2.5 + Math.random() * 3.5, w.z * j + fz + rnd(3)), w: wheel ? new THREE.Vector3(0, 0, 0) : new THREE.Vector3(rnd(9), rnd(7), rnd(9)), t: 26, q: {}, i: c.p.i }); if (this.big.length > 26) this.scene.remove(this.big.shift().o); this.shards(o.position, w, wheel ? 10 : 22);
  }
  shards(p, w, n) { this.im.visible = true; for (let i = 0; i < n; i++) { const b = this.bits[this.n = (this.n + 1) % this.N]; b.t = 9 + Math.random() * 8; b.p.copy(p).add(A.set(rnd(.5), Math.random() * .3, rnd(.5))); b.v.set(w.x * (.4 + Math.random() * .5) + rnd(5), 1 + Math.random() * 5, w.z * (.4 + Math.random() * .5) + rnd(5)); b.r.set(rnd(3), rnd(3), rnd(3)); b.w.set(rnd(16), rnd(16), rnd(16)); b.s = .4 + Math.random() * 1.1; b.i = -1; } }
  ground(x, z, i, q) { return this.T.height(this.T.project(x, z, i, q)); }
  update(dt) {
    if (!dt) return; const G = this.G || (this.G = {});
    for (let i = this.big.length - 1; i >= 0; i--) {
      const b = this.big[i], p = b.o.position; if ((b.t -= dt) <= 0) { this.scene.remove(b.o); this.big.splice(i, 1); continue; } if (b.rest) continue; b.v.y -= 9.8 * dt; p.addScaledVector(b.v, dt); const y = this.ground(p.x, p.z, b.i, b.q) + b.r; b.i = b.q.i; const sp = Math.hypot(b.v.x, b.v.z);
      if (b.wheel && sp > .5) { A.set(b.v.z / sp, 0, -b.v.x / sp); Q.setFromAxisAngle(A, sp / .376 * dt); b.o.quaternion.premultiply(Q); } else { const L = b.w.length(); if (L > .01) { Q.setFromAxisAngle(A.copy(b.w).divideScalar(L), L * dt); b.o.quaternion.premultiply(Q); } }
      if (p.y < y) { p.y = y; if (b.v.y < 0) b.v.y *= b.wheel ? -.52 : -.28; const f = Math.exp(-dt * (b.wheel ? .5 : 3.6)); b.v.x *= f; b.v.z *= f; b.w.multiplyScalar(Math.exp(-dt * 7)); if (sp < .4 && Math.abs(b.v.y) < .4) b.rest = true; } const T = this.T, Sd = b.q.d > 0 ? T.L : T.R, lim = Sd.w[b.q.i] - .4; if (Math.abs(b.q.d) > lim && p.y < y + 1) { const sg = Math.sign(b.q.d), nx = -b.q.tz * sg, nz = b.q.tx * sg, vn = b.v.x * nx + b.v.z * nz; if (vn < 0) { b.v.x -= 1.5 * vn * nx; b.v.z -= 1.5 * vn * nz; } p.x += nx * (Math.abs(b.q.d) - lim); p.z += nz * (Math.abs(b.q.d) - lim); }
    }
    if (!this.im.visible) return; let live = 0; for (let i = 0; i < this.N; i++) { const b = this.bits[i]; if (b.t <= 0) continue; b.t -= dt; live++; if (!b.rest || b.i < 0) { b.v.y -= 9.8 * dt; b.p.addScaledVector(b.v, dt); const y = this.ground(b.p.x, b.p.z, b.i, G) + .02; b.i = G.i; if (b.p.y < y) { b.p.y = y; b.v.y *= -.3; b.v.x *= .8; b.v.z *= .8; b.w.multiplyScalar(.6); b.rest = b.v.lengthSq() < .3; } else b.rest = false; b.r.addScaledVector(b.w, dt); } M.compose(b.p, Q.setFromEuler(E.set(b.r.x, b.r.y, b.r.z)), S.setScalar(b.t > 0 ? b.s * Math.min(1, b.t) : 0)); this.im.setMatrixAt(i, M); } this.im.instanceMatrix.needsUpdate = true; if (!live) this.im.visible = false;
  }
  clear() { for (const b of this.big) this.scene.remove(b.o); this.big = []; for (const b of this.bits) b.t = 0; M.makeScale(0, 0, 0); for (let i = 0; i < this.N; i++) this.im.setMatrixAt(i, M); this.im.instanceMatrix.needsUpdate = true; this.im.visible = false; }
}
