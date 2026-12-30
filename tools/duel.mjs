// 봇과 사람의 거리 검사: node tools/duel.mjs [서킷] [시드] [초]
// 사람 역할의 차가 (가) 봇 꽁무니에 붙어 달리거나 (나) 봇들 앞에서 평소보다 일찍 제동한다. 추돌 횟수와 세기, 직선에서의 급제동을 센다
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const S = process.env.SRC ? pathToFileURL(path.resolve(process.env.SRC)).href : new URL('../src', import.meta.url).href, I = (f) => import(`${S}/${f}.js`);
const { trackDef } = await I('tracks'), { TEAMS } = await I('teams'), { buildTrack, clamp } = await I('track'), { Car, speedSet, collide } = await I('physics'), { Driver } = await I('ai'), G = await I('race');
const [tr = 'monza', seed = 1, sec = 150] = process.argv.slice(2), T = buildTrack(trackDef(tr)), set = speedSet(T), dt = 1 / 120;
function run(mode) {
  const R = G.makeRace(T, set, 5, 0, { seed: +seed, dur: 600 }), all = [], N = 14, hp = mode === 'lead' ? 3 : 8; TEAMS.flatMap((t, i) => t.d.map((d, j) => ({ ti: i, code: d[1], sk: .925 * t.pace * (1 - j * .003) }))).sort((a, b) => b.sk - a.sk).slice(0, N).forEach((e, i) => { const c = e.car = new Car(T); c.dmgK = .3; c.place(T.len - 14.2 - i * 8, i % 2 ? -2.8 : 2.8); Object.assign(e, { id: i, start: i, lap: -1, last: c.p.s, pen: 0, prog: 0, fin: 0, me: i === hp, dr: new Driver(c, set, i === hp ? .93 : e.sk, (i * .37 + .11 + seed * .173) % 1) }); G.initCar(e, R, 1); all.push(e); });
  if (G.setAir) { all.forEach((e) => G.fitSpec(e, TEAMS[e.ti].id)); G.setAir(R, tr, 'day', +seed); G.tickAir(R, all, 0); }
  const me = all[hp], hits = { byMe: [], onMe: [], bots: [] }; let t = 0, order = all, hard = 0, vs = false; const lag = [];
  while (t < +sec) {
    R.time = t; G.tickAir?.(R, all, dt); if (mode === 'vsc' && Math.abs(t - 50) < dt) R.vsc = 12; R.host = true; G.tickVsc(R, dt, 0); if (R.vsc > 0 !== vs) vs = R.vsc > 0;
    for (const e of all) { if (e.out) continue; const c = e.car; e.vcap = R.vsc ? G.vscCap(R, c.p.s, R) : 0; let I = e.dr.update(dt, e, all, t);
      if (e.me) { // 사람: 0.25초 늦게 반응하고, 앞차를 피하지 않고 꽁무니를 따라간다
        const v = c.vx, ah = all.filter((o) => o !== e && !o.out).map((o) => { let g = o.car.p.s - c.p.s; if (g < -T.len / 2) g += T.len; if (g > T.len / 2) g -= T.len; return [g, o.car]; }).filter(([g, o]) => g > 0 && g < 45 && Math.abs(o.p.d - c.p.d) < 3).sort((a, b) => a[0] - b[0])[0]; I = { ...I };
        if (mode === 'lead') { const vt = set.at(c.p.s + v * .28, c.pace()) * .88, x = v - vt; I.thr = x < 0 ? 1 : 0; I.brk = x > 1 ? 1 : 0; }
        else { const vt = set.at(c.p.s + v * .1, c.pace()) * .97, x = v - vt; I.thr = x < 0 ? 1 : 0; I.brk = clamp(x * .3, 0, 1); if (ah) { const [g, o] = ah, cl = v - o.vx; if (cl > 1.2 && g < 6.5 + cl * .9) { I.thr = 0; I.brk = clamp(cl * .14 + (o.brk > .3 ? .5 : 0), 0, 1); } else if (g < 9) I.thr = Math.min(I.thr, .7); } }
        lag.push(I); if (lag.length > 30) I = lag.shift(); I.raw = e.dr.inp.raw; }
      else if (I.brk > .5 && c.vx > 45 && c.vx < set.at(c.p.s + c.vx * .3, c.pace()) * e.dr.skill * .97 && !all.some((o) => { const g = o.car.p.s - c.p.s; return o !== e && g > 0 && g < 40; })) hard += dt;
      c.step(dt / 2, I); c.step(dt / 2, I); if (c.dead) e.out = t; const s = c.p.s; if (e.last - s > T.len / 2) e.lap++; else if (s - e.last > T.len / 2) e.lap--; e.last = s; e.prog = e.lap * T.len + s; }
    for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) { const A = all[i], B = all[j]; if (A.out || B.out) continue; const q = collide(A.car, B.car); if (q < 2) continue; if (process.env.D) { let g = A.car.p.s - B.car.p.s; if (g > T.len / 2) g -= T.len; if (g < -T.len / 2) g += T.len; const F = g > 0 ? A : B, K = F === A ? B : A, w = (e) => { const d = e.dr; return (e.me ? 'ME' : '') + (d.def ? 'D' : '') + (d.pass ? 'P' : '') + (d.slip > 0 ? 'S' : '') + (Math.abs(T.k[e.car.p.i]) > .003 ? 'c' : '-') + (e.car.brk > .3 ? 'b' : ''); }; console.error(mode, t < 28 ? 'start' : 'race', Math.abs(g) > 4.6 ? 'REAR' : Math.abs(g) > 2.5 ? 'quarter' : 'side', 'front:' + w(F), 'back:' + w(K), 'q' + (q | 0), 'g' + Math.abs(g).toFixed(1), 'lat' + (F.car.p.d - K.car.p.d).toFixed(1), 't' + (t | 0)); } if (A.me || B.me) { const o = A.me ? B : A; let g = o.car.p.s - me.car.p.s; if (Math.abs(g) > T.len / 2) g = -g; (g > 0 ? hits.byMe : hits.onMe).push(q); } else hits.bots.push(q); }
    order = [...all].sort((a, b) => b.prog - a.prog); t += dt;
  }
  const f = (L) => `${L.length}회(최대 ${Math.max(0, ...L).toFixed(0)})`; console.log(`${tr} #${seed} ${{ tail: '봇 뒤에 붙기', lead: '봇 앞에서 일찍 제동', vsc: '세이프티카 순간' }[mode]}: 내가 앞차를 ${f(hits.byMe)}, 뒤차가 나를 ${f(hits.onMe)}, 봇끼리 ${f(hits.bots)}, 까닭 없는 급제동 ${hard.toFixed(1)}초, 나 ${me.out ? '리타이어' : '무사'}, 봇 리타이어 ${all.filter((e) => e.out && !e.me).length}, 나 ${order.indexOf(me) + 1}위`);
}
if (process.env.Q) console.log = ((o) => (s) => { const n = s.match(/(\d+)회\(최대 (\d+)\)/g).map((q) => q.match(/\d+/g).map(Number)); o([s.match(/: /) && s.split(': ')[0].split(' ').slice(2).join(' '), ...n.flat(), s.match(/제동 ([\d.]+)초/)[1], /나 리타이어/.test(s) ? 1 : 0, s.match(/봇 리타이어 (\d+)/)[1]].join('|')); })(console.log);
for (const m of (process.env.M || 'tail,lead,vsc').split(',')) run(m);
