// 홈과 각 모드 화면. 게임 본체(main.js)와는 initUi로 받은 api로만 통한다
import { TRACKS, trackDef } from './tracks.js';
import { outline } from './track.js';
import { flag, named } from './flags.js';
import { TEAMS } from './teams.js'; import { SPECS, SPEC_ROWS, specOf } from './specs.js';
import { fmt } from './hud.js';
import { TYRES } from './tyres.js';
import { isGP } from './race.js';
import { profile, saveProfile, recKey, level, daily, feats, claim, claimable, LIVERIES, liveryState, buyLivery, addXp, acct } from './profile.js';
import { STORY, lines } from './story.js';
import { CAST, portrait } from './cast.js';
import { Net, quickMatch, FIELDS } from './net.js';
import { syncSchool } from './school.js';
import * as AC from './account.js';
const $ = (q) => document.querySelector(q), S = () => $('#scr'), set = profile.set;
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const COND = { day: '맑음', sunset: '노을', night: '밤', rain: '비', mixed: '변덕' }, LV = { easy: '입문', normal: '보통', pro: '프로' };
const TY = [['auto', '자동'], ...TYRES.map((t, i) => [i, `<i class="ty" style="--t:${t.col}">${t.id}</i>${t.ko}`])];
export const NAME = '퍼플 섹터';
let api, cur = 'home', gtab = 'spec', chap = null, net = null, tab = 'daily', fit = null; // fit: 차고에서 사기 전에 입혀 보는 리버리
const trust = () => Object.values(profile.story.picks || {}).reduce((a, b) => a + b, 0);
const map = (id, cls = '') => { const s = outline(trackDef(id)); return `<svg class="map ${cls}" viewBox="${s.box}" aria-hidden="true"><path d="${s.d}"/></svg>`; };
const best = (id) => { const b = Object.entries(profile.rec.best || {}).filter(([k, v]) => k.startsWith(id + ':') && v).map(([, v]) => v); return b.length ? Math.min(...b) : 0; };
const seg = (k, label, opts, val, note = '') => `<div class="opt" data-k="${k}"><span>${label}</span><div>${opts.map(([a, b]) => `<button data-v="${a}" aria-pressed="${String(val) === String(a)}">${b}</button>`).join('')}</div>${note ? `<small>${note}</small>` : ''}</div>`;
// 미니 섹터 막대: n칸 중 f만큼 켠다
const bars = (f, n, c = '') => `<i class="ms ${c}" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<u${i < Math.round(f * n) || (f > 0 && !i) ? ' class="on"' : ''}></u>`).join('')}</i>`;
// 사양표: 열두 팀 가운데 최고는 보라, 평균 이상은 초록, 그 아래는 노랑
const spec = (t) => { const s = specOf(t.id), all = Object.values(SPECS); return `<div class="spec"><dl><dt>섀시</dt><dd class="n">${s.ch}</dd><dt>엔진</dt><dd>${s.pu}</dd></dl><ol>${SPEC_ROWS.map(([k, n, lo, hi]) => { const f = (v) => (v - lo) / (hi - lo), q = all.map((x) => f(x[k])), v = f(s[k]), top = v >= Math.max(...q) - 1e-6, mid = q.reduce((a, b) => a + b) / q.length; return `<li${top ? ' class="p"' : ''}><span>${n}</span>${bars(Math.min(1, Math.max(.1, v)), 10, top ? 'p' : v >= mid - .06 ? 'g' : 'y')}</li>`; }).join('')}</ol><p>보라는 전체 1위, 초록은 평균 이상, 노랑은 평균 아래예요. 섀시와 엔진은 실제 2026년 정보이고, 막대는 공개된 값이 없어서 게임에 맞게 정했어요.</p></div>`; };
const head = (t, sub = '') => `<header class="sh"><button class="back" data-go="home">홈</button><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</header>`;
const qrow = (q) => { const ok = q.s.n >= q.n, n = Math.floor(Math.min(q.s.n, q.n)); return `<li class="q${ok && !q.s.got ? ' ok' : ''}${q.s.got ? ' got' : ''}"><div><b>${q.t}</b><span>${n}/${q.n}${q.unit}</span></div>${bars(Math.min(1, q.s.n / q.n), Math.min(12, Math.max(3, q.n)), ok ? 'g' : '')}${q.s.got ? '<small>받았어요</small>' : ok ? `<button data-claim="${q.id}">보상 받기</button>` : `<small>${q.xp} XP, ${q.cr} 크레딧</small>`}</li>`; };

const PAGES = {
  home() {
    const n = claimable(), d = profile.story.done, next = STORY[d], b = best(set.track);
    const nav = [['story', '스토리', next ? `${d + 1}장, ${next.t}` : '완결. 다시 볼 수 있어요'], ['race', '레이스', `${named(trackDef(set.track))}, ${LV[set.level]}`], ['online', '온라인 매치', '방 코드로 최대 8명'], ['tt', '타임 트라이얼', b ? `최고 기록 ${fmt(b)}` : '고스트와 달리는 기록 도전'], ['quest', '퀘스트', n ? `받을 보상 ${n}개` : '오늘의 퀘스트 3개'], ['garage', '차고', `${TEAMS[set.team].ko}`]];
    return `<div class="home"><h1 class="logo">${NAME}</h1></div>
