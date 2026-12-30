// 날씨: 기온, 습도, 노면 온도. 서킷마다 실제 대회가 열리는 계절의 대략적인 값에서 출발하고, 시간대와 비, 경기 진행에 따라 변한다
import { clamp } from './track.js';
// [기온 ℃, 상대습도, 공기 밀도(고도)]
const CLIM = { melbourne: [21, .52], shanghai: [17, .62], suzuka: [16, .55], miami: [30, .68], montreal: [18, .60], monaco: [22, .66], barcelona: [26, .50], spielberg: [24, .50, .94], silverstone: [21, .58], spa: [18, .72, .97], hungaroring: [31, .42], zandvoort: [20, .70], monza: [28, .48], madrid: [29, .34, .95], baku: [25, .56], sepang: [32, .78], singapore: [30, .84], cota: [29, .46], mexico: [22, .36, .84], interlagos: [25, .66, .94], vegas: [13, .28, .95], lusail: [27, .58], yas: [27, .60], sakhir: [25, .46], jeddah: [28, .62] };
const COND = { day: [0, 0, 19], sunset: [-2, .04, 9], night: [-5, .10, 2], mixed: [-4, .16, 5], rain: [-6, .30, -1] }; // 기온 차, 습도 차, 햇볕이 노면을 데우는 정도
const rnd = (n) => { const x = Math.sin(n * 91.7 + 3.1) * 43758.5453; return x - Math.floor(x); };
// seed가 같으면 모든 기기에서 같은 날씨가 나온다. seed가 없으면 그 서킷의 평균값 (타임 트라이얼)
export function climate(id, cond, seed) {
  const [a, h, rho = 1] = CLIM[id] || [23, .55], [da, dh, sun] = COND[cond] || COND.day, r = (k) => (seed === undefined ? 0 : rnd(seed % 9973 + k) - .5);
  const air = a + da + r(1) * 9, hum = clamp(h + dh + r(2) * .24, .12, 1); return { air0: air, hum0: hum, sun: sun * (1 + r(3) * .5), alt: rho, drift: r(4) * 6, air, hum, tr: air + sun * (1 + r(3) * .5), rub: 0, dew: 0 };
}
// 경기 중 변화: 비가 오면 식고 젖으며 마르면 다시 데워진다. rub는 노면에 쌓인 타이어 고무(0~1)
export function tickClimate(K, u, wet, rain, dt) {
  K.air = K.air0 + K.drift * u * .35 - rain * 2.5; K.hum = clamp(K.hum0 + rain * .30 + wet * .10, 0, 1); const goal = K.air + K.sun * (1 - rain) * (1 - .6 * wet) + K.drift * u - wet * 2.5; if (dt) K.tr += (goal - K.tr) * Math.min(1, dt * .03); else K.tr = goal;
  K.rub = clamp(K.rub + (wet > .15 ? -.02 : .0035) * (dt || 0), 0, 1); K.dew = clamp((K.hum - .78) / .2, 0, 1) * clamp((27 - K.tr) / 14, 0, 1) * (1 - wet); return K;
}
// 마른 노면의 접지력: 38도 근처가 가장 좋고, 차갑거나 녹을 만큼 뜨거우면 떨어진다. 고무가 쌓이면 오르고 이슬이 앉으면 준다
export const roadGrip = (K) => (1 - .000055 * (K.tr - 38) ** 2 * (K.tr > 38 ? 1.25 : 1)) * (.992 + .012 * K.rub) * (1 - .035 * K.dew);
export const airK = (K) => (297 / (273 + K.air)) * K.alt * (1 - .010 * K.hum) / .9945;
