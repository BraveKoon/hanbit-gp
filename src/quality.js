// 기기에 맞는 그리기 해상도. 화면의 CSS 픽셀 하나를 몇 픽셀로 그릴지(비율)를 정한다
const touchUA = () => /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
// S펜이 있는 갤럭시 탭은 정밀 포인터도 있다고 알려 오므로 any-pointer로 거르면 안 된다
export const isMobile = () => (import.meta.env.DEV && location.search === '?lite') || matchMedia('(pointer:coarse)').matches || touchUA();
// 휴대폰은 화면 배율이 3배까지 되므로, 비율이 아니라 실제로 그리는 픽셀 수를 기준으로 맞춘다
export function ratios(w, h, dpr, mobile = true) {
  const px = (mp) => Math.sqrt(mp * 1e6 / (w * h)), low = Math.max(.7, Math.min(dpr * .5, px(.6))), medium = Math.max(1, Math.min(dpr * .7, px(1.3))), high = Math.max(Math.min(dpr, 1.75), Math.min(dpr, px(2.4)));
  return { low, medium, high, lo: medium * (mobile ? .8 : .62), start: Math.min(high, Math.max(Math.min(dpr, 1.25), medium)) };
}
// 자동: 프레임 시간을 보며 해상도를 내리고, 여유가 있으면 다시 올린다
export class Pace {
  constructor() { this.r = 0; this.clear(); }
  clear() { this.n = this.sum = 0; this.fast = 1; this.bad = this.ok = this.hold = this.trial = 0; this.probe = null; this.wait = 45; this.ceil = Infinity; }
  range(q, fresh) { if (fresh || !this.r) { this.clear(); this.r = q.start; } this.lo = q.lo; this.hi = q.high; this.r = Math.min(this.hi, Math.max(this.lo, this.r)); }
  // 프레임마다 호출. 해상도를 바꿔야 하면 true
  tick(raw, mayRaise) {
    if (raw >= .2) return false; this.sum += raw; this.fast = Math.min(this.fast, raw); if (++this.n < 60) return false; const a = this.sum / 60, f = this.fast; this.n = this.sum = 0; this.fast = 1;
    const slow = a > 1 / 56 && !(f > .0185 && a < .0215); // 50Hz 화면은 느린 것이 아니다
    if (this.hold) { this.hold--; return false; }
    if (this.trial) { this.trial--; if (slow) { this.trial = 0; this.ceil = this.back; this.r = this.back; return true; } }
    if (slow) {
      this.ok = 0; if (++this.bad < 2) return false; this.bad = 0; const P = this.probe, end = this.r <= this.lo * 1.001;
      // 낮춰도 빨라지지 않으면 GPU 탓이 아니다(절전 모드의 30프레임 제한 등). 흐리게 만들 이유가 없으니 되돌린다
      if (P && (++P.n >= 2 || end)) { if (a > P.a * .93) { this.r = P.r; this.probe = null; this.hold = this.wait; this.wait = Math.min(600, this.wait * 3); return true; } this.probe = null; }
      if (end) return false; this.probe ||= { r: this.r, a, n: 0 }; this.r = Math.max(this.lo, this.r * .88); return true;
    }
    this.bad = 0; this.probe = null; const top = Math.min(this.hi, this.ceil); if (!mayRaise || this.r >= top * .999 || ++this.ok < 6) return false; this.ok = 0; this.back = this.r; this.r = Math.min(top, this.r * 1.12); this.trial = 3; return true;
  }
}
