# 한빛 GP

브라우저에서 바로 달리는 3D 포뮬러 레이싱 게임입니다. three.js + Vite로 만들었고 서버 없이 정적 파일만으로 동작합니다.

## 실행

    npm install
    npm run dev       # http://localhost:5178
    npm run build     # dist/ 생성

`dist/` 폴더 안의 파일을 정적 호스팅(Netlify, Vercel, Cloudflare Pages, GitHub Pages 등)에 그대로 올리면 됩니다.
상대 경로로 빌드하므로 하위 경로에서도 동작합니다.

## 구조

| 파일 | 역할 |
| --- | --- |
| `src/track.js` | 서킷 중심선, 고저차, 런오프, 레이싱 라인 계산 |
| `src/physics.js` | 차량 동역학, 충돌, 속도 프로파일 |
| `src/ai.js` | AI 드라이버 |
| `src/world.js` | 하늘, 노면, 지형, 관중석, 피트, 나무 |
| `src/carview.js`, `src/teams.js` | 머신 렌더링, 팀 리버리 |
| `src/fx.js`, `src/audio.js` | 연기·물보라·불꽃·비, 엔진음 합성 |
| `src/main.js`, `src/hud.js`, `src/input.js` | 게임 진행, 화면 표시, 입력 |
| `public/models/*.glb` | sculta로 만든 머신과 바퀴 모델 |
| `tools/*.mjs` | 화면 없이 물리와 AI를 검증하는 스크립트 (`npm run sim`) |

팀, 드라이버, 스폰서, 서킷은 모두 가상입니다.
