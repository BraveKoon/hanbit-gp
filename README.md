# 폴 포지션

브라우저에서 바로 달리는 3D 포뮬러 레이싱 게임입니다. three.js + Vite로 만들었고 정적 파일만으로 동작합니다.

- **스토리**: 대타 드라이버로 시작하는 8장. 선택에 따라 일부 장면이 달라집니다.
- **레이스 / 타임 트라이얼**: 실제 서킷 25곳과 스토리에 나오는 가상 서킷 4곳(에이펙스 파크, 해무만 시가지, 청운령, 알누르 듄), 날씨 5가지(경기 중에 비가 오거나 그치는 '변덕' 포함), 한 랩 예선.
- **온라인 매치**: 방 코드나 빠른 매치로 최대 8명. 남는 자리는 AI가 채웁니다.
- **타이어와 피트**: 소프트, 미디엄, 하드, 인터, 웨트. 바퀴마다 닳고 식으며 펑크가 납니다. 피트에서 타이어와 앞날개를 바꿉니다. 타임 트라이얼과 예선에서도 됩니다.
- **파손과 리타이어**: 충돌하면 날개와 바퀴가 떨어지고, 주행 불능이 되면 리타이어합니다.
- **퀘스트와 차고**: 매일 바뀌는 퀘스트, 도전 과제, 크레딧으로 여는 리버리. 사기 전에 차에 입혀 볼 수 있어요. 차고에서는 차를 드래그로 돌려 보고 스크롤이나 두 손가락으로 확대해요.

기록과 진행 상황은 브라우저(localStorage)에 저장됩니다.

## 적용한 규칙

| 규칙 | 내용 |
| --- | --- |
| 의무 교체 | 5랩 이상 마른 경기에서는 마른 타이어 두 종류를 써야 하고, 어기면 실격 |
| DRS | 한 랩 뒤부터, 앞차와 1초 안일 때 구간에서만. 젖은 노면과 가상 세이프티카 중에는 금지 |
| 트랙 이탈 | 경고 3번(세 번째는 흑백기), 그다음 5초, 이후 10초 |
| 페널티 | 충돌 유발 5초나 10초, 피트 과속 5초, 부정 출발 5초(프로). 피트에서 먼저 채우거나 기록에 더함 |
| 깃발 | 황색기, 청색기, 가상 세이프티카 |
| 점수 | 5랩 이상 25-18-15-12-10-8-6-4-2-1, 4랩 이하 8-7-6-5-4-3-2-1 |

실제 세이프티카와 적색기 중단은 없습니다.

## 온라인 연결 방식

모두가 게임 서버(`server/`, Cloudflare Workers + Durable Objects)에 웹소켓으로 접속합니다. 서버는 방장과 참가자 사이의 메시지를 전달만 하고 경기 내용은 저장하지 않습니다. 방장의 연결이 잠깐 끊기면 방을 45초 동안 유지합니다.

**계정**은 선택이에요. 로그인하면 레벨, 크레딧, 퀘스트, 스토리, 랩 기록과 고스트가 서버에 저장되고 다른 기기에서 이어집니다. 두 기기에서 따로 달린 기록은 합쳐집니다. 그래픽, 소리, 학교 모드 설정은 기기마다 따로 둡니다. 이메일은 받지 않고, 비밀번호를 잊으면 가입할 때 받은 복구 코드로 되찾습니다. 비밀번호는 브라우저에서 PBKDF2로 바꾼 값만 서버로 가고, 서버는 그 값을 한 번 더 바꿔 저장합니다. 서버를 켠 뒤 `node tools/account.mjs`로 점검합니다. 고스트를 줄여 담는 부분은 `node tools/ghost.mjs`로 점검합니다.

로컬 서버는 `npm --prefix server run dev`, 배포는 `npm --prefix server run deploy`로 하고, 서버 주소는 `.env.production`의 `VITE_SERVER`에 적습니다.
방장의 브라우저가 AI와 출발을 맡으므로 방장이 나가면 경기가 끝납니다.

## 실행

    npm install
    npm run dev       # http://localhost:5178
    npm run build     # dist/ 생성

`dist/` 폴더 안의 파일을 정적 호스팅(Netlify, Vercel, Cloudflare Pages, GitHub Pages 등)에 그대로 올리면 됩니다.
상대 경로로 빌드하므로 하위 경로에서도 동작합니다.

## 구조

