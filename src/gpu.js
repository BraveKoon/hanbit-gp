// 3D를 시작하지 못했거나 도중에 끊겼을 때, 멈춘 화면 대신 이유와 다시 시도 버튼을 보여 준다
const $ = (q) => document.querySelector(q);
const TEXT = {
  block: ['브라우저가 3D 화면을 잠시 막았어요', '1~2분 뒤에 다시 시도해 주세요. 계속 안 되면 브라우저를 완전히 닫았다가 열어 주세요.'],
  off: ['이 브라우저에서 3D 화면을 열 수 없어요', '브라우저 설정에서 그래픽 가속(하드웨어 가속)을 켜고 다시 시도해 주세요.'],
  net: ['게임 파일을 받지 못했어요', '인터넷 연결을 확인하고 다시 시도해 주세요.'],
  lost: ['3D 화면이 끊겼어요', '다시 시도를 누르면 처음 화면으로 돌아가요. 레벨과 기록은 저장되어 있어요.'],
  other: ['게임을 시작하지 못했어요', '다시 시도해 주세요. 계속 안 되면 다른 브라우저로 열어 주세요.'],
};
let why = '', shown = false;
export function fail(kind) {
  if (shown) return; shown = true; const L = $('#load'), [t, d] = TEXT[kind] || TEXT.other, h = document.createElement('strong'), p = document.createElement('p'), b = document.createElement('button'); h.textContent = t; p.textContent = d; b.textContent = '다시 시도'; b.className = 'cta'; b.onclick = () => { b.disabled = true; b.textContent = '다시 여는 중'; location.reload(); };
  L.replaceChildren(L.querySelector('b'), h, p, b); L.className = 'fail'; L.setAttribute('role', 'alert'); L.hidden = false; L.style.opacity = 1; b.focus({ preventScroll: true });
}
// 렌더러를 만든다. 실패하면 안내를 띄우고 멈춘다
export function open3d(canvas, make) {
  canvas.addEventListener('webglcontextcreationerror', (e) => { why = e.statusMessage || ''; });
  try { return make(); } catch (e) { fail(/context loss|blocked/i.test(why) ? 'block' : 'off'); throw e; }
}
export const bootFail = (e) => fail(navigator.onLine === false || /fetch|network|http|load/i.test(String(e?.message || e)) ? 'net' : 'other');
