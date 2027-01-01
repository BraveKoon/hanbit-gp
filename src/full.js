// 전체화면. 아이폰 사파리는 게임 화면을 전체화면으로 못 바꿔서, 홈 화면에 추가하는 방법을 안내한다
import { profile, saveProfile } from './profile.js';
const D = document, E = D.documentElement, set = profile.set, req = E.requestFullscreen || E.webkitRequestFullscreen, out = D.exitFullscreen || D.webkitExitFullscreen;
export const iPhone = /iPhone|iPod/.test(navigator.userAgent), app = navigator.standalone === true || matchMedia('(display-mode:standalone)').matches || matchMedia('(display-mode:fullscreen) and (pointer:coarse)').matches; // app: 홈 화면 아이콘으로 연 상태
export const canFull = !iPhone && !!req && !!(D.fullscreenEnabled ?? D.webkitFullscreenEnabled);
export const isFull = () => !!(D.fullscreenElement || D.webkitFullscreenElement);
let notify = () => {}, bye;
const keep = (v) => { clearTimeout(bye); if (set.full === v) return; set.full = v; saveProfile(); };
export async function setFull(on) {
  if (!canFull) return; clearTimeout(bye);
  try { if (on && !isFull()) await req.call(E, { navigationUI: 'hide' }); else if (!on && isFull()) await out.call(D); } catch { if (on) notify('전체화면으로 바꾸지 못했어요. 다시 눌러 주세요'); }
}
export function initFull(f) {
  notify = f; if (!canFull) return;
  for (const n of ['fullscreenchange', 'webkitfullscreenchange']) D.addEventListener(n, () => {
    if (isFull()) { keep('on'); navigator.keyboard?.lock?.(['Escape'])?.catch?.(() => {}); } // PC에서 Esc를 누르면 전체화면이 풀리지 않고 일시정지가 되게 한다. 길게 누르면 풀린다
    else { navigator.keyboard?.unlock?.(); clearTimeout(bye); bye = setTimeout(() => keep('off'), 400); } // 새로고침 때문에 풀린 것이면 저장하기 전에 페이지가 사라진다
    notify();
  });
  // 브라우저는 누르는 동작이 있어야 전체화면을 허락한다. 켜 둔 기기는 처음 누를 때 바꾼다
  if (set.full !== 'on') return; const go = (e) => { if (e.code === 'Escape' || e.target.closest?.('#school')) return; for (const n of ['click', 'keydown']) removeEventListener(n, go, true); if (!e.target.closest?.('[data-k=full]')) setFull(true); };
  for (const n of ['click', 'keydown']) addEventListener(n, go, true);
}
