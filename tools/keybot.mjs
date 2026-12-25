import {trackDef} from '../src/tracks.js';
// 키보드 조작감 검증: 100ms 반응, 좌/우/가속/브레이크 on-off 만 사용
import {buildTrack,HW,clamp} from '../src/track.js';import {Car,speedProfile,P} from '../src/physics.js';
const T=buildTrack(trackDef(process.env.TRACK));
function run(name,as,pace,wet=0,brakeAid=false){const c=new Car(T,as);c.wet=wet;c.fit(wet?4:1);c.temp=95;c.place(T.len-300,T.line.dAt(T.len-300));c.vx=60;c.gear=5;const pr=speedProfile(T,wet,pace),dt=1/240,o={};let k={l:0,r:0,t:0,b:0},s=0,th=0,br=0,t=0,nx=0,laps=[],ls=0,last=c.p.s,off=0,spins=0,sp=0,wall=0,maxB=0;const where={};
while(t<290&&laps.length<4){if(t>=nx){nx=t+.1;const v=Math.max(c.vx,5),L=8+v*.42,q=T.pos(c.p.s+L,T.line.dAt(c.p.s+L),o),dx=q.x-c.x,dz=q.z-c.z,S=Math.sin(c.psi),C=Math.cos(c.psi),fx=-S*dx-C*dz,ly=-C*dx+S*dz,need=2*ly/(fx*fx+ly*ly)*v*v/c.aymax(v)+(2*ly/(fx*fx+ly*ly)*v-c.r)*.35;k.l=need>s+.10||need>.85;k.r=need<s-.10||need<-.85;if(Math.abs(need)<.07)k.l=k.r=0;const e=pr.at(c.p.s+v*.15)-v;k.t=e>-.5;k.b=e<-1.5}
const to=(k.l?1:0)-(k.r?1:0),rate=to===0?6.5:Math.sign(to)!==Math.sign(s)&&s?8:3.6-clamp(c.v/90,0,1)*1.9;s+=clamp(to-s,-rate*dt,rate*dt);th+=clamp((k.t?1:0)-th,-9*dt,6*dt);br+=clamp((k.b?1:0)-br,-10*dt,7*dt);c.step(dt,{thr:th,brk:br,steer:s});t+=dt;
const b=Math.abs(Math.atan2(c.vy,Math.max(c.vx,1)));maxB=Math.max(maxB,c.v>10?b:0);if(b>.6&&c.v>8){if(!sp){spins++;where['spin@'+(c.p.s/50|0)*50]=1}sp=1}else if(b<.2)sp=0;if(Math.abs(c.p.d)>HW+.95)off+=dt;if(c.hit>3){wall++;where['wall@'+(c.p.s/50|0)*50]=1;c.hit=0}if(c.v<2&&t>5){c.place(c.p.s,0);c.vx=15}
if(last>T.len*.9&&c.p.s<T.len*.1){if(ls)laps.push((t-ls).toFixed(1));ls=t}last=c.p.s}
console.log(name.padEnd(14),'laps',laps.join(' '),'| spins',spins,'wall',wall,'off',off.toFixed(1)+'s','maxSlip',(maxB*57.3).toFixed(0)+'°',Object.keys(where).join(' '))}
const A={tc:1,abs:1,stab:1},N={tc:.72,abs:.55,stab:.6};
run('normal .85',A,.85);run('normal .92',A,.92);run('normal .97',A,.97);run('rain .88',A,.88,1);run('pro .85',N,.85);run('pro .92',N,.92);
