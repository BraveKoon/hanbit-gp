// 진동. 휴대폰은 navigator.vibrate(세기가 없어 길이로 나타낸다), 게임패드는 두 모터의 세기로 낸다
import { profile } from './profile.js';
const pad = () => { for (const p of navigator.getGamepads?.() || []) if (p?.connected && p.vibrationActuator?.playEffect) return p.vibrationActuator; return null; };
const phone = (ms) => { if (navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(Math.round(ms)); }, lvl = () => +profile.set.vib || 0, cl = (x) => Math.min(1, Math.max(0, x));
const rumble = (a, strong, weak, ms) => a?.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: cl(strong), weakMagnitude: cl(weak) })?.catch?.(() => {});
let busy = 0, pow = 0, next = 0, gear = 0;
// 한 번 울리기. p: 세기(0~1), ms: 길이. 더 센 진동이 울리는 중이면 무시한다
export function kick(p, ms) {
  const k = lvl(), n = performance.now(); if (!k || (n < busy && p <= pow)) return; pow = p; busy = n + ms; phone(Math.max(6, ms * (.35 + .65 * k))); rumble(pad(), p * k, Math.min(1, p * 1.3) * k, Math.max(40, ms));
}
// 화면을 그릴 때마다 내 차의 상태로 이어지는 떨림을 낸다: 연석, 잔디와 자갈, 바퀴 잠김과 헛돎, 펑크
export function feel(c) {
  const k = lvl(); if (!k) return; const n = performance.now(); if (c.gear !== gear) { if (c.gear > 0 && gear > 0 && c.v > 5) kick(.22, 12); gear = c.gear; }
  if (n < busy || n < next) return; const v = cl(c.v / 45), q = c.surf, kb = q.filter((s) => s === 1).length, gr = q.filter((s) => s === 2 || s === 3).length, slip = c.v > 4 ? Math.max(c.lock, c.spin * .7) : 0;
  const weak = Math.max(kb ? (.3 + .12 * kb) * v : 0, slip > .15 ? slip * .7 : 0), strong = Math.max(gr ? (.25 + .12 * gr) * v : 0, kb ? .12 * kb * v : 0, c.flat.some(Boolean) ? .4 * v : 0), m = Math.max(weak, strong);
  if (m < .08) return; next = n + 85; phone(6 + 26 * m * k); rumble(pad(), strong * k, weak * k, 110);
}
// 손가락으로 버튼을 눌렀을 때의 짧은 느낌. 주행 버튼은 닿는 순간, 메뉴는 눌렀다 뗄 때
const tap = (e, q) => { if (e.pointerType === 'touch' && e.target.closest?.(q)) kick(.15, 9); };
addEventListener('pointerdown', (e) => tap(e, '#touch button,#pit button,#pbtn'), true); addEventListener('click', (e) => tap(e, '#menu button,#panel button,#scene button'), true);
export const canVibe = !!navigator.vibrate;
