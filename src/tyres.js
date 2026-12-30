// 타이어 5종: 접지력, 수명, 예열 온도, 과열 온도, 노면 물기와의 궁합
export const TYRES = [
  { id: 'S', ko: '소프트', col: '#ff3b3f', mu: 1.020, life: .46, warm: 68, hot: 112 },
  { id: 'M', ko: '미디엄', col: '#ffd23a', mu: 1.000, life: .70, warm: 75, hot: 120 },
  { id: 'H', ko: '하드', col: '#f4f6f8', mu: .984, life: 1.02, warm: 81, hot: 129 },
  { id: 'I', ko: '인터', col: '#2be07f', mu: 1.000, life: .85, warm: 52, hot: 104, rain: 1 },
  { id: 'W', ko: '웨트', col: '#4f9dff', mu: 1.000, life: 1.0, warm: 42, hot: 96, rain: 1 },
];
export const isRain = (t) => t > 2;
// 노면 물기 0, .25, .5, .75, 1 에서의 접지력
const SL = [1, .90, .76, .62, .52], WET = [SL, SL, SL, [.93, .92, .87, .77, .66], [.88, .885, .84, .775, .70]];
export function wetGrip(t, w) { const L = WET[t], f = Math.max(0, Math.min(.9999, w)) * 4, i = f | 0; return L[i] + (L[i + 1] - L[i]) * (f - i); }
// 마모 0 새것 ~ 1 한계. 70%까지는 완만하게, 그 뒤로는 급격히 느려진다
export const wearGrip = (w) => 1 - .055 * w - .28 * Math.max(0, (w - .72) / .28) ** 1.6;
// 랩 수에 맞춘 수명(랩). 4랩 이하 스프린트는 교체 없이 끝나게 여유를 둔다
export const refLaps = (laps) => (laps > 900 ? 40 : laps <= 4 ? 8 : laps);
export const lifeLaps = (t, laps) => TYRES[t].life * refLaps(laps);
// 지금 물기에서 가장 빠른 타이어. 마른 노면이면 남은 랩을 버티는 가장 무른 것
export function bestTyre(wet, left, laps, avoid = -1) {
  if (wet > .77) return 4; if (wet > .19) return 3;
  const ok = [0, 1, 2].filter((t) => t !== avoid); return ok.find((t) => lifeLaps(t, laps) * 1.12 >= left) ?? ok[ok.length - 1];
}
