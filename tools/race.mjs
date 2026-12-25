import {trackDef} from '../src/tracks.js';
// 20대 레이스 충돌 통계
import {buildTrack,HW} from '../src/track.js';import {Car,speedProfile,collide} from '../src/physics.js';import {Driver} from '../src/ai.js';
const T=buildTrack(trackDef(process.env.TRACK)),pr=speedProfile(T),all=[];for(let i=0;i<20;i++){const c=new Car(T);c.dmgK=.25;c.place(T.len-12-i*8,i%2?-2.8:2.8);all.push({car:c,dr:new Driver(c,pr,1-.004*((i*7)%20),(i*.37)%1),lap:0,last:c.p.s,id:i})}
let t=0;const dt=1/120,ev={},wall={};let off=0,last=0;while(t<+(process.argv[2]||160)){for(const e of all)e.dr.update(dt,e,all,t);for(const e of all){e.car.hit=0;e.car.step(dt/2,e.dr.inp);e.car.step(dt/2,e.dr.inp);if(e.car.hit>3){const k=Math.round(e.car.p.s/100)*100;wall[k]=(wall[k]||0)+1}if(e.last>T.len*.9&&e.car.p.s<T.len*.1)e.lap++;if(e.last<T.len*.1&&e.car.p.s>T.len*.9)e.lap--;e.last=e.car.p.s;if(Math.abs(e.car.p.d)>HW+1)off+=dt}
for(let i=0;i<20;i++)for(let j=0;j<i;j++){const q=collide(all[i].car,all[j].car);if(q>1.5){const k=Math.round(all[i].car.p.s/100)*100;(ev[k]??=[]).push(t.toFixed(0)+':'+q.toFixed(0))}}t+=dt}
console.log('car hits',Object.values(ev).flat().length);for(const k in ev)console.log(k,ev[k].join(' '));console.log('wall',wall,'off',off|0);console.log(all.sort((a,b)=>b.lap*T.len+b.car.p.s-a.lap*T.len-a.car.p.s).map(e=>e.id+':'+(e.lap*T.len+e.car.p.s|0)+(e.car.dmg>.02?'!'+e.car.dmg.toFixed(2):'')).join(' '));