<aside class="today"><h3>오늘의 퀘스트</h3><ul>${daily().map(qrow).join('')}</ul></aside>
<nav class="modes" aria-label="메인 메뉴">${nav.map(([k, t, s], i) => `<button data-go="${k}"${i ? '' : ' data-first'}${k === 'quest' && n ? ' class="hot"' : ''}><b>${t}</b><span>${s}</span></button>`).join('')}</nav>`;
  },
  race: () => setup(false), tt: () => setup(true),
  story() {
    const d = profile.story.done; if (chap === null || chap > d) chap = Math.min(d, STORY.length - 1); const c = STORY[chap], r = c.race, who = [...new Set([...lines(c.pre, trust())].map((l) => l[0]).filter((x) => x && x !== 'me'))].slice(0, 3);
    return `${head('스토리', '세 번째로 전화를 받은 대타 드라이버의 이야기')}<section class="chaps"><ol>${STORY.map((s, i) => `<li><button data-chap="${i}" aria-pressed="${i === chap}" ${i > d ? 'disabled' : ''}><i>${i + 1}</i><span><b>${i > d ? '잠겨 있어요' : s.t}</b><small>${i < d ? '완료' : i === d ? named(trackDef(s.race.track)) : `${i}장을 마치면 열려요`}</small></span></button></li>`).join('')}</ol></section>
<section class="chap"><div class="cast">${who.map((w) => portrait(w)).join('')}</div><p class="sub">${flag(trackDef(r.track).cc)}${c.sub}</p><h3>${chap + 1}장. ${c.t}</h3><p>${c.sum}</p><dl><dt>목표</dt><dd>${c.goal.t}</dd><dt>경기</dt><dd>${named(trackDef(r.track))}, ${COND[r.cond]}, ${r.laps}랩</dd><dt>출발</dt><dd>${r.start}번 그리드</dd></dl><div class="act"><button class="cta" data-act="chapter" data-first>${chap < d ? '다시 하기' : '이야기 시작'}</button>${seg('level', '난이도', Object.entries(LV), set.level)}</div></section>`;
  },
  quest() { const L = tab === 'daily' ? daily() : feats().sort((a, b) => (a.s.got - b.s.got) || (b.s.n / b.n - a.s.n / a.n)); return `${head('퀘스트', '달성하면 경험치와 크레딧을 받아요. 크레딧은 차고에서 써요')}<div class="tabs" role="group"><button data-tab="daily" aria-pressed="${tab === 'daily'}">오늘의 퀘스트</button><button data-tab="feat" aria-pressed="${tab === 'feat'}">도전 과제</button></div><ul class="qs">${L.map(qrow).join('')}</ul>${tab === 'daily' ? '<p class="note">오늘의 퀘스트는 자정에 바뀌어요.</p>' : ''}`; },
  garage() {
    const t = TEAMS[set.team], eq = profile.livery, f = fit && LIVERIES.find((l) => l.id === fit), fs = f && liveryState(f); return `${head('차고', matchMedia('(pointer:coarse)').matches ? '차를 밀어서 돌려 보고, 두 손가락으로 확대해요' : '차를 드래그해서 돌려 보고, 스크롤로 확대해요')}<div id="orbit"></div><section class="liv"><div class="tabs" role="group"><button data-gt="spec" aria-pressed="${gtab === 'spec'}">머신 사양</button><button data-gt="liv" aria-pressed="${gtab === 'liv'}">리버리</button></div>${gtab === 'spec' ? spec(t) : `<ul>${LIVERIES.map((l) => { const st = liveryState(l), a = l.id === 'team' ? t : l, on = eq === l.id; return `<li><button data-liv="${l.id}" aria-pressed="${(fit || eq) === l.id}"><i style="background:linear-gradient(105deg,${a.c1} 46%,${a.c2} 46% 78%,${a.c3} 78%)"></i><b>${l.name}</b><small>${on ? '사용 중' : fit === l.id ? '미리보기 중' : st === 'own' ? '적용하기' : l.level ? `레벨 ${l.level}에 열려요` : l.story ? '스토리를 완결하면 열려요' : `${l.cost} 크레딧`}</small></button></li>`; }).join('')}</ul>`}</section>
