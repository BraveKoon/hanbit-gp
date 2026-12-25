// 메뉴의 차를 비추는 카메라. 평소에는 천천히 좌우로 움직이고, 차고에서는 드래그로 돌리고 스크롤이나 두 손가락으로 확대한다
import * as THREE from 'three';
const V = () => new THREE.Vector3(), clamp = THREE.MathUtils.clamp, PI = Math.PI, FOV = 38, TAN = Math.tan(FOV / 360 * PI), NEAR = 6, FAR = 10.2, C0 = new THREE.Vector3(0, .42, 0), BOX = new THREE.Vector3(.95, .55, 2.6);
const dir = V(), rt = V(), up = V(), tg = V(), d3 = V(), qi = new THREE.Quaternion();

export class Orbit {
  // live(): 지금 조작할 수 있는 화면인지
  constructor(menu, live) {
    this.live = live; this.used = false; this.yaw = this.ty = .6; this.el = this.te = .13; this.z = this.tz = 1; this.f = C0.clone(); this.tf = C0.clone(); this.q = new THREE.Quaternion(); this.tall = false; this.p = new Map();
    menu.addEventListener('pointerdown', (e) => { if (!live() || !e.target.closest('#orbit') || this.p.size > 1) return; this.p.set(e.pointerId, { x: e.clientX, y: e.clientY, pan: e.button === 2 }); menu.classList.add('drag'); });
    addEventListener('pointermove', (e) => { const a = this.p.get(e.pointerId); if (!a) return; if (!live()) { this.p.clear(); return; } const dx = e.clientX - a.x, dy = e.clientY - a.y; if (!dx && !dy) return;
      if (this.p.size === 2) { const b = [...this.p.values()].find((v) => v !== a), l0 = Math.hypot(a.x - b.x, a.y - b.y); a.x = e.clientX; a.y = e.clientY; const l1 = Math.hypot(a.x - b.x, a.y - b.y); this.pan(dx / 2, dy / 2); if (l0 > 20 && l1 > 20) this.zoom(l1 / l0, (a.x + b.x) / 2, (a.y + b.y) / 2); return; }
      a.x = e.clientX; a.y = e.clientY; if (a.pan) this.pan(dx, dy); else { const k = 4.4 / Math.max(500, Math.min(innerWidth, innerHeight)) / Math.sqrt(Math.max(1, this.tz)); this.use(); this.ty += dx * k; this.te = clamp(this.te + dy * k, .01, 1.35); } });
    const end = (e) => { this.p.delete(e.pointerId); if (!this.p.size) menu.classList.remove('drag'); }; addEventListener('pointerup', end); addEventListener('pointercancel', end); addEventListener('blur', () => { this.p.clear(); menu.classList.remove('drag'); });
    menu.addEventListener('wheel', (e) => { if (!live() || e.target.closest('.liv')) return; e.preventDefault(); const y = e.deltaY * (e.deltaMode ? 33 : 1); this.zoom(Math.exp(-clamp(y, -240, 240) * (e.ctrlKey ? .01 : .0014)), e.clientX, e.clientY); }, { passive: false });
    menu.addEventListener('dblclick', (e) => { if (live() && e.target.closest('#orbit')) this.used = false; }); menu.addEventListener('contextmenu', (e) => { if (live() && e.target.closest('#orbit')) e.preventDefault(); });
  }
  use() { this.used = true; }
  get D() { return this.tall ? (this.live() ? 14.5 : 9) : 7.9; } // 세로 화면의 차고는 차 전체가 들어오게
  // 화면에서 차가 놓이는 자리: 넓은 화면은 목록을 피해 오른쪽, 세로 화면은 위쪽
  get shift() { return this.tall ? [0, .3] : [.21, 0]; }
  axes(yaw, el) { dir.set(Math.cos(yaw) * Math.cos(el), Math.sin(el), Math.sin(yaw) * Math.cos(el)); rt.set(dir.z, 0, -dir.x).normalize(); up.crossVectors(dir, rt); }
  // 화면의 (x, y)미터만큼 보는 점을 옮긴다. 차를 벗어나지 않고, 멀어지면 가운데로 돌아온다
  move(x, y) { this.axes(this.ty, this.te); d3.copy(rt).multiplyScalar(x).addScaledVector(up, y).applyQuaternion(qi.copy(this.q).invert()); this.tf.add(d3); const s = clamp((this.tz - 1) / .8, 0, 1); for (const k of ['x', 'y', 'z']) this.tf[k] = clamp(this.tf[k], C0[k] - BOX[k] * s, C0[k] + BOX[k] * s); }
  pan(dx, dy) { this.use(); const m = 2 * TAN * this.D / this.tz / innerHeight; this.move(-dx * m, dy * m); }
  zoom(k, cx, cy) { this.use(); const w0 = this.D / this.tz; this.tz = clamp(this.tz * k, .8, 5.5); const h = TAN * (w0 - this.D / this.tz), [sx, sy] = this.shift; this.move(((cx / innerWidth) * 2 - 1 - sx) * h * innerWidth / innerHeight, (1 - (cy / innerHeight) * 2 - sy) * h); }
  // lim: 출발 직선(z=0)에서 벽까지의 거리. 카메라가 벽을 넘지 않는다
  update(cam, root, clock, dt, tall, lim) {
    this.tall = tall; this.q.copy(root.quaternion); if (this.used && !this.live()) this.used = false;
    if (!this.used) { const y = .6 + Math.sin(clock * .11) * .42; this.ty = y + Math.round((this.ty - y) / (2 * PI)) * 2 * PI; this.te = .13 + Math.sin(clock * .17) * .03; this.tz = 1; this.tf.copy(C0); }
    const e = 1 - Math.exp(-dt * (this.used ? 14 : 4)); this.yaw += (this.ty - this.yaw) * e; this.el += (this.te - this.el) * e; this.z += (this.tz - this.z) * e; this.f.lerp(this.tf, e);
    // 차에 파묻히거나 벽을 넘지 않게 6~10.2 m에 머물고, 그 밖은 화각으로 맞춘다
    const w = this.D / this.z, h = TAN * w; let d = clamp(w, NEAR, FAR); const [sx, sy] = this.shift; this.axes(this.yaw, this.el); tg.copy(this.f).applyQuaternion(root.quaternion).add(root.position).addScaledVector(rt, -sx * h * cam.aspect).addScaledVector(up, -sy * h); if (Math.abs(tg.z + dir.z * d) > lim) d = Math.max(3, (Math.sign(dir.z) * lim - tg.z) / dir.z); cam.position.copy(tg).addScaledVector(dir, d); cam.position.y = Math.max(cam.position.y, root.position.y + .16); cam.up.set(0, 1, 0); cam.lookAt(tg); cam.fov = Math.atan(h / d) * 360 / PI; cam.updateProjectionMatrix();
  }
}
