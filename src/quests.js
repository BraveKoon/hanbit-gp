import { TRACKS } from './tracks.js';
const REAL = TRACKS.filter((t) => t.km).map((t) => t.id);
// 퀘스트 정의. STEP은 한 경기의 통계(e)를 누적 지표로 바꾼다
export const STEP = {
  race: (e) => (e.done && e.mode !== 'tt' ? 1 : 0), win: (e) => (e.pos === 1 ? 1 : 0), podium: (e) => (e.pos <= 3 ? 1 : 0), pass: (e) => e.pass, up10: (e) => (e.up >= 10 ? 1 : 0),
  km: (e) => e.dist / 1000, top: (e) => e.top, clean: (e) => e.clean, safe: (e) => e.safe, fast: (e) => e.fastest, drs: (e) => e.drs, ers: (e) => e.ers, record: (e) => (e.record ? 1 : 0),
  pit: (e) => (e.pits ? 1 : 0), rain: (e) => (e.done && (e.cond === 'rain' || e.cond === 'mixed') ? 1 : 0), night: (e) => (e.done && e.cond === 'night' ? 1 : 0), pro: (e) => (e.pos <= 3 && e.level === 'pro' ? 1 : 0), online: (e) => (e.done && e.mode === 'online' ? 1 : 0), onwin: (e) => (e.pos === 1 && e.mode === 'online' ? 1 : 0),
  haemu: (e) => (e.done && e.track === 'haemu' ? 1 : 0), cheongun: (e) => (e.done && e.track === 'cheongun' ? 1 : 0), alnur: (e) => (e.done && e.track === 'alnur' ? 1 : 0),
  ...Object.fromEntries(REAL.map((k) => ['at_' + k, (e) => (e.done && e.track === k ? 1 : 0)])),
};
const real = (p) => REAL.filter((k) => p.stats['at_' + k]).length;
const Q = (id, t, stat, n, xp, cr, unit = '번') => ({ id, t, stat, n, xp, cr, unit });
export const DAILY = [
  Q('d-race', '레이스 2번 완주하기', 'race', 2, 180, 120), Q('d-pass', '10대 추월하기', 'pass', 10, 200, 140, '대'), Q('d-clean', '트랙을 벗어나지 않고 4랩 달리기', 'clean', 4, 200, 140, '랩'),
  Q('d-km', '30km 달리기', 'km', 30, 180, 120, 'km'), Q('d-podium', '3위 안에 들기', 'podium', 1, 240, 170), Q('d-drs', 'DRS 8번 열기', 'drs', 8, 160, 110), Q('d-ers', 'ERS 60초 쓰기', 'ers', 60, 160, 110, '초'),
  Q('d-safe', '충돌과 경고 없이 완주하기', 'safe', 1, 260, 180), Q('d-rain', '비 오는 레이스 완주하기', 'rain', 1, 220, 150), Q('d-night', '야간 레이스 완주하기', 'night', 1, 200, 140), Q('d-record', '타임 트라이얼 기록 깨기', 'record', 1, 220, 150),
  Q('d-haemu', '해무만 시가지 완주하기', 'haemu', 1, 200, 140), Q('d-cheongun', '청운령 완주하기', 'cheongun', 1, 200, 140), Q('d-alnur', '알누르 듄 완주하기', 'alnur', 1, 200, 140),
];
export const FEATS = [
  Q('f-first', '첫 레이스 완주', 'race', 1, 150, 150), Q('f-win1', '첫 우승', 'win', 1, 400, 300), Q('f-win10', '10번 우승하기', 'win', 10, 1500, 1200), Q('f-fast', '레이스에서 패스티스트 랩 3번', 'fast', 3, 500, 350),
  Q('f-pass100', '100대 추월하기', 'pass', 100, 900, 700, '대'), Q('f-up10', '한 레이스에서 10계단 올라서기', 'up10', 1, 500, 400), Q('f-top', '시속 325km 넘기', 'top', 325, 300, 200, 'km/h'), Q('f-km', '500km 달리기', 'km', 500, 1200, 900, 'km'),
  Q('f-safe5', '충돌과 경고 없이 5번 완주', 'safe', 5, 800, 600), Q('f-pro', '프로 난이도에서 3위 안에 들기', 'pro', 1, 900, 700), Q('f-pit5', '피트스톱을 하고 5번 완주하기', 'pit', 5, 700, 500), Q('f-rain3', '비 오는 레이스 3번 완주', 'rain', 3, 500, 350),
  { id: 'f-tour', t: '서로 다른 서킷 4곳에서 완주하기', n: 4, xp: 600, cr: 450, unit: '곳', val: (p) => real(p) + ['hanbit', 'haemu', 'cheongun', 'alnur'].filter((k) => (k === 'hanbit' ? (p.stats.race || 0) > (p.stats.haemu || 0) + (p.stats.cheongun || 0) + (p.stats.alnur || 0) + REAL.reduce((n, q) => n + (p.stats['at_' + q] || 0), 0) : p.stats[k])).length },
  { id: 'f-world', t: '실제 서킷 10곳에서 완주하기', n: 10, xp: 1500, cr: 1200, unit: '곳', val: real }, { id: 'f-worldall', t: '실제 서킷을 모두 완주하기', n: REAL.length, xp: 4000, cr: 3000, unit: '곳', val: real },
  Q('f-online', '온라인 매치 완주하기', 'online', 1, 400, 300), Q('f-onwin', '온라인 매치 우승하기', 'onwin', 1, 800, 600),
  { id: 'f-story4', t: '스토리 4장까지 마치기', n: 4, xp: 600, cr: 500, unit: '장', val: (p) => p.story.done }, { id: 'f-story8', t: '스토리 완결하기', n: 8, xp: 1500, cr: 1500, unit: '장', val: (p) => p.story.done },
];