${f ? `<section id="teamsel" class="fit" aria-label="리버리 미리보기"><div><h2>${f.name}</h2><p role="status">${fs === 'buy' ? `미리보기예요. 지금 ${profile.credits.toLocaleString()} 크레딧이 있어요` : fs === 'poor' ? `미리보기예요. ${(f.cost - profile.credits).toLocaleString()} 크레딧을 더 모으면 살 수 있어요` : `미리보기예요. ${f.level ? `레벨 ${f.level}이 되면` : '스토리를 완결하면'} 쓸 수 있어요`}</p><div class="fb">${fs === 'buy' ? `<button class="cta" data-buy="${f.id}">${f.cost.toLocaleString()} 크레딧에 사기</button>` : ''}<button class="ghost" data-unfit="1">원래대로</button></div></div></section>` : `<section id="teamsel" aria-label="팀 선택"><button data-team="-1" aria-label="이전 팀">‹</button><div><h2>${t.name}</h2><p>${esc(profile.name || t.d[0][0])}, ${t.d[0][2]}번</p><div id="chips">${TEAMS.map((q, i) => `<button data-ti="${i}" aria-label="${q.ko}" aria-pressed="${i === set.team}" style="background:linear-gradient(90deg,${q.c1} 60%,${q.c3} 60%)"></button>`).join('')}</div></div><button data-team="1" aria-label="다음 팀">›</button></section>`}`;
  },
  settings: () => `${head('설정')}<section class="opts"><label class="opt"><span>닉네임</span><input id="nick" maxlength="12" placeholder="드라이버 이름" value="${esc(profile.name)}" autocomplete="off" spellcheck="false"><small>경기 순위표와 온라인 상대에게 보여요.</small></label>${seg('gfx', '그래픽', [['auto', '자동'], ['low', '낮음'], ['medium', '중간'], ['high', '높음']], set.gfx, '자동은 프레임을 보면서 해상도를 조절해요.')}${seg('vol', '소리', [[0, '끔'], [.35, '작게'], [.8, '보통'], [1.2, '크게']], set.vol)}${seg('school', '학교 모드', [['off', '끔'], ['class', '클래스룸으로 이동'], ['close', '탭 닫기']], set.school, '화면 오른쪽 가운데에 큰 버튼이 생겨요. 누르면 게임이 바로 사라져요. 브라우저가 탭 닫기를 막으면 구글 클래스룸으로 가요.')}<p class="credit">머신 원본 모델: Sketchfab의 Tyler_Dave, ktototam9, Abu Saif (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). 모양과 도색을 고쳐서 썼어요. 모델마다의 이름과 주소는 <a href="./THIRD_PARTY.txt" target="_blank" rel="noopener">출처 목록</a>에 있어요. 실제 서킷 모양: <a href="https://github.com/bacinger/f1-circuits" target="_blank" rel="noopener">f1-circuits</a>, Tomislav Bacinger (<a href="./THIRD_PARTY.txt" target="_blank" rel="noopener">MIT</a>). 팀, 스폰서, 피렐리 로고 윤곽선: Simple Icons, Wikimedia Commons, 위키백과. 로고와 이름의 상표권은 각 팀과 회사에 있어요. Formula 1과 각 팀, 서킷과는 관계없는 팬 작품이에요.</p></section>`,
  account: () => (acct.cur && AC.status.s !== 'auth' ? mine() : gate()),
  online: () => `${head('온라인 매치', '친구나 다른 드라이버와 함께 달려요. 남는 자리는 AI가 채워요')}<section class="opts net"><label class="opt"><span>닉네임</span><input id="nick" maxlength="12" placeholder="드라이버 이름" value="${esc(profile.name)}" autocomplete="off" spellcheck="false"></label><div class="ways"><div><h3>빠른 매치</h3><p>열려 있는 공개 방에 들어가요. 없으면 새로 열어요.</p><button class="cta" data-act="quick" data-first>빠른 매치</button></div><div><h3>친구와 하기</h3><p>방을 만들고 코드를 알려 주거나, 받은 코드를 넣어요.</p><div class="codein"><button class="ghost" data-act="host">방 만들기</button><form data-form="join"><input id="code" maxlength="5" placeholder="코드 5자리" aria-label="방 코드" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="ghost">참가</button></form></div></div></div><p id="nmsg" role="status"></p><small class="note">닉네임과 경기 상태는 게임 서버를 거쳐 같은 방 사람에게 전달되고, 서버에 저장되지 않아요.</small></section>`,
  lobby() {
    if (!net) return PAGES.online(); const r = net.rules, h = net.host, ro = (k, label, o, v) => (h ? seg(k, label, o, v) : `<div class="opt"><span>${label}</span><div><b>${o.find(([a]) => a === v)?.[1] ?? ''}</b></div></div>`);
    return `<header class="sh"><button class="back" data-act="leave">나가기</button><h2>${net.pub ? '공개 방' : '비공개 방'}</h2>${net.pub ? '<p>다른 플레이어가 들어오면 함께 달려요</p>' : `<p>친구에게 이 코드를 알려 주세요</p>`}</header><section class="room">${net.pub ? '' : `<div class="code"><b>${esc(net.code)}</b><button class="ghost" data-act="copy">초대 링크 복사</button></div>`}<ul class="players">${net.players.map((p) => `<li class="${p.pid === net.pid ? 'me' : ''}"><i style="background:${TEAMS[p.team].ui}"></i><b>${esc(p.name)}</b><span>${TEAMS[p.team].ko}</span><small>${p.host ? '방장' : p.ping ? p.ping + 'ms' : ''}</small></li>`).join('')}</ul><div class="opt teams"><span>내 팀</span><div>${TEAMS.map((q, i) => `<button data-nt="${i}" aria-label="${q.ko}" aria-pressed="${i === set.team}" style="background:linear-gradient(90deg,${q.c1} 60%,${q.c3} 60%)"></button>`).join('')}</div></div></section>
<section class="opts rules">${map(r.track, 'big')}${ro('n-track', '서킷', TRACKS.map((t) => [t.id, named(t)]), r.track)}${ro('n-cond', '날씨', Object.entries(COND), r.cond)}${ro('n-laps', '랩 수', [2, 3, 5, 10, 15].map((x) => [x, x + '']), r.laps)}${ro('n-field', '출전 대수', FIELDS.map((x) => [x, x ? x + '대' : '사람만']), r.field)}${ro('n-ai', 'AI 실력', Object.entries(LV), r.ai)}${seg('tyre', '내 출발 타이어', TY, set.tyre)}${seg('level', '내 주행 보조', [['easy', '많이'], ['normal', '보통'], ['pro', '적게']], set.level)}<div class="act">${h ? `<button class="cta" data-act="nstart">경기 시작</button>${net.auto ? `<p class="wait">${net.auto}초 뒤 자동으로 출발해요</p>` : ''}` : `<p class="wait">${net.auto ? `${net.auto}초 뒤 자동으로 출발해요` : net.far === 'lobby' ? '방장이 시작하면 바로 출발해요' : '경기가 끝나기를 기다리고 있어요'}</p>`}</div></section>`;
  },
};
function setup(tt) {
  if (tt && set.cond === 'mixed') { set.cond = 'day'; api.setCond('day'); } const t = trackDef(set.track), s = outline(t), b = profile.rec.best?.[recKey(t.id, set.cond)];
  return `${head(tt ? '타임 트라이얼' : '레이스', tt ? '혼자 달리며 최고 기록의 고스트를 쫓아요' : '열한 개 팀, 스물한 대의 AI와 순위를 겨뤄요')}<section class="tracks"><ul>${TRACKS.map((x) => { const q = outline(x), r = best(x.id); return `<li><button data-track="${x.id}" aria-pressed="${x.id === t.id}">${map(x.id)}<span><b>${named(x)}</b><small>${(q.len / 1000).toFixed(2)} km, 코너 ${q.turns}개${r ? `, 최고 ${fmt(r)}` : ''}</small></span></button></li>`; }).join('')}</ul></section>
