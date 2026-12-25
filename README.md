# 한빛 GP

브라우저에서 바로 달리는 3D 포뮬러 레이싱 게임입니다. three.js + Vite로 만들었고 정적 파일만으로 동작합니다.

- **스토리**: 대타 드라이버로 시작하는 8장. 선택에 따라 일부 장면이 달라집니다.
- **레이스 / 타임 트라이얼**: 서킷 4곳(한빛 인터내셔널, 해무만 시가지, 청운령, 알누르 듄), 날씨 4가지.
- **온라인 매치**: 방 코드나 빠른 매치로 최대 8명. 남는 자리는 AI가 채웁니다.
- **퀘스트와 차고**: 매일 바뀌는 퀘스트, 도전 과제, 크레딧으로 여는 리버리.

기록과 진행 상황은 브라우저(localStorage)에 저장됩니다.

## 온라인 연결 방식

모두가 게임 서버(`server/`, Cloudflare Workers + Durable Objects)에 웹소켓으로 접속합니다. 서버는 방장과 참가자 사이의 메시지를 전달만 하고 경기 내용은 저장하지 않습니다. 방장의 연결이 잠깐 끊기면 방을 45초 동안 유지합니다.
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
| `src/tracks.js` | 서킷 4곳의 모양과 테마 |
| `src/track.js` | 서킷 중심선, 고저차, 런오프, 레이싱 라인 계산 |
| `src/physics.js` | 차량 동역학, 충돌, 속도 프로파일 |
| `src/ai.js` | AI 드라이버 |
| `src/world.js` | 하늘, 노면, 지형, 관중석, 피트, 나무 |
| `src/carview.js`, `src/teams.js` | 머신 렌더링, 팀 리버리 |
| `src/fx.js`, `src/audio.js` | 연기·물보라·불꽃·비, 엔진음 합성 |
| `src/ui.js` | 홈과 각 모드 화면, 대화 장면 |
| `src/story.js`, `src/cast.js` | 스토리 대본, 등장인물 그림 |
| `src/quests.js`, `src/profile.js` | 퀘스트, 레벨, 저장 |
| `src/net.js`, `src/link.js` | 온라인 매치와 서버 통로 |
| `server/` | 온라인 게임 서버 |
| `src/main.js`, `src/hud.js`, `src/input.js` | 게임 진행, 화면 표시, 입력 |
| `public/models/*.glb` | sculta로 만든 머신과 바퀴 모델 |
| `tools/*.mjs` | 화면 없이 물리와 AI를 검증하는 스크립트 (`npm run sim`) |

`TRACK=haemu npm run sim`처럼 서킷을 고를 수 있고, `node tools/story.mjs`는 스토리 목표의 난이도를 점검합니다.

팀, 드라이버, 스폰서, 서킷, 등장인물은 모두 가상입니다.
