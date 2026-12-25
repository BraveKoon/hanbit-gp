(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ur=`attached`,ls=1e3,mu=1001,dp=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=2500,mt=3200,ht=`srgb`,I=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,L(...e))}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:z,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new V,_n=new hn,vn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new vn,bn=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=St(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new V,ar=class e extends tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=mu,i=mu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=sn(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x-=Math.floor(e.x);break;case mu:e.x=e.x<0?0:1;break;case dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y-=Math.floor(e.y);break;case mu:e.y=e.y<0?0:1;break;case dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=mu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=mu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new V,pr=new dr,mr=new V(0,0,0),hr=new V(1,1,1),gr=new V,_r=new V,vr=new V,yr=new dr,br=new hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new V,Tr=new hn,Er=new dr,ei=new V,ti=new V,ni=new V,ri=new hn,ii=new V(1,0,0),ai=new V(0,1,0),oi=new V(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new xr,r=new hn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new vn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new V(0,1,0);var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=cn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=_i[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Sn.workingToColorSpace(xi.copy(this),e),Math.round(z(xi.r*255,0,255))*65536+Math.round(z(xi.g*255,0,255))*256+Math.round(z(xi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=ht){Sn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi),vi.s===0&&(vi.h=yi.h),yi.s===0&&(yi.h=vi.h);let n=ln(vi.h,yi.h,t),r=ln(vi.s,yi.s,t),i=ln(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new H;H.NAMES=_i;var Si=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ci=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new V,oa=new V,sa=new or,ca=new or,la=new or,ua=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),!Ea(Ta,ha,ga,_a,Sa)))return!1;va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return Ea(t,ha,ga,_a,Sa)?(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ea(t,ha,ga,_a,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new V,new V,new V,new V,new V,new V,new V,new V],pa=new V,ma=new da,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=new V,Ta=[1,0,0,0,1,0,0,0,1];function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new V,to=new B,no=0,ro=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:no++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix4(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyNormalMatrix(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.transformDirection(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},io=class extends ro{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends ro{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oo=class extends ro{constructor(e,t,n){super(new Float32Array(e),t,n)}},so=new da,co=new V,lo=new V,uo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?so.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(lo)),this.expandByPoint(co.copy(e.center).sub(lo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fo=0,po=new dr,mo=new pi,ho=new V,go=new da,_o=new da,vo=new V,yo=new V,bo=new V,xo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ao:io)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return po.makeRotationFromQuaternion(e),this.applyMatrix4(po),this}rotateX(e){return po.makeRotationX(e),this.applyMatrix4(po),this}rotateY(e){return po.makeRotationY(e),this.applyMatrix4(po),this}rotateZ(e){return po.makeRotationZ(e),this.applyMatrix4(po),this}translate(e,t,n){return po.makeTranslation(e,t,n),this.applyMatrix4(po),this}scale(e,t,n){return po.makeScale(e,t,n),this.applyMatrix4(po),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,go.min),bo.addVectors(this.boundingBox.max,go.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(go.min),this.boundingBox.expandByPoint(go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(go.min,_o.min),bo.addVectors(go.max,_o.max),go.expandByPoint(yo),go.expandByPoint(bo)):(go.expandByPoint(_o.min),go.expandByPoint(_o.max))}go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vo.fromBufferAttribute(a,t),o&&(ho.fromBufferAttribute(e,t),vo.add(ho)),r=Math.max(r,n.distanceToSquared(vo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ro(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ro(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vo.fromBufferAttribute(e,t),vo.normalize(),e.setXYZ(t,vo.x,vo.y,vo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ro(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Co(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Co(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Co(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var wo=new V,To=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix4(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyNormalMatrix(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.transformDirection(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ro(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},Eo=new V,es=new V,ts=new vn,ns=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Eo.subVectors(n,t).cross(es.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Eo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ts.getNormalMatrix(e),r=this.coplanarPoint(Eo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rs=0,is=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ns().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},as=new V,os=new V,ss=new V,cs=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){os.copy(e).add(t).multiplyScalar(.5),ss.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(os);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ss),o=cs.dot(this.direction),s=-cs.dot(ss),c=cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(os).addScaledVector(ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),r=as.dot(as)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ds=new dr,fs=new t,ps=new uo,ms=new V,hs=new V,gs=new V,_s=new V,vs=new V,ys=new V,bs=new V,xs=new B,Ss=new B,Cs=new B,ws=new or,Ts=new or,Es=new V,ec=new V,U=class extends pi{constructor(e=new xo,t=new us){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ts.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ws.fromBufferAttribute(a[e],t),o?Ts.addScaledVector(ws,r):Ts.addScaledVector(ws.sub(n),r))}n.add(Ts)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere),ps.applyMatrix4(i),fs.copy(e.ray).recast(e.near),ps.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ps,ms)===null||fs.origin.distanceToSquared(ms)>(e.far-e.near)**2)||(ds.copy(i).invert(),fs.copy(e.ray).applyMatrix4(ds),(n.boundingBox===null||fs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=tc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=tc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=tc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=tc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function tc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,hs),e.getVertexAttribute(`position`,c,gs),e.getVertexAttribute(`position`,l,_s);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ec.copy(s),ec.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ec);return c<n.near||c>n.far?null:{distance:c,point:ec.clone(),object:e}}(e,t,n,r,hs,gs,_s,Es);if(u){let t=new V;ua.getBarycoord(Es,hs,gs,_s,t),i&&(e.getVertexAttribute(`uv`,s,xs),e.getVertexAttribute(`uv`,c,Ss),e.getVertexAttribute(`uv`,l,Cs),u.uv=new B().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,xs),e.getVertexAttribute(`uv1`,c,Ss),e.getVertexAttribute(`uv1`,l,Cs),u.uv1=new B().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z)),o&&(e.getVertexAttribute(`normal`,s,vs),e.getVertexAttribute(`normal`,c,ys),e.getVertexAttribute(`normal`,l,bs),u.normal=new V().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ua.getNormal(hs,gs,_s,n.normal),u.face=n,u.barycoord=t}return u}var nc=new or,rc=new or,ic=new or,ac=new or,oc=new or,sc=new V,cc=new uo,lc=new dr,uc=new t,dc=class extends U{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ur,this.bindMatrix=new dr,this.bindMatrixInverse=new dr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new da),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new uo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(r),e.ray.intersectsSphere(cc)!==!1&&(lc.copy(r).invert(),uc.copy(e.ray).applyMatrix4(lc),this.boundingBox===null||uc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,uc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(oc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oc),n.x=oc.x,n.y=oc.y,n.z=oc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new or,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;rc.fromBufferAttribute(r.attributes.skinIndex,e),ic.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(nc.copy(t),t.set(0,0,0,0)):(nc.set(t.x,t.y,t.z,1),t.set(0,0,0)),nc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ic.getComponent(e);if(r!==0){let i=rc.getComponent(e);ac.copy(nc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ac,r)}}return t.isVector4&&(t.w=nc.w),t.applyMatrix4(this.bindMatrixInverse)}},fc=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},pc=class extends ar{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=new dr,hc=new dr,gc=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new dr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new dr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:hc;mc.multiplyMatrices(i,t[r]),mc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new fc),this.bones.push(i),this.boneInverses.push(new dr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},_c=class extends ro{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vc=new dr,yc=new dr,bc=[],xc=new da,Sc=new dr,Cc=new U,wc=new uo,Tc=class extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Sc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vc),xc.copy(e.boundingBox).applyMatrix4(vc),this.boundingBox.union(xc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vc),wc.copy(e.boundingSphere).applyMatrix4(vc),this.boundingSphere.union(wc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cc.geometry=this.geometry,Cc.material=this.material,Cc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(n),e.ray.intersectsSphere(wc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vc),yc.multiplyMatrices(n,vc),Cc.matrixWorld=yc,Cc.raycast(e,bc);for(let e=0,n=bc.length;e<n;e++){let n=bc[e];n.instanceId=i,n.object=this,t.push(n)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ec=new uo,el=new B(.5,.5),tl=new V,nl=class{constructor(e=new ns,t=new ns,n=new ns,r=new ns,i=new ns,a=new ns){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ec.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ec.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ec)}intersectsSprite(e){return Ec.center.set(0,0,0),Ec.radius=.7071067811865476+el.distanceTo(e.center),Ec.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ec)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rl=new dr,il=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nl),n[e].setFromProjectionMatrix(rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},al=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new V,sl=new V,cl=new dr,ll=new t,ul=new uo,dl=new V,fl=new V,pl=class extends pi{constructor(e=new xo,t=new al){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ol.fromBufferAttribute(t,e-1),sl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ol.distanceTo(sl);e.setAttribute(`lineDistance`,new oo(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),ul.radius+=i,e.ray.intersectsSphere(ul)===!1)return;cl.copy(r).invert(),ll.copy(e.ray).applyMatrix4(cl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ml(this,e,ll,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ml(this,e,ll,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ml(this,e,ll,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ml(this,e,ll,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ml(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ol.fromBufferAttribute(s,i),sl.fromBufferAttribute(s,a),n.distanceSqToSegment(ol,sl,dl,fl)>r)return;dl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dl);if(!(c<t.near||c>t.far))return{distance:c,point:fl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hl=new V,gl=new V,_l=class extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hl.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hl.distanceTo(gl);e.setAttribute(`lineDistance`,new oo(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vl=class extends pl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},yl=class extends is{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bl=new dr,xl=new t,Sl=new uo,Cl=new V,wl=class extends pi{constructor(e=new xo,t=new yl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=i,e.ray.intersectsSphere(Sl)===!1)return;bl.copy(r).invert(),xl.copy(e.ray).applyMatrix4(bl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cl.fromBufferAttribute(l,n),Tl(Cl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cl.fromBufferAttribute(l,a),Tl(Cl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tl(e,t,n,r,i,a,o){let s=xl.distanceSqToPoint(e);if(s<n){let n=new V;xl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var El=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tu=class extends ar{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nu=class extends tu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ru=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},iu=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oo(c,3)),this.setAttribute(`normal`,new oo(l,3)),this.setAttribute(`uv`,new oo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},au=class e extends xo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new oo(o,3)),this.setAttribute(`normal`,new oo(s,3)),this.setAttribute(`uv`,new oo(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ou=class e extends xo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new oo(a,3)),this.setAttribute(`normal`,new oo(o,3)),this.setAttribute(`uv`,new oo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},su=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new oo(u,3)),this.setAttribute(`normal`,new oo(d,3)),this.setAttribute(`uv`,new oo(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cu=class e extends xo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new oo(i,3)),this.setAttribute(`normal`,new oo(i.slice(),3)),this.setAttribute(`uv`,new oo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},lu=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uu=class e extends xo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new oo(s,3)),this.setAttribute(`normal`,new oo(c,3)),this.setAttribute(`uv`,new oo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},du=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fu=class e extends cu{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};function pu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hu(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=pu(e[n]);for(let e in r)t[e]=r[e]}return t}function hu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var _u={clone:pu,merge:n},vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bu=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends bu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Su=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cu=class extends Su{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wu=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tu=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ed(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function td(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function nd(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var rd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},id=class extends rd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ad=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},od=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sd=class extends rd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ud(n,t,g,y,r);i[p]=cd(x,o,_,b,m)}return i}};function cd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ld(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ud(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ld(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var dd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Eu(t,this.TimeBufferType),this.values=Eu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eu(e.times,Array),values:Eu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ed(e.settings)&&(n.settings={inTangents:Eu(e.settings.inTangents,Array),outTangents:Eu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new id(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ed(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ed(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ed(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function fd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}dd.prototype.ValueTypeName=``,dd.prototype.TimeBufferType=Float32Array,dd.prototype.ValueBufferType=Float32Array,dd.prototype.DefaultInterpolation=lt;var md=class extends dd{constructor(e,t,n){super(e,t,n)}};md.prototype.ValueTypeName=`bool`,md.prototype.ValueBufferType=Array,md.prototype.DefaultInterpolation=ct,md.prototype.InterpolantFactoryMethodLinear=void 0,md.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends dd{constructor(e,t,n,r){super(e,t,n,r)}};hd.prototype.ValueTypeName=`color`;var gd=class extends dd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`number`;var _d=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vd=class extends dd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _d(this.times,this.values,this.getValueSize(),e)}};vd.prototype.ValueTypeName=`quaternion`,vd.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends dd{constructor(e,t,n){super(e,t,n)}};yd.prototype.ValueTypeName=`string`,yd.prototype.ValueBufferType=Array,yd.prototype.DefaultInterpolation=ct,yd.prototype.InterpolantFactoryMethodLinear=void 0,yd.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends dd{constructor(e,t,n,r){super(e,t,n,r)}};bd.prototype.ValueTypeName=`vector`;var xd=class{constructor(e=``,t=-1,n=[],r=F){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Sd(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(dd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=td(o);o=nd(o,1,c),s=nd(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new gd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sd(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return gd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return bd;case`color`:return hd;case`quaternion`:return vd;case`bool`:case`boolean`:return md;case`string`:return yd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ed(e.settings)&&(n.settings={inTangents:Eu(e.settings.inTangents,Float32Array),outTangents:Eu(e.settings.outTangents,Float32Array)}),n}var Cd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(wd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!wd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function wd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Td=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Ed=class{constructor(e){this.manager=e===void 0?Td:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ed.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ef={},tf=class extends Error{constructor(e,t){super(e),this.response=t}},nf=class extends Ed{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Cd.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(ef[e]!==void 0){ef[e].push({onLoad:t,onProgress:n,onError:r});return}ef[e]=[],ef[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=ef[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new tf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Cd.add(`file:${e}`,t);let n=ef[e];delete ef[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=ef[e];if(n===void 0)throw this.manager.itemError(e),t;delete ef[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rf=new WeakMap,af=class extends Ed{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=rf.get(a);e===void 0&&(e=[],rf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=St(`img`);function s(){l(),t&&t(this);let n=rf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}rf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Cd.remove(`image:${e}`);let n=rf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}rf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},of=class extends Ed{constructor(e){super(e)}load(e,t,n,r){let i=new ar,a=new af(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},sf=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cf=class extends sf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lf=new dr,uf=new V,df=new V,ff=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=new V,mf=new hn,hf=new V,gf=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_f=new V,vf=new B,yf=new B,bf=class extends gf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_f.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_f.x,_f.y).multiplyScalar(-e/_f.z),_f.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_f.x,_f.y).multiplyScalar(-e/_f.z)}getViewSize(e,t){return this.getViewBounds(e,vf,yf),t.subVectors(yf,vf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xf=class extends ff{constructor(){super(new bf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=on*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sf=class extends sf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new xf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cf=class extends ff{constructor(){super(new bf(90,1,.5,500)),this.isPointLightShadow=!0}},wf=class extends sf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tf=class extends gf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends ff{constructor(){super(new Tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ep=class extends sf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},np=new WeakMap,rp=class extends Ed{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cd.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{np.has(a)===!0?(r&&r(np.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Cd.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),np.set(s,t),Cd.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Cd.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ip=-90,ap=1,op=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bf(ip,ap,e,t);r.layers=this.layers,this.add(r);let i=new bf(ip,ap,e,t);i.layers=this.layers,this.add(i);let a=new bf(ip,ap,e,t);a.layers=this.layers,this.add(a);let o=new bf(ip,ap,e,t);o.layers=this.layers,this.add(o);let s=new bf(ip,ap,e,t);s.layers=this.layers,this.add(s);let c=new bf(ip,ap,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sp=class extends bf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lp.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function lp(){this._document.hidden===!1&&this.reset()}var up=RegExp(`[\\[\\]\\.:\\/]`,`g`),r=`[^\\[\\]\\.:\\/]`,fp=`((?:WC+[\\/:])*)`.replace(`WC`,r),pp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,r),mp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,r),hp=RegExp(`^`+fp+`([^\\[\\]:\\/]+)?`+pp+mp+`$`),gp=[`material`,`materials`,`bones`,`map`],_p=[`__proto__`,`constructor`,`prototype`],vp=class{constructor(e,t,n){let r=n||yp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(up,``)}static parseTrackName(e){let t=hp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_p.includes(r)||_p.includes(n.objectIndex)||_p.includes(i)||_p.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function bp(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}yp.Composite=vp,yp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yp.prototype.GetterByBindingType=[yp.prototype._getValue_direct,yp.prototype._getValue_array,yp.prototype._getValue_arrayElement,yp.prototype._getValue_toArray],yp.prototype.SetterByBindingTypeAndVersioning=[[yp.prototype._setValue_direct,yp.prototype._setValue_direct_setNeedsUpdate,yp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yp.prototype._setValue_array,yp.prototype._setValue_array_setNeedsUpdate,yp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yp.prototype._setValue_arrayElement,yp.prototype._setValue_arrayElement_setNeedsUpdate,yp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yp.prototype._setValue_fromArray,yp.prototype._setValue_fromArray_setNeedsUpdate,yp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function xp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Cp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},wp=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new iu(5,5,5),i=new bu({name:`CubemapFromEquirect`,uniforms:pu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new op(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new op(1,10,null),this._boxMesh=new U(new iu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ep(e,t,n){return new wp(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:I,depthBuffer:n})}function em(e,t,n){return new bu({name:e,uniforms:t,vertexShader:Cp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tm(e){return em(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nm(e){return em(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rm=256,im=256,am=512,om=class{constructor(e){this._cubeMapGenerator=new Tp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),rm),o=Math.min(2*a,im),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ep(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=em(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),im),am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ep(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},sm={basic:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:Cp.meshbasic_vert,fragmentShader:Cp.meshbasic_frag},lambert:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Cp.meshlambert_vert,fragmentShader:Cp.meshlambert_frag},phong:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cp.meshphong_vert,fragmentShader:Cp.meshphong_frag},standard:{uniforms:n([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cp.meshphysical_vert,fragmentShader:Cp.meshphysical_frag},toon:{uniforms:n([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:Cp.meshtoon_vert,fragmentShader:Cp.meshtoon_frag},matcap:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:Cp.meshmatcap_vert,fragmentShader:Cp.meshmatcap_frag},points:{uniforms:n([W.points,W.fog]),vertexShader:Cp.points_vert,fragmentShader:Cp.points_frag},dashed:{uniforms:n([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cp.linedashed_vert,fragmentShader:Cp.linedashed_frag},depth:{uniforms:n([W.common,W.displacementmap]),vertexShader:Cp.depth_vert,fragmentShader:Cp.depth_frag},normal:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:Cp.meshnormal_vert,fragmentShader:Cp.meshnormal_frag},sprite:{uniforms:n([W.sprite,W.fog]),vertexShader:Cp.sprite_vert,fragmentShader:Cp.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cp.background_vert,fragmentShader:Cp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:Cp.backgroundCube_vert,fragmentShader:Cp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cp.cube_vert,fragmentShader:Cp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cp.equirect_vert,fragmentShader:Cp.equirect_frag},distance:{uniforms:n([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cp.distance_vert,fragmentShader:Cp.distance_frag},shadow:{uniforms:n([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Cp.shadow_vert,fragmentShader:Cp.shadow_frag}};sm.physical={uniforms:n([sm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:Cp.meshphysical_vert,fragmentShader:Cp.meshphysical_frag};var cm={r:0,b:0,g:0},lm=new dr,um=new vn;um.set(-1,0,0,0,1,0,0,0,1);function dm(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new om(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(cm,gu(e)),n.buffers.color.setClear(cm.r,cm.g,cm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new iu(1,1,1),new bu({name:`BackgroundCubeMaterial`,uniforms:pu(sm.backgroundCube.uniforms),vertexShader:sm.backgroundCube.vertexShader,fragmentShader:sm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(um),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new lu(2,2),new bu({name:`BackgroundMaterial`,uniforms:pu(sm.background.uniforms),vertexShader:sm.background.vertexShader,fragmentShader:sm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function pm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ns,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gm=256,_m=3,vm=20,ym=256,bm=16,xm=3,Sm=new V,Cm=new H,wm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cm));let h=new op(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gm,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ep(e,!1,!1),n=Math.log2(e)-_m;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ep(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=em(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ym}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=em(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ym*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=em(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Tm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new wm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Em(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function eh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ao:io)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function th(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function rh(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new lr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ih(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ah={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function oh(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oo([0,2,0,0,2,0],2));let d=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new U(u,d),p=new Tf(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ah[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var sh=new ar,ch=new tu(1,1),lh=new nu(1),uh=new lr,dh=new e,fh=new El,ph=[],mh=[],hh=new Float32Array(16),gh=new Float32Array(9),_h=new Float32Array(4);function vh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ph[i];if(a===void 0&&(a=new Float32Array(i),ph[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xh(e,t){let n=mh[t];n===void 0&&(n=new Int32Array(t),mh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yh(n,t))return;e.uniform2fv(this.addr,t),bh(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yh(n,t))return;e.uniform3fv(this.addr,t),bh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yh(n,t))return;e.uniform4fv(this.addr,t),bh(n,t)}}function Eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bh(n,t)}else{if(yh(n,r))return;_h.set(r),e.uniformMatrix2fv(this.addr,!1,_h),bh(n,r)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bh(n,t)}else{if(yh(n,r))return;gh.set(r),e.uniformMatrix3fv(this.addr,!1,gh),bh(n,r)}}function tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bh(n,t)}else{if(yh(n,r))return;hh.set(r),e.uniformMatrix4fv(this.addr,!1,hh),bh(n,r)}}function ng(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yh(n,t))return;e.uniform2iv(this.addr,t),bh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yh(n,t))return;e.uniform3iv(this.addr,t),bh(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yh(n,t))return;e.uniform4iv(this.addr,t),bh(n,t)}}function og(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yh(n,t))return;e.uniform2uiv(this.addr,t),bh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yh(n,t))return;e.uniform3uiv(this.addr,t),bh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yh(n,t))return;e.uniform4uiv(this.addr,t),bh(n,t)}}function ug(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ug(ch):sh,n.setTexture2D(t||a,i)}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dh,i)}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ug(lh):fh,n.setTextureCube(t||a,i)}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||uh,i)}function hg(e,t){e.uniform1fv(this.addr,t)}function gg(e,t){let n=vh(t,this.size,2);e.uniform2fv(this.addr,n)}function _g(e,t){let n=vh(t,this.size,3);e.uniform3fv(this.addr,n)}function vg(e,t){let n=vh(t,this.size,4);e.uniform4fv(this.addr,n)}function yg(e,t){let n=vh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bg(e,t){let n=vh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xg(e,t){let n=vh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sg(e,t){e.uniform1iv(this.addr,t)}function Cg(e,t){e.uniform2iv(this.addr,t)}function wg(e,t){e.uniform3iv(this.addr,t)}function Tg(e,t){e.uniform4iv(this.addr,t)}function Eg(e,t){e.uniform1uiv(this.addr,t)}function e_(e,t){e.uniform2uiv(this.addr,t)}function t_(e,t){e.uniform3uiv(this.addr,t)}function n_(e,t){e.uniform4uiv(this.addr,t)}function r_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i),o;yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ug(ch):sh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i);yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dh,a[e])}function a_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i),o;yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ug(lh):fh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i);yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||uh,a[e])}var s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Sh;case 35664:return Ch;case 35665:return wh;case 35666:return Th;case 35674:return Eh;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return rg;case 35668:case 35672:return ig;case 35669:case 35673:return ag;case 5125:return og;case 36294:return sg;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}(t.type)}},c_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return hg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}(t.type)}},l_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u_=/(\w+)(\])?(\[|\.)?/g;function d_(e,t){e.seq.push(t),e.map[t.id]=t}function f_(e,t,n){let r=e.name,i=r.length;for(u_.lastIndex=0;;){let a=u_.exec(r),o=u_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d_(n,l===void 0?new s_(s,e,t):new c_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l_(s),d_(n,e)),n=e}}}var p_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h_=37297,g_=0,__=new vn;function v_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var y_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b_=new V;function x_(e){return e!==``}function S_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function T_(e){return e.replace(w_,E_)}function E_(e,t){let n=Cp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T_(n)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t1(e){return e.replace(e1,n1)}function n1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function r1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var i1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},a1={302:`ENVMAP_MODE_REFRACTION`},o1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function s1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return i1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:a1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:o1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x_).join(`
`)).length>0&&(g+=`
`)):(h=[r1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x_).join(`
`),g=[r1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cp.colorspace_pars_fragment,function(e,t){let n=function(e){Sn._getMatrix(__,Sn.workingColorSpace,e);let t=`mat3( ${__.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(b_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b_.x.toFixed(4)}, ${b_.y.toFixed(4)}, ${b_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x_).join(`
`)),o=T_(o),o=S_(o,n),o=C_(o,n),s=T_(s),s=S_(s,n),s=C_(s,n),o=t1(o),s=t1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m_(i,i.VERTEX_SHADER,v),x=m_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v_(i,b,`vertex`),n=v_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var c1=0,l1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new u1(e),t.set(e,n)),n}},u1=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};function d1(e,t,n,r,i,a){let o=new Sr,s=new l1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=sm[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sm[t];n=_u.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new s1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function f1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function p1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function m1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||p1),r.length>1&&r.sort(t||m1),i.length>1&&i.sort(t||m1)}}}function g1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new h1,e.set(t,[i])):n>=r.length?(i=new h1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new H};break;case`SpotLight`:n={position:new V,direction:new V,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var v1=0;function y1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function b1(e){let t=new _1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(y1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=v1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function x1(e){let t=new b1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function S1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new x1(e),t.set(n,[a])):r>=i.length?(a=new x1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],E1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],e0=new dr,t0=new V,n0=new V;function r0(e,t,n){let r=new nl,a=new B,o=new B,c=new or,l=new wu,u=new Tu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new bu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:C1,fragmentShader:w1}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new xo;y.setAttribute(`position`,new ro(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new U(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new tu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new wp(a.x),p.map.depthTexture=new nu(a.x,h)):(p.map=new cr(a.x,a.y),p.map.depthTexture=new tu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t0.setFromMatrixPosition(d.matrixWorld),e.position.copy(t0),n0.copy(e.position),n0.add(T1[t]),e.up.copy(E1[t]),e.lookAt(n0),e.updateMatrixWorld(),n.makeTranslation(-t0.x,-t0.y,-t0.z),e0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(e0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i0(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new or().fromArray(ne),N=new or().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a0(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):St(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[ls]:e.REPEAT,[mu]:e.CLAMP_TO_EDGE,[dp]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=bp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=bp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function o0(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,l0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bu({vertexShader:s0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new lu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u0=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new l0,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new bf;A.viewport=new or;let te=new bf;te.viewport=new or;let j=[A,te],M=new sp,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new tu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new xp;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new bf,o.layers.enable(n),o.viewport=new or,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ru,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},d0=new dr,f0=new vn;f0.set(-1,0,0,0,1,0,0,0,1);function p0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g0=null,_0=class{constructor(e={}){let{canvas:t=function(){let e=St(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new or,ge=new or,_e=null,ve=new H(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new or(0,0,be,xe),Ee=new or(0,0,be,xe),et=!1,tt=new nl,nt=new il,rt=!1,it=!1,at=new dr,ot=new V,st=new or,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,gt,_t,vt,yt,bt,Ct,Tt,Et,en,tn,nn,rn,an,on,sn,z,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new Em(P),ft.init(),z=new o0(P,ft),pt=new mm(P,ft,e,z),F=new i0(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new nh(P),I=new f1,gt=new a0(P,ft,F,I,pt,z,mt),_t=new Tm(N),vt=new Sp(P),cn=new fm(P,vt),yt=new eh(P,vt,mt,cn),bt=new ih(P,yt,vt,cn,mt),an=new rh(P,pt,gt),tn=new hm(I),Ct=new d1(N,_t,ft,pt,cn,tn),Tt=new p0(N,I),Et=new g1,en=new S1(ft),rn=new dm(N,_t,F,bt,S,c),nn=new r0(N,bt,pt),ln=new m0(P,mt,pt,F),on=new pm(P,ft,mt),sn=new th(P,ft,mt),mt.programs=Ct.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=mt}C!==1009&&(ie=new oh(C,t.width,t.height,o,r,i));let dn=new u0(N,P);function fn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){wt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function B(e){let t=e.target;t.removeEventListener(`dispose`,B),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Sn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):er(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(g0===null&&(g0=new pc(h0,16,16,k,_),g0.name=`DFG_LUT`,g0.minFilter=s,g0.magFilter=s,g0.wrapS=mu,g0.wrapT=mu,g0.generateMipmaps=!1,g0.needsUpdate=!0),g0)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}p_.upload(P,tr(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p_.upload(P,tr(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=sn).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new xp;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,B),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=Ct.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,xt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&rn.render(e),xn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,z.convert(c),z.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,z.convert(u),z.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=z.convert(t.format),_=z.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},v0={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},y0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},b0=new Tf(-1,1,1,-1,0,1),x0=new class extends xo{constructor(){super(),this.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new oo([0,2,0,0,2,0],2))}},S0=class{constructor(e){this._mesh=new U(x0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,b0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},C0=class extends y0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bu?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_u.clone(e.uniforms),this.material=new bu({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new S0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},w0=class extends y0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},T0=class extends y0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},E0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new cr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new C0(v0),this.copyPass.material.blending=0,this.timer=new cp}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}w0!==void 0&&(r instanceof w0?n=!0:r instanceof T0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ev=class extends y0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new H}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},tv={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},nv=class e extends y0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new H(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new cr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new cr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=tv;this.highPassUniforms=_u.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bu({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_u.clone(v0.uniforms),this.blendMaterial=new bu({uniforms:this.copyUniforms,vertexShader:v0.vertexShader,fragmentShader:v0.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new H,this._oldClearAlpha=1,this._basic=new us,this._fsQuad=new S0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new bu({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bu({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};nv.BlurDirectionX=new B(1,0),nv.BlurDirectionY=new B(0,1);var rv=[{id:`hanbit`,name:`한빛 인터내셔널`,en:`HANBIT INTERNATIONAL CIRCUIT`,place:`강과 숲을 낀 상설 서킷`,theme:`forest`,cond:`day`,blurb:`헤어핀과 고속 코너가 고르게 섞인 기본 서킷`,V:[[660,0,34],[590,250,46],[830,330,85],[880,640,240],[730,930,75],[390,830,130],[250,1010,52],[-70,960,30],[70,630,48],[-190,545,190],[-370,680,85],[-560,550,80],[-720,660,75],[-930,520,62],[-900,240,260],[-800,0,66]],H:[[0,0],[.07,.5],[.1,2],[.16,13],[.24,19],[.32,11],[.39,4],[.46,6],[.53,15],[.6,20],[.68,13],[.76,7],[.84,3],[.9,.6],[.95,0]],drs:e=>[{det:e.len-700,on:e.len-560,off:395},{det:e.corners[13].s-120,on:e.corners[13].s+95,off:e.corners[15].s-125}]},{id:`haemu`,name:`해무만 시가지`,en:`HAEMU BAY STREET CIRCUIT`,place:`항구 도시의 밤거리`,theme:`city`,cond:`night`,street:!0,blurb:`벽이 바로 옆에 있는 직각 코너. 실수하면 바로 부딪혀요`,V:[[520,0,27],[520,220,24],[780,250,26],[800,540,62],[480,560,24],[450,330,26],[170,330,26],[150,620,32],[-280,650,120],[-430,420,30],[-700,440,26],[-745,230,95],[-660,0,36]],H:[[0,0],[.2,1],[.35,5],[.5,7],[.65,4],[.8,1],[.92,0]],stands:[0,3,6,9,12]},{id:`cheongun`,name:`청운령`,en:`CHEONGUN RING`,place:`고갯길을 따라 오르내리는 산악 서킷`,theme:`alpine`,cond:`day`,blurb:`고저차가 큰 고속 코너. 속도를 유지하는 게 핵심이에요`,V:[[700,0,36],[905,260,70],[760,520,58],[1040,800,95],[980,1150,48],[620,1230,34],[480,960,44],[180,900,110],[60,1200,40],[-300,1330,90],[-640,1180,38],[-560,860,80],[-860,640,46],[-1080,380,62],[-900,0,70]],H:[[0,0],[.08,2],[.17,18],[.27,42],[.36,52],[.45,40],[.54,46],[.64,58],[.73,38],[.82,17],[.9,3],[.95,0]],stands:[0,5,10,14]},{id:`alnur`,name:`알누르 듄`,en:`AL NUR DUNES CIRCUIT`,place:`사막 한가운데의 고속 서킷`,theme:`desert`,cond:`sunset`,blurb:`긴 직선 끝의 강한 제동. 추월하기 좋은 서킷이에요`,V:[[760,0,30],[690,235,32],[945,420,48],[900,770,64],[560,700,44],[420,420,64],[120,380,92],[-40,705,30],[-330,720,84],[-480,430,52],[-830,520,40],[-985,250,70],[-860,0,62]],H:[[0,0],[.12,1],[.25,7],[.38,10],[.5,5],[.62,8],[.75,3],[.88,0]],stands:[0,4,7,10,12]}],iv=e=>rv.find(t=>t.id===e)||rv[0],av=(e,t,n)=>e+(t-e)*n,G=(e,t,n)=>Math.max(t,Math.min(n,e)),ov=e=>(e=G(e,0,1))*e*(3-2*e);function sv(e){let t=[],n=e.length,r=[];for(let i=0;i<n;i++){let[a,o]=e[(i+n-1)%n],[s,c,l]=e[i],[u,d]=e[(i+1)%n],f=a-s,p=o-c,m=u-s,h=d-c,g=Math.hypot(f,p),_=Math.hypot(m,h);f/=g,p/=g,m/=_,h/=_;let v=Math.acos(G(f*m+p*h,-1,1)),y=l/Math.tan(v/2),b=s+f*y,x=c+p*y,S=s+m*y,C=c+h*y,w=f+m,T=p+h,E=Math.hypot(w,T);w/=E,T/=E;let D=l/Math.sin(v/2),ee=s+w*D,O=c+T*D,k=Math.atan2(x-O,b-ee),A=Math.atan2(C-O,S-ee)-k;for(;A>Math.PI;)A-=2*Math.PI;for(;A<-Math.PI;)A+=2*Math.PI;let te=Math.max(4,Math.ceil(Math.abs(A)*l/2));for(let e=0;e<=te;e++){let n=k+A*e/te;t.push([ee+Math.cos(n)*l,O+Math.sin(n)*l])}r.push([ee-w*l,O-T*l])}return{pts:t,apex:r}}function cv(e,t){let n=e.length,r=[0];for(let t=0;t<n;t++){let i=e[t],a=e[(t+1)%n];r.push(r[t]+Math.hypot(a[0]-i[0],a[1]-i[1]))}let i=r[n],a=[],o=0;for(let s=0;s<t;s++){let c=i*s/t;for(;r[o+1]<c;)o++;let l=(c-r[o])/(r[o+1]-r[o]||1),u=e[o%n],d=e[(o+1)%n];a.push([av(u[0],d[0],l),av(u[1],d[1],l)])}return{pts:a,len:i}}function lv(e,t,n=1){let r=e.length,i=Float64Array.from(e);for(let e=0;e<n;e++){let e=new Float64Array(r),n=0;for(let e=-t;e<=t;e++)n+=i[(e+r)%r];for(let a=0;a<r;a++)e[a]=n/(2*t+1),n+=i[(a+t+1)%r]-i[(a-t+r)%r];i=e}return i}function uv(e=rv[0]){let t=sv(e.V),{pts:n,len:r}=cv(t.pts,5400),i=lv(n.map(e=>e[0]),7,3),a=lv(n.map(e=>e[1]),7,3),o=Array.from(i,(e,t)=>[e,a[t]]),s=0,c=1e9;o.forEach((e,t)=>{let n=Math.hypot(e[0]-130,e[1]);n<c&&(c=n,s=t)});let l=o.slice(s).concat(o.slice(0,s)),u=0;for(let e=0;e<l.length;e++){let t=l[(e+1)%l.length];u+=Math.hypot(t[0]-l[e][0],t[1]-l[e][1])}let d=Math.round(u/2),f=cv(l,d);r=f.len;let p=r/d,m=new Float64Array(d),h=new Float64Array(d),g=new Float64Array(d),_=new Float64Array(d),v=new Float64Array(d),y=new Float64Array(d);f.pts.forEach((e,t)=>{m[t]=e[0],h[t]=e[1]});for(let e=0;e<d;e++){let t=(e+d-1)%d,n=(e+1)%d,r=m[n]-m[t],i=h[n]-h[t],a=Math.hypot(r,i);_[e]=r/a,v[e]=i/a,y[e]=Math.atan2(-_[e],-v[e])}let b=new Float64Array(d);for(let e=0;e<d;e++){let t=y[(e+1)%d]-y[(e+d-1)%d];for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;b[e]=t/(2*p)}b=lv(b,2,2);let x=e.H;for(let e=0;e<d;e++){let t=e/d,n=x.length-1;for(;n>0&&x[n][0]>t;)n--;let r=x[n],i=x[(n+1)%x.length],a=i[0]<=r[0]?1:i[0];g[e]=av(r[1],i[1],ov((t-r[0])/(a-r[0])))}let S=lv(g,45,3);{let e=S[0];g.set(S.map(t=>t-e))}let C=lv(Float64Array.from(b,e=>G(e*2.2,-.055,.055)),12,2),w=new Float64Array(d);for(let e=0;e<d;e++)w[e]=(g[(e+1)%d]-g[(e+d-1)%d])/(2*p);let T=new Float64Array(d).fill(1e9);for(let e=0;e<d;e+=3)for(let t=0;t<d;t+=3){let n=Math.abs(e-t);if((n=Math.min(n,d-n))*p<170)continue;let r=Math.hypot(m[e]-m[t],h[e]-h[t]);r<T[e]&&(T[e]=r)}for(let e=0;e<d;e++)T[e]=T[e-e%3];let E=t=>{let n=new Float64Array(d),i=new Uint8Array(d),a=new Float64Array(d);for(let o=0;o<d;o++){let s=0,c=0;for(let e=-14;e<=55;e++){let n=b[(o-e+d)%d]*t,r=e<0?1+e/14:1-e/55;n<0?s=Math.max(s,G(-n*60,0,1)*r):c=Math.max(c,n)}for(let e=0;e<=30;e++){let n=b[(o+e)%d]*t;n<0&&(s=Math.max(s,G(-n*60,0,1)*(1-e/30)))}n[o]=e.street?10+7*s:16+24*s,c>.005&&(n[o]=Math.min(n[o],16)),c>0&&(n[o]=Math.min(n[o],.72/c)),T[o]<200&&(n[o]=Math.min(n[o],T[o]/2-3)),i[o]=e.street?2:+(s>.55);let l=o*p,u=b[o]*t;(l<330||l>r-620)&&(n[o]=Math.min(n[o],t>0?e.street?10.5:14:11.5)),u>1/260&&(a[o]=1);let f=0;for(let e=8;e<34;e++)-b[(o-e+d)%d]*t>1/170&&(f=1);f&&Math.abs(b[o])<1/130&&(a[o]=1)}for(let e=0;e<d;e++)if(i[e]===1){let t=0;for(let n=-40;n<=40;n++)t=Math.max(t,Math.abs(b[(e+n+d)%d]));(t>1/48||t<1/95)&&(i[e]=2)}let o=lv(a,6,1);for(let e=0;e<d;e++)a[e]=+(o[e]>.5);return{w:lv(n,10,2),type:i,kerb:lv(a,3,1)}},D=E(1),ee=E(-1),O={def:e,near:T,N:d,ds:p,len:r,x:m,y:g,z:h,tx:_,tz:v,psi:y,k:b,bank:C,grade:w,L:D,R:ee,apex:t.apex};O.corners=t.apex.map((e,t)=>{let n=0,r=1e9;for(let t=0;t<d;t++){let i=Math.hypot(m[t]-e[0],h[t]-e[1]);i<r&&(r=i,n=t)}return{i:n,s:n*p,n:t}}).sort((e,t)=>e.s-t.s),O.corners.forEach((e,t)=>{e.num=t+1}),O.sectors=[r*.335,r*.665],O.drs=e.drs?e.drs(O):function(e){let{N:t,k:n,ds:r,len:i}=e,a=[],o=0;for(;Math.abs(n[o])<.0024;)o++;for(let e=0;e<t;){let r=o+e;if(Math.abs(n[r%t])>=.0024){e++;continue}let i=r;for(;i-o<t&&Math.abs(n[i%t])<.0024;)i++;a.push([r,i]),e=i-o}return a.sort((e,t)=>t[1]-t[0]-(e[1]-e[0])).slice(0,2).filter(e=>(e[1]-e[0])*r>330).map(([e,t])=>({det:(e*r-110+i)%i,on:(e*r+85)%i,off:(t*r-130)%i}))}(O);let k=O.pit={in0:-480,in1:-330,wall0:-345,wall1:175,lim0:-270,lim1:150,out0:160,out1:310,lane:-18.35,box:-24.1,inner:15.2,boxS:e=>-193+34*e};O.rel=e=>e>r/2?e-r:e,k.mid=e=>(e<=k.in0||e>=k.out1?0:e<k.in1?ov((e-k.in0)/(k.in1-k.in0)):e>k.out0?1-ov((e-k.out0)/(k.out1-k.out0)):1)*-k.lane,k.outer=e=>Math.max(ee.w[(Math.round(e/p)%d+d)%d],k.mid(e)+4.3+5*ov((e+232)/12)*(1-ov((e-124)/12))),k.open=e=>e>k.in0&&e<k.wall0||e>k.wall1&&e<k.out1,O.project=(e,t,n,i={})=>{let a=-1,o=1e18;if(n>=0)for(let r=-14;r<=14;r++){let i=(n+r+d)%d,s=(e-m[i])**2+(t-h[i])**2;s<o&&(o=s,a=i)}if(n<0||o>3600){o=1e18;for(let n=0;n<d;n++){let r=(e-m[n])**2+(t-h[n])**2;r<o&&(o=r,a=n)}}let s=e-m[a],c=t-h[a],l=(s*_[a]+c*v[a])/p,u=l>=0?a:(a+d-1)%d,f=G(l>=0?l:1+l,0,1),g=(u+1)%d,y=av(_[u],_[g],f),b=av(v[u],v[g],f),x=Math.hypot(y,b);y/=x,b/=x;let S=av(m[u],m[g],f),C=av(h[u],h[g],f);return i.i=a,i.i0=u,i.u=f,i.s=(u+f)*p%r,i.tx=y,i.tz=b,i.d=(e-S)*b-(t-C)*y,i};let A=(e,t)=>av(e[t.i0],e[(t.i0+1)%d],t.u);return O.at=A,O.height=(e,t=e.d)=>{let n=Math.abs(t),r=t>0?D:ee,i=A(g,e)-G(t,-7,7)*A(C,e);if(n>7){let t=n-7,a=A(r.kerb,e);t<1.3&&(i+=a*.055*Math.sin(Math.min(1,t/1.3)*Math.PI*.8)),i-=.018*t}return i},O.surface=(e,t)=>{let n=Math.abs(t),r=t>0?D:ee;if(n<=7.15)return 0;if(t<0){let t=O.rel(e.s);if(t>k.in0&&t<k.out1&&(k.open(t)||n>12))return n>k.mid(t)-4?0:4}if(n<8.4&&r.kerb[e.i]>.4)return 1;let i=r.type[e.i];return i&&n>9.6?i===1?3:4:i===2?4:2},O.pos=(e,t,n={})=>{let i=(e%r+r)%r/p,a=Math.floor(i)%d,o=i-Math.floor(i),s=(a+1)%d,c=av(_[a],_[s],o),l=av(v[a],v[s],o);return n.x=av(m[a],m[s],o)+l*t,n.z=av(h[a],h[s],o)-c*t,n.i0=a,n.i=a,n.u=o,n.d=t,n.s=e,n.psi=Math.atan2(-c,-l),n.y=O.height(n,t),n},O.line=function(e){let t=Math.round(e.len/4),n=new Float64Array(t),r=new Float64Array(t),i=new Float64Array(t),a=new Float64Array(t),o=new Float64Array(t),s={};for(let o=0;o<t;o++)e.pos(o/t*e.len,0,s),n[o]=s.x,r[o]=s.z,i[o]=-Math.cos(s.psi),a[o]=Math.sin(s.psi);let c=e=>n[e]+i[e]*o[e],l=e=>r[e]+a[e]*o[e],u=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=e-n,l=t-r,u=i-e,d=a-t,f=Math.sqrt((o*o+s*s)*(c*c+l*l)*(u*u+d*d));return f?2*(o*l-c*s)/f:0};for(let e=64;e>=1;e>>=1){let s=Math.round(60*Math.sqrt(e));for(let d=0;d<s;d++)for(let s=0;s<t;s+=e){let d=(s-e+t)%t,f=(d-e+t)%t,p=(s+e)%t,m=(p+e)%t,h=c(d),g=l(d),_=c(s),v=l(s),y=c(p),b=l(p),x=u(c(f),l(f),h,g,_,v),S=u(_,v,y,b,c(m),l(m)),C=Math.hypot(_-h,v-g),w=Math.hypot(y-_,b-v),T=(C*S+w*x)/(C+w),E=y-h,D=b-g,ee=i[s]*D-a[s]*E;if(Math.abs(ee)<1e-6)continue;let O=((h-n[s])*D-(g-r[s])*E)/ee,k=u(h,g,n[s]+i[s]*(O+.01),r[s]+a[s]*(O+.01),y,b);Math.abs(k)<1e-9||(o[s]=G(O+.01*T/k,-5.85,5.85))}if(e>1)for(let n=0;n<t;n+=e){let r=n+e>=t?t:n+e;for(let e=n+1;e<r;e++)o[e]=av(o[n],o[r%t],(e-n)/(r-n))}}let d=lv(o,2,2),f=new Float64Array(t);for(let e=0;e<t;e++)o[e]=d[e];for(let e=0;e<t;e++){let n=(e-2+t)%t,r=(e+2)%t;f[e]=-u(c(n),l(n),c(e),l(e),c(r),l(r))}let p=lv(f,1,2),m=e.len/t,h=new Float64Array(t);for(let e=0;e<t;e++){let n=(e+1)%t;h[e]=Math.hypot(c(n)-c(e),l(n)-l(e))}return{M:t,step:m,d:o,k:p,seg:h,v:null,dAt:n=>{let r=(n%e.len+e.len)%e.len/m,i=Math.floor(r)%t;return av(o[i],o[(i+1)%t],r-Math.floor(r))},vAt:null}}(O),O}function dv(e){if(e.shape)return e.shape;let{pts:t}=sv(e.V),n=t.length,r=0,i=1e9,a=-1e9,o=1e9,s=-1e9;return t.forEach((e,c)=>{let l=t[(c+1)%n];r+=Math.hypot(l[0]-e[0],l[1]-e[1]),i=Math.min(i,e[0]),a=Math.max(a,e[0]),o=Math.min(o,e[1]),s=Math.max(s,e[1])}),e.shape={len:r,turns:e.V.length,d:`M`+t.map(e=>e[0].toFixed(0)+` `+e[1].toFixed(0)).join(`L`)+`Z`,box:`${i-70} ${o-70} ${a-i+140} ${s-o+140}`}}var fv=[{id:`S`,ko:`소프트`,col:`#ff3b3f`,mu:1.02,life:.46,warm:68},{id:`M`,ko:`미디엄`,col:`#ffd23a`,mu:1,life:.7,warm:75},{id:`H`,ko:`하드`,col:`#f4f6f8`,mu:.984,life:1.02,warm:81},{id:`I`,ko:`인터`,col:`#2be07f`,mu:1,life:.85,warm:52,rain:1},{id:`W`,ko:`웨트`,col:`#4f9dff`,mu:1,life:1,warm:42,rain:1}],pv=e=>e>2,mv=[1,.9,.76,.62,.52],hv=[mv,mv,mv,[.93,.92,.87,.77,.66],[.88,.885,.84,.775,.7]];function gv(e,t){let n=hv[e],r=Math.max(0,Math.min(.9999,t))*4,i=r|0;return n[i]+(n[i+1]-n[i])*(r-i)}var _v=e=>1-.055*e-.28*Math.max(0,(e-.72)/.28)**1.6,vv=(e,t)=>fv[e].life*(t>900?40:t<=4?8:t);function yv(e,t,n,r=-1){if(e>.77)return 4;if(e>.19)return 3;let i=[0,1,2].filter(e=>e!==r);return i.find(e=>vv(e,n)*1.12>=t)??i[i.length-1]}var K={m:800,Iz:1050,L:3.6,a:1.96,b:1.64,h:.27,rho:1.2,ClA:4.7,CdA:1.36,aeroF:.445,mu:1.78,muR:1.05,B:20,C:1.42,power:64e4,ers:12e4,ersMax:4e6,brake:42e3,bias:.575,gears:[92,131,167,202,237,273,310,352].map(e=>e/3.6),rpmMax:12e3,rpmIdle:4500,g:9.81},bv=[1,.96,.52,.5,.9],xv=[0,0,.09,.42,.01],Sv=class{constructor(e,t={}){this.T=e,this.as={tc:1,abs:1,stab:1,...t},Object.assign(this,{x:0,z:0,y:0,psi:0,vx:0,vy:0,r:0,steer:0,gear:1,rpm:K.rpmIdle,thr:0,brk:0,ax:0,ay:0,shift:0,ers:K.ersMax,ersOn:!1,drs:!1,wear:0,dmg:0,tow:0,dirty:0,wet:0,temp:80,slipF:0,slipR:0,spin:0,lock:0,surf:[0,0,0,0],hit:0,scrape:0,rev:!1,p:{},skill:1,tyreGrip:1}),Object.assign(this,{ty:1,tw:[0,0,0,0],life:8,fw:[0,0],rw:0,fl:0,su:[0,0,0,0],flat:[0,0,0,0],off:0,dead:!1,lane:0,jack:0})}place(e,t){let n=this.T.pos(e,t);Object.assign(this,{x:n.x,z:n.z,y:n.y,psi:n.psi,vx:0,vy:0,r:0,steer:0,gear:1,rpm:K.rpmIdle,rev:!1,lane:+(t<-12.6)}),this.T.project(this.x,this.z,-1,this.p)}get v(){return Math.hypot(this.vx,this.vy)}aymax(e=this.vx){return K.mu*this.grip()*(K.g+.5*K.rho*K.ClA*this.aeroK()*(1-this.dirty)*e*e/K.m)}aeroK(){return Math.min(1-.32*(this.fw[0]+this.fw[1]),1-.55*this.rw)*(1-.2*this.fl)}base(){let e=fv[this.ty];return e.mu*gv(this.ty,this.wet)*this.tyreGrip*(1-.22*Math.max(0,(e.warm-this.temp)/e.warm))*(1-.0018*Math.max(0,this.temp-124))}grip(){let e=this.flat;return this.base()*_v(this.wear)*(1-.3*Math.max(e[0]+e[1],e[2]+e[3])/(e[0]+e[1]>1||e[2]+e[3]>1?2:1))}pace(){return this.grip()*(.35+.65*this.aeroK())}fit(e){this.ty=e,this.tw.fill(0),this.flat.fill(0),this.wear=0,this.temp=72}tally(){let e=Math.max;this.dmg=G(.22*(this.fw[0]+this.fw[1])+.35*this.rw+.25*this.fl+.45*e(...this.su)+.3*e(...this.flat),0,1)}hurt(e,t,n,r=t){if(this.dead||this.noDmg)return;let i=(e-2.2)*(this.dmgK??1);if(i<=0)return;let a=G((t-.12)/.45,0,1),o=G((-t-.3)/.4,0,1),s=Math.abs(n),c=n>0?0:1,l=1-s;a>0&&r>0&&(this.fw[c]=G(this.fw[c]+i*.125*a,0,1),this.fw[1-c]=G(this.fw[1-c]+i*.125*a*(.25+.75*l),0,1),this.su[c]+=Math.max(0,i-8)*.06*a,this.su[1-c]+=Math.max(0,i-11)*.05*a*l),o>0&&(this.rw=G(this.rw+i*.075*o,0,1),this.su[2+c]+=Math.max(0,i-9)*.06*o);let u=(r<0?2:0)+c;s>.5&&(this.su[u]+=Math.max(0,i-4.2)*.062*s,this.fl=G(this.fl+Math.max(0,i-2)*.035*s,0,1),i>5&&Math.random()<.3&&(this.flat[u]=1));for(let e=0;e<2;e++)this.fw[e]>.5&&(this.fw[e]=1,this.off|=1<<e);this.rw>.75&&(this.rw=1,this.off|=4);for(let e=0;e<4;e++)this.su[e]>=1&&(this.su[e]=1,this.off|=8<<e,this.dead=!0);i>22&&(this.dead=!0),this.tally()}step(e,t){let n=this.T,r=this.p,i=this.vx,a=Math.abs(i),o=i*i+this.vy*this.vy;n.project(this.x,this.z,r.i,r);let s=Math.sin(this.psi),c=Math.cos(this.psi),l=0,u=0,d=0,f=-s*r.tx-c*r.tz,p=-s*r.tz- -c*r.tx;for(let e=0;e<4;e++){let t=e<2?K.a:-K.b,i=(e&1?-1:1)*.8,a=r.d+t*p+i*f,o=n.surface(r,a);this.surf[e]=o;let s=o>=2&&o<4?1-.25*this.wet:1;e<2?l+=bv[o]*s/2:u+=bv[o]*s/2,d+=xv[o]/4}let m=.5*K.rho*o,h=1-this.dirty,g=1-.2*this.fl,_=1-.32*(this.fw[0]+this.fw[1]),v=1-.55*this.rw,y=this.su,b=this.flat,x=this.tw,S=m*K.ClA*(this.drs?.86:1)*h*g,C=m*K.CdA*(this.drs?.8:1)*(1-this.tow)*(1+.1*this.fl-.1*this.rw),w=n.at(n.grade,r),T=(r.i+6)%n.N,E=(r.i-6+n.N)%n.N,D=(n.grade[T]-n.grade[E])/(12*n.ds),ee=Math.max(.3*K.m*K.g,K.m*(K.g+D*o)),O=K.m*this.axf*K.h/K.L||0,k=Math.max(400,ee*K.b/K.L+S*K.aeroF*_-O),A=Math.max(400,ee*K.a/K.L+S*(1-K.aeroF)*v+O),te=K.mu*this.base()*(this.dead?.6:1);l*=_v((x[0]+x[1])/2)*(1-.3*(b[0]+b[1]))*(1-.22*(y[0]+y[1])),u*=_v((x[2]+x[3])/2)*(1-.3*(b[2]+b[3]))*(1-.22*(y[2]+y[3])),d+=.018*(b[0]+b[1]+b[2]+b[3])+(this.off>>3?.12:0);let j=te*l*k*(1-.035*(k/9e3-.5)),M=te*K.muR*u*A*(1-.035*(A/11e3-.5)),ne;if(t.raw!==void 0)ne=G(t.raw,-.33,.33);else{let e=G(K.L*this.aymax(a)*.97/Math.max(o,30)+.062,0,.32);if(ne=t.steer*e,this.as.stab&&i>8){let e=Math.atan2(this.vy-K.b*this.r,i),t=Math.sign(e)*Math.max(0,Math.abs(e)-.055);ne=G(ne+t*1.15*this.as.stab,-.33,.33)}}ne+=(y[0]-y[1])*.022+(b[0]-b[1])*.008;let re=t.raw===void 0?2.6-G(a/90,0,1)*1.2:3.2;this.steer+=G(ne-this.steer,-re*e,re*e);let ie=this.steer,N=Math.max(a,4),ae=ie*(i<-.5?-1:1)-Math.atan2(this.vy+K.a*this.r,N),oe=-Math.atan2(this.vy-K.b*this.r,N);this.slipF=ae,this.slipR=oe;let se=G(o/9,0,1),ce=1-.2*this.wet,le=j*Math.sin(K.C*Math.atan(K.B*ce*ae)),ue=M*Math.sin(K.C*Math.atan(K.B*1.08*ce*oe)),de=this.dead?0:G(t.thr,0,1),fe=G(t.brk,0,1);!this.rev&&i<1&&fe>.5&&de<.1&&t.canReverse&&(this.rev=!0),this.rev&&(de>.1||i>1.5)&&(this.rev=!1),this.rev&&(de=fe*.4,fe=0),this.thr=de,this.brk=fe;let pe=K.gears,me=pe[this.gear-1],he=G(a*(1+this.spin*.25)/me*K.rpmMax,K.rpmIdle+(a<14?de*5200:0),K.rpmMax+300);this.rpm+=(he-this.rpm)*G(e*28,0,1),this.shift>0?this.shift-=e:t.manual?(t.up&&this.gear<8&&(this.gear++,this.shift=.03),t.down&&this.gear>1&&a/pe[this.gear-2]<1.03&&(this.gear--,this.shift=.05)):a/me>.975&&this.gear<8?(this.gear++,this.shift=.03):this.gear>1&&a/pe[this.gear-2]<.86&&(this.gear--,this.shift=.05);let ge=this.rpm/K.rpmMax,_e=G(.42+1*ge-.42*Math.max(0,ge-.55)**1-(ge>.97?(ge-.97)*6:0),.3,1),ve=t.ers&&this.ers>0&&de>.8&&i>25;this.ersOn=!!ve;let ye=K.power*_e+(ve?K.ers:0);ve&&(this.ers-=K.ers*e);let be=this.shift>0||ge>1.018?0:de*ye*.95/Math.max(a,pe[0]*.5)*(this.rev?-.3:1);de<.05&&a>5&&(be-=Math.sign(i)*1700*ge*(this.gear<8?1.2:1));let xe=fe*K.brake,Se=xe*K.bias,Ce=xe*(1-K.bias);fe>.05&&i>15?this.ers=Math.min(K.ersMax,this.ers+33e4*fe*e):de<.95&&i>20&&(this.ers=Math.min(K.ersMax,this.ers+4e4*e));let we=(e,t)=>t*Math.sqrt(Math.max(.1,1-.92*(e/t)**2)),Te=0,Ee=0,et=we(le,j),tt=we(ue,M);Se>et&&(this.as.abs>=1?Se=et*.97:(Te=G((Se/et-1)*1.4,0,1)*(1-this.as.abs),Se=Te>.25?j*.84:et,le*=1-.75*Te));let nt=be-Ce*Math.sign(i);if(Math.abs(nt)>tt){let e=nt>0?this.as.tc:this.as.abs;if(e>=1)nt=Math.sign(nt)*tt*.95,be>tt&&(Ee=.06);else{let t=G((Math.abs(nt)/tt-1)*1.2,0,1)*(1-e);nt>0?Ee=t:Te=Math.max(Te,t),nt=Math.sign(nt)*(tt*.97+(M*.85-tt*.97)*(1-e)),ue*=1-.45*t}}this.spin+=(Ee-this.spin)*G(e*12,0,1),this.lock+=(Te-this.lock)*G(e*15,0,1);let rt=-Se*Math.sign(i);le*=Math.sqrt(Math.max(.05,1-(rt/(j*1.02))**2*.8)),ue*=Math.sqrt(Math.max(.05,1-(nt/(M*1.02))**2*.8));let it=Math.cos(ie),at=Math.sin(ie),ot=-K.m*K.g*w*f,st=-Math.sign(i)*(160+d*K.m*K.g*G(a/6,0,1)+d*25*a)*Math.min(1,a),ct=n.at(n.bank,r)*K.g*.9,lt=(nt+rt*it-le*at-Math.sign(i)*C+ot+st)/K.m,ut=(le*it+rt*at+ue)/K.m+(Math.abs(r.d)<7?ct*f:0);o<.6&&de<.05&&(this.vx*=.9,this.vy*=.8,this.r*=.8,lt=ut=0);let P=(K.a*(le*it+rt*at)-K.b*ue)/K.Iz-this.r*(1.2+a*.035);if(fe>0&&Math.sign(i+lt*e)!==Math.sign(i)&&Math.abs(i)<1.5&&(this.vx=0,lt=0),this.vx+=(lt+this.vy*this.r)*e,this.vy+=(ut-this.vx*this.r)*e,this.r+=P*e,se<1){let t=(1-se)*G(e*12,0,1);this.vy*=1-t,this.r+=(this.vx*Math.tan(ie)/K.L-this.r)*t}this.axf=(this.axf||0)+(lt-(this.axf||0))*G(e*14,0,1),this.ax=lt,this.ay=ut,this.psi+=this.r*e;let dt=Math.sin(this.psi),ft=Math.cos(this.psi);this.x+=(-dt*this.vx-ft*this.vy)*e,this.z+=(-ft*this.vx+dt*this.vy)*e;let pt=(Math.abs(ae)+Math.abs(oe))*a+(Te+Ee)*8;this.temp+=(62+pt*9+a*.35-25*this.wet-this.temp)*e*.06;let F=fv[this.ty],mt=a*e/n.len*.88/this.life*(this.wearK??1)*(.5+.5*Math.min(4,pt/2.6))*(F.rain?1+2.4*Math.max(0,1-this.wet/.22):1-.35*this.wet),ht=G(ut/45,-1,1)*.45,I=fe*.3;if(mt>0){x[0]+=mt*(1-ht+I+Te*4),x[1]+=mt*(1+ht+I+Te*4),x[2]+=mt*(1-ht+de*.1+Ee*4),x[3]+=mt*(1+ht+de*.1+Ee*4);for(let t=0;t<4;t++)x[t]>=1&&(x[t]=1,!b[t]&&a>30&&Math.random()<e*.12&&(b[t]=1,this.tally()));this.wear=(x[0]+x[1]+x[2]+x[3])/4}this.walls(e)}walls(){let e=this.T,t=this.p;e.project(this.x,this.z,t.i,t),this.scrape*=.9;let n=t.d>0?e.L:e.R,r=e.pit,i=e.rel(t.s),a=e.at(n.w,t)-1.15,o=Math.sign(t.d);i>r.in0&&i<r.out1?i<r.wall0||i>r.wall1?(this.lane=+(t.d<-12.6),t.d<0&&(a=r.outer(i)-1.15)):this.lane&&(-t.d<r.inner?(o=1,a=-r.inner):(o=-1,a=r.outer(i)-1.15)):this.lane=0;let s=t.d*o-a;if(s<=0)return;let c=-t.tz*o,l=t.tx*o;this.x+=c*s,this.z+=l*s;let u=this.worldV(),d=u.x*c+u.z*l;if(d<0){let e=-d,n=u.x-d*c,r=u.z-d*l,i=G(1-.012*e-.004,.5,1);n*=i,r*=i,this.setWorldV(n+c*e*.22,r+l*e*.22);let a=Math.atan2(-t.tx,-t.tz)-this.psi;if(a=Math.atan2(Math.sin(a),Math.cos(a)),Math.abs(a)<1.4&&(this.r+=a*Math.min(e,10)*.22),e>2.2){this.hit=Math.max(this.hit,e);let t=Math.sin(this.psi),n=Math.cos(this.psi),r=c*t+l*n,i=c*n-l*t;this.hurt(e,r,i,this.vx>=0?1:-1)}this.scrape=1}t.d=o*a}worldV(){let e=Math.sin(this.psi),t=Math.cos(this.psi);return{x:-e*this.vx-t*this.vy,z:-t*this.vx+e*this.vy}}setWorldV(e,t){let n=Math.sin(this.psi),r=Math.cos(this.psi);this.vx=-n*e-r*t,this.vy=-r*e+n*t}},Cv=[1.75,0,-1.7],wv=.98,Tv={im:0,a:0,b:0,da:!1,db:!1},Ev=e=>e.off*64+(e.dead?32:0)+e.flat[0]+e.flat[1]+e.flat[2]+e.flat[3];function ey(e,t){let n=t.x-e.x,r=t.z-e.z;if(n*n+r*r>34)return 0;let i=0,a,o,s,c,l=Math.sin(e.psi),u=Math.cos(e.psi),d=Math.sin(t.psi),f=Math.cos(t.psi);for(let n of Cv)for(let r of Cv){let p=t.x-d*r-e.x+l*n,m=t.z-f*r-e.z+u*n,h=Math.hypot(p,m),g=2*wv-h;g>i&&(i=g,a=p/(h||1),o=m/(h||1),s=n,c=r)}if(i<=0)return 0;e.x-=a*i/2,e.z-=o*i/2,t.x+=a*i/2,t.z+=o*i/2;let p=e.worldV(),m=t.worldV(),h=(m.x-p.x)*a+(m.z-p.z)*o;if(h>=0)return 0;let g=-h*.62;e.setWorldV(p.x-a*g,p.z-o*g),t.setWorldV(m.x+a*g,m.z+o*g);let _=-u*a+l*o,v=-f*a+d*o;if(e.r=G(e.r-_*g*s*.1,-3,3),t.r=G(t.r+v*g*c*.1,-3,3),-h>2.5){e.hit=Math.max(e.hit,-h),t.hit=Math.max(t.hit,-h);let n=-h*.8,r=Ev(e),i=Ev(t);e.hurt(n,-(l*a+u*o),-(u*a-l*o),s),t.hurt(n,d*a+f*o,f*a-d*o,c),Tv.da=Ev(e)!==r,Tv.db=Ev(t)!==i}return Tv.im=-h,Tv.a=s,Tv.b=c,-h}function ty(e,t=0,n=1){let r=e.line,i=r.M,a=new Float64Array(i),o=K.mu*(1-.3*t)*.965*n,s=.5*K.rho*K.ClA/K.m,c=.5*K.rho*K.CdA/K.m;for(let e=0;e<i;e++){let t=Math.abs(r.k[e])-o*s;a[e]=t>0?Math.min(97,Math.sqrt(o*K.g/t)):97}for(let e=0;e<2;e++){for(let e=i-1;e>=0;e--){let t=a[(e+1)%i],n=t*t*Math.abs(r.k[e]),l=o*(K.g+s*t*t),u=.86*Math.sqrt(Math.max(.02,1-(n/l)**2))*l+c*t*t;a[e]=Math.min(a[e],Math.sqrt(t*t+2*u*r.seg[e]))}for(let e=0;e<i;e++){let t=(e+1)%i,n=Math.max(a[e],5),l=n*n*Math.abs(r.k[e]),u=o*(K.g+s*n*n),d=.55*Math.sqrt(Math.max(.05,1-(l/u)**2))*u,f=Math.min(d,68e4/K.m/n)-c*n*n;a[t]=Math.min(a[t],Math.sqrt(Math.max(25,n*n+2*f*r.seg[e])))}}let l=t=>{let n=(t%e.len+e.len)%e.len/r.step,o=Math.floor(n)%i;return a[o]+(a[(o+1)%i]-a[o])*(n-Math.floor(n))},u=0;for(let e=0;e<i;e++)u+=r.seg[e]/a[e];return{v:a,at:l,lap:u}}var ny=80/3.6,ry=e=>e>=5&&e<900,iy=e=>ry(e)?[25,18,15,12,10,8,6,4,2,1]:[8,7,6,5,4,3,2,1],ay=e=>e.used>7||[1,2,4].filter(t=>e.used&t).length>1,oy=e=>(e=G(e,0,1))*e*(3-2*e),sy=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)};function cy(e,t,n,r=0,i={}){return{T:e,set:t,laps:n,wet:r,rain:r,gp:ry(n),vsc:0,lock:-1,on:!0,...i}}function ly(e,t,n){e.used=1<<n,e.stops=0,e.pit={st:0,ty:n,t:0,I:{thr:0,brk:0,raw:0,ers:!1}},e.car.fit(n),e.car.temp=84,e.car.life=vv(n,t.laps),e.car.wet=t.wet}var uy=[[[0,0,0],[.26,0,.15],[.34,.22,.6],[.46,.6,.85],[.7,.92,1],[1,.85,.7]],[[0,.6,.55],[.18,.55,.3],[.34,.38,0],[.52,.12,0],[.66,0,0],[1,0,0]],[[0,0,0],[.18,0,.2],[.28,.3,.7],[.42,.58,.7],[.55,.5,.1],[.72,.14,0],[.84,0,0],[1,0,0]]];function dy(e,t){let n=uy[e.seed%3],r=G(t/e.dur+(sy(e.seed)-.5)*.08,0,1),i=0;for(;i<n.length-2&&n[i+1][0]<r;)i++;let a=n[i],o=n[i+1],s=G((r-a[0])/(o[0]-a[0]),0,1);e.wet=a[1]+(o[1]-a[1])*s,e.rain=a[2]+(o[2]-a[2])*s}function fy(e,t){let n=e.car,r=t.laps-e.lap-1;if(r<1)return-1;let i=t.gp&&!ay(e),a=t.wet<.19,o=yv(t.wet,r,t.laps,i&&a&&!pv(n.ty)?n.ty:-1);return n.flat.some(e=>e)||n.fw[0]+n.fw[1]>.75||n.rw>.7||o!==n.ty&&(pv(o)||pv(n.ty))&&gv(o,t.wet)-gv(n.ty,t.wet)>.05||n.wear>.74&&r>=2||i&&a&&(r===1||e.lap>=e.plan||t.vsc>2&&n.wear>.25||n.wear>.66)?o:-1}function py(e,t,n,r,i){let a=e.car,o=r.T,s=o.pit,c=e.pit,l=o.rel(a.p.s),u=Math.max(a.vx,0),d=c.I;if(a.dead||!r.on)return null;if(c.st<2){let e=l>s.in0-2&&l<s.in0+60,t=a.lane&&l>s.wall0&&l<s.lim1;if(c.st===1&&i&&e)c.st=2;else if(t&&l>=s.lim0)c.st=2;else return null;c.over=0,!i&&a.v>23.42222222222222&&l<s.lim0+6&&(c.over=1,c.speed=a.v*3.6)}if(c.st===3)return my(e,t,n,r);let f=s.boxS(e.ti),p;if(p=l<s.lim0?Math.sqrt(ny*ny+50*Math.max(0,s.lim0-l-3)):l<s.lim1?21.87222222222222:r.set.at(a.p.s+u*.1,a.pace())*.9,l<s.lim0&&(p=Math.min(p,r.set.at(a.p.s+u*.1,a.pace())*.95)),c.st===2){let i=f;for(let t of n)if(t!==e&&t.ti===e.ti&&!t.gone&&t.pit&&t.car.lane){let e=o.rel(t.car.p.s);e>l&&e<f+3&&t.car.v<12&&(i=f-8.8)}let s=i-l;if(s<-5)c.st=4;else if(p=Math.min(p,s>.25?Math.sqrt(12*s):0),s<1&&u<1.6&&i===f)return a.vx=a.vy=a.r=0,c.st=3,c.serve=e.pen,c.wing=a.fw[0]+a.fw[1]>.12,c.fix=a.rw>.3||a.fl>.45||Math.max(...a.su)>.3,c.work=2+sy(r.time+e.id)*.8+(sy(r.time*1.7+e.id)<.06?2.4:0)+(c.wing?4.5:0)+(c.fix?5:0),c.t=0,my(e,t,n,r)}for(let t of n){if(t===e||t.gone)continue;let n=o.rel(t.car.p.s)-l;n>0&&n<45&&Math.abs(t.car.p.d-a.p.d)<2.3&&(p=Math.min(p,n<7.4?0:Math.sqrt(t.car.vx*t.car.vx+14*(n-7.4))))}let m=4.5+u*.28,h=a.p.s+m,g=o.pos(h,function(e,t,n){let r=e.pit,i=e.rel(t),a=r.mid(i)/-r.lane,o=e.line.dAt(t),s=o+(r.lane-o)*a;return n!==null&&(s+=(r.box-r.lane)*oy((i-n+27)/23)*(1-oy((i-n-4)/25))),s}(o,h,c.st===2||l>f-1?f:null),c.o||={}),_=g.x-a.x,v=g.z-a.z,y=Math.sin(a.psi),b=Math.cos(a.psi),x=-y*_-b*v,S=-b*_+y*v,C=2*S/Math.max(9,x*x+S*S);d.raw=G(K.L*C+(C*u-a.r)*.05,-.33,.33);let w=p-u;return d.thr=w>0?G(w*.35+(u<3?.12:0),0,1):0,d.brk=w<-.4?G(-w*.22,0,1):0,p===0&&u<1&&(a.vx*=.8,d.brk=1),(l>s.out1-30||!i&&l>s.wall1+40)&&(c.st=0,a.lane=0,e.dr&&(e.dr.off=a.p.d-o.line.dAt(a.p.s))),d}function my(e,t,n,r){let i=e.car,a=e.pit,o=a.I;o.thr=0,o.brk=1,o.raw=0,i.vx=i.vy=i.r=0,a.t+=t;let s=a.t-a.serve;if(i.jack=+(s>0&&s<a.work),s>a.work*.5&&!a.done&&(a.done=1,i.fit(a.ty),i.life=vv(a.ty,r.laps),e.used|=1<<a.ty,e.stops++,a.wing&&(i.fw.fill(0),i.off&=-4),a.fix&&(i.rw=0,i.fl*=.4,i.su.fill(0),i.off&=-5),i.tally()),s>=a.work){let t=r.T.rel(i.p.s);(!n.some(n=>{if(n===e||!n.car.lane||n.gone)return!1;let i=r.T.rel(n.car.p.s)-t;return i>-15&&i<6&&n.car.v>5&&n.car.p.d>-21.6})||s>a.work+2.5)&&(a.st=4,a.done=0,i.jack=0,e.pen-=a.serve,e.served=(e.served||0)+a.serve,a.last=a.t)}return o}var hy=(e,t)=>Math.min(54,e.set.at(t,.9)*.62);function gy(e,t,n){for(let r of t){if(r===e||r.gone||r.out||r.fin||r.car.lane||r.prog-e.prog<n*.6)continue;let t=(r.prog-e.prog)%n;if(t>n-48||t<0)return r}return null}function _y(e,t,n){let{im:r,a:i,b:a}=Tv;if(r<7)return null;let o=i>0&&a<=0?e:a>0&&i<=0?t:null;if(!o)return null;let s=o===e?Tv.db:Tv.da;return!s&&r<9.5||n<1&&!s?null:[o,s?10:5]}var vy=class{constructor(e,t,n,r){this.car=e,this.prof=t,this.skill=n,this.off=0,this.seed=r,this.inp={thr:0,brk:0,raw:0,ers:!1},this.o={},this.stuck=0,this.react=.15+r%1*.25}update(e,t,n,r){let i=this.car,a=i.T,o=i.p,s=Math.max(i.vx,1),c=this.inp,l=0,u=1e9,d=-5.95,f=5.95,p=o.d,m=4+s*.45,h=a.line.dAt(o.s+m),g=this.near||=[];g.length=0;for(let e of n){if(e===t||e.gone)continue;let n=e.car.p.s-o.s;n>a.len/2&&(n-=a.len),n<-a.len/2&&(n+=a.len),n>-7.5&&n<90&&g.push([n,e.car])}for(let[e,t]of g)if(Math.abs(e)<6.4){let e=t.p.d;p>=e?d=Math.max(d,e+2.55):f=Math.min(f,e-2.55)}g.sort((e,t)=>e[0]-t[0]);let _=!1;for(let[e,t]of g)if(e>=6.4){let n=t.p.d,r=s-t.vx;if(e>12+s*.28+Math.max(0,r)*1.6)continue;if(!_&&r>-1.5&&Math.abs(h+this.off-n)<2.7){let e=Math.min(f,5.95)-n,t=n-Math.max(d,-5.95);if(!this.pass){let n=a.k[(o.i+45)%a.N];this.pass=e+(n>.003?1.5:0)>t+(n<-.003?1.5:0)?1:-1}(this.pass>0?e:t)<2.6&&(this.pass=-this.pass),(this.pass>0?e:t)>=2.6&&(l=n+this.pass*2.75-h,this.passT=1.5),_=!0}if(Math.abs(n-p)<2.3||Math.abs(G(h+this.off,d,f)-n)<2.2&&e<16){let n=e-6.6-s*.045;u=Math.min(u,n>0?Math.sqrt(t.vx*t.vx+22*n):t.vx+n*1.2)}}t.blue&&!_&&(l=(h>0?-1:1)*3.2),d>f&&(d=f=G((d+f)/2,-5.95,5.95)),l=G(h+l,d,f)-h;for(let[e,t]of g)e>.8&&e<6.4&&Math.abs(t.p.d-p)<2.5&&(u=Math.min(u,t.vx-1.5-(2.5-Math.abs(t.p.d-p))*6));(this.passT=(this.passT||0)-e)<0&&(this.pass=0),this.off+=G(l-this.off,-(Math.abs(l)>Math.abs(this.off)?5.5:2.6)*e,(Math.abs(l)>Math.abs(this.off)?5.5:2.6)*e);let v=5.5+s*.3,y=o.s+v,b=Math.sin(r*.7+this.seed*9)*.12,x=G(a.line.dAt(y)+this.off+b,-6.05,6.05),S=a.pos(y,x,this.o),C=S.x-i.x,w=S.z-i.z,T=Math.sin(i.psi),E=Math.cos(i.psi),D=-T*C-E*w,ee=-E*C+T*w,O=D*D+ee*ee,k=2*ee/Math.max(O,9),A=s*s*k,te=i.aymax(s),j=K.L*k+G(A/te,-1.05,1.05)*.012+(k*s-i.r)*.07,M=Math.atan2(i.vy-K.b*i.r,s);Math.abs(M)>.09&&(j+=(M-Math.sign(M)*.09)*1.2),c.raw=G(j,-.32,.32);let ne=this.skill*(1-.02*Math.min(1,Math.abs(this.off)/3)),re=i.pace(),ie=Math.abs(o.d)>7.5,N=Math.min(this.prof.at(o.s+s*.06,re),this.prof.at(o.s+s*.16,re)+6)*ne*(1-.1*i.dirty)*(1-.05*i.dmg);i.flat.some(e=>e)&&(N=Math.min(N*.8,45)),t.vcap&&(N=Math.min(N,t.vcap)),t.blue&&(N*=.94),ie&&(N=Math.min(N,32)),r<28&&(N*=.93),N=Math.min(N,u);let ae=N-s;if(c.thr=ae>-.4?G(.45+ae*.45,0,1):0,c.brk=ae<-.9?G((-ae-.5)*.34,0,1):0,Math.abs(i.slipR)>.13&&(c.thr*=.4),c.ers=i.ers>12e5&&Math.abs(a.k[o.i])<.002&&s>40,i.lane||i.dead)this.stuck=0;else if(r>3&&i.v<2.5){if(this.stuck+=e,this.stuck>3.2){this.stuck=0;let e=o.s;i.place(e,G(o.d,-4,4)),i.vx=12}}else this.stuck=0;return c}};function yy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=by(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=by(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function by(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ro(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function xy(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Sy(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function Cy(e,t,n,r={}){let i=new eu(function(e,t,n){let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`),e,t),r}(e,t,n));return i.colorSpace=ht,i.anisotropy=8,r.repeat&&(i.wrapS=i.wrapT=ls),i}function wy(e=512){let t=Sy(7),n=[4,8,16,32,64,128,256].map(n=>{let r=new Float32Array(n*n).map(()=>t());return(t,i)=>{let a=t/e*n,o=i/e*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;l=l*l*(3-2*l),u=u*u*(3-2*u);let d=r[c%n*n+s%n],f=r[c%n*n+(s+1)%n],p=r[(c+1)%n*n+s%n],m=r[(c+1)%n*n+(s+1)%n];return(d+(f-d)*l)*(1-u)+(p+(m-p)*l)*u}}),r=new Uint8Array(e*e*4);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=n.map(e=>e(a,i)),s=(i*e+a)*4;r[s]=255*(o[0]*.5+o[1]*.27+o[2]*.15+o[3]*.08),r[s+1]=255*(o[2]*.45+o[3]*.3+o[4]*.25),r[s+2]=255*(o[4]*.3+o[5]*.4+o[6]*.3),r[s+3]=255*t()}let i=new pc(r,e,e);return i.wrapS=i.wrapT=ls,i.magFilter=s,i.minFilter=l,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function Ty(e,t,{vp:n=``,v:r=``,fp:i=``,color:a=``,rough:o=``,normal:s=``,emissive:c=``}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+n).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+r),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+i).replace(`#include <color_fragment>`,`#include <color_fragment>
`+a).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
`+o).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+s).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+c)},e.customProgramCacheKey=()=>n+r+i+a+o+s+c,e}var Ey=[`#12275c`,`#b3121a`,`#8d979e`,`#e2650f`,`#0c4a34`,`#1b6fd0`,`#26262a`,`#dfe9ef`,`#5b2a9c`,`#123fae`],e2=[];for(let[e,t]of[[1.96,1],[1.96,-1],[-1.64,1],[-1.64,-1]])for(let[n,r]of[[0,1.55],[.75,1.45],[-.75,1.45]])e2.push([e+n,t*r]);e2.push([3.5,0],[-3.1,0],[3.3,1.7]);var t2=class{constructor(e){let t=this.T=e.T,n=t.pit,r=e.scene;this.k=new Float32Array(10);let i=e=>Math.round(e/t.ds),a=(a,o)=>{let s=new U(e.ribbon((e,r)=>{let i=r*t.ds,a=n.outer(i)+.5;return[7.02,7+(a-7)*.33,7+(a-7)*.66,a].map(e=>[-e,.035,0,r*t.ds,99])},i(a),i(o),1,!0),e.roadMat);s.receiveShadow=!0,r.add(s)};a(n.in0-6,n.wall0+4),a(n.wall1-4,n.out1+6);let o=new Su({color:0xe6e6e4,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),s=(n,a,s,c=.16)=>{let l=new U(e.ribbon((e,r)=>{let i=n(r*t.ds);return[[-i,.05],[-(i+c),.05]]},i(a),i(s),1,!0),o);l.receiveShadow=!0,r.add(l)};s(e=>Math.max(7.1,n.mid(e)-3.4),n.in0+40,n.wall0),s(e=>n.mid(e)+3.4,n.in0+20,-385),s(e=>Math.max(7.1,n.mid(e)-3.4),n.wall1,n.out1-40),s(e=>n.mid(e)+3.4,160,n.out1-20);let c=new Su({map:Cy(256,64,(e,t,n)=>{e.fillStyle=`#d9dcde`,e.fillRect(0,0,t,n),e.fillStyle=`#1b2026`,e.fillRect(0,n-18,t,18),e.fillStyle=`#c4161c`,e.fillRect(0,0,t/2,12),e.fillStyle=`#fff`,e.fillRect(t/2,0,t/2,12)},{repeat:1}),roughness:.75,side:2}),l=(a,o)=>{let s=new U(e.ribbon((e,r)=>{let i=n.outer(r*t.ds),a=r*t.ds/5;return[[-i,-.3,a,0],[-i,1.1,a,1],[-(i+.3),1.1,a,1],[-(i+.3),-.6,a,0]]},i(a),i(o),1,!1),c);s.castShadow=s.receiveShadow=!0,r.add(s)};l(n.in0-8,-214),l(134,n.out1+8);let u=(e,n,i,a,o,s,c=0)=>{let l=t.pos(e,n),u=new U(new iu(i,a,o),s);return u.position.set(l.x,l.y+c+a/2,l.z),u.rotation.y=l.psi,u.castShadow=u.receiveShadow=!0,r.add(u),u},d=e=>new Su({color:e,roughness:.7}),f=d(0xf2c200),p=t.R.w[0];u(n.wall0-1.2,-(p+.5),1.6,1.15,3,f),u(n.wall1+1.2,-(p+.5),1.6,1.15,3,f);let m=(e,n,i,a=1.5,o=1.6)=>{let s=t.pos(e,n),c=new U(new lu(a,a),new Su({map:i,transparent:!0,roughness:.6,side:2}));c.position.set(s.x,s.y+o+a/2,s.z),c.rotation.y=s.psi,r.add(c),u(e+.08,n,.08,o+.3,.08,d(5857384),-.2)},h=Cy(128,128,e=>{e.clearRect(0,0,128,128),e.fillStyle=`#c4161c`,e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(64,64,47,0,7),e.fill(),e.fillStyle=`#111`,e.font=`800 62px "Saira Condensed",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`80`,64,68)}),g=Cy(128,128,e=>{e.fillStyle=`#0f62c9`,e.fillRect(0,0,128,128),e.fillStyle=`#fff`,e.font=`800 64px "Saira Condensed",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`PIT`,64,44),e.beginPath(),e.moveTo(26,78),e.lineTo(76,78),e.lineTo(76,66),e.lineTo(106,90),e.lineTo(76,114),e.lineTo(76,102),e.lineTo(26,102),e.fill()});m(n.lim0,-(p+.8),h),m(n.lim0,-(n.outer(n.lim0)+.3),h),m(n.in0+8,-(p-.6),g,2.1),m(n.in0-95,-(p-.6),g,2.1);let _=e=>new Su({map:e,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,depthWrite:!1}),v=(e,n,i,a,o)=>{let s=new lu(i,a);s.rotateX(-Math.PI/2);let c=new U(s,o),l=t.pos(e,n);c.position.set(l.x,l.y+.055,l.z),c.rotation.y=l.psi,c.receiveShadow=!0,c.renderOrder=1,r.add(c)},y=_(Cy(256,32,(e,t,n)=>{e.fillStyle=`#ececea`,e.fillRect(0,0,t,n),e.fillStyle=`#c4161c`;for(let t=0;t<8;t+=2)e.fillRect(t*32,0,32,n)}));v(n.lim0,-(n.inner+3.1),8,.6,y),v(n.lim1,-(n.inner+3.1),8,.6,y);for(let e=0;e<10;e++)v(n.boxS(e),n.box,3.4,7.6,_(Cy(128,256,(t,n,r)=>{t.clearRect(0,0,n,r),t.strokeStyle=`#ececea`,t.lineWidth=6,t.strokeRect(5,5,n-10,r-10),t.fillStyle=Ey[e]===`#26262a`?`#cfa24a`:Ey[e],t.globalAlpha=.85,t.fillRect(12,12,n-24,26),t.fillRect(12,r-38,n-24,26)})));let b=(e,t,n,r,i)=>{let a=new au(i,r,3,8);return a.translate(e,t,n),a},x=yy([b(0,.98,0,.42,.17),b(-.1,.36,.02,.55,.085),b(.1,.36,.02,.55,.085),(()=>{let e=b(0,0,0,.42,.055);return e.rotateX(1.15),e.translate(-.24,1.1,-.22),e})(),(()=>{let e=b(0,0,0,.42,.055);return e.rotateX(1.15),e.translate(.24,1.1,-.22),e})()]),S=new du(.145,12,9);S.translate(0,1.55,0),this.N=e2.length*10,this.im=[new Tc(x,d(0xffffff),this.N),new Tc(S,new Su({color:0xffffff,roughness:.3}),this.N)];let C=new H;for(let e=0;e<this.N;e++)this.im[0].setColorAt(e,C.set(Ey[e/e2.length|0])),this.im[1].setColorAt(e,C.set(e%e2.length===e2.length-1?`#f2c200`:`#eceff1`));for(let e of this.im)e.castShadow=!0,e.frustumCulled=!1,r.add(e);this.o=new pi;for(let e=0;e<10;e++)this.pose(e,0)}pose(e,t){let n=this.T,r=n.pit,i=r.boxS(e),a=this.o,o=this.q||={};e2.forEach(([s,c],l)=>{let u=(l-7)*.62,d=-2.75-l%2*.4,f=c>0&&l<12,p=f?s>0?4.4:-4:s,m=f?c:c<0?c-.6:-1.9,h=G(t*2,0,1),g=G(t*2-1,0,1),_=u+(p-u)*h,v=d+(m-d)*h;_+=(s-_)*g,v+=(c-v)*g,n.pos(i+_,r.box+v,o),a.position.set(o.x,o.y+.02,o.z);let y=t>.5?Math.atan2(-(0-v),(Math.abs(s)>3?0:s)-_):-Math.PI/2;a.rotation.set(0,o.psi+(t>.5?-y:Math.PI/2-Math.PI),0);let b=t>.85&&l<12?.74:1;a.scale.set(1,b,1),a.updateMatrix();for(let t of this.im)t.setMatrixAt(e*e2.length+l,a.matrix)});for(let e of this.im)e.instanceMatrix.needsUpdate=!0}update(e,t){let n=this.w||=new Float32Array(10);n.fill(0);for(let e of t)e.car.jack&&!e.gone&&(n[e.ti]=1);for(let t=0;t<10;t++){let r=G(this.k[t]+(n[t]?e*3.4:-e*2.6),0,1);r!==this.k[t]&&(this.k[t]=r,this.pose(t,r))}}},n2=(e,t,n)=>(n=G((n-e)/(t-e),0,1))*n*(3-2*n),r2=[[`HANBIT`,`#0b2a6b`,`#fff`],[`NAMU OIL`,`#0c5c38`,`#ffe26a`],[`VOLTA`,`#111`,`#e8ff3c`],[`MIRINAE`,`#5a1a8a`,`#fff`],[`SORA AIR`,`#e9f2fa`,`#0a5fb4`],[`KESTREL`,`#c4161c`,`#fff`],[`DURU TYRES`,`#f2c200`,`#151515`],[`ONNURI BANK`,`#0e7f8c`,`#fff`],[`PULSAR`,`#151a22`,`#ff6a2b`],[`BADA`,`#e8ecef`,`#c4161c`]],i2={forest:{g:[[.06,.115,.022],[.135,.175,.045],[.19,.175,.075],[.032,.062,.022]],trees:5200,dens:.44,con:.5,hill:1},alpine:{g:[[.05,.098,.028],[.105,.15,.05],[.17,.155,.07],[.03,.056,.03]],trees:7600,dens:.36,con:.12,hill:1.7,peak:430},desert:{g:[[.4,.275,.15],[.52,.375,.215],[.46,.29,.15],[.36,.215,.115]],trees:900,dens:.5,con:9,hill:.75,palm:1},city:{g:[[.055,.092,.03],[.105,.135,.048],[.12,.12,.1],[.04,.052,.034]],trees:700,dens:.42,con:9,hill:.12,city:1}},a2={day:{sun:[.45,.62,.35],sunCol:0xfff1dc,sunI:3.9,hemi:.35,env:.88,fog:0xb9cbdc,fogD:42e-5,expo:1.02,cloud:.46,wet:0,top:[.13,.3,.66],hor:[.62,.75,.88],sunset:0,lamp:0},sunset:{sun:[-.8,.17,.42],sunCol:0xffa860,sunI:3.6,hemi:.28,env:.85,fog:0xd9a988,fogD:55e-5,expo:.98,cloud:.52,wet:0,top:[.14,.22,.46],hor:[.98,.58,.34],sunset:1,lamp:1},night:{sun:[.32,.86,.3],sunCol:0xdfe8ff,sunI:2.1,hemi:.3,env:1,fog:725536,fogD:62e-5,expo:1.12,cloud:.35,wet:0,top:[.006,.01,.026],hor:[.05,.058,.095],sunset:0,lamp:1,night:1},mixed:{sun:[.32,.66,.4],sunCol:0xe9eef2,sunI:1.7,hemi:.45,env:.92,fog:0x9aa6b0,fogD:9e-4,expo:1,cloud:.92,wet:0,sky:.5,top:[.24,.32,.44],hor:[.58,.65,.72],sunset:0,lamp:1},rain:{sun:[.3,.7,.4],sunCol:0xcfd8e2,sunI:.75,hemi:.55,env:.95,fog:9148063,fogD:.0016,expo:1,cloud:1,wet:1,top:[.33,.37,.42],hor:[.55,.59,.63],sunset:0,lamp:1}},o2=`varying vec3 vP; uniform vec3 sunD,top,hor,mA; uniform float cloud,sunset,wet,night; uniform sampler2D nz;
float fb(vec2 p){return texture2D(nz,p).r*.6+texture2D(nz,p*2.3+.3).g*.28+texture2D(nz,p*6.1).b*.12;}
void main(){vec3 d=normalize(vP);float h=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,h),.55));float s=max(dot(d,sunD),0.);
c+=mix(vec3(1.,.9,.7),vec3(1.,.45,.15),sunset)*(pow(s,6.)*.16*(1.+sunset)+pow(s,90.)*.35)*(1.-wet);
if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fb(p*.075+.13);float n2=fb((p+sunD.xz*.5)*.075+.13);float cv=smoothstep(1.02-cloud*.92,1.20-cloud*.66,n*1.55);cv=mix(cv,1.,wet*.55);
vec3 lit=mix(vec3(1.02,1.,.98),vec3(1.25,.72,.48),sunset);vec3 shd=mix(vec3(.60,.66,.74),vec3(.42,.33,.42),sunset);vec3 cc=mix(shd,lit,clamp(.55+(n-n2)*4.5,0.,1.));cc=mix(cc,vec3(.50,.54,.58)*(.75+n*.6),wet);
c=mix(c,cc,cv*smoothstep(.015,.16,d.y)*.92);}
c+=vec3(1.,.93,.8)*smoothstep(.99965,.9999,s)*14.*(1.-wet);
float a=atan(d.x,d.z);float m1=.040+.075*texture2D(nz,vec2(a*.31831*.5,.21)).r+.022*texture2D(nz,vec2(a*1.2732*.5,.6)).g;float m2=.012+.060*texture2D(nz,vec2(a*.63662*.5,.77)).r+.014*texture2D(nz,vec2(a*2.5465*.5,.3)).g;
if(night>.5){c=mix(hor,top,pow(smoothstep(0.,.55,h),.6));vec2 sp=d.xz/(d.y+.35)*46.;vec2 id=floor(sp);float hs=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);float st=smoothstep(.16,.0,length(fract(sp)-.5))*step(.972,hs);c+=vec3(.75,.85,1.)*st*(hs-.97)*26.*smoothstep(.05,.3,d.y);float cl=fb(d.xz/(d.y+.16)*.075+.13);c+=hor*.55*smoothstep(.45,.75,cl)*smoothstep(.02,.2,d.y);}
vec3 fogc=hor*.96;c=mix(c,mix(vec3(.20,.29,.36)*(1.-night*.93),fogc,.62),smoothstep(m1+.0016,m1-.0016,d.y));c=mix(c,mix(mA*(1.-night*.93),fogc,.40),smoothstep(m2+.0016,m2-.0016,d.y));
gl_FragColor=vec4(c,1.);}`;function s2(e,t,n,r){let i=n*.3,a=t+(r()-.5)*40;e.lineCap=`round`,e.clearRect(t-n/2,0,n,n);for(let o=0;o<60;o++){let s=o/60,c=n-s*(n-i),l=a+(t-a)*Math.sin(s*1.57);e.strokeStyle=`hsl(30,${24+r()*8}%,${24+o%2*7+r()*5}%)`,e.lineWidth=19-s*7,e.beginPath(),e.moveTo(l,c),e.lineTo(l,c-8),e.stroke()}for(let n=0;n<21;n++){let a=-Math.PI*(.02+n/20*.96)+(r()-.5)*.2,o=150+r()*60,s=95+r()*80;for(let n=4;n<46;n++){let c=n/46,l=t+Math.cos(a)*o*c,u=i+Math.sin(a)*o*.62*c+s*c*c,d=40*Math.sin(Math.min(1,c*1.25)*Math.PI*.82+.25);for(let t of[-1,1])e.strokeStyle=`hsl(${72+r()*22},${34+r()*12}%,${19+r()*16}%)`,e.lineWidth=3.4,e.beginPath(),e.moveTo(l,u),e.lineTo(l+Math.cos(a)*12+t*d*.28,u+d*.75),e.stroke()}}}var c2=class e{constructor(t,n){this.T=t,this.R=n,this.scene=new Ci,this.noise=e.nz||=wy(),this.th=i2[t.def.theme];let r=e=>({value:new V(...e)}),i=1e9,a=-1e9,o=1e9,s=-1e9;for(let e=0;e<t.N;e++)i=Math.min(i,t.x[e]),a=Math.max(a,t.x[e]),o=Math.min(o,t.z[e]),s=Math.max(s,t.z[e]);this.box={x0:i,x1:a,z0:o,z1:s,cx:(i+a)/2,cz:(o+s)/2},this.u={nz:{value:this.noise},uWet:{value:0},uLine:{value:1},uTime:{value:0},gA:r(this.th.g[0]),gB2:r(this.th.g[1]),gC:r(this.th.g[2]),gD:r(this.th.g[3]),uNight:{value:0},uSt:{value:+!!t.def.street},uSnow:{value:+!!this.th.peak}},this.sky(),this.lights(),this.road(),this.verge(),this.terrain(),this.barriers(),this.stands(),this.pit(),this.trees(),this.props(),this.th.city&&this.city()}sky(){this.skyU={sunD:{value:new V},top:{value:new V},hor:{value:new V},cloud:{value:.4},sunset:{value:0},wet:{value:0},night:{value:0},mA:{value:new V(...this.th.palm?[.36,.24,.15]:[.11,.19,.16])},nz:{value:this.noise}},this.skyScene=new Ci,this.skyScene.add(new U(new du(10,64,48),new bu({side:1,depthWrite:!1,uniforms:this.skyU,vertexShader:`varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:o2}))),this.skyRT=new wp(1024,{type:_,generateMipmaps:!0,minFilter:l}),this.skyCam=new op(.1,100,this.skyRT),this.pm=new wm(this.R)}lights(){this.sun=new ep(0xffffff,3),this.sun.castShadow=!0;let e=this.sun.shadow.camera;e.left=e.bottom=-52,e.right=e.top=52,e.near=1,e.far=420,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-25e-5,this.sun.shadow.normalBias=.035,this.hemi=new cf(0xcfe0f2,4870710,.3),this.scene.add(this.sun,this.sun.target,this.hemi)}setCondition(e){let t=a2[e];this.cond=t,this.condName=e;let n=this.skyU;this.sunDir=new V(...t.sun).normalize(),n.sunD.value.copy(this.sunDir),n.top.value.set(...t.top),n.hor.value.set(...t.hor),n.cloud.value=t.cloud,n.sunset.value=t.sunset,n.wet.value=t.sky??t.wet,n.night.value=t.night||0,this.u.uNight.value=t.night?1:t.lamp?.45:0;let r=this.R.toneMapping;this.R.toneMapping=0,this.skyCam.update(this.R,this.skyScene),this.env?.dispose(),this.env=this.pm.fromCubemap(this.skyRT.texture),this.R.toneMapping=r,this.scene.background=this.skyRT.texture,this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env,this.scene.fog=new Si(t.fog,t.fogD),this.sun.color.set(t.sunCol),this.sun.intensity=t.sunI,this.hemi.intensity=t.hemi,this.u.uWet.value=t.wet,this.R.toneMappingExposure=t.expo;for(let e of this.lamps||[])e.emissiveIntensity=t.lamp?e.userData.on:e.userData.off}setWet(e){this.u.uWet.value=e}follow(e){let t=Math.round(e.x/3)*3,n=Math.round(e.z/3)*3;this.sun.target.position.set(t,e.y,n),this.sun.position.set(t,e.y,n).addScaledVector(this.sunDir,200)}ribbon(e,t=0,n=this.T.N,r=1,i=!1){let a=this.T,o=[],s=[],c=[],l=[],u=0,d=0,f={};for(let i=t;i<=n;i+=r){let t=(i%a.N+a.N)%a.N,n=e(t,i);u=n.length,d++,f.i0=t,f.i=t,f.u=0;for(let[e,r,l,u,d,p]of n)f.d=e,o.push(a.x[t]+a.tz[t]*e,a.height(f,e)+r,a.z[t]-a.tx[t]*e),s.push(l??e,u??i*a.ds,d??0,p??0),c.push(l??0,u??0)}for(let e=0;e<d-1;e++)for(let t=0;t<u-1;t++){let n=e*u+t,r=n+1,a=n+u,o=a+1;i?l.push(n,r,a,r,o,a):l.push(n,a,r,r,a,o)}let p=new xo;return p.setAttribute(`position`,new oo(o,3)),p.setAttribute(`aT`,new oo(s,4)),p.setAttribute(`uv`,new oo(c,2)),p.setIndex(l),p.computeVertexNormals(),p}chunk(e,t,n=14,r={}){let i=this.T,a=Math.ceil(i.N/n/2)*2;for(let n=0;n<i.N;n+=a){let o=new U(e(n,Math.min(i.N,n+a)),t);o.receiveShadow=!0,o.castShadow=!!r.cast,r.order&&(o.renderOrder=r.order),this.scene.add(o)}}road(){let e=this.T,t=this.u;this.roadMat=Ty(new Su({color:0xffffff,roughness:.9,metalness:0}),t,{vp:`attribute vec4 aT; varying vec4 vT; varying vec3 vW;`,v:`vT=aT; vW=(modelMatrix*vec4(position,1.)).xyz;`,fp:`varying vec4 vT; varying vec3 vW; uniform sampler2D nz; uniform float uWet,uLine; float gPud;
float bnd(float x,float a,float b){float w=fwidth(x)*.75+.004;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`,color:`{float d=vT.x,s=vT.y;vec4 n0=texture2D(nz,vW.xz*.011),n1=texture2D(nz,vW.xz*.09),n2=texture2D(nz,vW.xz*.55),n3=texture2D(nz,vW.xz*2.1);
vec3 c=vec3(.098,.099,.104)*(.80+.42*n0.r)*(.84+.32*n1.g)*(.72+.56*n2.b)*(.70+.60*n3.a);
float patchy=step(.60,texture2D(nz,vec2(s*.0021,floor(d/3.5)*.17)).r);c*=1.-.10*patchy;
float seam=bnd(abs(d),.0,.03);c*=1.-.35*seam;
float g=exp(-pow((d-vT.z)/1.75,2.));float st=texture2D(nz,vec2(d*.12,s*.0016)).g;c*=1.-(.42*g*(.6+.8*st));
float side=exp(-pow((abs(d-vT.z)-.82)/.36,2.));c*=1.-.16*side;
float w=bnd(abs(d),${6.68.toFixed(2)},${6.86.toFixed(2)});c=mix(c,vec3(.70,.70,.68)*(.72+.4*n2.b),w*.92);
c*=1.-.45*uWet;gPud=uWet*smoothstep(.40,.62,n0.r*.6+n1.g*.4+g*.05);c*=1.-.35*gPud;diffuseColor.rgb*=c;}`,rough:`{float n=texture2D(nz,vW.xz*.55).b;roughnessFactor=mix(.93-.20*exp(-pow((vT.x-vT.z)/1.75,2.))-.1*n,mix(.38,.055,gPud),uWet);}`,normal:`{float e=.012;vec2 p=vW.xz*.9;float a=texture2D(nz,p).b;vec2 gd=vec2(texture2D(nz,p+vec2(e,0.)).b-a,texture2D(nz,p+vec2(0.,e)).b-a);float k=.55*(1.-.94*gPud)*(1.-.5*uWet)*clamp(1.-length(vViewPosition)/60.,0.,1.);normal=normalize(normal+(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz*k);}`});let n=[-7,-3.5,0,3.5,7];this.chunk((t,r)=>this.ribbon((t,r)=>n.map(n=>[n,0,n,r*e.ds,e.line.dAt(t*e.ds)]),t,r),this.roadMat);let r=e=>new Su({map:e,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,depthWrite:!1}),i=(t,n,r,i,a)=>{let o=new lu(r,i);o.rotateX(-Math.PI/2);let s=new U(o,a),c=e.pos(t,n);return s.position.set(c.x,c.y+.012,c.z),s.rotation.y=c.psi,s.receiveShadow=!0,s.renderOrder=1,this.scene.add(s),s};i(0,0,13.5,.9,r(Cy(1024,64,(e,t,n)=>{for(let t=0;t<64;t++)for(let n=0;n<4;n++)e.fillStyle=(t+n)%2?`#e8e8e6`:`#141414`,e.fillRect(t*16,n*16,16,16)})));let a=r(Cy(128,256,(e,t,n)=>{e.fillStyle=`#ececea`,e.fillRect(4,6,120,9),e.fillRect(4,6,9,150),e.fillRect(115,6,9,150)}));for(let e=0;e<20;e++)i(-12-e*8+1,e%2?-2.8:2.8,2.7,5.6,a);let o=((e,t=`#ececea`)=>r(Cy(512,256,(n,r,i)=>{n.fillStyle=t,n.font=`800 200px "Saira Condensed",Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,r/2,i/2+10)})))(`DRS`);for(let t of e.drs)i(t.on,0,7,7,o),i(t.on-6,0,13,.35,r(Cy(8,8,e=>{e.fillStyle=`#eee`,e.fillRect(0,0,8,8)})))}verge(){let e=this.T,t=this.u;this.vergeMat=Ty(new Su({color:0xffffff,roughness:1}),t,{vp:`attribute vec4 aT; varying vec4 vT; varying vec3 vW;`,v:`vT=aT; vW=(modelMatrix*vec4(position,1.)).xyz;`,fp:`varying vec4 vT; varying vec3 vW; uniform sampler2D nz; uniform float uWet,uSt; uniform vec3 gA,gB2; float gR,gB;
vec3 grassC(vec3 w){vec4 a=texture2D(nz,w.xz*.0043),b=texture2D(nz,w.xz*.041),c=texture2D(nz,w.xz*.33),d=texture2D(nz,w.xz*1.7);vec3 g=mix(gA,gB2,clamp(a.r*1.1+b.g*.55-.35,0.,1.));g*=.55+.55*c.b+.38*d.a;return g;}
float bn(float x,float a,float b){float w=fwidth(x)*.75+.004;return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`,color:`{float e=vT.x,s=vT.y,kb=vT.z,ty=vT.w;vec4 n1=texture2D(nz,vW.xz*.09),n2=texture2D(nz,vW.xz*.55),n3=texture2D(nz,vW.xz*2.3);
vec3 gr=grassC(vW);gr*=.90+.20*smoothstep(-.1,.1,sin(e*.72));vec3 tar=vec3(.120,.120,.124)*(.7+.35*n1.g)*(.7+.5*n2.b);vec3 grv=vec3(.42,.355,.26)*(.55+.55*n2.b)*(.55+.75*n3.a)*(.85+.3*n1.g);
float isG=smoothstep(.35,.65,1.-abs(ty-1.)+(n1.g-.5)*.4)*smoothstep(2.4,2.9,e+(n2.b-.5)*.9);float isT=smoothstep(1.35,1.65,ty);
vec3 c=gr;gR=1.;gB=1.;c=mix(c,grv,isG);c=mix(c,tar,isT);gR=mix(gR,.9,isT);
float str=isT*(1.-uSt)*bn(e,1.5,2.5);c=mix(c,vec3(.05,.20,.36)*(.7+.5*n2.b),str*.85);
float worn=smoothstep(.55,.0,e)*(1.-isT)*(1.-step(.5,kb));c=mix(c,vec3(.17,.135,.085)*(.6+.7*n2.b),worn*.75);
float K=step(.5,kb)*(1.-smoothstep(1.28,1.33,e));float q=fract(s/3.);float w=fwidth(s/3.)*1.2+.003;float rw=smoothstep(.5-w,.5+w,q)*(1.-smoothstep(1.-w,1.,q));vec3 kc=mix(vec3(.60,.022,.022),vec3(.74,.73,.70),rw);kc*=.70+.42*n2.b;kc=mix(kc,vec3(.06),(.30*n1.g+.20*smoothstep(.75,.15,e))*.8);
c=mix(c,kc,K);gR=mix(gR,.55,K);gB=1.-K;c*=1.-.38*uWet;diffuseColor.rgb*=c;}`,rough:`roughnessFactor=mix(gR,min(gR,.42),uWet*(.35+.65*max(1.-gB,smoothstep(1.35,1.65,vT.w))));`,normal:`{float e=.01;vec2 p=vW.xz*1.3;float a=texture2D(nz,p).b;vec2 gd=vec2(texture2D(nz,p+vec2(e,0.)).b-a,texture2D(nz,p+vec2(0.,e)).b-a);normal=normalize(normal+(viewMatrix*vec4(gd.x,0.,gd.y,0.)).xyz*2.4*gB*clamp(1.-length(vViewPosition)/70.,0.,1.));}`});for(let t of[1,-1]){let n=t>0?e.L:e.R;this.chunk((r,i)=>this.ribbon((r,i)=>{let a=n.w[r]-7,o=n.kerb[r],s=n.type[r],c=i*e.ds;return[0,.3,.7,1.05,1.32,2.6,Math.max(2.8,a*.5),Math.max(3,a),a+4,a+7].map((e,n)=>[t*(7+e),n===9?-5:0,e,c,o,s])},r,i,1,t<0),this.vergeMat)}}initHeight(){let e=this.T,t=[];for(let n=0;n<e.N;n+=9)t.push([e.x[n],e.z[n],e.y[n],n]);this.hp=t;let n=this.noise.image.data,r=(e,t,r)=>{e=(e%1+1)%1*512,t=(t%1+1)%1*512;let i=e|0,a=t|0,o=e-i,s=t-a,c=(e,t)=>n[(t%512*512+e%512)*4+r]/255;return(c(i,a)*(1-o)+c(i+1,a)*o)*(1-s)+(c(i,a+1)*(1-o)+c(i+1,a+1)*o)*s};this.nf=r,this.ground=(n,i)=>{let a=0,o=0,s=1e18,c=0;for(let e of t){let t=(e[0]-n)**2+(e[1]-i)**2,r=1/(t*t+1e4);a+=r*e[2],o+=r,t<s&&(s=t,c=e[3])}let l=Math.sqrt(s),u=n-e.x[c],d=i-e.z[c],f=u*e.tz[c]-d*e.tx[c]>0,p=(f?e.L:e.R).w[c],m=!f&&i>0&&i<75&&n>-430&&n<465,h=1-n2(p+1,p+22,l),g=a/o;if(g=g*(1-h)+e.y[c]*h,g+=this.th.hill*(n2(45,260,l)*(r(n*.0011,i*.0011,0)-.45)*30+n2(260,1100,l)*(20+90*r(n*6e-4+.4,i*6e-4,0))),this.th.peak){let e=1-Math.abs(r(n*85e-5+.13,i*85e-5+.4,0)*2-1),t=r(n*.0042,i*.0042,1)-.5;g+=n2(300,1150,l)*this.th.peak*(.22+e*e*.85+t*.34)}return this.th.palm&&(g+=n2(40,160,l)*Math.abs(r(n*.0032,i*.0018,1)-.5)*26),this.th.city&&(g-=n2(75,120,-i)*16),{h:g-.3-1.6*(m?1:h),d:l,bw:p,mi:c,left:f,pit:m}}}terrain(){this.initHeight();let e=this.box.cx,t=this.box.cz,n=new lu(3600,3600,190,190);n.rotateX(-Math.PI/2),n.translate(e,0,t);let r=n.attributes.position;for(let e=0;e<r.count;e++)r.setY(e,this.ground(r.getX(e),r.getZ(e)).h);n.computeVertexNormals();let i=new U(n,Ty(new Su({roughness:1}),this.u,{vp:`varying vec3 vW;`,v:`vW=position;`,fp:`varying vec3 vW;uniform sampler2D nz;uniform float uWet,uSnow;uniform vec3 gA,gB2,gC,gD;`,color:`{vec4 a=texture2D(nz,vW.xz*.0043),b=texture2D(nz,vW.xz*.041),c=texture2D(nz,vW.xz*.33),d=texture2D(nz,vW.xz*1.7),l=texture2D(nz,vW.xz*.0011);vec3 g=mix(gA,gB2,clamp(a.r*1.1+b.g*.55-.35,0.,1.));g=mix(g,gC,smoothstep(.52,.75,l.r+a.g*.12)*.6);g*=.55+.55*c.b+.38*d.a;g=mix(g,gD*(.6+b.g),smoothstep(26.,60.,vW.y+30.*(b.g-.5)));if(uSnow>.5){vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float up=abs(fn.y),hh=vW.y+70.*(b.g-.5)+40.*(a.r-.5);g=mix(g,vec3(.17,.165,.16)*(.55+.9*b.r),smoothstep(110.,190.,hh)*(1.-.4*smoothstep(.8,.95,up)));g=mix(g,vec3(.80,.84,.90),smoothstep(205.,265.,hh)*smoothstep(.52,.74,up+.12*b.b));}diffuseColor.rgb*=g*(1.-.3*uWet);}`}));i.receiveShadow=!0,this.scene.add(i)}barriers(){let e=this.T,t=Cy(4096,128,(e,t,n)=>{let r=t/r2.length;r2.forEach(([t,i,a],o)=>{e.fillStyle=i,e.fillRect(o*r,0,r+1,n),e.fillStyle=a,e.font=`800 ${t.length>8?62:84}px "Saira Condensed",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,(o+.5)*r,n/2+5),e.fillStyle=`rgba(0,0,0,.35)`,e.fillRect(o*r,0,3,n)});let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`rgba(255,255,255,.12)`),i.addColorStop(1,`rgba(0,0,0,.42)`),e.fillStyle=i,e.fillRect(0,0,t,n)},{repeat:1}),n=Cy(256,128,(e,t,n)=>{for(let t=0;t<4;t++)e.fillStyle=t%2?`#c9ced2`:`#aab2b8`,e.fillRect(t*64,0,64,n),e.fillStyle=`rgba(0,0,0,.45)`,e.fillRect(t*64,0,4,n);e.fillStyle=`#b01b20`,e.fillRect(0,44,t,40),e.fillStyle=`rgba(0,0,0,.35)`,e.fillRect(0,42,t,3),e.fillRect(0,84,t,3);for(let r=0;r<260;r++)e.fillStyle=`rgba(20,20,20,${Math.random()*.16})`,e.fillRect(Math.random()*t,Math.random()*n,Math.random()*40,2)},{repeat:1}),r=Cy(256,128,(e,t,n)=>{for(let n=0;n<3;n++){let r=n*43,i=e.createLinearGradient(0,r,0,r+43);i.addColorStop(0,`#5d6468`),i.addColorStop(.25,`#c3c9cc`),i.addColorStop(.5,`#7e868a`),i.addColorStop(.75,`#c0c6c9`),i.addColorStop(1,`#4b5155`),e.fillStyle=i,e.fillRect(0,r,t,43)}e.fillStyle=`#5c6266`,e.fillRect(0,0,12,n)},{repeat:1}),i=(e,t=.7,n=0)=>new Su({map:e,roughness:t,metalness:n,side:2}),a=[i(t),i(n),i(r,.5,.5)],o=new Su({map:Cy(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.strokeStyle=`rgba(150,158,164,.95)`,e.lineWidth=1.6;for(let t=-8;t<17;t++)e.beginPath(),e.moveTo(t*16,0),e.lineTo(t*16+128,128),e.moveTo(t*16,0),e.lineTo(t*16-128,128),e.stroke();e.fillStyle=`rgba(120,128,134,1)`,e.fillRect(0,0,t,4),e.fillRect(0,62,t,3)},{repeat:1}),transparent:!0,side:2,depthWrite:!1,roughness:.6,metalness:.3,opacity:.75}),s=[];for(let t of[1,-1]){let n=t>0?e.L:e.R,r=r=>t<0&&e.pit.open(e.rel(r*e.ds))?3:n.type[r]?1:(e.k[r]===0||Math.abs(e.k[r])<.0022)&&Math.floor(r/90)%3!=1?0:2,i=0;for(;i<e.N;){let c=r(i),l=i+1;for(;l<e.N&&r(l)===c&&l-i<160;)l++;if(c===3){i=l;continue}let u=c===1?1.25:1.05,d=[40,6,4][c],f=new U(this.ribbon((r,i)=>{let a=n.w[r],o=t*i*e.ds/d;return[[t*a,-.3,o,0],[t*a,u,o,1],[t*(a+(c===1?.9:.28)),u,o,1],[t*(a+(c===1?.9:.28)),-.6,o,0]]},i,l,1,t>0),a[c]);if(f.castShadow=f.receiveShadow=!0,this.scene.add(f),!(t<0&&this.inPit(i*e.ds))){let r=new U(this.ribbon((r,i)=>{let a=n.w[r]+.5,o=i*e.ds/1.6;return[[t*a,u-.1,o,0],[t*a,3.6,o,1.6],[t*(a-.45),4.2,o,2]]},i,l,1),o);r.renderOrder=3,this.scene.add(r);for(let r=i-i%4;r<l;r+=4){let i=e.pos(r*e.ds,t*(n.w[r]+.56));s.push([i.x,i.y+1.9,i.z,i.psi])}}i=l}}let c=new Tc(new iu(.09,4.2,.09),new Su({color:9081238,roughness:.5,metalness:.6}),s.length),l=new pi;s.forEach((e,t)=>{l.position.set(e[0],e[1],e[2]),l.rotation.y=e[3],l.updateMatrix(),c.setMatrixAt(t,l.matrix)}),c.castShadow=!1,this.scene.add(c)}inPit(e){let t=this.T.len;return(e=(e%t+t)%t)<325||e>t-500}stands(){let e=this.T,t=Sy(5),n=new Su({map:Cy(2048,128,(e,n,r)=>{e.clearRect(0,0,n,r);let i=[`#c8cdd2`,`#e9e9e6`,`#b8262b`,`#1d3f86`,`#20242b`,`#d98a1d`,`#2f6f4a`,`#8d2f5e`,`#5d6b79`,`#e3c43c`,`#111418`,`#7ea6c9`],a=[`#e0b08c`,`#c98f68`,`#f0c8a6`,`#8c5a3c`];for(let r=6;r<n;r+=27+t()*9){if(t()<.1)continue;let n=30+t()*14,o=i[t()*i.length|0];e.fillStyle=o,e.beginPath(),e.roundRect(r-13,n+20,27,90,9),e.fill(),t()<.25&&(e.strokeStyle=o,e.lineWidth=8,e.beginPath(),e.moveTo(r-8,n+34),e.lineTo(r-13-t()*6,n-14),e.moveTo(r+9,n+34),e.lineTo(r+14+t()*6,n-14),e.stroke()),e.fillStyle=a[t()*4|0],e.beginPath(),e.ellipse(r,n+9,8,10.5,0,0,7),e.fill(),e.fillStyle=t()<.4?i[t()*i.length|0]:`#241a14`,e.beginPath(),e.ellipse(r,n+4,8.6,7.5,0,Math.PI,0),e.fill()}},{repeat:1}),alphaTest:.5,roughness:1,side:2});new Su({color:0x9ea3a6,roughness:.9});let r=new Su({color:0xe4e8ea,roughness:.55,metalness:.1,side:2}),i=new Su({color:5858155,roughness:.5,metalness:.5}),a=[1916806,0xb8262b,2830648].map(e=>new Su({color:e,roughness:.8,side:2}));this.standZones=[];let o=0,s=(s,c,l,u,d,f)=>{let p=l>0?e.L:e.R,m=Math.round(s/e.ds),h=Math.round(c/e.ds);this.standZones.push([m,h,l,d+u*.85+14]);let g=0;for(let t=m;t<=h;t++)g=Math.max(g,p.w[(t%e.N+e.N)%e.N]);let _=(e,t,n,r)=>[l*(g+d+e),t,n,r],v=new U(this.ribbon(e=>{let t=[_(0,-2,0,0),_(0,1.4,0,1)];for(let e=0;e<u;e++)t.push(_(e*.85,1.4+e*.46,0,0),_((e+1)*.85,1.4+e*.46,0,0));return t.push(_(u*.85,1.4+u*.46+1,0,0),_(u*.85+.3,-4,0,0)),t},m,h,2,l<0),a[o++%3]);v.material.side=2,v.castShadow=v.receiveShadow=!0,this.scene.add(v);let y=[];for(let n=0;n<u;n++){let r=t();y.push(this.ribbon((t,i)=>{let a=i*e.ds/36+r;return[_(n*.85+.42,1.4+n*.46-.06,a,0),_(n*.85+.5,1.4+n*.46+1.18,a,1)]},m,h,4,l<0))}let b=new U(yy(y),n);if(b.receiveShadow=!0,this.scene.add(b),f){let t=1.4+u*.46+4.2,n=new U(this.ribbon((e,n)=>[_(-1.5,t+1.6,0,0),_(u*.85+1,t,0,0),_(u*.85+1,t-.35,0,0),_(-1.5,t+1.15,0,0),_(-1.5,t+1.6,0,0)],m,h,2,l<0),r);n.castShadow=!0,this.scene.add(n);let a=[],o=new pi;for(let n=m;n<=h;n+=9){let r=e.pos(n*e.ds,l*(g+d+u*.85+.2));a.push([r.x,r.y+t/2,r.z,r.psi])}let s=new Tc(new iu(.35,t+1,.5),i,a.length);a.forEach((e,t)=>{o.position.set(...e.slice(0,3)),o.rotation.y=e[3],o.updateMatrix(),s.setMatrixAt(t,o.matrix)}),this.scene.add(s)}},c=e.corners.map(e=>e.s);if(s(-420,-130,1,22,3,1),s(-120,130,1,26,3,1),s(140,330,1,18,3,1),e.def.stands){let t=[];e.def.stands.forEach((n,r)=>{let i=e.corners[n],a=e.k[i.i]>0?-1:1;e.near[i.i]<150||t.some(e=>Math.abs(e-i.s)<190)||(t.push(i.s),s(i.s-62,i.s+48,a,12+r%3*3,3,r%2))})}else s(c[0]-90,c[0]+45,1,14,3,0),s(c[1]-25,c[1]+70,-1,12,3,0),s(c[4]-60,c[4]+60,1,14,3,1),s(c[7]-130,c[7]-20,1,16,3,1),s(c[8]-40,c[8]+60,-1,12,3,0),s(c[11]-50,c[11]+50,-1,10,3,0),s(c[13]-60,c[13]+50,1,14,3,1),s(c[15]-60,c[15]+70,1,18,3,1)}pit(){let e=this.T;this.u,this.teamCols,this.lamps=[];let t=(t,n,r,i,a,o,s=0,c=!0)=>{let l=e.pos(t,n),u=new U(new iu(r,i,a),o);return u.position.set(l.x,l.y+s+i/2,l.z),u.rotation.y=l.psi,u.castShadow=c,u.receiveShadow=!0,this.scene.add(u),u},n=new U(this.ribbon((t,n)=>[[-11.8,.02,0,n*e.ds,99],[-17.5,.02,0,n*e.ds,99],[-54.5,.02,0,n*e.ds,99]],-190,160,2,!0),this.roadMat);n.receiveShadow=!0,this.scene.add(n);let r=new Su({color:0xdedede,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3});for(let e of[15.7,21]){let t=new U(this.ribbon(()=>[[-e,.035],[-(e+.15),.035]],-188,158,2,!0),r);t.receiveShadow=!0,this.scene.add(t)}let i=[`TAEGEUK`,`SCARLATTI`,`ARGENT`,`TANGERINE`,`VERDANT`,`AZUR`,`NOCTURNE`,`GLACIER`,`VIOLETTA`,`COBALT`],a=[`#12275c`,`#b3121a`,`#8d979e`,`#e2650f`,`#0c4a34`,`#1b6fd0`,`#17171a`,`#dfe9ef`,`#5b2a9c`,`#123fae`],o=e=>(t,n,r)=>{t.fillStyle=e?`#000`:`#d5d9dc`,t.fillRect(0,0,n,r);let o=n/10;for(let n=0;n<10;n++)for(let i=0;i<2;i++){let s=n*o+i*o/2+14,c=o/2-28,l=t.createLinearGradient(0,r-172,0,r);l.addColorStop(0,e?`#cfd8e0`:`#f2f5f7`),l.addColorStop(.35,e?`#59626b`:`#8b949b`),l.addColorStop(1,e?`#14171a`:`#3b4146`),t.fillStyle=l,t.fillRect(s,r-168,c,168),t.fillStyle=e?`#0a0a0a`:`#22262a`;for(let e=0;e<5;e++)t.fillRect(s+12+e*c/5,r-90-e%2*24,c/5-16,90+e%2*24);t.fillStyle=e?`#000`:a[n],t.fillRect(s,r-168,7,168),t.fillRect(s+c-7,r-168,7,168)}for(let n=0;n<10;n++)t.fillStyle=e?`#000`:a[n],t.fillRect(n*o+6,r-228,o-12,54),t.fillStyle=e?`#667`:n===7?`#123`:`#fff`,t.font=`800 40px "Saira Condensed",Arial`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(i[n],(n+.5)*o,r-199);for(let r=0;r<2;r++){let i=40+r*122;t.fillStyle=e?`#201c14`:`#2a3a48`,t.fillRect(0,i,n,88);for(let r=0;r<160;r++){let a=r*n/160;e?r*7919%13<7&&(t.fillStyle=`rgba(255,214,150,.75)`,t.fillRect(a+2,i,n/160-4,88)):(t.fillStyle=`rgba(170,205,230,${.1+.22*(r*37%11/11)})`,t.fillRect(a+2,i,n/160-4,88),t.fillStyle=`#e4e8ea`,t.fillRect(a,i,2,88))}}},s=new Su({map:Cy(4096,512,o(0)),emissiveMap:Cy(4096,512,o(1)),emissive:0xffffff,roughness:.45,metalness:.05});s.userData={on:1.4,off:.04},this.lamps.push(s);let c=new Su({color:0xc9ced1,roughness:.8}),l=e.pos(-40,-28.5),u=new U(new lu(340,13),s);u.position.set(l.x,6.5,l.z-.02),u.rotation.y=l.psi-Math.PI/2+Math.PI,new V(0,0,1).applyEuler(u.rotation).z>0&&(u.rotation.y+=Math.PI),u.receiveShadow=!0,this.scene.add(u),t(-40,-36.5,15.8,13,340,c),t(-40,-34,17,.5,344,new Su({color:0xf0f2f3,roughness:.5}),13),t(-40,-25.9,5,.22,340,c,4.55),t(110,-35.5,13,27,15,new Su({color:3360858,roughness:.12,metalness:.7})),t(110,-35.5,16,1,18,c,27);for(let e=0;e<10;e++){let n=-210+(e+.5)*340/10;t(n,-13.4,1.5,2.3,5.5,new Su({color:a[e],roughness:.5}),.02),t(n,-13.2,2.4,.12,6,c,2.9)}let d=new Su({color:2369838,roughness:.5,metalness:.6});t(16,9.2,.5,8.2,.5,d,-.3),t(16,-9.2,.5,8.2,.5,d,-.3),t(16,0,18.9,1.1,.7,d,7.2);let f=Cy(1024,96,(t,n,r)=>{t.fillStyle=`#0b2a6b`,t.fillRect(0,0,n,r),t.fillStyle=`#fff`,t.font=`800 64px "Saira Condensed",Arial`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.def.en,n/2,r/2+4)}),p=e.pos(15.63,0),m=new U(new lu(18,1),new Su({map:f,roughness:.6}));m.position.set(p.x,p.y+7.75,p.z),m.rotation.y=p.psi,this.scene.add(m),this.startLights=[];let h=new Su({color:789774,roughness:.7});for(let n=0;n<5;n++){let r=(2-n)*1.5;t(15.8,r,.95,1.75,.35,h,5.45,!1);let i=new Su({color:2425860,emissive:0xff1408,emissiveIntensity:0,roughness:.4});this.startLights.push(i);for(let t=0;t<2;t++){let n=e.pos(15.61,r),a=new U(new ou(.31,24),i);a.position.set(n.x,n.y+5.9+t*.84,n.z),a.rotation.y=n.psi,this.scene.add(a)}}this.crew=new t2(this)}trees(){let e=this.T,t=this.th,n=Sy(11),r=Cy(2048,512,e=>{for(let r=0;r<4;r++){let i=r*512+256,a=r===3;if(e.fillStyle=`#3a2d20`,e.fillRect(i-9,317.44,18,194.56),t.palm){s2(e,i,512,n);continue}let o=[];if(a)for(let e=0;e<2600;e++){let e=n()**.7,t=20+e*440,r=14+e*120*(.75+.25*Math.sin(e*40));o.push([i+(n()-.5)*2*r,t,5+n()*8,e])}else{let e=[];for(let t=0;t<26;t++){let t=n()*6.28,r=Math.sqrt(n())*135;e.push([i+Math.cos(t)*r*1.12,205+Math.sin(t)*r*.98,48+n()*48])}for(let t=0;t<6200;t++){let t=e[n()*e.length|0],r=n()*6.28,i=Math.sqrt(n())*t[2];o.push([t[0]+Math.cos(r)*i,t[1]+Math.sin(r)*i,3.5+n()*6,(Math.sin(r)*i/t[2]+1)/2*.6+(t[1]-60)/300*.4])}}o.sort((e,t)=>t[3]+n()*.5-(e[3]+n()*.5));for(let[t,i,s,c]of o){let o=(a?17:24)+(1-c)*20+n()*9;e.fillStyle=`hsl(${(a?128:[92,84,74][r])+n()*14},${a?26:38}%,${o*.72}%)`,e.beginPath(),e.ellipse(t,i,s,s*.62,n()*3,0,7),e.fill()}}});r.generateMipmaps=!0;let i=[];for(let e=0;e<4;e++){let t=[];for(let n=0;n<3;n++){let r=new lu(1,1);r.translate(0,.5,0),r.rotateY(n*Math.PI/3);let i=r.attributes.uv;for(let t=0;t<4;t++)i.setX(t,(e+.01+i.getX(t)*.98)/4);let a=r.attributes.normal,o=r.attributes.position;for(let e=0;e<4;e++){let t=new V(o.getX(e)*1.1,.55+o.getY(e)*.5,o.getZ(e)*1.1).normalize();a.setXYZ(e,t.x,t.y,t.z)}t.push(r)}i.push(yy(t))}let a=new Su({map:r,alphaTest:.42,side:2,roughness:1});a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;`)},a.customProgramCacheKey=()=>`tree`;let o=[[],[],[],[]],s=0,c=0;for(;c<t.trees&&s++<6e4;){let r=this.box,i=r.x0-600+n()*(r.x1-r.x0+1200),a=r.z0-800+n()*(r.z1-r.z0+1500);if(this.nf(i*.0035,a*.0035,0)<t.dens+n()*.12||t.city&&a<-70)continue;let s=this.ground(i,a);if(s.d<s.bw+13||s.pit)continue;if(s.d<80){let t=e.N;if(this.standZones.some(([e,n,r,i])=>r>0===s.left&&s.d<s.bw+i&&[s.mi,s.mi-t].some(t=>t>e-14&&t<n+14)))continue}let l=this.nf(i*.002+.5,a*.002,0)>t.con&&n()<(t.con<.3?.9:.75)?3:n()*3|0;o[l].push([i,s.h-.4,a,(l===3?11:8.5)+n()*7,n()*6.28,n()]),c++}let l=new pi,u=new H;o.forEach((e,t)=>{let n={};for(let t of e)(n[Math.floor(t[0]/500)+`,`+Math.floor(t[2]/500)]??=[]).push(t);for(let e of Object.values(n)){let n=new Tc(i[t],a,e.length);e.forEach((e,r)=>{l.position.set(e[0],e[1],e[2]),l.rotation.y=e[4],l.scale.set(e[3]*(t===3?.72:1),e[3],e[3]*(t===3?.72:1)),l.updateMatrix(),n.setMatrixAt(r,l.matrix),n.setColorAt(r,u.setHSL(.2+e[5]*.08,.25,.72+e[5]*.25))}),n.computeBoundingSphere(),this.scene.add(n)}})}props(){let e=this.T,t=new Su({color:3817799,roughness:.5,metalness:.6}),n=(n,r,i,a,o,s,c=1)=>{let l=e.pos(n,r),u=new mi,d=new U(new iu(a,o,.12),[t,t,t,t,new Su({map:i,roughness:.7}),t]);d.position.y=s+o/2,d.castShadow=!0,u.add(d);for(let e of[-a*.4,a*.4]){let n=new U(new iu(.1,s+.6,.1),t);n.position.set(e,s/2-.3,-.02),u.add(n)}return u.position.set(l.x,l.y,l.z),u.rotation.y=l.psi,this.scene.add(u),d},r=e=>Cy(128,128,t=>{t.fillStyle=`#f3f3f0`,t.fillRect(0,0,128,128),t.fillStyle=`#111`,t.font=`800 ${e>99?72:92}px "Saira Condensed",Arial`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,64,70)}),i={150:r(150),100:r(100),50:r(50)},a=e.corners.map((e,t)=>t).filter(t=>Math.abs(e.k[e.corners[t].i])>1/95);for(let t of a){let r=e.corners[t],a=e.k[r.i]>0?-1:1,o=t===0?45:38;for(let t of[150,100,50]){let s=r.s-o-t,c=(Math.round(s/e.ds)%e.N+e.N)%e.N,l=(a>0?e.L:e.R).w[c];Math.abs(e.k[c])<.006&&l>12&&n(s,a*Math.min(l-.8,12),i[t],1.1,1.1,.9)}}let o=(n,r)=>{let[i,a,o]=r2[r],s=Cy(1024,128,(e,t,n)=>{e.fillStyle=a,e.fillRect(0,0,t,n),e.fillStyle=o,e.font=`800 104px "Saira Condensed",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(i+`   `+i,t/2,n/2+6)}),c=Math.round(n/e.ds)%e.N,l=e.L.w[c]+1.4,u=e.R.w[c]+1.4,d=l+u,f=e.pos(n,(l-u)/2),p=new mi,m=new U(new iu(d,2.4,1.6),[t,t,t,t,new Su({map:s,roughness:.6}),new Su({map:s,roughness:.6})]);m.position.y=8.2,m.castShadow=!0,p.add(m);for(let e of[-d/2,d/2]){let t=new U(new iu(1.3,11,1.6),m.material[5]);t.material=new Su({color:a,roughness:.6}),t.position.set(e,3.9,0),t.castShadow=!0,p.add(t)}p.position.set(f.x,f.y,f.z),p.rotation.y=f.psi,this.scene.add(p)};{let t=e.def.id===`hanbit`?[[1,110,2],[3,140,4],[7,170,6],[13,130,5]]:[1,.32,.55,.8].map((t,n)=>[Math.round(t*(n?e.corners.length:1)),0,[2,4,6,5][n]]);for(let[n,r,i]of t){let t=e.corners[n%e.corners.length].s+r;if(!r){let n=60;for(;n<260&&Math.abs(e.k[Math.round((t+n)/e.ds)%e.N])>.003;)n+=10;t+=n+25}o(t,i)}}let s=Sy(3);for(let t=420;t<e.len-640;t+=95+s()*90){let r=Math.round(t/e.ds),i=s()<.5?1:-1,a=i>0?e.L:e.R;if(this.standZones.some(([e,t,n])=>n===i&&r>e-20&&r<t+20))continue;let[o,c,l]=r2[s()*10|0],u=Cy(512,128,(e,t,n)=>{e.fillStyle=c,e.fillRect(0,0,t,n),e.fillStyle=l,e.font=`800 ${o.length>8?78:100}px "Saira Condensed",Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(o,t/2,n/2+6)}),d=n(t,i*(a.w[r]+5),u,11,2.75,2.6);d.parent.rotation.y+=i*-.35}let c=new Su({color:0xdfe6ea,emissive:0xfff2d8,emissiveIntensity:.1});c.userData={on:9,off:.1},this.lamps.push(c);let l=[],u=new pi;for(let t=0;t<e.len;t+=178){let n=Math.round(t/e.ds)%e.N,r=Math.floor(t/178)%2?1:-1;if(this.inPit(t)&&r<0||this.standZones.some(([t,i,a])=>a===r&&[n,n-e.N].some(e=>e>t-5&&e<i+5)))continue;let i=e.pos(t,r*((r>0?e.L:e.R).w[n]+8));l.push([i.x,i.y,i.z,i.psi+(r>0?-1:1)*Math.PI/2])}let d=new Tc(new su(.16,.32,26,8),t,l.length),f=new Tc(new iu(4.2,1.5,.4),c,l.length);l.forEach((e,t)=>{u.rotation.set(0,0,0),u.position.set(e[0],e[1]+11.5,e[2]),u.updateMatrix(),d.setMatrixAt(t,u.matrix),u.position.y=e[1]+24.5,u.rotation.set(0,e[3],0),u.updateMatrix(),f.setMatrixAt(t,u.matrix)}),this.scene.add(d,f)}city(){let e=this.T,t=Sy(21),n=[],r=this.box,i=0;for(;n.length<620&&i++<16e3;){let i=r.x0-520+t()*(r.x1-r.x0+1040),a=-66+t()*(r.z1+560),o=16+t()*22,s=16+t()*22,c=this.ground(i,a),l=Math.hypot(o,s)/2;if(c.pit||c.d<c.bw+l+7||a<95+l&&i>-470&&i<470||this.standZones.some(([t,n,r,i])=>r>0===c.left&&c.d<c.bw+i+l+4&&[c.mi,c.mi-e.N].some(e=>e>t-26&&e<n+26))||n.some(e=>Math.hypot(e[0]-i,e[1]-a)<(e[2]+o)*.62+5))continue;let u=Math.min(1,c.d/190);n.push([i,a,o,s,9+t()*20+u*(t()<.28?60+t()*85:10+t()*34),c.h,e.psi[c.mi],t()])}let a=Ty(new Su({roughness:.7,metalness:.05,emissive:0xffffff}),this.u,{vp:`attribute vec4 aB; varying vec3 vL,vN2; varying vec4 vB;`,v:`vL=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vN2=normal; vB=aB;`,fp:`varying vec3 vL,vN2; varying vec4 vB; uniform float uNight; vec3 gE; float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}`,color:`{gE=vec3(0.);vec3 base=mix(mix(vec3(.30,.31,.33),vec3(.42,.38,.33),step(.5,vB.x)),vec3(.16,.21,.27),step(.72,vB.y));vec3 c=base;
if(abs(vN2.y)<.5){float u=abs(vN2.x)>.5?vL.z:vL.x;vec2 g=vec2(3.2,3.5);vec2 p=vec2(u,vL.y)/g+vec2(40.,0.);vec2 id=floor(p),f=fract(p);vec2 aa=fwidth(p)*.75+.001;float lod=smoothstep(.9,.3,max(aa.x,aa.y));float gl=step(.72,vB.y);vec2 lo=mix(vec2(.20,.28),vec2(.04,.10),gl),hi=mix(vec2(.80,.80),vec2(.96,.94),gl);vec2 a=smoothstep(lo-aa,lo+aa,f)*(1.-smoothstep(hi-aa,hi+aa,f));float w=mix(.42,a.x*a.y,lod);
c=mix(base,vec3(.045,.065,.085),w);float on=step(1.-.40-.22*vB.z,h1(id+floor(vB.xz*97.)+vN2.xz*13.));vec3 lc=mix(vec3(1.,.72,.40),vec3(.72,.86,1.),step(.62,h1(id.yy+vB.yz*31.)));float shop=1.-smoothstep(4.2,4.6,vL.y);vec3 sc=.5+.5*cos(6.283*(h1(floor(p.xx*.25)+vB.xy*53.)+vec3(0.,.33,.67)));
gE=uNight*(w*on*lc*.85*mix(.6,1.,h1(id))+shop*step(.35,fract(p.x*.25))*sc*.9);}
else c*=.6;diffuseColor.rgb=c;}`,emissive:`totalEmissiveRadiance=gE;`,rough:`roughnessFactor=mix(roughnessFactor,.25,step(.72,vB.y));`}),o=new iu(1,1,1);o.translate(0,.5,0),o.setAttribute(`aB`,new _c(new Float32Array(n.flatMap(()=>[t(),t(),t(),t()])),4));let s=new Tc(o,a,n.length),c=new pi;n.forEach((e,t)=>{c.position.set(e[0],e[5]-3,e[1]),c.rotation.y=Math.round(e[6]/(Math.PI/2))*Math.PI/2,c.scale.set(e[2],e[4]+3,e[3]),c.updateMatrix(),s.setMatrixAt(t,c.matrix)}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,this.scene.add(s);let l=new U(new lu(4200,1500),Ty(new Su({color:730160,roughness:.16,metalness:.1}),this.u,{vp:`varying vec3 vW;`,v:`vW=(modelMatrix*vec4(position,1.)).xyz;`,fp:`varying vec3 vW;uniform sampler2D nz;uniform float uTime;`,normal:`{vec2 p=vW.xz*.018;float t=uTime*.012;vec4 a=texture2D(nz,p+t),b=texture2D(nz,p*2.7-t*1.7);normal=normalize(normal+(viewMatrix*vec4((a.g+b.g-1.)*.30,0.,(a.r+b.b-1.)*.30,0.)).xyz);}`}));l.rotation.x=-Math.PI/2,l.position.set(0,-4.2,-840),this.scene.add(l)}dispose(){let e=new Set,t=new Set;this.scene.traverse(n=>{n.geometry?.dispose();for(let r of[].concat(n.material||[]))if(!t.has(r)){t.add(r);for(let t of[`map`,`emissiveMap`])r[t]&&e.add(r[t]);r.dispose()}n.isInstancedMesh&&n.dispose()}),e.forEach(e=>e.dispose()),this.env?.dispose(),this.skyRT.dispose(),this.pm.dispose(),this.sun.shadow.map?.dispose()}};function l2(e){let t=new Map,n=new Map,r=e.clone();return u2(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function u2(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)u2(e.children[r],t.children[r],n)}var d2=class extends Ed{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new v2(e)}),this.register(function(e){return new y2(e)}),this.register(function(e){return new b2(e)}),this.register(function(e){return new n4(e)}),this.register(function(e){return new r4(e)}),this.register(function(e){return new i4(e)}),this.register(function(e){return new S2(e)}),this.register(function(e){return new C2(e)}),this.register(function(e){return new w2(e)}),this.register(function(e){return new T2(e)}),this.register(function(e){return new _2(e)}),this.register(function(e){return new E2(e)}),this.register(function(e){return new x2(e)}),this.register(function(e){return new t4(e)}),this.register(function(e){return new e4(e)}),this.register(function(e){return new h2(e)}),this.register(function(e){return new a4(e,m2.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new a4(e,m2.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new o4(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=tp.extractUrlBase(e);a=tp.resolveURL(t,this.path)}else a=tp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new nf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===s4){try{a[m2.KHR_BINARY_GLTF]=new u4(e)}catch(e){r&&r(e);return}i=JSON.parse(a[m2.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new s3(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case m2.KHR_MATERIALS_UNLIT:a[t]=new g2;break;case m2.KHR_DRACO_MESH_COMPRESSION:a[t]=new d4(i,this.dracoLoader);break;case m2.KHR_TEXTURE_TRANSFORM:a[t]=new f4;break;case m2.KHR_MESH_QUANTIZATION:a[t]=new p4;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function f2(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function p2(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var m2={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},h2=class{constructor(e){this.parser=e,this.name=m2.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new H(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],I);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new ep(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new wf(s),o.distance=c;break;case`spot`:o=new Sf(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),t3(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},g2=class{constructor(){this.name=m2.KHR_MATERIALS_UNLIT}getMaterialType(){return us}extendParams(e,t,n){let r=[];e.color=new H(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],I),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},_2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},v2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},y2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},b2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_DISPERSION}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},x2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},S2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_SHEEN}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],I)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},C2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},w2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_VOLUME}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(i[0],i[1],i[2],I),Promise.all(r)}},T2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_IOR}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},E2=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_SPECULAR}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(i[0],i[1],i[2],I),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},e4=class{constructor(e){this.parser=e,this.name=m2.EXT_MATERIALS_BUMP}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},t4=class{constructor(e){this.parser=e,this.name=m2.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return p2(this.parser,e,this.name)===null?null:Cu}extendMaterialParams(e,t){let n=p2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},n4=class{constructor(e){this.parser=e,this.name=m2.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},r4=class{constructor(e){this.parser=e,this.name=m2.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},i4=class{constructor(e){this.parser=e,this.name=m2.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},a4=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},o4=class{constructor(e){this.name=m2.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==_4.TRIANGLES&&e.mode!==_4.TRIANGLE_STRIP&&e.mode!==_4.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new dr,n=new V,a=new hn,s=new V(1,1,1),c=new Tc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new _c(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new xo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new _c(t.array,t.itemSize,t.normalized))}pi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},s4=`glTF`,c4=12,l4={JSON:0x4e4f534a,BIN:5130562},u4=class{constructor(e){this.name=m2.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,c4),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s4)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-c4,i=new DataView(e,c4),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===l4.JSON){let r=new Uint8Array(e,c4+a,t);this.content=n.decode(r)}else if(r===l4.BIN){let n=c4+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},d4=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=m2.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=S4[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=S4[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=v4[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,I,n)})})}},f4=class{constructor(){this.name=m2.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},p4=class{constructor(){this.name=m2.KHR_MESH_QUANTIZATION}},m4=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},h4=new hn,g4=class extends m4{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return h4.fromArray(i).normalize().toArray(i),i}},_4={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},v4={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},y4={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},b4={33071:mu,33648:dp,10497:ls},x4={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},S4={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},C4={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},w4={CUBICSPLINE:void 0,LINEAR:lt,STEP:ct},T4={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function E4(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Su({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function e3(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function t3(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function n3(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function r3(e){let t,n=e.extensions&&e.extensions[m2.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+i3(n.attributes):e.indices+`:`+i3(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+i3(e.targets[n]);return t}function i3(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function a3(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var o3=new dr,s3=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new of(this.options.manager):new rp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return e3(i,a,r),t3(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[m2.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(tp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=x4[r.type],t=v4[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ro(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=x4[r.type],o=v4[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new So(f,u/s),t.cache.add(n,c)),p=new To(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ro(f,a,d);if(r.sparse!==void 0){let t=x4.SCALAR,n=v4[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ro(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=y4[n.magFilter]||1006,t.minFilter=y4[n.minFilter]||1008,t.wrapS=b4[n.wrapS]||1e3,t.wrapT=b4[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ar(e);t.needsUpdate=!0,n(t)}),t.load(tp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),t3(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[m2.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[m2.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[m2.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new yl,is.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new al,is.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Su}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[m2.KHR_MATERIALS_UNLIT]){let e=r[m2.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new H(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],I),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||T4.OPAQUE;if(l===T4.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===T4.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==us&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==us&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==us){let e=i.emissiveFactor;o.emissive=new H().setRGB(e[0],e[1],e[2],I)}return i.emissiveTexture!==void 0&&a!==us&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),t3(n,i),t.associations.set(n,{materials:e}),i.extensions&&e3(r,n,i),n})}createUniqueName(e){let t=yp.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[m2.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return c3(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=r3(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[m2.KHR_DRACO_MESH_COMPRESSION]?i(o):c3(new xo,o,t),o.mode===_4.TRIANGLE_STRIP?e=e.then(e=>xy(e,1)):o.mode===_4.TRIANGLE_FAN&&(e=e.then(e=>xy(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?E4(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===_4.TRIANGLES||u.mode===_4.TRIANGLE_STRIP||u.mode===_4.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new dc(l,f):new U(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===_4.LINES)d=new _l(l,f);else if(u.mode===_4.LINE_STRIP)d=new pl(l,f);else if(u.mode===_4.LINE_LOOP)d=new vl(l,f);else if(u.mode===_4.POINTS)d=new wl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&n3(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),t3(d,i),u.extensions&&e3(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&e3(r,c[0],i),c[0];let l=new mi;i.extensions&&e3(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new bf(mn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Tf(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),t3(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new dr;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new gc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new xd(i,void 0,l);return t3(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,o3)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new fc:t.length>1?new mi:t.length===1?t[0]:new pi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),t3(o,i),i.extensions&&e3(n,o,i),i.matrix!==void 0){let e=new dr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new mi;n.name&&(i.name=r.createUniqueName(n.name)),t3(i,n),n.extensions&&e3(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(l2(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof is||e instanceof ar)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(C4[i.path]===C4.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),C4[i.path]){case C4.weights:c=gd;break;case C4.rotation:c=vd;break;case C4.translation:case C4.scale:c=bd;break;default:c=n.itemSize===1?gd:bd}let u=r.interpolation===void 0?lt:w4[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+C4[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=a3(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof vd?g4:m4)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function c3(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=S4[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Sn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Sn.workingColorSpace}" not supported.`),t3(e,t),function(e,t,n){let r=t.attributes,i=new da;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=a3(v4[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=a3(v4[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new uo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var l3={paint:[`#fff`,.34,.25,0],accent:[`#fff`,.34,.25,1],carbon:[`#17181a`,.42,.35,2],dark:[`#050505`,.95,0,3],metal:[`#8a817a`,.32,1,3],halo:[`#101113`,.4,.4,2],suit:[`#1a1c22`,.9,0,3],accent2:[`#e8b90c`,.5,0,3],mirror:[`#aeb8c2`,.06,1,3],visor:[`#0a0d14`,.06,.9,3],helmet:[`#fff`,.22,.1,4],rainlight:[`#400`,.5,0,5],tyre:[`#0d0d0d`,.86,0,6],rim:[`#6d7076`,.34,.8,3],hub:[`#b9bcc2`,.3,1,3]},u3=null,d3=[1.02,2.548],f3=.74,p3=e=>u3.bodies[e]||=yy([u3.core,...u3.part.filter((t,n)=>!(e>>n&1))]);async function m3(){let e=new d2,[t,n]=await Promise.all([e.loadAsync(`./models/car.glb`),e.loadAsync(`./models/wheels.glb`)]);t.scene.updateMatrixWorld(!0),n.scene.updateMatrixWorld(!0);let r=(e,t,n=0,r=0)=>{let i=[];return e.traverse(e=>{if(!e.isMesh||!t(e.name))return;let a=new xo,o=e.geometry.index?e.geometry.toNonIndexed():e.geometry;a.setAttribute(`position`,o.attributes.position.clone()),a.setAttribute(`normal`,o.attributes.normal.clone()),a.applyMatrix4(e.matrixWorld),a.translate(0,r,n);let s=a.attributes.position.count,[c,l,u,d]=l3[e.material.name]||l3.carbon,f=new H(c),p=new Float32Array(s*3),m=new Float32Array(s*3);for(let e=0;e<s;e++)f.toArray(p,e*3),m[e*3]=l,m[e*3+1]=u,m[e*3+2]=d;a.setAttribute(`aC`,new ro(p,3)),a.setAttribute(`aM`,new ro(m,3)),i.push(a)}),yy(i)},i=[`helmet`,`visor`,`driver`],a=[`steering`,`rwflap`,...i,`headrest`],o=[`fw1`,`fw2`,`fw3`,`fw4`,`fwend`],s=[`rw1`,`rwend`],c=(e,t)=>{let n=e.attributes.position.count,r=e.attributes.position.array,i=[];for(let e=0;e<n;e+=3)Math.sign(r[e*3]+r[e*3+3]+r[e*3+6]||1)===t&&i.push(e,e+1,e+2);let a=new xo;for(let t of[`position`,`normal`,`aC`,`aM`]){let n=e.attributes[t].array,r=new Float32Array(i.length*3);i.forEach((e,t)=>{r[t*3]=n[e*3],r[t*3+1]=n[e*3+1],r[t*3+2]=n[e*3+2]}),a.setAttribute(t,new ro(r,3))}return a};t.scene.getObjectByName(`steering`);let l=new V(0,.6,-.455),u=e=>{let t=new V(e*.43,.715,-.5),n=new V(e*.25,.575,-.42),r=new su(.008,.01,t.distanceTo(n),8).toNonIndexed();r.deleteAttribute(`uv`),r.applyQuaternion(new hn().setFromUnitVectors(new V(0,1,0),t.clone().sub(n).normalize())),r.translate(...t.add(n).multiplyScalar(.5).toArray());let i=r.attributes.position.count,a=new Float32Array(i*3).fill(.01),o=new Float32Array(i*3);for(let e=0;e<i;e++)o.set([.4,.3,2],e*3);return r.setAttribute(`aC`,new ro(a,3)),r.setAttribute(`aM`,new ro(o,3)),r},d=r(t.scene,e=>o.includes(e));u3={core:yy([r(t.scene,e=>![...a,...o,...s].includes(e)),u(1),u(-1),function(){let e=new iu(.05,.05,.2).toNonIndexed();e.deleteAttribute(`uv`),e.translate(0,.945,2.3);let t=e.attributes.position.count;e.setAttribute(`aC`,new ro(new Float32Array(t*3).fill(.02),3));let n=new Float32Array(t*3);for(let e=0;e<t;e++)n.set([.35,.5,3],e*3);return e.setAttribute(`aM`,new ro(n,3)),e}(0)]),bodies:{},part:[c(d,-1),c(d,1),r(t.scene,e=>s.includes(e))],driver:r(t.scene,e=>i.includes(e)||e===`headrest`),flap:r(t.scene,e=>e===`rwflap`,-d3[1],-d3[0]),steer:r(t.scene,e=>e===`steering`,.455,-.6),sp:l,wf:r(n.scene,e=>e.startsWith(`wf_`)),wr:r(n.scene,e=>e.startsWith(`wr_`),-1)},u3.crash=r(t.scene,e=>[...s,`rwflap`].includes(e)),u3.ring=new ou(.345,48),u3.ring.rotateY(Math.PI/2),u3.ringMat=fv.map(e=>new Su({map:((e,t)=>Cy(512,512,(n,r)=>{n.clearRect(0,0,r,r),n.translate(r/2,r/2);let i=r/2,a=(e,t,r)=>{n.strokeStyle=r,n.lineWidth=t,n.beginPath(),n.arc(0,0,e,0,7),n.stroke()};for(let r of[0,Math.PI]){n.strokeStyle=e,n.lineWidth=24,n.beginPath(),n.arc(0,0,i*.8,r+.55,r+Math.PI-.55),n.stroke(),n.fillStyle=`#e9e9e6`,n.font=`800 44px "Saira Condensed",Arial`,n.textAlign=`center`,n.textBaseline=`middle`;let a=t;for(let e=0;e<a.length;e++)n.save(),n.rotate(r+(e-(a.length-1)/2)*.15+Math.PI/2-Math.PI/2),n.translate(0,-i*.8),n.fillText(a[e],0,0),n.restore()}a(i*.97,2,`rgba(120,120,120,.35)`),a(i*.7,2,`rgba(120,120,120,.3)`)}))(e.col,[`SOFT`,`MEDIUM`,`HARD`,`INTER`,`WET`][fv.indexOf(e)]),transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));{let e=new uu(.236,.345,48,1),t=e.attributes.position,n=e.attributes.uv;for(let e=0;e<t.count;e++)n.setXY(e,.5+t.getX(e)/.69,.5+t.getY(e)/.69);e.rotateY(Math.PI/2),u3.ring=e}return u3.blob=new lu(2.5,6.4),u3.blob.rotateX(-Math.PI/2),u3.blobMat=new us({map:Cy(128,256,(e,t,n)=>{e.clearRect(0,0,t,n),e.filter=`blur(13px)`,e.fillStyle=`rgba(0,0,0,.80)`,e.fillRect(24,30,t-48,n-60)}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),u3.wheelMat=h3(null),u3}function h3(e,t,n){let r=e=>new H(e||`#000`),i={c1:{value:r(e?.c1)},c2:{value:r(e?.c2)},c3:{value:r(e?.c3)},pat:{value:e?.pat??0},dec:{value:e?function(e,t,n){return Cy(1024,1024,(r,i)=>{r.clearRect(0,0,i,i);let a=(e=>{let t=new H(e);return t.r*.3+t.g*.6+t.b*.1})(e.c1)>.35?`#10141c`:`#ffffff`,o=`"Saira Condensed",Arial`;r.textAlign=`center`,r.textBaseline=`middle`,r.lineJoin=`round`,r.fillStyle=a,r.font=`800 ${e.sp.length>6?190:230}px ${o}`,r.fillText(e.sp,512,140),r.font=`800 250px ${o}`,r.fillStyle=e.c3,r.strokeStyle=`rgba(0,0,0,.55)`,r.lineWidth=16,r.strokeText(t,250,395),r.fillText(t,250,395),r.fillStyle=`#fff`,r.font=`800 120px ${o}`,r.fillText(n,600,395),r.font=`700 54px ${o}`,r.fillText(`DURU TYRES`,868,395),r.font=`800 330px ${o}`,r.fillStyle=`#fff`,r.strokeStyle=`rgba(0,0,0,.6)`,r.lineWidth=22,r.strokeText(t,256,780),r.fillText(t,256,780),r.fillStyle=`#fff`,r.font=`800 150px ${o}`,r.fillText(e.sp,768,640)})}(e,t,n):null},uRain:{value:0},uDirt:{value:0}},a=new Cu({color:0xffffff,clearcoat:+!!e,clearcoatRoughness:.06,roughness:.4,metalness:.2});a.userData.u=i;let o=!!e;return a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aC,aM;varying vec3 vC,vM,vO,vNo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vC=aC;vM=aM;vO=position;vNo=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vC,vM,vO,vNo;uniform vec3 c1,c2,c3;uniform float pat,uRain,uDirt;uniform sampler2D dec;
float aa(float x){float w=fwidth(x)*.7+1e-4;return smoothstep(-w,w,x);}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{vec3 c=vC;float id=floor(vM.z+.5);${o?`
if(id<1.5){vec3 p=vO;float x=abs(p.x);float a,b;
if(pat<.5){float q=p.y-.34-.30*(p.z-.55)*step(-9.,p.z)+(x-.3)*.18;a=aa(-q+smoothstep(.2,2.4,p.z)*.42-.04);b=aa(.018-abs(-q+smoothstep(.2,2.4,p.z)*.42-.055));if(p.z<-1.35){a=aa(-p.z-2.18);b=aa(.012-abs(-p.z-2.17));}}
else if(pat<1.5){float q=.275+.035*p.z-p.y+.10*smoothstep(-.6,-2.5,p.z)*-1.;a=aa(q);b=aa(.011-abs(q));if(p.y>.62&&p.z>.2){a=aa(p.z-1.05-(p.y-.6)*.9);b=aa(.014-abs(p.z-1.05-(p.y-.6)*.9));}}
else{float wd=.055+.05*smoothstep(-2.4,.2,p.z);a=aa(wd-x)*step(.12,vNo.y);b=aa(.013-abs(x-wd-.022))*step(.12,vNo.y);if(x>.36){float q=p.z*.8-p.y*1.3-.02;a=aa(q-.55);b=max(aa(.022-abs(q-.50)),aa(.012-abs(q-.42)));}}
c=mix(c1,c2,a);c=mix(c,c3,b);if(id>.5){c=mix(c2,c3,aa(.02-abs(p.y-.80))*step(1.9,p.z));if(p.z<-1.9)c=mix(c2,c3,aa(x-.80));}
float sx=sign(p.x);vec3 N=normalize(vNo);vec4 t=vec4(0.);
if(id<.5&&abs(N.x)>.42){if(x>.42&&p.z>-.36&&p.z<1.02&&p.y<.62){vec2 q=vec2((p.z+.36)/1.38,(p.y-.245)/.34);if(sx>0.)q.x=1.-q.x;if(q.y>0.&&q.y<1.)t=texture2D(dec,vec2(q.x,.75+q.y*.25));}
else if(x<.25&&p.z>.42&&p.z<1.75&&p.y>.5){float yy=.725-.10*smoothstep(.5,1.75,p.z);vec2 q=vec2((p.z-.42)/1.33,(p.y-yy)/.28+.5);if(sx>0.)q.x=1.-q.x;if(q.y>0.&&q.y<1.)t=texture2D(dec,vec2(q.x,.5+q.y*.25));}}
if(id<.5&&N.y>.35&&p.z<-1.62&&p.z>-2.02&&x<.125)t=texture2D(dec,vec2(.25-p.x*1.55,.24+(p.z+1.82)*1.1));
if(id<.5&&p.z>-.2&&p.z<.2&&p.y<.2&&N.z>.2&&x<.46&&p.y>-.04)t=texture2D(dec,vec2(.75+p.x*.52,.375+(p.y-.075)*.85));
c=mix(c,t.rgb,t.a);}
if(id>3.5&&id<4.5){vec3 p=vO;c=mix(c1,c2,aa(p.y-.79));c=mix(c,c3,aa(.012-abs(p.y-.79)));c=mix(c,c3,aa(.018-abs(p.x)));}`:``}
if(id>1.5&&id<2.5){vec2 w=vO.xz*170.;vec2 f=fract(w);float k=step(.5,mod(floor(w.x)+floor(w.y),2.));float fade=clamp(1.-length(vViewPosition)/5.,0.,1.);c*=1.+(k-.5)*.55*fade;}
if(id>5.5){float r=length(vO.yz);c*=.8+.5*smoothstep(.352,.36,r);c=mix(c,c*2.0+.01,smoothstep(.350,.358,r)*.6);}
diffuseColor.rgb=mix(c,vec3(.14,.12,.09),uDirt*.5*clamp(1.-vO.y*1.4,0.,1.));}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=vM.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM.y;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
`+(o?`material.clearcoat*=(vM.z<1.5||(vM.z>3.5&&vM.z<4.5))?1.:0.;`:``)).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if(vM.z>4.5&&vM.z<5.5)totalEmissiveRadiance+=vec3(9.,.12,.08)*uRain;`)},a.customProgramCacheKey=()=>`car`+o,a}var g3=new V,_3=new V,v3=new V,y3=new dr,b3=new hn,x3=class{constructor(e,t,n,r){this.root=new mi,this.body=new mi,this.root.add(this.body);let i=this.mat=h3(e,t,n),a=(e,t=i,n=this.body)=>{let r=new U(e,t);return r.castShadow=r.receiveShadow=!0,n.add(r),r};if(this.shell=a(p3(0)),this.mask=0,this.ty=-1,this.driver=a(u3.driver),this.flap=a(u3.flap),this.flap.position.set(0,d3[0],d3[1]),this.steer=a(u3.steer),this.steer.position.copy(u3.sp),this.axis=new V(0,Math.cos(1.2566),Math.sin(1.2566)),this.wheels=[[-.845,-1.8,`wf`],[.845,-1.8,`wf`],[-.797,1.8,`wr`],[.797,1.8,`wr`]].map(([e,t,n],r)=>{let i=new mi;i.position.set(e,.36,t),this.root.add(i);let o=new mi;e<0&&(o.rotation.y=Math.PI),i.add(o);let s=a(u3[n],u3.wheelMat,o),c=new U(u3.ring,u3.ringMat[1]);return c.position.x=(n===`wf`?.152:.202)+.0055,s.add(c),{p:i,w:s,r:c,a:0,left:e<0}}),this.blob=new U(u3.blob,u3.blobMat),this.blob.position.y=.02,this.blob.renderOrder=2,this.root.add(this.blob),this.roll=this.pitch=this.heave=0,this.fl=0,this.hi=r,r){this.mirT=new cr(384,144,{type:_}),this.mirCam=new bf(17,384/144,.3,900);let e=new us({map:this.mirT.texture});this.mir=[-1,1].map(t=>{let n=new lu(.15,.058),r=n.attributes.uv;for(let e=0;e<4;e++)r.setX(e,1-(r.getX(e)*.62+(t>0?0:.38)));let i=new U(n,e);return i.position.set(t*.47,.74,-.4595),i.visible=!1,this.body.add(i),i}),this.lcd=document.createElement(`canvas`),this.lcd.width=256,this.lcd.height=144,this.lt=new eu(this.lcd),this.lt.colorSpace=ht;let t=new U(new lu(.125,.07),new us({map:this.lt,toneMapped:!0}));t.rotation.x=-(Math.PI/2-1.2566),t.position.copy(this.axis).multiplyScalar(.0175),this.steer.add(t),this.leds=[];for(let e=0;e<12;e++){let n=new us({color:1118481}),r=new U(new ou(.0034,10),n);r.rotation.x=t.rotation.x,r.position.set((e-5.5)*.0105,0,0).addScaledVector(this.axis,.0178).addScaledVector(new V(0,Math.sin(1.2566),-Math.cos(1.2566)),.0425),this.steer.add(r),this.leds.push(n)}}}sync(e){if(this.mask!==e.off){let t=this.mask=e.off;this.shell.geometry=p3(t&7),this.flap.visible=!(t&4),this.wheels.forEach((e,n)=>{e.w.visible=!(t>>3+n&1)})}if(this.ty!==e.ty){this.ty=e.ty;for(let t of this.wheels)t.r.material=u3.ringMat[e.ty]}}place(e,t,n,r){this.sync(t);let i=this.o||={},a=Math.sin(t.psi),o=Math.cos(t.psi),s=t.x-a*.16,c=t.z-o*.16;e.project(s,c,t.p.i,i);let l=(t,n)=>{let r=this.q||={};return e.project(s-a*t-o*n,c-o*t+a*n,i.i,r),e.height(r)},u=l(1.8,.84),d=l(1.8,-.84),f=l(-1.8,.8),p=l(-1.8,-.8),m=(u+d+f+p)/4;g3.set(a*3.6,(f+p-u-d)/2,o*3.6).normalize(),v3.set(o*1.64,(d+p-u-f)/2,-a*1.64).normalize(),_3.crossVectors(g3,v3).normalize(),v3.crossVectors(_3,g3),y3.makeBasis(v3,_3,g3),b3.setFromRotationMatrix(y3),this.root.position.set(s,this.yy=(this.yy,m),c),this.root.quaternion.copy(b3);let h=Math.abs(t.vx),g=Math.sin(r*61+s)*.5+Math.sin(r*97)*.5,_=t.surf.some(e=>e===1)?1:t.surf.some(e=>e>1)?1.6:.22,v=G(n*11,0,1);this.pitch+=(G(-t.ax*28e-5,-.006,.012)+g*_*Math.min(h,60)*55e-6-this.pitch)*v,this.roll+=(G(t.ay*42e-5,-.02,.02)-this.roll)*v,this.heave+=(-Math.min(.022,h*h*3e-6)+g*_*Math.min(h,60)*12e-5-this.heave)*v,this.body.rotation.set(-this.pitch,0,-this.roll),this.body.position.y=this.heave,this.fl+=((t.drs?f3:0)-this.fl)*G(n*14,0,1),this.flap.rotation.x=this.fl;let y=t.off>>3;if(this.sg=(this.sg||0)+(+!!y-(this.sg||0))*G(n*9,0,1),y){let e=(y&1||y&4?1:0)-(y&2||y&8?1:0),t=(y&3?1:0)-(y&12?1:0);this.body.rotation.x-=t*.035*this.sg,this.body.rotation.z+=e*.05*this.sg,this.body.position.y-=.055*this.sg}this.lift=t.jack?Math.min(1,(this.lift||0)+n*6):Math.max(0,(this.lift||0)-n*9),this.root.position.y+=.09*this.lift,this.steer.quaternion.setFromAxisAngle(this.axis,t.steer*5.5);for(let e=0;e<4;e++){let r=this.wheels[e],i=t.vx/.36;e>1&&(i*=1+t.spin*.8),t.lock>.3&&e<2&&(i*=1-t.lock),r.a+=i*n,r.w.rotation.x=r.left?r.a:-r.a;let a=t.su[e];r.p.rotation.z=a*.16*(r.left?-1:1),r.p.position.y=t.flat[e]?.315:.36,e<2&&(r.p.rotation.y=t.steer+a*.14*(r.left?1:-1))}}mirrors(e,t){let n=this.mirCam;this.body.updateWorldMatrix(!0,!1),n.position.set(0,.98,2.75).applyMatrix4(this.body.matrixWorld),this.body.getWorldQuaternion(n.quaternion),n.rotateY(Math.PI);let r=e.shadowMap.autoUpdate,i=e.toneMapping;e.shadowMap.autoUpdate=!1,e.toneMapping=0,e.setRenderTarget(this.mirT),e.clear(),e.render(t,n),e.setRenderTarget(null),e.shadowMap.autoUpdate=r,e.toneMapping=i}detail(e){let t=e<45;for(let e of this.wheels)e.r.visible=t;let n=e<220;this.driver.visible=n&&!this.cockpit,this.steer.visible=n,this.blob.visible=n;for(let t of[this.driver,this.steer,this.flap])t.castShadow=e<14;this.shell.castShadow=e<55;for(let t of this.wheels)t.w.castShadow=e<32}display(e,t){let n=this.lcd.getContext(`2d`);n.fillStyle=`#05070a`,n.fillRect(0,0,256,144);let r=`"Saira Condensed",Arial`;n.textBaseline=`middle`,n.textAlign=`center`,n.fillStyle=`#fff`,n.font=`800 92px ${r}`,n.fillText(e.rev?`R`:e.v<.5&&e.thr===0?`N`:e.gear,128,72),n.font=`700 40px ${r}`,n.fillText(Math.round(e.v*3.6),48,40),n.fillStyle=t.dc||`#ddd`,n.font=`700 34px ${r}`,n.fillText(t.delta||``,206,40),n.fillStyle=`#8b98a5`,n.font=`600 22px ${r}`,n.fillText(`L`+t.lap,48,82),n.fillText(`P`+t.pos,206,82),n.fillStyle=`#1c242c`,n.fillRect(10,118,236,16),n.fillStyle=e.ersOn?`#ffe14a`:`#34d17a`,n.fillRect(10,118,236*e.ers/4e6,16),e.drs&&(n.fillStyle=`#25e07b`,n.fillRect(176,96,62,20),n.fillStyle=`#000`,n.font=`800 18px ${r}`,n.fillText(`DRS`,207,107)),this.lt.needsUpdate=!0;let i=G((e.rpm/12e3-.8)/.17,0,1)*12,a=e.rpm>11750&&performance.now()%120<60;this.leds.forEach((e,t)=>e.color.set(t<i&&!a?t<4?2162512:t<8?0xff2818:3824895:1053204))}},S3=new V,C3=new hn,w3=new xr,T3=new dr,E3=new V,e6=e=>(Math.random()-.5)*2*e,t6=new Map,n6=class{constructor(e,t){this.scene=e,this.T=t,this.big=[],this.n=0;let n=this.N=160,r=new fu(.09);r.scale(1,.22,1.5),this.im=new Tc(r,new Su({color:1513499,roughness:.5,metalness:.3}),n),this.im.castShadow=!0,this.im.frustumCulled=!1,this.bits=Array.from({length:n},()=>({t:0,p:new V,v:new V,r:new V,w:new V,s:1})),T3.makeScale(0,0,0);for(let e=0;e<n;e++)this.im.setMatrixAt(e,T3);this.im.visible=!1,e.add(this.im)}part(e,t,n){let r=n<2?u3.part[n]:n===2?u3.crash:n<5?u3.wf:u3.wr,i=n>2,a=i?e.wheels[n-3].w:e.body,o=new U(r,i?e.wheels[n-3].w.material:e.mat),s=new mi,c=i?new V:(t6.has(r)||(r.computeBoundingBox(),t6.set(r,r.boundingBox.getCenter(new V))),t6.get(r));if(o.castShadow=!0,o.position.copy(c).negate(),s.add(o),i){let t=new U(e.wheels[n-3].r.geometry,e.wheels[n-3].r.material);t.position.copy(e.wheels[n-3].r.position),o.add(t)}a.updateWorldMatrix(!0,!1),s.position.copy(c).applyMatrix4(a.matrixWorld),a.getWorldQuaternion(s.quaternion),this.scene.add(s);let l=t.worldV(),u=i?.9:.62;this.big.push({o:s,wheel:i,r:i?.36:.1,v:new V(l.x*u+e6(3),i?3+Math.random()*3:2.5+Math.random()*3.5,l.z*u+e6(3)),w:i?new V(0,0,0):new V(e6(9),e6(7),e6(9)),t:26,q:{},i:t.p.i}),this.big.length>26&&this.scene.remove(this.big.shift().o),this.shards(s.position,l,i?10:22)}shards(e,t,n){this.im.visible=!0;for(let r=0;r<n;r++){let n=this.bits[this.n=(this.n+1)%this.N];n.t=9+Math.random()*8,n.p.copy(e).add(S3.set(e6(.5),Math.random()*.3,e6(.5))),n.v.set(t.x*(.4+Math.random()*.5)+e6(5),1+Math.random()*5,t.z*(.4+Math.random()*.5)+e6(5)),n.r.set(e6(3),e6(3),e6(3)),n.w.set(e6(16),e6(16),e6(16)),n.s=.4+Math.random()*1.1,n.i=-1}}ground(e,t,n,r){return this.T.height(this.T.project(e,t,n,r))}update(e){if(!e)return;let t=this.G||={};for(let t=this.big.length-1;t>=0;t--){let n=this.big[t],r=n.o.position;if((n.t-=e)<=0){this.scene.remove(n.o),this.big.splice(t,1);continue}if(n.rest)continue;n.v.y-=9.8*e,r.addScaledVector(n.v,e);let i=this.ground(r.x,r.z,n.i,n.q)+n.r;n.i=n.q.i;let a=Math.hypot(n.v.x,n.v.z);if(n.wheel&&a>.5)S3.set(n.v.z/a,0,-n.v.x/a),C3.setFromAxisAngle(S3,a/.36*e),n.o.quaternion.premultiply(C3);else{let t=n.w.length();t>.01&&(C3.setFromAxisAngle(S3.copy(n.w).divideScalar(t),t*e),n.o.quaternion.premultiply(C3))}if(r.y<i){r.y=i,n.v.y<0&&(n.v.y*=n.wheel?-.52:-.28);let t=Math.exp(-e*(n.wheel?.5:3.6));n.v.x*=t,n.v.z*=t,n.w.multiplyScalar(Math.exp(-e*7)),a<.4&&Math.abs(n.v.y)<.4&&(n.rest=!0)}let o=this.T,s=(n.q.d>0?o.L:o.R).w[n.q.i]-.4;if(Math.abs(n.q.d)>s&&r.y<i+1){let e=Math.sign(n.q.d),t=-n.q.tz*e,i=n.q.tx*e,a=n.v.x*t+n.v.z*i;a<0&&(n.v.x-=1.5*a*t,n.v.z-=1.5*a*i),r.x+=t*(Math.abs(n.q.d)-s),r.z+=i*(Math.abs(n.q.d)-s)}}if(!this.im.visible)return;let n=0;for(let r=0;r<this.N;r++){let i=this.bits[r];if(!(i.t<=0)){if(i.t-=e,n++,!i.rest||i.i<0){i.v.y-=9.8*e,i.p.addScaledVector(i.v,e);let n=this.ground(i.p.x,i.p.z,i.i,t)+.02;i.i=t.i,i.p.y<n?(i.p.y=n,i.v.y*=-.3,i.v.x*=.8,i.v.z*=.8,i.w.multiplyScalar(.6),i.rest=i.v.lengthSq()<.3):i.rest=!1,i.r.addScaledVector(i.w,e)}T3.compose(i.p,C3.setFromEuler(w3.set(i.r.x,i.r.y,i.r.z)),E3.setScalar(i.t>0?i.s*Math.min(1,i.t):0)),this.im.setMatrixAt(r,T3)}}this.im.instanceMatrix.needsUpdate=!0,n||(this.im.visible=!1)}clear(){for(let e of this.big)this.scene.remove(e.o);this.big=[];for(let e of this.bits)e.t=0;T3.makeScale(0,0,0);for(let e=0;e<this.N;e++)this.im.setMatrixAt(e,T3);this.im.instanceMatrix.needsUpdate=!0,this.im.visible=!1}},r6=class{constructor(e,t,n){this.max=t,this.n=0;let r=this.g=new xo;this.P=new Float32Array(t*3),this.A=new Float32Array(t*4),this.C=new Float32Array(t*3),this.V=new Float32Array(t*3),this.L=new Float32Array(t*4),r.setAttribute(`position`,new ro(this.P,3).setUsage(bt)),r.setAttribute(`aA`,new ro(this.A,4).setUsage(bt)),r.setAttribute(`aC`,new ro(this.C,3).setUsage(bt)),this.mat=new bu({transparent:!0,depthWrite:!1,blending:n?2:1,uniforms:{map:{value:Cy(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,62);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(n?.25:.45,`rgba(255,255,255,${n?.8:.5})`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)})},H:{value:800},amb:{value:1}},vertexShader:`attribute vec4 aA;attribute vec3 aC;varying vec4 vC;varying float vR;uniform float H;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vC=vec4(aC,aA.y*smoothstep(.6,3.5,-m.z));vR=aA.z;gl_PointSize=min(700.,aA.x*H*projectionMatrix[1][1]*.5/max(.1,-m.z));gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform sampler2D map;uniform float amb;varying vec4 vC;varying float vR;void main(){vec2 p=gl_PointCoord-.5;float c=cos(vR),s=sin(vR);p=mat2(c,-s,s,c)*p*vec2(1.,1.15)+.5;float a=texture2D(map,p).a*vC.a;if(a<.004)discard;gl_FragColor=vec4(vC.rgb*amb,a);}`}),this.m=new wl(r,this.mat),this.m.frustumCulled=!1,this.m.renderOrder=10,e.add(this.m),this.add=n}emit(e,t,n,r,i,a,o,s,c,l,u=2){let d=this.n<this.max?this.n++:this.ptr=((this.ptr||0)+1)%this.max;this.P.set([e,t,n],d*3),this.V.set([r,i,a],d*3),this.A.set([o,c,Math.random()*6,0],d*4),this.L.set([s,s,c,u],d*4),this.C.set(l,d*3)}update(e){let{P:t,V:n,A:r,L:i,C:a}=this;for(let o=0;o<this.n;o++){if(i[o*4]-=e,i[o*4]<=0){let e=--this.n;t.copyWithin(o*3,e*3,e*3+3),n.copyWithin(o*3,e*3,e*3+3),a.copyWithin(o*3,e*3,e*3+3),r.copyWithin(o*4,e*4,e*4+4),i.copyWithin(o*4,e*4,e*4+4),o--;continue}let s=i[o*4]/i[o*4+1];for(let r=0;r<3;r++)t[o*3+r]+=n[o*3+r]*e,this.add||(n[o*3+r]*=1-e*1.6);this.add&&(n[o*3+1]-=9.8*e),r[o*4]+=i[o*4+3]*e,r[o*4+1]=i[o*4+2]*(this.add?s:Math.min(1,(1-s)*7)*s)}this.g.setDrawRange(0,this.n);for(let e of[`position`,`aA`,`aC`])this.g.attributes[e].needsUpdate=!0}},i6=class{constructor(e,t){this.debris=new n6(e,t),this.smoke=new r6(e,1400,!1),this.spark=new r6(e,500,!0);let n=this.N=3e3;this.sp=0,this.pos=new Float32Array(n*12),this.al=new Float32Array(n*4);let r=this.sg=new xo;r.setAttribute(`position`,new ro(this.pos,3).setUsage(bt)),r.setAttribute(`al`,new ro(this.al,1).setUsage(bt));let i=new Uint32Array(n*6);for(let e=0;e<n;e++)i.set([0,1,2,1,3,2].map(t=>t+e*4),e*6);r.setIndex(new ro(i,1)),this.sk=new U(r,new bu({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:`attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.012,.012,.013,a);}`})),this.sk.frustumCulled=!1,this.sk.renderOrder=2,e.add(this.sk);let a=new Float32Array(19200),o=new Float32Array(6400);for(let e=0;e<3200;e++){let t=[Math.random(),Math.random(),Math.random()];a.set([...t,...t],e*6),o[e*2+1]=1}let s=new xo;s.setAttribute(`position`,new ro(a,3)),s.setAttribute(`e`,new ro(o,1)),this.ru={t:{value:0},cam:{value:new V},vel:{value:new V},amt:{value:1}},this.rain=new _l(s,new bu({transparent:!0,depthWrite:!1,uniforms:this.ru,vertexShader:`attribute float e;uniform float t,amt;uniform vec3 cam,vel;varying float a;void main(){vec3 B=vec3(34.,18.,34.);vec3 w=vec3(1.5,-15.,.6);vec3 p=mod(position*B+w*t-cam,B)-B*.5+cam;p+=(w-vel)*e*.016;vec4 m=modelViewMatrix*vec4(p,1.);a=amt*(.10+.16*e)*smoothstep(.8,3.,-m.z);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.78,.84,.9,a);}`})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=12,e.add(this.rain)}skid(e,t,n,r,i,a,o,s=.17){if(e.on){let c=t-e.x,l=r-e.z,u=c*c+l*l;if(u<.12)return;if(u<25){let c=this.sp=(this.sp+1)%this.N;this.pos.set([e.x-i*s,e.y,e.z-a*s,e.x+i*s,e.y,e.z+a*s,t-i*s,n,r-a*s,t+i*s,n,r+a*s],c*12),this.al.set([e.a,e.a,o,o],c*4),this.sg.attributes.position.needsUpdate=this.sg.attributes.al.needsUpdate=!0}}e.on=!0,e.x=t,e.y=n,e.z=r,e.a=o}crash(e,t,n){let r=e.worldV(),i=Math.min(60,n*4|0);for(let n=0;n<i;n++)this.spark.emit(e.x+(Math.random()-.5)*2,t+.2+Math.random()*.4,e.z+(Math.random()-.5)*2,r.x*.7+(Math.random()-.5)*12,1+Math.random()*6,r.z*.7+(Math.random()-.5)*12,.03+Math.random()*.04,.3+Math.random()*.6,1,[9,4.6,1.4],0);for(let n=0;n<i/5;n++)this.smoke.emit(e.x+Math.random()-.5,t+.4,e.z+Math.random()-.5,r.x*.3,.8,r.z*.3,.8,1+Math.random(),.3,[.5,.5,.5],3);n>6&&this.debris.shards({x:e.x,y:t+.4,z:e.z},r,Math.min(26,n*1.6|0))}wreck(e,t,n){Math.random()<n*26&&this.smoke.emit(e.x+(Math.random()-.5)*.6,t+.6,e.z+(Math.random()-.5)*.6,.4,1.8+Math.random(),.3,.6,2.4+Math.random()*1.4,.34,[.32,.32,.34],1.5)}clear(){this.debris.clear(),this.al.fill(0),this.sg.attributes.al.needsUpdate=!0,this.smoke.n=this.spark.n=0}car(e,t,n,r,i){let a=r>.12,o=Math.sin(e.psi),s=Math.cos(e.psi),c=e.v,l=t.sk||=[{},{},{},{}],u=t.root.position.y;for(let t=0;t<4;t++){let d=t<2?1.96:-1.64,f=(t&1?-1:1)*.82,p=e.x-o*d-s*f,m=e.z-s*d+o*f,h=e.surf[t],g=t<2?Math.max(e.lock,Math.abs(e.slipF)*7-.85):Math.max(e.spin*1.2-.1,Math.abs(e.slipR)*7-.75),_=u+.015;g>.12&&c>4&&h<2&&!a?(this.skid(l[t],p,_,m,s,-o,Math.min(.62,g*.7)),g>.4&&Math.random()<n*55*i&&this.smoke.emit(p,_+.15,m,-o*e.vx*.25,.7,-s*e.vx*.25,.5,1.1+Math.random(),Math.min(.34,g*.3),[.82,.83,.85],2.4)):l[t].on=!1,(h===2||h===3)&&c>8&&Math.random()<n*(h===3?60:26)*i&&this.smoke.emit(p,_+.12,m,-o*e.vx*.4+Math.random()-.5,1.6+Math.random()*1.4,-s*e.vx*.4+Math.random()-.5,.45,.9+Math.random()*.9,h===3?.5:.28,h===3?[.56,.48,.36]:[.33,.3,.17],2.6),e.off>>3+t&1&&c>5&&Math.random()<n*60&&this.spark.emit(p,_+.04,m,-o*e.vx*.7+Math.random()*4-2,1+Math.random()*3,-Math.cos(e.psi)*e.vx*.7,.03,.5,1,[9,4.6,1.4],0),a&&c>14&&t>1&&Math.random()<n*Math.min(80,+c)*i*Math.min(1,r*1.4)&&this.smoke.emit(p+(Math.random()-.5)*.5,_+.3,m,-o*e.vx*.45+(Math.random()-.5)*2.4,2.2+c*.035,-s*e.vx*.45+(Math.random()-.5)*2.4,.8,.8+Math.random()*.7,Math.min(.21,c*.0036),[.66,.7,.74],4.6)}if(!a&&(c>74&&e.brk<.1&&Math.random()<n*5||e.scrape>.5||e.surf[0]===1&&c>60&&Math.random()<n*4)&&i>.3){let t=e.scrape>.5?3:14;for(let n=0;n<t;n++)this.spark.emit(e.x+o*1.2+(Math.random()-.5)*.5,u+.05,e.z+s*1.2+(Math.random()-.5)*.5,-o*e.vx*(.55+Math.random()*.3)+(Math.random()-.5)*4,1+Math.random()*3.2,-s*e.vx*(.55+Math.random()*.3)+(Math.random()-.5)*4,.022+Math.random()*.03,.25+Math.random()*.5,1,[9,4.6,1.4],0)}}update(e,t,n,r){this.debris.update(e),this.smoke.mat.uniforms.H.value=this.spark.mat.uniforms.H.value=r,this.smoke.update(e),this.spark.update(e),this.ru.t.value+=e,this.ru.cam.value.copy(t),this.ru.vel.value.copy(n)}},a6=class{constructor(){this.on=!1,this.vol=.8}async start(){if(this.on){this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.on=!0;let t=this.master=e.createGain(),n=e.createDynamicsCompressor();t.gain.value=this.vol,n.threshold.value=-14,n.ratio.value=5,t.connect(n).connect(e.destination);let r=this.engine(e,1),i=this.engine(e,0);this.bufs=[r,i];let a=this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);{let e=a.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}this.eng=this.voice(t,!0);let o=(n,r,i)=>{let o=e.createBufferSource();o.buffer=a,o.loop=!0;let s=e.createBiquadFilter();s.type=n,s.frequency.value=r,s.Q.value=i;let c=e.createGain();return c.gain.value=0,o.connect(s).connect(c).connect(t),o.start(0,Math.random()),{b:s,g:c}};this.wind=o(`bandpass`,700,.5),this.tyre=o(`bandpass`,1050,5),this.rum=o(`lowpass`,140,1),this.grav=o(`bandpass`,2300,.6),this.rn=o(`highpass`,2600,.3),this.turbo=e.createOscillator(),this.turbo.type=`sine`,this.tg=e.createGain(),this.tg.gain.value=0,this.turbo.connect(this.tg).connect(t),this.turbo.start(),this.ai=[0,1,2,3].map(()=>this.voice(t,!1))}engine(e,t){let n=e.sampleRate,r=Math.round(n*120/9e3),i=r*72,a=e.createBuffer(1,i,n),o=a.getChannelData(0),s=[1,.86,1.08,.92,1.05,.82],c=t?[[430,260,1],[910,380,.8],[1750,520,.55],[3300,900,.34],[5600,1500,.16]]:[[320,240,1],[700,420,.5],[1500,700,.2]],l=Math.round(n*.012);for(let e=0;e<432;e++){let a=Math.round((e+(e%2?.035:0))*r/6+(Math.random()-.5)*(t?2:7)),u=s[e%6]*(1+(Math.random()-.5)*(t?.12:.45));for(let e=0;e<l;e++){let r=e/n,s=0;for(let[e,t,n]of c)s+=Math.sin(6.2832*e*r)*Math.exp(-t*r)*n;s+=(Math.random()*2-1)*Math.exp(-r*900)*(t?.32:.14),o[(a+e+i)%i]+=s*u}}let u=0;for(let e=0;e<i;e++)o[e]=Math.tanh(o[e]*(t?1.15:.7)),u=Math.max(u,Math.abs(o[e]));for(let e=0;e<i;e++)o[e]/=u;return a}voice(e,t){let n=this.ctx,r=n.createBiquadFilter();r.type=`lowpass`,r.frequency.value=5e3;let i=n.createGain();i.gain.value=0;let a=n.createStereoPanner();r.connect(i).connect(a).connect(e);let o=e=>{let t=n.createBufferSource();t.buffer=e,t.loop=!0;let i=n.createGain();return i.gain.value=0,t.connect(i).connect(r),t.start(0,Math.random()*.4),{s:t,q:i}},s=o(this.bufs[0]),c=t?o(this.bufs[1]):null;return t||(s.q.gain.value=1),{a:s,o:c,f:r,g:i,p:a}}burst(e,t,n,r=`lowpass`){if(!this.on)return;let i=this.ctx,a=i.createBufferSource();a.buffer=this.noise;let o=i.createBiquadFilter();o.type=r,o.frequency.value=e;let s=i.createGain();s.gain.setValueAtTime(n,i.currentTime),s.gain.exponentialRampToValueAtTime(.001,i.currentTime+t),a.connect(o).connect(s).connect(this.master),a.start(0,Math.random()),a.stop(i.currentTime+t)}beep(e,t=.12,n=.12){if(!this.on)return;let r=this.ctx,i=r.createOscillator(),a=r.createGain();i.frequency.value=e,a.gain.setValueAtTime(n,r.currentTime),a.gain.exponentialRampToValueAtTime(.001,r.currentTime+t),i.connect(a).connect(this.master),i.start(),i.stop(r.currentTime+t)}update(e,t,n,r,i){if(!this.on)return;let a=this.ctx.currentTime,o=(e,t,n=.025)=>e.setTargetAtTime(t,a,n),s=e.rpm/9e3,c=e.shift>0?.1:e.thr,l=this.eng;o(l.a.s.playbackRate,s,.012),o(l.o.s.playbackRate,s,.012),o(l.a.q.gain,.18+.82*c,.03),o(l.o.q.gain,.75*(1-c),.03),o(l.f.frequency,(r?2600:3600)+7e3*c*e.rpm/12e3,.04),o(l.g.gain,(.2+.2*c)*(.55+.45*e.rpm/12e3)),o(this.turbo.frequency,2400+e.rpm*.62),o(this.tg.gain,.006+.012*c*e.rpm/12e3);let u=e.v;o(this.wind.g.gain,Math.min(.26,u*u*32e-6)*(r?1.25:1)),o(this.wind.b.frequency,380+u*11);let d=Math.max(Math.abs(e.slipF)-.085,Math.abs(e.slipR)-.085,e.lock*.1,e.spin*.08-.01);o(this.tyre.g.gain,i?0:G(d*4.2,0,.32)*Math.min(1,u/12)),o(this.tyre.b.frequency,820+u*5);let f=e.surf.filter(e=>e===1).length,p=e.surf.filter(e=>e===2||e===3).length;o(this.rum.g.gain,Math.min(1,u/20)*(f*.3+p*.14+.03)*(f?.6+.4*Math.sign(Math.sin(a*u*2)):1),.008),o(this.grav.g.gain,p?.1*Math.min(1,u/25):0),o(this.rn.g.gain,i?.05+u*.0012:0),this.lastG&&this.lastG!==e.gear&&(e.gear>this.lastG?this.burst(900,.07,.3):c<.2&&this.burst(500,.12,.34)),this.lastG=e.gear,this.ai.forEach((e,r)=>{let i=n[r];if(!i){o(e.g.gain,0,.1);return}let a=i.car.worldV(),s=i.car.x-t.x,c=i.car.z-t.z,l=Math.hypot(s,c)||1,u=G(343/(343+((a.x-t.vx)*s+(a.z-t.vz)*c)/l),.6,1.7);o(e.a.s.playbackRate,i.car.rpm/9e3*u,.03),o(e.f.frequency,G(9e3/(1+l*.035),500,8e3)),o(e.g.gain,.26*(.35+.65*i.car.thr)/(1+l*l*.008+l*.05),.04),o(e.p.pan,G((s*t.rx+c*t.rz)/(l+3),-.9,.9))})}quiet(){if(!this.on)return;let e=this.ctx.currentTime;for(let t of[this.eng.g,this.wind.g,this.tyre.g,this.rum.g,this.grav.g,this.rn.g,this.tg,...this.ai.map(e=>e.g)])t.gain.setTargetAtTime(0,e,.06)}},o6=[{id:`TAE`,name:`TAEGEUK RACING`,ko:`태극 레이싱`,c1:`#0d1f4d`,c2:`#e9ecef`,c3:`#d21f2f`,pat:0,sp:`HANBIT`,ui:`#4f7dff`,d:[[`강하준`,`KAN`,7],[`윤서진`,`YUN`,77]],pace:1},{id:`SCA`,name:`SCUDERIA SCARLATTI`,ko:`스칼라티`,c1:`#a50d14`,c2:`#160c0d`,c3:`#f2d21b`,pat:1,sp:`KESTREL`,ui:`#ff3b3f`,d:[[`M. Bellandi`,`BEL`,16],[`T. Arrighi`,`ARR`,5]],pace:.999},{id:`ARG`,name:`ARGENT GP`,ko:`아르젠트`,c1:`#9aa4ab`,c2:`#101416`,c3:`#13c2ad`,pat:0,sp:`PULSAR`,ui:`#2fd9c4`,d:[[`O. Whitlock`,`WHI`,44],[`J. Reinholt`,`REI`,63]],pace:.997},{id:`TAN`,name:`TANGERINE GP`,ko:`탠저린`,c1:`#e8590a`,c2:`#17181a`,c3:`#35b7ea`,pat:2,sp:`VOLTA`,ui:`#ff8a2a`,d:[[`L. Harcourt`,`HAR`,4],[`D. Okoye`,`OKO`,81]],pace:1.001},{id:`VER`,name:`VERDANT F1`,ko:`버던트`,c1:`#06402e`,c2:`#0a1512`,c3:`#c8f02c`,pat:1,sp:`NAMU OIL`,ui:`#2fbf82`,d:[[`R. Castellano`,`CAS`,14],[`S. Lindqvist`,`LIN`,18]],pace:.99},{id:`AZU`,name:`AZUR COMPÉTITION`,ko:`아쥐르`,c1:`#0f62c9`,c2:`#10131a`,c3:`#ff6fae`,pat:0,sp:`SORA AIR`,ui:`#4ea3ff`,d:[[`P. Delacroix`,`DEL`,10],[`E. Marchand`,`MAR`,31]],pace:.988},{id:`NOC`,name:`NOCTURNE`,ko:`녹턴`,c1:`#121215`,c2:`#25252a`,c3:`#cfa24a`,pat:2,sp:`MIRINAE`,ui:`#d9b061`,d:[[`K. Halvorsen`,`HAL`,20],[`N. Petrakis`,`PET`,27]],pace:.985},{id:`GLA`,name:`GLACIER GP`,ko:`글레이셔`,c1:`#e6edf1`,c2:`#1b57a6`,c3:`#e0262d`,pat:0,sp:`BADA`,ui:`#a9d4f5`,d:[[`田中 蓮`,`TAN`,22],[`A. Novak`,`NOV`,3]],pace:.983},{id:`VIO`,name:`VIOLETTA`,ko:`비올레타`,c1:`#4b1f8f`,c2:`#130b22`,c3:`#ffd23a`,pat:1,sp:`ONNURI`,ui:`#a578ff`,d:[[`C. Moreau`,`MOR`,24],[`Z. Qadir`,`QAD`,99]],pace:.98},{id:`COB`,name:`COBALT RACING`,ko:`코발트`,c1:`#0a2fa0`,c2:`#eceff2`,c3:`#58d5ff`,pat:2,sp:`DURU`,ui:`#5b86ff`,d:[[`F. Almeida`,`ALM`,23],[`B. Thorne`,`THO`,2]],pace:.978}],s6=e=>document.querySelector(e),c6=e=>{let t=Math.floor(e/60);return`${t}:${(e-t*60).toFixed(3).padStart(6,`0`)}`},l6=class{constructor(e){this.T=e,this.dash=s6(`#dash`).getContext(`2d`),this.map=s6(`#map`).getContext(`2d`);let t=Math.min(...e.x),n=Math.max(...e.x),r=Math.min(...e.z),i=Math.max(...e.z),a=Math.min(330/(n-t),210/(i-r));this.m=(e,n)=>[15+(e-t)*a,15+(n-r)*a];let o=(t,n)=>{let r=new Path2D;for(let i=t;i<=n;i+=3){let n=(i%e.N+e.N)%e.N,a=this.m(e.x[n],e.z[n]);i===t?r.moveTo(...a):r.lineTo(...a)}return r};this.path=o(0,e.N),this.drsP=e.drs.map(t=>{let n=Math.round(t.on/e.ds),r=Math.round(t.off/e.ds);return r<n&&(r+=e.N),o(n,r)})}reset(e,t,n,r){this.all=e,s6(`#tower`).innerHTML=e.map(()=>`<li><b></b><i></i><span></span><u></u><em></em></li>`).join(``),s6(`#tower`).hidden=n.mode===`tt`,this.rows=[...s6(`#tower`).children].map(e=>({l:e,b:e.children[0],i:e.children[1],s:e.children[2],y:e.children[3],e:e.children[4]})),this.pitKey=``,[...s6(`#secs`).children].forEach(e=>{e.className=``}),s6(`#pit`).hidden=!0,s6(`#flag`).hidden=!0,s6(`#msg`).innerHTML=``,s6(`#laptot`).textContent=n.mode===`tt`?``:`/ `+n.laps,s6(`#lights`).hidden=!0,this.newLap(),this.tt=0,this.ref=null,this.rec=[],this.dtxt=``,s6(`#delta`).hidden=!0}msg(e,t=`#fff`,n=2.6){if([...s6(`#msg`).children].some(t=>t.textContent===e))return;let r=document.createElement(`div`);r.textContent=e,r.style.setProperty(`--c`,t);let i=s6(`#msg`);for(i.append(r);i.children.length>3;)i.firstChild.remove();setTimeout(()=>r.remove(),n*1e3)}lights(e,t){let n=s6(`#lights`);n.hidden=!t,[...n.children].forEach((t,n)=>t.classList.toggle(`on`,n<e))}sector(e,t){s6(`#secs`).children[e].className=t}newLap(){this.clr=1}update(e,t){let{me:n,order:r,set:i,T:a}=t,o=n.car;this.draw(o,n,t),this.tt+=e;let s=Math.max(1,Math.min(n.lap+1,i.mode===`tt`?999:i.laps)),c=s6(`#time`);if(c.textContent=c6(n.lap<0?i.mode===`tt`?0:t.raceT:n.lapT),c.classList.toggle(`inv`,i.mode===`tt`&&!!n.inval),this.clr&&n.lapT>4&&n.lap>=0&&(this.clr=0,[...s6(`#secs`).children].forEach(e=>{e.className=``})),n.lap>=0){let e=Math.floor(o.p.s/20);n.lap!==this.dl&&(this.dl>=0&&n.lastLap&&n.lastLap===n.best&&(this.ref=this.rec),this.rec=[],this.dl=n.lap),this.rec[e]=n.lapT;let t=this.ref?.[e],r=s6(`#delta`);if(t!==void 0&&this.tt>.1){let e=n.lapT-t;this.dtxt=(e>=0?`+`:`−`)+Math.abs(e).toFixed(2),this.dcol=e<0?`#2be07f`:`#ff6b5e`,r.hidden=!1,r.textContent=this.dtxt,r.style.color=this.dcol}}if(this.tt<.12)return;if(this.tt=0,s6(`#lapno`).textContent=s,s6(`#last`).textContent=n.lastLap?c6(n.lastLap):`–`,s6(`#best`).textContent=n.best?c6(n.best):`–`,i.mode!==`tt`){let e=r[0],t=r.indexOf(n);r.forEach((n,r)=>{let i=this.rows[r];i.id!==n.id&&(i.id=n.id,i.b.textContent=r+1,i.i.style.background=n.t.ui,i.s.textContent=n.code),i.l.className=(n.me?`me`:``)+(n.out?` out`:``)+(r<3||Math.abs(r-t)<2?` nr`:``);let a=fv[n.car.ty];i.ty!==n.car.ty&&(i.ty=n.car.ty,i.y.textContent=a.id,i.y.style.setProperty(`--t`,a.col));let o=``;if(n.out)o=`아웃`;else if(n.car.lane)o=`피트`;else if(r===0)o=n.fin?`완주`:`선두`;else if(n.fin&&e.fin)o=`+`+(n.fin-e.fin).toFixed(1);else{let t=n.k??-1,r=e.tp[t],i=n.tp[t];o=r!==void 0&&i!==void 0?`+`+Math.max(0,i-r).toFixed(1):`+`+Math.round(e.prog-n.prog)+`m`,e.lap-n.lap>1&&(o=`+`+(e.lap-n.lap-1)+`랩`)}i.e.textContent=o,i.e.className=n.car.drs?`d`:``})}this.pit(t);let l=this.map;l.clearRect(0,0,360,240),l.lineJoin=`round`,l.strokeStyle=`rgba(8,11,15,.75)`,l.lineWidth=11,l.stroke(this.path),l.strokeStyle=`#e8edf1`,l.lineWidth=4.5,l.stroke(this.path),l.strokeStyle=`#2be07f`,l.lineWidth=4.5;for(let e of this.drsP)l.stroke(e);for(let e of[...r].reverse()){if(e.me||e.gone)continue;let t=this.m(e.car.x,e.car.z);l.beginPath(),l.arc(...t,5.5,0,7),l.fillStyle=e.t.ui,l.fill(),l.strokeStyle=`#0b0e12`,l.lineWidth=1.5,l.stroke()}let u=this.m(o.x,o.z);l.beginPath(),l.arc(...u,9,0,7),l.fillStyle=`#fff`,l.fill(),l.beginPath(),l.arc(...u,6,0,7),l.fillStyle=n.t.ui,l.fill()}pit(e){let{me:t,race:n,set:r,state:i}=e,a=t.pit,o=s6(`#pit`),s=i===`grid`,c=r.mode!==`tt`&&!t.out&&!t.fin&&(a.st>0||s),l=`off`;c&&(l=a.st===3?`stop`+(a.t<a.serve?`p`:`w`):`${a.st}|${s?t.car.ty:a.ty}|${t.pen}`),l!==this.pitKey&&(this.pitKey=l,o.hidden=!c,a.st===3?o.innerHTML=`<b class="clk">0.0</b><span>${l.endsWith(`p`)?`페널티 ${a.serve}초를 채우는 중`:[fv[a.ty].ko+` 장착`,a.wing&&`앞날개 교체`,a.fix&&`차체 수리`].filter(Boolean).join(`, `)}</span>`:c&&(o.innerHTML=`<span>${s?`출발 타이어`:a.st===1?`이번 랩 피트인`:`피트레인`}</span><div>${fv.map((e,n)=>`<button data-t="${n+1}" aria-pressed="${n===(s?t.car.ty:a.ty)}" aria-label="${e.ko}" style="--t:${e.col}">${e.id}</button>`).join(``)}</div>${t.pen&&!s?`<small>멈춰서 페널티 ${t.pen}초를 먼저 채워요</small>`:``}`)),a.st===3&&(o.firstChild.textContent=(a.t<a.serve?a.serve-a.t:a.t-a.serve).toFixed(1));let u=s6(`#note`),d=r.mode===`tt`?``:[t.pen?`페널티 ${t.pen}초`:``,n.gp&&n.wet<.19&&!ay(t)&&!t.fin&&!t.out?`의무 교체 남음`:``].filter(Boolean).join(` · `);u.textContent!==d&&(u.textContent=d)}draw(e,t,n){let r=this.dash,i=`"Saira Condensed",Arial`;r.clearRect(0,0,640,340),r.fillStyle=`rgba(11,14,18,.80)`,r.beginPath(),r.roundRect(0,44,640,296,12),r.fill();let a=G((e.rpm/12e3-.55)/.44,0,1),o=e.rpm>11780&&performance.now()%130<65;for(let e=0;e<15;e++)r.fillStyle=e/15<a&&!o?e<5?`#2be07f`:e<10?`#ff4545`:`#6c7cff`:`rgba(255,255,255,.13)`,r.beginPath(),r.roundRect(20+e*40.4,60,34,14,3),r.fill();r.textBaseline=`alphabetic`,r.fillStyle=`#f2f4f6`,r.textAlign=`center`,r.font=`800 176px ${i}`,r.fillText(e.rev?`R`:e.v<.5&&e.thr<.05?`N`:e.gear,120,234),r.textAlign=`right`,r.font=`700 118px ${i}`,r.fillText(Math.round(e.v*3.6),418,206),r.font=`600 28px ${i}`,r.fillStyle=`#9aa6b2`,r.fillText(`km/h`,416,238),r.fillStyle=`rgba(255,255,255,.13)`,r.fillRect(452,96,16,142),r.fillRect(476,96,16,142),r.fillStyle=`#2be07f`,r.fillRect(452,238-142*e.thr,16,142*e.thr),r.fillStyle=`#ff4545`,r.fillRect(476,238-142*e.brk,16,142*e.brk);let s=e.drs,c=t.drsCan;r.fillStyle=s?`#2be07f`:`rgba(255,255,255,.08)`,r.beginPath(),r.roundRect(516,96,104,46,6),r.fill(),c&&!s&&(r.strokeStyle=`#2be07f`,r.lineWidth=4,r.stroke()),r.fillStyle=s?`#07130c`:c?`#2be07f`:`#6d7883`,r.textAlign=`center`,r.font=`800 32px ${i}`,r.fillText(`DRS`,568,130);let l=fv[e.ty],u=e=>e>.66?`#ff4545`:e>.25?`#ffd83a`:`#6d7883`,d=e.temp<l.warm-1;[[530,160],[584,160],[530,200],[584,200]].forEach(([t,n],i)=>{if(e.off>>3+i&1)return;let a=e.tw[i];r.fillStyle=`rgba(255,255,255,.16)`,r.beginPath(),r.roundRect(t,n,22,34,5),r.fill(),r.fillStyle=e.flat[i]||a>.7?`#ff4545`:a>.45?`#ffd83a`:`#2be07f`;let o=34*(e.flat[i]?1:Math.max(.08,1-a));r.beginPath(),r.roundRect(t,n+34-o,22,o,5),r.fill(),d&&(r.strokeStyle=`#5aa9ff`,r.lineWidth=3,r.stroke())});for(let t of[0,1])e.off>>t&1||(r.fillStyle=u(e.fw[t]),r.fillRect(t?569:528,149,39,7));r.fillStyle=u(Math.max(e.fl,...e.su)),r.beginPath(),r.roundRect(560,162,16,70,5),r.fill(),e.off&4||(r.fillStyle=u(e.rw),r.fillRect(546,236,44,6)),r.textAlign=`left`,r.font=`700 24px ${i}`,r.fillStyle=`#9aa6b2`,r.fillText(`ERS`,22,288),r.fillText(`타이어`,22,324),r.fillStyle=l.col,r.beginPath(),r.arc(608,316,13,0,7),r.fill(),r.fillStyle=`#0b0e12`,r.textAlign=`center`,r.font=`800 21px ${i}`,r.fillText(l.id,608,323);let f=(e,t,n,i=524)=>{r.fillStyle=`rgba(255,255,255,.13)`,r.fillRect(96,e,i,16),r.fillStyle=n,r.fillRect(96,e,i*t,16)};f(271,e.ers/4e6,e.ersOn?`#ffe14a`:`#4fc3ff`),f(307,1-e.wear,e.wear>.7?`#ff4545`:e.wear>.45?`#ffd83a`:`#e8edf1`,488)}},u6={ArrowUp:`thr`,KeyW:`thr`,ArrowDown:`brk`,KeyS:`brk`,ArrowLeft:`l`,KeyA:`l`,ArrowRight:`r`,KeyD:`r`,ShiftLeft:`ers`,ShiftRight:`ers`,Space:`drs`,KeyC:`cam`,KeyB:`back`,KeyR:`reset`,KeyQ:`down`,KeyE:`up`,KeyM:`man`,Escape:`pause`,KeyP:`pause`,KeyF:`pit`,Digit1:`t1`,Digit2:`t2`,Digit3:`t3`,Digit4:`t4`,Digit5:`t5`},d6=class{constructor(){this.k={},this.q={},this.thr=this.brk=this.steer=0,this.ts=0,this.tt=this.tb=0,this.touch=matchMedia(`(pointer:coarse)`).matches&&!matchMedia(`(any-pointer:fine)`).matches,this.pb={},addEventListener(`keydown`,e=>{let t=u6[e.code];t&&([`Space`,`ArrowUp`,`ArrowDown`].includes(e.code)&&!(e.target.tagName===`BUTTON`&&document.querySelector(`#hud`).hidden)&&e.preventDefault(),e.repeat||(this.k[t]=!0,this.q[t]=!0))}),addEventListener(`keyup`,e=>{let t=u6[e.code];t&&(this.k[t]=!1)}),addEventListener(`blur`,()=>{this.k={}});let e=e=>document.querySelector(e),t=(e,t)=>{e.addEventListener(`pointerdown`,n=>{e.setPointerCapture(n.pointerId),t(1)});for(let n of[`pointerup`,`pointercancel`])e.addEventListener(n,()=>t(0))};t(e(`#tthr`),e=>{this.tt=e}),t(e(`#tbrk`),e=>{this.tb=e}),t(e(`#ters`),e=>{this.te=e}),e(`#tdrs`).addEventListener(`pointerdown`,()=>{this.q.drs=!0}),e(`#tpit`).addEventListener(`pointerdown`,()=>{this.q.pit=!0}),e(`#pit`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`button`)?.dataset.t;t&&(this.q[`t`+t]=!0)});let n=e(`#tsteer`),r=n.firstElementChild,i=e=>{let t=n.getBoundingClientRect(),i=G((e.clientX-t.left-t.width/2)/(t.width/2-30),-1,1);this.ts=-i,r.style.transform=`translateX(${i*(t.width/2-40)}px)`},a=!1;n.addEventListener(`pointerdown`,e=>{a=!0,n.setPointerCapture(e.pointerId),i(e)}),n.addEventListener(`pointermove`,e=>{a&&i(e)});for(let e of[`pointerup`,`pointercancel`])n.addEventListener(e,()=>{a=!1,this.ts=0,r.style.transform=``})}hit(e){let t=this.q[e];return this.q[e]=!1,!!t}poll(){let e=[...navigator.getGamepads?.()||[]].find(e=>e?.connected&&e.buttons.length>9);if(this.g=e,!e)return;let t={0:`drs`,3:`cam`,9:`pause`,5:`up`,4:`down`,8:`reset`,12:`pit`,14:`tyl`,15:`tyr`};for(let n in t){let r=e.buttons[n]?.pressed;r&&!this.pb[n]&&(this.q[t[n]]=!0),this.pb[n]=r}}update(e,t){let n=this.k,r=this.g,i=r?r.axes[0]:0,a=Math.abs(i)>.08?-(i-Math.sign(i)*.08)/.92:0,o=Math.sign(a)*Math.abs(a)**1.5,s=+!!n.l-!!n.r;if(o)this.steer=o;else if(this.ts)this.steer=Math.sign(this.ts)*Math.abs(this.ts)**1.35;else{let n=s===0?6.5:Math.sign(s)!==Math.sign(this.steer)&&this.steer?8:3.6-G(t/90,0,1)*1.9;this.steer+=G(s-this.steer,-n*e,n*e)}let c=Math.max(+!!n.thr,this.tt,r?.buttons[7]?.value||0),l=Math.max(+!!n.brk,this.tb,r?.buttons[6]?.value||0);this.thr+=G(c-this.thr,-9*e,6*e),this.brk+=G(l-this.brk,-10*e,7*e),this.ers=!!(n.ers||this.te||r?.buttons[2]?.pressed),this.back=!!(n.back||r?.buttons[1]?.pressed)}},f6={race:e=>e.done&&e.mode!==`tt`?1:0,win:e=>+(e.pos===1),podium:e=>+(e.pos<=3),pass:e=>e.pass,up10:e=>+(e.up>=10),km:e=>e.dist/1e3,top:e=>e.top,clean:e=>e.clean,safe:e=>e.safe,fast:e=>e.fastest,drs:e=>e.drs,ers:e=>e.ers,record:e=>+!!e.record,pit:e=>+!!e.pits,rain:e=>e.done&&(e.cond===`rain`||e.cond===`mixed`)?1:0,night:e=>e.done&&e.cond===`night`?1:0,pro:e=>+(e.pos<=3&&e.level===`pro`),online:e=>e.done&&e.mode===`online`?1:0,onwin:e=>+(e.pos===1&&e.mode===`online`),haemu:e=>e.done&&e.track===`haemu`?1:0,cheongun:e=>e.done&&e.track===`cheongun`?1:0,alnur:e=>e.done&&e.track===`alnur`?1:0},p6=(e,t,n,r,i,a,o=`번`)=>({id:e,t,stat:n,n:r,xp:i,cr:a,unit:o}),m6=[p6(`d-race`,`레이스 2번 완주하기`,`race`,2,180,120),p6(`d-pass`,`10대 추월하기`,`pass`,10,200,140,`대`),p6(`d-clean`,`트랙을 벗어나지 않고 4랩 달리기`,`clean`,4,200,140,`랩`),p6(`d-km`,`30km 달리기`,`km`,30,180,120,`km`),p6(`d-podium`,`3위 안에 들기`,`podium`,1,240,170),p6(`d-drs`,`DRS 8번 열기`,`drs`,8,160,110),p6(`d-ers`,`ERS 60초 쓰기`,`ers`,60,160,110,`초`),p6(`d-safe`,`충돌과 경고 없이 완주하기`,`safe`,1,260,180),p6(`d-rain`,`비 오는 레이스 완주하기`,`rain`,1,220,150),p6(`d-night`,`야간 레이스 완주하기`,`night`,1,200,140),p6(`d-record`,`타임 트라이얼 기록 깨기`,`record`,1,220,150),p6(`d-haemu`,`해무만 시가지 완주하기`,`haemu`,1,200,140),p6(`d-cheongun`,`청운령 완주하기`,`cheongun`,1,200,140),p6(`d-alnur`,`알누르 듄 완주하기`,`alnur`,1,200,140)],h6=[p6(`f-first`,`첫 레이스 완주`,`race`,1,150,150),p6(`f-win1`,`첫 우승`,`win`,1,400,300),p6(`f-win10`,`10번 우승하기`,`win`,10,1500,1200),p6(`f-fast`,`레이스에서 패스티스트 랩 3번`,`fast`,3,500,350),p6(`f-pass100`,`100대 추월하기`,`pass`,100,900,700,`대`),p6(`f-up10`,`한 레이스에서 10계단 올라서기`,`up10`,1,500,400),p6(`f-top`,`시속 325km 넘기`,`top`,325,300,200,`km/h`),p6(`f-km`,`500km 달리기`,`km`,500,1200,900,`km`),p6(`f-safe5`,`충돌과 경고 없이 5번 완주`,`safe`,5,800,600),p6(`f-pro`,`프로 난이도에서 3위 안에 들기`,`pro`,1,900,700),p6(`f-pit5`,`피트스톱을 하고 5번 완주하기`,`pit`,5,700,500),p6(`f-rain3`,`비 오는 레이스 3번 완주`,`rain`,3,500,350),{id:`f-tour`,t:`네 서킷에서 모두 완주하기`,n:4,xp:600,cr:450,unit:`곳`,val:e=>[`hanbit`,`haemu`,`cheongun`,`alnur`].filter(t=>t===`hanbit`?(e.stats.race||0)>(e.stats.haemu||0)+(e.stats.cheongun||0)+(e.stats.alnur||0):e.stats[t]).length},p6(`f-online`,`온라인 매치 완주하기`,`online`,1,400,300),p6(`f-onwin`,`온라인 매치 우승하기`,`onwin`,1,800,600),{id:`f-story4`,t:`스토리 4장까지 마치기`,n:4,xp:600,cr:500,unit:`장`,val:e=>e.story.done},{id:`f-story8`,t:`스토리 완결하기`,n:8,xp:1500,cr:1500,unit:`장`,val:e=>e.story.done}],g6=`hanbit-gp-2`,_6=globalThis.localStorage,v6=e=>{try{return JSON.parse(_6?.getItem(e)||`null`)}catch{return null}},y6=v6(`hanbit-gp-1`)||{},b6=v6(g6)||{},x6=()=>{let e=e=>Object.fromEntries(Object.entries(e||{}).map(([e,t])=>[`hanbit:`+e,t]));return{best:e(y6.best),bs:e(y6.bs),ghost:y6.ghost?.d?{[`hanbit:`+y6.ghost.cond]:{...y6.ghost,at:0}}:{}}},q={name:``,xp:0,credits:0,livery:`team`,owned:[`team`],story:{done:0,trust:0,seen:[]},stats:{},feats:{},daily:null,...b6,set:{track:`hanbit`,laps:3,level:`normal`,cond:`day`,gfx:`auto`,team:0,vol:.8,field:20,tyre:`auto`,quali:0,...y6.set,...b6.set},rec:b6.rec||x6()};delete q.set.mode;function S6(){try{_6?.setItem(g6,JSON.stringify(q))}catch{let e=Object.entries(q.rec.ghost||{}).sort((e,t)=>(e[1].at||0)-(t[1].at||0))[0];e&&(delete q.rec.ghost[e[0]],S6())}}var C6=(e,t)=>e+`:`+t,w6=e=>400+e*120;function T6(e=q.xp){let t=1;for(;e>=w6(t);)e-=w6(t),t++;return{n:t,xp:e,need:w6(t)}}function E6(e,t=0){let n=T6().n;q.xp+=e,q.credits+=t,S6();let r=T6().n;return r>n?r:0}var eb=[{id:`team`,name:`팀 기본`,cost:0},{id:`gold`,name:`골드 러시`,cost:900,c1:`#c9962b`,c2:`#14110b`,c3:`#fff2c4`,pat:1,ui:`#e3b04a`},{id:`mint`,name:`민트 스플릿`,cost:600,c1:`#8fe3cf`,c2:`#17323a`,c3:`#ff5c7a`,pat:0,ui:`#7fe0c8`},{id:`heat`,name:`히트맵`,cost:1200,c1:`#ff5a1f`,c2:`#3b0a57`,c3:`#ffd23a`,pat:2,ui:`#ff7a3c`},{id:`dancheong`,name:`단청`,cost:1600,c1:`#0f6b5c`,c2:`#b3261e`,c3:`#f2b632`,pat:2,ui:`#27a58f`},{id:`ink`,name:`수묵`,cost:1600,c1:`#e9e6de`,c2:`#1b1b1d`,c3:`#b3261e`,pat:1,ui:`#e4dfd2`},{id:`night`,name:`해무만 네온`,level:6,c1:`#12122b`,c2:`#ff2d8a`,c3:`#22e6ff`,pat:1,ui:`#ff4d9d`},{id:`champ`,name:`챔피언 화이트`,story:1,c1:`#f7f7f4`,c2:`#c9a24a`,c3:`#0d1f4d`,pat:0,ui:`#e9d9a8`}];function tb(e){return e.id===`team`||q.owned.includes(e.id)?`own`:e.level?T6().n>=e.level?`own`:`lock`:e.story?q.story.done>=8?`own`:`lock`:q.credits>=e.cost?`buy`:`poor`}function nb(e,t){let n=eb.find(e=>e.id===t);return!n||n.id===`team`||tb(n)!==`own`?e:{...e,c1:n.c1,c2:n.c2,c3:n.c3,pat:n.pat,ui:n.ui}}var rb=(e=new Date)=>`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`;function ib(e=new Date){let t=rb(e);if(q.daily?.k!==t){let e=0x811c9dc5;for(let n of t)e=Math.imul(e^n.charCodeAt(0),16777619)>>>0;let n=[...m6.keys()],r=[];for(;r.length<3;){e=Math.imul(e^e>>>13,0x5bd1e995)>>>0;let t=n.splice(e%n.length,1)[0];r.some(e=>m6[e].stat===m6[t].stat)||r.push(t)}q.daily={k:t,q:r.map(e=>({id:m6[e].id,n:0,got:0}))},S6()}return q.daily.q.map(e=>({...m6.find(t=>t.id===e.id),s:e})).filter(e=>e.stat)}var ab=()=>h6.map(e=>({...e,s:{n:Math.min(e.n,e.val?e.val(q,T6().n):q.stats[e.stat]||0),got:q.feats[e.id]||0}}));function ob(e){let t=[],n=new Set(ab().filter(e=>e.s.n>=e.n).map(e=>e.id)),r={},i=new Set([`top`]);for(let[t,n]of Object.entries(f6)){let i=n(e);i&&(r[t]=i)}let a=(e,t)=>i.has(t)?Math.max(e,r[t]||0):e+(r[t]||0);for(let e of ib()){let n=e.s.n>=e.n,r=q.daily.q.find(t=>t.id===e.id);r.n=Math.min(e.n,a(r.n,e.stat)),!n&&r.n>=e.n&&t.push(e)}for(let e in r)q.stats[e]=a(q.stats[e]||0,e);for(let e of ab())e.s.n>=e.n&&!n.has(e.id)&&t.push(e);return S6(),t}var sb=[{t:`대타`,sub:`시즌 9라운드 · 한빛 인터내셔널`,race:{track:`hanbit`,cond:`day`,laps:2,start:17,aiK:.955},goal:{type:`pos`,n:14,t:`14위 안에 들기`},sum:`주전 드라이버가 다쳤다. 레이스까지 남은 시간은 하루.`,pre:[[`dohyun`,`w`,`전화로 들은 그대로야. 재민이가 손목을 다쳤어. 이번 시즌은 끝이야.`],[`dohyun`,`n`,`리저브 명단에 이름이 셋 있었는데, 둘은 전화를 안 받더군.`],[`me`,`n`,`그럼 제가 세 번째였네요.`],[`dohyun`,`s`,`받았잖아. 그게 중요해.`],[`yuna`,`n`,`레이스 엔지니어 서윤아예요. 오늘부터 귀에 제 목소리가 들릴 거예요. 익숙해지세요.`],[`yuna`,`n`,`차는 17번째 뒤, 그러니까 거의 맨 뒤에서 출발해요. 우승하라는 말은 안 해요. 14위. 그거면 충분해요.`],[`seojin`,`n`,`새 팀 동료구나. 난 윤서진. 충고 하나만 할게. 1번 코너에서 욕심내지 마. 거기서 시즌이 끝난 애들을 많이 봤어.`],[`me`,`n`,`명심할게요.`],[`gitae`,`s`,`긴장되면 노면만 봐. 관중석은 도망 안 가니까.`]],radio:{start:[`yuna`,`n`,`좋은 출발이에요. 1번 코너는 헤어핀. 일찍 브레이크 밟으세요.`],hit:[`yuna`,`w`,`접촉 확인했어요. 차는 아직 괜찮아요. 침착하게.`],lap2:[`yuna`,`n`,`한 랩 지났어요. 리듬이 좋아요.`],podium:[`yuna`,`o`,`잠깐, 지금 3위권이에요? 모니터가 고장 난 줄 알았어요.`],fin:[`yuna`,`s`,`체커기예요. 수고했어요. 천천히 들어오세요.`]},win:[[`yuna`,`s`,`데이터 봤어요. 후반 타이어 관리가 저보다 침착하던데요.`],[`dohyun`,`s`,`계약서 다시 쓰자. 시즌 끝까지로.`],[`seojin`,`n`,`운이 좋았네.`],[`gitae`,`s`,`저 녀석이 저렇게 말하면 칭찬이야.`],[`chaerin`,`s`,`안녕하세요, 오채린 기자예요. 대타 데뷔전에서 이 정도면 기삿거리죠. 한마디만요?`],{pick:[[`팀이 차를 잘 만들어 줬어요.`,1,[[`chaerin`,`s`,`모범 답안이네요. 정비팀이 좋아하겠어요.`],[`gitae`,`s`,`이미 좋아하고 있어.`]]],[`다음엔 더 앞에서 만나요.`,0,[[`chaerin`,`o`,`오, 제목 나왔다.`],[`seojin`,`n`,`... 말은 잘하네.`]]]]}],lose:[[`yuna`,`n`,`하루 준비하고 나간 레이스예요. 자책할 시간에 데이터를 보죠.`],[`dohyun`,`n`,`레이스가 끝난 게 아니야. 한 번 더 보여줘.`]]},{t:`벽과 벽 사이`,sub:`시즌 10라운드 · 해무만 시가지`,race:{track:`haemu`,cond:`night`,laps:2,start:14,aiK:.95},goal:{type:`clean`,n:12,warn:2,t:`12위 안에 들고, 트랙 이탈 경고는 2번까지만`},sum:`런오프가 없는 밤의 시가지. 작은 실수가 큰 수리비가 된다.`,pre:[[`gitae`,`n`,`이 벽 보이지? 스무 해 전에 내가 여기 차를 박았어.`],[`me`,`o`,`치프도 드라이버였어요?`],[`gitae`,`n`,`여기까지였지. 그날 이후로는 렌치를 잡았고.`],[`dohyun`,`w`,`솔직히 말할게. 예비 프런트윙이 하나뿐이야. 돈이 없어.`],[`yuna`,`n`,`그래서 오늘 목표는 두 개예요. 12위, 그리고 깨끗한 주행. 경고가 세 번 나오면 실패예요.`],[`gitae`,`n`,`벽을 보지 마. 벽을 보면 벽으로 가. 나가고 싶은 곳을 봐.`]],radio:{start:[`yuna`,`n`,`벽까지 3미터예요. 연석 너머로는 나가지 마세요.`],warn:[`yuna`,`w`,`경고 두 번이에요. 이제 여유가 없어요.`],hit:[`gitae`,`w`,`윙 하나 남았다고 했지. 아껴 써라.`],lap2:[`yuna`,`n`,`벽이랑 친해지지 않았네요. 아주 좋아요.`],podium:[`yuna`,`s`,`표정 관리가 안 되네요. 지금 3위권이에요.`],fin:[`gitae`,`s`,`차가 멀쩡하구나. 제일 듣고 싶던 소식이야.`]},win:[[`gitae`,`s`,`긁힌 데 하나 없네. 스무 해 전의 나한테 보여주고 싶다.`],[`dohyun`,`w`,`다들 잠깐 모여봐. 숨기려다 들키느니 내 입으로 말할게.`],[`dohyun`,`n`,`메인 스폰서가 시즌 끝나면 빠진대. 새 투자자를 못 찾으면 태극 레이싱은 올해가 마지막이야.`],[`seojin`,`a`,`그걸 이제 말해요?`],[`dohyun`,`w`,`포디움 한 번. 투자자가 내건 조건은 그거 하나야.`],[`me`,`n`,`그럼 하면 되겠네요, 포디움.`],[`yuna`,`s`,`... 간단하게 말하는 재주가 있네요.`]],lose:[[`gitae`,`n`,`벽은 늘 그 자리에 있어. 다음엔 네가 비키면 돼.`],[`yuna`,`n`,`브레이크를 10미터만 일찍 밟아 봐요. 그게 이 서킷의 전부예요.`]]},{t:`비 냄새`,sub:`시즌 12라운드 · 청운령`,race:{track:`cheongun`,cond:`rain`,laps:2,start:13,aiK:.93},goal:{type:`pos`,n:9,t:`9위 안에 들기`},sum:`산 위에 비가 내린다. 느린 차에게는 기회다.`,pre:[[`gitae`,`s`,`비 냄새 난다.`],[`yuna`,`n`,`예보로는 맑음인데요.`],[`gitae`,`n`,`예보가 이 고개를 넘어본 적은 없잖아.`],[`yuna`,`o`,`... 레이더에 비구름 잡혔어요. 십 분 뒤예요.`],[`seojin`,`n`,`빗길에서는 다들 겁을 먹어. 차 성능 차이가 줄어들지. 우리한테는 좋은 날이야.`],[`me`,`n`,`서진 선배는 비 좋아해요?`],[`seojin`,`n`,`싫어해. 그래도 이기는 건 좋아하니까.`],[`yuna`,`n`,`가속 페달은 계단처럼 말고 비탈처럼 밟으세요. 목표는 9위예요.`]],radio:{start:[`yuna`,`n`,`앞이 안 보이면 앞차의 빨간 등을 따라가세요.`],lap2:[`yuna`,`n`,`페이스 좋아요. 남들은 더 조심스러워요.`],hit:[`yuna`,`w`,`미끄러졌네요. 괜찮아요, 다시.`],podium:[`gitae`,`s`,`봐라, 비가 우리 편이라니까.`],drop:[`yuna`,`n`,`순위가 밀렸어요. 코너 말고 출구에서 되찾아요.`],fin:[`yuna`,`s`,`완주예요! 따뜻한 거 준비해 둘게요.`]},win:[[`marco`,`n`,`너, 태극의 신인이지.`],[`me`,`o`,`벨란디 선수?`],[`marco`,`s`,`세 번째 섹터에서 내 뒤에 붙었더군. 빗속에서 미러에 비친 차 중에 네가 제일 가까웠어.`],[`marco`,`n`,`맑은 날에도 그럴 수 있는지 궁금하네.`],[`chaerin`,`o`,`방금 챔피언이 먼저 말을 건 거 맞죠? 저 녹음했어요.`],[`seojin`,`n`,`들뜨지 마. 벨란디는 관심 있는 상대한테 제일 가혹해.`]],lose:[[`gitae`,`n`,`비는 또 와. 이 동네는 특히 그래.`],[`yuna`,`n`,`제동을 일찍, 가속은 천천히. 한 번 더 해봐요.`]]},{t:`두 대의 태극`,sub:`시즌 14라운드 · 한빛 인터내셔널`,race:{track:`hanbit`,cond:`sunset`,laps:3,start:9,aiK:.965,with:[`YUN`],boost:{YUN:.996}},goal:{type:`beat`,code:`YUN`,t:`팀 동료 윤서진보다 앞에서 들어오기`},sum:`새 부품은 하나뿐이다. 다음 레이스에 누가 달지, 오늘 정해진다.`,pre:[[`dohyun`,`n`,`새 플로어가 나왔어. 그런데 한 대분이야.`],[`yuna`,`n`,`오늘 먼저 들어온 쪽 차에 답니다. 공평하게요.`],[`seojin`,`a`,`이 팀에서 여섯 시즌을 뛰었어. 공평이라.`],[`me`,`w`,`선배, 저는...`],[`seojin`,`n`,`됐어. 트랙에서 봐. 봐주면 그게 더 화나니까.`],[`chaerin`,`n`,`팀 안의 경쟁이라, 독자들은 이런 걸 좋아하죠. 저는 좀 마음이 쓰이지만요.`]],radio:{start:[`yuna`,`n`,`서진 선수가 근처에 있어요. 무전은 양쪽에 똑같이 할게요.`],ahead:[`yuna`,`n`,`서진 선수보다 앞이에요. 뒤를 조심하세요.`],behind:[`yuna`,`n`,`서진 선수가 앞에 있어요. DRS 구간을 노려봐요.`],hit:[`dohyun`,`a`,`둘이 부딪히는 것만은 안 된다. 제발!`],last:[`yuna`,`n`,`마지막 랩. 이제 아무 말도 안 할게요.`],fin:[`yuna`,`n`,`끝났어요. 두 대 다 돌아왔으니 저는 그걸로 됐어요.`]},win:[[`seojin`,`n`,`... 깨끗했어. 변명할 게 없네.`],{pick:[[`플로어는 선배가 쓰세요. 셋업은 선배가 더 잘 아니까.`,2,[[`seojin`,`o`,`뭐?`],[`me`,`n`,`포디움에 가까운 쪽이 써야죠. 팀이 살아야 저도 달리고요.`],[`seojin`,`s`,`... 너 진짜 이상한 녀석이구나. 데이터는 전부 공유하자. 전부.`]]],[`고마워요. 플로어 값은 할게요.`,0,[[`seojin`,`n`,`그래야지. 내 자리 뺏어 간 거니까.`],[`yuna`,`w`,`분위기가 좀 춥네요.`]]]]},[`gitae`,`s`,`싸우고 나면 둘 중 하나지. 남이 되거나, 팀이 되거나.`]],lose:[[`seojin`,`n`,`아직은 내가 앞이네. 다시 붙고 싶으면 언제든지.`],[`yuna`,`n`,`서진 선수는 직선 끝에서 약해요. 거기예요.`]]},{t:`모래 위의 제안`,sub:`시즌 16라운드 · 알누르 듄`,race:{track:`alnur`,cond:`sunset`,laps:3,start:11,field:14,aiK:.97},goal:{type:`lap`,sec:86,t:`1분 26초 안의 랩 기록하기`},sum:`챔피언 팀이 당신을 보러 왔다. 그들이 보는 건 순위가 아니라 한 바퀴다.`,pre:[[`marco`,`n`,`우리 감독이 오늘 네 랩타임을 볼 거야.`],[`me`,`o`,`스칼라티가요? 왜요?`],[`marco`,`s`,`내년 두 번째 시트가 비거든. 1분 26초. 그 안이면 계약서가 나온다더군.`],[`yuna`,`n`,`들었어요. 모른 척하려고 했는데 헤드셋을 안 끄셨더라고요.`],[`yuna`,`w`,`전 엔지니어니까 타깃 랩을 알려줄게요. 직선 끝에서 과감하게, 코너 출구는 부드럽게. 그리고... 아니에요. 다녀오세요.`]],radio:{start:[`yuna`,`n`,`첫 랩은 붐벼요. 두 번째 랩에 승부를 걸죠.`],lap2:[`yuna`,`n`,`앞이 비었어요. 지금이에요. ERS 써요.`],drs:[`yuna`,`n`,`DRS 열렸어요. 그대로.`],last:[`yuna`,`n`,`마지막 기회예요. 숨 한 번 쉬고요.`],fin:[`yuna`,`n`,`타임 나왔어요. 보고 있던 사람들 표정이 볼만하네요.`]},win:[[`marco`,`s`,`합격이래. 축하해. 사인만 하면 내년엔 빨간 차야.`],[`me`,`n`,`...`],{pick:[[`태극에서 끝낼 일이 남았어요.`,2,[[`marco`,`o`,`망해가는 팀에 남겠다고?`],[`me`,`n`,`안 망하게 하려고요.`],[`marco`,`s`,`마음에 드는 대답이군. 트랙에서는 그런 대답을 안 봐줄 거야.`],[`yuna`,`s`,`... 헤드셋 또 안 끄셨어요. 일부러 그런 거죠?`]]],[`시즌이 끝나면 답할게요.`,0,[[`marco`,`n`,`현명하네. 다만 좋은 자리는 오래 안 비어 있어.`],[`yuna`,`w`,`들었어요. 탓하는 거 아니에요. 정말로요.`]]]]},[`dohyun`,`n`,`무슨 얘기를 했든 상관없어. 다음 레이스, 넌 아직 우리 드라이버니까.`]],lose:[[`marco`,`n`,`아깝군. 감독은 아직 안 갔어. 한 번 더 달려봐.`],[`yuna`,`n`,`헤어핀 탈출에서 0.5초가 새요. 거기만 고치면 돼요.`]]},{t:`팀 오더`,sub:`시즌 18라운드 · 해무만 시가지`,race:{track:`haemu`,cond:`rain`,laps:3,start:10,aiK:.935,with:[`YUN`]},goal:{type:`pos`,n:6,t:`6위 안에 들기`},sum:`감독이 종이 한 장을 내민다. 거기에는 순서가 적혀 있다.`,pre:[[`dohyun`,`w`,`서진이가 드라이버 순위에서 두 점 앞서 있어. 투자자들은 스타 한 명을 원하고.`],[`dohyun`,`n`,`필요하면 서진이를 보내줘. 무전으로 신호할게.`],[`gitae`,`a`,`감독님. 이십 년 전에도 그 종이를 봤어요. 저는 비켜줬고, 다음 해에 시트가 없었죠.`],[`seojin`,`n`,`나도 그런 자리는 싫어.`],{pick:[[`팀이 필요하다면 비킬게요.`,1,[[`seojin`,`n`,`... 그 말은 기억해 둘게. 근데 비키지 마. 내가 알아서 지나갈 테니까.`]]],[`순서는 트랙에서 정하죠.`,1,[[`seojin`,`s`,`그래. 그게 맞지.`],[`dohyun`,`w`,`아이고, 둘이 언제 이렇게 친해졌어.`]]]]},[`yuna`,`n`,`비 오는 시가지예요. 6위 안이면 팀 순위가 두 계단 올라가요.`]],radio:{start:[`yuna`,`n`,`노면이 유리 같아요. 하얀 선은 밟지 마세요.`],lap2:[`dohyun`,`n`,`감독이다. 아까 그 종이는 찢었어. 달려.`],hit:[`gitae`,`w`,`괜찮다, 아직 굴러간다.`],podium:[`yuna`,`o`,`3위권이에요. 저 지금 서서 보고 있어요.`],drop:[`yuna`,`n`,`괜찮아요. 비 오는 날은 끝까지 몰라요.`],fin:[`yuna`,`s`,`체커기! 다들 피트월에 매달려 있어요. 손 흔들어 주세요.`]},win:[[`dohyun`,`s`,`오늘은 지시를 안 했는데 제일 잘 풀렸네. 내가 문제였나.`],[`gitae`,`s`,`이제 아셨습니까.`],[`chaerin`,`n`,`취재 중에 들은 건데, 투자자가 마지막 라운드에 직접 온대요. 한빛으로요.`],[`seojin`,`n`,`남은 건 두 번. 포디움은 아직 없고.`],[`me`,`n`,`다음은 청운령이죠. 비 안 오는 청운령.`]],lose:[[`dohyun`,`n`,`내가 괜히 종이를 꺼냈어. 잊고 다시 달리자.`],[`gitae`,`n`,`젖은 벽은 더 가깝게 느껴지지. 실제로는 그대로야.`]]},{t:`고갯길의 챔피언`,sub:`시즌 19라운드 · 청운령`,race:{track:`cheongun`,cond:`day`,laps:3,start:8,aiK:.95,with:[`BEL`,`YUN`]},goal:{type:`pos`,n:3,t:`포디움(3위 안)에 오르기`},sum:`맑은 청운령. 챔피언은 약속을 기억하고 있다.`,pre:[[`marco`,`s`,`맑은 날이네.`],[`me`,`n`,`기다리셨어요?`],[`marco`,`n`,`조금. 재미있는 상대는 드물거든.`],[`yuna`,`n`,`3위. 포디움이에요. 팀이 살아남는 조건.`],[`yuna`,`w`,`부담 주려는 건 아닌데... 사실 맞아요. 부담 가지세요. 저희도 다 갖고 있으니까.`],[`gitae`,`s`,`차는 내가 만질 수 있는 만큼 만졌어. 나머지는 네 거다.`]],radio:{start:[`yuna`,`n`,`오르막에서는 ERS, 내리막에서는 인내심이에요.`],lap2:[`yuna`,`n`,`벨란디가 페이스를 올렸어요. 따라가요.`],hit:[`yuna`,`w`,`접촉! 다운포스는 살아 있어요.`],podium:[`yuna`,`o`,`3위! 지금 3위예요! 이대로!`],lead:[`gitae`,`o`,`야, 선두다. 이 나이에 심장 떨리게.`],last:[`dohyun`,`w`,`마지막 랩이다. 나는 눈 감고 있을게.`],fin:[`yuna`,`s`,`...잠깐만요. 말이 안 나와요. 정말 잘했어요.`]},win:[[`dohyun`,`s`,`포디움이다! 포디움이라고!`],[`gitae`,`s`,`감독님, 우십니까.`],[`dohyun`,`w`,`땀이야.`],[`marco`,`s`,`맑은 날에도 되는구나. 다음은 한빛이지. 거기선 나도 전부 꺼낼 거야.`],[`chaerin`,`w`,`분위기 깨서 미안한데요. 투자자가 조건을 바꿨대요. 포디움이 아니라, 벨란디를 이기는 차에 투자하겠다고.`],[`seojin`,`a`,`장난해?`],[`me`,`n`,`괜찮아요. 어차피 그럴 생각이었으니까.`]],lose:[[`marco`,`n`,`아직이군. 더 와 봐.`],[`yuna`,`n`,`거의 다 왔어요. 정말로 거의요. 한 번만 더.`]]},{t:`한빛`,sub:`최종 라운드 · 한빛 인터내셔널`,race:{track:`hanbit`,cond:`night`,laps:4,start:6,aiK:.94,with:[`BEL`,`YUN`],boost:{BEL:1.006}},goal:{type:`beat`,code:`BEL`,t:`챔피언 벨란디보다 앞에서 들어오기`},sum:`모든 것이 시작된 곳에서, 마지막 밤.`,pre:[[`gitae`,`n`,`대타로 처음 왔던 날 기억나냐. 그때 네 손이 떨리더라.`],[`me`,`n`,`지금도 떨려요.`],[`gitae`,`s`,`좋은 거야. 안 떨리면 그만둘 때거든.`],[`dohyun`,`n`,`결과가 어떻든 이 팀을 여기까지 데려온 건 너희야. 고맙다.`],{if:3,then:[[`seojin`,`s`,`벨란디 뒤는 내가 맡을게. 넌 앞만 봐.`],[`me`,`o`,`선배 순위는요?`],[`seojin`,`n`,`내년에도 이 차를 타고 싶거든. 너랑.`]],else:[[`seojin`,`n`,`난 내 레이스를 할 거야. 너도 네 걸 해.`],[`me`,`n`,`그럴게요.`]]},[`yuna`,`n`,`무전 체크. 들려요?`],[`me`,`n`,`잘 들려요.`],[`yuna`,`s`,`그럼 가요. 우리가 제일 잘 아는 서킷이잖아요.`]],radio:{start:[`yuna`,`n`,`벨란디가 앞에 있어요. 네 랩, 충분해요.`],trust:[`seojin`,`n`,`벨란디 라인을 막고 있어. 지금 가.`],lap2:[`yuna`,`n`,`벨란디 타이어가 뜨거워지고 있어요. 압박하세요.`],ahead:[`yuna`,`o`,`벨란디보다 앞이에요! 뒤에서 와요, 지켜요!`],behind:[`yuna`,`n`,`벨란디까지 얼마 안 남았어요. 직선에서 잡아요.`],hit:[`yuna`,`w`,`괜찮아요. 아직 끝나지 않았어요.`],last:[`yuna`,`n`,`마지막 한 바퀴. 여기까지 와줘서 고마워요.`],fin:[`yuna`,`s`,`체커기. ...집에 온 걸 환영해요.`]},win:[[`marco`,`s`,`졌군. 오랜만이야, 이런 기분.`],[`marco`,`n`,`내년에 또 하지. 그때까지 그 팀 망하게 두지 마.`],[`chaerin`,`s`,`속보예요. 태극 레이싱, 3년 투자 계약 체결. 제가 제일 먼저 썼어요.`],[`dohyun`,`s`,`다들 내년 연봉 얘기는 내일 하자. 오늘은 먹자!`],{if:3,then:[[`seojin`,`s`,`내년에도 잘 부탁해. 이번엔 안 봐줄 거지만.`],[`me`,`s`,`이번에도 안 봐줬잖아요.`],[`seojin`,`s`,`들켰네.`]],else:[[`seojin`,`n`,`좋은 시즌이었어. 내년엔 내가 앞에 있을 거야.`],[`me`,`n`,`기대할게요, 선배.`]]},[`yuna`,`s`,`세 번째로 전화 받아줘서 고마워요.`],[`me`,`n`,`다음 시즌에도 귀에 계실 거죠?`],[`yuna`,`s`,`물론이죠. 헤드셋은 꼭 끄고 다니시고요.`]],lose:[[`marco`,`n`,`좋은 싸움이었어. 하지만 챔피언은 아직 나야.`],[`yuna`,`n`,`이 밤은 아직 안 끝났어요. 다시 그리드로 가요.`]]}],cb=(e,t)=>e.flatMap(e=>e.if?t>=e.if?e.then:e.else:[e]),lb={yuna:{name:`서윤아`,role:`레이스 엔지니어`,skin:`#f1c9ab`,sh:`#d99f80`,hair:`#2a2330`,hl:`#4b3f58`,eye:`#4a3324`,lash:1,jaw:0,top:`team`,style:`bob`,headset:1,lip:`#b9535a`},dohyun:{name:`박도현`,role:`태극 레이싱 감독`,skin:`#dfae8b`,sh:`#bd8763`,hair:`#4a4c52`,hl:`#777a82`,eye:`#33271f`,jaw:7,top:`blazer`,style:`back`,glasses:1,stubble:.26,age:1,lip:`#a5614f`},seojin:{name:`윤서진`,role:`팀 동료 · 77번`,skin:`#ecc09f`,sh:`#cc9371`,hair:`#17181d`,hl:`#373b47`,eye:`#2a211c`,jaw:2,top:`suitT`,style:`short`,lip:`#b56a58`},marco:{name:`마르코 벨란디`,role:`스칼라티 · 디펜딩 챔피언`,skin:`#d9a27a`,sh:`#b27750`,hair:`#2d1c14`,hl:`#5b3a28`,eye:`#4d6b4a`,jaw:5,top:`suitS`,style:`wavy`,stubble:.5,lip:`#a85a4a`},chaerin:{name:`오채린`,role:`레이스 전문 기자`,skin:`#f6d3b8`,sh:`#dfa98a`,hair:`#7a4a30`,hl:`#a86f4a`,eye:`#5a3a22`,lash:1,jaw:-2,top:`cream`,style:`long`,lip:`#cf5c63`},gitae:{name:`한기태`,role:`치프 메카닉 · 전직 드라이버`,skin:`#cf9a74`,sh:`#a87350`,hair:`#b9bbbe`,hl:`#dfe1e3`,eye:`#33271f`,jaw:6,top:`work`,style:`cap`,stache:1,age:2,lip:`#96584a`}},ub=0;function db(e,t=`n`,n=``){if(e===`me`)return function(e){return`<svg class="${e}" viewBox="0 0 400 520" role="img" aria-label="나"><path d="M46 520 C48 420 70 372 128 350 L272 350 C330 372 352 420 354 520Z" fill="#1a2f6b"/><path d="M46 520 C48 420 70 372 128 350 C112 400 108 450 110 520Z M354 520 C352 420 330 372 272 350 C288 400 292 450 290 520Z" fill="#eef0f3"/><path d="M118 452 h164" stroke="#d21f2f" stroke-width="10"/><path d="M106 214 C98 116 146 70 204 70 C266 70 306 120 298 210 C296 262 290 300 272 330 C250 352 150 352 130 332 C112 300 108 262 106 214Z" fill="#f1f3f5"/><path d="M106 214 C98 116 146 70 204 70 C220 70 236 74 250 82 C190 92 140 130 134 196Z" fill="#d21f2f"/><path d="M298 210 C306 120 266 70 204 70 C250 92 268 140 268 196Z" fill="#16285c"/><path d="M118 176 C150 160 256 160 288 176 C296 206 292 236 282 252 C250 264 156 264 124 252 C112 236 110 206 118 176Z" fill="#0c1118"/><path d="M126 184 C156 170 220 168 252 174 C200 184 160 206 142 246 C126 240 118 210 126 184Z" fill="#6d8fb8" opacity=".5"/><path d="M150 292 h100 M160 308 h80" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/><text x="204" y="140" font-size="44" font-weight="800" font-family="Saira Condensed,sans-serif" text-anchor="middle" fill="#fff">7</text></svg>`}(n);let r=lb[e],i=r.jaw,a=`p`+ ++ub,o=`#2b1a18`,s=`M137 172 C135 118 160 96 200 96 C240 96 265 118 263 172 C264 200 ${259+i} 224 ${243+i} 246 C${230+i*.8} 264 214 276 200 276 C186 276 ${170-i*.8} 264 ${157-i} 246 C${141-i} 224 136 200 137 172Z`,c=(e,t,n)=>`<path d="M46 520 C48 420 70 372 128 350 L168 334 L200 362 L232 334 L272 350 C330 372 352 420 354 520Z" fill="${e}"/><path d="M46 520 C48 420 70 372 128 350 L140 345 C116 392 108 450 110 520Z" fill="${t}"/><path d="M354 520 C352 420 330 372 272 350 L260 345 C284 392 292 450 290 520Z" fill="${t}"/><path d="M140 345 C116 392 108 450 110 520 M260 345 C284 392 292 450 290 520" stroke="${n}" stroke-width="5" fill="none"/>`,l=(e,t,n,r,i)=>`<rect x="${e}" y="${t}" width="62" height="20" rx="3" fill="${i}"/><text x="${e+31}" y="${t+15}" font-size="14" font-weight="800" font-family="Saira Condensed,sans-serif" text-anchor="middle" fill="${r}">${n}</text>`,u=e=>`<path d="M200 362 L200 520" stroke="${e}" stroke-width="3"/>`,d=(e,t)=>`<path d="M160 326 L200 368 L240 326 L250 348 L206 396 L194 396 L150 348Z" fill="${e}"/><path d="M160 326 L200 368 L240 326" fill="none" stroke="${t}" stroke-width="3"/>`,f={team:()=>c(`#16285c`,`#e9ecef`,`#d21f2f`)+d(`#0f1d47`,`#d21f2f`)+u(`#0a1433`)+l(222,416,`HANBIT`,`#16285c`,`#fff`),suitT:()=>c(`#1a2f6b`,`#eef0f3`,`#d21f2f`)+`<rect x="168" y="332" width="64" height="26" rx="9" fill="#eef0f3"/><path d="M168 345 h64" stroke="#d21f2f" stroke-width="4"/>`+u(`#0d1b45`)+l(216,408,`HANBIT`,`#16285c`,`#fff`)+l(122,408,`77`,`#fff`,`#d21f2f`)+`<path d="M118 452 h164" stroke="#d21f2f" stroke-width="10"/>`,suitS:()=>c(`#a50d14`,`#1b0f10`,`#f2d21b`)+`<rect x="166" y="332" width="68" height="26" rx="9" fill="#8a0a10"/><path d="M166 345 h68" stroke="#f2d21b" stroke-width="4"/>`+u(`#5f0509`)+l(216,408,`KESTREL`,`#a50d14`,`#fff`)+l(122,408,`16`,`#1b0f10`,`#f2d21b`),blazer:()=>c(`#272c36`,`#272c36`,`#1b1f27`)+`<path d="M164 334 L200 452 L236 334 L200 366Z" fill="#dfe5ec"/><path d="M193 372 L207 372 L212 440 L200 456 L188 440Z" fill="#16285c"/><path d="M160 332 L128 352 L150 404 L194 470 L200 452Z" fill="#323947"/><path d="M240 332 L272 352 L250 404 L206 470 L200 452Z" fill="#2c3340"/><circle cx="146" cy="394" r="6" fill="#d21f2f"/>`,cream:()=>c(`#e8dcc8`,`#e8dcc8`,`#d3c3a8`)+`<path d="M166 332 L200 440 L234 332 L200 356Z" fill="#33506b"/><path d="M162 332 L126 354 L154 412 L196 478 L200 440Z" fill="#f3eadb"/><path d="M238 332 L274 354 L246 412 L204 478 L200 440Z" fill="#dfd1ba"/><rect x="232" y="418" width="44" height="58" rx="5" fill="#fff"/><rect x="232" y="418" width="44" height="17" rx="5" fill="#d21f2f"/><path d="M239 446 h30 M239 456 h22" stroke="#9aa3ad" stroke-width="4"/>`,work:()=>c(`#3f4a52`,`#59666f`,`#d98a1d`)+d(`#323b42`,`#d98a1d`)+`<rect x="126" y="412" width="54" height="44" rx="4" fill="#36414a"/><path d="M126 424 h54" stroke="#222a30" stroke-width="3"/><rect x="140" y="402" width="6" height="24" rx="2" fill="#c9ced2"/><rect x="152" y="399" width="6" height="26" rx="2" fill="#d98a1d"/>`+l(222,412,`TAEGEUK`,`#fff`,`#16285c`)+u(`#262e34`)}[r.top](),p={bob:[`<path d="M200 74 C128 72 112 124 114 178 C116 224 110 262 122 290 C140 302 158 292 162 270 L238 270 C242 292 262 302 278 290 C290 262 284 224 286 178 C288 124 272 72 200 74Z" fill="${r.hair}"/>`,`<path d="M182 92 C150 98 132 126 131 170 C130 214 128 254 136 280 C150 276 154 250 151 216 C150 190 156 160 186 128 C214 146 248 150 252 190 C254 226 248 262 262 282 C274 254 270 214 269 172 C268 122 244 84 200 84 C192 84 186 87 182 92Z" fill="${r.hair}"/><path d="M146 150 C150 126 164 110 184 102 M222 104 C244 112 256 132 260 158" stroke="${r.hl}" stroke-width="5" fill="none" stroke-linecap="round"/>`],long:[`<path d="M200 68 C122 66 104 124 106 190 C108 262 84 330 96 420 C124 438 150 420 160 380 L240 380 C250 420 276 438 304 420 C316 330 292 262 294 190 C296 124 278 66 200 68Z" fill="${r.hair}"/><path d="M112 250 C104 310 104 360 112 408 M288 250 C296 310 296 360 288 408" stroke="${r.hl}" stroke-width="6" fill="none" opacity=".6"/>`,`<path d="M214 88 C166 84 134 112 131 164 C130 206 120 250 124 306 C142 300 150 262 149 220 C150 184 172 156 216 130 C232 150 252 164 253 206 C254 252 262 292 278 306 C282 250 270 206 269 164 C266 116 246 90 214 88Z" fill="${r.hair}"/><path d="M148 150 C156 126 174 112 198 106 M240 124 C252 136 258 150 261 168" stroke="${r.hl}" stroke-width="6" fill="none" stroke-linecap="round"/>`],short:[`<path d="M130 178 C120 110 146 70 204 70 C262 70 282 114 270 178 L262 200 L138 200Z" fill="${r.hair}"/>`,`<path d="M134 176 C122 130 138 92 166 80 C172 66 204 58 224 70 C254 70 276 100 272 140 C272 156 270 168 266 178 C262 160 258 148 250 136 C238 140 226 136 218 128 C214 138 200 142 190 134 C184 146 166 148 158 142 C148 150 140 162 134 176Z" fill="${r.hair}"/><path d="M168 94 C162 104 160 114 162 124 M200 84 C192 96 192 108 196 118 M236 90 C234 102 236 112 242 122" stroke="${r.hl}" stroke-width="5" fill="none" stroke-linecap="round"/>`],wavy:[`<path d="M200 66 C126 66 116 122 122 180 C122 214 118 232 128 250 C142 250 146 226 144 204 L256 204 C254 226 258 250 272 250 C282 232 278 214 278 180 C284 122 274 66 200 66Z" fill="${r.hair}"/>`,`<path d="M136 190 C126 160 128 116 154 94 C176 72 226 70 250 94 C274 116 274 160 264 190 C260 172 262 158 252 146 C244 154 234 146 236 132 C222 140 210 128 214 114 C200 134 178 128 176 122 C176 142 158 146 152 144 C144 156 142 172 136 190Z" fill="${r.hair}"/><path d="M160 108 C152 118 150 128 152 136 M190 92 C182 102 180 110 182 118 M230 96 C240 104 246 116 248 128" stroke="${r.hl}" stroke-width="5" fill="none" stroke-linecap="round"/>`],back:[`<path d="M130 176 C124 108 152 78 200 78 C248 78 276 108 270 176 L262 206 L138 206Z" fill="${r.hair}"/>`,`<path d="M136 180 C128 126 148 84 200 82 C252 84 272 126 264 180 C262 160 258 142 246 126 C228 112 172 112 154 126 C142 142 138 160 136 180Z" fill="${r.hair}"/><path d="M156 116 C164 102 178 94 194 92 M212 92 C228 95 240 103 247 116 M176 108 C184 101 192 99 200 99" stroke="${r.hl}" stroke-width="4" fill="none" stroke-linecap="round"/>`],cap:[`<path d="M134 176 C132 200 134 218 140 230 L148 200 L252 200 L260 230 C266 218 268 200 266 176Z" fill="${r.hair}"/>`,`<path d="M130 156 C124 94 156 66 202 66 C248 66 278 94 270 156 C232 140 168 140 130 156Z" fill="#16285c"/><path d="M122 164 C136 134 264 134 278 164 C264 170 240 158 200 158 C160 158 136 170 122 164Z" fill="#0d1b45"/><path d="M200 66 V140" stroke="#0d1b45" stroke-width="2"/><rect x="172" y="98" width="56" height="26" rx="3" fill="#fff"/><text x="200" y="117" font-size="17" font-weight="800" font-family="Saira Condensed,sans-serif" text-anchor="middle" fill="#d21f2f">TGR</text>`]}[r.style],m={n:[0,0],s:[-3,-1],a:[6,9],w:[-2,-8],o:[-9,-3]}[t],h={n:1,s:.82,a:.86,w:.95,o:1.22}[t],g=r.lash?4.5:6.5,_=(e,t)=>{let n=10.4*h,i=n=>e+t*n;return`<path d="M${i(-16)} 195 Q${i(-3)} ${193-n*1.35} ${i(16)} 191 Q${i(6)} ${193+n} ${i(-16)} 195Z" fill="#fbf7f4"/><clipPath id="${a}${t>0?`r`:`l`}"><path d="M${i(-16)} 195 Q${i(-3)} ${193-n*1.35} ${i(16)} 191 Q${i(6)} ${193+n} ${i(-16)} 195Z"/></clipPath><g clip-path="url(#${a}${t>0?`r`:`l`})"><circle cx="${e+1}" cy="191.5" r="8.2" fill="${r.eye}"/><circle cx="${e+1}" cy="191.5" r="4" fill="#120c0a"/><rect x="${e-18}" y="179" width="36" height="7" fill="#000" opacity=".18"/><circle cx="${e+4}" cy="188.5" r="2.3" fill="#fff"/></g><path d="M${i(-17)} 195 Q${i(-3)} ${193-n*1.4} ${i(17)} 190${r.lash?` l${t*5} -4`:``}" fill="none" stroke="${o}" stroke-width="${r.lash?4.2:3}" stroke-linecap="round"/><path d="M${i(-8)} ${193+n*.62} Q${i(3)} ${193+n*.78} ${i(12)} ${193+n*.3}" fill="none" stroke="${r.sh}" stroke-width="1.8"/><path d="M${i(-14)} ${193-n-4} Q${i(0)} ${193-n*1.35-5} ${i(14)} ${193-n-4}" fill="none" stroke="${r.sh}" stroke-width="1.8" opacity=".8"/><path d="M${i(-19)} ${172+m[1]+m[0]*.4} Q${i(-2)} ${163+m[0]*.5} ${i(20)} ${171-m[1]*.5+m[0]*.2}" fill="none" stroke="${r.style===`cap`?`#8f9194`:r.hair}" stroke-width="${g}" stroke-linecap="round"/>`},v={n:`<path d="M184 246 Q200 249 216 246" stroke="${o}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M189 253 Q200 258 211 253" stroke="${r.lip}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".75"/>`,s:`<path d="M178 241 Q200 247 222 241 Q214 261 200 261 Q186 261 178 241Z" fill="#7b2a2c"/><path d="M181 242.500 Q200 248 219 242.500 L216 248 Q200 252 184 248Z" fill="#fff"/><path d="M175 240 Q178 242 179 243 M225 240 Q222 242 221 243" stroke="${o}" stroke-width="2.600" stroke-linecap="round"/>`,a:`<path d="M182 251 Q200 242 218 251" stroke="${o}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M190 257 Q200 254 210 257" stroke="${r.lip}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`,w:`<path d="M185 250 Q194 244 202 247 T217 249" stroke="${o}" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M190 256 Q200 257 210 255" stroke="${r.lip}" stroke-width="3" fill="none" opacity=".6"/>`,o:`<ellipse cx="200" cy="250" rx="10" ry="11" fill="#6b2427"/><path d="M192 246 Q200 241 208 246 L207 249 Q200 246 193 249Z" fill="#fff"/>`}[t];return`<svg class="${n}" viewBox="0 0 400 520" role="img" aria-label="${r.name}"><defs><clipPath id="${a}f"><path d="${s}"/></clipPath><linearGradient id="${a}g" x1="0" x2="1"><stop offset=".45" stop-color="${r.sh}" stop-opacity="0"/><stop offset="1" stop-color="${r.sh}" stop-opacity=".75"/></linearGradient><linearGradient id="${a}b" x1="0" x2="1"><stop offset=".3" stop-color="#050a18" stop-opacity="0"/><stop offset="1" stop-color="#050a18" stop-opacity=".42"/></linearGradient><clipPath id="${a}t"><path d="M46 520 C48 420 70 372 128 350 L168 330 L232 330 L272 350 C330 372 352 420 354 520Z"/></clipPath></defs>
<g transform="translate(200 202) scale(1.12) translate(-200 -178)">${p[0]}</g><path d="M168 250 L168 336 C178 366 222 366 232 336 L232 250Z" fill="${r.skin}"/><path d="M168 262 C180 292 222 294 232 262 L232 300 C216 318 186 314 168 292Z" fill="${r.sh}"/>${f}<rect x="40" y="320" width="320" height="200" fill="url(#${a}b)" clip-path="url(#${a}t)"/>
<g transform="translate(200 202) scale(1.12) translate(-200 -178)"><path d="M136 182 C122 178 124 212 141 218Z M264 182 C278 178 276 212 259 218Z" fill="${r.sh}"/><path d="${s}" fill="${r.skin}"/><g clip-path="url(#${a}f)"><rect x="130" y="90" width="140" height="190" fill="url(#${a}g)"/>${r.stubble?`<path d="M134 214 C150 226 160 236 182 234 C192 230 208 230 218 234 C240 236 250 226 266 214 L262 290 L138 290Z" fill="${r.hair}" opacity="${r.stubble}"/>`:``}<ellipse cx="160" cy="222" rx="15" ry="8" fill="#e2675a" opacity="${r.lash?.24:.1}"/><ellipse cx="240" cy="222" rx="15" ry="8" fill="#e2675a" opacity="${r.lash?.24:.1}"/>${r.age?`<path d="M176 230 Q170 240 171 250 M224 230 Q230 240 229 250 M158 209 Q167 214 176 211 M242 209 Q233 214 224 211${r.age>1?` M172 152 Q200 147 228 152`:``}" stroke="${r.sh}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:``}<path d="M130 96 H270 V150 C240 126 160 126 130 150Z" fill="${r.sh}" opacity=".35"/></g>
${_(173,-1)}${_(227,1)}<path d="M204 196 Q209 214 211 221 Q207 228 197 226" fill="none" stroke="${r.sh}" stroke-width="3" stroke-linecap="round"/><path d="M191 224 Q193 227 197 226" fill="none" stroke="${r.sh}" stroke-width="2.4" stroke-linecap="round"/>${v}${r.stache?`<path d="M170 243 C178 230 194 230 200 235 C206 230 222 230 230 243 C218 247 208 244 200 240 C192 244 182 247 170 243Z" fill="${r.hair}"/>`:``}
${p[1]}${r.glasses?`<g fill="rgba(200,225,245,.14)" stroke="#1b1f27" stroke-width="3.4"><rect x="151" y="180" width="43" height="29" rx="8"/><rect x="206" y="180" width="43" height="29" rx="8"/><path d="M194 190 Q200 186 206 190 M151 188 L137 185 M249 188 L263 185" fill="none"/></g>`:``}${r.headset?`<path d="M128 186 C118 100 146 62 200 62 C254 62 282 100 272 186" fill="none" stroke="#14171c" stroke-width="9"/><rect x="116" y="172" width="25" height="48" rx="11" fill="#1c2129"/><rect x="259" y="172" width="25" height="48" rx="11" fill="#1c2129"/><rect x="120" y="184" width="6" height="24" rx="3" fill="#d21f2f"/><path d="M128 218 C130 250 146 262 172 262" fill="none" stroke="#14171c" stroke-width="4.500"/><rect x="168" y="256" width="18" height="11" rx="5" fill="#14171c"/>`:``}</g></svg>`}var fb=0,pb=1,mb=2,hb=3,gb=4,_b=255,vb=new TextEncoder,yb=new TextDecoder,bb={4404:`none`,4405:`away`,4409:`taken`,4429:`full`},xb=e=>new Promise(t=>setTimeout(t,e)),Sb={url:`wss://hanbit-gp.bravekoon.workers.dev`};async function Cb(e,t){for(let n=0;;n++)try{return await wb(e,t)}catch(e){if(e.message!==`server`||n>1)throw e;await xb(500+n*700)}}function wb(e,t){return Sb.url?new Promise((n,r)=>{let i=new WebSocket(`${Sb.url}/r/${e}?${t}`),a=setTimeout(()=>{r(Error(`server`)),i.close()},6e3);i.binaryType=`arraybuffer`,i.onclose=e=>{clearTimeout(a),r(Error(bb[e.code]||`server`))};let o=()=>{clearTimeout(a),n(i)};t.startsWith(`as=host`)?i.onmessage=e=>{i.first=new Uint8Array(e.data),o()}:i.onopen=()=>setTimeout(()=>i.readyState===1&&o(),60)}):Promise.reject(Error(`off`))}var Tb=class{constructor(e,t){this.link=e,this.cid=t,this.open=!0,this.ev={}}on(e,t){this.ev[e]=t}send(e){this.open&&this.link.put(this.cid,e)}end(){this.open&&(this.open=!1,this.link.pipes.delete(this.cid),this.ev.close?.())}close(){this.open&&this.link.raw(this.cid,hb),this.end()}},Eb=class{constructor(e,t,n){this.code=e,this.onPipe=t,this.onLost=n,this.pipes=new Map,this.wait=[],this.key=[...crypto.getRandomValues(new Uint8Array(16))].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async open(){let e=await Cb(this.code,`as=host&k=`+this.key);if(this.dead)return e.close(1e3),this;this.ws=e,this.take(e.first),e.onmessage=e=>this.take(new Uint8Array(e.data)),e.onclose=()=>{this.ws===e&&this.again()};for(let t of this.wait.splice(0))e.send(t);return this}async again(){this.ws=null;let e=Date.now();for(;!this.dead&&Date.now()-e<45e3;)try{await this.open();return}catch(e){if(e.message===`taken`)break;await xb(1200)}this.dead||(this.close(),this.onLost?.())}take(e){if(!(e instanceof Uint8Array)||e.length<2)return;let t=e[0],n=e[1],r=this.pipes.get(t);if(n===mb){r?.end();let e=new Tb(this,t);this.pipes.set(t,e),this.onPipe(e)}else if(n===hb)r?.end();else if(n===gb){let t=new Set(e.subarray(2));for(let e of[...this.pipes.values()])t.has(e.cid)||e.end();for(let e of t)this.pipes.has(e)||this.raw(e,hb)}else r&&r.ev.data?.(n===fb?yb.decode(e.subarray(2)):e.slice(2).buffer)}raw(e,t,n=new Uint8Array){let r=new Uint8Array(2+n.length);r[0]=e,r[1]=t,r.set(n,2),this.ws?.readyState===1?(t!==pb||this.ws.bufferedAmount<6e4)&&this.ws.send(r):t!==pb&&this.wait.length<200&&this.wait.push(r)}put(e,t){typeof t==`string`?this.raw(e,fb,vb.encode(t)):this.raw(e,pb,new Uint8Array(t))}cast(e){this.put(_b,e)}close(){this.dead=!0;let e=this.ws;this.ws=null;for(let e of[...this.pipes.values()])e.end();e?.close(1e3)}};async function e8(e,t,n){for(let r=Date.now();;)try{let t=await Cb(e,`as=join`),n={};return t.onmessage=e=>n.data?.(e.data),t.onclose=()=>n.close?.(),{get open(){return t.readyState===1},on:(e,t)=>{n[e]=t},send:e=>{t.readyState===1&&(typeof e==`string`||t.bufferedAmount<6e4)&&t.send(e)},close:()=>t.close(1e3)}}catch(e){if(e.message!==`away`||!t||Date.now()-r>45e3||n())throw e;t(),await xb(1500)}}var t8=4,n8=8,r8=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,i8=[0,8,14,20],a8=e=>[...crypto.getRandomValues(new Uint8Array(e))].map(e=>r8[e%31]).join(``),o8=(e,t=12)=>(typeof e==`string`?e.replace(/[\u0000-\u001f<>&"'`]/g,``).trim().slice(0,t):``)||`드라이버`,s8=(e,t,n,r=t)=>Number.isInteger(e)&&e>=t&&e<=n?e:r,c8=(e,t,n=t[0])=>t.includes(e)?e:n,l8=(e,t,n)=>Number.isFinite(e)?G(e,t,n):t,u8=(e={})=>({track:c8(e.track,rv.map(e=>e.id)),laps:c8(e.laps,[2,3,5,10,15],3),cond:c8(e.cond,[`day`,`sunset`,`night`,`rain`,`mixed`]),field:c8(e.field,i8,14),ai:c8(e.ai,[`easy`,`normal`,`pro`],`normal`)}),d8=e=>({pid:String(e?.pid||``).slice(0,8),name:o8(e?.name),team:s8(e?.team,0,9),host:!!e?.host,ping:s8(e?.ping,0,5e3)}),f8=class{constructor(e){this.me={name:o8(e.name),team:s8(e.team,0,9)},this.players=[],this.conns=new Map,this.rules=u8(),this.seq=0,this.stage=`idle`,this.lag=0}async create(e=a8(5),t=!1){return this.link=new Eb(e,e=>this.accept(e),()=>this.lost()),await this.link.open(),this.host=!0,this.code=e,this.pub=t,this.pid=`H`+a8(4),this.players=[{...this.me,pid:this.pid,host:!0,ping:0}],this.stage=`lobby`,this.beat=setInterval(()=>this.pulse(),1e3),this}accept(e){let t=null;e.on(`data`,n=>{if(n instanceof ArrayBuffer){t&&this.fromClient(t,n);return}let r=p8(n);if(!r)return;if(r.k===`hi`&&!t){let n=r.v===t8?this.players.length>=n8?`full`:this.stage===`lobby`?``:`busy`:`ver`;if(n){e.send(JSON.stringify({k:`no`,why:n})),setTimeout(()=>e.close(),400);return}t=`P`+a8(4),this.conns.set(t,{c:e,seen:performance.now(),lag:.05}),this.players.push({pid:t,name:o8(r.name),team:s8(r.team,0,9),host:!1,ping:0}),e.send(JSON.stringify({k:`ok`,pid:t,code:this.code,pub:this.pub})),this.room();return}let i=this.conns.get(t);if(i){if(i.seen=performance.now(),r.k===`pong`){let e=performance.now()-l8(r.t,0,1e12);i.lag=G(e/2e3,0,.4);let n=this.players.find(e=>e.pid===t);n&&(n.ping=Math.round(G(e,0,5e3)))}else if(r.k===`team`){let e=this.players.find(e=>e.pid===t);e&&(e.team=s8(r.team,0,9)),this.room()}else if(r.k===`ready`&&r.seq===this.seq)i.ready=!0,this.tryGo();else if(r.k===`fin`){let e=this.grid?.findIndex(e=>e.pid===t)??-1;e>=0&&this.relayFin(e,l8(r.t,0,1e5),l8(r.b,0,1e4),s8(r.p,0,600,0),s8(r.l,0,99))}}}),e.on(`close`,()=>{t&&this.drop(t)})}drop(e){let t=this.conns.get(e);if(!t||this.stage===`closed`)return;this.conns.delete(e);try{t.c.close()}catch{}let n=this.players.find(t=>t.pid===e);this.players=this.players.filter(t=>t.pid!==e),this.all({k:`left`,pid:e,name:n?.name}),this.onLeft?.(e,n?.name||``),this.room(),this.tryGo()}pulse(){let e=performance.now();if(e-(this.beatAt||e)>3e3)for(let t of this.conns.values())t.seen=e;this.beatAt=e;let t=this.stage===`lobby`,n=e-(this.pingAt||0)>(t?1e4:3e3);n&&(this.pingAt=e);for(let[r,i]of this.conns)e-i.seen>(t?35e3:12e3)?this.drop(r):n&&i.c.send(JSON.stringify({k:`ping`,t:e}));if(!t)return;let r=this.auto;this.auto=this.pub&&this.players.length>1?(this.auto??31)-1:void 0,this.auto===0?(this.auto=void 0,this.start()):(this.auto!==void 0||r!==void 0||n)&&this.room()}all(e){let t=JSON.stringify(e);for(let e of this.conns.values())e.c.open&&e.c.send(t)}room(){this.all({k:`room`,players:this.players,rules:this.rules,stage:this.stage,auto:this.auto}),this.onRoom?.()}setRules(e){this.rules=u8({...this.rules,...e}),this.room()}start(){let e={},t=this.players.map(t=>{let n=e[t.team]=(e[t.team]??-1)+1,r=o6[t.team].d[n%2];return{ti:t.team,name:t.name,num:r[2],pid:t.pid,sk:1}}),n=[];o6.forEach((t,r)=>t.d.forEach((i,a)=>{(e[r]??-1)<a&&n.push({ti:r,name:i[0],code:i[1],num:i[2],pid:null,sk:t.pace*(1-a*.003)})})),t.forEach(e=>{let t=e.name.replace(/[^A-Za-z0-9]/g,``);e.code=t.length>1?t.slice(0,3).toUpperCase():e.name.slice(0,2)}),n.sort((e,t)=>t.sk-e.sk);let r=Math.max(0,Math.min(this.rules.field,20)-t.length),i=n.slice(0,r);t.sort(()=>Math.random()-.5),t.forEach((e,t)=>i.splice(Math.min(i.length,Math.round(r*.35)+t),0,e)),this.grid=i,this.seq++,this.stage=`load`,this.hold=.4+Math.random()*1.7,this.seed=Math.random()*1e6|0,this.pingAt=0,this.selfReady=!1;for(let e of this.conns.values())e.ready=!1;this.all({k:`load`,seq:this.seq,seed:this.seed,grid:i,rules:this.rules}),this.onLoad?.(this.cfg()),clearTimeout(this.goT),this.goT=setTimeout(()=>this.tryGo(!0),3e4)}cfg(){return{mode:`online`,track:this.rules.track,laps:this.rules.laps,cond:this.rules.cond,seed:this.seed,level:this.level,aiK:{easy:.87,normal:.925,pro:.985}[this.rules.ai]/{easy:.87,normal:.925,pro:.985}[this.level],grid:this.grid,pid:this.pid}}tryGo(e){if(this.host&&this.stage===`load`&&this.selfReady&&(e||[...this.conns.values()].every(e=>e.ready))){clearTimeout(this.goT),this.stage=`race`;for(let e of this.conns.values())e.c.send(JSON.stringify({k:`go`,hold:this.hold,lag:e.lag}));this.onGo?.(0)}}fromClient(e,t){let n=this.conns.get(e),r=m8(t);if(!n||!r||!this.grid)return;n.seen=performance.now();let i=this.grid.findIndex(t=>t.pid===e);r.length<22||r[3]!==i||!(r[1]>(n.ts??-1)||r[1]<1)||(n.ts=r[1],this.onState?.(r.slice(0,22),n.lag))}relayFin(e,t,n,r,i){this.all({k:`fin`,i:e,t,b:n,p:r,l:i}),this.onFin?.(e,t,n,r,i)}async join(e,t=()=>{}){this.code=e;let n=this.up=await e8(e,t&&(()=>t(`away`)),()=>this.stage===`closed`);return new Promise((e,t)=>{let r=setTimeout(()=>i(`server`),12e3),i=e=>{clearTimeout(r),this.close(),t(Error(e))};n.on(`close`,()=>{this.stage===`idle`?i(`none`):this.lost()}),this.seen=performance.now(),n.on(`data`,t=>{if(this.seen=performance.now(),t instanceof ArrayBuffer){let e=m8(t);e&&(e[1]>(this.ts??-1)||e[1]<1)&&(this.ts=e[1],this.onState?.(e,this.lag));return}let a=p8(t);a&&(a.k===`no`?i(a.why):a.k===`ok`?(clearTimeout(r),this.pid=String(a.pid),this.pub=!!a.pub,this.stage=`lobby`,this.beat=setInterval(()=>{this.far!==`lobby`&&performance.now()-this.seen>2e4&&this.lost()},1e3),e(this)):a.k===`ping`?n.send(JSON.stringify({k:`pong`,t:a.t})):a.k===`room`?(this.players=(Array.isArray(a.players)?a.players:[]).slice(0,n8).map(d8),this.rules=u8(a.rules),this.auto=Number.isInteger(a.auto)?G(a.auto,0,60):void 0,this.far=a.stage,this.onRoom?.()):a.k===`load`?(this.seq=a.seq,this.seed=s8(a.seed,0,1e6),this.rules=u8(a.rules),this.grid=(e=>(Array.isArray(e)?e.slice(0,20):[]).map(e=>({ti:s8(e?.ti,0,9),name:o8(e?.name,24),code:o8(e?.code,3),num:s8(e?.num,0,99),sk:l8(e?.sk,.8,1.1),pid:e?.pid?String(e.pid).slice(0,8):null})))(a.grid),this.ts=-1,this.goAt=0,this.grid.some(e=>e.pid===this.pid)&&this.onLoad?.(this.cfg())):a.k===`go`?(this.hold=l8(a.hold,.2,3),this.lag=l8(a.lag,0,.4),this.goAt=performance.now(),this.onGo?.(this.lag)):a.k===`fin`?this.onFin?.(s8(a.i,0,19),l8(a.t,0,1e5),l8(a.b,0,1e4),s8(a.p,0,600,0),s8(a.l,0,99)):a.k===`left`&&this.onLeft?.(String(a.pid),o8(a.name)))}),n.send(JSON.stringify({k:`hi`,v:t8,...this.me}))})}lost(){this.stage!==`closed`&&this.stage!==`idle`&&(this.close(),this.onLost?.())}setTeam(e){this.me.team=e,this.host?(this.players[0].team=e,this.room()):this.up?.open&&this.up.send(JSON.stringify({k:`team`,team:e}))}ready(){this.host?(this.selfReady=!0,this.tryGo()):this.up?.send(JSON.stringify({k:`ready`,seq:this.seq}))}back(){this.host&&this.stage!==`lobby`&&(this.stage=`lobby`,this.room())}state(e){this.host?this.conns.size&&this.link.cast(e.buffer):this.up?.send(e.buffer)}fin(e){let t=e.best||0;this.host?this.all({k:`fin`,i:e.id,t:e.fin,b:t,p:e.pen,l:e.lap}):e.me&&this.up?.send(JSON.stringify({k:`fin`,t:e.fin,b:t,p:e.pen,l:e.lap}))}close(){this.stage=`closed`,clearInterval(this.beat),clearTimeout(this.goT),this.link?.close(),this.up?.close()}},p8=e=>{if(typeof e!=`string`||e.length>2e4)return null;try{let t=JSON.parse(e);return t&&typeof t==`object`?t:null}catch{return null}},m8=e=>{if(e.byteLength%4||e.byteLength>1532)return null;let t=new Float32Array(e);for(let e of t)if(!Number.isFinite(e))return null;return t[0]===1?t:null};async function h8(e){for(let t=1;t<=6;t++){let n=new f8(e);try{return await n.join(`PUB`+t,null)}catch(n){if(n.message===`none`){let n=new f8(e);try{return await n.create(`PUB`+t,!0)}catch(e){if(n.close(),e.message!==`taken`)throw e}}else if(![`full`,`busy`,`ver`,`taken`,`away`].includes(n.message))throw n}}throw Error(`full`)}function g8(e,t,n,r,i){let a=e.car,o=e.net,s=t[n+3],c=Math.sin(s),l=Math.cos(s),u=G(t[n+4],-40,110),d=G(t[n+5],-40,40),f=Math.min(.25,r+.02),p=t[n+1]+(-c*u-l*d)*f,m=t[n+2]+(-l*u+c*d)*f;a.vx=u,a.vy=d,a.r=G(t[n+6],-4,4),a.steer=G(t[n+7],-.4,.4),a.thr=G(t[n+8],0,1),a.brk=G(t[n+9],0,1),a.rpm=G(t[n+10],0,13e3),a.gear=G(Math.round(t[n+11]),1,8);let h=t[n+12]|0;a.drs=!!(h&1),a.ersOn=!!(h&2),a.lock=h&4?.6:0,a.rev=!!(h&8),a.dmg=G(t[n+15],0,1);let g=G(t[n+16]|0,0,131071);a.ty=Math.min(4,g&7),a.lane=g>>3&1,a.jack=g>>4&1,g&32&&(a.dead=!0),a.off=g>>6&127;for(let e=0;e<4;e++)a.flat[e]=g>>13+e&1,a.su[e]=a.off>>3+e&1;a.fw[0]=a.off&1,a.fw[1]=a.off>>1&1,a.rw=a.off>>2&1,a.wear=G(t[n+17],0,1),a.tw.fill(a.wear),e.fin||(e.pen=G(Math.round(t[n+18]),0,600));let _=G(Math.round(t[n+13]),-1,99);!e.fin&&e.lap!==_&&(e.lap=_),e.fin||(e.lapT=Math.max(0,t[n+14]));let v=s+a.r*f-a.psi;v=Math.atan2(Math.sin(v),Math.cos(v));let y=p-a.x,b=m-a.z;y*y+b*b>200||Math.abs(v)>1?(a.x=p,a.z=m,a.psi=s,o.ex=o.ez=o.ep=0,i.project(a.x,a.z,-1,a.p)):(o.ex=y,o.ez=b,o.ep=v),o.at=performance.now()}function _8(e,t,n){let r=e.car,i=e.net;i.at&&performance.now()-i.at>1200&&(r.vx*=1-t*2,r.vy*=1-t*2);let a=r.worldV(),o=Math.min(1,t*9);r.x+=a.x*t+i.ex*o,r.z+=a.z*t+i.ez*o,r.psi+=r.r*t+i.ep*o,i.ex*=1-o,i.ez*=1-o,i.ep*=1-o,n.project(r.x,r.z,r.p.i,r.p);let s=n.surface(r.p,r.p.d);r.surf.fill(s),r.ax=r.thr*8-r.brk*30,r.ay=r.vx*r.r}var v8=e=>document.querySelector(e),y8=()=>v8(`#scr`),J=q.set,b8=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),x8={day:`맑음`,sunset:`노을`,night:`밤`,rain:`비`,mixed:`변덕`},S8={easy:`입문`,normal:`보통`,pro:`프로`},C8=[[`auto`,`자동`],...fv.map((e,t)=>[t,`<i class="ty" style="--t:${e.col}">${e.id}</i>${e.ko}`])],w8,T8=`home`,E8=null,ex=null,tx=`daily`,nx=()=>Object.values(q.story.picks||{}).reduce((e,t)=>e+t,0),rx=(e,t=``)=>{let n=dv(iv(e));return`<svg class="map ${t}" viewBox="${n.box}" aria-hidden="true"><path d="${n.d}"/></svg>`},ix=e=>{let t=Object.entries(q.rec.best||{}).filter(([t,n])=>t.startsWith(e+`:`)&&n).map(([,e])=>e);return t.length?Math.min(...t):0},ax=(e,t,n,r,i=``)=>`<div class="opt" data-k="${e}"><span>${t}</span><div>${n.map(([e,t])=>`<button data-v="${e}" aria-pressed="${String(r)===String(e)}">${t}</button>`).join(``)}</div>${i?`<small>${i}</small>`:``}</div>`,ox=(e,t=``)=>`<header class="sh"><button class="back" data-go="home">홈</button><h2>${e}</h2>${t?`<p>${t}</p>`:``}</header>`,sx=e=>{let t=e.s.n>=e.n,n=Math.floor(Math.min(e.s.n,e.n));return`<li class="q${t&&!e.s.got?` ok`:``}${e.s.got?` got`:``}"><div><b>${e.t}</b><span>${n}/${e.n}${e.unit}</span></div><i><em style="width:${Math.min(100,e.s.n/e.n*100)}%"></em></i>${e.s.got?`<small>받았어요</small>`:t?`<button data-claim="${e.id}">보상 받기</button>`:`<small>${e.xp} XP · ${e.cr} 크레딧</small>`}</li>`},cx={home(){let e=[...ib(),...ab()].filter(e=>!e.s.got&&e.s.n>=e.n).length,t=q.story.done,n=sb[t],r=ix(J.track);return`<section class="home"><h1>한빛 GP</h1><nav aria-label="메인 메뉴">${[[`story`,`스토리`,n?`${t+1}장 · ${n.t}`:`완결. 다시 볼 수 있어요`],[`race`,`레이스`,`${iv(J.track).name}, ${S8[J.level]}`],[`online`,`온라인 매치`,`방 코드로 최대 8명`],[`tt`,`타임 트라이얼`,r?`최고 기록 ${c6(r)}`:`고스트와 달리는 기록 도전`],[`quest`,`퀘스트`,e?`받을 보상 ${e}개`:`오늘의 퀘스트 3개`],[`garage`,`차고`,`${o6[J.team].ko}`]].map(([t,n,r],i)=>`<button data-go="${t}"${i?``:` data-first`}><b>${n}</b><span${t===`quest`&&e?` class="hot"`:``}>${r}</span></button>`).join(``)}</nav><div class="foot"><button data-go="settings">설정</button><button data-act="help">조작법</button></div></section>
<aside class="today"><h3>오늘의 퀘스트</h3><ul>${ib().map(sx).join(``)}</ul></aside>`},race:()=>lx(!1),tt:()=>lx(!0),story(){let e=q.story.done;(E8===null||E8>e)&&(E8=Math.min(e,sb.length-1));let t=sb[E8],n=t.race,r=[...new Set([...cb(t.pre,nx())].map(e=>e[0]).filter(e=>e&&e!==`me`))].slice(0,3);return`${ox(`스토리`,`세 번째로 전화를 받은 대타 드라이버의 이야기`)}<section class="chaps"><ol>${sb.map((t,n)=>`<li><button data-chap="${n}" aria-pressed="${n===E8}" ${n>e?`disabled`:``}><i>${n+1}</i><span><b>${n>e?`잠겨 있어요`:t.t}</b><small>${n<e?`완료`:n===e?t.sub.split(` · `)[1]:`${n}장을 마치면 열려요`}</small></span></button></li>`).join(``)}</ol></section>
<section class="chap"><div class="cast">${r.map(e=>db(e)).join(``)}</div><p class="sub">${t.sub}</p><h3>${E8+1}장. ${t.t}</h3><p>${t.sum}</p><dl><dt>목표</dt><dd>${t.goal.t}</dd><dt>경기</dt><dd>${iv(n.track).name}, ${x8[n.cond]}, ${n.laps}랩</dd><dt>출발</dt><dd>${n.start}번 그리드</dd></dl><div class="act"><button class="cta" data-act="chapter" data-first>${E8<e?`다시 하기`:`이야기 시작`}</button>${ax(`level`,`난이도`,Object.entries(S8),J.level)}</div></section>`},quest(){let e=tx===`daily`?ib():ab().sort((e,t)=>e.s.got-t.s.got||t.s.n/t.n-e.s.n/e.n);return`${ox(`퀘스트`,`달성하면 경험치와 크레딧을 받아요. 크레딧은 차고에서 써요`)}<div class="tabs" role="group"><button data-tab="daily" aria-pressed="${tx===`daily`}">오늘의 퀘스트</button><button data-tab="feat" aria-pressed="${tx===`feat`}">도전 과제</button></div><ul class="qs">${e.map(sx).join(``)}</ul>${tx===`daily`?`<p class="note">오늘의 퀘스트는 자정에 바뀌어요.</p>`:``}`},garage(){let e=o6[J.team],t=q.livery;return`${ox(`차고`,`팀과 리버리를 골라요`)}<section class="liv"><h3>리버리</h3><ul>${eb.map(n=>{let r=tb(n),i=n.id===`team`?e:n,a=t===n.id;return`<li><button data-liv="${n.id}" aria-pressed="${a}" ${r===`lock`||r===`poor`?`disabled`:``}><i style="background:linear-gradient(105deg,${i.c1} 46%,${i.c2} 46% 78%,${i.c3} 78%)"></i><b>${n.name}</b><small>${a?`사용 중`:r===`own`?`적용하기`:n.level?`레벨 ${n.level}에 열려요`:n.story?`스토리를 완결하면 열려요`:`${n.cost} 크레딧`}</small></button></li>`}).join(``)}</ul></section>
<section id="teamsel" aria-label="팀 선택"><button data-team="-1" aria-label="이전 팀">‹</button><div><h2>${e.name}</h2><p>${b8(q.name||e.d[0][0])} · ${e.d[0][2]}번</p><div id="chips">${o6.map((e,t)=>`<button data-ti="${t}" aria-label="${e.ko}" aria-pressed="${t===J.team}" style="background:linear-gradient(90deg,${e.c1} 60%,${e.c3} 60%)"></button>`).join(``)}</div></div><button data-team="1" aria-label="다음 팀">›</button></section>`},settings:()=>`${ox(`설정`)}<section class="opts"><label class="opt"><span>닉네임</span><input id="nick" maxlength="12" placeholder="드라이버 이름" value="${b8(q.name)}" autocomplete="off" spellcheck="false"><small>경기 순위표와 온라인 상대에게 보여요.</small></label>${ax(`gfx`,`그래픽`,[[`auto`,`자동`],[`low`,`낮음`],[`medium`,`중간`],[`high`,`높음`]],J.gfx,`자동은 프레임을 보면서 해상도를 조절해요.`)}${ax(`vol`,`소리`,[[0,`끔`],[.35,`작게`],[.8,`보통`],[1.2,`크게`]],J.vol)}</section>`,online:()=>`${ox(`온라인 매치`,`친구나 다른 드라이버와 함께 달려요. 남는 자리는 AI가 채워요`)}<section class="opts net"><label class="opt"><span>닉네임</span><input id="nick" maxlength="12" placeholder="드라이버 이름" value="${b8(q.name)}" autocomplete="off" spellcheck="false"></label><div class="ways"><div><h3>빠른 매치</h3><p>열려 있는 공개 방에 들어가요. 없으면 새로 열어요.</p><button class="cta" data-act="quick" data-first>빠른 매치</button></div><div><h3>친구와 하기</h3><p>방을 만들고 코드를 알려 주거나, 받은 코드를 넣어요.</p><div class="codein"><button class="ghost" data-act="host">방 만들기</button><form data-form="join"><input id="code" maxlength="5" placeholder="코드 5자리" aria-label="방 코드" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="ghost">참가</button></form></div></div></div><p id="nmsg" role="status"></p><small class="note">닉네임과 경기 상태는 게임 서버를 거쳐 같은 방 사람에게 전달되고, 서버에 저장되지 않아요.</small></section>`,lobby(){if(!ex)return cx.online();let e=ex.rules,t=ex.host,n=(e,n,r,i)=>t?ax(e,n,r,i):`<div class="opt"><span>${n}</span><div><b>${r.find(([e])=>e===i)?.[1]??``}</b></div></div>`;return`<header class="sh"><button class="back" data-act="leave">나가기</button><h2>${ex.pub?`공개 방`:`비공개 방`}</h2>${ex.pub?`<p>다른 플레이어가 들어오면 함께 달려요</p>`:`<p>친구에게 이 코드를 알려 주세요</p>`}</header><section class="room">${ex.pub?``:`<div class="code"><b>${b8(ex.code)}</b><button class="ghost" data-act="copy">초대 링크 복사</button></div>`}<ul class="players">${ex.players.map(e=>`<li class="${e.pid===ex.pid?`me`:``}"><i style="background:${o6[e.team].ui}"></i><b>${b8(e.name)}</b><span>${o6[e.team].ko}</span><small>${e.host?`방장`:e.ping?e.ping+`ms`:``}</small></li>`).join(``)}</ul><div class="opt teams"><span>내 팀</span><div>${o6.map((e,t)=>`<button data-nt="${t}" aria-label="${e.ko}" aria-pressed="${t===J.team}" style="background:linear-gradient(90deg,${e.c1} 60%,${e.c3} 60%)"></button>`).join(``)}</div></div></section>
<section class="opts rules">${rx(e.track,`big`)}${n(`n-track`,`서킷`,rv.map(e=>[e.id,e.name]),e.track)}${n(`n-cond`,`날씨`,Object.entries(x8),e.cond)}${n(`n-laps`,`랩 수`,[2,3,5,10,15].map(e=>[e,e+``]),e.laps)}${n(`n-field`,`출전 대수`,i8.map(e=>[e,e?e+`대`:`사람만`]),e.field)}${n(`n-ai`,`AI 실력`,Object.entries(S8),e.ai)}${ax(`tyre`,`내 출발 타이어`,C8,J.tyre)}${ax(`level`,`내 주행 보조`,[[`easy`,`많이`],[`normal`,`보통`],[`pro`,`적게`]],J.level)}<div class="act">${t?`<button class="cta" data-act="nstart">경기 시작</button>${ex.auto?`<p class="wait">${ex.auto}초 뒤 자동으로 출발해요</p>`:``}`:`<p class="wait">${ex.auto?`${ex.auto}초 뒤 자동으로 출발해요`:ex.far===`lobby`?`방장이 시작하면 바로 출발해요`:`경기가 끝나기를 기다리고 있어요`}</p>`}</div></section>`}};function lx(e){e&&J.cond===`mixed`&&(J.cond=`day`,w8.setCond(`day`));let t=iv(J.track);dv(t);let n=q.rec.best?.[C6(t.id,J.cond)];return`${ox(e?`타임 트라이얼`:`레이스`,e?`혼자 달리며 최고 기록의 고스트를 쫓아요`:`19대의 AI와 순위를 겨뤄요`)}<section class="tracks"><ul>${rv.map(e=>{let n=dv(e),r=ix(e.id);return`<li><button data-track="${e.id}" aria-pressed="${e.id===t.id}">${rx(e.id)}<span><b>${e.name}</b><small>${(n.len/1e3).toFixed(2)} km · 코너 ${n.turns}개${r?` · ${c6(r)}`:``}</small></span></button></li>`}).join(``)}</ul></section>
<section class="opts">${rx(t.id,`big`)}<p class="blurb"><b>${t.place}</b> ${t.blurb}</p>${e?``:ax(`laps`,`랩 수`,[[3,`3`],[5,`5`],[10,`10`],[15,`15`],[20,`20`]],J.laps,ry(J.laps)?`그랑프리: 마른 노면에서는 타이어 두 종류를 꼭 써야 해요. 우승 25점.`:`스프린트: 피트스톱 없이도 완주할 수 있어요. 우승 8점.`)+ax(`quali`,`예선`,[[0,`건너뛰기`],[1,`한 랩`]],J.quali)}${ax(`cond`,`날씨`,Object.entries(x8).filter(([t])=>!e||t!==`mixed`),J.cond,J.cond===`mixed`?`경기 중에 비가 오거나 그쳐요. 인터와 웨트로 갈아탈 때를 골라야 해요.`:``)}${ax(`tyre`,e?`타이어`:`출발 타이어`,C8,J.tyre)}${ax(`level`,`난이도`,Object.entries(S8),J.level,w8.LEVEL_TEXT[J.level])}${e?`<p class="blurb">${x8[J.cond]} 최고 기록 <b class="num">${n?c6(n):`아직 없어요`}</b></p>`:``}<div class="act"><button class="cta" data-act="${e?`gott`:`gorace`}" data-first>${e?`기록 도전`:`그리드로 이동`}</button></div></section>`}function ux(){let e=T6();v8(`#top`).innerHTML=`<b>${b8(q.name||`드라이버`)}</b><span>레벨 ${e.n}</span><i><em style="width:${e.xp/e.need*100}%"></em></i><span class="cr">${q.credits.toLocaleString()} 크레딧</span>`}function dx(){let e=document.activeElement,t=e?.dataset&&Object.entries(e.dataset)[0],n=e?.parentNode?.parentNode?.dataset?.k,r=[...y8().querySelectorAll(`section,ul`)].map(e=>e.scrollTop);y8().className=`s-`+T8,y8().innerHTML=cx[T8](),ux(),[...y8().querySelectorAll(`section,ul`)].forEach((e,t)=>{e.scrollTop=r[t]||0}),t&&[...y8().querySelectorAll(`[data-${t[0]}]`)].find(e=>e.dataset[t[0]]===t[1]&&(!n||e.parentNode?.parentNode?.dataset?.k===n))?.focus({preventScroll:!0})}var fx={esc:b8,show(e){e===`lobby`&&!ex&&(e=`online`),e===`lobby`&&ex.back(),T8=e,v8(`#menu`).hidden=!1,v8(`#scr`).innerHTML=``,v8(`#menu`).scrollTop=0,dx(),y8().querySelector(`[data-first]`)?.focus({preventScroll:!0})},toast(e){let t=document.createElement(`div`);for(t.textContent=e,v8(`#toast`).append(t);v8(`#toast`).childElementCount>3;)v8(`#toast`).firstChild.remove();setTimeout(()=>t.remove(),4200)},radioLine(e,t){if(t===`trust`&&nx()<3)return null;let n=e.radio?.[t];return n&&{name:lb[n[0]].name,text:n[2],art:db(n[0],n[1]).replace(`viewBox="0 0 400 520"`,`viewBox="72 62 256 262"`)}},storyWin(e,t){let n=sb.indexOf(e);px(e,`win`,()=>{let e=n===q.story.done;if(e){q.story.done++;let e=300+n*80,t=E6(e,e);fx.toast(`${n+1}장 완료. +${e} XP, +${e} 크레딧`),t&&fx.toast(`레벨 ${t} 달성`),E8=Math.min(n+1,sb.length-1)}S6(),fx.show(`story`),e&&n===sb.length-1&&w8.sheet(`<h2>시즌을 완주했어요</h2><p>전화 한 통으로 시작한 이야기가 여기서 끝나요. 완결 기념 리버리 '챔피언 화이트'가 차고에 도착했어요.</p>`,[[`차고로`,()=>fx.show(`garage`)],[`홈으로`,()=>fx.show(`home`)]])})},storyRetry:e=>e.race.aiK*(1-.012*Math.min(5,q.story.tries?.[sb.indexOf(e)]||0)),storyFail(e){let t=q.story.tries||={},n=sb.indexOf(e);t[n]=(t[n]||0)+1,S6()},storyLose(e){px(e,`lose`,()=>fx.show(`story`))}};function px(e,t,n){let r=v8(`#scene`),i=sb.indexOf(e),a=cb(e[t],nx()),o=-1,s=0,c=``,l=!1;v8(`#menu`).hidden=!0,w8.pick(0,void 0,!0),r.hidden=!1,r.innerHTML=`<div class="stage"></div><div class="talk" aria-live="polite"><h3></h3><p></p><div class="pick"></div></div><button class="skip">건너뛰기</button><span class="where">${e.sub}</span>`;let u=r.querySelector(`.stage`),d=r.querySelector(`h3`),f=r.querySelector(`.talk p`),p=r.querySelector(`.pick`),m=()=>{l||(l=!0,clearInterval(s),removeEventListener(`keydown`,_,!0),r.hidden=!0,r.innerHTML=``,w8.pick(J.team),n())},h=e=>{c=e;let t=0;clearInterval(s),f.textContent=``,matchMedia(`(prefers-reduced-motion:reduce)`).matches?(f.textContent=e,s=0):s=setInterval(()=>{t+=1,f.textContent=e.slice(0,t),t>=e.length&&(clearInterval(s),s=0)},24)},g=()=>{if(s){clearInterval(s),s=0,f.textContent=c;return}if(p.childElementCount)return;if(++o>=a.length){m();return}let e=a[o];if(e.pick){d.innerHTML=`선택`,f.textContent=``,p.innerHTML=e.pick.map((e,t)=>`<button data-n="${t}">${e[0]}</button>`).join(``),p.firstChild.focus();return}let[t,n,i]=e,l=t===`me`;d.innerHTML=l?b8(q.name||`나`):`${lb[t].name}<small>${lb[t].role}</small>`,r.classList.toggle(`mine`,l),u.dataset.w!==t+n&&(u.innerHTML=db(t,n,u.dataset.p===t?``:`enter`),u.dataset.w=t+n,u.dataset.p=t),h(i)},_=e=>{e.target.closest?.(`.pick,.skip`)&&[`Enter`,`Space`].includes(e.code)||([`Enter`,`Space`,`ArrowRight`].includes(e.code)?(e.preventDefault(),e.stopPropagation(),e.repeat||g()):e.code===`Escape`&&(e.preventDefault(),e.stopPropagation(),y()))},v=e=>{let n=a[o].pick[e];(q.story.picks||={})[i+t]=n[1],S6(),p.innerHTML=``,a=[...a.slice(0,o+1),[`me`,`n`,n[0]],...n[2],...a.slice(o+1)],g()},y=()=>{let e=a.findIndex((e,t)=>t>o&&e.pick);clearInterval(s),s=0,p.childElementCount||(e<0?m():(o=e-1,g()))};r.onclick=e=>{let t=e.target.closest(`button`);t?.classList.contains(`skip`)?y():t?.dataset.n?v(+t.dataset.n):g()},addEventListener(`keydown`,_,!0),g()}var mx={none:`그 코드의 방을 찾지 못했어요. 코드가 맞는지, 방장이 게임 화면을 켜 두었는지 확인해 주세요.`,full:`방이 가득 찼어요.`,busy:`이미 경기 중인 방이에요. 잠시 뒤에 다시 시도해 주세요.`,ver:`방장과 게임 버전이 달라요. 둘 다 새로고침해 주세요.`,away:`방장이 자리를 비웠어요. 방장에게 게임 화면을 다시 열어 달라고 해 주세요.`,off:`온라인 서버를 준비하고 있어요. 곧 열려요.`,server:`게임 서버에 닿지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.`},hx=!1,gx=e=>{e===`away`&&vx(`방장이 잠깐 자리를 비웠어요. 돌아오기를 기다리고 있어요.`)};async function _x(e,t){if(hx)return;if(!q.name){vx(`닉네임을 먼저 정해 주세요.`),v8(`#nick`)?.focus();return}hx=!0;let n={name:q.name,team:J.team};vx(e===`quick`?`열려 있는 방을 찾고 있어요.`:`연결하고 있어요.`);try{let r=e===`quick`?await h8(n):e===`host`?await new f8(n).create():await new f8(n).join(t,gx);ex=r,r.level=J.level,r.onRoom=()=>{T8===`lobby`&&!v8(`#menu`).hidden&&dx()},r.onLoad=e=>{yx(),w8.startOnline(r,e)},r.onLost=()=>{ex=null,fx.show(`online`),vx(r.host?`게임 서버와 연결이 끊겼어요.`:`방장이 나가서 방이 닫혔어요.`)},r.onLeft=(e,t)=>fx.toast(`${t} 님이 나갔어요`),r.host&&r.setRules({track:J.track,cond:J.cond,laps:[2,3,5,10,15].includes(J.laps)?J.laps:3}),fx.show(`lobby`)}catch(e){vx(mx[e.message]||mx.server)}hx=!1}var vx=e=>{let t=v8(`#nmsg`);t&&(t.textContent=e)},yx=()=>{v8(`#scene`).hidden=!0,v8(`#panel`).hidden=!0},bx=()=>{ex=null},xx=e=>document.querySelector(e),Sx=q.set,Cx=S6,Y={mode:`race`,track:`hanbit`,laps:3,level:`normal`,cond:`day`,team:0},wx={easy:{ai:.87,as:{tc:1,abs:1,stab:1},brake:!0,line:!0,dmg:.3,t:`제동 보조, 자동 DRS, 주행 라인이 모두 켜져요.`},normal:{ai:.925,as:{tc:1,abs:1,stab:1},line:!0,dmg:.7,t:`주행 라인을 보면서 직접 제동해요. TC와 ABS는 켜져요.`},pro:{ai:.985,as:{tc:.72,abs:.55,stab:.6},dmg:1,t:`주행 라인이 없고 TC와 ABS가 약해요. 신호 전에 움직이면 페널티예요.`}},Tx=(e,t)=>(xx(`#load i`).style.width=e+`%`,t&&(xx(`#load span`).textContent=t),new Promise(e=>setTimeout(e,30))),Ex=new _0({canvas:xx(`#gl`),antialias:!1,powerPreference:`high-performance`});Ex.shadowMap.enabled=!0,Ex.shadowMap.type=1,Ex.toneMapping=4;var e5=Object.fromEntries(Object.entries(wx).map(([e,t])=>[e,t.t])),t5=new bf(62,1,.08,5200),n5,r5,i5,X,a5,o5,Z,s5,c5=new a6,l5=[],Q=null,u5=`load`,d5=0,f5=0,p5=0,m5,h5,g5,_5=null,v5=[],y5=!1,b5=null,x5,S5=1,C5=0,w5,T5=0,E5=null,e7,t7=!1,n7=null,$=null,r7={uniforms:{tDiffuse:{value:null},amt:{value:0},asp:{value:1},t:{value:0},vig:{value:.32},expo:{value:1}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform float amt,asp,t,vig,expo;
vec3 aces(vec3 c){const mat3 A=mat3(vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));const mat3 B=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));c=A*(c*expo/.6);c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(B*c,0.,1.);}
vec3 srgb(vec3 c){return mix(1.055*pow(c,vec3(.41666))-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}
void main(){vec2 c=vec2(.5,.54),d=v-c;float r=length(d*vec2(asp,1.));float m=amt*smoothstep(.26,.95,r);vec3 o=texture2D(tDiffuse,v).rgb;if(m>.0008){float j=h(v);vec3 s=vec3(0.);for(int i=0;i<8;i++){s+=min(texture2D(tDiffuse,v-d*m*((float(i)+j)/8.)).rgb,vec3(12.));}o=s/8.;}o*=1.-vig*smoothstep(.45,1.15,r);o=srgb(aces(o));o+=(h(v+.37)-.5)*.014;gl_FragColor=vec4(o,1.);}`};function i7(){let e=innerWidth,t=innerHeight,n={low:.7,medium:1,high:Math.min(devicePixelRatio,1.75),auto:Math.min(devicePixelRatio,1.25)}[Sx.gfx]*(Sx.gfx===`auto`?S5:1);t5.aspect=e/t,t5.updateProjectionMatrix(),Ex.setPixelRatio(n),Ex.setSize(e,t,!1),n5?.setPixelRatio(n),n5?.setSize(e,t),i5&&(i5.uniforms.asp.value=e/t)}function a7(e){let t=Sx.gfx===`low`;if(r5&&(r5.enabled=!t),n5){let e=Sx.gfx===`high`?4:2;for(let t of[n5.renderTarget1,n5.renderTarget2])t.samples!==e&&(t.samples=e,t.dispose())}let n=t?1024:Sx.gfx===`high`?4096:2048;a5&&a5.sun.shadow.mapSize.x!==n&&(a5.sun.shadow.mapSize.set(n,n),a5.sun.shadow.map?.dispose(),a5.sun.shadow.map=null),e||(S5=1),i7()}function o7(e){let t=iv(e);if(X?.def===t)return;let n=a5;n&&(f7(),u7(),n.dispose()),X=uv(t),c7.p=null,S9.p=null,E7.b=null,a5=new c2(X,Ex),e7.scene=a5.scene,o5=new i6(a5.scene,X),Z=new l6(X),c7(),w5=[];for(let e=60;e<X.len;e+=290){let n=Math.round(e/X.ds)%X.N,r=X.k[n]>0?-1:1,i=r>0?X.L:X.R,a=X.pos(e,r*(i.w[n]+(t.street?.2:3)));w5.push({s:e,v:new V(a.x,a.y+5.2,a.z)})}l9=-1}async function s7(e,t){if(X.def.id!==iv(e).id){let n=xx(`#load`);n.hidden=!1,n.style.opacity=1,t7=!0,await Tx(30,iv(e).name+` 서킷으로 이동하고 있어요`),await new Promise(e=>setTimeout(e,60)),o7(e),await Tx(85),a5.setCondition(t||a5.condName||`day`),a7(!0),Ex.compile(a5.scene,t5),await Tx(100),t7=!1,n.style.opacity=0,setTimeout(()=>{n.hidden=!0},450),u5===`menu`&&d7(Sx.team)}else t&&a5.condName!==t&&a5.setCondition(t)}function c7(){let e={uS:{value:0},uV:{value:50},L:{value:X.len}};h5=new U(a5.ribbon((e,t)=>{let n=e*X.ds,r=X.line.dAt(n);return[[r-.24,.025,0,n,l7(n)],[r+.24,.025,1,n,l7(n)]]},0,X.N,1),new bu({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-7,uniforms:e,vertexShader:`attribute vec4 aT;varying vec4 v;void main(){v=aT;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 v;uniform float uS,uV,L;void main(){float D=mod(v.y-uS+L,L);if(D>230.||D<4.)discard;float need=sqrt(v.z*v.z+2.*30.*D);float r=uV/need;vec3 c=mix(vec3(.04,.62,.22),vec3(.95,.62,.03),smoothstep(.90,.97,r));c=mix(c,vec3(.90,.05,.04),smoothstep(.99,1.05,r));float f=fract(v.y/3.2+abs(v.x-.5)*.35);float a=smoothstep(.0,.06,f)*(1.-smoothstep(.58,.64,f));a*=smoothstep(4.,12.,D)*(1.-smoothstep(120.,230.,D));gl_FragColor=vec4(c,a*.78);}`})),h5.renderOrder=4,h5.visible=!1,h5.userData.u=e,a5.scene.add(h5)}function l7(e){return(c7.p||=ty(X,0,.95)).at(e)}function u7(){x5&&=(x5.v.mirT.dispose(),a5.scene.remove(x5.v.root),null)}function d7(e,t=q.livery,n){let r=nb(o6[e],t);n||(Sx.team=e,Cx()),document.documentElement.style.setProperty(`--ac`,r.ui),document.documentElement.style.setProperty(`--on`,(e=>e.r*.2126+e.g*.7152+e.b*.0722)(new H(r.ui))>.3?`#0b0e12`:`#fff`),u7();let i=new Sv(X);i.place(X.len-10,-1);let a=new x3(r,r.d[0][2],r.d[0][1],!0);a5.scene.add(a.root),x5={c:i,v:a}}function f7(){for(let e of l5)a5.scene.remove(e.v.root),e.v.mirT?.dispose();g5&&=(a5.scene.remove(g5.v.root),null),l5=[],Q=null,o5?.clear()}function p7(e=`home`){x7(),f7(),u5=`menu`,y5=!1,c5.quiet(),v7(null),xx(`#menu`).hidden=!1,xx(`#hud`).hidden=!0,xx(`#touch`).hidden=!0,xx(`#panel`).hidden=!0,h5.visible=!1;for(let e of a5.startLights)e.emissiveIntensity=0;d7(Sx.team),fx.show(e)}function m7(e,t,n){let r=xx(`#panel`);r.innerHTML=`<div class="in${n?` wide`:``}">${e}<div class="row">${t.map((e,t)=>`<button class="${t?`ghost`:`cta`}" data-i="${t}">${e[0]}</button>`).join(``)}</div></div>`,r.hidden=!1,r.onclick=e=>{let n=e.target.dataset?.i;n!==void 0&&(r.hidden=!0,t[n][1]())},r.querySelector(`.cta`).focus({preventScroll:!0})}var h7=matchMedia(`(pointer:coarse)`).matches&&!matchMedia(`(any-pointer:fine)`).matches?`<div class="keys">${[[`왼쪽 패드`,`좌우로 밀어서 조향`],[`가속 · 브레이크`,`누르는 동안 작동`],[`ERS`,`누르는 동안 추가 출력`],[`DRS`,`계기판의 DRS가 초록색일 때 누르면 뒷날개가 열려요`],[`피트`,`피트인 예약과 취소. 예약하면 타이어를 고를 수 있고, 피트 안에서는 저절로 달려요`],[`Ⅱ`,`일시정지`]].map(([e,t])=>`<div><kbd>${e}</kbd></div><span>${t}</span>`).join(``)}</div>`:`<div class="keys"><div><kbd>↑</kbd><kbd>W</kbd></div><span>가속</span><div><kbd>↓</kbd><kbd>S</kbd></div><span>브레이크. 멈춘 뒤 계속 누르면 후진</span><div><kbd>←</kbd><kbd>→</kbd></div><span>조향</span><div><kbd>Shift</kbd></div><span>ERS 추가 출력 (누르는 동안)</span><div><kbd>Space</kbd></div><span>DRS 열기 (구간 안에서 활성화됐을 때). 뒷날개가 열려요</span><div><kbd>F</kbd></div><span>피트인 예약과 취소. 직선 끝 오른쪽 PIT 표지로 들어가요</span><div><kbd>1</kbd>~<kbd>5</kbd></div><span>다음 타이어: 소프트, 미디엄, 하드, 인터, 웨트</span><div><kbd>C</kbd></div><span>카메라 전환: 추적, T캠, 콕핏, 노즈, 중계</span><div><kbd>B</kbd></div><span>뒤 보기</span><div><kbd>M</kbd> <kbd>Q</kbd><kbd>E</kbd></div><span>수동 변속 전환, 기어 내리기와 올리기</span><div><kbd>R</kbd></div><span>트랙으로 복귀</span><div><kbd>Esc</kbd></div><span>일시정지</span></div><p style="margin-top:14px">게임패드도 연결하면 바로 쓸 수 있어요. RT 가속, LT 브레이크, A DRS, X ERS, Y 카메라, 십자키 위 피트 예약, 십자키 좌우 타이어 선택이에요.</p>`;function g7(){if(y5||u5===`menu`||u5===`load`||u5===`done`)return;if(n7){xx(`#panel`).hidden&&m7(`<h2>온라인 경기 중이에요</h2><p>온라인에서는 경기가 멈추지 않아요.</p>`,[[`계속 달리기`,()=>{}],[`나가기`,()=>{e9(),p7(`online`)}]]);return}y5=!0,c5.quiet();let e=Y;m7(`<h2>일시정지</h2><p>준비되면 계속 달리세요.</p>`,[[`계속하기`,()=>{y5=!1}],[`다시 시작`,()=>C7(e)],[`조작법`,()=>{(function(e){m7(`<h2>조작법</h2>${h7}`,[[`닫기`,e||(()=>{})]])})(()=>{y5=!1,g7()})}],[`나가기`,()=>p7(e.story?`story`:e.mode===`tt`?`tt`:`race`)]])}var _7=0;function v7(e){let t=xx(`#radio`);e?(t.innerHTML=e.art+`<div><b></b><p></p></div>`,t.querySelector(`b`).textContent=e.name,t.querySelector(`p`).textContent=e.text,t.hidden=!1,_7=3.2+e.text.length*.075,c5.burst(2400,.06,.1,`bandpass`)):(t.hidden=!0,_7=0)}var y7=new Set;function b7(e){let t=Y.story;if(!t||y7.has(e))return;let n=fx.radioLine(t,e);n&&(y7.add(e),v7(n))}function x7(e){if(!Q||Q.flushed)return;Q.flushed=!0;let t=Q.st;for(let n of ob({...t,mode:Y.mode,cond:Y.cond,track:Y.track,...e}))fx.toast(`퀘스트 완료: `+n.t)}var S7=e=>{let t=e.replace(/[^A-Za-z0-9]/g,``);return t.length>1?t.slice(0,3).toUpperCase():e.trim().slice(0,2)};async function C7(e){if(t7)return;Y={track:Sx.track,...e},await s7(Y.track,Y.cond),x7(),f7(),u7(),c5.start(),xx(`#menu`).hidden=!0,xx(`#panel`).hidden=!0,xx(`#hud`).hidden=!1,xx(`#touch`).hidden=!s5.touch,document.body.classList.toggle(`touch`,s5.touch),y5=!1,v7(null),y7.clear();let t=wx[Y.level],n=Y.mode===`tt`;$=cy(X,X.speeds||=function(e){let t=Array.from({length:13},(t,n)=>ty(e,0,.34+.06*n));return{lap:ty(e).lap,lapAt(e){let n=G((e-.34)/.06,0,11.999),r=n|0;return t[r].lap+(t[r+1].lap-t[r].lap)*(n-r)},at(e,n=1){let r=G((n-.34)/.06,0,11.999),i=r|0,a=t[i].at(e);return a+(t[i+1].at(e)-a)*(r-i)}}}(X),Y.laps,a5.cond.wet,{mixed:Y.cond===`mixed`,seed:Y.seed??Math.random()*1e6|0,host:!n7||n7.host,on:!n,time:0}),$.dur=Y.laps*$.set.lap*1.12,$.mixed&&dy($,0);let r=$.wet;m5=$.set,T5=f5=0,E5=null,s5.manual=!1;let i=C6(Y.track,Y.cond),a=q.rec,o=a.ghost?.[i];if(function(e,t){if(e.grid)return e.grid.map(t=>({t:t.pid===e.pid?nb(o6[t.ti],q.livery):o6[t.ti],ti:t.ti,d:[t.name,t.code,t.num],sk:t.sk,me:t.pid===e.pid,pid:t.pid}));let n=[];o6.forEach((t,r)=>t.d.forEach((i,a)=>n.push({t,ti:r,d:i,sk:t.pace*(1-a*.003)*(1-(r*7+a*5)%6*9e-4)*(e.boost?.[i[1]]||1)})));let r=n.find(t=>t.ti===e.team);if(r.me=!0,r.t=nb(r.t,q.livery),q.name&&(r.d=[q.name,S7(q.name),r.d[2]]),e.mode===`tt`)return[r];if(e.order)return e.order.map(e=>n.find(t=>e===`*`?t===r:t!==r&&t.d[1]===e)).filter(Boolean);let i=e.with||[],a=n.filter(e=>e!==r).sort((e,t)=>i.includes(t.d[1])-i.includes(e.d[1])||t.sk-e.sk).slice(0,(e.field||20)-1).sort((e,t)=>t.sk-e.sk);return a.splice(Math.min(e.start??{easy:9,normal:11,pro:13}[e.level],a.length),0,r),a}(Y,t).forEach((e,i)=>{let a=!!e.me,o=new Sv(X,a?t.as:{});n?(o.place(X.len-420,X.line.dAt(X.len-420)),o.vx=55,o.gear=5):o.place(X.len-14.2-i*8,i%2?-2.8:2.8),o.wet=r,o.dmgK=a?t.dmg*(Y.goal?.4:1):.65;let s=new x3(e.t,e.d[2],e.d[1],a);a5.scene.add(s.root),s.mat.userData.u.uRain.value=r;let c={id:i,car:o,v:s,t:e.t,name:e.d[0],code:e.d[1],me:a,pid:e.pid,lap:-1,lastS:o.p.s,prog:0,laps:[],best:0,sec:[],secIdx:0,lapT:0,pen:0,warn:0,tp:[],drsOK:[0,0],fin:0,bs:[0,0,0],start:i,ti:e.ti,out:0,stint:[],offSeen:0};{let e=Sx.tyre===`auto`||!fv[Sx.tyre]?r>.1?yv(r,1,Y.laps):n||!$.gp?0:1:+Sx.tyre;ly(c,$,a?e:function(e,t){if(e.wet>.1)return yv(e.wet,1,e.laps);if(!e.gp)return sy(t+3)<.75?0:1;let n=sy(t+1.3);return n<.5?1:n<.82?0:2}($,i+(Y.seed??$.seed)%977)),function(e,t){let n=[.4,.54,.68][e.car.ty]??.5;e.plan=t.gp?G(Math.round(t.laps*n-1+(sy(e.id*3.1+t.laps)-.5)*Math.max(1,t.laps*.16)),1,t.laps-2):99}(c,$),n&&(o.temp=95)}c.dr=new vy(o,m5,t.ai*e.sk*(Y.aiK||1),(i*.37+.11)%1),n7&&!a&&(e.pid||!n7.host)&&(c.net={ex:0,ez:0,ep:0}),l5.push(c),a&&(Q=c)}),Q.st={top:0,dist:0,pass:0,drs:0,ers:0,hits:0,off:0,clean:0,lapsDone:0,pit:0},f9=Q,$.vs=!1,$.yel=!1,$.gp&&!n&&r<.1&&setTimeout(()=>{u5===`grid`&&Z.msg(`그랑프리 규칙: 마른 타이어 두 종류를 꼭 써야 해요`,`#ffd83a`,6)},4200),Y.goal?.type===`beat`&&(Q.rival=l5.find(e=>e.code===Y.goal.code)),n&&o&&!Y.quali){let e=new x3(o6[o.team],``,``,!1);e.root.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.material=new us({color:0x9fd0ff,transparent:!0,opacity:.16,depthWrite:!1}))}),e.blob.visible=!1,a5.scene.add(e.root),g5={v:e,d:o.d,time:o.time}}n&&(Q.bestAll=a.best?.[i]||0,Q.best=Q.bestAll,Q.bs=[...a.bs?.[i]||[0,0,0]]),_5=n?[]:null,h5.visible=!!t.line,w7(),Z.reset(l5,Q,Y,X),u5=n?`race`:`grid`,b5=n||n7?null:{t:0,n:0,hold:.4+Math.random()*1.7},n7?Z.msg(`다른 플레이어를 기다리고 있어요`,`#fff`,5):Y.quali?Z.msg(`예선이에요. 출발선부터 한 랩의 기록으로 그리드가 정해져요`,`#ffd83a`,6):n?Z.msg(`출발선을 지나면 계측을 시작해요`,`#fff`,4):Z.msg(`${Q.start+1}번 그리드에서 출발해요`,Q.t.ui,4),Y.goal&&Z.msg(`목표: `+Y.goal.t,`#ffd83a`,6),s9=!0,nS=0}function w7(){for(let e of l5)e.prog=e.lap*X.len+(e.fin?0:e.car.p.s);let e=e=>e.fin&&e.lap>=Y.laps?1:0;(v5=[...l5].sort((t,n)=>e(n)-e(t)||+!!t.out-!!n.out||(e(t)?t.fin-n.fin:n.prog-t.prog))).forEach((e,t)=>{e.pos=t+1})}function T7(e,t){let n=e.car.p.s,r=X.len,i=Y.mode===`tt`;if(e.fin||e.out){e.lastS=n;return}let a=e.lastS>r*.8&&n<r*.2,o=e.lastS<r*.2&&n>r*.8;e.lap>=0&&(e.lapT+=t);let s=[X.sectors[0],X.sectors[1]];if(e.lap>=0&&e.secIdx<2&&n>s[e.secIdx]&&n<s[e.secIdx]+200&&E7(e,e.secIdx),a){if(e.lap>=0&&e.secIdx===2&&!e.back){E7(e,2);let t=e.lapT,n=!e.inval;if(e.laps.push(t),e.lastLap=t,n&&(!e.best||t<e.best)&&(e.best=t,e.me&&i?function(e,t){let n=q.rec,r=C6(Y.track,Y.cond);if(Q.st.record=t,n.best={...n.best,[r]:t},n.bs={...n.bs,[r]:e.bs},_5?.length){let e={team:Y.team,time:t,at:Date.now(),d:_5.map(e=>e.map(e=>+e.toFixed(2)))};n.ghost={...n.ghost,[r]:e},g5&&(g5.d=e.d,g5.time=t)}Cx(),Z.msg(`새 기록! `+c6(t),`#c64dff`,4)}(e,t):e.me&&e.laps.length>1&&Z.msg(`개인 최고 랩 `+c6(t),`#2be07f`)),n&&!i&&(!E5||t<E5.t)&&(E5={t,e},e.me&&e.laps.length>1&&Z.msg(`패스티스트 랩! `+c6(t),`#c64dff`)),e.me&&Y.quali){{let e=n?t:0;u5=`done`;let r=Y.quali,i=wx[r.level],a=gv(yv($.wet,1,3),$.wet),o=$.set.lapAt(a)*.994,s=o6.flatMap((e,t)=>e.d.map((n,r)=>({code:n[1],name:n[0],t:e,i:t,j:r,sk:i.ai*e.pace*(1-r*.003)}))).filter(e=>e.i!==r.team||e.j!==0).map(e=>{let t=1-e.sk;return{...e,time:o*(1.012+.9*t+1.2*t*t)+(Math.random()-.35)*.5}});s.push({code:`*`,name:Q.name,t:Q.t,time:e||999,me:1}),s.sort((e,t)=>e.time-t.time);let c=s.findIndex(e=>e.me)+1;x7(),m7(`<h2>${c===1?`폴 포지션이에요`:`${c}번 그리드예요`}</h2><p>${e?`예선 기록으로 출발 순서가 정해졌어요.`:`트랙을 벗어나 기록이 지워졌어요. 맨 뒤에서 출발해요.`}</p><table><tr><th>그리드</th><th>드라이버</th><th>팀</th><th>기록</th></tr>${s.map((e,t)=>`<tr class="${e.me?`me`:``}"><td>${t+1}</td><td><i style="background:${e.t.ui}"></i>${fx.esc(e.name)}</td><td>${e.t.ko}</td><td>${e.time>900?`기록 없음`:c6(e.time)}</td></tr>`).join(``)}</table>`,[[`레이스로`,()=>C7({...r,order:s.map(e=>e.code)})],[`나가기`,()=>p7(`race`)]])}return}e.me&&(e.st.lapsDone++,n&&e.st.clean++),e.lap++,e.lapT=0,e.secIdx=0,e.me&&!i&&e.lap===Y.laps-1&&(Z.msg(`마지막 랩이에요`,`#fff`),b7(`last`)),!i&&!e.net&&(e.lap>=Y.laps||l5.some(e=>e.fin))&&(e.fin=f5+e.pen,n7&&n7.fin(e),e.laps.n=e.lap,e.me&&function(){T5=f5,w7();let e=Q.pos;b7(`fin`),Z.msg(e===1?`우승이에요!`:`${v5.indexOf(Q)+1}위로 완주했어요`,Q.t.ui,6),u5=`fin`}())}else e.back?e.back=!1:(e.lap++,e.lapT=i?0:f5,e.secIdx=0);e.inval=!1,e.me&&_5&&(_5=[]),e.me&&Z.newLap()}else o&&(e.back=!0);e.lastS=n;let c=Math.floor((e.lap*r+n)/50);c>(e.k??-1)&&(e.tp[c]=f5,e.k=c)}function E7(e,t){let n=e.lapT-(t?e.sec[t-1]:0),r=E7.b||={};e.sec[t]=e.lapT,e.secIdx=t+1;let i=Y.cond+t,a=`y`;(!e.bs[t]||n<e.bs[t])&&(a=`g`,e.bs[t]=n),f5<(E7.t||0)&&(E7.b={}),E7.t=f5,(!r[i]||n<r[i])&&(r[i]=n,a=`p`),e.me&&Z.sector(t,a)}function e9(){n7?.close(),n7=null,bx()}async function t9(e,t){n7=e,t.pid,e.onGo=t=>{u5===`grid`&&(b5={t,n:0,hold:e.hold},Z.msg(`곧 출발해요`,`#2be07f`,2))},e.onState=n9,e.onFin=(e,t,n,r,i)=>{let a=l5[e];a&&a.net&&(a.fin=t,a.pen=r,a.lap=i,a.best=n,n&&(!E5||n<E5.t)&&(E5={t:n,e:a}))},e.onLeft=(e,t)=>{let n=l5.find(t=>t.pid===e);n&&(n.pid=null,n7?.host&&(n.net=null)),u5!==`menu`&&Z.msg(`${t} 님이 나갔어요. AI가 이어서 달려요`,`#ffd83a`,4)},e.onLost=()=>{e9(),u5===`menu`?(fx.show(`online`),fx.toast(`방장과 연결이 끊겼어요`)):(y5=!0,c5.quiet(),m7(`<h2>연결이 끊겼어요</h2><p>방장이 나갔거나 네트워크가 불안정해요. 경기는 여기서 끝나요.</p>`,[[`온라인으로`,()=>p7(`online`)],[`홈으로`,()=>p7()]]))},await C7(t),n7===e&&(e.ready(),e.goAt&&u5===`grid`&&!b5&&e.onGo(e.lag+(performance.now()-e.goAt)/1e3))}function n9(e,t){if(!n7.host&&u5!==`grid`){let n=e[1]+t-f5;Math.abs(n)<30&&(f5+=Math.abs(n)>.5?n:n*.05)}!n7.host&&$&&($.vsc=G(e[2],0,60));for(let n=3;n+19<=e.length;n+=19){let r=l5[e[n]];r?.net&&g8(r,e,n,t,X)}}function r9(e,t){let n=e.car.p.s,r=e.car,i=Y.mode===`tt`,a=$.wet>.2||$.vsc>0||v5[0].lap<$.lock||r.rw>.7,o=-1;X.drs.forEach((t,r)=>{let s=X.len,c=(e,t)=>{let r=t>=e?t-e:t-e+s;return(n-e+s)%s<r};if(c(t.det,(t.det+30)%s)&&!e[`dd`+r]){e[`dd`+r]=1;let t=i;if(!i&&f5>5&&e.lap>=1||!i&&e.lap===0&&r===0&&f5>30){let n=v5[e.pos-2];if(n&&!n.fin){let r=Math.floor(e.prog/50)-1,i=e.tp[r]-n.tp[r];t=i<1&&i>0}}e.drsOK[r]=t&&!a,t&&!a&&e.me&&Z.msg(`DRS 사용 가능`,`#2be07f`,2)}else c(t.det,(t.det+60)%s)||(e[`dd`+r]=0);c(t.on,t.off)&&(o=r)}),e.zone=o;let s=o>=0&&e.drsOK[o];e.drsCan=s,r.drs&&(!s||a||r.brk>.08)&&(r.drs=!1,o>=0&&(e.drsOK[o]=!1)),s&&!a&&!r.drs&&t&&r.brk<.05&&r.vx>30&&(r.drs=!0,e.me&&c5.burst(1800,.09,.12,`bandpass`))}function i9(e,t){let n=e.car,r=X.rel(n.p.s);if(n.lane||n.p.d<0&&r>X.pit.in0-20&&r<X.pit.out1+10){e.offT=0;return}let i=Math.abs(n.p.d)-.95>7;e.offT=i&&n.v>14?(e.offT||0)+t:0,e.offT>.18&&!e.offM&&(e.offM=1,e.inval=!0,Y.mode===`tt`?Z.msg(`트랙 이탈. 이번 랩은 기록되지 않아요`,`#ffd83a`):(e.warn++,e.warn>3?_9(e,e.warn===4?5:10,`트랙 이탈 누적`):e.warn===3?(g9(`bw`),Z.msg(`흑백기. 다음 트랙 이탈부터 페널티예요`,`#fff`,4)):Z.msg(`트랙 이탈 경고 ${e.warn}/3`,`#ffd83a`))),i||(e.offM=0)}var a9=new V;new V,new V;var o9=new V;new V;var s9=!0,c9=0,l9=-1,u9=()=>innerWidth<820&&innerHeight>500;function d9(e){if(u5===`menu`){let e=x5.v.root.position,t=-.55+Math.sin(d5*.11)*.42,n=u9()?9:7.9;t5.position.set(e.x+Math.cos(t+1.15)*n,e.y+1.35+Math.sin(d5*.17)*.25,e.z+Math.sin(t+1.15)*n),t5.fov=38,t5.lookAt(e.x+(u9()?0:+Math.cos(t+1.15+Math.PI/2)),e.y+(u9()?-.4:.3),e.z+ +!u9()*Math.sin(t+1.15+Math.PI/2)),t5.updateProjectionMatrix();return}let t=f9.car,n=f9.v,r=n.root,i=s5.back,a=G(t.v/90,0,1);n.cockpit=p5===2;let o=t.surf.some(e=>e===1)?1:t.surf.some(e=>e>1)?1.3:0;C5=Math.max(C5*Math.exp(-e*6),o*a*.5,a*a*.12),t.hit>3&&(C5=Math.min(2.5,t.hit*.15));let s=d5,c=(Math.sin(s*71)+Math.sin(s*113))*.5*C5,l=(Math.sin(s*83)+Math.sin(s*127))*.5*C5,u=62;if(p5===0||p5===4){if(p5===4){let e=0,n=1e9;w5.forEach((r,i)=>{let a=Math.abs(r.s-t.p.s-40);a=Math.min(a,X.len-a),i===l9&&(a-=30),a<n&&(n=a,e=i)}),l9=e,t5.position.copy(w5[e].v);let i=t5.position.distanceTo(r.position);o9.copy(r.position).y+=.5,u=G(2*Math.atan(5.2/i)*57.3,7,55),t5.up.set(0,1,0),t5.lookAt(o9),t5.rotateX(l*6e-4),t5.rotateY(c*6e-4)}else{let n=t.v>6&&t.vx>0?Math.atan2(t.vy,t.vx)*.55:0,o=t.psi+n,s=o-c9;s=Math.atan2(Math.sin(s),Math.cos(s)),c9=s9?o:c9+s*G(e*7.5,0,1);let d=c9+(i?Math.PI:0),f=5.9+a*.75+G(t.ax*.006,-.35,.12),p=1.72-a*.12,m=Math.sin(d),h=Math.cos(d);t5.position.set(r.position.x+m*f+c*.012,r.position.y+p+l*.012,r.position.z+h*f);let g=X.height(X.project(t5.position.x,t5.position.z,t.p.i,d9.q||={}))+.5;t5.position.y<g&&(t5.position.y=g),o9.set(r.position.x-m*7,r.position.y+.86+(r.position.y-X.height(d9.q))*0,r.position.z-h*7),t5.up.set(0,1,0),t5.lookAt(o9),u=58+a*17,t5.rotateZ(G(-t.r*.012,-.02,.02))}}else{let e={1:[0,1.16,.52,-.085,66],2:[0,.805,.06,-.045,74],3:[0,.66,-1.35,-.02,78]}[p5],r=n.body;a9.set(e[0],e[1],e[2]),i&&(a9.z=2.75,a9.y=1.05),r.updateWorldMatrix(!0,!1),a9.applyMatrix4(r.matrixWorld),t5.position.copy(a9),r.getWorldQuaternion(t5.quaternion),t5.rotateX(e[3]+l*.0016+(p5===2?G(t.ax*4e-4,-.018,.01):0)),t5.rotateY(c*.0011+(p5===2&&!i?t.steer*.35:0)),i&&t5.rotateY(Math.PI),u=e[4]+a*9}t5.fov+=(u-t5.fov)*(s9||p5===4?1:G(e*5,0,1)),t5.near=p5===2?.05:.12,t5.updateProjectionMatrix(),s9=!1}var f9=null,p9={vsc:`가상 세이프티카`,yellow:`황색기`,blue:`청색기`,bw:`흑백기`},m9=``,h9=0;function g9(e,t=3){m9=e,h9=e?t:0;let n=xx(`#flag`);n.hidden=!e,n.className=e,n.textContent=p9[e]||``}function _9(e,t,n){e.pen+=t,e.me&&Z.msg(`${n}. ${t}초 페널티`,`#ff4545`,4)}var v9=()=>{let e=Q.car,t=Math.max(1,Y.laps-Q.lap-1),n=$.gp&&!ay(Q)&&$.wet<.19&&!pv(e.ty);return yv($.wet,t,Y.laps,n?e.ty:-1)};function y9(e){let t=e.car,n=t.off&~e.offSeen;if(n){for(let r=0;r<7;r++)n>>r&1&&o5.debris.part(e.v,t,r);e.me&&!t.dead&&Z.msg(n&3?`앞날개가 부서졌어요. ${s5.touch?`피트 버튼으로`:`F 키로`} 교체를 예약하세요`:`뒷날개를 잃었어요. 다운포스가 줄어요`,`#ff4545`,5)}e.offSeen=t.off,(!e.stint.length||t.ty!==e.sTy||t.wear<e.sW-.06)&&(e.stint.push(t.ty),e.used|=1<<t.ty),e.sTy=t.ty,e.sW=t.wear,t.dead&&!e.out&&!e.fin&&(e.out=Math.max(f5,.01),Y.mode!==`tt`&&function(e,t){e.host!==!1&&(e.vsc=Math.max(e.vsc,t))}($,$.gp?18:10),e.me?(Z.msg(Y.mode===`tt`?`차가 주행 불능이 됐어요`:`차가 주행 불능이 됐어요. 리타이어예요`,`#ff4545`,6),u5===`race`&&(u5=`fin`,T5=f5)):Z.msg(`${e.name} 리타이어`,`#9aa6b2`,4)),t.hit>4&&(e.hitAt||-1)<d5-.3&&(e.hitAt=d5,o5.crash(t,e.v.root.position.y,t.hit)),e.me&&t.flat.some(e=>e)&&!e.flatTold&&(e.flatTold=1,Z.msg(`펑크예요. 천천히 피트로 돌아가세요`,`#ff4545`,5)),t.flat.some(e=>e)||(e.flatTold=0)}function b9(e,t){e.car.noDmg=!!e.net,t.car.noDmg=!!t.net;let n=e.net?e.car:t.net?t.car:null;if(!n)return ey(e.car,t.car);let{x:r,z:i,vx:a,vy:o,r:s}=n,c=ey(e.car,t.car);return n.x=r,n.z=i,n.vx=a,n.vy=o,n.r=s,c}function x9(e){let t=Q.car,n=Q.st;if(u5!==`race`||(n.top=Math.max(n.top,t.v*3.6),n.dist+=t.v*e,t.ersOn&&(n.ers+=e),t.drs&&!x9.d&&(n.drs++,b7(`drs`)),x9.d=t.drs,n.off=Q.warn,x9.t=(x9.t||0)+e,x9.t<1.5))return;x9.t=0;let r=Q.pos,i=n.p??Q.start+1;f5>8&&(r<i&&(n.pass+=i-r),n.p=r),Y.story&&(f5>4&&b7(`start`),f5>34&&b7(`trust`),Q.lap>=1&&b7(`lap2`),r<=3&&f5>25&&b7(`podium`),r===1&&f5>25&&b7(`lead`),Q.warn>=2&&b7(`warn`),t.wear>.35&&b7(`wear`),Q.rival&&f5>25&&b7(Q.rival.pos>r?`ahead`:`behind`),f5>25&&r>Q.start+3&&b7(`drop`))}function S9(e){d5+=e;let t=wx[Y.level],n=Y.mode===`tt`;if(s5.update(e,Q.car.v),s5.hit(`cam`)&&(p5=(p5+1)%5,s9=!0,Z.msg([`추적 카메라`,`T캠`,`콕핏`,`노즈 카메라`,`중계 카메라`][p5],`#fff`,1.2)),s5.hit(`man`)&&(s5.manual=!s5.manual,Z.msg(s5.manual?`수동 변속`:`자동 변속`,`#fff`,1.4)),function(){let e=Q.pit,t=Q.car,n=-1;for(let e=0;e<5;e++)s5.hit(`t`+(e+1))&&(n=e);let r=+!!s5.hit(`tyr`)-!!s5.hit(`tyl`);r&&(n=((u5===`grid`?t.ty:e.ty)+r+5)%5);let i=s5.hit(`pit`);if(Y.mode!==`tt`){if(u5===`grid`)n>=0&&n!==t.ty&&(!b5||b5.n<5)&&(ly(Q,$,n),Q.stint=[],Z.msg(`${fv[n].ko} 타이어로 출발해요`,fv[n].col,2));else if(!(u5!==`race`||e.st>1)){if(i){if(e.st){e.st=0,Z.msg(`피트인 예약을 취소했어요`,`#fff`,2);return}e.st=1,n<0&&(n=v9())}n>=0&&(!e.st&&!i&&(e.st=1),e.ty=n,Z.msg(`피트인 예약: ${fv[n].ko}`,fv[n].col,2.4))}}}(),s5.hit(`reset`)&&u5===`race`&&!Q.car.lane&&Q.pit.st<2){let e=Q.car;e.place(e.p.s,G(e.p.d,-3,3)),e.vx=8,Q.inval=!0,s9=!0}if(b5){let t=b5;t.t+=e;let n=G(Math.floor(t.t-1.6),0,5);n!==t.n&&(t.n=n,n&&c5.beep(440,.12,.1));let r=t.t>7.6+t.hold;Z.lights(r?0:n,!r),a5.startLights.forEach((e,t)=>{e.emissiveIntensity=!r&&t<n?7:0}),r&&(b5=null,u5=`race`,f5=0,c5.beep(880,.35,.12),Z.lights(0,!1))}let r=u5!==`grid`;r&&(f5+=e),$.time=f5,$.mixed&&dy($,f5),$.wet>.15&&($.wetRace=!0),r&&!n&&function(e,t,n){e.vsc>0&&(e.host!==!1&&(e.vsc=Math.max(0,e.vsc-t)),e.lock=n+1)}($,e,v5[0]?.lap??0),function(){for(let e of l5){let t=e.car,n=0,r=0;for(let i of l5){if(e===i||i.gone||i.car.lane)continue;let a=i.car.p.s-t.p.s;if(a<-X.len/2&&(a+=X.len),a<4||a>65)continue;let o=G(1-(Math.abs(i.car.p.d-t.p.d)-.8)/1.8,0,1)*G(i.car.v/50,0,1);n=Math.max(n,.3*o*(1-(a-4)/61)),r=Math.max(r,.17*o*G(1-(a-6)/34,0,1))}t.tow+=(n-t.tow)*.1,t.dirty+=(r-t.dirty)*.1}}();let i=s5.hit(`drs`);(n||Y.level===`easy`)&&(i||=Y.level===`easy`);for(let a of l5){let o=a.car,s;if(a.gone)continue;if(o.wet=$.wet,a.out&&f5-a.out>15&&(a!==f9||f5-a.out>40)){a.gone=!0,a.v.root.visible=!1;continue}if(r&&!n&&(a.blue=a.out||o.lane?null:gy(a,l5,X.len),a.vcap=$.vsc>0?hy($,o.p.s):0),a.net){_8(a,e,X),y9(a),r&&T7(a,e);continue}let c=!a.me||a.bot;if(r&&!n&&!a.fin&&c&&!a.pit.st&&a.asked!==a.lap){let e=X.rel(o.p.s);if(e>-640&&e<-600){a.asked=a.lap;let e=fy(a,$);e>=0&&(a.pit.st=1,a.pit.ty=e)}}let l=r&&!a.out?py(a,e,l5,$,c||Y.level===`easy`||s5.touch):null;if(a.me&&u5!==`fin`&&u5!==`done`){if(s=a.I||={},s.thr=s5.thr,s.brk=s5.brk,s.steer=s5.steer,s.ers=s5.ers,s.raw=void 0,s.canReverse=!0,s.manual=s5.manual,s.up=s5.hit(`up`),s.down=s5.hit(`down`),a.vcap&&o.vx>a.vcap&&(s.thr=0,o.vx>a.vcap+7&&(s.brk=Math.max(s.brk,.35))),t.brake&&r&&o.vx>15){let e=$.set.at(o.p.s+o.vx*.12,o.pace()*.9),t=o.vx-e;t>1.2?(s.thr=0,s.brk=Math.max(s.brk,G((t-.6)*.3,0,1))):t>0&&(s.thr=Math.min(s.thr,.45))}r||(Y.level===`pro`?o.v>.6&&!a.jump&&(a.jump=1,_9(a,5,`부정 출발`)):(o.rpm+=(4500+s.thr*6300+Math.sin(d5*40)*120-o.rpm)*e*8,o.thr=s.thr,s=null))}else(s=r&&!l&&f5>a.dr.react?a.dr.update(e,a,l5,f5):null)&&(u5===`fin`||u5===`done`)&&a.fin&&(s.thr=Math.min(s.thr,.5),o.vx>50&&(s.brk=Math.max(s.brk,.12)),s.ers=!1),r||(o.rpm=5200+2600*Math.abs(Math.sin(d5*2.1+a.id*1.7))*(b5?.n>3?1.7:1),o.thr=.4);l&&(s=l),a.out&&(s={thr:0,brk:o.v>1?.3:1,raw:o.v>12&&Math.abs(o.p.d)<9?Math.sign(o.p.d||1)*.03:0}),s&&(o.step(e/2,s),s.up=s.down=!1,o.step(e/2,s)),r&&y9(a),r&&(T7(a,e),r9(a,!a.me||i),a.me&&u5===`race`&&i9(a,e))}for(let e=0;e<l5.length;e++)for(let t=0;t<e;t++){let i=l5[e],a=l5[t];if(i.net&&a.net||i.gone||a.gone||i.car.lane&&a.car.lane)continue;let o=b9(i,a);if(o>7&&r&&!n){let e=_y(i,a,v5[0].lap);e&&!e[0].net&&!e[0].fin&&f5-(e[0].blamed??-9)>5&&(e[0].blamed=f5,_9(e[0],e[1],`충돌을 일으켰어요`))}o>2.5&&(i.me||a.me)&&(Q.st.hits++,b7(`hit`)),o>2&&(l5[e].me||l5[t].me)&&c5.burst(420,.22,Math.min(.7,o*.06))}Q.car.hit>3&&(c5.burst(260,.35,Math.min(.9,Q.car.hit*.05)),S9.h=Q.car.hit);for(let e of l5)e.me||(e.car.hit=0);w7(),n7&&function(e){if(n7.acc=(n7.acc||0)+e,n7.acc<.1)return;n7.acc=0;let t=n7.host?l5:[Q],n=new Float32Array(3+t.length*19);n[0]=1,n[1]=f5,n[2]=$.vsc,t.forEach((e,t)=>function(e,t,n){let r=e.car;t.set([e.id,r.x,r.z,r.psi,r.vx,r.vy,r.r,r.steer,r.thr,r.brk,r.rpm,r.gear,+!!r.drs|(r.ersOn?2:0)|(r.lock>.3?4:0)|(r.rev?8:0),e.lap,e.lapT,r.dmg,r.ty|(r.lane?8:0)|(r.jack?16:0)|(r.dead?32:0)|(r.off&127)<<6|(r.flat[0]|r.flat[1]<<1|r.flat[2]<<2|r.flat[3]<<3)<<13,r.wear,e.pen],n)}(e,n,3+t*19)),n7.state(n)}(e),r&&(x9(e),n||(function(e){let t=$.vsc>0;if(t!==$.vs&&($.vs=t,Z.msg(t?`가상 세이프티카. 모두 속도를 줄여요`:`가상 세이프티카 종료. 다시 경쟁해요`,t?`#ffd83a`:`#2be07f`,4),c5.beep(t?520:780,.2,.08),!t&&m9===`vsc`&&g9(``)),h9>0&&(h9-=e)<=0&&g9(``),$.ft=($.ft||0)+e,$.ft<.25||u5!==`race`)return;let n=$.ft;$.ft=0,t?g9(`vsc`,1):f5>12&&!Q.car.lane&&function(e,t,n){for(let r of t){if(r===e||r.gone||r.car.lane||r.car.v>9||r.fin)continue;let t=r.car.p.s-e.car.p.s;if(t<0&&(t+=n.len),t<260&&Math.abs(r.car.p.d)<13)return r}return null}(Q,l5,X)?g9(`yellow`,.6):Q.blue?(g9(`blue`,.6),Q.blueT=(Q.blueT||0)+n,Q.blueT>32&&(Q.blueT=0,_9(Q,5,`청색기 무시`))):Q.blueT=Math.max(0,(Q.blueT||0)-n*.5)}(e),function(){let e=Q.pit,t=Q.pitWas||0;e.st!==t&&(Q.pitWas=e.st,e.st===2&&t<2?(Z.msg(`피트레인. 제한 속도 80km/h로 자동 주행해요`,`#4fc3ff`,3),e.over&&(e.over=0,_9(Q,5,`피트레인 과속 ${Math.round(e.speed)}km/h`))):e.st===4&&t===3?(Q.st.pit++,c5.burst(1500,.2,.3,`bandpass`),Z.msg(`${fv[Q.car.ty].ko} 장착, 정차 ${e.last.toFixed(1)}초`,fv[Q.car.ty].col,4)):e.st===3?c5.burst(2600,.5,.3,`bandpass`):e.st===0&&t>1&&Z.msg(`피트 아웃. 새 타이어는 아직 차가워요`,`#fff`,3))}(),u5===`race`&&function(){let e=X.rel(Q.car.p.s);if(e<-900||e>-760||Q.toldLap===Q.lap||Q.pit.st)return;Q.toldLap=Q.lap;let t=fy(Q,$);if(t<0)return;let n=Q.car,r=n.flat.some(e=>e)?`펑크가 났어요`:n.fw[0]+n.fw[1]>.75?`앞날개를 바꿔야 해요`:pv(t)===pv(n.ty)?n.wear>.66?`타이어가 얼마 안 남았어요`:`의무 교체가 남았어요`:pv(t)?`노면이 젖고 있어요`:`노면이 말랐어요`;Z.msg(`${r}. ${s5.touch?`피트 버튼으로`:`F 키로`} ${fv[t].ko} 예약`,`#ffd83a`,5)}())),_5&&Q.lap>=0&&(S9.g=(S9.g||0)+e,S9.g>.1&&(S9.g=0,_5.push([Q.lapT,Q.car.x,Q.car.z,Q.car.psi]))),u5===`fin`&&f5-T5>5.5&&(Q.out&&n?C7(Y):!n7||f5-T5>(Q.out?600:90)||l5.every(e=>!e.pid||e.fin||e.out)&&(l5.every(e=>e.fin||e.out)||f5-Math.max(...l5.map(e=>e.pid?e.fin||e.out:0))>8)?function(){u5=`done`;let e=function(e,t,n){let r=iy(t.laps);return[...e].map(e=>{let r=t.gp&&!e.out&&!ay(e)&&e.car.ty<3&&!t.wetRace,i=e.fin?Math.max(0,t.laps-e.lap):0;return{e,st:e.out&&!e.fin?`DNF`:r?`DSQ`:``,down:i,t:e.fin||n+e.pen+Math.max(0,t.laps*t.T.len-e.prog)/62}}).sort((e,t)=>+!!e.st-!!t.st||+(e.st===`DSQ`)-(t.st===`DSQ`)||(e.st?t.e.prog-e.e.prog:e.down-t.down||e.t-t.t)).map((e,t)=>({...e,pts:e.st?0:r[t]||0}))}(l5,$,f5),t=e.find(e=>e.e.me),n=!!t.st,r=e.findIndex(e=>e.e.me)+1,i=e[0].t,a=function(e,t){let n=Y.goal;return n?t[e-1].st&&n.type!==`lap`?!1:n.type===`pos`?e<=n.n:n.type===`beat`?e<=t.findIndex(e=>e.e.code===n.code)+1:n.type===`clean`?e<=n.n&&Q.warn<=n.warn:n.type!==`lap`||!!Q.best&&Q.best<=n.sec:!0}(r,e),o=Q.start+1-r,s=Math.round((120+380*(1-(r-1)/Math.max(1,l5.length-1))+Math.max(0,o)*12)*Math.min(3,.6+Y.laps*.2)*(n?.35:1)),c=Math.round(s*.6);x7({done:+!n,pos:n?99:r,pits:!n&&Q.stops?1:0,up:Math.max(0,o),field:l5.length,fastest:+(E5?.e===Q),safe:+(!n&&Q.st.hits===0&&Q.warn===0),level:Y.level,met:Y.story?a:0});let l=E6(s,c);l&&fx.toast(`레벨 ${l} 달성`),Y.story&&!a&&fx.storyFail(Y.story),m7(`<h2>${Y.story?a?`목표를 달성했어요`:`목표에 닿지 못했어요`:t.st===`DSQ`?`실격이에요`:n?`리타이어했어요`:r===1?`우승했어요`:`${r}위로 완주했어요`}</h2><p>${Y.story?`${n?`완주하지 못했어요.`:`${r}위로 들어왔어요.`}${Y.goal.type===`lap`&&Q.best?` 최고 랩은 ${c6(Q.best)}예요.`:``} 목표는 '${Y.goal.t}'였어요.${a?``:` 다시 도전하면 상대가 조금 느려져요.`}`:t.st===`DSQ`?`마른 노면의 그랑프리에서는 소프트, 미디엄, 하드 가운데 두 종류를 써야 해요.`:n?`${Math.max(0,Q.lap)+1}랩째에 차가 주행 불능이 됐어요.`:`${Q.start+1}번 그리드에서 출발해 ${o>0?`${o}계단 올라섰어요.`:o<0?`${-o}계단 내려왔어요.`:`순위를 지켰어요.`}`}${Q.pen?` 페널티 ${Q.pen}초가 더해졌어요.`:``} <b class="gain">+${s} XP, +${c} 크레딧</b></p><table><tr><th>순위</th><th>드라이버</th><th>타이어</th><th>최고 랩</th><th>기록</th><th>점수</th></tr>${e.map((e,t)=>`<tr class="${e.e.me?`me`:``}"><td>${e.st?`–`:t+1}</td><td><i style="background:${e.e.t.ui}"></i>${fx.esc(e.e.name)}</td><td class="tys">${e.e.stint.map(e=>`<u style="--t:${fv[e].col}">${fv[e].id}</u>`).join(``)}</td><td class="${E5?.e===e.e&&!e.e.me?`fl`:``}">${e.e.best?c6(e.e.best):`–`}</td><td>${e.st?{DNF:`리타이어`,DSQ:`실격`}[e.st]:e.down?`+${e.down}랩`:t?`+`+(e.t-i).toFixed(3):c6(e.t)}</td><td>${e.pts||``}</td></tr>`).join(``)}</table>`,Y.story?a?[[`이야기 계속`,()=>{let e=Y.story;p7(`story`),fx.storyWin(e,r)}]]:[[`다시 도전`,()=>C7({...Y,aiK:fx.storyRetry(Y.story)})],[`이야기로`,()=>{let e=Y.story;p7(`story`),fx.storyLose(e)}]]:n7?[[`대기실로`,()=>p7(`lobby`)],[`방 나가기`,()=>{e9(),p7(`home`)}]]:[[`한 번 더`,()=>C7(Y.order?{...Y,mode:`tt`,laps:999,order:null,quali:{...Y,order:null}}:Y)],[`홈으로`,()=>p7()]])}():Q.wait||(Q.wait=1,Z.msg(`다른 플레이어가 들어오기를 기다려요`,`#fff`,5)))}var C9=[],w9={x:0,z:0,vx:0,vz:0,rx:1,rz:0};function T9(e){if(_7>0&&!y5&&(_7-=e)<=0&&v7(null),a5.u.uTime.value=d5,o5.smoke.mat.uniforms.amb.value=a5.cond.night?.3:1,u5===`menu`&&x5)d5+=e,x5.v.place(X,x5.c,e,0),x5.v.detail(5),d9(e),a5.follow(x5.v.root.position),o5.ru.amt.value=1,o5.rain.visible=a5.cond.wet>.5,o5.update(e,t5.position,a9.set(0,0,0),innerHeight*Ex.getPixelRatio()),i5.uniforms.amt.value=0;else if(Q){let t=$.wet,n=$.rain;a5.setWet(t);{let e=n7&&Q.out&&f5-Q.out>5?v5.find(e=>!e.out&&!e.fin)||v5[0]:Q;e!==f9&&(f9=e,s9=!0,e!==Q&&p5>0&&p5<4&&(p5=0),Z.msg(`${e.name} 관전 중`,e.t.ui,3))}for(let t of l5)t.gone||(t.v.place(X,t.car,y5?0:e,d5),t.v.mat.userData.u.uRain.value=n>.1||t.car.lane&&t.pit.st?1:0,t.v.mat.userData.u.uDirt.value=Math.min(1,t.car.dmg*1.6),t.out&&!y5&&o5.wreck(t.car,t.v.root.position.y,e));y5||a5.crew.update(e,l5),d9(y5?1e-4:e),Q.car.hit=0,C9.length=0;for(let n of l5){if(n.gone)continue;let r=n.v.root.position.distanceTo(t5.position);n.v.detail(p5===4?r*.3:r),n.cd=r,n!==f9&&C9.push(n),!y5&&r<260&&o5.car(n.car,n.v,e,t,n.me?1:G(1.1-r/200,0,1)*.6)}if(Q.v.driver.visible=p5!==2,C9.sort((e,t)=>e.cd-t.cd),g5){let e=g5.d,t=Q.lapT,n=g5.i||0;for((n>=e.length||e[n][0]>t)&&(n=0);n<e.length-2&&e[n+1][0]<t;)n++;g5.i=n;let r=Q.lap>=0&&e.length>2&&t<g5.time;if(g5.v.root.visible=r,r){let r=e[n],i=e[n+1],a=G((t-r[0])/(i[0]-r[0]),0,1),o=i[3]-r[3],s=g5.v.root,c=X.height(X.project(r[1],r[2],-1,g5.q||={}));s.position.set(r[1]+(i[1]-r[1])*a,c,r[2]+(i[2]-r[2])*a),s.rotation.set(0,r[3]+o*a,0)}}a5.follow(f9.v.root.position);let r=f9.car.worldV();a9.set(r.x,0,r.z),p5===4&&a9.set(0,0,0),o5.rain.visible=n>.03,o5.ru.amt.value=n,y5||o5.update(e,t5.position,a9,innerHeight*Ex.getPixelRatio());let i=h5.userData.u;i.uS.value=Q.car.p.s,i.uV.value=Q.car.vx/Math.sqrt(Q.car.grip()),h5.visible=!!wx[Y.level].line&&!Q.car.lane&&!Q.out,i5.uniforms.amt.value=p5===4?0:G((f9.car.v-22)/70,0,1)*.11,i5.uniforms.t.value=d5%10,y5||(w9.x=t5.position.x,w9.z=t5.position.z,w9.vx=a9.x,w9.vz=a9.z,o9.set(1,0,0).applyQuaternion(t5.quaternion),w9.rx=o9.x,w9.rz=o9.z,u5===`done`?c5.quiet():c5.update(f9.car,w9,C9,p5===2||p5===1,n>.1||t>.3),Z.update(e,{me:Q,all:l5,order:v5,raceT:f5,set:Y,T:X,fastest:E5,state:u5,ghost:g5,race:$}),Z.t2=(Z.t2||0)+e,Z.t2>.06&&p5<3&&(Z.t2=0,Q.v.display(Q.car,{lap:Math.max(1,Q.lap+1),pos:Q.pos,delta:Z.dtxt,dc:Z.dcol})))}if(Q){let e=(p5===1||p5===2)&&Sx.gfx!==`low`;for(let t of Q.v.mir)t.visible=e;e&&(T9.n=(T9.n||0)+1)%2&&Q.v.mirrors(Ex,a5.scene)}i5.uniforms.expo.value=Ex.toneMappingExposure,n5.render(e)}var E9=1,eS=!1,tS=0,nS=0,rS=0,iS=0,aS=0,oS=1/120;function sS(e){if(requestAnimationFrame(sS),t7){tS=e;return}let t=(e-tS)/1e3;tS=e;let n=Math.min(t,.1);s5.poll();let r=n7?60:12;if(eS&&(eS=!1,i7()),s5.hit(`pause`)&&(y5||g7()),!y5&&u5!==`menu`){nS+=n7?Math.min(t,1):n;let e=0;for(;nS>=oS&&e++<r;)S9(oS),nS-=oS;e>=r&&!(n7&&nS<2)&&(nS=0)}if(T9(n),Sx.gfx===`auto`&&t<.2&&!document.hidden&&(aS+=t,E9=Math.min(E9,t),++iS===60)){let e=aS/60;iS=aS=0;let t=E9>.0185&&e<.0215;E9=1,e>1/56&&S5>.62&&!t?++rS>1&&(S5=Math.max(.62,S5*.88),rS=0,eS=!0):rS=0}}var cS=0;setInterval(()=>{let e=performance.now(),t=(e-cS)/1e3;if(cS=e,!(!document.hidden&&e-tS<400||!n7||t7||y5||u5===`menu`||u5===`load`)){document.hidden&&(s5.k={});for(let e=0,n=Math.min(240,Math.round(t*120));e<n;e++)S9(oS)}},200),async function(){await Tx(12),await Promise.all([`600 20px`,`700 20px`,`800 20px`].map(e=>document.fonts.load(e+` "Saira Condensed"`).catch(()=>0))),await Tx(24,`머신을 조립하고 있어요`),await m3(),await Tx(44,`관중석과 숲을 채우고 있어요`),n5=new E0(Ex,new cr(4,4,{type:_,samples:2})),e7=new ev(new Ci,t5),n5.addPass(e7),r5=new nv(new B(256,256),.16,.55,1.25);{let e=r5.setSize.bind(r5);r5.setSize=(t,n)=>e(t/2,n/2)}n5.addPass(r5),i5=new C0(r7),n5.addPass(i5),s5=new d6,o7(Sx.track),await Tx(80,`시동을 걸고 있어요`),a5.setCondition(Sx.cond),a7(),c5.vol=Sx.vol,addEventListener(`resize`,()=>{eS=!0}),function(e){w8=e;let t=v8(`#menu`);t.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t||t.disabled)return;let n=t.dataset,r=t.parentNode?.parentNode?.dataset?.k;if(n.go)fx.show(n.go);else if(n.tab)tx=n.tab,dx();else if(n.chap)E8=+n.chap,dx();else if(n.claim){let e=function(e){let t=[...ib(),...ab()].find(t=>t.id===e);if(!t||t.s.got||t.s.n<t.n)return null;let n=q.daily.q.find(t=>t.id===e);return n?n.got=1:q.feats[e]=1,{q:t,lv:E6(t.xp,t.cr)}}(n.claim);e&&(fx.toast(`+${e.q.xp} XP, +${e.q.cr} 크레딧`),e.lv&&fx.toast(`레벨 ${e.lv} 달성`)),dx()}else if(n.track)J.track=n.track,S6(),dx();else if(n.team||n.ti)w8.pick(n.ti?+n.ti:(J.team+ +n.team+10)%10),dx();else if(n.nt)w8.pick(+n.nt),ex.setTeam(+n.nt),dx();else if(n.liv){let e=eb.find(e=>e.id===n.liv);if(tb(e)===`buy`){w8.sheet(`<h2>${e.name} 리버리를 살까요?</h2><p>${e.cost} 크레딧을 써요. 사고 나면 ${(q.credits-e.cost).toLocaleString()} 크레딧이 남아요.</p>`,[[`사기`,()=>{(function(e){let t=eb.find(t=>t.id===e);return!t||tb(t)!==`buy`?!1:(q.credits-=t.cost,q.owned.push(e),S6(),!0)})(e.id)&&(q.livery=e.id,S6(),w8.pick(J.team),dx())}],[`취소`,()=>{}]]);return}q.livery=e.id,S6(),w8.pick(J.team),dx()}else if(r&&n.v!==void 0){if(r.startsWith(`n-`)){let e=r.slice(2);ex.setRules({[e]:[`laps`,`field`].includes(e)?+n.v:n.v}),dx();return}J[r]=[`laps`,`vol`,`quali`].includes(r)||r===`tyre`&&n.v!==`auto`?+n.v:n.v,S6(),r===`cond`&&w8.setCond(J.cond),r===`gfx`&&w8.gfx(),r===`vol`&&(w8.snd.vol=J.vol,w8.snd.master&&(w8.snd.master.gain.value=J.vol)),r===`level`&&ex&&(ex.level=J.level),dx()}else({help:()=>w8.sheet(`<h2>조작법</h2>${w8.KEYS}`,[[`닫기`,()=>{}]]),gorace:()=>{let e={mode:`race`,track:J.track,laps:J.laps,level:J.level,cond:J.cond,team:J.team,field:J.field};w8.begin(J.quali?{...e,mode:`tt`,laps:999,quali:e}:e)},gott:()=>w8.begin({mode:`tt`,track:J.track,laps:999,level:J.level,cond:J.cond,team:J.team}),chapter:()=>{let e=sb[E8],t={...e.race};e.race.boost?.BEL&&nx()>=3&&(t.boost={BEL:.986}),w8.loadTrack(e.race.track,e.race.cond).then(()=>px(e,`pre`,()=>w8.begin({mode:`race`,level:J.level,team:0,...t,start:t.start-1,aiK:fx.storyRetry(e),story:e,goal:e.goal})))},quick:()=>_x(`quick`),host:()=>_x(`host`),leave:()=>{w8.leaveNet(),ex?.close(),ex=null,fx.show(`online`)},nstart:()=>{ex.level=J.level,ex.start()},copy:async()=>{let e=location.origin+location.pathname+`#room=`+ex.code;try{await navigator.clipboard.writeText(e),fx.toast(`초대 링크를 복사했어요`)}catch{w8.sheet(`<h2>초대 링크</h2><p style="user-select:text">${b8(e)}</p>`,[[`닫기`,()=>{}]])}}})[n.act]?.()}),t.addEventListener(`input`,e=>{e.target.id===`nick`&&(q.name=e.target.value.replace(/[<>&"'`]/g,``).trim().slice(0,12),S6(),ux()),e.target.id===`code`&&(e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``))}),t.addEventListener(`submit`,e=>{e.preventDefault();let t=v8(`#code`).value;t.length===5?_x(`join`,t):vx(`코드 5자리를 넣어 주세요.`)}),addEventListener(`keydown`,e=>{e.code===`Escape`&&!t.hidden&&v8(`#panel`).hidden&&v8(`#scene`).hidden&&T8!==`home`&&T8!==`lobby`&&fx.show(`home`)}),addEventListener(`beforeunload`,()=>ex?.close());let n=location.hash.match(/^#room=([A-Z0-9]{5})$/);n&&(history.replaceState(null,``,location.pathname),setTimeout(()=>{fx.show(`online`),v8(`#code`).value=n[1],q.name?_x(`join`,n[1]):vx(`닉네임을 정하고 참가를 눌러 주세요.`)},0))}({begin:C7,toMenu:p7,pick:d7,sheet:m7,KEYS:h7,LEVEL_TEXT:e5,gfx:a7,snd:c5,startOnline:t9,get T(){return X},get state(){return u5},leaveNet:e9,loadTrack:s7,setCond(e){a5.setCondition(e)}}),xx(`#pbtn`).onclick=()=>g7(),p7(),T9(0),await Tx(100);let e=xx(`#load`);e.style.opacity=0,setTimeout(()=>{e.hidden=!0},650),requestAnimationFrame(sS),document.addEventListener(`visibilitychange`,()=>{!document.hidden||u5!==`race`&&u5!==`grid`||y5||n7||g7()})}().catch(e=>{console.error(e),xx(`#load span`).textContent=`시작하지 못했어요. 브라우저의 WebGL(하드웨어 가속) 설정을 확인해 주세요.`});