| 파일 | 역할 |
| --- | --- |
| `src/tracks.js` | 서킷 목록, 테마, 고저차 |
| `src/circuits.js` | 실제 서킷의 중심선. `node tools/tracks.mjs <f1-circuits.geojson>`으로 만들어요 |
| `src/track.js` | 서킷 중심선, 고저차, 런오프, 레이싱 라인 계산 |
| `src/physics.js` | 차량 동역학, 충돌, 속도 프로파일 |
| `src/ai.js` | AI 드라이버 |
| `src/tyres.js`, `src/race.js` | 타이어 종류와 마모, 피트스톱, 날씨, 깃발, 페널티, 점수 |
| `src/pitlane.js`, `src/debris.js` | 피트레인과 크루, 떨어져 나간 부품 |
| `src/world.js` | 하늘, 노면, 지형, 관중석, 피트, 나무 |
| `src/carview.js`, `src/teams.js` | 머신 렌더링, 팀 리버리 |
| `src/orbit.js` | 메뉴와 차고의 카메라(드래그 회전, 확대) |
| `src/gpu.js` | 3D를 못 열거나 끊겼을 때의 안내 |
| `src/fx.js`, `src/audio.js` | 연기·물보라·불꽃·비, 엔진음 합성 |
| `src/ui.js` | 홈과 각 모드 화면, 대화 장면 |
| `src/story.js`, `src/cast.js` | 스토리 대본, 등장인물 그림 |
| `src/quests.js`, `src/profile.js` | 퀘스트, 레벨, 저장 |
| `src/net.js`, `src/link.js` | 온라인 매치와 서버 통로 |
| `src/account.js`, `src/merge.js` | 계정 로그인, 기록을 서버와 맞추고 합치기 |
| `server/` | 온라인 게임 서버와 계정 저장소 |
| `src/main.js`, `src/hud.js`, `src/input.js` | 게임 진행, 화면 표시, 입력 |
| `public/models/*.glb` | 머신과 바퀴 모델. `node tools/car.mjs <원본 glb>`로 만들어요 |
| `tools/car.mjs`, `tools/car-ao.mjs` | 원본 모델을 게임용으로 바꾸는 변환기 |
| `public/models/steering.png` | 핸들 앞면 그림(변환기가 함께 만들어요) |
| `tools/car-base.glb` | 변환기가 드라이버를 가져오는 sculta 모델 |
| `tools/*.mjs` | 화면 없이 물리와 AI를 검증하는 스크립트 (`npm run sim`) |

`TRACK=haemu npm run sim`처럼 서킷을 고를 수 있고, `node tools/story.mjs`는 스토리 목표의 난이도를, `node tools/gp.mjs haemu 5 mixed`는 피트와 규칙을 넣은 전체 레이스를 점검합니다.

레이스에는 2026 시즌의 실제 팀 11곳과 드라이버 이름이 나오고, 주인공 팀 ApexGP는 가상이에요. 머신에는 각 팀과 2026 시즌 파트너의 로고가 들어가고, 도색과 로고 자리는 비슷하게 새로 그렸어요. 주류, 도박, 암호화폐 파트너는 뺐어요. 타이어 옆면은 피렐리의 2026년 디자인을 본떠 그렸어요. 로고와 이름의 상표권은 각 팀과 회사에 있어요. 스토리의 상대 팀과 등장인물, 그 팀들의 스폰서는 모두 가상입니다. Formula 1과 각 팀, 서킷과는 관계없는 팬 작품이에요.

## 서킷 자료

실제 서킷의 모양은 [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits)(Tomislav Bacinger, MIT)의 중심선을 공식 길이에 맞춰 다듬은 거예요. 라이선스 전문은 `public/THIRD_PARTY.txt`에 있어요. 고저차는 근삿값이고, 도로 폭은 모두 같고, 피트는 모두 진행 방향의 오른쪽에 두었어요.

## 모델 출처

머신은 [2026 McLaren MCL40](https://sketchfab.com/3d-models/96214ad5624f42a0861f77008f8d29e7)(제작: [Tyler_Dave](https://sketchfab.com/Tyler_Dave), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))을 바탕으로 만들었어요. 상표 스티커와 팀 도색을 빼고, 비율을 조금 맞추고, 면을 줄이고, 부품을 나눴어요. 도색과 타이어 표시는 새로 만들었어요. 이 게임은 McLaren이나 Formula 1과 관계없는 팬 작품이에요.

팀 로고의 윤곽선은 [Simple Icons](https://simpleicons.org/)(페라리, 메르세데스, 맥라렌, 애스턴 마틴, 캐딜락, 아우디, 레드불), [Wikimedia Commons](https://commons.wikimedia.org/)(알핀, 하스, 윌리엄스), [영어 위키백과](https://en.wikipedia.org/wiki/File:VCARB_F1_logo.svg)(레이싱 불스)에서 가져왔어요. 스폰서와 피렐리 로고도 Simple Icons와 Wikimedia Commons에서, 바클리스와 아람코는 영어 위키백과에서 가져왔어요. 휠은 [피렐리의 F1 타이어 사진](https://www.pirelli.com/tires/en-us/motorsport/car/formula-1)을 보고 `tools/rim.mjs`로 새로 만들었어요.
