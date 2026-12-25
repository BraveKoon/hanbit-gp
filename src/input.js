import { clamp } from './track.js';
const MAP = { ArrowUp: 'thr', KeyW: 'thr', ArrowDown: 'brk', KeyS: 'brk', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ShiftLeft: 'ers', ShiftRight: 'ers', Space: 'drs', KeyC: 'cam', KeyB: 'back', KeyR: 'reset', KeyQ: 'down', KeyE: 'up', KeyM: 'man', Escape: 'pause', KeyP: 'pause' };
export class Input {
  constructor() {
    this.k = {}; this.q = {}; this.thr = this.brk = this.steer = 0; this.ts = 0; this.tt = this.tb = 0; this.touch = matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches; this.pb = {};
    addEventListener('keydown', (e) => { const a = MAP[e.code]; if (!a) return; if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && !(e.target.tagName === 'BUTTON' && document.querySelector('#hud').hidden)) e.preventDefault(); if (!e.repeat) { this.k[a] = true; this.q[a] = true; } }); addEventListener('keyup', (e) => { const a = MAP[e.code]; if (a) this.k[a] = false; }); addEventListener('blur', () => { this.k = {}; });
    const $ = (q) => document.querySelector(q), hold = (el, f) => { el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); f(1); }); for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => f(0)); }; hold($('#tthr'), (v) => { this.tt = v; }); hold($('#tbrk'), (v) => { this.tb = v; }); hold($('#ters'), (v) => { this.te = v; }); $('#tdrs').addEventListener('pointerdown', () => { this.q.drs = true; });
    const st = $('#tsteer'), kn = st.firstElementChild, mv = (e) => { const r = st.getBoundingClientRect(), x = clamp((e.clientX - r.left - r.width / 2) / (r.width / 2 - 30), -1, 1); this.ts = -x; kn.style.transform = `translateX(${x * (r.width / 2 - 40)}px)`; }; let on = false; st.addEventListener('pointerdown', (e) => { on = true; st.setPointerCapture(e.pointerId); mv(e); }); st.addEventListener('pointermove', (e) => { if (on) mv(e); }); for (const n of ['pointerup', 'pointercancel']) st.addEventListener(n, () => { on = false; this.ts = 0; kn.style.transform = ''; });
  }
  hit(a) { const v = this.q[a]; this.q[a] = false; return !!v; }
  poll() { const g = [...(navigator.getGamepads?.() || [])].find((p) => p?.connected && p.buttons.length > 9); this.g = g; if (!g) return; const B = { 0: 'drs', 3: 'cam', 9: 'pause', 5: 'up', 4: 'down', 8: 'reset' }; for (const i in B) { const p = g.buttons[i]?.pressed; if (p && !this.pb[i]) this.q[B[i]] = true; this.pb[i] = p; } }
  update(dt, v) {
    const k = this.k, g = this.g, ax = g ? g.axes[0] : 0, dz = Math.abs(ax) > .08 ? -(ax - Math.sign(ax) * .08) / .92 : 0, gs = Math.sign(dz) * Math.abs(dz) ** 1.5; const to = (k.l ? 1 : 0) - (k.r ? 1 : 0);
    if (gs) this.steer = gs; else if (this.ts) this.steer = Math.sign(this.ts) * Math.abs(this.ts) ** 1.35; else { const rate = to === 0 ? 6.5 : Math.sign(to) !== Math.sign(this.steer) && this.steer ? 8 : 3.6 - clamp(v / 90, 0, 1) * 1.9; this.steer += clamp(to - this.steer, -rate * dt, rate * dt); }
    const T = Math.max(k.thr ? 1 : 0, this.tt, g?.buttons[7]?.value || 0), B = Math.max(k.brk ? 1 : 0, this.tb, g?.buttons[6]?.value || 0); this.thr += clamp(T - this.thr, -9 * dt, 6 * dt); this.brk += clamp(B - this.brk, -10 * dt, 7 * dt); this.ers = !!(k.ers || this.te || g?.buttons[2]?.pressed); this.back = !!(k.back || g?.buttons[1]?.pressed);
  }
}
