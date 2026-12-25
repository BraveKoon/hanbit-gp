// 온라인 서버 점검: 서버를 켠 뒤 node tools/online.mjs [주소] [Origin]
import { server, HostLink, joinLink } from '../src/link.js'; import { Net, quickMatch, HEAD, STRIDE } from '../src/net.js';
server.url = process.argv[2] || 'ws://localhost:8787'; const ORIGIN = process.argv[3] || 'http://localhost:5178', WS = WebSocket; globalThis.WebSocket = class extends WS { constructor(u) { super(u, { headers: { Origin: u.includes('/r/EVIL') ? 'https://example.com' : ORIGIN } }); } };
const nap = (t) => new Promise((r) => setTimeout(r, t)), code = () => Array.from({ length: 5 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random() * 31 | 0]).join(''), err = (p) => p.then(() => 'ok', (e) => e.message), until = async (f, t = 5000) => { const a = performance.now(); while (!f() && performance.now() - a < t) await nap(10); return Math.round(performance.now() - a); };
let bad = 0; const T = async (name, f) => { let r; try { r = await f(); } catch (e) { r = [false, e.message]; } if (!r[0]) bad++; console.log(r[0] ? '통과' : '실패', name, ...r.slice(1)); };
const net = (n) => { const x = new Net({ name: n, team: 1 }); x.onRoom = () => { }; return x; }, never = () => false;
await Promise.all([
  T('없는 방', async () => { const e = await err(net('A').join(code())); return [e === 'none', e]; }),
  T('다른 사이트에서 접속 거부', async () => { const e = await err(joinLink('EVIL2', null, never)); return [e === 'server', e]; }),
  T('입장, 경기 시작, 상태 전달, 퇴장', async () => {
    const c = code(), h = await net('방장').create(c), a = await net('<b>가').join(c), b = await net('나').join(c); await nap(1300); const names = h.players.map((p) => p.name).join(), pings = h.players.slice(1).map((p) => p.ping); let go = 0, left = 0, st = [], hs = []; for (const x of [h, a, b]) { x.onLoad = () => x.ready(); x.onGo = () => go++; } a.onState = (s) => st.push(s); h.onState = (s) => hs.push(s); h.setRules({ laps: 2 }); h.start(); await until(() => go === 3);
    const i = h.grid.findIndex((g) => g.pid === a.pid), S = new Float32Array(HEAD + STRIDE); S[0] = 1; S[1] = 3; S[HEAD] = i; a.state(S); const H = new Float32Array(2 + 14 * 16); H[0] = 1; H[1] = 4; h.state(H); await until(() => st.length && hs.length); let fin; b.onFin = (...z) => { fin = z; }; h.relayFin(2, 100, 50, 5, 2); await until(() => fin); h.onLeft = () => left++; a.close(); const tl = await until(() => left); let lost = 0; b.onLost = () => lost++; h.close(); const tb = await until(() => lost); const gone = await err(net('다').join(c));
    return [names === '방장,b가,나' && go === 3 && st[0]?.length === 226 && hs[0]?.[HEAD] === i && fin?.[3] === 5 && left === 1 && lost === 1 && gone === 'none', { names, pings, go, 퇴장감지: tl, 방장퇴장감지: tb, gone }];
  }),
  T('같은 코드로 방 두 개 거부', async () => { const c = code(), h = await net('H').create(c), e = await err(net('X').create(c)); h.close(); return [e === 'taken', e]; }),
  T('9번째 사람 거부', async () => { const c = code(), h = await net('H').create(c), L = await Promise.all(Array.from({ length: 7 }, (_, i) => net('P' + i).join(c))), e = await err(net('Z').join(c)); const n = h.players.length; L.forEach((x) => x.close()); h.close(); return [e === 'full' && n === 8, e, n]; }),
  T('방장이 잠깐 끊겼다 돌아옴', async () => {
    const c = code(), h = await net('H').create(c), a = await net('A').join(c); let lost = 0, away = 0; a.onLost = () => lost++; const w = h.link.ws, open = h.link.open.bind(h.link); h.link.open = async () => { if (away < 2) throw new Error('server'); return open(); }; w.close(3000); await nap(300);
    const p = net('B').join(c, (s) => { if (s === 'away') away++; }); await p; await nap(1500); const ok = !lost && h.players.length === 3 && a.players.length === 3 && away >= 1; const n = [lost, away, h.players.length, a.players.length]; h.close(); return [ok, n.join()];
  }),
  T('너무 큰 메시지 차단', async () => { const c = code(), h = new HostLink(c, (p) => p.on('data', () => { })); await h.open(); const j = await joinLink(c, null, never); let shut = 0; j.on('close', () => shut++); j.send('x'.repeat(5000)); await until(() => shut); h.close(); return [shut === 1]; }),
  T('빠른 매치: 끊긴 방은 건너뛰고, 열고 들어가기', async () => { const z = await quickMatch({ name: 'Z', team: 0 }); z.link.close = () => { }; z.link.open = async () => { throw new Error('server'); }; z.link.ws.close(3000); await nap(500); const a = await quickMatch({ name: 'A', team: 0 }), b = await quickMatch({ name: 'B', team: 0 }); await nap(1300); const r = [z.code !== a.code && a.host && !b.host && a.code === b.code && b.pub && b.auto > 0, a.code, b.auto]; b.close(); a.close(); z.link.dead = true; return r; }),
]);
console.log(bad ? `${bad}개 실패` : '모두 통과'); process.exit(bad ? 1 : 0);