<section class="opts">${map(t.id, 'big')}<p class="blurb"><b>${flag(t.cc)}${t.place}</b> ${t.blurb}</p>${tt ? '' : seg('laps', '랩 수', [[3, '3'], [5, '5'], [10, '10'], [15, '15'], [20, '20']], set.laps, isGP(set.laps) ? '그랑프리: 마른 노면에서는 타이어 두 종류를 꼭 써야 해요. 우승 25점.' : '스프린트: 피트스톱 없이도 완주할 수 있어요. 우승 8점.') + seg('quali', '예선', [[0, '건너뛰기'], [1, '한 랩']], set.quali)}${seg('cond', '날씨', Object.entries(COND).filter(([k]) => !tt || k !== 'mixed'), set.cond, set.cond === 'mixed' ? '경기 중에 비가 오거나 그쳐요. 인터와 웨트로 갈아탈 때를 골라야 해요.' : '')}${seg('tyre', tt ? '타이어' : '출발 타이어', TY, set.tyre)}${seg('level', '난이도', Object.entries(LV), set.level, api.LEVEL_TEXT[set.level])}${tt ? `<p class="blurb">${COND[set.cond]} 최고 기록 <b class="num">${b ? fmt(b) : '아직 없어요'}</b></p>` : ''}<div class="act"><button class="cta" data-act="${tt ? 'gott' : 'gorace'}" data-first>${tt ? '기록 도전' : '그리드로 이동'}</button></div></section>`; void s;
}
function top() { const l = level(); $('#top').innerHTML = `${acct.cur && AC.status.s !== 'auth' ? '' : `<button data-go="account">${acct.cur ? '다시 로그인' : '로그인'}</button>`}${cur === 'home' ? `<button class="lk" data-go="settings">설정</button><button class="lk" data-act="help">조작법</button>${acct.cur && AC.status.s !== 'auth' ? '<button class="lk" data-go="account">계정</button>' : ''}` : ''}<b>${esc(profile.name || '드라이버')}</b><span>레벨 ${l.n}</span>${bars(l.xp / l.need, 10, 'p')}<span class="cr">${profile.credits.toLocaleString()} 크레딧</span>`; }
// ---------- 계정 ----------
const F = { mode: 'in', id: '', keep: true, busy: false, sub: '' }, SYNC = { none: '', wait: '저장하고 있어요', ok: '계정에 저장했어요', off: '연결을 기다리고 있어요. 이 기기에는 저장했어요', auth: '' };
const fld = (n, label, type, auto, note = '', more = '') => `<label class="opt"><span>${label}</span><input name="${n}" type="${type}" autocomplete="${auto}" autocapitalize="none" spellcheck="false" required ${more}>${note ? `<small>${note}</small>` : ''}</label>`;
const idf = (note) => fld('id', '아이디', 'text', 'username', note, `maxlength="16" value="${esc(acct.cur?.id || F.id)}"${acct.cur ? ' readonly' : ''}`), PW = 'maxlength="64"', keepf = () => `<label class="chk"><input name="keep" type="checkbox"${F.keep ? ' checked' : ''}><span>이 기기에서 로그인 유지<small>같이 쓰는 기기라면 꺼 주세요. 창을 닫으면 로그아웃돼요.</small></span></label>`;
const send = (t, c = '') => `<p id="amsg" role="alert"></p><button class="cta ${c}">${t}</button>`;
function gate() { // 로그인, 회원가입, 비밀번호 찾기
  if (acct.cur && F.mode === 'up') F.mode = 'in'; const m = F.mode, T = { in: '로그인', up: '회원가입', reset: '비밀번호 찾기' };
  const body = { in: () => `${idf()}${fld('pw', '비밀번호', 'password', 'current-password', '', PW)}${keepf()}${send('로그인')}`,
    up: () => `${idf('영어 소문자, 숫자, _로 4~16자. 실명이나 학교 이름은 넣지 마세요.')}${fld('pw', '비밀번호', 'password', 'new-password', '8자 이상. 다른 곳에서 쓰는 비밀번호는 쓰지 마세요.', PW)}${fld('pw2', '한 번 더', 'password', 'new-password', '', PW)}${keepf()}${send('계정 만들기')}`,
    reset: () => `${idf()}${fld('code', '복구 코드', 'text', 'off', '가입할 때 받은 16자리 코드예요.', 'maxlength="24"')}${fld('pw', '새 비밀번호', 'password', 'new-password', '8자 이상', PW)}${fld('pw2', '한 번 더', 'password', 'new-password', '', PW)}${keepf()}${send('비밀번호 바꾸기')}` }[m]();
  const why = acct.cur ? `${esc(acct.cur.id)} 계정에서 로그아웃됐어요. 다시 로그인하면 이 기기의 기록도 이어서 저장돼요` : '어느 기기에서든 레벨, 크레딧, 기록을 이어서 할 수 있어요';
  return `${head(T[m], why)}<section class="opts acc"><div class="tabs" role="group">${[['in', '로그인'], ...(acct.cur ? [] : [['up', '회원가입']])].map(([k, t]) => `<button type="button" data-am="${k}" aria-pressed="${m === k}">${t}</button>`).join('')}</div><form data-form="acc" novalidate>${body}</form><div class="foot">${m === 'in' ? '<button data-am="reset">비밀번호를 잊었어요</button>' : ''}${acct.cur ? '<button data-act="aout">이 기기에서 로그아웃</button>' : ''}</div>${m === 'up' ? `<p class="note">${AC.hasGuest() ? '지금까지 이 기기에서 쌓은 레벨과 기록이 새 계정으로 옮겨져요. ' : ''}서버에는 아이디, 되돌릴 수 없게 바꾼 비밀번호, 게임 기록만 저장돼요. 계정은 언제든 지울 수 있어요.</p>` : ''}</section>`;
}
function mine() {
  const sub = { pw: ['비밀번호 바꾸기', () => fld('pw', '지금 비밀번호', 'password', 'current-password', '', PW) + fld('next', '새 비밀번호', 'password', 'new-password', '8자 이상. 다른 기기에서는 로그아웃돼요.', PW) + fld('pw2', '한 번 더', 'password', 'new-password', '', PW)], code: ['복구 코드 새로 받기', () => fld('pw', '비밀번호', 'password', 'current-password', '새 코드를 받으면 예전 코드는 쓸 수 없어요.', PW)], del: ['계정 지우기', () => fld('pw', '비밀번호', 'password', 'current-password', '레벨, 크레딧, 기록이 서버에서 모두 지워지고 되돌릴 수 없어요.', PW)] }, S0 = sub[F.sub];
  return `${head('계정', '다른 기기에서 같은 아이디로 로그인하면 이어서 할 수 있어요')}<section class="opts acc"><div class="opt"><span>아이디</span><div><b>${esc(acct.cur.id)}</b></div></div><div class="opt"><span>기록</span><div><b role="status">${SYNC[AC.status.s]}</b></div></div><div class="tabs">${Object.entries(sub).map(([k, [t]]) => `<button data-as="${k}" aria-pressed="${F.sub === k}">${t}</button>`).join('')}</div>${S0 ? `<form data-form="acc" novalidate><input type="text" name="user" autocomplete="username" value="${esc(acct.cur.id)}" hidden>${S0[1]()}${send(S0[0], F.sub)}</form>` : ''}<div class="act"><button class="ghost" data-act="aout">로그아웃</button></div></section>`;
}
const EW = { wrong: () => (acct.cur && AC.status.s !== 'auth' ? '비밀번호가 맞지 않아요.' : '아이디나 비밀번호가 맞지 않아요.'), taken: () => '이미 있는 아이디예요. 다른 아이디를 골라 주세요.', code: () => '아이디나 복구 코드가 맞지 않아요.', slow: (w) => `너무 여러 번 시도했어요. ${w > 90 ? Math.ceil(w / 60) + '분' : (w || 30) + '초'} 뒤에 다시 해 주세요.`, off: () => '계정 서버를 준비하고 있어요.', server: () => '서버에 닿지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.', auth: () => '로그인이 풀렸어요. 다시 로그인해 주세요.', big: () => '기록이 너무 커서 저장하지 못했어요.' };
const showCode = (code, next) => { const t = code.match(/.{4}/g).join('-'); api.sheet(`<h2>복구 코드를 적어 두세요</h2><p>비밀번호를 잊으면 이 코드로만 되찾을 수 있어요. 지금 한 번만 보여 드려요.</p><p class="rcode">${t}</p>`, [['적어 뒀어요', next], ['복사하기', async () => { try { await navigator.clipboard.writeText(t); ui.toast('복구 코드를 복사했어요'); } catch { ui.toast('복사하지 못했어요. 직접 적어 주세요'); } showCode(code, next); }]]); };
const join = () => new Promise((r) => api.sheet('<h2>이 기기의 기록도 합칠까요?</h2><p>로그인하기 전에 이 기기에서 쌓은 레벨, 크레딧, 기록이 있어요. 합치면 이 계정에 더해져요. 다른 사람이 하던 기록이라면 합치지 마세요.</p>', [['합치기', () => r(true)], ['계정 기록만 쓰기', () => r(false)]]));
async function accSubmit(f) {
  if (F.busy) return; const v = (n) => f.elements[n]?.value || '', msg = (t, n) => { const m = $('#amsg'); if (m) m.textContent = t; if (n) f.elements[n]?.focus(); }, on = acct.cur && AC.status.s !== 'auth', id = v('id').trim().toLowerCase(), pw = v('pw'), nw = on ? v('next') : pw, fresh = on ? F.sub === 'pw' : F.mode !== 'in';
  if (!on) { F.id = id; F.keep = f.elements.keep.checked; if (!AC.ID.test(id)) return msg('아이디는 영어 소문자, 숫자, _로 4~16자예요.', 'id'); } if (!pw) return msg('비밀번호를 넣어 주세요.', 'pw'); if (F.mode === 'reset' && !on && v('code').replace(/[^a-z0-9]/gi, '').length !== 16) return msg('복구 코드 16자리를 넣어 주세요.', 'code');
  if (fresh) { const n = on ? 'next' : 'pw', who = on ? acct.cur.id : id; if (nw.length < 8) return msg('비밀번호는 8자 이상이어야 해요.', n); if (/^(.)\1+$/.test(nw) || nw.toLowerCase().includes(who) || /^(0?1234567|password|qwerty|asdf|11112222)/i.test(nw)) return msg('너무 쉬운 비밀번호예요. 다른 것으로 정해 주세요.', n); if (nw !== v('pw2')) return msg('두 비밀번호가 서로 달라요.', 'pw2'); }
  const b = f.querySelector('.cta'), t = b.textContent; F.busy = true; b.disabled = true; b.textContent = '잠시만요'; msg(''); const home = () => { F.mode = 'in'; F.sub = ''; F.id = ''; ui.show('home'); };
  try {
    if (!on) { if (F.mode === 'up') { const c = await AC.signup(id, pw, F.keep); showCode(c, home); } else if (F.mode === 'in') { await AC.login(id, pw, F.keep, join); home(); ui.toast(`${id} 계정으로 로그인했어요`); } else { const c = await AC.reset(id, v('code'), pw, F.keep, join); showCode(c, home); } }
    else if (F.sub === 'pw') { await AC.password(pw, nw); F.sub = ''; ui.show('account'); ui.toast('비밀번호를 바꿨어요'); } else if (F.sub === 'code') { const c = await AC.newCode(pw); F.sub = ''; ui.show('account'); showCode(c, () => { }); } else if (F.sub === 'del') { await AC.remove(pw); home(); ui.toast('계정을 지웠어요'); }
  } catch (e) { if (!EW[e.message]) console.error(e); msg((EW[e.message] || (() => '문제가 생겼어요. 다시 시도해 주세요.'))(e.wait)); b.disabled = false; b.textContent = t; }
  F.busy = false;
}
async function accOut() { if (await AC.logout()) { F.sub = ''; ui.show('home'); ui.toast('로그아웃했어요'); return; } api.sheet('<h2>아직 저장하지 못한 기록이 있어요</h2><p>지금 로그아웃하면 마지막으로 저장한 뒤의 기록이 사라져요.</p>', [['로그아웃 안 하기', () => { }], ['그래도 로그아웃', async () => { await AC.logout(true); ui.show('home'); }]]); }
function draw() { const f = document.activeElement, key = f?.dataset && Object.entries(f.dataset)[0], par = f?.parentNode?.parentNode?.dataset?.k, ul = [...S().querySelectorAll('section,ul')].map((x) => x.scrollTop); S().className = 's-' + cur; S().innerHTML = PAGES[cur](); top(); [...S().querySelectorAll('section,ul')].forEach((x, i) => { x.scrollTop = ul[i] || 0; }); if (key) { const n = [...S().querySelectorAll(`[data-${key[0]}]`)].find((x) => x.dataset[key[0]] === key[1] && (!par || x.parentNode?.parentNode?.dataset?.k === par)); n?.focus({ preventScroll: true }); } }

const unfit = () => { fit = null; api.pick(set.team); };
export const ui = {
  esc, at: () => cur,
  refresh(all) { if ($('#menu').hidden) return; if (fit && all) { if (liveryState(LIVERIES.find((l) => l.id === fit)) === 'own') fit = null; else api.pick(set.team, fit, 'try'); } if (F.busy || document.activeElement?.tagName === 'INPUT') top(); else draw(); },
  show(p) { const was = cur; if (p === 'lobby' && !net) p = 'online'; if (p === 'lobby') net.back(); if (fit) unfit(); cur = p; $('#menu').hidden = false; $('#scr').innerHTML = ''; $('#menu').scrollTop = 0; draw(); if (p !== was) S().querySelector('.tracks [aria-pressed=true]')?.scrollIntoView({ block: 'center' }); S().querySelector('[data-first]')?.focus({ preventScroll: true }); },
  toast(t) { const d = document.createElement('div'); d.textContent = t; $('#toast').append(d); while ($('#toast').childElementCount > 3) $('#toast').firstChild.remove(); setTimeout(() => d.remove(), 4200); },
  radioLine(s, k) { if (k === 'trust' && trust() < 3) return null; const m = s.radio?.[k]; return m && { name: CAST[m[0]].name, text: m[2], art: portrait(m[0], m[1]).replace('viewBox="0 0 400 520"', 'viewBox="72 62 256 262"') }; },
  storyWin(c, pos) { const i = STORY.indexOf(c); scene(c, 'win', () => { const first = i === profile.story.done; if (first) { profile.story.done++; const xp = 300 + i * 80, lv = addXp(xp, xp); ui.toast(`${i + 1}장 완료. +${xp} XP, +${xp} 크레딧`); if (lv) ui.toast(`레벨 ${lv} 달성`); chap = Math.min(i + 1, STORY.length - 1); } saveProfile(); ui.show('story'); if (first && i === STORY.length - 1) api.sheet('<h2>시즌을 완주했어요</h2><p>전화 한 통으로 시작한 이야기가 여기서 끝나요. 완결 기념 리버리 \'챔피언 화이트\'가 차고에 도착했어요.</p>', [['차고로', () => ui.show('garage')], ['홈으로', () => ui.show('home')]]); }); void pos; },
  // 실패할 때마다 상대를 1.2%씩 늦춘다 (최대 다섯 번)
  storyRetry: (c) => c.race.aiK * (1 - .012 * Math.min(5, profile.story.tries?.[STORY.indexOf(c)] || 0)),
  storyFail(c) { const t = (profile.story.tries ||= {}), i = STORY.indexOf(c); t[i] = (t[i] || 0) + 1; saveProfile(); },
  storyLose(c) { scene(c, 'lose', () => ui.show('story')); },
};
// ---------- 대화 장면 ----------
function scene(c, part, done) {
  const el = $('#scene'), idx = STORY.indexOf(c); let Q = lines(c[part], trust()), i = -1, typing = 0, full = '', gone = false; $('#menu').hidden = true; api.pick(0, undefined, true); el.hidden = false; el.innerHTML = `<div class="stage"></div><div class="talk" aria-live="polite"><h3></h3><p></p><div class="pick"></div></div><button class="skip">건너뛰기</button><span class="where">${flag(trackDef(c.race.track).cc)}${c.sub}</span>`;
  const stage = el.querySelector('.stage'), nm = el.querySelector('h3'), tx = el.querySelector('.talk p'), pk = el.querySelector('.pick');
  const end = () => { if (gone) return; gone = true; clearInterval(typing); removeEventListener('keydown', key, true); el.hidden = true; el.innerHTML = ''; api.pick(set.team); done(); };
  const type = (t) => { full = t; let n = 0; clearInterval(typing); tx.textContent = ''; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { tx.textContent = t; typing = 0; return; } typing = setInterval(() => { n += 1; tx.textContent = t.slice(0, n); if (n >= t.length) { clearInterval(typing); typing = 0; } }, 24); };
  const next = () => {
    if (typing) { clearInterval(typing); typing = 0; tx.textContent = full; return; } if (pk.childElementCount) return; if (++i >= Q.length) { end(); return; } const L = Q[i];
    if (L.pick) { nm.innerHTML = '선택'; tx.textContent = ''; pk.innerHTML = L.pick.map((o, n) => `<button data-n="${n}">${o[0]}</button>`).join(''); pk.firstChild.focus(); return; }
    const [w, ex, t] = L, me = w === 'me'; nm.innerHTML = me ? esc(profile.name || '나') : `${CAST[w].name}<small>${CAST[w].role}</small>`; el.classList.toggle('mine', me); if (stage.dataset.w !== w + ex) { stage.innerHTML = portrait(w, ex, stage.dataset.p === w ? '' : 'enter'); stage.dataset.w = w + ex; stage.dataset.p = w; } type(t);
  };
  const key = (e) => { if (e.target.closest?.('.pick,.skip') && ['Enter', 'Space'].includes(e.code)) return; if (['Enter', 'Space', 'ArrowRight'].includes(e.code)) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) next(); } else if (e.code === 'Escape') { e.preventDefault(); e.stopPropagation(); skip(); } };
  const choose = (n) => { const o = Q[i].pick[n]; (profile.story.picks ||= {})[idx + part] = o[1]; saveProfile(); pk.innerHTML = ''; Q = [...Q.slice(0, i + 1), ['me', 'n', o[0]], ...o[2], ...Q.slice(i + 1)]; next(); };
  const skip = () => { const p = Q.findIndex((x, k) => k > i && x.pick); clearInterval(typing); typing = 0; if (pk.childElementCount) return; if (p < 0) end(); else { i = p - 1; next(); } };
  el.onclick = (e) => { const b = e.target.closest('button'); if (b?.classList.contains('skip')) skip(); else if (b?.dataset.n) choose(+b.dataset.n); else next(); }; addEventListener('keydown', key, true); next();
}
// ---------- 온라인 ----------
const WHY = { none: '그 코드의 방을 찾지 못했어요. 코드가 맞는지, 방장이 게임 화면을 켜 두었는지 확인해 주세요.', full: '방이 가득 찼어요.', busy: '이미 경기 중인 방이에요. 잠시 뒤에 다시 시도해 주세요.', ver: '방장과 게임 버전이 달라요. 둘 다 새로고침해 주세요.', away: '방장이 자리를 비웠어요. 방장에게 게임 화면을 다시 열어 달라고 해 주세요.', off: '온라인 서버를 준비하고 있어요. 곧 열려요.', server: '게임 서버에 닿지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.' };
let busy = false;
const step = (s) => { if (s === 'away') say('방장이 잠깐 자리를 비웠어요. 돌아오기를 기다리고 있어요.'); };
async function connect(how, code) {
  if (busy) return; if (!profile.name) { say('닉네임을 먼저 정해 주세요.'); $('#nick')?.focus(); return; } busy = true; const me = { name: profile.name, team: set.team }; say(how === 'quick' ? '열려 있는 방을 찾고 있어요.' : '연결하고 있어요.');
  try { const n = how === 'quick' ? await quickMatch(me) : how === 'host' ? await new Net(me).create() : await new Net(me).join(code, step); net = n; n.level = set.level; n.onRoom = () => { if (cur === 'lobby' && !$('#menu').hidden) draw(); }; n.onLoad = (c) => { closeAll(); api.startOnline(n, c); }; n.onLost = () => { net = null; ui.show('online'); say(n.host ? '게임 서버와 연결이 끊겼어요.' : '방장이 나가서 방이 닫혔어요.'); }; n.onLeft = (id, name) => ui.toast(`${name} 님이 나갔어요`); if (n.host) n.setRules({ track: set.track, cond: set.cond, laps: [2, 3, 5, 10, 15].includes(set.laps) ? set.laps : 3 }); ui.show('lobby'); } catch (e) { say(WHY[e.message] || WHY.server); }
  busy = false;
}
const say = (t) => { const m = $('#nmsg'); if (m) m.textContent = t; };
const closeAll = () => { $('#scene').hidden = true; $('#panel').hidden = true; };
export const dropNet = () => { net = null; };

export function initUi(a) {
  api = a; const m = $('#menu');
  m.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, k = b.parentNode?.parentNode?.dataset?.k;
    if (d.go) { if (d.go === 'account') { F.sub = ''; F.mode = 'in'; } ui.show(d.go); return; } if (d.am) { F.id = $('.acc input[name=id]')?.value || ''; F.mode = d.am; draw(); return; } if (d.as) { F.sub = F.sub === d.as ? '' : d.as; draw(); $('.acc form input:not([hidden])')?.focus(); return; } if (d.tab) { tab = d.tab; draw(); return; } if (d.gt) { if (d.gt === 'spec' && fit) unfit(); gtab = d.gt; draw(); return; } if (d.chap) { chap = +d.chap; draw(); return; }
    if (d.claim) { const r = claim(d.claim); if (r) { ui.toast(`+${r.q.xp} XP, +${r.q.cr} 크레딧`); if (r.lv) ui.toast(`레벨 ${r.lv} 달성`); } draw(); return; }
    if (d.track) { set.track = d.track; saveProfile(); draw(); return; }
    if (d.team || d.ti) { api.pick(d.ti ? +d.ti : (set.team + +d.team + TEAMS.length) % TEAMS.length); draw(); return; }
    if (d.nt) { api.pick(+d.nt); net.setTeam(+d.nt); draw(); return; }
    if (d.liv) { const l = LIVERIES.find((x) => x.id === d.liv); if (fit === l.id) return; if (liveryState(l) !== 'own') { fit = l.id; api.pick(set.team, fit, 'try'); draw(); return; } fit = null; profile.livery = l.id; saveProfile(); api.pick(set.team); draw(); return; }
    if (d.unfit) { unfit(); draw(); return; }
    if (d.buy) { const l = LIVERIES.find((x) => x.id === d.buy); api.sheet(`<h2>${l.name} 리버리를 살까요?</h2><p>${l.cost} 크레딧을 써요. 사고 나면 ${(profile.credits - l.cost).toLocaleString()} 크레딧이 남아요.</p>`, [['사기', () => { if (buyLivery(l.id)) { fit = null; profile.livery = l.id; saveProfile(); api.pick(set.team); draw(); } }], ['취소', () => { }]]); return; }
    if (k && d.v !== undefined) { if (k.startsWith('n-')) { const q = k.slice(2); net.setRules({ [q]: ['laps', 'field'].includes(q) ? +d.v : d.v }); draw(); return; } set[k] = ['laps', 'vol', 'quali'].includes(k) || (k === 'tyre' && d.v !== 'auto') ? +d.v : d.v; saveProfile(); if (k === 'cond') api.setCond(set.cond); if (k === 'gfx') api.gfx(); if (k === 'school') syncSchool(); if (k === 'vol') { api.snd.vol = set.vol; if (api.snd.master) api.snd.master.gain.value = set.vol; } if (k === 'level' && net) net.level = set.level; draw(); return; }
    const A = { help: () => api.sheet(`<h2>조작법</h2>${api.KEYS}`, [['닫기', () => { }]]), gorace: () => { const c = { mode: 'race', track: set.track, laps: set.laps, level: set.level, cond: set.cond, team: set.team }; api.begin(set.quali ? { ...c, mode: 'tt', laps: 999, quali: c } : c); }, gott: () => api.begin({ mode: 'tt', track: set.track, laps: 999, level: set.level, cond: set.cond, team: set.team }),
      chapter: () => { const c = STORY[chap], r = { ...c.race }; if (c.race.boost?.BEL && trust() >= 3) r.boost = { BEL: .986 }; api.loadTrack(c.race.track, c.race.cond).then(() => scene(c, 'pre', () => api.begin({ mode: 'race', level: set.level, team: 0, ...r, start: r.start - 1, aiK: ui.storyRetry(c), story: c, goal: c.goal }))); },
      aout: accOut, quick: () => connect('quick'), host: () => connect('host'), leave: () => { api.leaveNet(); net?.close(); net = null; ui.show('online'); }, nstart: () => { net.level = set.level; net.start(); },
      copy: async () => { const u = location.origin + location.pathname + '#room=' + net.code; try { await navigator.clipboard.writeText(u); ui.toast('초대 링크를 복사했어요'); } catch { api.sheet(`<h2>초대 링크</h2><p style="user-select:text">${esc(u)}</p>`, [['닫기', () => { }]]); } } };
    A[d.act]?.();
  });
  m.addEventListener('input', (e) => { if (e.target.id === 'nick') { profile.name = e.target.value.replace(/[<>&"'`]/g, '').trim().slice(0, 12); saveProfile(); top(); } if (e.target.id === 'code') e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
  m.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.dataset.form === 'acc') { accSubmit(e.target); return; } const c = $('#code').value; if (c.length !== 5) say('코드 5자리를 넣어 주세요.'); else connect('join', c); });
  addEventListener('keydown', (e) => { if (e.code === 'Escape' && !m.hidden && $('#panel').hidden && $('#scene').hidden && cur !== 'home' && cur !== 'lobby') ui.show('home'); });
  addEventListener('beforeunload', () => net?.close());
  const inv = location.hash.match(/^#room=([A-Z0-9]{5})$/); if (inv) { history.replaceState(null, '', location.pathname); setTimeout(() => { ui.show('online'); $('#code').value = inv[1]; if (profile.name) connect('join', inv[1]); else say('닉네임을 정하고 참가를 눌러 주세요.'); }, 0); }
}
