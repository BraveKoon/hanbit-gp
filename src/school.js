// 학교 모드: 화면 가장자리의 큰 버튼 하나로 게임을 바로 치운다
import { profile } from './profile.js';
const CLASS = 'https://classroom.google.com/', b = document.querySelector('#school'), kind = () => profile.set.school;
let gone = false;
export function syncSchool() { const on = kind() === 'class' || kind() === 'close'; b.hidden = !on; b.textContent = kind() === 'close' ? '탭 닫기' : '클래스룸'; document.body.classList.toggle('school', on); }
function leave() {
  if (gone) return; gone = true; dispatchEvent(new Event('school')); document.title = '클래스룸';
  const w = document.createElement('div'); w.style.cssText = 'position:fixed;inset:0;z-index:99;background:#fff'; document.body.append(w); // 다음 페이지가 뜰 때까지 게임을 가린다
  const go = () => location.replace(CLASS); // 뒤로 가기를 눌러도 게임이 나오지 않는다
  if (kind() === 'close') { window.close(); setTimeout(go, 200); } else go(); // 직접 연 탭은 브라우저가 닫기를 막으므로 클래스룸으로 보낸다
}
b.addEventListener('pointerdown', leave); b.addEventListener('click', leave); // 다른 손가락이 가속을 누르고 있으면 click이 오지 않는다
syncSchool();
