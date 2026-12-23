(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,P=2302,lt=2303,ut=2400,dt=2401,F=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,L(...e))}function en(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new V,gn=new mn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new H,vn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=xt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new V,rr=class r extends nn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=sn(),this.name=``,this.source=new En(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends rr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new V,dr=new lr,fr=new V(0,0,0),pr=new V(1,1,1),mr=new V,hr=new V,gr=new V,_r=new lr,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new V,Cr=new mn,wr=new lr,Tr=new V,Er=new V,ei=new V,ti=new mn,ni=new V(1,0,0),ri=new V(0,1,0),ii=new V(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new yr,r=new mn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new H}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new V(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=cn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=hi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return bn.workingToColorSpace(yi.copy(this),e),Math.round(z(yi.r*255,0,255))*65536+Math.round(z(yi.g*255,0,255))*256+Math.round(z(yi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=pt){bn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=ln(gi.h,_i.h,t),r=ln(gi.s,_i.s,t),i=ln(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new U;U.NAMES=hi;var bi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},xi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new ir,oa=new ir,sa=new ir,ca=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),!wa(Ca,pa,ma,ha,ba)))return!1;ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return wa(t,pa,ma,ha,ba)?(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],wa(t,pa,ma,ha,ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new V,new V,new V,new V,new V,new V,new V,new V],da=new V,fa=new la,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=[1,0,0,0,1,0,0,0,1];function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new V,Ea=new B,eo=0,to=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new la,oo=new V,so=new V,co=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new lr,fo=new di,po=new V,mo=new la,ho=new la,go=new V,_o=new V,vo=new V,yo=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new io(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,mo.min),vo.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(mo.min,ho.min),vo.addVectors(mo.max,ho.max),mo.expandByPoint(_o),mo.expandByPoint(vo)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var So=new V,Co=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new to(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},wo=new V,To=new V,Eo=new H,es=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wo.subVectors(n,t).cross(To.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eo.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ts=0,ns=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends ns{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},is,as=new V,os=new V,ss=new V,cs=new B,ls=new B,us=new lr,ds=new V,fs=new V,ps=new V,ms=new B,hs=new B,gs=new B,_s=class extends di{constructor(e=new rs){if(super(),this.isSprite=!0,this.type=`Sprite`,is===void 0){is=new yo;let e=new bo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);is.setIndex([0,1,2,0,2,3]),is.setAttribute(`position`,new Co(e,3,0,!1)),is.setAttribute(`uv`,new Co(e,2,3,!1))}this.geometry=is,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),os.setFromMatrixScale(this.matrixWorld),us.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ss.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;vs(ds.set(-.5,-.5,0),ss,a,os,r,i),vs(fs.set(.5,-.5,0),ss,a,os,r,i),vs(ps.set(.5,.5,0),ss,a,os,r,i),ms.set(0,0),hs.set(1,0),gs.set(1,1);let o=e.ray.intersectTriangle(ds,fs,ps,!1,as);if(o===null&&(vs(fs.set(-.5,.5,0),ss,a,os,r,i),hs.set(0,1),(o=e.ray.intersectTriangle(ds,ps,fs,!1,as))===null))return;let s=e.ray.origin.distanceTo(as);s<e.near||s>e.far||t.push({distance:s,point:as.clone(),uv:ca.getInterpolation(as,ds,fs,ps,ms,hs,gs,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function vs(e,t,n,r,i,a){cs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ls.copy(cs):(ls.x=a*cs.x-i*cs.y,ls.y=i*cs.x+a*cs.y),e.copy(t),e.x+=ls.x,e.y+=ls.y,e.applyMatrix4(us)}var ys=new V,bs=new V,xs=new V,Ss=new V,Cs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bs.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(bs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xs),o=Ss.dot(this.direction),s=-Ss.dot(xs),c=Ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bs).addScaledVector(xs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),r=ys.dot(ys)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ts=new lr,Es=new Cs,ec=new co,tc=new V,nc=new V,rc=new V,ic=new V,ac=new V,oc=new V,sc=new V,cc=new B,lc=new B,uc=new B,dc=new ir,fc=new ir,pc=new V,mc=new V,hc=class extends di{constructor(e=new yo,t=new ws){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){fc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(dc.fromBufferAttribute(a[e],t),o?fc.addScaledVector(dc,r):fc.addScaledVector(dc.sub(n),r))}n.add(fc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(i),Es.copy(e.ray).recast(e.near),ec.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ec,tc)===null||Es.origin.distanceToSquared(tc)>(e.far-e.near)**2)||(Ts.copy(i).invert(),Es.copy(e.ray).applyMatrix4(Ts),(n.boundingBox===null||Es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_c(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_c(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_c(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_c(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mc.copy(s),mc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mc);return c<n.near||c>n.far?null:{distance:c,point:mc.clone(),object:e}}function _c(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,nc),e.getVertexAttribute(`position`,c,rc),e.getVertexAttribute(`position`,l,ic);let u=gc(e,t,n,r,nc,rc,ic,pc);if(u){let t=new V;ca.getBarycoord(pc,nc,rc,ic,t),i&&(e.getVertexAttribute(`uv`,s,cc),e.getVertexAttribute(`uv`,c,lc),e.getVertexAttribute(`uv`,l,uc),u.uv=new B().addScaledVector(cc,t.x).addScaledVector(lc,t.y).addScaledVector(uc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,cc),e.getVertexAttribute(`uv1`,c,lc),e.getVertexAttribute(`uv1`,l,uc),u.uv1=new B().addScaledVector(cc,t.x).addScaledVector(lc,t.y).addScaledVector(uc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ac),e.getVertexAttribute(`normal`,c,oc),e.getVertexAttribute(`normal`,l,sc),u.normal=new V().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ca.getNormal(nc,rc,ic,n.normal),u.face=n,u.barycoord=t}return u}var vc=class extends rr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yc=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bc=new lr,xc=new lr,Sc=[],Cc=new la,wc=new lr,Tc=new hc,Ec=new co,el=class extends hc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Cc.copy(e.boundingBox).applyMatrix4(bc),this.boundingBox.union(Cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Ec.copy(e.boundingSphere).applyMatrix4(bc),this.boundingSphere.union(Ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tc.geometry=this.geometry,Tc.material=this.material,Tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(n),e.ray.intersectsSphere(Ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bc),xc.multiplyMatrices(n,bc),Tc.matrixWorld=xc,Tc.raycast(e,Sc);for(let e=0,n=Sc.length;e<n;e++){let n=Sc[e];n.instanceId=i,n.object=this,t.push(n)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tl=new co,nl=new B(.5,.5),rl=new V,il=class{constructor(e=new es,t=new es,n=new es,r=new es,i=new es,a=new es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tl)}intersectsSprite(e){return tl.center.set(0,0,0),tl.radius=.7071067811865476+nl.distanceTo(e.center),tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},al=new lr,ol=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];al.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new il),n[e].setFromProjectionMatrix(al,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new il),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sl=class extends ns{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new V,ll=new V,ul=new lr,dl=new Cs,fl=new co,pl=new V,ml=new V,hl=class extends di{constructor(e=new yo,t=new sl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cl.fromBufferAttribute(t,e-1),ll.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cl.distanceTo(ll);e.setAttribute(`lineDistance`,new io(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),fl.radius+=i,e.ray.intersectsSphere(fl)===!1)return;ul.copy(r).invert(),dl.copy(e.ray).applyMatrix4(ul);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gl(this,e,dl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gl(this,e,dl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gl(this,e,dl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gl(this,e,dl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cl.fromBufferAttribute(s,i),ll.fromBufferAttribute(s,a),n.distanceSqToSegment(cl,ll,pl,ml)>r)return;pl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pl);if(!(c<t.near||c>t.far))return{distance:c,point:ml.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _l=new V,vl=new V,yl=class extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_l.distanceTo(vl);e.setAttribute(`lineDistance`,new io(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},bl=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xl=new lr,Sl=new Cs,Cl=new co,wl=new V,Tl=class extends di{constructor(e=new yo,t=new bl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=i,e.ray.intersectsSphere(Cl)===!1)return;xl.copy(r).invert(),Sl.copy(e.ray).applyMatrix4(xl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);wl.fromBufferAttribute(l,n),El(wl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)wl.fromBufferAttribute(l,a),El(wl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function El(e,t,n,r,i,a,o){let s=Sl.distanceSqToPoint(e);if(s<n){let n=new V;Sl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var eu=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tu=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nu=class extends rr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ru=class extends nu{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},iu=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},au=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ou=class e extends yo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new io(o,3)),this.setAttribute(`normal`,new io(s,3)),this.setAttribute(`uv`,new io(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},su=class e extends yo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new io(a,3)),this.setAttribute(`normal`,new io(o,3)),this.setAttribute(`uv`,new io(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cu=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lu=class e extends cu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},du=class extends uu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fu=class extends du{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mu=new V,hu=new V,gu=new pu,_u=new pu,vu=new pu,yu=class extends uu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(hu.subVectors(r[0],r[1]).add(r[0]),c=hu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(mu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=mu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),_u.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),vu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(gu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),_u.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),vu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(gu.calc(s),_u.calc(s),vu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Su(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Cu=class extends uu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Su(e,r.x,i.x,a.x,o.x),Su(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends uu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Su(e,r.x,i.x,a.x,o.x),Su(e,r.y,i.y,a.y,o.y),Su(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends uu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends uu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends uu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(xu(e,r.x,i.x,a.x),xu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends uu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(xu(e,r.x,i.x,a.x),xu(e,r.y,i.y,a.y),xu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends uu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(bu(o,s.x,c.x,l.x,u.x),bu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},rd=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:yu,CubicBezierCurve:Cu,CubicBezierCurve3:wu,EllipseCurve:du,LineCurve:Tu,LineCurve3:Eu,QuadraticBezierCurve:ed,QuadraticBezierCurve3:td,SplineCurve:nd}),id=class extends uu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new rd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new rd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ad=class extends id{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tu(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ed(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Cu(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new nd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new du(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},od=class extends ad{constructor(e){super(e),this.uuid=sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ad().fromJSON(n))}return this}};function sd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=cd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=hd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ud(a,o,n,s,c,l,0),o}function cd(e,t,n,r,i){let a;if(i===pf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uf(i/r|0,e[i],e[i+1],a);return a&&tf(a,a.next)&&(df(a),a=a.next),a}function ld(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(tf(n,n.next)||ef(n.prev,n,n.next)===0)){if(df(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ud(e,t,n,r,i,a,o){if(!e)return;!o&&a&&bd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?fd(e,r,i,a):dd(e))t.push(c.i,e.i,l.i),df(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=pd(ld(e),t),ud(e,t,n,r,i,a,2)):o===2&&md(e,t,n,r,i,a):ud(ld(e),t,n,r,i,a,1);break}}}function dd(e){let t=e.prev,n=e,r=e.next;if(ef(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Td(i,s,a,c,o,l,m.x,m.y)&&ef(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ef(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Sd(p,m,t,n,r),v=Sd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Td(s,u,c,d,l,f,y.x,y.y)&&ef(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Td(s,u,c,d,l,f,b.x,b.y)&&ef(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Td(s,u,c,d,l,f,y.x,y.y)&&ef(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Td(s,u,c,d,l,f,b.x,b.y)&&ef(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function pd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!tf(r,i)&&nf(r,n,n.next,i)&&sf(r,i)&&sf(i,r)&&(t.push(r.i,n.i,i.i),df(n),df(n.next),n=e=i),n=n.next}while(n!==e);return ld(n)}function md(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ed(o,e)){let s=lf(o,e);o=ld(o,o.next),s=ld(s,s.next),ud(o,t,n,r,i,a,0),ud(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function hd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=cd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Cd(o))}i.sort(gd);for(let e=0;e<i.length;e++)n=_d(i[e],n);return n}function gd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function _d(e,t){let n=vd(e,t);if(!n)return t;let r=lf(n,e);return ld(r,r.next),ld(n,n.next)}function vd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(tf(e,n))return n;do{if(tf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&wd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);sf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function yd(e,t){return ef(e.prev,e,t.prev)<0&&ef(t.next,e,e.next)<0}function bd(e,t,n,r){let i=e;do i.z===0&&(i.z=Sd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,xd(i)}function xd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Sd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Cd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function wd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Td(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&wd(e,t,n,r,i,a,o,s)}function Ed(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!of(e,t)&&(sf(e,t)&&sf(t,e)&&cf(e,t)&&(ef(e.prev,e,t.prev)||ef(e,t.prev,t))||tf(e,t)&&ef(e.prev,e,e.next)>0&&ef(t.prev,t,t.next)>0)}function ef(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function tf(e,t){return e.x===t.x&&e.y===t.y}function nf(e,t,n,r){let i=af(ef(e,t,n)),a=af(ef(e,t,r)),o=af(ef(n,r,e)),s=af(ef(n,r,t));return!!(i!==a&&o!==s||i===0&&rf(e,n,t)||a===0&&rf(e,r,t)||o===0&&rf(n,e,r)||s===0&&rf(n,t,r))}function rf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function af(e){return e>0?1:e<0?-1:0}function of(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&nf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function sf(e,t){return ef(e.prev,e,e.next)<0?ef(e,t,e.next)>=0&&ef(e,e.prev,t)>=0:ef(e,t,e.prev)<0||ef(e,e.next,t)<0}function cf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function lf(e,t){let n=ff(e.i,e.x,e.y),r=ff(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uf(e,t,n,r){let i=ff(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function df(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ff(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var mf=class{static triangulate(e,t,n=2){return sd(e,t,n)}},hf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];gf(e),_f(n,e);let a=e.length;t.forEach(gf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,_f(n,t[e]);let o=mf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function gf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _f(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vf=class e extends yo{constructor(e=new od([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new io(r,3)),this.setAttribute(`uv`,new io(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?yf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;hf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];hf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=hf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=hf.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return bf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new rd[i.type]().fromJSON(i)),new e(r,t.options)}},yf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function bf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var xf=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sf=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cf=class e extends yo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function wf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ef(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ef(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Tf(e){let t={};for(let n=0;n<e.length;n++){let r=wf(e[n]);for(let e in r)t[e]=r[e]}return t}function Ef(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ep(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function tp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var np={clone:wf,merge:Tf},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ap=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wf(e.uniforms),this.uniformsGroups=ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},op=class extends ap{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sp=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cp=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lp=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function up(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function dp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pp=class extends fp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gp=class extends fp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=yp(n,t,g,y,r);i[p]=_p(x,o,_,b,m)}return i}};function _p(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function vp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function yp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_p(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=vp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var bp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=up(t,this.TimeBufferType),this.values=up(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:up(e.times,Array),values:up(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),dp(e.settings)&&(n.settings={inTangents:up(e.settings.inTangents,Array),outTangents:up(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;dp(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;dp(this.settings)&&(Sp(this.settings.inTangents,e),Sp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,dp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Sp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}bp.prototype.ValueTypeName=``,bp.prototype.TimeBufferType=Float32Array,bp.prototype.ValueBufferType=Float32Array,bp.prototype.DefaultInterpolation=ct;var Cp=class extends bp{constructor(e,t,n){super(e,t,n)}};Cp.prototype.ValueTypeName=`bool`,Cp.prototype.ValueBufferType=Array,Cp.prototype.DefaultInterpolation=st,Cp.prototype.InterpolantFactoryMethodLinear=void 0,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`color`;var Tp=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}};Tp.prototype.ValueTypeName=`number`;var Ep=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},em=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}};em.prototype.ValueTypeName=`quaternion`,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends bp{constructor(e,t,n){super(e,t,n)}};tm.prototype.ValueTypeName=`string`,tm.prototype.ValueBufferType=Array,tm.prototype.DefaultInterpolation=st,tm.prototype.InterpolantFactoryMethodLinear=void 0,tm.prototype.InterpolantFactoryMethodSmooth=void 0;var nm=class extends bp{constructor(e,t,n,r){super(e,t,n,r)}};nm.prototype.ValueTypeName=`vector`;var rm=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},im=class extends rm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},am=new lr,om=new V,sm=new V,cm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;om.setFromMatrixPosition(e.matrixWorld),t.position.copy(om),sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){am.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(am,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(am)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lm=new V,um=new mn,dm=new V,fm=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lm,um,dm),dm.x===1&&dm.y===1&&dm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lm,um,dm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lm,um,dm),dm.x===1&&dm.y===1&&dm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lm,um,dm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},pm=new V,mm=new B,hm=new B,gm=class extends fm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pm.x,pm.y).multiplyScalar(-e/pm.z),pm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pm.x,pm.y).multiplyScalar(-e/pm.z)}getViewSize(e,t){return this.getViewBounds(e,mm,hm),t.subVectors(hm,mm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_m=class extends cm{constructor(){super(new gm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=on*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vm=class extends rm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new _m}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ym=class extends cm{constructor(){super(new gm(90,1,.5,500)),this.isPointLightShadow=!0}},bm=class extends rm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xm=class extends fm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sm=class extends cm{constructor(){super(new xm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cm=class extends rm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new Sm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wm=-90,Tm=1,Em=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gm(wm,Tm,e,t);r.layers=this.layers,this.add(r);let i=new gm(wm,Tm,e,t);i.layers=this.layers,this.add(i);let a=new gm(wm,Tm,e,t);a.layers=this.layers,this.add(a);let o=new gm(wm,Tm,e,t);o.layers=this.layers,this.add(o);let s=new gm(wm,Tm,e,t);s.layers=this.layers,this.add(s);let c=new gm(wm,Tm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eh=class extends gm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},th=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=nh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nh(){this._document.hidden===!1&&this.reset()}var rh=RegExp(`[\\[\\]\\.:\\/]`,`g`),ih=`[^\\[\\]\\.:\\/]`,ah=`((?:WC+[\\/:])*)`.replace(`WC`,ih),oh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ih),sh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ih),ch=RegExp(`^`+ah+`([^\\[\\]:\\/]+)?`+oh+sh+`$`),lh=[`material`,`materials`,`bones`,`map`],uh=[`__proto__`,`constructor`,`prototype`],dh=class{constructor(e,t,n){let r=n||fh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rh,``)}static parseTrackName(e){let t=ch.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(uh.includes(r)||uh.includes(n.objectIndex)||uh.includes(i)||uh.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fh.Composite=dh,fh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fh.prototype.GetterByBindingType=[fh.prototype._getValue_direct,fh.prototype._getValue_array,fh.prototype._getValue_arrayElement,fh.prototype._getValue_toArray],fh.prototype.SetterByBindingTypeAndVersioning=[[fh.prototype._setValue_direct,fh.prototype._setValue_direct_setNeedsUpdate,fh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_array,fh.prototype._setValue_array_setNeedsUpdate,fh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_arrayElement,fh.prototype._setValue_arrayElement_setNeedsUpdate,fh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_fromArray,fh.prototype._setValue_fromArray_setNeedsUpdate,fh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var ph=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function mh(e){Math.abs(e)>65504&&L(`DataUtils.toHalfFloat(): Value out of range.`),e=z(e,-65504,65504),ph.floatView[0]=e;let t=ph.uint32View[0],n=t>>23&511;return ph.baseTable[n]+((t&8388607)>>ph.shiftTable[n])}function hh(e){let t=e>>10;return ph.uint32View[0]=ph.mantissaTable[ph.offsetTable[t]+(e&1023)]+ph.exponentTable[t],ph.floatView[0]}var gh=class{static toHalfFloat(e){return mh(e)}static fromHalfFloat(e){return hh(e)}};function _h(e,t,n,r){let i=vh(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vh(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function yh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var xh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Sh=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new eu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new au(5,5,5),i=new ap({name:`CubemapFromEquirect`,uniforms:wf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hc(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Em(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ch=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Em(1,10,null),this._boxMesh=new hc(new au(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wh(e,t,n){return new Sh(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function Th(e,t,n){return new ap({name:e,uniforms:t,vertexShader:xh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Eh(e){return Th(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function eg(e){return Th(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tg=256,ng=256,rg=512,ig=class{constructor(e){this._cubeMapGenerator=new Ch(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),tg),s=Math.min(2*a,ng),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wh(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ag());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),ng),rg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ag(){return Th(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},og={basic:{uniforms:Tf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:xh.meshbasic_vert,fragmentShader:xh.meshbasic_frag},lambert:{uniforms:Tf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:xh.meshlambert_vert,fragmentShader:xh.meshlambert_frag},phong:{uniforms:Tf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xh.meshphong_vert,fragmentShader:xh.meshphong_frag},standard:{uniforms:Tf([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xh.meshphysical_vert,fragmentShader:xh.meshphysical_frag},toon:{uniforms:Tf([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:xh.meshtoon_vert,fragmentShader:xh.meshtoon_frag},matcap:{uniforms:Tf([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:xh.meshmatcap_vert,fragmentShader:xh.meshmatcap_frag},points:{uniforms:Tf([W.points,W.fog]),vertexShader:xh.points_vert,fragmentShader:xh.points_frag},dashed:{uniforms:Tf([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xh.linedashed_vert,fragmentShader:xh.linedashed_frag},depth:{uniforms:Tf([W.common,W.displacementmap]),vertexShader:xh.depth_vert,fragmentShader:xh.depth_frag},normal:{uniforms:Tf([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:xh.meshnormal_vert,fragmentShader:xh.meshnormal_frag},sprite:{uniforms:Tf([W.sprite,W.fog]),vertexShader:xh.sprite_vert,fragmentShader:xh.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xh.background_vert,fragmentShader:xh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:xh.backgroundCube_vert,fragmentShader:xh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xh.cube_vert,fragmentShader:xh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xh.equirect_vert,fragmentShader:xh.equirect_frag},distance:{uniforms:Tf([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xh.distance_vert,fragmentShader:xh.distance_frag},shadow:{uniforms:Tf([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:xh.shadow_vert,fragmentShader:xh.shadow_frag}};og.physical={uniforms:Tf([og.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:xh.meshphysical_vert,fragmentShader:xh.meshphysical_frag};var sg={r:0,b:0,g:0},cg=new lr,lg=new H;lg.set(-1,0,0,0,1,0,0,0,1);function ug(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ig(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(sg,tp(e)),n.buffers.color.setClear(sg.r,sg.g,sg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new hc(new au(1,1,1),new ap({name:`BackgroundCubeMaterial`,uniforms:wf(og.backgroundCube.uniforms),vertexShader:og.backgroundCube.vertexShader,fragmentShader:og.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lg),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hc(new xf(2,2),new ap({name:`BackgroundMaterial`,uniforms:wf(og.background.uniforms),vertexShader:og.background.vertexShader,fragmentShader:og.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function dg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new es,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hg=256,gg=3,_g=20,vg=256,yg=16,bg=3,xg=new V,Sg=new U,Cg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ch(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sg));let h=new Em(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hg,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wh(e,!1,!1),n=Math.log2(e)-gg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wg(),this._integrationMaterial=Tg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/yg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function wg(){return Th(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vg}u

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
	`)}function Tg(){return Th(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yg}},`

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
	`)}function Eg(){return Th(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function e_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function t_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function n_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function r_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function i_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function a_(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function o_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var s_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function c_(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new io([0,2,0,0,2,0],2));let d=new op({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new hc(u,d),p=new xm(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nu(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=s_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var l_=new rr,u_=new nu(1,1),d_=new ru(1),f_=new sr,p_=new cr,m_=new eu,h_=[],g_=[],__=new Float32Array(16),v_=new Float32Array(9),y_=new Float32Array(4);function b_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=h_[i];if(a===void 0&&(a=new Float32Array(i),h_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function x_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function S_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function C_(e,t){let n=g_[t];n===void 0&&(n=new Int32Array(t),g_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function w_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x_(n,t))return;e.uniform2fv(this.addr,t),S_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(x_(n,t))return;e.uniform3fv(this.addr,t),S_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x_(n,t))return;e.uniform4fv(this.addr,t),S_(n,t)}}function t1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),S_(n,t)}else{if(x_(n,r))return;y_.set(r),e.uniformMatrix2fv(this.addr,!1,y_),S_(n,r)}}function n1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),S_(n,t)}else{if(x_(n,r))return;v_.set(r),e.uniformMatrix3fv(this.addr,!1,v_),S_(n,r)}}function r1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),S_(n,t)}else{if(x_(n,r))return;__.set(r),e.uniformMatrix4fv(this.addr,!1,__),S_(n,r)}}function i1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x_(n,t))return;e.uniform2iv(this.addr,t),S_(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(x_(n,t))return;e.uniform3iv(this.addr,t),S_(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x_(n,t))return;e.uniform4iv(this.addr,t),S_(n,t)}}function c1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x_(n,t))return;e.uniform2uiv(this.addr,t),S_(n,t)}}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(x_(n,t))return;e.uniform3uiv(this.addr,t),S_(n,t)}}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x_(n,t))return;e.uniform4uiv(this.addr,t),S_(n,t)}}function f1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function p1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?f1(u_):l_,n.setTexture2D(t||a,i)}function m1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||p_,i)}function h1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?f1(d_):m_,n.setTextureCube(t||a,i)}function g1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||f_,i)}function _1(e){switch(e){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return r1;case 5124:case 35670:return i1;case 35667:case 35671:return a1;case 35668:case 35672:return o1;case 35669:case 35673:return s1;case 5125:return c1;case 36294:return l1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return g1}}function v1(e,t){e.uniform1fv(this.addr,t)}function y1(e,t){let n=b_(t,this.size,2);e.uniform2fv(this.addr,n)}function b1(e,t){let n=b_(t,this.size,3);e.uniform3fv(this.addr,n)}function x1(e,t){let n=b_(t,this.size,4);e.uniform4fv(this.addr,n)}function S1(e,t){let n=b_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function C1(e,t){let n=b_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function w1(e,t){let n=b_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function T1(e,t){e.uniform1iv(this.addr,t)}function E1(e,t){e.uniform2iv(this.addr,t)}function e0(e,t){e.uniform3iv(this.addr,t)}function t0(e,t){e.uniform4iv(this.addr,t)}function n0(e,t){e.uniform1uiv(this.addr,t)}function r0(e,t){e.uniform2uiv(this.addr,t)}function i0(e,t){e.uniform3uiv(this.addr,t)}function a0(e,t){e.uniform4uiv(this.addr,t)}function o0(e,t,n){let r=this.cache,i=t.length,a=C_(n,i),o;x_(r,a)||(e.uniform1iv(this.addr,a),S_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?f1(u_):l_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s0(e,t,n){let r=this.cache,i=t.length,a=C_(n,i);x_(r,a)||(e.uniform1iv(this.addr,a),S_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||p_,a[e])}function c0(e,t,n){let r=this.cache,i=t.length,a=C_(n,i),o;x_(r,a)||(e.uniform1iv(this.addr,a),S_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?f1(d_):m_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l0(e,t,n){let r=this.cache,i=t.length,a=C_(n,i);x_(r,a)||(e.uniform1iv(this.addr,a),S_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||f_,a[e])}function u0(e){switch(e){case 5126:return v1;case 35664:return y1;case 35665:return b1;case 35666:return x1;case 35674:return S1;case 35675:return C1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return r0;case 36295:return i0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}var d0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_1(t.type)}},f0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u0(t.type)}},p0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m0=/(\w+)(\])?(\[|\.)?/g;function h0(e,t){e.seq.push(t),e.map[t.id]=t}function g0(e,t,n){let r=e.name,i=r.length;for(m0.lastIndex=0;;){let a=m0.exec(r),o=m0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h0(n,l===void 0?new d0(s,e,t):new f0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p0(s),h0(n,e)),n=e}}}var _0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y0=37297,b0=0;function x0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var S0=new H;function C0(e){bn._getMatrix(S0,bn.workingColorSpace,e);let t=`mat3( ${S0.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function w0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+x0(e.getShaderSource(t),r)}return i}var T0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},E0=new V;function ev(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function tv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function nv(e){return e!==``}function rv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function ov(e){return e.replace(av,sv)}function sv(e,t){let n=xh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ov(n)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lv(e){return e.replace(cv,uv)}function uv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var fv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pv={302:`ENVMAP_MODE_REFRACTION`},mv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:pv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:mv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(nv).join(`
`),p=ev(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nv).join(`
`)).length>0&&(g+=`
`)):(h=[dv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(nv).join(`
`),g=[dv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=T0[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xh.colorspace_pars_fragment,function(e,t){let n=C0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(E0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${E0.x.toFixed(4)}, ${E0.y.toFixed(4)}, ${E0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(nv).join(`
`)),o=ov(o),o=rv(o,n),o=iv(o,n),s=ov(s),s=rv(s,n),s=iv(s,n),o=lv(o),s=lv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v0(i,i.VERTEX_SHADER,v),x=v0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=w0(i,b,`vertex`),n=w0(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _0(i,m),w=tv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gv=0,_v=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vv(e),t.set(e,n)),n}},vv=class{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}};function yv(e,t,n,r,i,a){let o=new br,s=new _v,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=og[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=og[t];n=np.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function bv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function xv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||xv),r.length>1&&r.sort(t||Sv),i.length>1&&i.sort(t||Sv)}}}function wv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Cv,e.set(t,[i])):n>=r.length?(i=new Cv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Ev(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ey=0;function ty(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ny(e){let t=new Tv,n=Ev(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ty);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ey++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ry(e){let t=new ny(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function iy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ry(e),t.set(n,[a])):r>=i.length?(a=new ry(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,sy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],cy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ly=new lr,uy=new V,dy=new V;function fy(e,t,n){let i=new il,a=new B,s=new B,c=new ir,l=new cp,u=new lp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ap({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new yo;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new hc(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new nu(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Sh(a.x),p.map.depthTexture=new ru(a.x,m)):(p.map=new or(a.x,a.y),p.map.depthTexture=new nu(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),uy.setFromMatrixPosition(d.matrixWorld),e.position.copy(uy),dy.copy(e.position),dy.add(sy[t]),e.up.copy(cy[t]),e.lookAt(dy),e.updateMatrixWorld(),n.makeTranslation(-uy.x,-uy.y,-uy.z),ly.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ly,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function py(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new ir().fromArray(ne),ie=new ir().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function my(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?mt:bn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=bn.getPrimaries(bn.workingColorSpace),n=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=rt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=M(t,s);if(t.isDepthTexture)f=te(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&be(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=_h(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=_h(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=it(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=it(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=bn.getPrimaries(bn.workingColorSpace),o=t.colorSpace===``?null:bn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=rt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(_e(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=it(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,tt(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=tt(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=tt(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(et.length=0,et.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&et.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function hy(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`,vy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new iu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ap({vertexShader:gy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hc(new xf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yy=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new vy,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,k=null,A=null,ee=new gm;ee.viewport=new ir;let j=new gm;j.viewport=new ir;let te=[ee,j],M=new eh,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new nu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new yh;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new gm,o.layers.enable(n),o.viewport=new ir,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new iu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},by=new lr,xy=new H;xy.set(-1,0,0,0,1,0,0,0,1);function Sy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Cy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ty=null;function Ey(){return Ty===null&&(Ty=new vc(wy,16,16,k,g),Ty.name=`DFG_LUT`,Ty.minFilter=o,Ty.magFilter=o,Ty.wrapS=t,Ty.wrapT=t,Ty.generateMipmaps=!1,Ty.needsUpdate=!0),Ty}var e2=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new ir,me=new ir,he=null,ge=new U(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new ir(0,0,ve,ye),we=new ir(0,0,ve,ye),Te=!1,Ee=new il,et=new ol,tt=!1,nt=!1,rt=new lr,it=new V,at=new ir,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,Et,tn,nn,rn,an,on,sn,z,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),R(`WebGLRenderer: `+e.message),e}function ln(){ut=new t_(P),ut.init(),sn=new hy(P,ut),dt=new pg(P,ut,e,sn),F=new py(P,ut),dt.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new i_(P),I=new bv,mt=new my(P,ut,F,I,dt,sn,ft),ht=new e_(N),gt=new bh(P),z=new dg(P,gt),_t=new n_(P,gt,ft,z),yt=new o_(P,_t,gt,z,ft),rn=new a_(P,dt,mt),Et=new mg(I),bt=new yv(N,ht,ut,dt,z,Et),xt=new Sy(N,I),Ct=new wv,Tt=new iy(ut),nn=new ug(N,ht,F,yt,x,s),tn=new fy(N,yt,dt),cn=new Cy(P,ft,dt,F),an=new fg(P,ut,ft),on=new r_(P,ut,ft),ft.programs=bt.programs,N.capabilities=dt,N.extensions=ut,N.properties=I,N.renderLists=Ct,N.shadowMap=tn,N.state=F,N.info=ft}S!==1009&&(ne=new c_(S,t.width,t.height,o,r,i));let un=new yy(N,P);this.xr=un,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){un.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ne!==null&&ne.dispose(),nn.dispose(),Ct.dispose(),Tt.dispose(),mt.dispose(),I.dispose(),ht.dispose(),yt.dispose(),_t.dispose(),z.dispose(),cn.dispose(),bt.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,gn),un.removeEventListener(`sessionend`,H),_n.stop()};function dn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),re=!0}function fn(){wt(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;ln(),ft.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function pn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function B(e){let t=e.target;t.removeEventListener(`dispose`,B),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;z.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Tt.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Et.init(this.clippingPlanes,nt))===!0&&Et.setGlobalState(this.clippingPlanes,t),ie!==null&&tn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){_n.stop()}function H(){_n.start()}let _n=new yh;_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,un.setAnimationLoop(e),e===null?_n.stop():_n.start()},un.addEventListener(`sessionstart`,gn),un.addEventListener(`sessionend`,H),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Tt.get(e,M.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),M.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,vt,t.reversedDepth),nt=this.localClippingEnabled,tt=Et.init(this.clippingPlanes,nt),k=Ct.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,N.sortObjects)}vn(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&nn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Et.beginShadows();let i=j.state.shadowsArray;if(tn.render(i,e,t),tt===!0&&Et.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);st&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(k,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),st&&nn.render(e),yn(k,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),z.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Et.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=yt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Et.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&nn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Et.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,B),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=bt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:bn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,mt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,mt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Ey()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}_0.upload(P,er(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_0.upload(P,er(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,S),cn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function ar(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await en(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),z.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},t2={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},n2=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},r2=new xm(-1,1,1,-1,0,1),i2=new class extends yo{constructor(){super(),this.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new io([0,2,0,0,2,0],2))}},a2=class{constructor(e){this._mesh=new hc(i2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,r2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},o2=class extends n2{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ap?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=np.clone(e.uniforms),this.material=new ap({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new a2(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},s2=class extends n2{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},c2=class extends n2{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},l2=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new or(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new o2(t2),this.copyPass.material.blending=0,this.timer=new th}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}s2!==void 0&&(r instanceof s2?n=!0:r instanceof c2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},u2=class extends n2{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},d2={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},f2=class e extends n2{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new or(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new or(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new or(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=d2;this.highPassUniforms=np.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ap({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=np.clone(t2.uniforms),this.blendMaterial=new ap({uniforms:this.copyUniforms,vertexShader:t2.vertexShader,fragmentShader:t2.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new ws,this._fsQuad=new a2(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ap({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ap({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};f2.BlurDirectionX=new B(1,0),f2.BlurDirectionY=new B(0,1);function p2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new yo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=m2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=m2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function m2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new to(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function h2(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new to(b,3,!1)),r}var g2=new V;function _2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;g2.copy(t),g2[r]=0,g2.normalize();let l=.5*o/(o+s),u=1-g2.angleTo(e)/c;return Math.sign(g2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var v2=class e extends au{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=_2(m,c,`z`,`y`,i,n),f[a+1]=1-_2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-_2(m,c,`z`,`y`,i,n),f[a+1]=1-_2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-_2(m,c,`x`,`z`,i,e),f[a+1]=_2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-_2(m,c,`x`,`z`,i,e),f[a+1]=1-_2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-_2(m,c,`x`,`y`,i,e),f[a+1]=1-_2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=_2(m,c,`x`,`y`,i,e),f[a+1]=1-_2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},G=(e=0,t=0,n=0)=>new V(e,t,n),K=(e,t,n)=>Math.max(t,Math.min(n,e)),y2=(e,t,n)=>e+(t-e)*n,q=(e,t,n,r)=>y2(e,t,1-Math.exp(-n*r)),J=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),b2=e=>e[Math.floor(Math.random()*e.length)],x2=e=>`$ `+Math.round(e).toLocaleString(`it-IT`);function S2(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}var C2=(e,t,n,r)=>e+S2(e,t)*(1-Math.exp(-n*r)),Y=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function w2(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var T2={matte:[217,5,0,255],gloss:[66,100,0,50],paint:[74,70,0,26],glass:[14,40,0,0],metal:[112,200,0,140],skin:[128,0,0,0],cloth:[225,0,0,90],glow:[255,0,255,0],lamp:[255,0,0,0]},E2=new sp({vertexColors:!0,roughness:1,metalness:1});E2.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 surf; varying vec4 vSurf; varying vec3 vLoc;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSurf = surf; vLoc = position;`),e.fragmentShader=`varying vec4 vSurf; varying vec3 vLoc;
  float gh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float gn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
    return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); }
  `+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 glowC = diffuseColor.rgb * vSurf.z; float grit = .5;
      #ifdef GRIT
        // macchie larghe, grana fine e colature verticali: niente superfici "di plastica"
        grit = gn(vLoc * .8) * .45 + gn(vLoc * vec3(3.1, .7, 3.1)) * .35 + gn(vLoc * 17.) * .2;
      #endif
      diffuseColor.rgb *= mix(1., .62 + .76 * grit, vSurf.w) * (1. - vSurf.z);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(vSurf.x + (grit - .5) * .35 * vSurf.w, .05, 1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vSurf.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += glowC;`)};var e4={uber:E2,lamp:new ws({vertexColors:!0})};function t4(e){!!E2.defines.GRIT!==e&&(e?E2.defines.GRIT=1:delete E2.defines.GRIT,E2.needsUpdate=!0)}var n4=new lr,r4=new mn,i4=new yr,a4=class{parts=new Map;add(e,t,n,r={},i=1){let a=t.index?t.toNonIndexed():t.clone();for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&e!==`color`&&a.deleteAttribute(e);let o=r.p??[0,0,0],s=r.r??[0,0,0],c=r.s??[1,1,1];if(n4.compose(G(...o),r4.setFromEuler(i4.set(...s)),G(...c)),a.applyMatrix4(n4),!a.attributes.color){let e=new U(n).multiplyScalar(i),t=a.attributes.position.count,r=new Float32Array(t*3);for(let n=0;n<t;n++)r.set([e.r,e.g,e.b],n*3);a.setAttribute(`color`,new to(r,3))}let l=a.attributes.position.count,u=new Uint8Array(l*4);for(let t=0;t<l;t++)u.set(T2[e],t*4);a.setAttribute(`surf`,new to(u,4,!0));let d=e===`lamp`?`lamp`:`uber`;return this.parts.has(d)||this.parts.set(d,[]),this.parts.get(d).push(a),this}box(e,t,n,r,i,a,o,s,c,l=1){return this.add(e,new au(n,r,i),t,{p:[a,o,s],r:c},l)}rbox(e,t,n,r,i,a,o,s,c=.05,l){return this.add(e,new v2(n,r,i,2,Math.min(c,n/2.01,r/2.01,i/2.01)),t,{p:[a,o,s],r:l})}cyl(e,t,n,r,i,a,o,s,c,l=12,u=1){return this.add(e,new cu(n,r,i,l),t,{p:[a,o,s],r:c},u)}sph(e,t,n,r,i,a,o,s=14,c=1){return this.add(e,new Sf(n,s,Math.ceil(s*.7)),t,{p:[r,i,a],s:o},c)}cap(e,t,n,r,i,a,o,s,c){return this.add(e,new ou(n,r,4,10),t,{p:[i,a,o],r:s,s:c})}bake(){let e=[];for(let[t,n]of this.parts)e.push({mat:t,geo:p2(n,!1)});return e}build(e=!0){return o4(this.bake(),e)}};function o4(e,t=!0){let n=new fi;for(let{mat:r,geo:i}of e){let e=new hc(i,e4[r]),a=r!==`lamp`;e.castShadow=t&&a,e.receiveShadow=a,n.add(e)}return n}var s4=new Map;function c4(e,t,n=!0){let r=s4.get(e);if(!r){let n=new a4;t(n),r=n.bake();for(let e of r)e.geo.userData.shared=!0;s4.set(e,r)}return o4(r,n)}function l4(e,t,n,r=-.15,i=14,a){let o=[],s=[],c=[],l=new U(t),u=new U(n),d=new U;for(let t of e)for(let e=0;e<=i;e++){let n=e/i*Math.PI*2,c=Math.sin(n);o.push(Math.cos(n)*t.w,(t.y??0)+c*t.h,t.z),d.copy(c>r?l:u),a&&d.multiplyScalar(a(t.z,n)),s.push(d.r,d.g,d.b)}let f=i+1;for(let t=0;t<e.length-1;t++)for(let e=0;e<i;e++){let n=t*f+e,r=n+1,i=n+f,a=i+1;c.push(n,i,r,r,i,a)}let p=new yo;return p.setAttribute(`position`,new io(o,3)),p.setAttribute(`color`,new io(s,3)),p.setIndex(c),p.computeVertexNormals(),p}function u4(e,t){let n=new vf(new od(e.map(([e,t])=>new B(e,t))),{depth:t,bevelEnabled:!1});return n.translate(0,0,-t/2),n}function d4(e){e.traverse(e=>{let t=e;t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose()})}function f4(e,t){let n=[];for(let{mat:r,geo:i}of e){let e=[`position`,`normal`,`color`].map(e=>i.attributes[e].array),a=i.attributes.surf.array,o=new Map,s=e[0];for(let e=0;e<s.length;e+=9){let n=Math.floor((s[e]+s[e+3]+s[e+6])/3/t)*1e3+Math.floor((s[e+2]+s[e+5]+s[e+8])/3/t),r=o.get(n);r||o.set(n,r=[]),r.push(e)}for(let t of o.values()){let i=new yo;[`position`,`normal`,`color`].forEach((n,r)=>{let a=new Float32Array(t.length*9);t.forEach((t,n)=>a.set(e[r].subarray(t,t+9),n*9)),i.setAttribute(n,new to(a,3))});let o=new Uint8Array(t.length*12);t.forEach((e,t)=>o.set(a.subarray(e/3*4,e/3*4+12),t*12)),i.setAttribute(`surf`,new to(o,4,!0)),n.push({mat:r,geo:i})}i.dispose()}return n}var p4=class{boxes=[];add(e,t,n,r,i,a){let o={x0:e-n/2,x1:e+n/2,z0:t-r/2,z1:t+r/2,y0:i,y1:a};return this.boxes.push(o),o}remove(e){let t=this.boxes.indexOf(e);t>=0&&this.boxes.splice(t,1)}resolve(e,t,n,r=.4,i=!1){let a=!1;for(let o of this.boxes){if(e.x+t<=o.x0||e.x-t>=o.x1||e.z+t<=o.z0||e.z-t>=o.z1||i&&o.car||e.y+r>=o.y1||e.y+n<=o.y0)continue;let s=Math.max(o.x0,Math.min(o.x1,e.x)),c=Math.max(o.z0,Math.min(o.z1,e.z)),l=e.x-s,u=e.z-c,d=l*l+u*u;if(!(d>=t*t)){if(a=!0,d>1e-8){let n=Math.sqrt(d),r=(t-n)/n;e.x+=l*r,e.z+=u*r}else{let n=e.x-o.x0,r=o.x1-e.x,i=e.z-o.z0,a=o.z1-e.z,s=Math.min(n,r,i,a);s===n?e.x=o.x0-t:s===r?e.x=o.x1+t:e.z=s===i?o.z0-t:o.z1+t}}}return a}top(e,t,n,r=.2){let i=-1/0;for(let a of this.boxes)e>a.x0-r&&e<a.x1+r&&t>a.z0-r&&t<a.z1+r&&a.y1<=n+.45&&a.y1>i&&(i=a.y1);return i}ray(e,t,n,r,i,a,o,s=!1){let c=o,l=1/(r||1e-9),u=1/(i||1e-9),d=1/(a||1e-9);for(let r of this.boxes){if(s&&(r.car||r.x1-r.x0<.6&&r.z1-r.z0<.6))continue;let i=(r.x0-e)*l,a=(r.x1-e)*l,o=Math.min(i,a),f=Math.max(i,a);i=(r.y0-t)*u,a=(r.y1-t)*u,o=Math.max(o,Math.min(i,a)),f=Math.min(f,Math.max(i,a)),i=(r.z0-n)*d,a=(r.z1-n)*d,o=Math.max(o,Math.min(i,a)),(f=Math.min(f,Math.max(i,a)))>=Math.max(o,0)&&o<c&&(c=Math.max(o,0))}return c}los(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.hypot(n,r,i)||1;return this.ray(e.x,e.y,e.z,n/a,r/a,i/a,a)>=a-.05}},m4=class e{static CELL=2;n;half;blocked;dist;q;constructor(t){this.half=t,this.n=Math.ceil(t*2/e.CELL),this.blocked=new Uint8Array(this.n*this.n),this.dist=new Int32Array(this.n*this.n).fill(-1),this.q=new Int32Array(this.n*this.n)}bake(e,t,n=this.half,r=this.half){let{n:i}=this;this.blocked.fill(0);let a=.55;for(let o=0;o<i;o++)for(let s=0;s<i;s++){let c=this.w(s),l=this.w(o),u=Math.abs(c)>n||Math.abs(l)>r||!!t?.(c,l);if(!u){for(let t of e.boxes)if(t.y0<1.2&&t.y1>.55&&c>t.x0-a&&c<t.x1+a&&l>t.z0-a&&l<t.z1+a){u=!0;break}}u&&(this.blocked[o*i+s]=1)}}w(t){return(t+.5)*e.CELL-this.half}c(t){return Math.max(0,Math.min(this.n-1,Math.floor((t+this.half)/e.CELL)))}free(e,t){return!this.blocked[this.c(t)*this.n+this.c(e)]}reachable(e,t){return this.dist[this.c(t)*this.n+this.c(e)]>=0}flow(e,t){let{n,q:r,dist:i,blocked:a}=this;i.fill(-1);let o=0,s=0,c=this.c(t)*n+this.c(e);if(i[c]=0,r[s++]=c,a[c]){let o=this.c(e),c=this.c(t);for(let e=1;e<14&&s<2;e++)for(let t=c-e;t<=c+e;t++)for(let c=o-e;c<=o+e;c++){if(c<0||t<0||c>=n||t>=n)continue;let o=t*n+c;!a[o]&&i[o]<0&&(i[o]=e,r[s++]=o)}}for(;o<s;){let e=r[o++],t=e%n,c=e/n|0,l=i[e]+1;t>0&&!a[e-1]&&i[e-1]<0&&(i[e-1]=l,r[s++]=e-1),t<n-1&&!a[e+1]&&i[e+1]<0&&(i[e+1]=l,r[s++]=e+1),c>0&&!a[e-n]&&i[e-n]<0&&(i[e-n]=l,r[s++]=e-n),c<n-1&&!a[e+n]&&i[e+n]<0&&(i[e+n]=l,r[s++]=e+n)}}dir(e,t){let{n,dist:r,blocked:i}=this,a=this.c(e),o=this.c(t),s=r[o*n+a],c=a,l=o;s<0&&(s=1e9);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let u=a+t,d=o+e;if(!t&&!e||u<0||d<0||u>=n||d>=n)continue;let f=r[d*n+u];if(f<0||t&&e&&(i[o*n+u]||i[d*n+a]))continue;let p=f+(t&&e?0:.5);p<s&&(s=p,c=u,l=d)}if(c===a&&l===o)return[0,0];let u=this.w(c)-e,d=this.w(l)-t,f=Math.hypot(u,d)||1;return[u/f,d/f]}near(e,t,n,r){for(let i=0;i<60;i++){let i=Math.random()*6.283,a=n+Math.random()*(r-n),o=e+Math.cos(i)*a,s=t+Math.sin(i)*a;if(Math.abs(o)<this.half-3&&Math.abs(s)<this.half-3&&this.free(o,s)&&this.reachable(o,s))return[o,s]}return[e,t]}},h4=[-116,-58,0,58,116],g4=2.7,_4=8.5,v4=e=>h4.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t);function y4(e){let t=v4(e.x),n=v4(e.z),r=Math.abs(e.x-t)<=Math.abs(e.z-n),i=e=>Math.max(-116,Math.min(116,e));return{vert:r,at:r?G(t,0,i(e.z)):G(i(e.x),0,n)}}function b4(e){let t=e.vert?e.at.z:e.at.x,n=Math.max(...h4.filter(e=>e<=t+.01)),r=Math.min(...h4.filter(e=>e>=t-.01));return[...new Set([n,r])].map(t=>e.vert?G(e.at.x,0,t):G(t,0,e.at.z))}function x4(e,t){let n=y4(e),r=y4(t);if(n.vert===r.vert&&(n.vert?n.at.x===r.at.x:n.at.z===r.at.z))return[n.at,r.at];let i=[],a=1e9;for(let e of b4(n))for(let t of b4(r)){let o=n.at.distanceTo(e)+Math.abs(e.x-t.x)+Math.abs(e.z-t.z)+t.distanceTo(r.at);if(o>=a)continue;a=o;let s=n.vert?G(e.x,0,t.z):G(t.x,0,e.z);i=[n.at,e];let c=[s,t],l=e;for(let e of c){let t=Math.sign(e.x-l.x),n=Math.sign(e.z-l.z);if(t||n){for(let r of h4.filter(r=>t?(r-l.x)*t>0&&(e.x-r)*t>=0:(r-l.z)*n>0&&(e.z-r)*n>=0).sort((e,r)=>(e-r)*(t||n)))i.push(t?G(r,0,l.z):G(l.x,0,r));l=e}}i.push(r.at)}let o=[];for(let e of i)(!o.length||o[o.length-1].distanceTo(e)>.5)&&o.push(e);return o}function S4(e,t=g4){let n=[];for(let r=0;r<e.length-1;r++){let i=e[r],a=e[r+1],o=i.distanceTo(a);if(o<1)continue;let s=(a.x-i.x)/o,c=(a.z-i.z)/o,l=-c*t,u=s*t,d=r?Math.min(_4,o/2):0,f=r<e.length-2?Math.min(_4,o/2):0;n.push({x:i.x+s*d+l,z:i.z+c*d+u}),n.push({x:a.x-s*f+l,z:a.z-c*f+u,node:r<e.length-2?a:void 0})}return n}function C4(e,t,n=.5){let r=Math.sign(t.x-e.x),i=Math.sign(t.z-e.z),a=[[r,i],[-i,r],[i,-r]].map(([e,n])=>G(t.x+e*58,0,t.z+n*58)).filter(e=>Math.abs(e.x)<=116.5&&Math.abs(e.z)<=116.5);return Math.random()<n&&a[0]&&Math.abs(t.x+r*58)<=116.5&&Math.abs(t.z+i*58)<=116.5?a[0]:a[Math.floor(Math.random()*a.length)]}function w4(e){let t=e%20;return t<8?0:t<10?1:t<18?2:3}var T4=(e,t)=>w4(e)===(t?0:2),E4={berlina:{name:`Marea Berlina`,L:4.6,W:1.9,H:1.46,max:27,acc:11,grip:6.5,hp:260,value:600,zf:1.42,zr:-1.4,wr:.34},sportiva:{name:`Falco GT`,L:4.5,W:1.96,H:1.24,max:36,acc:17,grip:7.5,hp:220,value:1600,zf:1.42,zr:-1.36,wr:.36},furgone:{name:`Mulo Cargo`,L:5.4,W:2.06,H:2.25,max:22,acc:8.5,grip:5.5,hp:380,value:800,zf:1.75,zr:-1.65,wr:.38},suv:{name:`Bastione 4x4`,L:4.8,W:2.04,H:1.82,max:25,acc:10.5,grip:6,hp:340,value:1e3,zf:1.5,zr:-1.5,wr:.42},taxi:{name:`Taxi di Leonese`,L:4.6,W:1.9,H:1.46,max:26,acc:11,grip:6.5,hp:260,value:700,zf:1.42,zr:-1.4,wr:.34},blindata:{name:`Imperiale Blindata`,L:5.1,W:2.02,H:1.52,max:28,acc:11,grip:6.5,hp:700,value:2200,zf:1.6,zr:-1.55,wr:.37}},e3=[1382170,7215639,2375772,0x9a9890,5592138,0xa8701c,2901044,6120040,8331050,0xc9c5b8],t3=(e,t)=>e===`taxi`?0xd99a1c:e===`blindata`?1052947:e===`furgone`?[0xb9b5a8,5070960,6965810][Math.floor(t*3)]:e3[Math.floor(t*e3.length)];function n3(e,t,n,r,i=.07,a=.24,o=.13){let s=new vf(e instanceof od?e:new od(e.map(([e,t])=>new B(e,t))),{depth:t-i*2,bevelEnabled:!0,bevelSize:i*.6,bevelOffset:-i*.6,bevelThickness:i,bevelSegments:2,curveSegments:8});s.translate(0,0,-(t-i*2)/2),s.rotateY(-Math.PI/2);let c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getY(e),i=c.getZ(e),s=K((Math.abs(i)/(n/2)-.62)/.38,0,1);c.setX(e,c.getX(e)*(1-o*s*s)*(1-a*Math.max(0,t-r))*(1-.06*K((.5-t)/.3,0,1)))}return h2(s,.55)}function r3(e,t,n){let{L:r,W:i,H:a,zf:o,zr:s,wr:c}=E4[t],l=r/2,u=(t,n,r,i=1)=>e.add(t,n,r,{},i),d=t===`furgone`,f=t===`suv`,p=t===`sportiva`,m=d?1.18:f?1.12:p?.8:.94,h=f?.42:d?.38:.26,g=d?1.12:f?1.06:p?.72:.86,_=new od,v=c+.08;_.moveTo(-l+.06,h+.1),_.lineTo(s-v,h),_.absarc(s,c,v,Math.PI-Math.asin(K((h-c)/v,-1,1)),Math.asin(K((h-c)/v,-1,1)),!0),_.lineTo(o-v,h),_.absarc(o,c,v,Math.PI-Math.asin(K((h-c)/v,-1,1)),Math.asin(K((h-c)/v,-1,1)),!0),_.lineTo(l-.08,h+.06),_.lineTo(l,h+.24),_.lineTo(l-.04,g-.16),_.quadraticCurveTo(l-.1,g,l-.42,g+.03);let y=d?[[-l+.05,m],[l-.75,m],[l-1.42,a-.04],[-l+.08,a]]:f?[[-l+.12,m],[l-1.42,m],[l-2,a-.05],[-l+.36,a-.03]]:p?[[-l+.55,m+.06],[l-1.55,m-.02],[l-2.5,a-.02],[-l+1.45,a-.01]]:[[-l+.6,m],[l-1.32,m-.01],[l-2.05,a-.03],[-l+1.2,a-.02]];if(_.lineTo(y[1][0]+.05,m),_.lineTo(y[0][0],m+(p?.06:0)),_.quadraticCurveTo(-l+.1,m+(p?.1:.01),-l,m-.16),_.closePath(),u(`paint`,n3(_,i,r,m),n),d){u(`paint`,n3([[-l+.06,m-.02],[l-1.75,m-.02],[l-1.75,a],[-l+.12,a]],i,r,m,.07,.07,.04),n),u(`glass`,n3([[l-1.78,m],y[1],y[2],[l-1.78,a-.05]],i-.05,r,m,.05,.09,.08),1054491),u(`paint`,n3([[l-1.9,a-.08],[l-1.36,a-.1],[l-1.44,a],[l-1.9,a]],i-.02,r,m,.04,.09,.08),n),e.box(`matte`,2303530,.02,a-m-.2,.04,0,m+.4,-l+.03);for(let t of[-1,1])e.box(`matte`,0xb3352a,.02,.22,2.6,t*(i/2-.03),m+.36,-.9)}else{u(`glass`,n3(y,i-.16,r,m,.05),1054491);let[e,t,o,s]=y;((e,t,a)=>u(`paint`,n3([[e,a-.07],[t,a-.08],[t-.06,a],[e+.08,a+.01]],i-.14,r,m,.04),n))(s[0]-.03,o[0]+.04,a);let c=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],l=(l,d,f,p,h=0)=>u(`paint`,n3([[c(e,t,l)[0]+h,m-.01],[c(e,t,d)[0]-h,m-.01],[c(s,o,p)[0]-h,a-.05],[c(s,o,f)[0]+h,a-.05]],i-.14,r,m,.03),n);l(.955,1,.93,1,.012),l(.47,.51,.44,.5),l(0,f?.05:.16,0,f?.06:.12,.02),f&&l(.24,.27,.22,.26)}let b=i*.35,x=g-.14;for(let t of[-1,1]){e.box(`matte`,723981,.46,.19,.08,t*b,x,l-.075),e.box(`glow`,0xfff0cf,.17,.1,.05,t*(b-.08),x,l-.045,void 0,1.5),e.box(`glow`,0xfff0cf,.12,.09,.05,t*(b+.09),x,l-.06,void 0,1.1),e.box(`glow`,0xff8a20,.05,.12,.05,t*(b+.2),x,l-.085,void 0,.7),e.box(`matte`,1706505,.4,.17,.05,t*b,m-.14,-l+.06),e.box(`glow`,0xff1c10,.32,.1,.05,t*b,m-.13,-l+.045,void 0,.8),e.rbox(`matte`,1316376,.2,.13,.09,t*(i/2+.04),m+.07,y[1][0]-.28,.03);for(let n of d?[l-1.02,l-1.86]:[y[1][0]-.2,.02+(y[0][0]+y[1][0])/2,y[0][0]+.35])e.box(`matte`,526602,.012,m-h-.12,.016,t*(i/2-.002),(m+h)/2+.02,n);e.box(`metal`,9277586,.03,.03,.16,i/2*t,m-.14,(y[0][0]+y[1][0])/2+.2),e.box(`matte`,1250325,.05,.09,o-s-v*2-.06,t*(i/2-.05),h+.03,(o+s)/2),e.cyl(`metal`,7172211,.035,.035,.14,t*i*.28,h+.02,-l+.02,[Math.PI/2,0,0],8)}e.box(`matte`,526602,i*.42,.17,.05,0,x-.02,l-.04);for(let t=0;t<4;t++)e.box(`metal`,8225156,i*.4,.013,.03,0,x-.08+t*.042,l-.01);if(e.rbox(`matte`,f||d?1645341:1908513,i*.88,.17,.16,0,h+.14,l-.06,.05),e.rbox(`matte`,f||d?1645341:1908513,i*.88,.17,.16,0,h+.16,-l+.06,.05),e.box(`matte`,0xd6d3c6,.46,.11,.02,0,h+.17,l+.03),e.box(`matte`,0xd6d3c6,.46,.11,.02,0,h+.19,-l-.03),e.box(`matte`,657931,i*.8,.12,o-s,0,h+.02,0),p){e.rbox(`paint`,n,i*.8,.04,.26,0,m+.27,-l+.22,.02);for(let t of[-.55,.55])e.box(`matte`,1118740,.04,.2,.12,t,m+.16,-l+.24);e.box(`matte`,0xd8d4c8,.2,.008,1.05,0,g+.055,l-.98,[.075,0,0])}if(f){for(let t of[-1,1])e.box(`metal`,2764079,.05,.05,2.1,t*.72,a+.05,-.5);e.cyl(`matte`,1052946,.36,.36,.2,0,m-.1,-l-.08,[Math.PI/2,0,0],16)}if(t===`taxi`){e.rbox(`matte`,1513498,.6,.05,.24,0,a+.03,-.2,.02),e.box(`glow`,0xffd98a,.54,.15,.18,0,a+.12,-.2,void 0,1.3);for(let t of[-1,1])for(let n=0;n<12;n++)e.box(`matte`,n%2?1118481:0xe9e5d8,.012,.09,.15,t*(i/2+.002),m-.27,-.85+n*.15)}if(t===`blindata`){e.box(`metal`,0xc79a3c,.05,.1,.05,0,g+.07,l-.24);for(let t of[-1,1])e.box(`metal`,0x9a9da0,.015,.03,r*.72,t*(i/2+.002),m-.05,0)}}function i3(e,t,n,r,i,a){let o=[0,0,Math.PI/2];e.cyl(`matte`,1052689,t,t,.23,n,t,r,o,18),e.cyl(`metal`,2763822,t*.68,t*.68,.235,n,t,r,o,16);for(let o=0;o<5;o++){let s=o/5*6.283;e.box(`metal`,a?0xc8a45a:0xa9acae,.03,t*.62,.07,n+i*.112,t+Math.cos(s)*t*.33,r+Math.sin(s)*t*.33,[s,0,0])}e.cyl(`metal`,9277586,t*.17,t*.17,.27,n,t,r,o,8)}var a3=(e,t)=>c4(`car:${e}:${t}`,n=>{r3(n,e,t);let r=E4[e];for(let t of[-1,1])for(let i of[r.zf,r.zr])i3(n,r.wr,t*(r.W/2-.13),i,t,e===`sportiva`)});function o3(e,t){let n=E4[e];return{body:c4(`carb:${e}:${t}`,n=>r3(n,e,t)),wheels:[-1,1].flatMap(t=>[n.zf,n.zr].map(r=>{let i=new fi,a=c4(`wheel:${e}:${t}`,r=>i3(r,n.wr,0,0,t,e===`sportiva`));return a.children[0].position.y=-n.wr,i.position.set(t*(n.W/2-.13),n.wr,r),i.add(a),{pivot:i,spin:a,front:r>0}}))}}var s3={Europa:{"Europa meridionale":`380:Italia:6,724:Spagna:6,620:Portogallo:4,300:Grecia:4,470:Malta:1,674:San Marino:1,336:Città del Vaticano:1,020:Andorra:1`,Balcani:`008:Albania:2,070:Bosnia ed Erzegovina:2,191:Croazia:3,499:Montenegro:1,807:Macedonia del Nord:2,688:Serbia:4,705:Slovenia:2,100:Bulgaria:3`,"Europa occidentale":`250:Francia:8,056:Belgio:4,528:Paesi Bassi:5,442:Lussemburgo:1,492:Monaco:1,826:Regno Unito:8,372:Irlanda:3`,"Europa centrale":`276:Germania:8,040:Austria:4,756:Svizzera:5,438:Liechtenstein:1,616:Polonia:6,203:Repubblica Ceca:4,703:Slovacchia:3,348:Ungheria:3`,"Europa settentrionale":`208:Danimarca:4,578:Norvegia:5,752:Svezia:5,246:Finlandia:5,352:Islanda:2,233:Estonia:2,428:Lettonia:2,440:Lituania:2`,"Europa orientale":`643:Russia:10,804:Ucraina:7,112:Bielorussia:4,498:Moldavia:2,642:Romania:4`},Africa:{"Nord Africa":`504:Marocco:4,012:Algeria:5,788:Tunisia:3,434:Libia:3,818:Egitto:6,729:Sudan:3`,"Africa occidentale":`566:Nigeria:5,288:Ghana:3,384:Costa d'Avorio:3,686:Senegal:2,466:Mali:2,854:Burkina Faso:2,562:Niger:2,204:Benin:2,768:Togo:1,324:Guinea:2,624:Guinea-Bissau:1,694:Sierra Leone:1,430:Liberia:1,270:Gambia:1,478:Mauritania:2,132:Capo Verde:1`,"Africa centrale":`120:Camerun:3,148:Ciad:3,140:Repubblica Centrafricana:2,178:Congo:2,180:RD del Congo:4,266:Gabon:2,226:Guinea Equatoriale:1,678:São Tomé e Príncipe:1`,"Africa orientale":`231:Etiopia:5,404:Kenya:4,834:Tanzania:3,800:Uganda:3,646:Ruanda:3,108:Burundi:1,706:Somalia:2,262:Gibuti:1,232:Eritrea:2,728:Sudan del Sud:2`,"Africa australe":`710:Sudafrica:6,024:Angola:4,516:Namibia:2,072:Botswana:2,716:Zimbabwe:3,894:Zambia:3,508:Mozambico:3,454:Malawi:2,426:Lesotho:1,748:Eswatini:1`,"Oceano Indiano":`450:Madagascar:2,480:Mauritius:1,690:Seychelles:1,174:Comore:1`},Asia:{"Asia minore":`792:Turchia:7,196:Cipro:2`,Caucaso:`268:Georgia:3,051:Armenia:3,031:Azerbaigian:4`,"Medio Oriente":`682:Arabia Saudita:7,364:Iran:7,368:Iraq:5,760:Siria:4,376:Israele:7,275:Palestina:2,400:Giordania:3,422:Libano:3,887:Yemen:3,512:Oman:3,784:Emirati Arabi Uniti:5,634:Qatar:3,048:Bahrein:2,414:Kuwait:3`,"Asia centrale":`398:Kazakistan:5,860:Uzbekistan:4,795:Turkmenistan:3,417:Kirghizistan:2,762:Tagikistan:2,004:Afghanistan:4`,"Asia meridionale":`356:India:9,586:Pakistan:7,050:Bangladesh:4,144:Sri Lanka:3,524:Nepal:2,064:Bhutan:1,462:Maldive:1`,"Asia orientale":`156:Cina:10,392:Giappone:8,410:Corea del Sud:8,408:Corea del Nord:7,496:Mongolia:2`,"Sud-est asiatico":`360:Indonesia:6,764:Thailandia:5,704:Vietnam:6,608:Filippine:4,458:Malaysia:4,702:Singapore:5,104:Myanmar:4,116:Cambogia:2,418:Laos:2,096:Brunei:1,626:Timor Est:1`},"Nord America":{"America settentrionale":`840:Stati Uniti:10,124:Canada:7,484:Messico:6`,"America centrale":`320:Guatemala:2,084:Belize:1,340:Honduras:2,222:El Salvador:2,558:Nicaragua:2,188:Costa Rica:2,591:Panama:2`,Caraibi:`192:Cuba:4,388:Giamaica:2,332:Haiti:2,214:Repubblica Dominicana:3,044:Bahamas:1,052:Barbados:1,780:Trinidad e Tobago:2,028:Antigua e Barbuda:1,212:Dominica:1,308:Grenada:1,659:Saint Kitts e Nevis:1,662:Santa Lucia:1,670:Saint Vincent e Grenadine:1`},"Sud America":{"Regione andina":`170:Colombia:5,862:Venezuela:5,218:Ecuador:3,604:Perù:4,068:Bolivia:3`,"Cono Sud":`032:Argentina:6,152:Cile:5,858:Uruguay:2,600:Paraguay:3`,"Brasile e Guiane":`076:Brasile:8,328:Guyana:1,740:Suriname:1`},Oceania:{Australasia:`036:Australia:7,554:Nuova Zelanda:4`,Melanesia:`598:Papua Nuova Guinea:3,242:Figi:2,090:Isole Salomone:1,548:Vanuatu:1`,Micronesia:`583:Micronesia:1,584:Isole Marshall:1,585:Palau:1,520:Nauru:1,296:Kiribati:1`,Polinesia:`882:Samoa:1,776:Tonga:1,798:Tuvalu:1:-8.5:179.2`}},c3=Object.keys(s3),l3=c3.flatMap(e=>Object.entries(s3[e]).flatMap(([t,n])=>n.split(`,`).map(n=>{let[r,i,a,o,s]=n.split(`:`),c=+a;return{id:r,name:i,region:t,continent:e,level:c,defense:40+c*c*11+c*25,reward:500+c*450+c*c*120,ll:o?[+o,+s]:void 0}}))),u3=[`danno`,`cadenza`,`caricatore`],d3=15e3,f3=[{id:`pistola`,name:`Pistola L-9`,desc:`Affidabile e precisa. La prima arma della banda.`,kind:`colpo`,dmg:24,rate:4.2,mag:14,reload:1.1,spread:.008,range:110,cost:0,up:300,auto:!1},{id:`fucile`,name:`Fucile Corso`,desc:`Fucile d'assalto automatico della banda di Leonese.`,kind:`colpo`,dmg:18,rate:9,mag:32,reload:1.7,spread:.017,range:140,cost:0,up:500,auto:!0},{id:`pompa`,name:`Doppietta del Porto`,desc:`Fucile a pompa: devastante da vicino.`,kind:`pallettoni`,dmg:13,rate:1.4,mag:7,reload:2,spread:.055,range:40,cost:2e3,up:500,auto:!1},{id:`plasma`,name:`Fucile al Plasma`,desc:`Sfere di energia che esplodono all'impatto.`,kind:`plasma`,dmg:46,rate:5,mag:24,reload:1.8,spread:.006,range:120,cost:6e3,up:1e3,exp:!0,auto:!0},{id:`multirazzo`,name:`Lanciarazzi Multiplo`,desc:`Salva di quattro razzi a ricerca con ampia esplosione.`,kind:`razzo`,dmg:95,rate:.85,mag:3,reload:2.6,spread:.03,range:160,cost:12e3,up:1600,exp:!0,auto:!1},{id:`onda`,name:`Cannone Onda d'Urto`,desc:`Fronte sonico che travolge tutto ciò che hai davanti.`,kind:`onda`,dmg:150,rate:1.1,mag:6,reload:2.2,spread:0,range:24,cost:2e4,up:2200,exp:!0,auto:!1}],p3=Object.fromEntries(f3.map(e=>[e.id,e])),m3=`leonese2027`,h3=()=>({money:1500,owned:[`pistola`,`fucile`],levels:{},conquered:[],done:[],open:!1,side:{},tour:!1,sound:!0,quality:matchMedia(`(pointer: coarse)`).matches?`bassa`:`alta`}),X=new class{d=h3();constructor(){try{let e=JSON.parse(localStorage.getItem(m3)??`null`);e&&typeof e==`object`&&(this.d={...h3(),...e})}catch{}}write(){try{localStorage.setItem(m3,JSON.stringify(this.d))}catch{}}reset(){this.d={...h3(),sound:this.d.sound,quality:this.d.quality},this.write()}level(e,t){return this.d.levels[e]?.[t]??0}upCost(e,t){return p3[e].up*(this.level(e,t)+1)}upgrade(e,t){let n=this.upCost(e,t);if(!this.d.owned.includes(e)||this.level(e,t)>=5||this.d.money<n)return!1;this.d.money-=n;let r=this.d.levels[e]??={danno:0,cadenza:0,caricatore:0};return r[t]++,this.write(),!0}buy(e){return this.d.owned.includes(e)||this.d.money<p3[e].cost?!1:(this.d.money-=p3[e].cost,this.d.owned.push(e),this.write(),!0)}earn(e){this.d.money+=Math.round(e),this.write()}dmg(e){return p3[e].dmg*(1+.2*this.level(e,`danno`))}rate(e){return p3[e].rate*(1+.1*this.level(e,`cadenza`))}mag(e){return Math.round(p3[e].mag*(1+.2*this.level(e,`caricatore`)))}power(){let e=40;for(let t of this.d.owned){e+={pistola:10,fucile:20,pompa:50,plasma:130,multirazzo:200,onda:260}[t];for(let n of u3)e+=this.level(t,n)*(p3[t].exp?16:9)}return e+this.d.conquered.length*5}conquer(e){let t=l3.find(t=>t.id===e);if(!t||this.d.conquered.includes(e))return null;this.d.conquered.push(e);let n=l3.every(e=>e.continent!==t.continent||this.d.conquered.includes(e.id));return n&&(this.d.money+=d3),this.write(),n?t.continent:null}};function g3(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function _3(t,n=!0,r=!0){let i=new tu(t);return n&&(i.colorSpace=pt),r&&(i.wrapS=i.wrapT=e),i.anisotropy=8,i}function v3(e,t,n,r,i,a){for(let o=0;o<r;o++){let r=a()>.5?255:0;e.fillStyle=`rgba(${r},${r},${r},${a()*i})`,e.fillRect(a()*t,a()*n,1+a()*2,1+a()*2)}}function y3(e,t,n,r,i,a){for(let o=0;o<r;o++){let r=a()*t,o=a()*n,s=20+a()*90,c=a()>.6?200:0;for(let a of[-t,0,t])for(let t of[-n,0,n]){let n=e.createRadialGradient(r+a,o+t,0,r+a,o+t,s);n.addColorStop(0,`rgba(${c},${c},${c},${i})`),n.addColorStop(1,`rgba(${c},${c},${c},0)`),e.fillStyle=n,e.fillRect(r+a-s,o+t-s,s*2,s*2)}}}var b3=new Map;function x3(e,t){return b3.has(e)||b3.set(e,t()),b3.get(e)}function S3(e,t){let n=e.width,r=e.height,i=e.getContext(`2d`).getImageData(0,0,n,r).data,[a,o]=g3(n,r),s=o.createImageData(n,r),c=(e,t)=>i[((t+r)%r*n+(e+n)%n)*4];for(let e=0;e<r;e++)for(let r=0;r<n;r++){let i=(c(r-1,e)-c(r+1,e))/255*t,a=(c(r,e+1)-c(r,e-1))/255*t,o=Math.hypot(i,a,1),l=(e*n+r)*4;s.data[l]=i/o*127+128,s.data[l+1]=a/o*127+128,s.data[l+2]=1/o*127+128,s.data[l+3]=255}return o.putImageData(s,0,0),_3(a,!1)}var C3=()=>x3(`asphalt`,()=>{let e=1024,[t,n]=g3(e,e),r=w2(11);n.fillStyle=`#38383a`,n.fillRect(0,0,e,e),y3(n,e,e,60,.13,r);for(let t=0;t<9;t++){let t=90+r()*220,i=60+r()*170,a=r()*(e-t),o=r()*(e-i);n.fillStyle=r()>.4?`rgba(20,20,21,.5)`:`rgba(92,90,86,.3)`,n.fillRect(a,o,t,i),n.strokeStyle=`rgba(8,8,9,.75)`,n.lineWidth=3,n.strokeRect(a,o,t,i)}v3(n,e,e,52e3,.2,r);for(let e=0;e<16;e++){let e=80+r()*860,t=80+r()*860,i=r()*6.28;for(let a=0;a<3;a++){n.strokeStyle=`rgba(6,6,6,${.85-a*.2})`,n.lineWidth=2.2-a*.6,n.beginPath(),n.moveTo(e,t);let o=e,s=t;for(let a=0;a<16;a++)i+=(r()-.5)*1.1,o+=Math.cos(i)*12,s+=Math.sin(i)*12,n.lineTo(o,s),a===7&&(e=o,t=s);n.stroke(),i+=1.3}}for(let e=0;e<12;e++){let e=60+r()*900,t=60+r()*900,i=10+r()*34,a=n.createRadialGradient(e,t,0,e,t,i);a.addColorStop(0,`rgba(5,5,6,.75)`),a.addColorStop(1,`rgba(5,5,6,0)`),n.fillStyle=a,n.fillRect(e-i,t-i,i*2,i*2)}return{map:_3(t),normal:S3(t,1.5)}}),w3=()=>x3(`wet`,()=>{let[e,t]=g3(256,256),n=w2(5);return t.fillStyle=`#e0e0e0`,t.fillRect(0,0,256,256),y3(t,256,256,16,.6,n),_3(e,!1)}),T3=()=>x3(`paving`,()=>{let e=1024,[t,n]=g3(e,e),r=w2(23);n.fillStyle=`#3f3d39`,n.fillRect(0,0,e,e);for(let e=0;e<8;e++)for(let t=0;t<4;t++){let i=92+r()*34,a=t*256+e%2*128;for(let t of[0,-1024])n.fillStyle=`rgb(${i+4},${i},${i-8})`,n.fillRect(a+t+2,e*128+2,252,124),n.fillStyle=`rgba(255,250,235,.14)`,n.fillRect(a+t+2,e*128+2,252,3),n.fillStyle=`rgba(0,0,0,.22)`,n.fillRect(a+t+2,e*128+122,252,4);r()<.22&&(n.strokeStyle=`rgba(15,13,10,.7)`,n.lineWidth=2,n.beginPath(),n.moveTo(a+r()*200,e*128+3),n.lineTo(a+r()*200,e*128+60+r()*20),n.lineTo(a+r()*220,e*128+124),n.stroke())}y3(n,e,e,46,.17,r),v3(n,e,e,3e4,.13,r);for(let t=0;t<70;t++)n.fillStyle=`rgba(20,18,16,${.2+r()*.35})`,n.beginPath(),n.arc(r()*e,r()*e,2+r()*5,0,7),n.fill();return{map:_3(t),normal:S3(t,1.2)}}),E3=()=>x3(`concrete`,()=>{let[e,t]=g3(512,512),n=w2(31);t.fillStyle=`#85827b`,t.fillRect(0,0,512,512),y3(t,512,512,24,.14,n),v3(t,512,512,12e3,.1,n),t.strokeStyle=`rgba(0,0,0,.28)`,t.lineWidth=2;for(let e=0;e<=512;e+=256)t.strokeRect(e,-4,256,600),t.strokeRect(-4,e,600,256);return _3(e)}),e6=()=>x3(`tiles`,()=>{let[e,t]=g3(256,256),n=w2(41);t.fillStyle=`#d5e4e4`,t.fillRect(0,0,256,256);for(let e=0;e<8;e++)for(let r=0;r<8;r++){let i=38+n()*14;t.fillStyle=`hsl(${188+n()*10},55%,${i}%)`,t.fillRect(e*32+1,r*32+1,30,30)}return _3(e)}),t6=()=>x3(`water`,()=>{let[e,t]=g3(256,256),n=w2(7),r=Array.from({length:22},()=>{let e=Math.round((n()-.5)*18),t=Math.round((n()-.5)*18);return{kx:e,ky:t,p:n()*6.28,a:1/(1+Math.hypot(e,t))}}),i=t.createImageData(256,256);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0,a=0;for(let i of r){let r=Math.cos((i.kx*t+i.ky*e)/256*6.2832+i.p)*i.a;n+=r*i.kx,a+=r*i.ky}let o=-n*.16,s=-a*.16,c=Math.hypot(o,s,1),l=(e*256+t)*4;i.data[l]=o/c*127+128,i.data[l+1]=s/c*127+128,i.data[l+2]=1/c*127+128,i.data[l+3]=255}return t.putImageData(i,0,0),_3(e,!1)}),n6=()=>x3(`facades`,()=>[{wall:`#7d4a38`,kind:`brick`,frame:`#c9bda6`},{wall:`#b08a5a`,kind:`plaster`,frame:`#5d4630`},{wall:`#8c8980`,kind:`concrete`,frame:`#3e3f42`},{wall:`#a8604a`,kind:`plaster`,frame:`#49624f`},{wall:`#2e353b`,kind:`glass`,frame:`#1b1f23`},{wall:`#a9a28c`,kind:`plaster`,frame:`#3f5668`}].map((e,t)=>{let n=1024,[r,i]=g3(n,n),[a,o]=g3(n,n),[s,c]=g3(n/2,n/2);c.scale(.5,.5),c.fillStyle=`#00e000`,c.fillRect(0,0,n,n);let l=w2(100+t);if(i.fillStyle=e.wall,i.fillRect(0,0,n,n),o.fillStyle=`#000`,o.fillRect(0,0,n,n),e.kind===`brick`)for(let e=0;e<128;e++)for(let t=0;t<43;t++){let n=l();i.fillStyle=`rgba(${n>.5?`255,200,170`:`20,5,0`},${Math.abs(n-.5)*.4})`,i.fillRect(t*24+e%2*12,e*8,22.5,6.6)}if(y3(i,n,n,34,.13,l),v3(i,n,n,14e3,.08,l),e.kind===`plaster`||e.kind===`concrete`)for(let t=0;t<16;t++){let t=50+l()*920,n=50+l()*920;i.fillStyle=`rgba(${e.kind===`plaster`?`116,92,74`:`66,64,60`},.6)`,i.beginPath();for(let e=0;e<11;e++){let r=e/11*6.283,a=8+l()*30;i.lineTo(t+Math.cos(r)*a*1.5,n+Math.sin(r)*a)}i.fill()}let u=e.kind===`glass`;for(let t=0;t<8;t++){u||(i.fillStyle=`rgba(0,0,0,.22)`,i.fillRect(0,t*128+128-5,n,5),i.fillStyle=`rgba(255,255,255,.12)`,i.fillRect(0,t*128+128-9,n,4));for(let n=0;n<8;n++){let r=u?118:56,a=u?100:78,s=n*128+(128-r)/2,d=t*128+(u?12:22);i.fillStyle=e.frame,i.fillRect(s-6,d-6,r+12,a+12);let f=i.createLinearGradient(s,d,s+r*.6,d+a),p=l()*14;if(f.addColorStop(0,`rgb(${70+p},${82+p},${92+p})`),f.addColorStop(.5,`rgb(${30+p},${36+p},${44+p})`),f.addColorStop(1,`rgb(${15+p},${19+p},${24+p})`),i.fillStyle=f,i.fillRect(s,d,r,a),c.fillStyle=u?`#001a90`:`#002240`,c.fillRect(s,d,r,a),l()<(u?.32:.26)?(o.fillStyle=l()<.8?`hsl(${30+l()*14},85%,${40+l()*24}%)`:`hsl(200,45%,${45+l()*18}%)`,o.fillRect(s,d,r,a),o.fillStyle=`rgba(0,0,0,.5)`,l()<.6&&o.fillRect(s,d,r*(.2+l()*.3),a),o.fillRect(s,d+a*.72,r*l(),a*.28)):l()<.45&&(i.fillStyle=`rgba(196,184,160,.4)`,i.fillRect(s,d,r,a*(.2+l()*.6))),i.fillStyle=e.frame,i.fillRect(s+r/2-2,d,4,a),o.fillStyle=`#000`,o.fillRect(s+r/2-2,d,4,a),!u){if(i.fillRect(s,d+a*.42,r,3),e.kind===`plaster`&&l()<.8)for(let t of[s-28,s+r+4]){i.fillStyle=e.frame,i.fillRect(t,d-2,24,a+4),i.fillStyle=`rgba(0,0,0,.3)`;for(let e=0;e<a;e+=7)i.fillRect(t+3,d+e,18,3)}i.fillStyle=`rgba(225,216,200,.6)`,i.fillRect(s-10,d+a+6,r+20,6);let t=i.createLinearGradient(0,d+a+12,0,d+a+44);if(t.addColorStop(0,`rgba(0,0,0,.5)`),t.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=t,i.fillRect(s-8,d+a+12,r+16,30),l()<.5){let e=s+l()*r,t=30+l()*60,n=i.createLinearGradient(0,d+a+12,0,d+a+12+t);n.addColorStop(0,`rgba(40,24,12,.5)`),n.addColorStop(1,`rgba(40,24,12,0)`),i.fillStyle=n,i.fillRect(e,d+a+12,4+l()*8,t)}}}}return{map:_3(r),glow:_3(a),surf:_3(s,!1),normal:S3(r,u?.5:1.1)}})),r6=[[`BAR LEONESE`,`#ffb347`,`#23120a`],[`FARMACIA`,`#4dffa0`,`#07190f`],[`PANIFICIO`,`#ffd9a0`,`#2a1608`],[`HOTEL PORTO`,`#ff5a4d`,`#1d0808`],[`CINEMA AURORA`,`#ffe45e`,`#251a05`],[`OFFICINA LEO`,`#8fd0ff`,`#0a1420`],[`TABACCHI`,`#ffffff`,`#0c2748`],[`ALIMENTARI`,`#c6ff7a`,`#122008`],[`TRATTORIA`,`#ff9b6b`,`#240f07`],[`LAVANDERIA`,`#9cf1ff`,`#08202a`],[`LIBRERIA`,`#e7c9ff`,`#1a0c26`],[`PIZZERIA`,`#ff7a5a`,`#260b05`]],i6=()=>x3(`signs`,()=>{let[e,t]=g3(1024,128*r6.length);return r6.forEach(([e,n,r],i)=>{t.fillStyle=r,t.fillRect(0,i*128,1024,128),t.strokeStyle=n,t.lineWidth=5,t.strokeRect(12,i*128+12,1e3,104),t.font=`700 82px "Arial Narrow", Impact, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=n,t.fillText(e,512,i*128+68,940)}),_3(e,!0,!1)});function a6(e,t,n,r=1024,i=256){let[a,o]=g3(r,i);o.fillStyle=n,o.fillRect(0,0,r,i);let s=i/e.length*.66;return o.fillStyle=t,o.textAlign=`center`,o.textBaseline=`middle`,e.forEach((t,n)=>{o.font=`800 ${s}px "Arial Narrow", Impact, sans-serif`,o.fillText(t,r/2,(n+.54)*i/e.length,r*.92)}),_3(a,!0,!1)}function o6(e){let[t,n]=g3(512,64*e.length);return e.forEach((e,t)=>{n.fillStyle=`#e4e1d6`,n.fillRect(0,t*64,512,64),n.fillStyle=`#1f3f6b`,n.fillRect(5,t*64+5,502,54),n.fillStyle=`#f1efe6`,n.font=`700 36px "Arial Narrow", Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e.toUpperCase(),256,t*64+34,470)}),_3(t,!0,!1)}var s6=()=>x3(`disc`,()=>{let[e,t]=g3(128,128),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),_3(e,!0,!1)}),c6=[`LEONESE LIBERA`,`VIVA LEO`,`FERRO VATTENE`,`QUI COMANDA LEO`,`2027`],l6=()=>x3(`graffiti`,()=>{let[e,t]=g3(1024,256*c6.length),n=[`#d8412f`,`#e8b13a`,`#e6e2d6`,`#4fa3c7`,`#7fb556`];return c6.forEach((e,r)=>{t.save(),t.translate(512,r*256+132),t.rotate((r%2?1:-1)*.04),t.font=`italic 900 128px Impact, "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineWidth=16,t.lineJoin=`round`,t.strokeStyle=`rgba(12,12,14,.85)`,t.strokeText(e,0,0,940),t.fillStyle=n[r],t.fillText(e,0,0,940),t.restore()}),_3(e,!0,!1)}),u6=()=>x3(`pad`,()=>{let[e,t]=g3(512,512);return t.fillStyle=`#4a4c4e`,t.fillRect(0,0,512,512),y3(t,512,512,14,.2,w2(3)),t.strokeStyle=`#e8c545`,t.lineWidth=16,t.beginPath(),t.arc(256,256,205,0,7),t.stroke(),t.fillStyle=`#eee`,t.font=`800 300px Arial`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`H`,256,272),_3(e,!0,!1)}),d6=G(87,.35,-87),f6=G(-87,0,-87),p6=G(-29,0,-29),m6={officina:G(52.6,0,36),gara:G(5.6,0,84),furto:G(63.4,0,24),scorta:G(-52.6,0,-24),corriere:G(-32,0,63.4),bersaglio:G(32,0,-52.6),difesa:G(-63.4,0,32),consegne:G(-24,0,5.4),avamposto:G(5.4,0,-88),blindato:G(92,0,63.4),piazza:G(-26,0,-12.5)},h6=58,g6=22,_6=[-87,-29,29,87],v6=[`Lungomare Ovest`,`Via della Roccaforte`,`Corso Leonese`,`Via dei Mille`,`Lungomare Est`],y6=[`Viale del Faro`,`Via Bastione`,`Via Vecchia`,`Via del Mercato`,`Banchina del Porto`],b6={"0,0":`Roccaforte`,"3,0":`Eliporto`,"1,1":`Piazza Leonardo`,"3,2":`Parco delle Palme`,"2,3":`Scalo Merci`},x6=class{half;ms;g=new fi;col=new p4;s=new a4;lamps=[];walls;signs;plates={p:[],u:[]};tags={p:[],u:[]};parks=[];fine=X.d.quality!==`bassa`;pools=[];mini;mx;r;constructor(e,t,n=2){this.half=t,this.ms=n,this.r=w2(e),this.walls=n6().map(()=>({p:[],n:[],u:[]})),this.signs={p:[],u:[]},this.mini=document.createElement(`canvas`),this.mini.width=this.mini.height=t*2*n,this.mx=this.mini.getContext(`2d`)}mrect(e,t,n,r,i){this.mx.fillStyle=e,this.mx.fillRect((t-r/2+this.half)*this.ms,(n-i/2+this.half)*this.ms,r*this.ms,i*this.ms)}solid(e,t,n,r,i,a=0){return this.col.add(e,t,n,r,a,i)}wall(e,t,n,r,i,a,o,s){let c=this.walls[e];[[t-r/2,n+i/2,t+r/2,n+i/2,0,1,r],[t+r/2,n+i/2,t+r/2,n-i/2,1,0,i],[t+r/2,n-i/2,t-r/2,n-i/2,0,-1,r],[t-r/2,n-i/2,t-r/2,n+i/2,-1,0,i]].forEach(([e,t,n,r,i,l,u],d)=>{let f=(s+d*3)/8,p=f+Math.max(1,Math.round(u/3))/8,m=Math.max(1,Math.round((o-a)/3.2))/8;c.p.push(e,a,t,n,a,r,n,o,r,e,a,t,n,o,r,e,o,t);for(let e=0;e<6;e++)c.n.push(i,0,l);c.u.push(f,0,p,0,p,m,f,0,p,m,f,m)})}sign(e,t,n,r,i,a,o,s=this.signs,c=r6.length){let l=Math.cos(o*Math.PI/2),u=-Math.sin(o*Math.PI/2),d=1-e/c,f=1-(e+1)/c,p=[t-l*i/2,r-u*i/2],m=[t+l*i/2,r+u*i/2];s.p.push(p[0],n,p[1],m[0],n,m[1],m[0],n+a,m[1],p[0],n,p[1],m[0],n+a,m[1],p[0],n+a,p[1]),s.u.push(0,f,1,f,1,d,0,f,1,d,0,d)}building(e,t,n,r,i,a,o=!0){let{s,r:c}=this,l=4.2,u=l+i*3.2;this.solid(e,t,n+.3,r+.3,u),this.mrect(`#23262b`,e,t,n,r),this.wall(a,e,t,n,r,l,u,Math.floor(c()*8));let d=[7168602,9073752,6710367,8743258,2369580,8419690][a];s.box(`matte`,d,n+.3,l,r+.3,e,l/2,t),s.box(`matte`,5722957,n+.8,.35,r+.8,e,l,t),s.box(`matte`,5854542,n+.7,.45,r+.7,e,u,t),s.box(`matte`,3420975,n-.4,.3,r-.4,e,u+.1,t);for(let[i,a,o,c]of[[e,t-r/2,n+.4,.3],[e,t+r/2,n+.4,.3],[e-n/2,t,.3,r],[e+n/2,t,.3,r]])s.box(`matte`,6775386,o,.9,c,i,u+.6,a);for(let d=0;d<4;d++){let f=[0,1,0,-1][d],p=[1,0,-1,0][d],m=d%2?r:n,h=(d%2?n:r)/2+.16,g=(n,r)=>[e+f*(h+r)+p*n,t+p*(h+r)-f*n],_=[0,d*Math.PI/2,0],v=Math.max(1,Math.floor(m/4.6));for(let e=0;e<v;e++){let t=(e+.5-v/2)*(m/v),[n,r]=g(t,0),i=c(),a=m/v-1.1;if(i<.42)s.box(`glass`,1712680,a,2.5,.1,n,1.75,r,_),c()<.55&&s.box(`glow`,[0xffc98a,0xffe2b8,0xa8d8ff][Math.floor(c()*3)],a-.5,.35,.06,...(e=>[e[0],2.72,e[1]])(g(t,.04)),_,.55),s.box(`matte`,2959911,a+.2,.5,.2,n,.4,r,_),s.box(`matte`,2959911,.1,2.5,.2,n,1.75,r,_);else if(i<.75){s.box(`metal`,[5659486,6179386,4149576][Math.floor(c()*3)],a,2.9,.12,n,1.6,r,_);for(let e=0;e<6;e++)s.box(`matte`,2829614,a,.05,.16,n,.6+e*.45,r,_)}else s.box(`matte`,3811870,1.3,2.5,.16,n,1.4,r,_),s.box(`matte`,9208952,1.7,.2,.3,n,2.75,r,_);if(o&&i<.42){let[e,n]=g(t,.6),r=[8137506,2838849,9075285,3425884][Math.floor(c()*4)];s.box(`cloth`,r,a+.4,.07,1.4,e,3.05,n,[.32,_[1],0])}}if(c()<.2){let[e,t]=g((c()-.5)*m*.5,.1);this.sign(Math.floor(c()*c6.length),e,.7,t,5,1.25,d,this.tags,c6.length)}{let[e,t]=g(m/2-.5,0);s.cyl(`metal`,4998720,.07,.07,u-.4,e,u/2,t,void 0,6)}if(o&&c()<.62){let[e,t]=g((c()-.5)*m*.3,.12),n=Math.min(7,m*.55);this.sign(Math.floor(c()*r6.length),e,3.28,t,n,.85,d)}if(a!==4)for(let e=0;e<i;e++)for(let t=0;t<Math.round(m/3);t++){let n=c(),r=(t+.5-Math.round(m/3)/2)*(m/Math.round(m/3)),i=l+e*3.2;if(n<.07){let[e,t]=g(r,.35);s.box(`matte`,7104092,2.4,.14,1,e,i+.25,t,_);let[n,a]=g(r,.8);s.box(`metal`,1908512,2.4,.05,.05,n,i+1.2,a,_);for(let e=-5;e<=5;e++){let[t,n]=g(r+e*.23,.8);s.box(`metal`,1908512,.03,.95,.03,t,i+.75,n,_)}}else if(n<.12){let[e,t]=g(r+1.1,.05);s.box(`matte`,0xa5a49d,.8,.55,.45,e,i+.5,t,_)}}}let f=u+.25,p=2+Math.floor(c()*3);for(let i=0;i<p;i++){let i=e+(c()-.5)*(n-5),a=t+(c()-.5)*(r-5),o=c();if(o<.4)s.box(`metal`,7829882,2.2,1.2,1.6,i,f+.6,a),s.cyl(`matte`,2763306,.5,.5,.1,i,f+1.24,a);else if(o<.62){for(let[e,t]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])s.box(`matte`,3813417,.16,2.2,.16,i+e,f+1.1,a+t);s.cyl(`matte`,5981235,1.35,1.35,2.3,i,f+3.2,a),s.cyl(`matte`,4075559,.1,1.5,.8,i,f+4.75,a)}else if(o<.82)s.box(`matte`,7301729,3,2.6,3.4,i,f+1.3,a),s.box(`matte`,2893603,.1,2,1,i+1.52,f+1,a);else{s.cyl(`metal`,4474954,.05,.08,6,i,f+3,a,void 0,6);for(let e=0;e<4;e++)s.box(`metal`,4474954,1.8-e*.35,.04,.04,i,f+3.6+e*.6,a)}}return u}lamp(e,t,n,r){let i=this.s;i.cyl(`metal`,2304042,.07,.12,6.4,e,3.3,t,void 0,8),i.cyl(`metal`,2304042,.2,.24,.7,e,.4,t,void 0,8);let a=1.7,o=Math.atan2(n,r);i.box(`metal`,2304042,.09,.09,a,e+n*a/2,6.45,t+r*a/2,[0,o,0]),i.box(`metal`,2896179,.36,.14,.8,e+n*a,6.42,t+r*a,[0,o,0]),i.box(`lamp`,0xffb765,.28,.05,.66,e+n*a,6.33,t+r*a,[0,o,0]),this.col.add(e,t,.3,.3,0,6.4),this.lamps.push(G(e+n*a,6.1,t+r*a))}palm(e,t,n){let{s:r,r:i}=this,a=(i()-.5)*.14;r.cyl(`matte`,6179380,.15,.26,n,e+a*n/2,n/2,t,[0,0,-a],8);let o=e+a*n;for(let e=0;e<11;e++){let a=e/11*6.283+i()*.3,s=new xf(.7,3.2,2,6),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=(c.getY(e)+1.6)/3.2,n=c.getX(e)*(1-t*.85)*(t<.1?.5:1);c.setXYZ(e,n,Math.sin(t*2.3)*.75-t*t*1.1-Math.abs(n)*.5,t*2.9)}s.computeVertexNormals();let l=s.clone();l.index.array.reverse(),l.computeVertexNormals(),r.add(`matte`,s,4020780,{p:[o,n,t],r:[0,a,0]}),r.add(`matte`,l,2901026,{p:[o,n,t],r:[0,a,0]})}this.col.add(e,t,.5,.5,0,n)}jersey(e,t,n,r=3){let i=[0,n?Math.PI/2:0,0];this.s.box(`matte`,9144964,r,.35,.65,e,.18,t,i),this.s.box(`matte`,9934222,r,.8,.32,e,.72,t,i),this.s.box(`matte`,0xa0432d,r*.96,.16,.34,e,.9,t,i),this.solid(e,t,n?.65:r,n?r:.65,1.1)}sandbags(e,t,n,r=4){let{s:i,r:a}=this;for(let o=0;o<4;o++)for(let s=0;s<r/.62;s++){let c=(s+o%2*.5)*.62-r/2+.2;i.sph(`matte`,a()>.5?8220753:7037255,.34,e+(n?0:c),.16+o*.27,t+(n?c:0),n?[.85,.5,1.05]:[1.05,.5,.85],8)}this.solid(e,t,n?.65:r,n?r:.65,1.15)}crate(e,t,n=1.3,r=0){let i=this.s;i.box(`matte`,6968888,n,n,n,e,r+n/2,t);for(let a of[-1,1])for(let o of[-1,1])i.box(`matte`,4865063,n+.06,.13,.13,e,r+n/2+a*n/2.1,t+o*n/2),i.box(`matte`,4865063,.13,.13,n+.06,e+o*n/2,r+n/2+a*n/2.1,t),i.box(`matte`,4865063,.13,n,.13,e+a*n/2,r+n/2,t+o*n/2);this.solid(e,t,n,n,r+n,r)}container(e,t,n,r,i=0){let a=this.s,o=6.2,s=2.5,c=2.6;a.box(`matte`,r,n?s:o,c,n?o:s,e,i+c/2,t);for(let o=0;o<16;o++){let s=(o/15-.5)*5.9;a.box(`matte`,r,n?2.62:.18,2.3000000000000003,n?.18:2.62,e+(n?0:s),i+c/2,t+(n?s:0))}this.solid(e,t,n?s:o,n?o:s,i+c,i)}car(e,t,n){let{r}=this,i=r(),a=i<.4?`berlina`:i<.56?`suv`:i<.72?`furgone`:i<.84?`taxi`:i<.95?`sportiva`:`blindata`,o={kind:a,color:t3(a,r()),x:e,z:t,yaw:n};if(Object.values(m6).some(n=>Math.hypot(n.x-e,n.z-t)<8))return;let s=Math.abs(Math.sin(n))>.7,c=E4[a].L/2+.3;this.col.boxes.some(n=>n.x0<e+(s?c:1)&&n.x1>e-(s?c:1)&&n.z0<t+(s?1:c)&&n.z1>t-(s?1:c))||this.parks.push(o)}board(e,t,n,r,i,a,o,s,c,l=.8){let u=new hc(new xf(o,s),new ws({map:a6(e,t,n,1024,Math.round(1024*s/o)),color:new U().setScalar(l)}));u.position.set(r,i,a),u.rotation.y=c,this.g.add(u),this.s.box(`metal`,2764080,o+.3,s+.3,.2,r-Math.sin(c)*.13,i,a-Math.cos(c)*.13,[0,c,0])}cable(e,t,n){let r=r=>e.clone().lerp(t,r).setY(e.y+(t.y-e.y)*r-Math.sin(r*Math.PI)*n);for(let e=0;e<7;e++){let t=r(e/7),n=r((e+1)/7),i=t.distanceTo(n),a=t.clone().lerp(n,.5),o=n.clone().sub(t);this.s.box(`matte`,789774,.035,.035,i,a.x,a.y,a.z,[-Math.asin(o.y/i),Math.atan2(o.x,o.z),0])}}plane(e,t,n,r,i,a,o){let s=new xf(t,n);s.rotateX(-Math.PI/2);let c=s.attributes.uv,l=s.attributes.position;for(let e=0;e<c.count;e++)c.setXY(e,(l.getX(e)+r)/o,(l.getZ(e)+a)/o);let u=new hc(s,e);return u.position.set(r,i,a),u.receiveShadow=!0,this.g.add(u),u}finish(e,t,n,r,i){let a=n6().map((e,t)=>{let n=new sp({map:e.map,emissiveMap:e.glow,emissive:0xffffff,emissiveIntensity:.5,roughnessMap:e.surf,metalnessMap:e.surf,roughness:1,metalness:1,normalMap:this.fine?e.normal:null}),r=this.walls[t];if(r.p.length){let e=new yo;e.setAttribute(`position`,new io(r.p,3)),e.setAttribute(`normal`,new io(r.n,3)),e.setAttribute(`uv`,new io(r.u,2));let t=new hc(e,n);t.castShadow=t.receiveShadow=!0,this.g.add(t)}return n}),o=new ws({map:i6()});if(this.signs.p.length){let e=new yo;e.setAttribute(`position`,new io(this.signs.p,3)),e.setAttribute(`uv`,new io(this.signs.u,2)),this.g.add(new hc(e,o))}let s=(e,t,n)=>{if(!e.p.length)return;let r=new yo;r.setAttribute(`position`,new io(e.p,3)),r.setAttribute(`uv`,new io(e.u,2)),r.computeVertexNormals();let i=new hc(r,new sp({map:t,roughness:.8,transparent:!n,depthWrite:n,polygonOffset:!0,polygonOffsetFactor:-2}));i.receiveShadow=!0,this.g.add(i)};s(this.plates,o6([...v6,...y6]),!0),s(this.tags,l6(),!1);let c=new ws({map:s6(),color:0xff9a45,transparent:!0,opacity:.3,blending:2,depthWrite:!1}),l=new el(new xf(13,13).rotateX(-Math.PI/2),c,Math.max(1,this.lamps.length));this.lamps.forEach((e,t)=>l.setMatrixAt(t,new lr().makeTranslation(e.x,.19,e.z))),l.count=this.lamps.length,l.frustumCulled=!1,this.g.add(l),this.g.add(o4(f4(this.s.bake(),58)));let u=new m4(this.half),d=()=>u.bake(this.col,i,t,n);return d(),{kind:e,group:this.g,col:this.col,nav:u,bx:t,bz:n,lamps:this.lamps,facadeMats:a,signMat:o,poolMat:c,parks:this.parks,mini:this.mini,miniScale:this.ms,rebake:d,...r}}};function S6(e,t,n=1){let r=t6().clone();return r.repeat.set(t,t),new sp({color:e,roughness:.12,metalness:.25,normalMap:r,normalScale:new B(t>20?.22:.5,t>20?.22:.5),transparent:n<1,opacity:n})}function C6(){let e=new x6(2027,130),{s:t,r:n}=e;e.mx.fillStyle=`#4c5158`,e.mx.fillRect(0,0,9999,9999);let r=C3(),i=T3(),a=e.fine,o=new sp({map:r.map,roughnessMap:w3(),roughness:.92,metalness:.03,normalMap:a?r.normal:null,normalScale:new B(.8,.8)}),s=new sp({map:i.map,roughness:.88,normalMap:a?i.normal:null}),c=new sp({map:E3(),roughness:.92});e.plane(o,260,260,0,0,0,16),t.box(`matte`,5986385,262,6,262,0,-3.06,0);for(let e of[-129.5,129.5])t.box(`matte`,8091501,260,1,.6,0,.5,e),t.box(`matte`,8091501,.6,1,260,e,.5,0);for(let n of _6)for(let r of _6){e.plane(s,44,44,n,.15,r,5);for(let e of[-22,22])t.box(`matte`,9276034,44.3,.16,.3,n,.075,r+e),t.box(`matte`,9276034,.3,.16,44.3,n+e,.075,r);e.mrect(`#363a40`,n,r,44,44)}let l=0xaaa89c;for(let e of h4){for(let n=-124;n<124;n+=6)h4.some(e=>Math.abs(e-n-1.5)<11)||(t.box(`matte`,0xb5953a,.16,.012,3,e,.012,n+1.5),t.box(`matte`,0xb5953a,3,.012,.16,n+1.5,.012,e));for(let n of h4)for(let r of[-1,1])for(let i=-5;i<=5;i++)Math.abs(n+r*9)>126||(t.box(`matte`,l,.55,.012,2.6,e+i*1.15,.012,n+r*9),t.box(`matte`,l,2.6,.012,.55,n+r*9,.012,e+i*1.15));for(let r of _6){for(let n of[-4.35,4.35])t.box(`matte`,9407876,.12,.012,34,e+n,.012,r),t.box(`matte`,9407876,34,.012,.12,r,.012,e+n);for(let i of[-1,1])t.box(`matte`,l,3.6,.012,.4,e-i*2.5,.012,r+i*17.6),t.box(`matte`,l,.4,.012,3.6,r+i*17.6,.012,e+i*2.5),t.cyl(`metal`,2763564,.42,.42,.02,e+i*1.4,.008,r+n()*24-12,void 0,14),t.box(`metal`,1908255,.4,.02,.9,e+i*6.7,.01,r+n()*24-12)}}let u=[[],[]];h4.forEach((n,r)=>h4.forEach((i,a)=>{for(let[o,s,c,l]of[[-1,-1,1,2],[1,1,1,0],[1,-1,0,1],[-1,1,0,3]]){let d=n+o*7.8,f=i+s*7.8;if(Math.abs(d)>123||Math.abs(f)>123)continue;let p=[0,1,0,-1][l],m=[1,0,-1,0][l];t.cyl(`metal`,2369835,.06,.08,3.9,d,2,f,void 0,7),t.rbox(`matte`,1119254,.34,1,.3,d+p*.12,3.5,f+m*.12,.06,[0,l*Math.PI/2,0]);for(let e=0;e<3;e++)t.box(`matte`,1119254,.26,.03,.16,d+p*.34,3.95-e*.3,f+m*.34,[0,l*Math.PI/2,0]),u[+!c].push([d+p*.28,3.8-e*.3,f+m*.28,l]);if(e.col.add(d,f,.22,.22,0,4),l===0){t.box(`metal`,9145742,.03,.36,1.7,d,2.85,f+.9),t.box(`metal`,9145742,1.7,.36,.03,d+.9,2.45,f);for(let t of[1,3])e.sign(r,d+(t===1?.03:-.03),2.68,f+.9,1.66,.34,t,e.plates,10);for(let t of[0,2])e.sign(5+a,d+.9,2.28,f+(t?-.03:.03),1.66,.34,t,e.plates,10)}}}));let d=u.map(t=>[0,1,2].map(n=>{let r=new ws({color:1118481}),i=t.filter((e,t)=>t%3===n),a=new el(new su(.1,12),r,i.length);return i.forEach(([e,t,n,r],i)=>a.setMatrixAt(i,new lr().makeRotationY(r*Math.PI/2).setPosition(e,t,n))),a.frustumCulled=!1,e.g.add(a),r})),f;_6.forEach((t,r)=>_6.forEach((i,a)=>{if(b6[`${r},${a}`])return;let o=n();if(o<.2)e.building(t,i,33,33,7+Math.floor(n()*3),4);else if(o<.45)e.building(t-10.5,i,15,36,3+Math.floor(n()*5),Math.floor(n()*4)),e.building(t+9.5,i-10,17,16,3+Math.floor(n()*5),Math.floor(n()*6)),e.building(t+9.5,i+10,17,16,2+Math.floor(n()*4),Math.floor(n()*4));else for(let r of[-10,10])for(let a of[-10,10])e.building(t+r,i+a,15+n()*1.6,15+n()*1.6,2+Math.floor(n()*7),Math.floor(n()*6))}));for(let t of h4)for(let n of _6)for(let r of[-14.5,14.5]){let i=r>0?1:-1;Math.abs(t+i*7.7)<123&&e.lamp(t+i*7.7,n+r,-i,0),Math.abs(t-i*7.7)<123&&Math.abs(r)>0&&e.lamp(n+r*.35,t-i*7.7,0,i)}for(let[t,n]of[[0,58],[58,0],[58,-58],[-58,0],[0,0],[-58,58]])e.sandbags(t-5.7,n+13,!1,2.4),e.jersey(t+5.7,n+14,!1,2.5),e.sandbags(t+13,n+5.7,!0,2.4),e.jersey(t-14,n-5.7,!0,2.5),e.crate(t+5.8,n-13,1.25),e.crate(t-13,n+5.9,1.2);{let{x:n,z:r}=m6.officina,i=n-4;t.box(`metal`,5726314,4.4,.18,10,i,3.6,r,[0,0,-.06]);for(let n of[-4.6,4.6])t.cyl(`metal`,9058850,.1,.1,3.5,i+1.9,1.75,r+n),e.solid(i+1.9,r+n,.25,.25,3.6);e.board([`OFFICINA MARA`],`#ffd27a`,`#1a2733`,i+2.35,4.2,r,7.5,1.1,Math.PI/2,1.25);for(let e=0;e<4;e++)t.add(`matte`,new Cf(.27,.11,8,16),1184275,{p:[i-1.2,.28+e*.21,r-3.6],r:[Math.PI/2,0,0]});e.solid(i-1.2,r-3.6,.7,.7,1.1);for(let e of[2.6,3.4])t.cyl(`metal`,e>3?9187106:2905200,.29,.29,.88,i-1.2,.6,r+e);e.solid(i-1.2,r+3,.6,1.5,1.05),t.box(`metal`,8199960,.6,1,1.4,i-1.3,.66,r);for(let e of[-2.5,2.5])t.box(`glow`,0xfff0cc,.12,.05,1.2,i,3.46,r+e,void 0,1.6)}for(let[n,r,i,a]of[[0,29,0,[`↑ PIAZZA LEONARDO`,`← ROCCAFORTE`]],[-29,58,Math.PI/2,[`↑ PORTO`,`← OFFICINA MARA`]],[58,-29,Math.PI,[`↑ OFFICINA MARA`,`→ PIAZZA`]],[29,-58,-Math.PI/2,[`↑ ELIPORTO`,`← FARO`]]]){e.board(a,`#f3f1e6`,`#1d5a3c`,n,6.4,r,7,1.9,i);for(let a of[-7.4,7.4]){let o=n+Math.cos(i)*a,s=r-Math.sin(i)*a;t.cyl(`metal`,5988451,.13,.16,7,o,3.5,s),e.solid(o,s,.35,.35,7)}t.box(`metal`,5988451,15,.22,.22,n-Math.sin(i)*.35,7,r-Math.cos(i)*.35,[0,i,0])}for(let t=0;t<14;t++){let r=h4[1+t%3],i=_6[Math.floor(t/4)]+(n()-.5)*22,a=8+n()*3;e.cable(G(r-11.5,a,i),G(r+11.5,a+n()*2-1,i+(n()-.5)*8),.7+n()*.6)}for(let t of h4)for(let r of _6)for(let i of[-1,1])n()<.5&&e.car(t+i*5.75,r+(n()-.5)*24,i>0?Math.PI:0),n()<.42&&e.car(r+(n()-.5)*24,t+i*5.75,i*Math.PI/2);for(let r of _6)for(let i of _6)for(let a=0;a<4;a++){let o=r+(a%2?1:-1)*20.6,s=i+(n()-.5)*30,c=n();if(c<.35){t.cyl(`metal`,3099195,.32,.28,.95,o,.62,s),t.cyl(`metal`,1845794,.34,.34,.08,o,1.12,s),e.solid(o,s,.6,.6,1.1);for(let e=0;e<3;e++)t.sph(`gloss`,1316119,.26,o+(n()-.5)*.9,.36,s+.7+n()*.5,[1,.85,1],8)}else if(c<.55)t.cyl(`gloss`,0x9c2a1f,.15,.18,.7,o,.5,s),t.sph(`gloss`,0x9c2a1f,.17,o,.88,s),e.solid(o,s,.4,.4,.95);else if(c<.75){t.box(`matte`,5980198,.5,.08,1.8,o,.62,s),t.box(`matte`,5980198,.07,.5,1.8,o+(a%2?-.24:.24),.95,s);for(let e of[-.7,.7])t.box(`metal`,2236962,.45,.5,.07,o,.38,s+e);e.solid(o,s,.55,1.8,.9)}}{let{x:n,z:r}=p6;e.mrect(`#50535a`,n,r,40,40),t.cyl(`matte`,9406843,6,6.3,.75,n,.5,r,void 0,32),t.cyl(`gloss`,2376013,5.5,5.5,.06,n,.88,r,void 0,32),t.box(`matte`,0x9a9484,2.4,3.4,2.4,n,1.85,r),t.box(`matte`,8683631,2.9,.35,2.9,n,3.6,r),t.cap(`metal`,7033383,.55,1.5,n,5.05,r,[Math.PI/2,0,0]),t.sph(`metal`,6047008,.78,n,5.75,r+1.05,[1,1,.7]),t.sph(`metal`,8019760,.45,n,5.8,r+1.5),t.box(`metal`,8019760,.34,.26,.4,n,5.65,r+1.9);for(let e of[-.35,.35])t.cyl(`metal`,7033383,.16,.2,1.3,n+e,4.35,r+.8),t.cyl(`metal`,7033383,.2,.2,1.3,n+e,4.35,r-.8);t.cyl(`metal`,7033383,.05,.07,1.6,n,5.6,r-1.7,[-.7,0,0]),e.solid(n,r,11.6,11.6,.9),e.solid(n,r,2.6,2.6,6.4);for(let[i,a]of[[-14,-14],[14,-14],[-14,14],[14,14]])t.box(`matte`,8748914,4,.8,4,n+i,.55,r+a),t.box(`matte`,3359519,3.6,.1,3.6,n+i,.96,r+a),e.solid(n+i,r+a,4,4,.95),e.palm(n+i,r+a,7.5);e.sandbags(n-12,r+4,!0),e.sandbags(n+12,r-4,!0),e.jersey(n-4,r+13,!1),e.jersey(n+5,r-13,!1);for(let t of[-20,20])e.lamp(n+t*.5,r-9,0,1),e.lamp(n+t*.5,r+9,0,-1)}t.box(`matte`,3556138,38,.08,38,87,.19,29),t.box(`matte`,8221794,3.5,.1,42,87,.21,29),t.box(`matte`,8221794,42,.1,3.5,87,.21,29),e.mrect(`#2f4430`,87,29,38,38);for(let t=0;t<16;t++)e.palm(87+(t%4-1.5)*9.4+(n()-.5)*3,29+(Math.floor(t/4)-1.5)*9.4+(n()-.5)*3,5.5+n()*4);{e.mrect(`#454037`,29,87,40,40);let r=[8008482,2902620,7039541,4872762,9065762];for(let[t,i,a,o]of[[-14,-12,0,2],[-14,-8,0,1],[-3,-13,1,2],[6,-12,1,1],[14,-8,1,2],[-13,4,1,1],[-4,6,0,2],[6,5,0,1],[14,8,1,2],[-12,14,0,2],[2,15,0,1]])for(let s=0;s<o;s++)e.container(29+t,87+i,!!a,r[Math.floor(n()*5)],s*2.62+.15);for(let e of[-60,10,80]){t.box(`matte`,6907228,50,4,28,e,-2,143);for(let[n,r]of[[-7,-6],[7,-6],[-7,6],[7,6]])t.box(`metal`,0xa34a22,1.1,26,1.1,e+n,13,146+r);t.box(`metal`,0xa34a22,16,1.4,14,e,26,146),t.box(`metal`,0xa34a22,2.4,2,58,e,29,154),t.box(`metal`,9387805,1,14,1,e,36,142),t.box(`metal`,9387805,.25,.25,34,e,36.5,159,[.42,0,0]),t.box(`glow`,0xff3322,.5,.5,.5,e,43.4,142,void 0,3)}t.box(`matte`,5908e3,90,9,16,-20,1.5,185),t.box(`matte`,2303530,91,3,16.6,-20,6,185),t.box(`matte`,0xa9a79c,12,18,13,-56,15,185);for(let e=0;e<10;e++)for(let n=0;n<2+e%3;n++)t.box(`matte`,r[(e+n)%5],6.2,2.6,13,-40+e*6.6,8.8+n*2.7,185)}{let{x:n,z:r}=d6;e.mrect(`#5a5d60`,n,r,24,24),e.plane(c,40,40,n,.18,r,8),t.box(`matte`,5592922,20,.2,20,n,.24,r);let i=new hc(new xf(19,19).rotateX(-Math.PI/2),new sp({map:u6(),roughness:.9}));i.position.set(n,.36,r),i.receiveShadow=!0,e.g.add(i);for(let e=0;e<12;e++){let i=e/12*6.283;t.sph(`glow`,6750105,.12,n+Math.cos(i)*9.6,.42,r+Math.sin(i)*9.6,void 0,8,2.5)}e.building(n+14,r-14,11,11,1,2,!1),e.crate(n-15,r-14,1.5),e.crate(n-13,r-15,1.1),e.sandbags(n-14,r+13,!1),e.sandbags(n+14,r+13,!1)}{let{x:n,z:r}=f6,i=6.5,a=6709850;e.plane(c,42,42,n,.17,r,8),e.mrect(`#57504a`,n,r,42,42);let o=(n,r,o,s)=>{t.box(`matte`,a,o,i,s,n,i/2,r),t.box(`matte`,5262406,o+.3,.6,s+.3,n,.3,r);let c=Math.floor(Math.max(o,s)/1.8);for(let e=0;e<c;e++){let i=(e+.5-c/2)*1.8;t.box(`matte`,a,o>s||s===o?.9:1.3,.9,o>s?1.3:.9,n+(o>s?i:0),6.95,r+(o>s?0:i))}e.solid(n,r,o,s,i),e.mrect(`#1c1e22`,n,r,o,s)};o(n,r-20,40,1.3),o(n,r+20,40,1.3),o(n-20,r,1.3,40),o(n+20,r-12,1.3,16),o(n+20,r+12,1.3,16);for(let[i,a]of[[-20,-20],[20,-20],[-20,20],[20,20]]){t.box(`matte`,6117714,4.6,11,4.6,n+i,5.5,r+a),t.box(`matte`,4933698,5.4,.7,5.4,n+i,11,r+a);for(let[e,o]of[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]])t.box(`matte`,4933698,.4,2.6,.4,n+i+e,12.6,r+a+o);t.cyl(`matte`,3811878,.3,4.2,2,n+i,14.8,r+a,[0,Math.PI/4,0],4),t.box(`glow`,0xffa64d,.3,.9,4.7,n+i,8,r+a,void 0,.9),t.box(`glow`,0xffa64d,4.7,.9,.3,n+i,8,r+a,void 0,.9),e.solid(n+i,r+a,4.6,4.6,14),e.mrect(`#1c1e22`,n+i,r+a,5,5)}let s=e.building(n-11,r,14,20,3,2,!1);t.box(`matte`,4933698,7,5,7,n-11,s+2.5,r),t.cyl(`metal`,2763822,.1,.14,9,n-11,s+9,r);for(let e of[-6,6])t.box(`matte`,8133655,.12,6.5,2.2,n-3.7,7.5,r+e),t.sph(`matte`,0xd8a93c,.6,n-3.62,8.6,r+e,[.15,1,1]);t.box(`matte`,8025709,2.6,.5,6,n-2.6,.3,r),e.crate(n+5,r-9,1.6),e.crate(n+6.8,r-9.4,1.1),e.crate(n+6,r+10,1.6),e.sandbags(n+8,r-3.8,!0,3),e.sandbags(n+8,r+4.2,!0,3),e.sandbags(n+1,r+9,!1),e.jersey(n+1.5,r-10,!1);let l=new a4;for(let e of[-1,1]){l.box(`metal`,3879724,.35,5.4,3.9,0,2.7,e*1.98);for(let t=0;t<4;t++)l.box(`metal`,5983292,.5,.25,3.9,0,.7+t*1.35,e*1.98);l.box(`matte`,8133655,.42,1.4,1.4,0,3.4,e*1.98,[Math.PI/4,0,0])}let u=l.build();u.position.set(n+20,0,r),e.g.add(u),f={mesh:u,box:e.solid(n+20,r,.8,8,5.4)}}for(let e=0;e<26;e++){let r=e/26*6.283;if(Math.sin(r)>.55)continue;let i=430+n()*130,a=50+n()*100,o=new lu(95+n()*75,a,22,7,!0),s=o.attributes.position,c=n()*9,l=n()*9;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=.5-n/a,o=Math.atan2(t,r),u=1+.2*Math.sin(o*3+c)+.13*Math.sin(o*7+l+i*3);s.setXYZ(e,t*u+Math.sin(c)*14*(1-i),n-a*.16*Math.sin(i*Math.PI)-(i<.05?a*.05:0),r*u+Math.cos(l)*14*(1-i))}o.computeVertexNormals(),t.add(`matte`,o,3882812,{p:[Math.cos(r)*i,a/2-8,Math.sin(r)*i]})}let p=S6(1716024,34),m=new hc(new xf(1600,1600).rotateX(-Math.PI/2),p);m.position.y=-1.7,e.g.add(m);let h=(e,t)=>_6.some(t=>Math.abs(e-t)<g6)&&_6.some(e=>Math.abs(t-e)<g6),g=e.finish(`citta`,124,124,{waters:[p],road:o,signals:d,inWater:()=>!1,ground:(e,t)=>Math.abs(e-d6.x)<10&&Math.abs(t-d6.z)<10?.35:h(e,t)?.16:0,place(e,t){let n=_6.findIndex(t=>Math.abs(e-t)<g6),r=_6.findIndex(e=>Math.abs(t-e)<g6);return n>=0&&r>=0?b6[`${n},${r}`]??[`Quartiere Bastione`,`Città Vecchia`,`Quartiere Mercato`,`Borgo Marinaro`][r]:n<0?v6[Math.max(0,Math.min(4,Math.round(e/h6)+2))]:y6[Math.max(0,Math.min(4,Math.round(t/h6)+2))]}});return g.gate=f,g}var Z={x:21,z:11};function w6(){let e=new x6(77,60,4),{s:t,r:n}=e;e.mx.fillStyle=`#23262b`,e.mx.fillRect(0,0,9999,9999),e.mrect(`#5d5850`,0,0,82,66),e.mrect(`#1f7486`,0,0,Z.x*2,Z.z*2);let r=new sp({map:T3().map,color:0xe9d9bd,roughness:.7}),i=new sp({map:e6(),roughness:.3,emissive:880512,emissiveIntensity:.35}),a=60-Z.z,o=60-Z.x;e.plane(r,120,a,0,0,Z.z+a/2,6),e.plane(r,120,a,0,0,-Z.z-a/2,6),e.plane(r,o,Z.z*2,Z.x+o/2,0,0,6),e.plane(r,o,Z.z*2,-Z.x-o/2,0,0,6),e.plane(i,Z.x*2,Z.z*2,0,-3.4,0,4);for(let[t,n,r,a]of[[Z.x*2,0,-Z.z,0],[Z.x*2,0,Z.z,Math.PI],[Z.z*2,-Z.x,0,Math.PI/2],[Z.z*2,Z.x,0,-Math.PI/2]]){let o=new xf(t,3.4),s=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,s.getX(e)*t/4,s.getY(e)*3.4/4);let c=new hc(o,i);c.position.set(n,-1.7,r),c.rotation.y=a,e.g.add(c)}for(let e of[-1,1]){t.rbox(`matte`,0xcfc6b2,Z.x*2+1.6,.22,.8,0,.05,e*(Z.z+.4),.08),t.rbox(`matte`,0xcfc6b2,.8,.22,Z.z*2,e*(Z.x+.4),.05,0,.08);for(let n=-3;n<=3;n++)t.box(`glow`,8385791,1,.35,.08,n*6,-1.1,e*(Z.z-.05),void 0,1.6)}let s=S6(2790309,5,.72),c=new hc(new xf(Z.x*2,Z.z*2).rotateX(-Math.PI/2),s);c.position.y=-.28,e.g.add(c);let l=0x9b8765;for(let n of[-1,1]){t.box(`matte`,l,86,6,1.4,0,3,n*34.2),t.box(`matte`,l,1.4,6,70,n*42.2,3,0),t.box(`matte`,6180152,87,.5,2,0,6.1,n*34.2),t.box(`matte`,6180152,2,.5,71,n*42.2,6.1,0),e.solid(0,n*34.2,86,1.4,7),e.solid(n*42.2,0,1.4,70,7);for(let e=-4;e<=4;e++)t.box(`matte`,0xb49d76,1,6,.5,e*9,3,n*33.4),t.box(`glow`,0xffb060,.3,.7,.2,e*9,3.8,n*33.1,void 0,2)}for(let n of[-30,-15,15,30])for(let r of[-20,20])t.box(`matte`,0xc4b79c,1.8,.5,1.8,n,.25,r),t.cyl(`matte`,0xd3c7ac,.58,.7,5,n,3,r,void 0,16),t.box(`matte`,0xc4b79c,1.7,.5,1.7,n,5.7,r),t.sph(`metal`,0xb58a35,.55,n,6.4,r),e.solid(n,r,1.6,1.6,6);for(let[r,i,a,o]of[[-22,17,5,1.6],[0,19,6,1.6],[22,17,5,1.6],[-27,0,1.6,6],[27,0,1.6,6],[-22,-17,5,1.6],[22,-17,5,1.6]]){t.box(`matte`,8745812,a,1.05,o,r,.52,i);for(let e=0;e<7;e++)t.sph(`matte`,3955242,.55,r+(n()-.5)*(a-.8),1.15,i+(n()-.5)*(o-.8),[1,.6,1],8);e.solid(r,i,a,o,1.25)}for(let t of[-36,36])for(let r of[-27,-9,9,27])e.palm(t,r,7+n()*2);for(let e of[-9,-5,5,9])t.box(`matte`,0xe8e2d2,.9,.14,2.1,e,.42,25),t.box(`matte`,0xe8e2d2,.9,.14,.9,e,.72,26.2,[-.7,0,0]),t.cyl(`matte`,0xa83226,.05,1.7,.6,e+1.6,2.7,26,void 0,10),t.cyl(`metal`,0x999999,.04,.04,2.6,e+1.6,1.3,26);t.box(`matte`,7165240,16,1,7,0,.5,-28.5),t.box(`matte`,9051930,5,.08,7.1,0,1.02,-28.5),t.box(`metal`,0xb58a35,2.2,.6,1.8,0,1.4,-30),t.box(`metal`,0xb58a35,2.2,3.2,.4,0,2.8,-31),t.box(`matte`,9051930,1.6,2.4,.2,0,2.8,-30.75),e.solid(0,-28.5,16,7,1),e.solid(0,-31,2.2,.6,4);for(let t of[-32,-11,11,32])e.lamp(t,15,0,-1),e.lamp(t,-15,0,1);for(let t=-2;t<=2;t++)e.building(t*21,-48,17,15,3+Math.floor(n()*5),Math.floor(n()*6),!1),e.building(t*21,49,17,15,2+Math.floor(n()*4),Math.floor(n()*4),!1);let u=(e,t)=>Math.abs(e)<Z.x&&Math.abs(t)<Z.z;return e.finish(`piscina`,41,33,{waters:[s],inWater:u,ground:(e,t)=>u(e,t)?-1.25:0,place:(e,t)=>u(e,t)?`In acqua!`:`Villa del Barone`},(e,t)=>u(e*.97,t*.97))}function T6(e,t,n){e4.lamp.color.setScalar(t>0?1+t*3:.12),e.poolMat.opacity=t*.34,e.poolMat.visible=t>0,e.signMat.color.setScalar(t>0?.6+t*.7:.1);for(let t of e.facadeMats)t.emissiveIntensity=n}var E6=[new U(5,.35,.15),new U(4.5,2.2,.2),new U(.3,4,1.2)],eb=new U(789774);function tb(e,t,n){let r=w4(t);e.signals?.forEach((e,t)=>{let i=r===(t?2:0)?2:+(r===(t?3:1));e.forEach((e,t)=>e.color.copy(n&&t===i?E6[t]:eb))})}var nb={tramonto:{top:4673628,mid:9405824,hor:0xcfa57c,glow:0xffbc78,cloud:5722448,sun:[-.8,.36,.5],sunC:0xffb574,sunI:3.2,amb:.85,fog:.0062,exp:1.35,lamps:.7,win:.6,tint:[1.02,1,.94],sat:.7},blackout:{top:263949,mid:659737,hor:1318182,glow:2505034,cloud:659221,sun:[.4,.7,-.4],sunC:8364232,sunI:.35,amb:1.6,fog:.024,exp:1.9,lamps:0,win:0,tint:[.92,1,1.08],sat:.7},volo:{top:5991550,mid:0xb3947a,hor:0xe3a869,glow:0xffc27a,cloud:8023142,sun:[.75,.4,.55],sunC:0xffc78c,sunI:3.4,amb:.95,fog:.0026,exp:1.3,lamps:.5,win:.45,tint:[1.02,1,.94],sat:.76},piscina:{top:2304580,mid:8014422,hor:0xd97a4c,glow:0xff9a58,cloud:4010562,sun:[-.6,.42,.6],sunC:0xffa468,sunI:2.4,amb:.8,fog:.0052,exp:1.5,lamps:1,win:.7,tint:[1,1,.99],sat:.8},notte:{top:461846,mid:1317928,hor:2894380,glow:6048314,cloud:1053981,sun:[.4,.7,-.4],sunC:9415120,sunI:.55,amb:1.3,fog:.011,exp:1.7,lamps:1.15,win:.9,tint:[1,1,1.03],sat:.78},assalto:{top:2238252,mid:4932674,hor:9198142,glow:0xb8643a,cloud:2303530,sun:[.7,.4,.3],sunC:0xe09a70,sunI:1.7,amb:.75,fog:.0095,exp:1.6,lamps:1,win:.6,tint:[1,1,.97],sat:.66,rain:!0},aperto:{top:6911100,mid:0x9c9d96,hor:0xc4b49a,glow:0xe8cfa2,cloud:8159364,sun:[.55,.7,.4],sunC:0xfff0d6,sunI:2.5,amb:.95,fog:.0048,exp:.92,lamps:.25,win:.35,tint:[1.01,1,.94],sat:.78},Europa:{top:5858930,mid:9278618,hor:0xb4b5b0,glow:0xd8d8cc,cloud:6317933,sun:[.5,.6,.5],sunC:0xe9eef2,sunI:1.9,amb:1,fog:.008,exp:.95,lamps:.6,win:.5,tint:[.96,1,1.05],sat:.7,rain:!0},Africa:{top:9077348,mid:0xc9a266,hor:0xe8bd7a,glow:0xffe0a0,cloud:0xb29a72,sun:[.3,.85,.3],sunC:0xffe6b8,sunI:3.8,amb:1,fog:.0095,exp:.85,lamps:0,win:.05,tint:[1.1,1,.8],sat:.85},Asia:{top:2827072,mid:6962530,hor:0xc7605c,glow:0xff8a6a,cloud:3812165,sun:[-.7,.36,.4],sunC:0xff9a80,sunI:2.2,amb:.85,fog:.0075,exp:1.05,lamps:1,win:1.1,tint:[1.05,.95,1.05],sat:.95},"Nord America":{top:726052,mid:1911616,hor:4869724,glow:8025222,cloud:1383722,sun:[.5,.6,-.5],sunC:0x9db8e0,sunI:.9,amb:.75,fog:.0072,exp:1.2,lamps:1.1,win:1.2,tint:[.95,1,1.08],sat:.85},"Sud America":{top:5204572,mid:9677182,hor:0xd4cf94,glow:0xf4eab0,cloud:7176044,sun:[-.4,.75,.4],sunC:0xfff2c4,sunI:2.9,amb:.95,fog:.009,exp:.9,lamps:.2,win:.3,tint:[1,1.05,.88],sat:.95},Oceania:{top:4027281,mid:8828608,hor:0xe3d8b8,glow:0xfff0c4,cloud:0xa8bcc0,sun:[.6,.7,.4],sunC:0xfff4dc,sunI:3.4,amb:1,fog:.004,exp:.88,lamps:0,win:.1,tint:[1,1.01,1.02],sat:1}},rb=`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position.z = gl_Position.w*.99999; }`,ib=`
varying vec3 vD; uniform vec3 top,mid,hor,glow,cloud,sun; uniform float t;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<OCT;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
void main(){
  vec3 d=normalize(vD); float y=max(d.y,0.);
  vec3 c=mix(hor,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.16,.75,y));
  float s=max(dot(d,normalize(sun)),0.);
  vec2 q=d.xz/(y+.13)*1.1+vec2(t*.006,t*.002);
  float f=fbm(q+fbm(q*1.7)*.7);
  float cover=smoothstep(.34,.72,f)*smoothstep(.015,.2,y);
  vec3 cc=mix(cloud, mix(hor,glow,.5)*1.05, smoothstep(.62,.36,f)*.65+pow(s,5.)*.4);
  c+=glow*(pow(s,7.)*.32+pow(s,70.)*.7);
  c=mix(c,cc,cover*.88);
  c+=glow*pow(s,240.)*1.2*(1.-cover*.75);
  gl_FragColor=vec4(c,1.);
}`,ab={uniforms:{tDiffuse:{value:null},t:{value:0},exposure:{value:1},px:{value:new B(1,1)},tint:{value:new V(1,1,1)},sat:{value:1},hurt:{value:0},sepia:{value:0},vig:{value:1}},vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse; uniform float t,sat,hurt,sepia,vig,exposure; uniform vec3 tint; uniform vec2 px;
  // ACES + sRGB + gradazione colore in un solo passaggio: sui telefoni ogni passaggio a tutto schermo costa
  vec3 aces(vec3 c){
    c*=exposure/.6;
    c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;
    c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);
    return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
  vec3 srgb(vec3 c){ return mix(1.055*pow(c,vec3(.41666))-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))); }
  float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
  void main(){
    vec3 c=texture2D(tDiffuse,u).rgb;
    #ifdef SHARP
      vec3 b=texture2D(tDiffuse,u+vec2(px.x,0.)).rgb+texture2D(tDiffuse,u-vec2(px.x,0.)).rgb+texture2D(tDiffuse,u+vec2(0.,px.y)).rgb+texture2D(tDiffuse,u-vec2(0.,px.y)).rgb;
      c=max(c+clamp((c-b*.25)*.45,-.12,.12),0.);
    #endif
    c=srgb(aces(c)); float l=dot(c,vec3(.299,.587,.114));
    c=mix(vec3(l),c,sat)*tint; c=mix(c,c*c*(3.-2.*c),.3);
    // ombre verde-petrolio e luci ambrate: la tavolozza urbana sporca
    c+=mix(vec3(-.012,.006,.012),vec3(.03,.012,-.026),smoothstep(.12,.75,l));
    c=mix(c,vec3(l*1.12,l*.93,l*.68),sepia);
    vec2 q=u-.5; float v=dot(q,q); c*=1.-v*.85*vig;
    c=mix(c,vec3(.55,.03,.02),clamp(hurt*(v*2.4-.12),0.,.75));
    c+=(h(u*917.+fract(t)*13.)-.5)*.02;
    gl_FragColor=vec4(c,1.);
  }`},ob=class{renderer;scene=new xi;cam=new gm(60,1,.15,1500);sun=new Cm(0xffffff,1);fill=new im(0xb4c6dc,7037528,.6);composer;bloom;grade;sky;skyScene=new xi;pm;envRT;bulbs=[];rain;rainOn=!1;sunDir=G();lampPower=0;lampT=0;dark=!1;time=0;frames=0;span=0;scale=1;ratio=1;constructor(e){this.renderer=new e2({antialias:!1,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,e.appendChild(this.renderer.domElement),this.pm=new Cg(this.renderer),this.renderer.shadowMap.autoUpdate=!1;let t=()=>({value:new U});this.sky=new hc(new Sf(900,32,20),new ap({defines:{OCT:5},side:1,depthWrite:!1,fog:!1,vertexShader:rb,fragmentShader:ib,uniforms:{top:t(),mid:t(),hor:t(),glow:t(),cloud:t(),sun:{value:G(0,1,0)},t:{value:0}}})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.scene.add(this.sky,this.sun,this.sun.target,this.fill),this.scene.fog=new bi(8947848,.005);let n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(2048,2048),n.camera.left=n.camera.bottom=-48,n.camera.right=n.camera.top=48,n.camera.near=1,n.camera.far=260,n.bias=-4e-4,n.normalBias=.05;for(let e=0;e<6;e++){let e=new bm(0xffab5a,0,18,1.7);this.bulbs.push(e),this.scene.add(e)}let r=1400,i=new Float32Array(r*6);for(let e=0;e<r;e++){let t=J(-22,22),n=J(0,22),r=J(-22,22);i.set([t,n,r,t+.04,n+.75,r],e*6)}let a=new yo;a.setAttribute(`position`,new to(i,3)),this.rain=new yl(a,new sl({color:0xb8c4cc,transparent:!0,opacity:.22,depthWrite:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain);let o=new or(4,4,{type:g,samples:2});this.composer=new l2(this.renderer,o),this.composer.addPass(new u2(this.scene,this.cam)),this.bloom=new f2(new B(256,256),.42,.6,1),this.composer.addPass(this.bloom),this.grade=new o2(ab),this.composer.addPass(this.grade),addEventListener(`resize`,()=>this.resize()),addEventListener(`orientationchange`,()=>setTimeout(()=>this.resize(),300))}shadowEvery=1;tick=0;quality(e){let t=e===`alta`,n=e===`bassa`,r=matchMedia(`(pointer: coarse)`).matches;this.ratio=Math.min(devicePixelRatio,t?1.5:n?r?1.25:.75:r?1.5:1),this.scale=1,this.bloom.enabled=!n,this.shadowEvery=t?1:2,t4(!n);let i=this.sky.material,a=this.grade.material;i.defines.OCT=n?3:5,i.needsUpdate=!0,t?a.defines.SHARP=1:delete a.defines.SHARP,a.needsUpdate=!0,this.sun.shadow.mapSize.setScalar(n?1024:2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.resize()}adapt(e){if(this.frames++,this.span+=e,this.span<1.2)return;let t=this.span/this.frames*1e3;this.span=this.frames=0;let n=t>21?this.scale*.88:t<17.2?this.scale*1.05:this.scale,r=Math.max(.5,Math.min(1,n));Math.abs(r-this.scale)<.02||(this.scale=r,this.resize())}fit(e){let t=this.cam.aspect;return t>=1?e:Math.atan(Math.tan(e*Math.PI/360)/Math.sqrt(t))*360/Math.PI}resize(){let e=Math.max(1,innerWidth),t=Math.max(1,innerHeight);this.renderer.setPixelRatio(this.ratio*this.scale),this.renderer.setSize(e,t),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t),this.grade.uniforms.px.value.set(1/(e*this.renderer.getPixelRatio()),1/(t*this.renderer.getPixelRatio())),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}apply(e,t){let n=this.sky.material.uniforms;n.top.value.set(e.top),n.mid.value.set(e.mid),n.hor.value.set(e.hor),n.glow.value.set(e.glow),n.cloud.value.set(e.cloud),this.sunDir.set(...e.sun).normalize(),n.sun.value.copy(this.sunDir),this.sun.color.set(e.sunC),this.sun.intensity=e.sunI;let r=this.scene.fog;r.color.set(e.hor).lerp(new U(e.mid),.45),r.density=e.fog,this.grade.uniforms.exposure.value=e.exp,this.dark=e.exp>1.4||e.lamps>=1,t.road&&(t.road.roughness=e.rain?.5:.92,t.road.metalness=e.rain?.12:.03),this.fill.intensity=.35+e.amb*.55,this.grade.uniforms.tint.value.set(...e.tint),this.grade.uniforms.sat.value=e.sat,this.lampPower=e.lamps,this.rainOn=!!e.rain,T6(t,e.lamps,e.win),this.skyScene.add(this.sky),this.envRT?.dispose(),this.envRT=this.pm.fromScene(this.skyScene,.02,.1,2e3),this.scene.add(this.sky),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=e.amb,this.lampT=0}update(e,t,n){this.time+=e,this.sky.material.uniforms.t.value=this.time,this.grade.uniforms.t.value=this.time,this.sky.position.copy(this.cam.position);let r=.1875,i=Math.round(t.x/r)*r,a=Math.round(t.z/r)*r;this.sun.target.position.set(i,0,a),this.sun.position.set(i,0,a).addScaledVector(this.sunDir,130);for(let e of n.waters)e.normalMap.offset.x=this.time*.02,e.normalMap.offset.y=this.time*.013;if(this.rain.visible=this.rainOn,this.rainOn&&this.rain.position.set(this.cam.position.x,this.cam.position.y-11-this.time*26%5.5,this.cam.position.z),(this.lampT-=e)<=0){this.lampT=.35;let e=this.lampPower>0?[...n.lamps].sort((e,n)=>e.distanceToSquared(t)-n.distanceToSquared(t)):[];this.bulbs.forEach((t,n)=>{e[n]&&t.position.copy(e[n]),t.intensity=e[n]?this.lampPower*34:0})}}render(){this.tick++%this.shadowEvery===0&&(this.renderer.shadowMap.needsUpdate=!0),this.composer.render()}},sb=`attribute float size; attribute vec4 tint; varying vec4 vC;
void main(){ vC=tint; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(size*H/max(.1,-p.z),420.); gl_Position=projectionMatrix*p; }`,cb=`varying vec4 vC; void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q)*4.; if(d>1.) discard; float a=(1.-d); gl_FragColor=vec4(vC.rgb, vC.a*a*a); }`,lb=class{n;i=0;pts;p;v;c;s;life;max;grow;grav;a0;constructor(e,t){this.n=e;let n=t=>new Float32Array(e*t);this.p=n(3),this.v=n(3),this.c=n(4),this.s=n(1),this.life=n(1),this.max=n(1),this.grow=n(1),this.grav=n(1),this.a0=n(1);let r=new yo;r.setAttribute(`position`,new to(this.p,3)),r.setAttribute(`tint`,new to(this.c,4)),r.setAttribute(`size`,new to(this.s,1));let i=new ap({vertexShader:sb.replace(`H`,`900.`),fragmentShader:cb,transparent:!0,depthWrite:!1,blending:t?2:1});this.pts=new Tl(r,i),this.pts.frustumCulled=!1}emit(e,t,n,r,i,a,o,s,c,l,u,d,f=0,p=0){let m=this.i;this.i=(m+1)%this.n,this.p.set([e,t,n],m*3),this.v.set([r,i,a],m*3),this.c.set([o,s,c,l],m*4),this.a0[m]=l,this.s[m]=u,this.life[m]=this.max[m]=d,this.grow[m]=f,this.grav[m]=p}update(e){let{p:t,v:n,c:r,s:i,life:a,max:o}=this;for(let s=0;s<this.n;s++){if(a[s]<=0){i[s]=0;continue}a[s]-=e;let c=s*3;n[c+1]-=this.grav[s]*e,t[c]+=n[c]*e,t[c+1]+=n[c+1]*e,t[c+2]+=n[c+2]*e,this.grav[s]>0&&t[c+1]<.04&&(t[c+1]=.04,n[c+1]*=-.3,n[c]*=.6,n[c+2]*=.6),i[s]+=this.grow[s]*e,r[s*4+3]=this.a0[s]*Math.max(0,a[s]/o[s])}for(let e of[`position`,`tint`,`size`])this.pts.geometry.attributes[e].needsUpdate=!0}clear(){this.life.fill(0)}},ub=class{group=new fi;hot=new lb(1400,!0);smoke=new lb(700,!1);tr;trs=[];flash;rings=[];beam;shake=0;skids;skidI=0;blobs;constructor(){this.group.add(this.hot.pts,this.smoke.pts);let e=(e,t,n)=>{let r=new el(t,n,e);r.frustumCulled=!1;for(let t=0;t<e;t++)r.setMatrixAt(t,db.makeScale(0,0,0));return this.group.add(r),r};this.skids=e(260,new xf(.22,.75).rotateX(-Math.PI/2),new ws({color:328965,transparent:!0,opacity:.5,depthWrite:!1})),this.blobs=e(90,new xf(1,1).rotateX(-Math.PI/2),new ws({map:s6(),color:0,transparent:!0,opacity:.62,depthWrite:!1}));let t=new au(1,1,1);this.tr=new el(t,new ws({color:0xffffff,transparent:!0,opacity:.9,blending:2,depthWrite:!1,fog:!1}),90),this.tr.frustumCulled=!1;for(let e=0;e<90;e++)this.trs.push({a:G(),b:G(),t:0,m:1,w:.02}),this.tr.setMatrixAt(e,db.makeScale(0,0,0)),this.tr.setColorAt(e,fb.set(0xffffff));this.flash=new bm(0xffb060,0,26,1.6);for(let e=0;e<10;e++){let e=new hc(new Cf(1,.06,8,48),new ws({transparent:!0,blending:2,depthWrite:!1}));e.visible=!1,this.rings.push({m:e,t:0,dur:1,r:1,v:G()}),this.group.add(e)}this.beam=new hc(new cu(1.3,1.3,60,20,1,!0),new ws({color:0xffc23c,transparent:!0,opacity:.2,blending:2,side:2,depthWrite:!1,fog:!1}));let n=new hc(new xf(9,9).rotateX(-Math.PI/2),new ws({map:s6(),color:0xffc23c,transparent:!0,opacity:.6,blending:2,depthWrite:!1}));n.position.y=-29.7,this.beam.add(n),this.beam.visible=!1,this.group.add(this.tr,this.flash,this.beam)}skid(e,t,n,r){this.skids.setMatrixAt(this.skidI,db.makeRotationY(r).setPosition(e,t+.012,n)),this.skidI=(this.skidI+1)%260,this.skids.instanceMatrix.needsUpdate=!0}shade(e){let t=Math.min(90,e.length);for(let n=0;n<t;n++){let t=e[n];this.blobs.setMatrixAt(n,db.compose(mb.set(t.x,t.y+.025,t.z),pb.setFromAxisAngle(_b,t.yaw),hb.set(t.w,1,t.l)))}this.blobs.count=t,this.blobs.instanceMatrix.needsUpdate=!0}fade(e){this.beam.visible&&(this.beam.material.opacity=(this.beam.scale.x>2?.55:1)*(.03+.17*Math.min(1,Math.max(0,Math.hypot(e.x-this.beam.position.x,e.z-this.beam.position.z)-6)/30)))}marker(e,t=0xffc23c,n=1){this.beam.visible=!!e,this.beam.material.color.set(t),this.beam.children[0].material.color.set(t),this.beam.scale.set(n,1,n),e&&this.beam.position.set(e.x,e.y+30,e.z)}tracer(e,t,n=0xffd08a,r=.022,i=.07){let a=0;for(let e=0;e<90;e++)this.trs[e].t<this.trs[a].t&&(a=e);let o=this.trs[a];o.a.copy(e),o.b.copy(t),o.t=o.m=i,o.w=r,this.tr.setColorAt(a,fb.set(n).multiplyScalar(2.4)),this.tr.instanceColor.needsUpdate=!0}light(e,t,n){this.flash.position.copy(e),this.flash.color.set(t),this.flash.intensity=Math.max(this.flash.intensity,n)}muzzle(e,t=0xffc070,n=1){fb.set(t),this.hot.emit(e.x,e.y,e.z,0,0,0,fb.r*2.5,fb.g*2.5,fb.b*2.5,1,.5*n,.05),this.smoke.emit(e.x,e.y,e.z,J(-.2,.2),.5,J(-.2,.2),.5,.5,.5,.16,.12,.6,.6),this.light(e,t,14*n)}sparks(e,t=7,n=0xffb050,r=4){fb.set(n);for(let n=0;n<t;n++)this.hot.emit(e.x,e.y,e.z,J(-r,r),J(0,r),J(-r,r),fb.r*2,fb.g*2,fb.b*2,1,J(.04,.1),J(.2,.5),0,12)}dust(e,t=4){for(let n=0;n<t;n++)this.smoke.emit(e.x,e.y,e.z,J(-.8,.8),J(.2,1.2),J(-.8,.8),.42,.39,.35,.3,.2,J(.5,1),.9)}splash(e,t=14,n=1){for(let r=0;r<t;r++)this.smoke.emit(e.x+J(-.5,.5)*n,-.2,e.z+J(-.5,.5)*n,J(-2,2)*n,J(2,6)*n,J(-2,2)*n,.75,.92,.96,.6,J(.1,.3)*n,J(.5,1),.3,11)}trail(e,t=0xffa040,n=!0){fb.set(t),this.hot.emit(e.x,e.y,e.z,0,0,0,fb.r*2,fb.g*2,fb.b*2,.9,.34,.14),n&&this.smoke.emit(e.x,e.y,e.z,J(-.3,.3),.3,J(-.3,.3),.5,.48,.46,.35,.22,.8,.9)}explosion(e,t=4,n=0xff8a30){fb.set(n);let r=t/4;this.hot.emit(e.x,e.y+.4,e.z,0,0,0,3,2.6,1.8,1,t*2.2,.12);for(let t=0;t<22;t++){let t=J(6.28),n=J(1,7)*r;this.hot.emit(e.x,e.y+.4,e.z,Math.cos(t)*n,J(1,7)*r,Math.sin(t)*n,fb.r*2.2,fb.g*J(1,2.2),fb.b*2,.9,J(.7,1.7)*r,J(.25,.6),1.5)}for(let t=0;t<14;t++){let t=J(6.28),n=J(.5,3)*r,i=J(.07,.17);this.smoke.emit(e.x+J(-1,1)*r,e.y+.6,e.z+J(-1,1)*r,Math.cos(t)*n,J(1,4),Math.sin(t)*n,i,i,i,.62,J(1,2)*r,J(1,2.4),1.6*r)}this.sparks(e,16,0xffc060,9*r),this.ring(e,t*1.4,n,.45),this.light(G(e.x,e.y+1.5,e.z),n,130*r),this.shake=Math.min(1,this.shake+.35*r)}ring(e,t,n,r=.5,i){let a=this.rings.reduce((e,t)=>e.t<t.t?e:t);a.t=a.dur=r,a.r=t,a.m.position.copy(e),a.m.material.color.set(n).multiplyScalar(2),a.m.rotation.set(Math.PI/2,0,0),a.v.set(0,0,0),i&&(a.m.lookAt(e.x+i.x,e.y+i.y,e.z+i.z),a.v.copy(i).multiplyScalar(26)),a.m.visible=!0}update(e,t){this.hot.update(e),this.smoke.update(e),this.flash.intensity*=Math.exp(-14*e),this.shake=Math.max(0,this.shake-e*1.6);for(let t of this.rings){if(t.t<=0)continue;t.t-=e;let n=1-Math.max(0,t.t)/t.dur;t.m.scale.setScalar(.2+t.r*(1-(1-n)*(1-n))),t.m.position.addScaledVector(t.v,e),t.m.material.opacity=(1-n)*.7,t.t<=0&&(t.m.visible=!1)}this.trs.forEach((n,r)=>{if(n.t<=0&&n.m===0)return;if(n.t-=e,n.t<=0){this.tr.setMatrixAt(r,db.makeScale(0,0,0)),n.m=0,n.t=0;return}let i=n.a.distanceTo(n.b);pb.setFromUnitVectors(gb,mb.copy(n.b).sub(n.a).normalize());let a=n.w*(n.t/n.m)*Math.max(1,t.position.distanceTo(n.b)*.03);this.tr.setMatrixAt(r,db.compose(mb.copy(n.a).lerp(n.b,.5),pb,hb.set(a,a,i)))}),this.tr.instanceMatrix.needsUpdate=!0,this.beam.visible&&(this.beam.rotation.y+=e)}clear(){this.hot.clear(),this.smoke.clear(),this.trs.forEach(e=>e.t=0),this.marker(null);for(let e=0;e<260;e++)this.skids.setMatrixAt(e,db.makeScale(0,0,0));this.skids.instanceMatrix.needsUpdate=!0,this.blobs.count=0}},db=new lr,fb=new U,pb=new mn,mb=G(),hb=G(),gb=G(0,0,1),_b=G(0,1,0),vb=class{el;down=new Set;hits=new Set;btn=[!1,!1,!1];clicks=[!1,!1,!1];mx=0;my=0;wheel=0;locked=!1;onUnlock;onClear;touch=!1;ax=0;ay=0;dash=!1;skip=0;constructor(e){this.el=e,this.setTouch(matchMedia(`(pointer: coarse)`).matches),addEventListener(`pointerdown`,e=>this.setTouch(e.pointerType!==`mouse`),!0),addEventListener(`gesturestart`,e=>e.preventDefault()),addEventListener(`touchmove`,e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1}),addEventListener(`keydown`,e=>{[`Space`,`Tab`,`ArrowUp`,`ArrowDown`,`AltLeft`].includes(e.code)&&!(e.target instanceof HTMLInputElement)&&e.preventDefault(),e.repeat||this.hits.add(e.code),this.down.add(e.code)}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>this.clear()),e.addEventListener(`mousedown`,e=>{e.button>2||this.touch||(this.btn[e.button]=!0,this.clicks[e.button]=!0)}),addEventListener(`mouseup`,e=>{e.button<3&&(this.btn[e.button]=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,t=>{this.touch||(this.skip>0?this.skip--:(this.locked||t.target===e)&&(this.mx+=Math.max(-250,Math.min(250,t.movementX)),this.my+=Math.max(-250,Math.min(250,t.movementY))))}),addEventListener(`wheel`,e=>this.wheel+=Math.sign(e.deltaY),{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{let t=this.locked;this.locked=document.pointerLockElement===e,this.skip=this.locked?2:0,t&&!this.locked&&(this.clear(),this.onUnlock?.())})}setTouch(e){this.touch=e,document.documentElement.classList.toggle(`touch`,e),e&&this.unlock()}lock(){if(!(this.locked||this.touch))try{this.el.requestPointerLock()?.catch?.(()=>void 0)}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}get fwd(){return Math.max(-1,Math.min(1,+this.key(`KeyW`)-this.key(`KeyS`)+this.ay))}get side(){return Math.max(-1,Math.min(1,+this.key(`KeyD`)-this.key(`KeyA`)+this.ax))}get run(){return this.key(`ShiftLeft`)||this.dash}tap(e){this.hits.add(e)}press(e){this.btn[e]=this.clicks[e]=!0}key(e){return this.down.has(e)}hit(e){return this.hits.has(e)}click(e){return this.clicks[e]}end(){this.hits.clear(),this.clicks=[!1,!1,!1],this.mx=this.my=this.wheel=0}clear(){this.down.clear(),this.btn=[!1,!1,!1],this.onClear?.(),this.end()}};function yb(e,t,n=.09){let r=new vf(new od(e.map(([e,t])=>new B(e,t))),{depth:t-n*2,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2});return r.translate(0,0,-(t-n*2)/2),r.rotateY(-Math.PI/2),r}var bb={pistola:.34,fucile:.75,pompa:.8,plasma:.82,multirazzo:.85,onda:.8,rpg:.95};function xb(e){return c4(`gun:`+e,t=>{let n=1776927,r=3422267;switch(e){case`pistola`:t.box(`metal`,n,.035,.05,.25,0,.06,.14),t.box(`metal`,r,.03,.03,.24,0,.03,.14),t.box(`matte`,1184274,.034,.14,.055,0,-.04,.02,[.2,0,0]);break;case`fucile`:t.box(`metal`,n,.05,.085,.34,0,.05,.1),t.box(`matte`,2303530,.055,.06,.24,0,.055,.38),t.cyl(`metal`,n,.012,.012,.28,0,.065,.62,[Math.PI/2,0,0],8),t.cyl(`metal`,n,.02,.02,.07,0,.065,.73,[Math.PI/2,0,0],8),t.box(`matte`,1184274,.036,.13,.05,0,-.04,0,[.25,0,0]),t.box(`metal`,r,.034,.18,.07,0,-.07,.17,[-.2,0,0]),t.box(`matte`,2303530,.045,.1,.2,0,.03,-.18),t.box(`metal`,n,.03,.045,.13,0,.125,.12),t.cyl(`gloss`,8007458,.017,.017,.01,0,.13,.19,[Math.PI/2,0,0],8);break;case`pompa`:t.box(`metal`,n,.05,.075,.26,0,.05,.08),t.cyl(`metal`,n,.02,.02,.6,0,.075,.48,[Math.PI/2,0,0],8),t.cyl(`metal`,r,.017,.017,.5,0,.035,.44,[Math.PI/2,0,0],8),t.cyl(`matte`,5913120,.034,.034,.18,0,.035,.4,[Math.PI/2,0,0],8),t.box(`matte`,5913120,.045,.1,.3,0,0,-.18,[.18,0,0]);break;case`plasma`:t.rbox(`metal`,3950160,.09,.12,.42,0,.06,.1,.03);for(let e=0;e<5;e++)t.add(`glow`,new Cf(.045,.01,6,14),3532031,{p:[0,.07,.38+e*.075]},3);t.cyl(`metal`,5858158,.022,.026,.46,0,.07,.54,[Math.PI/2,0,0],10),t.cyl(`glow`,3532031,.03,.03,.2,0,.14,.08,[Math.PI/2,0,0],10,2.2),t.box(`matte`,1382427,.045,.15,.06,0,-.05,0,[.25,0,0]),t.box(`matte`,2304045,.06,.12,.18,0,.03,-.18);break;case`multirazzo`:for(let[e,n]of[[-.06,.04],[.06,.04],[-.06,.16],[.06,.16]])t.cyl(`metal`,5068088,.056,.056,.95,e,n,.32,[Math.PI/2,0,0],12),t.cyl(`matte`,592137,.045,.045,.02,e,n,.8,[Math.PI/2,0,0],12),t.cyl(`gloss`,0xb33a22,.012,.04,.09,e,n,.79,[Math.PI/2,0,0],10);t.box(`matte`,2303772,.27,.28,.06,0,.1,.1),t.box(`matte`,2303772,.27,.28,.06,0,.1,.6),t.box(`matte`,1184274,.045,.16,.06,0,-.09,0);break;case`onda`:t.rbox(`metal`,5521452,.12,.15,.44,0,.06,.1,.04),t.cyl(`metal`,0xb58a35,.19,.06,.24,0,.07,.66,[Math.PI/2,0,0],20),t.cyl(`glow`,0xffa02e,.13,.13,.02,0,.07,.775,[Math.PI/2,0,0],20,2.4);for(let e=0;e<3;e++)t.add(`glow`,new Cf(.075,.012,6,16),0xffa02e,{p:[0,.07,.36+e*.07]},2.4);t.cyl(`metal`,9071404,.05,.05,.42,0,.07,.42,[Math.PI/2,0,0],12),t.box(`matte`,1382427,.045,.15,.06,0,-.06,0,[.25,0,0]);break;default:t.cyl(`metal`,4870454,.055,.055,1.1,0,.1,.25,[Math.PI/2,0,0],12),t.cyl(`matte`,5979683,.07,.07,.3,0,.1,.15,[Math.PI/2,0,0],12),t.cyl(`gloss`,7170618,.01,.09,.22,0,.1,.9,[Math.PI/2,0,0],12),t.box(`matte`,1184274,.04,.15,.05,0,-.03,0)}})}function Sb(e=!1){let t=e?5908259:3095091,n=e?1973792:0xb58a35,r=c4(`heli:`+e,e=>{e.sph(`gloss`,t,1.15,0,1.75,.3,[.95,.95,1.75],24),e.sph(`gloss`,725526,1.02,0,1.92,1.15,[.93,.86,1.2],24),e.box(`gloss`,t,.09,1.5,.12,0,2.1,2.05,[-.75,0,0]),e.rbox(`gloss`,t,1.1,.75,2.2,0,2.85,-.35,.3),e.cyl(`gloss`,t,.2,.55,4.6,0,2.05,-3.7,[-Math.PI/2,0,0],14),e.box(`gloss`,n,.5,.12,4,0,2.02,-3.6),e.box(`gloss`,t,.12,1.7,.75,0,2.75,-5.95,[-.35,0,0]),e.box(`gloss`,n,.14,.4,.75,0,3.4,-6.2,[-.35,0,0]),e.box(`gloss`,t,2.3,.08,.55,0,2.15,-5.2),e.cyl(`metal`,2829615,.09,.13,.7,0,3.5,-.1);for(let n of[-1,1]){e.cyl(`metal`,1513754,.06,.06,3.8,n*1.15,.08,.1,[Math.PI/2,0,0],8),e.cyl(`metal`,1513754,.06,.06,.6,n*1.15,.24,2.2,[.95,0,0],8);for(let t of[-.9,1])e.cyl(`metal`,1513754,.05,.05,1.05,n*.93,.55,t,[0,0,n*.45],8);e.box(`gloss`,t,1.1,.1,.8,n*1.4,1.65,-.2),e.cyl(`metal`,3948598,.24,.24,1.3,n*1.75,1.4,0,[Math.PI/2,0,0],14);for(let t=0;t<6;t++){let r=t/6*6.283;e.cyl(`matte`,328965,.06,.06,.03,n*1.75+Math.cos(r)*.13,1.4+Math.sin(r)*.13,.66,[Math.PI/2,0,0],8)}e.box(`gloss`,725526,.06,.65,.95,n*1.06,2.05,.05),e.box(`glow`,n>0?3407718:0xff3322,.12,.08,.12,n*1.97,1.68,-.2,void 0,3)}e.cyl(`metal`,1711134,.05,.05,1.1,0,.85,2,[Math.PI/2,0,0],8),e.sph(`metal`,2500907,.2,0,.88,1.55),e.cyl(`metal`,3882303,.16,.2,.5,.4,3,-1.5,[Math.PI/2,0,0],10),e.cyl(`metal`,3882303,.16,.2,.5,-.4,3,-1.5,[Math.PI/2,0,0],10)}),i=c4(`rotor`,e=>{e.cyl(`metal`,2829615,.22,.22,.18,0,0,0);for(let t=0;t<4;t++){let n=t*Math.PI/2;e.box(`matte`,1513754,.28,.045,4.9,Math.sin(n)*2.5,.03,Math.cos(n)*2.5,[0,n,.05]),e.box(`matte`,0xc9a03a,.285,.05,.35,Math.sin(n)*4.8,.03,Math.cos(n)*4.8,[0,n,.05])}});i.position.set(0,3.88,-.1);let a=c4(`tailrotor`,e=>{for(let t=0;t<2;t++)e.box(`matte`,1513754,.04,1.7,.16,0,0,0,[t*Math.PI/2,0,0])});a.position.set(.16,2.7,-6);let o=new hc(new su(4.95,40).rotateX(-Math.PI/2),new ws({color:789774,transparent:!0,opacity:.16,side:2,depthWrite:!1}));return o.name=`blur`,i.add(o),r.add(i,a),{root:r,rotor:i,tail:a}}function Cb(e){let t=new fi,n;return e===`antiaerea`?(t.add(c4(`aa`,e=>{e.cyl(`matte`,5196608,2,2.3,.7,0,.35,0,void 0,12),e.cyl(`metal`,3817270,.7,1,.8,0,1,0)})),n=c4(`aah`,e=>{e.rbox(`metal`,4870464,1.7,1,1.7,0,.4,0,.12);for(let t of[-.65,.65]){e.box(`metal`,3817270,.55,.55,2.1,t*1.6,.75,.2,[-.45,0,0]);for(let n of[-.12,.12])e.cyl(`metal`,1382170,.06,.08,2.6,t*1.6+n,1.45,1.75,[Math.PI/2-.45,0,0],8)}e.box(`glow`,0xff3a22,.3,.12,.05,0,.6,.87,void 0,3)}),n.position.y=1.4):e===`radar`?(t.add(c4(`radar`,e=>{e.box(`metal`,4870464,3.4,1.5,5,0,1.2,0);for(let t of[-1.6,1.6])for(let n of[-1.6,0,1.6])e.cyl(`matte`,1118481,.5,.5,.4,t,.5,n,[0,0,Math.PI/2]);e.cyl(`metal`,2829615,.22,.3,1.6,0,2.7,-.6)})),(n=c4(`radarh`,e=>{e.add(`metal`,new Sf(2,20,10,0,6.283,0,.95),9212295,{r:[-Math.PI/2-.3,0,0],p:[0,.6,1.2]}),e.add(`metal`,new Sf(1.97,20,10,0,6.283,0,.95).scale(-1,1,1),7106920,{r:[-Math.PI/2-.3,0,0],p:[0,.6,1.2]}),e.cyl(`metal`,2500907,.04,.04,1.5,0,.8,.8,[1.3,0,0],6),e.sph(`glow`,0xff3a22,.12,0,1,1.5,void 0,8,3)})).position.set(0,3.6,-.6)):e===`motovedetta`?(t.add(c4(`boat`,e=>{let t=new od([[-1.7,-5],[1.7,-5],[2,1],[1.2,4],[0,6.2],[-1.2,4],[-2,1]].map(([e,t])=>new B(e,t)));e.add(`metal`,new vf(t,{depth:1.7,bevelEnabled:!1}).rotateX(Math.PI/2),4936793,{p:[0,1.3,0],r:[0,0,0],s:[1,1,1]}),e.rbox(`metal`,6910842,2.4,1.8,3,0,2.1,-1.4,.15),e.box(`gloss`,725526,2.45,.6,2,0,2.5,-.8),e.cyl(`metal`,3355443,.05,.05,2.4,0,4.1,-2),e.box(`glow`,0xff3a22,.2,.2,.2,0,5.3,-2,void 0,3)})),(n=c4(`boath`,e=>{e.rbox(`metal`,4015433,1,.7,1,0,.35,0,.1),e.cyl(`metal`,1382170,.08,.1,2,0,.6,1.1,[Math.PI/2-.4,0,0],8)})).position.set(0,1.4,2.2)):e===`blindato`?(t.add(c4(`apc`,e=>{e.add(`metal`,yb([[-3,.7],[2.6,.7],[3.2,1.3],[2.2,2],[-2.8,2.1],[-3.2,1.4]],2.8,.1),4869445);for(let t of[-1.4,1.4])for(let n of[-2.1,-.7,.8,2.2])e.cyl(`matte`,1184532,.58,.58,.45,t,.58,n,[0,0,Math.PI/2],16),e.cyl(`metal`,5001032,.28,.28,.48,t,.58,n,[0,0,Math.PI/2],8);e.box(`matte`,8133655,2.84,.3,1.2,0,1.6,-1);for(let t of[-.95,.95])e.box(`glow`,0xffe2a8,.3,.18,.08,t,1.35,3.18,void 0,2)})),n=c4(`apch`,e=>{e.cyl(`metal`,3948344,.8,1.1,.7,0,.35,0,void 0,10),e.cyl(`metal`,1382170,.07,.09,2.6,0,.42,1.8,[Math.PI/2,0,0],10),e.box(`glow`,0xff3a22,.35,.1,.06,0,.5,.85,void 0,3)}),n.position.y=2.15):t.add(c4(`gen`,e=>{e.rbox(`metal`,5984576,2.4,1.9,1.6,0,1,0,.1);for(let t=0;t<4;t++)e.box(`glow`,0xff5a2a,.3,1.1,.06,-.8+t*.53,1.05,.82,void 0,2);e.cyl(`metal`,2500907,.14,.14,1.2,.8,2.4,0),e.cyl(`metal`,2500907,.14,.14,1.2,-.8,2.4,0)})),n&&t.add(n),{root:t,head:n}}function wb(e){return c4(`pick:`+e,t=>{e===`medikit`?(t.rbox(`matte`,0xe4e2da,.6,.4,.42,0,0,0,.06),t.box(`glow`,0xff3b30,.3,.09,.44,0,0,0,void 0,1.6),t.box(`glow`,0xff3b30,.09,.28,.44,0,0,0,void 0,1.6)):(t.rbox(`matte`,2832970,.5,.55,.22,0,0,0,.08),t.box(`glow`,4892927,.34,.08,.24,0,.08,0,void 0,2),t.box(`glow`,4892927,.34,.08,.24,0,-.1,0,void 0,2))})}function Tb(e){return c4(`prop:`+e,t=>{if(e===`cassa`){t.rbox(`matte`,5069364,.9,.55,.6,0,0,0,.05);for(let e of[-.3,.3])t.box(`metal`,2764320,.07,.58,.63,e,0,0);t.box(`glow`,0xffc23c,.24,.1,.62,0,.02,0,void 0,1.6)}else if(e===`fusibile`){t.cyl(`glass`,0x9fd0e0,.13,.13,.5,0,0,0,void 0,14),t.cyl(`glow`,5822719,.05,.05,.46,0,0,0,void 0,8,3);for(let e of[-.27,.27])t.cyl(`metal`,0xb58a35,.15,.15,.12,0,e,0,void 0,14)}else if(e===`borsa`)t.rbox(`cloth`,2827040,.7,.38,.34,0,0,0,.12),t.box(`metal`,0xc79a3c,.5,.03,.36,0,.12,0),t.box(`glow`,8248410,.2,.16,.35,0,-.02,0,void 0,1.4);else if(e===`pizza`){for(let e=0;e<3;e++)t.box(`cloth`,e%2?0xd9cdb0:0xe6dcc4,.52,.07,.52,0,e*.08-.08,0);t.box(`glow`,0xff5a3c,.3,.02,.3,0,.13,0,void 0,1.3)}else if(e===`centralina`){t.rbox(`metal`,6122338,1.5,2,.8,0,1,0,.05),t.box(`matte`,2304042,.02,1.7,.02,0,1,.41),t.box(`glow`,0xffc23c,.4,.36,.03,-.37,1.4,.41,void 0,1.2);for(let e=0;e<4;e++)t.box(`glow`,e%2?0xff3a22:5111688,.07,.07,.03,.2+e*.12,1.5,.41,void 0,2);t.cyl(`metal`,2895922,.06,.06,2,.5,2.6,0)}else{t.cyl(`metal`,9128490,.13,.17,.9,0,.45,0),t.add(`metal`,new Cf(.34,.045,8,20),0xc23a22,{p:[0,.95,0],r:[Math.PI/2,0,0]});for(let e of[0,1.05,2.1])t.box(`metal`,0xc23a22,.66,.04,.05,0,.95,0,[0,e,0]);t.sph(`glow`,0xffc23c,.07,0,.99,0,void 0,8,2)}})}var Eb={skin:0xc08a66,hair:1840144,boots:1380879},e8={leonardo:{...Eb,id:`leo`,top:4864560,trim:6968642,pants:5591884,head:`capelli`,scarf:0x9c1f1a,vest:3356732,coat:!0},alleato:{...Eb,id:`ally`,top:6714186,trim:5068342,pants:5920324,head:`basco`,headColor:9051930,vest:4409396,band:0xb4231c},alleato2:{...Eb,id:`ally2`,skin:8213048,top:7301964,trim:5525555,pants:5001791,head:`casco`,headColor:4147755,vest:4409396,band:0xb4231c},fante:{...Eb,id:`fante`,top:6979216,trim:5070704,pants:4608863,head:`casco`,headColor:3819088,vest:2106924,mask:1711392},corridore:{...Eb,id:`run`,top:4013382,trim:2500140,pants:3158584,head:`cappuccio`,headColor:1908002,goggles:0xff3a20,mask:921104},pesante:{...Eb,id:`heavy`,top:4866104,trim:3090724,pants:2828067,head:`casco`,headColor:3485739,vest:6049860,goggles:0xffa020,mask:1709587,bulk:1.3,scale:1.12},comandante:{...Eb,id:`cmd`,hair:9209728,top:2759453,trim:0xb58a35,pants:1776415,head:`berretto`,headColor:2759453,vest:1381914,coat:!0,bulk:1.15,scale:1.12,goggles:0xff3a20},tano:{...Eb,id:`tano`,skin:0xb98463,hair:0xb9b5ac,top:2303018,trim:3421758,pants:2039846,head:`cappello`,headColor:1776672,coat:!0,beard:!0,tie:8133660},nico:{...Eb,id:`nico`,skin:0xc99270,hair:4860952,top:9382434,trim:0xd9d3c4,pants:3490908,head:`visiera`,headColor:2237996},mara:{...Eb,id:`mara`,skin:0xb77e5c,hair:5907735,top:4019822,trim:0xc98a2c,pants:4019822,head:`coda`,band:0xc98a2c},rocco:{...Eb,id:`rocco`,skin:8213048,top:5001784,trim:3356714,pants:3816499,head:`visiera`,headColor:3751980,vest:2829861,beard:!0,bulk:1.2,scale:1.06},contabile:{...Eb,id:`conta`,skin:0xd0a184,hair:2761504,top:7040886,trim:5264475,pants:5922405,head:`capelli`,coat:!0,tie:2906696},civile1:{...Eb,id:`civ1`,skin:0xc99270,hair:2825492,top:5008216,trim:3559487,pants:3883604,head:`capelli`},civile2:{...Eb,id:`civ2`,skin:0xb77e5c,hair:7031333,top:0xb59a6a,trim:9073740,pants:4866104,head:`coda`},civile3:{...Eb,id:`civ3`,skin:8213048,top:3622494,trim:2634826,pants:2500652,head:`visiera`,headColor:8006178},civile4:{...Eb,id:`civ4`,skin:0xd0a184,hair:0xa8a49a,top:8022620,trim:6049604,pants:5263436,head:`cappello`,headColor:4998202,coat:!0},barone:{...Eb,id:`baron`,skin:0xb07a58,hair:789001,top:0xd9d3c4,trim:0xb58a35,pants:0xcfc8b8,boots:3810322,head:`capelli`,scarf:0xb58a35,goggles:3532031,vest:8199448,coat:!0,bulk:1.35,scale:1.2}};function t8(e,t){let n=e.bulk??1;return c4(`h:${e.id}:${t}`,r=>{switch(t){case`pelvis`:if(r.rbox(`cloth`,e.pants,.33*n,.22,.22*n,0,0,0,.08),r.box(`cloth`,1512207,.35*n,.055,.235*n,0,.1,0),r.box(`metal`,0xa08a52,.06,.045,.01,0,.1,.12*n),e.vest)for(let t of[-.18,.18])r.rbox(`cloth`,e.vest,.06,.13,.12,t*n,.03,.02,.02);if(e.coat)for(let t of[-1,1])r.box(`cloth`,e.top,.17*n,.5,.03,t*.09*n,-.17,-.135*n,[.1,0,0]),r.box(`cloth`,e.top,.03,.44,.2*n,t*.19*n,-.14,-.03,[0,0,t*.1]);break;case`thigh`:r.cap(`cloth`,e.pants,.088*(.5+n/2),.29,0,-.21,0),e.bulk&&r.rbox(`cloth`,e.trim,.17,.24,.08,0,-.2,.07,.03);break;case`shin`:r.cap(`cloth`,e.pants,.07*(.5+n/2),.26,0,-.17,0),r.cap(`cloth`,e.boots,.076,.13,0,-.3,0),r.rbox(`cloth`,e.boots,.115,.1,.28,0,-.41,.055,.04),r.box(`cloth`,591879,.12,.03,.29,0,-.455,.055),r.rbox(`cloth`,e.trim,.13,.13,.07,0,0,.055,.03);break;case`torso`:r.rbox(`cloth`,e.top,.35*n,.32,.22*n,0,.17,0,.09),r.rbox(`cloth`,e.top,.42*n,.3,.26*n,0,.38,0,.11),r.cyl(`skin`,e.skin,.058,.068,.13,0,.57,0);for(let t of[-1,1])r.sph(`cloth`,e.top,.078*(.4+n*.6),t*.2*n,.455,0);if(e.vest){r.rbox(`cloth`,e.vest,.37*n,.36,.3*n,0,.31,.005,.07);for(let t of[-.11,0,.11])r.rbox(`cloth`,e.trim,.085,.13,.06,t*n,.2,.155*n,.015);for(let t of[-.12,.12])r.box(`cloth`,e.vest,.055,.05,.3*n,t*n,.5,0)}if(e.coat){for(let t of[-1,1])r.box(`cloth`,e.trim,.09,.24,.02,t*.1,.42,.152*n,[-.05,0,t*.35]),r.box(`metal`,e.trim,.1,.025,.12,t*.2*n,.535,0,[0,0,-t*.3]);r.box(`cloth`,e.top,.3*n,.1,.06,0,.56,-.1*n,[.25,0,0])}e.tie!==void 0&&(r.box(`cloth`,0xd8d4c8,.13,.26,.02,0,.42,.13*n,[-.06,0,0]),r.box(`cloth`,e.tie,.04,.25,.02,0,.4,.143*n,[-.06,0,0])),!e.coat&&e.vest&&(r.rbox(`cloth`,e.trim,.27,.34,.13,0,.32,-.2*n,.04),r.cyl(`cloth`,e.vest,.05,.05,.3,0,.53,-.2*n,[0,0,Math.PI/2])),e.scarf&&(r.add(`cloth`,new Cf(.088,.04,8,16),e.scarf,{p:[0,.55,.012],r:[Math.PI/2-.15,0,0]}),r.box(`cloth`,e.scarf,.09,.24,.03,.05,.43,.165*n,[-.1,0,.12]));break;case`head`:r.sph(`skin`,e.skin,.112,0,.13,.005,[.86,1.12,1],18),r.rbox(`skin`,e.skin,.125,.09,.13,0,.055,.03,.04),r.cyl(`skin`,e.skin,.01,.018,.045,0,.115,.115,[-.25,0,0],8);for(let t of[-1,1])r.sph(`skin`,e.skin,.024,t*.1,.12,0,[.5,1.2,.9],8),r.sph(`gloss`,0xe6e2da,.0145,t*.038,.142,.099,[1,.62,.6],8),r.sph(`gloss`,1708042,.008,t*.038,.142,.107,void 0,6),r.box(`cloth`,e.hair,.04,.01,.014,t*.038,.166,.106,[0,t*.2,-t*.12]);if(r.box(`skin`,9065797,.048,.009,.01,0,.066,.099),(e.id===`leo`||e.id===`baron`||e.beard)&&r.rbox(`cloth`,e.hair,.128,.065,.12,0,.032,.028,.03),e.mask!==void 0&&r.sph(`cloth`,e.mask,.12,0,.075,.012,[.88,.72,1],14),e.head===`capelli`)r.sph(`cloth`,e.hair,.12,0,.165,-.018,[.92,.95,1.02],16),r.sph(`cloth`,e.hair,.09,.02,.232,.035,[1.05,.5,.95],12),r.rbox(`cloth`,e.hair,.18,.11,.09,0,.09,-.07,.04);else if(e.head===`casco`){r.add(`cloth`,new Sf(.142,18,10,0,6.283,0,1.7),e.headColor,{p:[0,.155,-.005],s:[.95,.96,1.08]}),r.box(`cloth`,1316378,.2,.02,.05,0,.17,.145);for(let e of[-1,1])r.box(`cloth`,1316378,.02,.12,.03,e*.105,.09,.02)}else e.head===`basco`?(r.sph(`cloth`,e.hair,.115,0,.14,-.02,[.92,.95,1],14),r.sph(`cloth`,e.headColor,.145,.025,.225,-.005,[1,.38,1],16),r.box(`metal`,0xd2a83c,.03,.035,.012,-.05,.215,.13)):e.head===`cappello`?(r.sph(`cloth`,e.hair,.117,0,.13,-.02,[.92,.95,1],14),r.cyl(`cloth`,e.headColor,.095,.122,.12,0,.27,-.005,[.06,0,0],18),r.cyl(`cloth`,7216410,.1225,.1235,.035,0,.225,-.003,[.06,0,0],18),r.cyl(`cloth`,e.headColor,.2,.205,.014,0,.205,0,[.09,0,0],24)):e.head===`coda`?(r.sph(`cloth`,e.hair,.121,0,.16,-.02,[.94,.98,1.02],16),r.sph(`cloth`,e.hair,.075,0,.215,.05,[1.3,.5,.8],10),r.cap(`cloth`,e.hair,.038,.17,0,.08,-.17,[.25,0,0]),r.cyl(`cloth`,0xc98a2c,.034,.034,.03,0,.17,-.135,[1.2,0,0])):e.head===`visiera`?(r.sph(`cloth`,e.hair,.117,0,.125,-.02,[.92,.92,1],14),r.add(`cloth`,new Sf(.13,18,9,0,6.283,0,1.5),e.headColor,{p:[0,.165,-.008],s:[.95,.86,1.04]}),r.rbox(`cloth`,e.headColor,.17,.016,.12,0,.185,.155,.007,[.14,0,0])):e.head===`berretto`?(r.sph(`cloth`,e.hair,.117,0,.13,-.02,[.92,.95,1],14),r.cyl(`cloth`,e.headColor,.165,.12,.08,0,.255,-.005,[.1,0,0],20),r.cyl(`metal`,0xb58a35,.121,.121,.03,0,.21,0,void 0,20),r.box(`gloss`,789518,.16,.012,.09,0,.198,.135,[.3,0,0]),r.sph(`metal`,0xd2a83c,.025,0,.255,.135)):(r.sph(`cloth`,e.headColor,.142,0,.14,-.025,[.95,1.12,1.02],16),r.cyl(`cloth`,e.headColor,.09,.14,.1,0,0,-.02));if(e.goggles!==void 0){r.rbox(`cloth`,1052947,.17,.055,.06,0,.142,.092,.02);for(let t of[-1,1])r.box(`glow`,e.goggles,.055,.026,.01,t*.042,.142,.124,void 0,2.6)}break;case`upper`:r.cap(`cloth`,e.top,.057*(.4+n*.6),.2,0,-.13,0),e.band&&r.cyl(`cloth`,e.band,.063,.063,.075,0,-.13,0),e.bulk&&r.rbox(`cloth`,e.trim,.17,.15,.19,0,-.03,0,.05);break;case`lower`:r.cap(`cloth`,e.top,.053*(.4+n*.6),.17,0,-.11,0),r.cyl(`cloth`,e.trim,.056,.056,.05,0,-.2,0),r.rbox(`cloth`,1381138,.07,.1,.085,0,-.27,.01,.03)}})}var n8=G(0,-1,0),r8=.28,i8=.27,a8=G(),o8=G(),s8=G(),c8=new mn,l8=new mn,u8=class{o;root=new fi;body=new fi;torso=new fi;head=new fi;gunMount=new fi;muzzleL=G();pelvis;legs=[];arms=[];phase=Math.random()*6;aim=0;crouch=0;recoil=0;dead=0;fall=Math.random()>.5?1:-1;gunLen=.7;twoHand=!0;armed=!1;talk=0;lookX=0;still=Math.random()*9;constructor(e,t){this.o=e;let n=e.bulk??1;this.root.add(this.body),this.pelvis=t8(e,`pelvis`),this.pelvis.position.y=.95,this.body.add(this.pelvis);for(let t of[-1,1]){let r=t8(e,`thigh`),i=t8(e,`shin`);r.position.set(t*.095*n,-.04,0),i.position.y=-.44,r.add(i),this.pelvis.add(r),this.legs.push({t:r,s:i})}this.torso.position.y=.07,this.torso.add(t8(e,`torso`)),this.pelvis.add(this.torso),this.head.position.y=.6,this.head.add(t8(e,`head`)),this.torso.add(this.head);for(let t of[-1,1]){let r=t8(e,`upper`),i=t8(e,`lower`);i.position.y=-.28,r.add(i);let a=G(t*.222*n,.45,0);r.position.copy(a),this.torso.add(r),this.arms.push({u:r,l:i,s:a})}this.torso.add(this.gunMount),this.root.scale.setScalar(e.scale??1),t&&this.setGun(t)}setGun(e){this.armed=!0,this.gunMount.clear(),this.gunMount.add(xb(e)),this.gunLen=bb[e],this.twoHand=e!==`pistola`}kick(e=1){this.recoil=Math.min(1.4,this.recoil+e)}muzzle(e){return this.gunMount.updateWorldMatrix(!0,!1),this.gunMount.localToWorld(e.set(0,.07,this.gunLen))}reach(e,t){let n=this.arms[e];a8.copy(t).sub(n.s);let r=K(a8.length(),.12,.545);a8.normalize(),o8.set(e?.6:-.6,-1,-.25),o8.addScaledVector(a8,-o8.dot(a8)).normalize();let i=K((r8*r8+r*r-i8*i8)/(2*r8*r),-1,1);s8.copy(a8).multiplyScalar(i).addScaledVector(o8,Math.sqrt(1-i*i)),n.u.quaternion.copy(c8.setFromUnitVectors(n8,s8)),o8.copy(n.s).addScaledVector(a8,r).sub(s8.multiplyScalar(r8).add(n.s)).normalize(),n.l.quaternion.copy(c8.invert()).multiply(l8.setFromUnitVectors(n8,o8))}update(e,t,n,r={}){if(r.dead){this.dead=Math.min(1,this.dead+e*2.2);let t=1-(1-this.dead)**3;this.body.rotation.set(-t*1.5,0,this.fall*t*.25),this.body.position.y=t*.14,this.legs[0].t.rotation.x=-t*.35,this.legs[0].s.rotation.x=t*.7;return}let i=Math.hypot(t,n);this.still+=e,this.talk=q(this.talk,+!!r.talk,6,e),this.aim=q(this.aim,+!!r.aiming,14,e),this.crouch=q(this.crouch,+!!r.crouch,9,e),this.recoil=q(this.recoil,0,13,e),this.phase+=e*(i>.2?3+i*1.35:1.4)*(r.swim?.7:1);let a=K(i/6.5,0,1),o=this.phase,s=t<-.3?-1:1,c=i>.2?y2(.35,.95,a):0,l=K(n/4,-1,1);if(this.legs.forEach((e,t)=>{let n=o+t*Math.PI,i=-(Math.sin(n)*c*s),a=Math.max(0,Math.cos(+n))*c*1.35+.04;r.air&&(i=t?-.7:.25,a=t?1:.5),r.swim&&(i=Math.sin(n*2)*.4+.3,a=.4),i-=this.crouch*1.05,a+=this.crouch*1.7,e.t.rotation.set(i*(1-Math.abs(l)*.4),0,-l*Math.sin(n)*.3),e.s.rotation.x=a}),i<.2&&!r.crouch&&!r.air){let e=Math.sin(this.still*.5)*.05;this.legs[0].t.rotation.z=-.05-e,this.legs[1].t.rotation.z=.05-e,this.pelvis.position.x=e*.45}else this.pelvis.position.x=0;let u=i>.2?Math.abs(Math.sin(o))*.05*(.4+a):Math.sin(o)*.006;this.pelvis.position.y=.95-this.crouch*.36-a*.03+u,this.pelvis.rotation.y=Math.sin(o)*c*.16,this.pelvis.rotation.z=Math.cos(o)*c*.045-l*.05;let d=r.pitch??0;this.torso.rotation.set(y2(a*.24*s,-d*.75,this.aim)+this.crouch*.18,-this.pelvis.rotation.y*1.9+this.aim*.12,-this.pelvis.rotation.z*1.3+Math.sin(this.still*.5)*.012),this.lookX=q(this.lookX,i<.3&&!this.talk?Math.sin(this.still*.37)*Math.sin(this.still*.23)*.5:0,3,e);let f=Math.sin(this.still*7.3)*.05+Math.sin(this.still*3.1)*.05;if(this.head.rotation.set(y2(-a*.15,-d*.25,this.aim)+f*this.talk,(this.lookX+Math.sin(this.still*2.2)*.08*this.talk)*(1-this.aim)-this.aim*.1,Math.sin(this.still*1.7)*.05*this.talk),!this.armed){for(let e of[0,1]){let t=e?1:-1,n=Math.sin(o+(e?0:Math.PI))*c,i=this.talk*(e?1:.55),s=this.still*(e?5.1:4.3),l=d8.set(t*(.27+.02*f8(this.o)),-.06+a*.12+Math.abs(n)*.05,.05+n*.32+a*.08);l.x+=(t*(.2+Math.sin(s)*.05)-l.x)*i,l.y+=(.24+Math.sin(s*1.3)*.08-l.y)*i,l.z+=(.32+Math.cos(s)*.05-l.z)*i,r.panic&&l.set(t*.2,.75,.12+Math.sin(o*2+e)*.06),this.reach(e,l)}return}let p=this.gunMount,m=this.aim,h=this.recoil,g=Math.sin(o)*.025*(c+.1)*(1-m);p.position.set(y2(-.12,-.115,m)+g,y2(.18,.44,m),y2(.24,this.twoHand?.23:.42,m)-h*.05),p.rotation.set(y2(.55,-d*.25,m)-h*.07,y2(.62,-this.aim*.12,m),0),p.updateMatrix(),this.reach(0,d8.set(0,-.02,-.01).applyMatrix4(p.matrix)),this.twoHand?this.reach(1,d8.set(.01,.01,.34).applyMatrix4(p.matrix)):m>.3?this.reach(1,d8.set(.03,-.03,.02).applyMatrix4(p.matrix)):this.reach(1,d8.set(.27,-.06,.06+Math.sin(o)*c*.28))}sit(){this.legs.forEach(e=>{e.t.rotation.x=-1.4,e.s.rotation.x=1.4}),this.reach(0,d8.set(-.14,.12,.36)),this.reach(1,d8.set(.14,.12,.36))}},d8=G(),f8=e=>e.bulk??1,Q=new class{ctx;out;noise;rotorG;musicG;next=0;step=0;tension=0;init(){if(this.ctx){this.ctx.state!==`running`&&this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}let e=this.ctx,t=e.createDynamicsCompressor();this.out=e.createGain(),this.out.gain.value=X.d.sound?.55:0,this.out.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.musicG=e.createGain(),this.musicG.gain.value=.28,this.musicG.connect(this.out);let r=e.createBufferSource(),i=e.createBiquadFilter(),a=e.createGain();r.buffer=this.noise,r.loop=!0,i.type=`lowpass`,i.frequency.value=260,a.gain.value=.05,r.connect(i).connect(a).connect(this.out),r.start()}setOn(e){X.d.sound=e,X.write(),this.ctx&&this.out.gain.setTargetAtTime(e?.55:0,this.ctx.currentTime,.05)}burst(e,t,n,r=`lowpass`,i=t*.3,a=.7){let o=this.ctx;if(!o)return;let s=o.currentTime,c=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain();c.buffer=this.noise,l.type=r,l.Q.value=a,l.frequency.setValueAtTime(t,s),l.frequency.exponentialRampToValueAtTime(Math.max(30,i),s+e),u.gain.setValueAtTime(n,s),u.gain.exponentialRampToValueAtTime(8e-4,s+e),c.connect(l).connect(u).connect(this.out),c.start(s,Math.random()),c.stop(s+e)}tone(e,t,n,r,i=`sine`,a=0,o){let s=this.ctx;if(!s)return;let c=s.currentTime+a,l=s.createOscillator(),u=s.createGain();l.type=i,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+n),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+.008),u.gain.exponentialRampToValueAtTime(8e-4,c+n),l.connect(u).connect(o??this.out),l.start(c),l.stop(c+n+.02)}shot(e,t=0){let n=1/(1+t*.07);if(!(n<.09)){if(e===`plasma`)this.tone(1500,240,.16,.22*n,`sawtooth`),this.tone(700,90,.2,.25*n,`square`);else if(e===`razzo`)this.burst(.7,900,.6*n,`bandpass`,180),this.tone(140,50,.3,.4*n);else if(e===`onda`)this.tone(320,32,.7,.8*n,`sawtooth`),this.burst(.6,2400,.35*n,`bandpass`,90,3);else{let t=e===`pallettoni`;this.burst(t?.32:.15,t?2400:4200,(t?.8:.42)*n,`lowpass`,260),this.tone(t?150:210,45,t?.2:.1,.5*n,`triangle`)}}}boom(e=0){let t=1/(1+e*.035);this.burst(1.3,1300,+t,`lowpass`,50),this.tone(95,26,.9,.9*t)}hit(){this.tone(1500,1150,.05,.13,`square`)}kill(){this.tone(900,1500,.1,.14,`triangle`)}hurt(){this.tone(180,85,.16,.3,`triangle`),this.burst(.1,900,.25)}reload(){this.burst(.05,3200,.25,`bandpass`,2500,4),setTimeout(()=>this.burst(.06,2300,.3,`bandpass`,1500,4),260)}empty(){this.burst(.03,4e3,.15,`highpass`)}click(){this.tone(520,740,.06,.13,`triangle`)}cash(){this.tone(1180,1180,.09,.14,`triangle`),this.tone(1570,1570,.18,.14,`triangle`,.08)}deny(){this.tone(200,140,.16,.16,`square`)}pickup(){this.tone(520,1040,.16,.18,`triangle`)}splash(){this.burst(.5,1800,.4,`bandpass`,400)}growl(e=1){this.tone(105*e,58*e,.7,.32,`sawtooth`),this.burst(.6,420*e,.35,`bandpass`,160,2)}hiss(){this.burst(.7,6500,.22,`highpass`,4200)}fanfare(){[262,330,392,523,659].forEach((e,t)=>{this.tone(e,e,.55,.16,`sawtooth`,t*.14),this.tone(e/2,e/2,.6,.16,`triangle`,t*.14)})}fail(){[220,196,165,110].forEach((e,t)=>this.tone(e,e*.98,.6,.17,`sawtooth`,t*.24))}impact(){this.tone(70,28,1.6,.8),this.burst(1.2,300,.4)}rotor(e){let t=this.ctx;if(t){if(!this.rotorG){if(e<=0)return;let n=t.createBufferSource(),r=t.createBiquadFilter(),i=t.createGain(),a=t.createOscillator(),o=t.createGain();this.rotorG=t.createGain(),this.rotorG.gain.value=0,n.buffer=this.noise,n.loop=!0,r.type=`lowpass`,r.frequency.value=420,a.frequency.value=13,o.gain.value=.5,i.gain.value=.5,a.connect(o).connect(i.gain),n.connect(r).connect(i).connect(this.rotorG).connect(this.out),n.start(),a.start()}this.rotorG.gain.setTargetAtTime(e*.55,t.currentTime,.2)}}eng;engine(e,t=0,n=0,r=0){let i=this.ctx;if(!i||!e&&!this.eng)return;if(!this.eng){let e=i.createGain(),t=i.createBiquadFilter(),n=i.createGain(),r=i.createBufferSource(),a=i.createBiquadFilter();t.type=`lowpass`,e.gain.value=n.gain.value=0;let o=[`sawtooth`,`square`].map(e=>{let n=i.createOscillator();return n.type=e,n.connect(t),n.start(),n});t.connect(e).connect(this.out),r.buffer=this.noise,r.loop=!0,a.type=`bandpass`,a.frequency.value=1500,a.Q.value=5,r.connect(a).connect(n).connect(this.out),r.start(),this.eng={g:e,o,f:t,sk:n}}let{g:a,o,f:s,sk:c}=this.eng,l=i.currentTime,u=Math.min(3,Math.floor(t*4)),d=.35+(t*4-u)*.5+u*.06;o[0].frequency.setTargetAtTime(38+d*85,l,.05),o[1].frequency.setTargetAtTime(19+d*42.5,l,.05),s.frequency.setTargetAtTime(220+d*500+n*500,l,.08),a.gain.setTargetAtTime(e?.07+n*.07:0,l,.08),c.gain.setTargetAtTime(e?Math.min(.32,r*.32):0,l,.05)}crash(e,t=0){let n=e/(1+t*.05);this.burst(.35,2600,.9*n,`lowpass`,200),this.burst(.5,5200,.35*n,`bandpass`,2400,3),this.tone(120,40,.25,.7*n,`triangle`)}horn(){for(let e of[392,494])this.tone(e,e,.4,.14,`sawtooth`)}door(){this.burst(.09,700,.6,`lowpass`,120)}voice(e){this.tone(150*e,130*e,.05,.05,`triangle`)}check(){this.tone(660,660,.09,.16,`triangle`),this.tone(990,990,.16,.16,`triangle`,.08)}music(e){let t=this.ctx;if(!t||!e||!X.d.sound)this.next=0;else for(this.next<t.currentTime&&(this.next=t.currentTime+.05);this.next<t.currentTime+.12;){let e=this.step++%64,n=this.next-t.currentTime,r=[41.2,41.2,36.7,49][Math.floor(e/16)];if(e%4==0&&this.tone(r*2,r*2,.32,.3,`triangle`,n,this.musicG),e%16==0)for(let e of[2,3,4.757])this.tone(r*e,r*e,3,.06,`sawtooth`,n,this.musicG);this.tension>.3&&(e%8==0&&this.tone(120,34,.24,.75,`sine`,n,this.musicG),e%2==0&&this.tone(r*(e%8==6?6:4),r*4,.1,.1,`square`,n,this.musicG),e%8==4&&this.tone(320,110,.12,.4,`triangle`,n,this.musicG)),this.next+=.135}}},p8=G(),m8=G();function h8(e,t,n,r){let i=n.r*r,a=e.x-n.pos.x,o=e.z-n.pos.z,s=t.x*t.x+t.z*t.z,c=a*t.x+o*t.z,l=a*a+o*o-i*i,u=n.pos.y-.05,d=n.pos.y+n.h*(n.crouched?.7:1.02),f=-1/0,p=1/0;if(s<1e-9){if(l>0)return null}else{let e=c*c-s*l;if(e<0)return null;let t=Math.sqrt(e);f=(-c-t)/s,p=(-c+t)/s}if(Math.abs(t.y)<1e-9){if(e.y<u||e.y>d)return null}else{let n=(u-e.y)/t.y,r=(d-e.y)/t.y;f=Math.max(f,Math.min(n,r)),p=Math.min(p,Math.max(n,r))}return p<Math.max(0,f)?null:Math.max(0,f)}var g8=class{g;team;pos=G();vel=G();r=.5;h=1.8;hp=100;maxHp=100;dead=!1;gone=!1;boss=!1;crouched=!1;bounty=0;name=``;tag=``;root=new fi;blip=!0;flying=!1;invulnerable=!1;hidden=!1;bumpT=0;constructor(e,t){this.g=e,this.team=t}center(e){return e.set(this.pos.x,this.pos.y+this.h*(this.crouched?.42:.68),this.pos.z)}hurt(e,t,n=!1){this.dead||(this.invulnerable?n&&this.g.ui.shielded():(this.hp-=e,n&&this.g.ui.hitMark(this.hp<=0),this.hp<=0&&(this.hp=0,this.dead=!0,this.onDeath(),this.g.killed(this,n))))}knock(e,t){}ray(e,t,n){return h8(e,t,this,n)}onDeath(){}},_8={fante:{hp:62,speed:4,dmg:5,rate:6.5,burst:4,pause:1.5,range:55,pref:22,acc:.42,gun:`fucile`,bounty:100,name:`Fante nemico`},corridore:{hp:44,speed:6.1,dmg:4,rate:7,burst:5,pause:1.1,range:26,pref:8,acc:.42,gun:`pistola`,bounty:120,name:`Incursore`},pesante:{hp:270,speed:2.7,dmg:5,rate:10,burst:14,pause:1.9,range:45,pref:15,acc:.34,gun:`fucile`,bounty:350,name:`Corazzato`},comandante:{hp:1900,speed:3.9,dmg:6,rate:9,burst:9,pause:1.3,range:60,pref:16,acc:.42,gun:`fucile`,bounty:5e3,name:`Comandante Ferro`},barone:{hp:2100,speed:3.4,dmg:24,rate:1.6,burst:2,pause:2.2,range:70,pref:18,acc:1,gun:`rpg`,bounty:4e3,name:`Il Barone`},alleato:{hp:170,speed:5.6,dmg:8,rate:7,burst:4,pause:1.3,range:60,pref:20,acc:.42,gun:`fucile`,bounty:0,name:`Soldato di Leonese`}},v8=class e extends g8{kind;hu;yaw=J(6.28);alert;target=null;see=!1;st;mul=1;passive=!1;roam=null;roamT=J(4);think=J(.3);burst=0;cd=J(.4,1.6);strafe=0;strafeT=0;aimPitch=0;tDead=0;push=G();slot;special=6;lastX=0;lastZ=0;stuck=0;riding=null;post=null;constructor(e,t,n,r,i=!0){super(e,t===`alleato`?`a`:`e`),this.kind=t,this.st=_8[t],this.hp=this.maxHp=this.st.hp,this.name=this.st.name,this.bounty=this.st.bounty,this.alert=i;let a=t===`alleato`?b2([e8.alleato,e8.alleato2]):e8[t];this.hu=new u8(a,this.st.gun),this.h=1.8*(a.scale??1),this.r=.4*(a.bulk??1),this.boss=t===`comandante`||t===`barone`,this.root=this.hu.root,this.pos.set(n,e.map.ground(n,r),r),this.slot=J(6.28),this.root.position.copy(this.pos)}choose(){let t=this.g,n=null,r=1e9,i=p8.set(this.pos.x,this.pos.y+(this.crouched?1.05:1.5),this.pos.z),a=!1,o=this.team===`e`?[t.player,...t.actors]:t.actors;for(let s of o){if(s.dead||s.gone||s.hidden||s.team===this.team||s.team===`n`||s===t.player.car)continue;let o=Y(s.pos,this.pos);if(s===t.player&&(o*=.75),this.team===`a`&&s instanceof e&&!s.alert&&(o+=25),o>this.st.range*1.15||a&&o>r)continue;let c=t.map.col.los(i,s.center(m8));(c&&!a||c===a&&o<r)&&(n=s,r=o,a=c)}this.target=n,this.see=a&&!!n}hurt(e,t,n=!1){this.passive||this.wake(),super.hurt(e,t,n),this.team===`e`&&!this.dead&&!this.boss&&(this.cd=Math.max(this.cd,.18))}wake(){if(!this.alert){this.alert=!0;for(let t of this.g.actors)t instanceof e&&t.team===this.team&&!t.alert&&Y(t.pos,this.pos)<22&&(t.alert=!0)}}knock(e,t){this.push.addScaledVector(e,this.boss?t*.15:this.kind===`pesante`?t*.4:t)}onDeath(){this.boss&&Q.boom(5)}update(t){let n=this.g,r=this.st,i=this.pos;if(this.dead){this.tDead+=t,this.hu.update(t,0,0,{dead:!0}),this.tDead>5&&(this.root.position.y-=t*.5),this.tDead>7&&(this.gone=!0);return}if(this.bumpT-=t,this.riding){let e=this.riding;i.set(e.pos.x,e.pos.y,e.pos.z),this.root.position.set(i.x,i.y+.15,i.z),(this.think-=t)<=0&&(this.think=.3,this.choose());let n=this.target;if(n&&this.see&&(this.cd-=t)<=0){let e=Y(i,n.pos);this.burst<=0&&(this.burst=Math.ceil(r.burst*J(.6,1.2))),this.root.rotation.y=Math.atan2(n.pos.x-i.x,n.pos.z-i.z),e<r.range&&this.fire(n,e),this.cd=--this.burst>0?1/r.rate:r.pause*J(1,1.8)}return}if(this.passive){this.hu.update(t,0,0),this.root.position.copy(i),this.root.rotation.y=this.yaw;return}(this.think-=t)<=0&&(this.think=J(.22,.34),this.choose(),!this.alert&&this.see&&this.target&&Y(i,this.target.pos)<34&&this.wake());let a=this.target,o=n.player.pos,s=a?Math.max(.01,Y(i,a.pos)):1e9,c=0,l=0,u=r.speed,d=!1;if((this.strafeT-=t)<=0&&(this.strafeT=J(.8,2.2),this.strafe=b2([-1,0,0,1])),this.team===`e`){if(this.alert){if(this.see&&a&&s<r.pref){let e=(a.pos.x-i.x)/s,t=(a.pos.z-i.z)/s,n=s<r.pref*.35?-.7:0;c=-t*this.strafe+e*n,l=e*this.strafe+t*n,u*=.55,d=this.strafe===0&&this.kind===`fante`&&s>9}else[c,l]=n.map.nav.dir(i.x,i.z)}else if(this.tag===`pattuglia`){if((this.roamT-=t)<=0){this.roamT=J(3,7);let e=G(i.x+J(-13,13),.8,i.z+J(-13,13));this.roam=n.map.nav.free(e.x,e.z)&&n.map.col.los(G(i.x,.8,i.z),e)?e:null}if(this.roam){let e=Y(this.roam,i);e>1&&(c=(this.roam.x-i.x)/e,l=(this.roam.z-i.z)/e,u*=.35)}}}else{let e=n.player.vehicle||this.post?0:1,r=this.slot+Math.sin(n.time*.15+this.slot)*.5,f=o.x+Math.cos(r)*4.2,p=o.z+Math.sin(r)*4.2,m=Y(i,o);if(e&&m>9)[c,l]=n.map.nav.dir(i.x,i.z),m>18&&(u*=1.3);else if(e&&m>2&&!this.see&&Math.hypot(f-i.x,p-i.z)>1.8){let e=Math.hypot(f-i.x,p-i.z);c=(f-i.x)/e,l=(p-i.z)/e,u*=.6}else this.see&&a&&(c=-(a.pos.z-i.z)/s*this.strafe,l=(a.pos.x-i.x)/s*this.strafe,u*=.4,d=this.strafe===0&&s>10);this.hp=Math.min(this.maxHp,this.hp+t*4)}if(this.post&&!this.see&&Y(i,this.post)>3){let e=Y(i,this.post);c=(this.post.x-i.x)/e,l=(this.post.z-i.z)/e,u*=.6}for(let t of n.actors){if(t===this||t.dead||!(t instanceof e))continue;let n=i.x-t.pos.x,r=i.z-t.pos.z,a=n*n+r*r;a<1.7&&a>.001&&(c+=n/a*.5,l+=r/a*.5)}let f=Math.hypot(c,l);if(f>1&&(c/=f,l/=f),this.crouched=d,this.vel.x=q(this.vel.x,c*u,9,t),this.vel.z=q(this.vel.z,l*u,9,t),i.x+=(this.vel.x+this.push.x)*t,i.z+=(this.vel.z+this.push.z)*t,this.push.multiplyScalar(Math.exp(-5*t)),n.map.col.resolve(i,this.r,this.h,.3),n.map.kind===`piscina`&&n.map.inWater(i.x,i.z)&&(Math.abs(i.z)/11>Math.abs(i.x)/21?i.z=Math.sign(i.z)*11.3:i.x=Math.sign(i.x)*21.3),i.x=K(i.x,-n.map.bx,n.map.bx),i.z=K(i.z,-n.map.bz,n.map.bz),i.y=q(i.y,n.map.ground(i.x,i.z),12,t),f>.5&&(this.stuck+=t,this.stuck>1.2)){if(Math.hypot(i.x-this.lastX,i.z-this.lastZ)<.35){let e=J(6.28);this.push.set(Math.cos(e)*6,0,Math.sin(e)*6)}this.lastX=i.x,this.lastZ=i.z,this.stuck=0}let p=this.alert&&this.see&&!!a&&s<r.range,m=p?Math.atan2(a.pos.x-i.x,a.pos.z-i.z):Math.hypot(this.vel.x,this.vel.z)>.5?Math.atan2(this.vel.x,this.vel.z):this.yaw;this.yaw=C2(this.yaw,m,10,t),p&&(a.center(m8),this.aimPitch=q(this.aimPitch,Math.atan2(m8.y-i.y-1.4,s),10,t),(this.cd-=t)<=0&&(this.burst<=0&&(this.burst=Math.ceil(r.burst*J(.6,1.2))),this.fire(a,s),this.cd=--this.burst>0?1/r.rate:r.pause*J(.7,1.4))),this.boss&&this.bossMoves(t,a,s);let h=Math.cos(this.yaw),g=Math.sin(this.yaw);this.hu.update(t,this.vel.x*g+this.vel.z*h,-this.vel.x*h+this.vel.z*g,{aiming:p||this.team===`e`&&this.alert&&s<40,pitch:this.aimPitch,crouch:d}),this.root.position.copy(i),this.root.rotation.y=this.yaw}fire(e,t){let n=this.g,r=this.st,i=this.hu.muzzle(G());this.hu.kick(.6);let a=this.pos.distanceTo(n.stage.cam.position);if(e.center(m8),this.kind===`barone`){let o=t/26,s=G(m8.x+e.vel.x*o*.7,e.pos.y+.5,m8.z+e.vel.z*o*.7).sub(i).normalize();n.shootProjectile(`razzo`,i,s,26,r.dmg*this.mul,3.6,this.team),Q.shot(`razzo`,a);return}let o=r.acc*K(1.15-t/r.range*.75,.15,1),s=Math.hypot(e.vel.x,e.vel.z);s>5.5?o*=.5:s>2.5&&(o*=.75),e.crouched&&(o*=.6),e===n.player&&(o*=n.player.vehicle||n.player.car?.5:.62);let c=Math.random()<o,l=G().copy(m8);c||l.add(p8.set(J(-1,1),J(-.5,.9),J(-1,1)).multiplyScalar(.6+t*.03));let u=l.clone().sub(i).normalize();if(!c){let e=n.map.col.ray(i.x,i.y,i.z,u.x,u.y,u.z,t+14);l.copy(i).addScaledVector(u,e),e<t+13&&Math.random()<.6&&n.fx.sparks(l,3)}n.fx.tracer(i,l,this.team===`e`?0xff7a50:0xffe09a,.018),n.fx.muzzle(i,0xffc070,.6),Q.shot(`colpo`,a+6),c&&(e.hurt(r.dmg*this.mul,this.pos),e!==n.player&&n.fx.sparks(l,3,0xffd0a0,2))}bossMoves(e,t,n){let r=this.g;if(!t||!this.alert||(this.special-=e)>0)return;let i=this.hp<this.maxHp*.5;if(this.special=i?4.5:7,n<9)r.fx.ring(G(this.pos.x,.4,this.pos.z),11,0xff8040,.6),r.fx.shake=.7,Q.shot(`onda`),Y(r.player.pos,this.pos)<10&&!r.player.vehicle&&!r.player.car&&(r.player.hurt(16*this.mul,this.pos),r.player.push.set(r.player.pos.x-this.pos.x,0,r.player.pos.z-this.pos.z).normalize().multiplyScalar(16));else{let e=this.hu.muzzle(G()),a=i?5:3;for(let i=0;i<a;i++){let a=G(t.pos.x+J(-3,3)*+!!i,.3,t.pos.z+J(-3,3)*+!!i).sub(e).normalize();a.y+=.02,r.later(i*.22,()=>{this.dead||(r.shootProjectile(`razzo`,this.hu.muzzle(G()),a.normalize(),24,18*this.mul,3.4,`e`),Q.shot(`razzo`,n))})}}}},y8={antiaerea:{hp:420,r:2.2,h:3.4,name:`Batteria antiaerea`,bounty:600,fire:2.1},radar:{hp:480,r:2.6,h:5.4,name:`Stazione radar`,bounty:600,fire:0},motovedetta:{hp:520,r:3.6,h:5,name:`Motovedetta`,bounty:700,fire:1.8},blindato:{hp:950,r:2.2,h:3,name:`Blindato nemico`,bounty:1e3,fire:2.6},generatore:{hp:320,r:1.4,h:2.3,name:`Generatore`,bounty:300,fire:0}},b8=new sp({color:855051,roughness:1}),x8=class extends g8{kind;head;cd=J(1,3);smokeT=0;path;box;range=130;constructor(e,t,n,r,i,a=0){super(e,`e`),this.kind=t;let o=y8[t];this.hp=this.maxHp=o.hp,this.r=o.r,this.h=o.h,this.name=o.name,this.bounty=o.bounty;let s=Cb(t);if(this.root=s.root,this.head=s.head,this.pos.set(n,r,i),this.root.position.copy(this.pos),this.root.rotation.y=a,this.path=n,t===`blindato`||t===`generatore`||t===`radar`){let o=Math.abs(Math.sin(a))>.7,s=t===`blindato`?6:t===`radar`?5:1.7,c=t===`generatore`?2.4:3;this.box=e.map.col.add(n,i,o?s:c,o?c:s,r,r+1.9),this.r=Math.max(this.r,s/2+.25),e.map.rebake()}}center(e){return e.set(this.pos.x,this.pos.y+(this.box?2.2:this.h*.5),this.pos.z)}onDeath(){this.g.fx.explosion(G(this.pos.x,this.pos.y+1,this.pos.z),7),Q.boom(this.pos.distanceTo(this.g.stage.cam.position)*.5),this.root.traverse(e=>{let t=e;t.isMesh&&(t.material=b8)}),this.head&&(this.head.rotation.z=.35,this.head.position.y-=.25)}update(e){let t=this.g;if(this.dead){(this.smokeT-=e)<=0&&(this.smokeT=.16,t.fx.smoke.emit(this.pos.x+J(-.6,.6),this.pos.y+1.6,this.pos.z+J(-.6,.6),.6,2.8,.2,.06,.06,.06,.5,1.2,3,1.4),Math.random()<.7&&t.fx.hot.emit(this.pos.x+J(-1,1),this.pos.y+1,this.pos.z+J(-1,1),0,1.6,0,2,.8,.2,.8,1.1,.6)),this.kind===`motovedetta`&&this.pos.y>-4&&(this.pos.y-=e*.4,this.root.rotation.z+=e*.06,this.root.position.y=this.pos.y);return}if(this.kind===`motovedetta`){let n=t.time*.12+this.path,r=this.path+Math.sin(n)*26;this.vel.x=Math.cos(n)*3.1,this.pos.x=r,this.root.position.set(r,this.pos.y+Math.sin(t.time*1.2)*.15,this.pos.z),this.root.rotation.y=C2(this.root.rotation.y,this.vel.x>0?Math.PI/2:-Math.PI/2,1,e)}if(this.kind===`radar`&&this.head){this.head.rotation.y+=e*.9;return}let n=y8[this.kind];if(!n.fire||!this.head)return;let r=t.player,i=this.pos.distanceTo(r.pos);if(i>this.range||r.dead||this.kind!==`blindato`&&(!r.vehicle||r.vehicle.altitude<6)||(this.head.rotation.y=C2(this.head.rotation.y,Math.atan2(r.pos.x-this.pos.x,r.pos.z-this.pos.z)-this.root.rotation.y,2.5,e),(this.cd-=e)>0))return;this.cd=n.fire*J(.8,1.3);let a=G(this.pos.x,this.pos.y+this.h,this.pos.z);if(r.center(m8),!t.map.col.los(a,m8))return;let o=this.kind===`blindato`?1:3,s=this.kind===`blindato`?38:48;for(let e=0;e<o;e++)t.later(e*.16,()=>{if(this.dead)return;let e=i/s,n=G(r.pos.x+r.vel.x*e*.8,r.pos.y+(r.vehicle?1.8:.4)+r.vel.y*e*.6,r.pos.z+r.vel.z*e*.8).add(p8.set(J(-1,1),J(-1,1),J(-1,1)).multiplyScalar(.4+i*.022)).sub(a).normalize(),o=a.clone().addScaledVector(n,2.4);t.shootProjectile(`cannone`,o,n,s,this.kind===`blindato`?20:11,this.kind===`blindato`?3.4:2.6,`e`),t.fx.muzzle(o,0xffa050,2.2),Q.shot(`pallettoni`,i*.6)})}release(){this.box&&this.g.map.col.remove(this.box)}},S8=class extends g8{m;yaw=0;cd=3;burst=0;ph=J(6.28);fall=0;constructor(e,t,n,r){super(e,`e`),this.m=Sb(!0),this.root=this.m.root,this.pos.set(t,n,r),this.hp=this.maxHp=420,this.r=2.6,this.h=3.8,this.name=`Elicottero nemico`,this.bounty=900,this.flying=!0}center(e){return e.set(this.pos.x,this.pos.y+1.9,this.pos.z)}update(e){let t=this.g;if(this.m.rotor.rotation.y+=e*26,this.m.tail.rotation.x+=e*30,this.dead)this.fall+=e*14,this.pos.y-=this.fall*e,this.yaw+=e*5,this.pos.addScaledVector(this.vel,e*.5),t.fx.trail(this.pos,0xff7020),(this.pos.y<1||this.pos.y<t.map.col.top(this.pos.x,this.pos.z,this.pos.y+1))&&(t.fx.explosion(this.pos,7),Q.boom(20),this.gone=!0);else{let n=t.player,r=t.time*.22+this.ph,i=n.pos.x+Math.cos(r)*40,a=n.pos.z+Math.sin(r)*40,o=K(n.pos.y+4,38,62);if(this.vel.x=q(this.vel.x,K((i-this.pos.x)*.6,-17,17),1.2,e),this.vel.y=q(this.vel.y,K((o-this.pos.y)*.6,-8,8),1.2,e),this.vel.z=q(this.vel.z,K((a-this.pos.z)*.6,-17,17),1.2,e),this.pos.addScaledVector(this.vel,e),this.yaw=C2(this.yaw,Math.atan2(n.pos.x-this.pos.x,n.pos.z-this.pos.z),2,e),(this.cd-=e)<=0){this.burst<=0&&(this.burst=7),this.cd=--this.burst>0?.13:J(2,3.4);let e=G(this.pos.x,this.pos.y+.9,this.pos.z);n.center(m8);let r=e.distanceTo(m8),i=Math.random()<.3;r<120&&t.map.col.los(e,m8)&&(i||m8.add(p8.set(J(-4,4),J(-3,3),J(-4,4))),t.fx.tracer(e,m8,0xff6040,.05),Q.shot(`colpo`,r*.5),i&&n.hurt(6,this.pos))}}this.root.position.copy(this.pos),this.root.rotation.set(.12,this.yaw,K(this.vel.x*.01,-.25,.25),`YXZ`)}},C8=class e extends g8{kind;color;spec;yaw;driver=`nessuno`;boxes=null;steer=0;speed=0;slip=0;keep=!1;marked=!1;sealed=!1;burn=-1;bumpCd=0;path=[];nodes=[];from=null;cruise=9;roam=!1;lawful=!0;arrived=!1;wait=0;bold=0;back=0;jam=0;yawV=0;tilt=new fi;rig=null;roll=0;nod=0;spin=0;lastBy=!1;wreckT=0;skidT=0;constructor(e,t,n,r,i,a){super(e,`n`),this.kind=t,this.color=a,this.spec=E4[t],this.name=this.spec.name,this.hp=this.maxHp=this.spec.hp,this.yaw=i,this.r=this.spec.W*.62,this.h=this.spec.H,this.blip=!1,this.pos.set(n,e.map.ground(n,r),r),this.root.add(this.tilt),this.tilt.add(a3(t,a)),this.sync()}park(){let{L:e,W:t,H:n}=this.spec,r=Math.abs(Math.sin(this.yaw))>.7,{x:i,z:a}=this.pos,o=this.g.map.col;this.boxes=[o.add(i,a,r?e:t,r?t:e,0,n*.72),o.add(i,a,r?e*.52:t-.3,r?t-.3:e*.52,0,n)];for(let e of this.boxes)e.car=!0;return this}wake(){if(this.boxes){for(let e of this.boxes)this.g.map.col.remove(e);this.boxes=null}if(!(this.rig||this.dead)){this.rig=o3(this.kind,this.color),this.tilt.clear(),this.tilt.add(this.rig.body);for(let e of this.rig.wheels)this.root.add(e.pivot)}}get moving(){return!this.boxes&&!this.dead&&(this.driver!==`nessuno`||Math.abs(this.speed)>.05||Math.hypot(this.vel.x,this.vel.z)>.05)}center(e){return e.set(this.pos.x,this.pos.y+this.h*.6,this.pos.z)}ray(e,t,n){let r=Math.sin(this.yaw),i=Math.cos(this.yaw),a=e.x-this.pos.x,o=e.z-this.pos.z,s=e.y-this.pos.y,c=(n-1)*.3+.03,l=0,u=1e9;for(let[e,n,d,f]of[[a*r+o*i,t.x*r+t.z*i,-this.spec.L/2-c,this.spec.L/2+c],[-a*i+o*r,-t.x*i+t.z*r,-this.spec.W/2-c,this.spec.W/2+c],[s,t.y,.1,this.h+c]]){if(Math.abs(n)<1e-9){if(e<d||e>f)return null;continue}let t=(d-e)/n,r=(f-e)/n;l=Math.max(l,Math.min(t,r)),u=Math.min(u,Math.max(t,r))}return u<l?null:l}hurt(e,t,n=!1){this.dead||this.invulnerable||(this.hp=Math.max(0,this.hp-e),n&&(this.lastBy=!0,this.g.ui.hitMark(!1)),this.hp<=0&&this.burn<0&&(this.burn=this.team===`e`?.05:4))}knock(e,t){this.dead||t<3||(this.wake(),this.vel.addScaledVector(e,t*.35),this.yawV+=J(-.8,.8))}explode(){let e=this.g,t=G(this.pos.x,this.pos.y+.7,this.pos.z);this.wake(),e.player.car===this&&e.player.ejected(this),e.ride(this,!1);for(let t of e.actors)t.team===`e`&&t.riding===this&&(t.gone=!0);this.dead=!0,this.driver=`nessuno`,this.root.traverse(e=>{let t=e;t.isMesh&&(t.material=b8)}),e.explode(t,6,105,`n`,this.lastBy),e.killed(this,this.lastBy)}goTo(e){this.setNodes(x4(this.pos,e))}setNodes(e){for(this.wake(),this.driver=`ia`,this.nodes=e,this.path=S4(e),this.from=null,this.arrived=!1;this.path.length>1&&this.ahead(this.path[0])<1;)this.from=this.path.shift()}wander(e,t){let n=[this.pos.clone().setY(0),t],r=Math.abs(e.x-t.x)<1?`x`:`z`;n[0][r]=t[r],n.push(C4(e,t)),this.roam=!0,this.setNodes(n)}ahead(e){return(e.x-this.pos.x)*Math.sin(this.yaw)+(e.z-this.pos.z)*Math.cos(this.yaw)}blockedAhead(t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw),i=this.spec.L/2,a=(e,a)=>{let o=e.x-this.pos.x,s=e.z-this.pos.z,c=o*n+s*r-i;return c>-.5&&c<t+a&&Math.abs(-o*r+s*n)<this.spec.W/2+a*.7};for(let t of this.g.actors)if(!(t===this||t.gone||t.hidden)&&(t instanceof e?a(t.pos,t.boxes?.9:1.6):!t.dead&&!t.flying&&a(t.pos,.9)))return!0;let o=this.g.player;return!o.car&&!o.vehicle&&a(o.pos,1)}pilot(e){let t=this.g;if(this.back>0)return this.back-=e,[-.8,this.jam%2?.7:-.7,!1];let n=this.path[0];if(!n)return this.arrived=!0,[this.speed>.5?-1:0,0,this.speed<1];let r=Math.hypot(n.x-this.pos.x,n.z-this.pos.z),i=this.ahead(n),a=this.cruise;if(n.node&&this.lawful){let e=Math.abs(n.node.x-n.x)<Math.abs(n.node.z-n.z);!T4(t.time,e)&&r<16&&r>3.4&&(a=Math.min(a,Math.max(0,(r-5)*.8)))}if(r<3.2||i<0&&r<9){if(this.from=this.path.shift(),this.roam&&this.path.length<3){let e=this.nodes,t=C4(e[e.length-2],e[e.length-1]),n=S4([e[e.length-2],e[e.length-1],t]);this.path=[...this.path.slice(0,-1),...n.slice(1)],this.nodes=[e[e.length-1],t]}if(!(n=this.path[0]))return[0,0,!1]}let o=n.x,s=n.z,c=5+Math.abs(this.speed)*.35;if(this.from){let e=n.x-this.from.x,t=n.z-this.from.z,i=Math.hypot(e,t)||1,a=K(((this.pos.x-this.from.x)*e+(this.pos.z-this.from.z)*t)/i+c,0,i);if(o=this.from.x+e/i*a,s=this.from.z+t/i*a,i-a<.1&&this.path[1]){let e=this.path[1],t=e.x-n.x,i=e.z-n.z,a=Math.hypot(t,i)||1,l=K(c-r,0,a);o+=t/a*l,s+=i/a*l}}let l=S2(this.yaw,Math.atan2(o-this.pos.x,s-this.pos.z)),u=this.path[1];return u?Math.abs(S2(Math.atan2(n.x-this.pos.x,n.z-this.pos.z),Math.atan2(u.x-n.x,u.z-n.z)))>.4&&(a=Math.min(a,6.5+Math.max(0,r-4)*.55)):this.roam||(a=Math.min(a,2+r*.8)),Math.abs(l)>.5&&(a=Math.min(a,7)),this.bold-=e,this.bold<=0&&this.team!==`e`&&this.blockedAhead(2.5+Math.max(0,this.speed)*.75)&&(a=0),Math.abs(this.speed)<.6&&(a>1||this.bold<=0)?this.wait+=e:this.wait=Math.max(0,this.wait-e*2),this.wait>(a>1?1.6:9)&&(a>1&&(this.back=1.1,this.jam++),this.bold=2.5,this.wait=0),[K((a-this.speed)*.5,this.speed>.3?-1:0,1),K(-l*2.1,-1,1),!1]}drive(e,t,n,r){let{spec:i,vel:a,pos:o,g:s}=this,c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=a.x*c+a.z*l,d=-a.x*l+a.z*c,f=u;t>0?u+=(u<-.5?24:i.acc*(1-Math.min(1,u/i.max)))*t*e:t<0&&(u+=(u>.5?24:9*(1-Math.min(1,-u/9)))*t*e);let p=(r?9:t?.4:3)*e;u=Math.abs(u)<=p&&!t?0:u-Math.sign(u)*p,d*=Math.exp(-(r?1.5:i.grip)*e),this.slip=Math.abs(d),this.steer=q(this.steer,n,9,e);let m=Math.abs(u),h=this.steer*(.62/(1+m*.028)),g=Math.min(2.3,23/Math.max(1,m)),_=K(u*Math.tan(h)/2.7,-g,g)*(r?1.55:1);if(this.yawV=q(this.yawV,0,5,e),this.yaw-=(_+this.yawV)*e,a.x=c*u-l*d,a.z=l*u+c*d,o.x+=a.x*e,o.z+=a.z*e,this.speed=u,this.nod=q(this.nod,K((f-u)/Math.max(e,.004)/420,-.045,.06),6,e),this.roll=q(this.roll,K(-_*u*.0042,-.09,.09),6,e),this.spin+=u/i.wr*e,this.walls(),o.y=q(o.y,s.map.ground(o.x,o.z),12,e),(this.slip>3.2||r&&m>5)&&(this.skidT-=e)<=0){this.skidT=.035;let e=this.driver===`giocatore`;for(let t of[-1,1]){let n=o.x+Math.sin(this.yaw)*i.zr-Math.cos(this.yaw)*t*i.W*.4,r=o.z+Math.cos(this.yaw)*i.zr+Math.sin(this.yaw)*t*i.W*.4;s.fx.skid(n,o.y+.02,r,Math.atan2(a.x,a.z)),(e||Math.random()<.3)&&s.fx.smoke.emit(n,.25,r,J(-.6,.6),.7,J(-.6,.6),.62,.6,.58,.2,.4,.7,1.8)}}}walls(){let{spec:e,pos:t,g:n}=this,r=e.W*.47;for(let i of[.36,0,-.36]){let a=Math.sin(this.yaw),o=Math.cos(this.yaw),s=i*e.L,c=G(t.x+a*s,t.y,t.z+o*s),l=c.x,u=c.z,d=n.map.col.resolve(c,r,1.3,.34,!0),f=n.map.bx,p=n.map.bz;if(Math.abs(c.x)>f-.6&&(c.x=Math.sign(c.x)*(f-.6),d=!0),Math.abs(c.z)>p-.6&&(c.z=Math.sign(c.z)*(p-.6),d=!0),!d)continue;let m=c.x-l,h=c.z-u,g=Math.hypot(m,h);g<1e-5||(t.x+=m,t.z+=h,this.impulse(m/g,h/g,s,1.28,c))}}impulse(e,t,n,r,i){let a=this.vel.x*e+this.vel.z*t;if(a>=0)return;this.vel.x-=e*a*r,this.vel.z-=t*a*r;let o=Math.cos(this.yaw),s=Math.sin(this.yaw);this.yawV+=K((-e*o+t*s)*n*-a*.09,-1.8,1.8),this.crash(-a,i)}crash(e,t){if(e<3.5||this.bumpCd>0)return;this.bumpCd=.25;let n=this.g,r=this.driver===`giocatore`;this.hurt((e-3)*(r?2.2:3.4)*(this.spec.hp>500?.5:1));let i=G(t.x,this.pos.y+.6,t.z);n.fx.sparks(i,Math.min(18,4+e),0xffc070,5),n.fx.dust(i,3),Q.crash(Math.min(1,e/18),this.pos.distanceTo(n.stage.cam.position)),r&&(n.fx.shake=Math.max(n.fx.shake,Math.min(.75,e*.035)))}static collide(e,t){let n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z;if(n*n+r*r>33)return;let i=0,a=0,o=0,s=0,c=0,l=(e.spec.W+t.spec.W)*.47;for(let n of[.36,0,-.36])for(let r of[.36,0,-.36]){let u=n*e.spec.L,d=r*t.spec.L,f=t.pos.x+Math.sin(t.yaw)*d-e.pos.x-Math.sin(e.yaw)*u,p=t.pos.z+Math.cos(t.yaw)*d-e.pos.z-Math.cos(e.yaw)*u,m=Math.hypot(f,p)||.01;l-m>i&&(i=l-m,a=f/m,o=p/m,s=u,c=d)}if(!i)return;let u=(e.vel.x-t.vel.x)*a+(e.vel.z-t.vel.z)*o;!t.dead&&(u>1.2||!t.boxes)&&t.wake(),!e.dead&&(u>1.2||!e.boxes)&&e.wake();let d=e.dead||e.boxes,f=t.dead||t.boxes,p=f?1:d?0:.5;if(e.pos.x-=a*i*p,e.pos.z-=o*i*p,t.pos.x+=a*i*(1-p),t.pos.z+=o*i*(1-p),u<=0)return;let m=G(e.pos.x+Math.sin(e.yaw)*s+a*l*.5,0,e.pos.z+Math.cos(e.yaw)*s+o*l*.5),h=u*(d||f?1.2:.68);for(let[n,r,i,l]of[[e,-1,s,d],[t,1,c,f]])l||(n.vel.x+=a*h*r,n.vel.z+=o*h*r,n.yawV+=K((-a*Math.cos(n.yaw)+o*Math.sin(n.yaw))*i*h*r*.1,-2,2),u>6&&(e.driver===`giocatore`||t.driver===`giocatore`)&&(n.lastBy=!0),n.crash(u*.8,m))}push(e,t){if(this.boxes)return 0;let n=e.x-this.pos.x,r=e.z-this.pos.z;if(n*n+r*r>14||e.y>this.pos.y+this.h)return 0;let i=Math.sin(this.yaw),a=Math.cos(this.yaw),o=n*i+r*a,s=-n*a+r*i,c=this.spec.L/2+t-Math.abs(o),l=this.spec.W/2+t-Math.abs(s);if(c<=0||l<=0)return 0;let u=this.vel.x*n+this.vel.z*r>0?Math.hypot(this.vel.x,this.vel.z):0;if(l<c){let t=l*Math.sign(s||1);e.x-=a*t,e.z+=i*t}else{let t=c*Math.sign(o||1);e.x+=i*t,e.z+=a*t}return Math.max(.01,u)}update(e){let t=this.g;if(this.bumpCd-=e,this.dead)this.wreckT+=e,this.wreckT<14&&Math.random()<e*9&&(t.fx.smoke.emit(this.pos.x+J(-.6,.6),this.pos.y+1,this.pos.z+J(-.6,.6),.5,2.4,.2,.07,.07,.07,.5,.8,2.4,1.2),this.wreckT<8&&t.fx.hot.emit(this.pos.x+J(-.8,.8),this.pos.y+.6,this.pos.z+J(-1,1),0,1.5,0,2,.8,.2,.8,.9,.5)),this.wreckT>25&&(this.gone=!0);else{if(this.burn>=0){if(this.burn-=e,Math.random()<e*30&&t.fx.hot.emit(this.pos.x+Math.sin(this.yaw)*1.5+J(-.4,.4),this.pos.y+1,this.pos.z+Math.cos(this.yaw)*1.5+J(-.4,.4),0,2,0,2,.9,.2,.9,.7,.45),this.burn<0){this.explode();return}}else if(this.hp<this.maxHp*.35&&Math.random()<e*12){let e=this.hp<this.maxHp*.18?.08:.4;t.fx.smoke.emit(this.pos.x+Math.sin(this.yaw)*1.6,this.pos.y+1,this.pos.z+Math.cos(this.yaw)*1.6,0,1.4,0,e,e,e,.4,.35,1.3,1)}if(this.driver===`ia`){let[t,n,r]=this.pilot(e);this.drive(e,t,n,r)}else if(this.driver===`nessuno`){if(!this.moving)return;this.drive(e,0,0,!0)}this.sync()}}sync(){if(this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,this.tilt.rotation.set(this.nod,0,this.roll),this.rig)for(let e of this.rig.wheels)e.spin.rotation.x=this.spin,e.front&&(e.pivot.rotation.y=-this.steer*.5)}},w8=[e8.civile1,e8.civile2,e8.civile3,e8.civile4],T8=[];for(let e of[-87,-29,29,87])for(let t of[-87,-29,29,87])e===-87&&t===-87||e===87&&t===-87||e===29&&t===87||T8.push([e,t]);var E8=[`Ehi! La mia macchina!`,`Al ladro! …ah, sei Leonardo. Prego, prego!`,`Trattala bene, è di mia nonna!`,`Ma l'ho appena lavata!`],ex=class extends g8{shaken;hu=new u8(b2(w8));yaw=J(6.28);k=0;dir=Math.random()>.5?1:-1;block;fear=0;hop=G();look=0;constructor(e,t,n,r=!1){super(e,`n`),this.shaken=r,this.name=`Passante`,this.blip=!1,this.r=.35,this.root=this.hu.root,this.pos.set(t,e.map.ground(t,n),n),this.block=T8.reduce((e,r)=>Math.hypot(r[0]-t,r[1]-n)<Math.hypot(e[0]-t,e[1]-n)?r:e),this.k=Math.floor(J(4)),r&&(this.fear=7),this.root.position.copy(this.pos)}static spot(e,t){for(let n=0;n<10;n++){let[n,r]=b2(T8),i=J(-18,18),a=Math.random()>.5?19.4:-19.4,o=Math.random()>.5?G(n+i,0,r+a):G(n+a,0,r+i),s=Y(o,t);if(s>28&&s<72&&e.map.nav.free(o.x,o.z))return o}return null}static complaint=()=>b2(E8);hurt(){this.fear=Math.max(this.fear,5)}scare(){this.fear<=0&&(this.fear=J(4,7),this.dir*=Math.random()>.5?1:-1)}update(e){let t=this.g,n=this.pos;if(this.fear-=e,Y(n,t.player.pos)>95){this.gone=!0;return}if((this.look-=e)<=0){this.look=.12;for(let e of t.cars){let t=Math.hypot(e.vel.x,e.vel.z);if(t<5)continue;let r=n.x-e.pos.x,i=n.z-e.pos.z,a=Math.hypot(r,i),o=(r*e.vel.x+i*e.vel.z)/t;if(a>3+t*.7||o<0)continue;let s=(r*e.vel.z-i*e.vel.x)/t;if(Math.abs(s)>2.6)continue;let c=Math.sign(s||1);this.hop.set(e.vel.z/t*c*7.5,0,-e.vel.x/t*c*7.5),this.fear=Math.max(this.fear,3);break}}let[r,i]=this.block,a=19.4,o=[[a,a],[-19.4,a],[-19.4,-19.4],[a,-19.4]][this.k],s=r+o[0],c=i+o[1],l=Math.hypot(s-n.x,c-n.z)||1;l<1.4&&(this.k=(this.k+this.dir+4)%4);let u=this.fear>0?5.4:1.35;this.vel.set((s-n.x)/l*u+this.hop.x,0,(c-n.z)/l*u+this.hop.z),this.hop.multiplyScalar(Math.exp(-3.4*e)),n.x+=this.vel.x*e,n.z+=this.vel.z*e;let d=n.x,f=n.z;t.map.col.resolve(n,this.r,1.7,.3)&&Math.hypot(n.x-d,n.z-f)>u*e*.6&&(n.x+=(c-n.z)/l*u*e,n.z-=(s-n.x)/l*u*e),n.y=t.map.ground(n.x,n.z);let p=Math.atan2(this.vel.x,this.vel.z);this.yaw=C2(this.yaw,p,8,e),this.hu.update(e,Math.hypot(this.vel.x,this.vel.z)*Math.cos(S2(this.yaw,p)),0,{panic:this.fear>0}),this.root.position.copy(n),this.root.rotation.y=this.yaw}},tx={leo:{name:`Leonardo`,fit:e8.leonardo,color:`#f0a63a`,voce:1},tano:{name:`Zio Tano`,fit:e8.tano,color:`#c9c4b6`,voce:.7},nico:{name:`Nico`,fit:e8.nico,color:`#ff8f70`,voce:1.35},mara:{name:`Mara`,fit:e8.mara,color:`#7fc4e8`,voce:1.7},rocco:{name:`Rocco`,fit:e8.rocco,color:`#a6d584`,voce:.6},ferro:{name:`Comandante Ferro`,fit:e8.comandante,color:`#ff6a55`,voce:.65},barone:{name:`Il Barone`,fit:e8.barone,color:`#e6c15a`,voce:.8},conta:{name:`Il Contabile`,fit:e8.contabile,color:`#9fc7b0`,voce:1.2}},nx=new Map;function rx(e,t){let n=nx.get(t);if(n)return n;let r=e.stage.renderer,i=new xi,a=new u8(tx[t].fit),o=tx[t].fit.scale??1;a.update(.5,0,0),a.root.rotation.y=-.38;let s=new Cm(0xffdcb0,3.4),c=new Cm(8366296,4),l=new im(0xb8c4d4,4864560,1.5);s.position.set(-1.2,1.4,2),c.position.set(1.6,1.2,-1.6),i.add(a.root,s,c,l),i.background=new U(1843236);let u=new gm(24,1,.1,10);u.position.set(0,1.68*o,1.55*o),u.lookAt(0,1.66*o,0);let d=new or(176,176,{type:g,samples:4}),f=new Uint16Array(123904);r.setRenderTarget(d),r.render(i,u),r.readRenderTargetPixels(d,0,0,176,176,f),r.setRenderTarget(null),d.dispose();let p=document.createElement(`canvas`);p.width=p.height=176;let m=p.getContext(`2d`),h=m.createImageData(176,176);for(let e=0;e<176;e++)for(let t=0;t<176;t++){let n=(e*176+t)*4,r=((175-e)*176+t)*4;for(let e=0;e<3;e++){let t=gh.fromHalfFloat(f[n+e]);h.data[r+e]=255*K(t/(t*.55+.55),0,1)**.4545}h.data[r+3]=255}m.putImageData(h,0,0);let _=p.toDataURL(`image/jpeg`,.86);return nx.set(t,_),_}var ix=e=>Object.keys(tx).find(t=>tx[t].name===e),ax=class{g;s;done=!1;people=new Map;i=-1;t=0;shown=0;side=1;from=G();to=G();look=G();fov=32;hid=[];blip=0;constructor(e,t){this.g=e,this.s=t;let n=e.map.ground(t.at.x,t.at.z);this.put(`leo`,G(t.at.x,n,t.at.z),t.yaw);let r=t.cast.length;t.cast.forEach((e,i)=>{let a=t.yaw+(i-(r-1)/2)*.72,o=1.95+(r>2?.35:0);this.put(e,G(t.at.x+Math.sin(a)*o,n,t.at.z+Math.cos(a)*o),a+Math.PI)});for(let n of[e.player.root,...e.actors.filter(e=>Math.hypot(e.pos.x-t.at.x,e.pos.z-t.at.z)<11).map(e=>e.root)])n.visible&&(n.visible=!1,this.hid.push(n));e.fx.marker(null),e.input.clear(),e.ui.talking(!0),Q.engine(!1),Q.rotor(0),this.next()}put(e,t,n){let r=new u8(tx[e].fit);r.root.position.copy(t),r.root.rotation.y=n,this.g.stage.scene.add(r.root),this.people.set(e,{h:r,pos:t,yaw:n})}next(){this.i++,this.t=this.shown=0;let e=this.s.lines[this.i];if(!e){this.end();return}let[t,n,r]=e,i=this.people.has(t);this.g.ui.talk(tx[t].name+(i?``:` · al telefono`),rx(this.g,t),tx[t].color,n,this.i,this.s.lines.length),this.frame(i?t:`leo`,r??(this.i===0?`largo`:`primo`))}frame(e,t){let n=this.people.get(e),r=tx[e].fit.scale??1;if(this.side*=-1,t===`primo`){let e=n.yaw+this.side*.5,t=G(n.pos.x,n.pos.y+1.62*r,n.pos.z);this.from.set(t.x+Math.sin(e)*1.75,t.y+.04,t.z+Math.cos(e)*1.75);let i=e-this.side*.09;this.to.set(t.x+Math.sin(i)*1.5,t.y-.02,t.z+Math.cos(i)*1.5),this.look.copy(t).setY(t.y+.02),this.fov=42}else{let e=G(this.s.at.x+Math.sin(this.s.yaw),n.pos.y+1.15,this.s.at.z+Math.cos(this.s.yaw)),r=t===`alto`,i=this.s.yaw+Math.PI/2+this.side*.25,a=r?9:4.7;this.from.set(e.x+Math.sin(i)*a,e.y+(r?5:.5),e.z+Math.cos(i)*a);let o=i-this.side*.18;this.to.set(e.x+Math.sin(o)*(a-.7),e.y+(r?3.6:.35),e.z+Math.cos(o)*(a-.7)),this.look.copy(e),this.fov=r?42:38}for(let e of[this.from,this.to]){let t=e.clone().sub(this.look),n=t.length();t.divideScalar(n);let r=this.g.map.col.ray(this.look.x,this.look.y,this.look.z,t.x,t.y,t.z,n+.2,!0)-.2;r<n&&e.copy(this.look).addScaledVector(t,Math.max(.7,r))}}end(){if(!this.done){this.done=!0;for(let e of this.people.values())this.g.stage.scene.remove(e.h.root);for(let e of this.hid)e.visible=!0;this.g.ui.talking(!1),this.g.input.clear()}}update(e){let{g:t}=this,n=t.input,r=t.stage.cam;if(this.t+=e,n.hit(`Escape`)){this.end();return}let i=this.s.lines[this.i],a=i[1],o=Math.floor(this.t*42);o>this.shown&&(this.shown=Math.min(a.length,o),t.ui.talkText(this.shown),this.shown<a.length&&this.shown>this.blip+2&&Q.voice(tx[i[0]].voce),this.blip=this.shown);let s=this.t>.2&&(n.hit(`Space`)||n.hit(`Enter`)||n.click(0));if(s&&this.shown<a.length)this.t=Math.max(this.t,a.length/42+.01),this.shown=a.length,t.ui.talkText(this.shown);else if((s||this.t>a.length*.075+4)&&(Q.click(),this.next(),this.done))return;let c=1-Math.exp(-this.t*.35);r.position.lerpVectors(this.from,this.to,c),r.lookAt(this.look.x,this.look.y,this.look.z),r.fov=t.stage.fit(this.fov),r.updateProjectionMatrix();let l=this.s.lines[this.i][0];for(let[t,n]of this.people){let r=t===l&&this.shown<this.s.lines[this.i][1].length;n.h.update(e,0,0,{talk:r}),n.h.root.rotation.y=q(n.h.root.rotation.y,n.yaw,4,e)}t.stage.update(e,this.s.at,t.map),t.fx.update(e,r),t.fx.shade([...this.people.values()].map(e=>({x:e.pos.x,y:e.pos.y,z:e.pos.z,w:1,l:1,yaw:0}))),t.stage.grade.uniforms.hurt.value=0}},ox=class{g;m=Sb(!1);pos=G();vel=G();yaw=Math.PI;power=0;landed=!0;hp=420;maxHp=420;rockets=8;pitch=0;roll=0;gunCd=0;rkCd=0;side=1;pilot=new u8(e8.leonardo,`pistola`);constructor(e,t,n,r){this.g=e,this.pos.set(t,n,r),this.pilot.sit(),this.pilot.gunMount.visible=!1,this.pilot.root.position.set(-.35,.95,.85),this.pilot.root.visible=!1,this.m.root.add(this.pilot.root),this.sync()}board(e){this.pilot.root.visible=e}surface(){let{map:e}=this.g,{x:t,z:n,y:r}=this.pos,i=e.kind===`citta`&&(Math.abs(t)>130||Math.abs(n)>130);return Math.max(i?-1.2:e.ground(t,n),e.col.top(t,n,r+.6,1))}get altitude(){return this.pos.y-this.surface()}sync(){this.m.root.position.copy(this.pos),this.m.root.rotation.set(this.pitch,this.yaw,this.roll,`YXZ`),this.m.rotor.rotation.y+=this.power*.5,this.m.tail.rotation.x+=this.power*.6,this.m.rotor.getObjectByName(`blur`).visible=this.power>.5}update(e,t){let n=this.g,r=n.input,i=this.pos;if(this.power=q(this.power,+!!t,t?1.6:.6,e),!t)this.landed||(this.vel.y=q(this.vel.y,-5,1,e),i.y+=this.vel.y*e);else{let t=n.player.yaw,a=Math.sin(t),o=Math.cos(t),s=r.fwd,c=r.side,l=+r.key(`KeyE`)-r.key(`KeyQ`),u=+(this.power>.6);l>0&&u&&(this.landed=!1);let d=r.run?1.45:1;if(!this.landed){this.vel.x+=(a*s*21*d-o*c*16)*e,this.vel.z+=(o*s*21*d+a*c*16)*e;let r=Math.exp(-.95*e);this.vel.x*=r,this.vel.z*=r,this.vel.y=q(this.vel.y,l*12,2.6,e),this.yaw=C2(this.yaw,t,2.6,e);let u=this.vel.x*a+this.vel.z*o,f=-this.vel.x*o+this.vel.z*a;this.pitch=q(this.pitch,K(u*.011+s*.1,-.3,.38),3,e),this.roll=q(this.roll,K(f*.014+c*.12-S2(this.yaw,t)*.25,-.42,.42),3,e),i.addScaledVector(this.vel,e),i.y>80&&(i.y=80,this.vel.y=Math.min(0,this.vel.y)),i.x=K(i.x,-205,205),i.z=K(i.z,-205,205);let p=G(i.x,i.y+.2,i.z),m=Math.hypot(this.vel.x,this.vel.z);if(n.map.col.resolve(p,2.3,3.6,.3)){let e=p.x-i.x,t=p.z-i.z,r=Math.hypot(e,t)||1;i.x=p.x,i.z=p.z;let a=(this.vel.x*e+this.vel.z*t)/r;a<0&&(this.vel.x-=e/r*a*1.4,this.vel.z-=t/r*a*1.4,m>7&&(n.player.hurt(-a*1.6,p),n.fx.sparks(G(i.x-e/r*2.3,i.y+1.5,i.z-t/r*2.3),14,0xffc070,7),n.fx.shake=.6))}}}let a=this.surface();if(i.y<=a+.02&&(!this.landed&&this.vel.y<-8&&t&&(n.player.hurt(20,i),n.fx.shake=.6),i.y=a,this.vel.y<=0&&(this.vel.y=0,this.vel.x*=Math.exp(-4*e),this.vel.z*=Math.exp(-4*e),this.landed=!(t&&r.key(`KeyE`)))),this.landed&&(this.pitch=q(this.pitch,0,6,e),this.roll=q(this.roll,0,6,e),this.vel.set(0,0,0)),t&&this.altitude<9&&this.power>.5&&Math.random()<e*40){let e=J(6.28);n.fx.smoke.emit(i.x+Math.cos(e)*4,a+.2,i.z+Math.sin(e)*4,Math.cos(e)*7,.4,Math.sin(e)*7,.45,.42,.38,.22,.8,.9,2)}t&&this.hp<this.maxHp*.35&&Math.random()<e*25&&n.fx.smoke.emit(i.x,i.y+3,i.z,0,1.5,0,.08,.08,.08,.5,.7,1.6,1.6),this.rockets=Math.min(8,this.rockets+e*.75),this.sync()}weapons(e,t){let n=this.g,r=n.input;if(this.gunCd-=e,this.rkCd-=e,!(this.power<.6)){if(r.btn[0]&&this.gunCd<=0){this.gunCd=.075;let e=this.m.root.localToWorld(G(0,.85,2.7)),r=G().copy(t).sub(e).normalize().add(G(J(-1,1),J(-1,1),J(-1,1)).multiplyScalar(.007)).normalize(),i=n.hitscan(e,r,270,`a`,1.5);i.actor?(i.actor.hurt(15,this.pos,!0),n.fx.sparks(i.point,4)):i.wall&&(n.fx.dust(i.point,2),n.fx.sparks(i.point,2)),n.fx.tracer(e,i.point,0xffd070,.045),n.fx.muzzle(e,0xffc070,1.4),Q.shot(`colpo`,3)}if(r.btn[2]&&this.rkCd<=0&&this.rockets>=1){this.rkCd=.32,this.rockets--,this.side*=-1;let e=this.m.root.localToWorld(G(this.side*1.75,1.4,1.1));n.shootProjectile(`razzo`,e,G().copy(t).sub(e).normalize(),85,135,6.5,`a`,!0),Q.shot(`razzo`,2)}}}},sx=class extends g8{hu=new u8(e8.leonardo,`fucile`);yaw=Math.PI;pitch=-.06;face=Math.PI;weapon=`fucile`;ammo={};armor=0;push=G();vehicle=null;car=null;lookT=0;torch=!1;aiming=!1;reloadT=0;bloom=0;spot=new vm(0xfff1d8,0,52,.46,.55,1.35);vy=0;grounded=!0;cd=0;sinceHurt=9;sinceShot=9;dist=3.4;shoulder=.55;swim=!1;stepT=0;shotQueued=0;aimPoint=G();onTarget=!1;constructor(e){super(e,`a`),this.name=`Leonardo`,this.r=.38,this.root=this.hu.root,this.blip=!1,e.stage.scene.add(this.spot,this.spot.target)}reset(e,t,n){this.exitQuiet(),this.pos.set(e,this.g.map.ground(e,t),t),this.vel.set(0,0,0),this.push.set(0,0,0),this.yaw=this.face=n,this.pitch=-.06,this.hp=this.maxHp=100,this.armor=50,this.dead=!1,this.torch=!1,this.reloadT=0,this.vy=0,this.ammo={},this.root.visible=!0,this.hu.body.rotation.set(0,0,0),this.hu.body.position.set(0,0,0);let r=new u8(e8.leonardo,this.weapon);this.root.parent?.remove(this.root),this.hu=r,this.root=r.root,this.g.stage.scene.add(this.root),this.root.position.copy(this.pos)}exitQuiet(){this.car&&=(this.car.driver=`nessuno`,this.car.team=`n`,null),Q.engine(!1),this.vehicle?.board(!1),this.vehicle=null,Q.rotor(0)}get mag(){return this.ammo[this.weapon]??=X.mag(this.weapon)}equip(e){X.d.owned.includes(e)&&e!==this.weapon&&(this.weapon=e,this.reloadT=0,this.cd=.25,this.hu.setGun(e),Q.reload())}center(e){let t=this.vehicle?this.vehicle.pos:this.car?this.car.pos:this.pos;return e.set(t.x,t.y+(this.vehicle?1.9:this.crouched?.75:1.25),t.z)}hurt(e,t){if(!(this.dead||this.g.godT>0)){if(this.sinceHurt=0,t&&this.g.ui.hurtFrom(S2(this.yaw,Math.atan2(t.x-this.pos.x,t.z-this.pos.z))),this.vehicle)this.vehicle.hp-=e,this.g.fx.shake=Math.min(.5,this.g.fx.shake+.1),this.vehicle.hp<=0&&(this.vehicle.hp=0,this.g.fx.explosion(this.vehicle.pos,8),Q.boom(4),this.vehicle.m.root.visible=!1,Q.rotor(0),this.hp=0);else{this.car&&(this.car.hurt(e*.9),this.g.fx.shake=Math.min(.4,this.g.fx.shake+.08),e*=.28);let t=Math.min(this.armor,e*.65);this.armor-=t,this.hp-=e-t}this.g.hurtFx=Math.min(1,this.g.hurtFx+.18+e*.012),Q.hurt(),this.hp<=0&&(this.hp=0,this.dead=!0,this.g.playerDied())}}get nearCar(){if(this.car||this.vehicle||this.dead)return null;let e=null,t=3.4;for(let n of this.g.cars){if(n.dead||n.sealed||n.burn>=0||n.team===`e`||Math.abs(n.speed)>11||Math.abs(n.pos.y-this.pos.y)>1.6)continue;let r=this.pos.x-n.pos.x,i=this.pos.z-n.pos.z,a=Math.sin(n.yaw),o=Math.cos(n.yaw),s=Math.hypot(Math.max(0,Math.abs(r*a+i*o)-n.spec.L/2),Math.max(0,Math.abs(-r*o+i*a)-n.spec.W/2))-(n.marked?.8:0);s<t&&(t=s,e=n)}return e&&t<2.3?e:null}enterCar(e){let t=this.g;if(e.driver===`ia`){let n=Math.sin(e.yaw),r=Math.cos(e.yaw),i=t.add(new ex(t,e.pos.x+r*1.7,e.pos.z-n*1.7,!0));t.map.col.resolve(i.pos,i.r,1.7),t.ui.say(`Automobilista`,ex.complaint(),3)}e.wake(),e.driver=`giocatore`,e.team=`a`,e.roam=!1,e.path=[],e.keep=!0,this.car=e,this.crouched=!1,this.reloadT=0,this.torch=t.stage.dark,this.root.visible=!1,this.lookT=2,t.ride(e,!0),t.fx.shake=0,Q.door(),t.carTip()}exitCar(e=!1){let t=this.g,n=this.car;if(!n)return;if(!e&&Math.abs(n.speed)>9){t.ui.toast(`Troppo veloce: frena prima di scendere`,1.5);return}let r=Math.sin(n.yaw),i=Math.cos(n.yaw),a=n.spec.W/2+.65;this.car=null,n.driver=`nessuno`,n.team=`n`;let o=G(n.pos.x+i*a,n.pos.y,n.pos.z-r*a),s=9;for(let[e,c]of[[1,.3],[-1,.3],[0,-n.spec.L/2-.8],[0,n.spec.L/2+.8]]){let l=G(n.pos.x+i*a*e+r*c,n.pos.y,n.pos.z-r*a*e+i*c),u=l.clone();t.map.col.resolve(l,this.r,1.8);let d=l.distanceTo(u);d<s-.05&&(s=d,o=l)}this.pos.copy(o),this.vel.set(0,0,0),this.root.visible=!0,this.torch=!1,this.vy=0,this.grounded=!0,this.face=this.yaw,t.ride(n,!1),Q.engine(!1),Q.door()}ejected(e){this.exitCar(!0),this.push.set(this.pos.x-e.pos.x,0,this.pos.z-e.pos.z).normalize().multiplyScalar(13),this.hurt(30,e.pos),this.g.godT=Math.max(this.g.godT,.6)}toggleVehicle(){let e=this.g;if(this.car)this.exitCar();else if(this.vehicle){let t=this.vehicle;if(t.altitude>1.2){e.ui.toast(e.input.touch?`Atterra prima di uscire: tieni premuto Scendi`:`Atterra prima di scendere (Q per scendere di quota)`);return}this.exitQuiet();let n=t.yaw;this.pos.set(t.pos.x-Math.cos(n)*3,t.pos.y+.2,t.pos.z+Math.sin(n)*3),e.map.col.resolve(this.pos,this.r,1.8),this.root.visible=!0,this.vy=0}else this.canBoard?this.board(e.heli):this.nearCar&&this.enterCar(this.nearCar)}get canBoard(){let e=this.g.heli;return!!e&&!this.vehicle&&!this.car&&e.m.root.visible&&Math.hypot(e.pos.x-this.pos.x,e.pos.z-this.pos.z)<5.5&&Math.abs(e.pos.y-this.pos.y)<3}board(e){this.vehicle=e,e.board(!0),this.root.visible=!1,this.reloadT=0,this.pitch=-.15,this.g.ui.toast(this.g.input.touch?`Joystick: volo · Sali / Scendi: quota · Trascina: mira`:`WASD volo · E sale · Q scende · Sinistro mitragliatrice · Destro razzi · G per scendere a terra`,7)}look(){let e=this.g.input,t=.0021*(this.aiming&&!this.vehicle?.62:1)*(this.onTarget?.6:1);this.lookT=e.mx||e.my||e.btn[0]?0:this.lookT,this.yaw-=e.mx*t,this.pitch=K(this.pitch-e.my*t,this.vehicle?-1.2:-1.15,this.vehicle?.7:1.05)}update(e){let t=this.g,n=t.input,r=t.map,i=this.pos;if(this.sinceHurt+=e,this.dead){this.hu.update(e,0,0,{dead:!0}),this.spot.intensity=0;return}if(this.look(),this.vehicle){let t=this.vehicle;t.update(e,!0),i.copy(t.pos),this.vel.copy(t.vel),this.r=2.4,this.h=3.6,this.flying=!0,this.spot.intensity=0,this.computeAim(270),t.weapons(e,this.aimPoint),n.hit(`KeyG`)&&this.toggleVehicle();return}if(this.car){this.driving(e,this.car);return}this.r=.38,this.h=this.crouched?1.15:1.8,this.flying=!1,this.sinceHurt>5&&(this.hp=Math.min(this.maxHp,this.hp+e*9)),this.swim=r.inWater(i.x,i.z)&&i.y<-.3,this.aiming=n.btn[2]&&!this.swim,n.hit(`KeyC`)&&(this.crouched=!this.crouched);let a=n.run&&!this.aiming;(a||this.swim)&&(this.crouched=!1);let o=n.fwd,s=n.side,c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=Math.max(1,Math.hypot(o,s)),d=this.swim?3:this.aiming?2.7:this.crouched?2.4:a?7.4:4.5,f=(c*o-l*s)/u*d,p=(l*o+c*s)/u*d,m=this.grounded?12:3;this.vel.x=q(this.vel.x,f,m,e),this.vel.z=q(this.vel.z,p,m,e),i.x+=(this.vel.x+this.push.x)*e,i.z+=(this.vel.z+this.push.z)*e,this.push.multiplyScalar(Math.exp(-5*e)),r.col.resolve(i,this.r,this.h,.42),i.x=K(i.x,-r.bx,r.bx),i.z=K(i.z,-r.bz,r.bz);let h=Math.max(r.ground(i.x,i.z),r.col.top(i.x,i.z,i.y,this.r*.6));if(n.hit(`Space`)&&this.grounded&&!this.swim&&(this.vy=6.6,this.grounded=!1,this.crouched=!1),this.grounded?i.y-h>.5&&!r.inWater(i.x,i.z)?(this.grounded=!1,this.vy=0):i.y=q(i.y,h,14,e):(this.vy-=18*e,i.y+=this.vy*e,i.y<=h&&this.vy<=0&&(i.y=h,this.grounded=!0,r.inWater(i.x,i.z)?(t.fx.splash(i,20),Q.splash()):this.vy<-7&&t.fx.dust(i,6))),this.swim&&(this.stepT-=e)<=0&&Math.hypot(this.vel.x,this.vel.z)>1&&(this.stepT=.4,t.fx.splash(i,5,.6)),this.choose(),n.hit(`KeyF`)&&(this.torch=!this.torch,Q.click()),n.hit(`KeyG`)?this.toggleVehicle():n.hit(`KeyE`)&&this.nearCar&&this.enterCar(this.nearCar),this.vehicle||this.car)return;this.computeAim(200),this.shooting(e);let g=this.aiming||this.sinceShot<.9,_=Math.hypot(this.vel.x,this.vel.z)>.6;g?this.face=C2(this.face,this.yaw,18,e):_&&(this.face=C2(this.face,Math.atan2(this.vel.x,this.vel.z),11,e));let v=Math.cos(this.face),y=Math.sin(this.face);this.hu.update(e,this.vel.x*y+this.vel.z*v,-this.vel.x*v+this.vel.z*y,{aiming:g,pitch:this.pitch,crouch:this.crouched,air:!this.grounded,swim:this.swim}),this.root.position.copy(i),this.root.rotation.y=this.face,this.spot.intensity=q(this.spot.intensity,this.torch?190:0,20,e),this.spot.position.set(i.x-l*.25,i.y+(this.crouched?1:1.5),i.z+c*.25).addScaledVector(G(c,0,l),.45),this.spot.target.position.copy(this.aimPoint)}choose(){let e=this.g.input;if(f3.forEach((t,n)=>{e.hit(`Digit`+(n+1))&&this.equip(t.id)}),e.wheel){let t=f3.map(e=>e.id).filter(e=>X.d.owned.includes(e));this.equip(t[(t.indexOf(this.weapon)+Math.sign(e.wheel)+t.length)%t.length])}}driving(e,t){let n=this.g,r=n.input,i=this.pos,a=r.touch?K(r.fwd*1.6,-1,1):r.fwd,o=r.touch?K(r.side*1.15,-1,1):r.side;t.drive(e,t.burn>=0&&t.hp<=0?0:a,o,r.key(`Space`)),i.copy(t.pos),this.vel.copy(t.vel),this.r=1.2,this.h=1.5,this.flying=!1,this.aiming=!1,this.swim=!1,this.grounded=!0,this.root.position.copy(i),this.sinceHurt>5&&(this.hp=Math.min(this.maxHp,this.hp+e*9)),t.burn>0&&n.ui.toast(`L'auto sta per esplodere: scendi!`,.4),this.lookT+=e,this.lookT>.9&&Math.abs(t.speed)>2&&(this.yaw=C2(this.yaw,t.yaw,t.speed>0?2.8:0,e),this.pitch=q(this.pitch,-.13,2,e)),r.hit(`KeyF`)&&(this.torch=!this.torch,Q.click()),r.hit(`KeyH`)&&(Q.horn(),n.scare(i,14)),r.hit(`KeyR`)&&this.reload(),this.choose(),this.computeAim(150),this.shooting(e);let s=Math.sin(t.yaw),c=Math.cos(t.yaw),l=t.spec.L/2;this.spot.intensity=q(this.spot.intensity,this.torch?260:0,12,e),this.spot.position.set(i.x+s*(l-.1),i.y+.95,i.z+c*(l-.1)),this.spot.target.position.set(i.x+s*(l+14),i.y+.1,i.z+c*(l+14)),(r.hit(`KeyE`)||r.hit(`KeyG`))&&this.exitCar()}computeAim(e){let t=this.g.stage.cam,n=t.getWorldDirection(G()),r=t.position.clone().addScaledVector(n,(this.vehicle?14:this.car?this.dist*.9:this.dist)*.95),i=this.g.hitscan(r,n,e,`a`,1.1);if(this.aimPoint.copy(i.point),this.onTarget=this.g.input.touch&&!!i.actor&&i.actor.team===`e`,!this.car||i.actor?.team===`e`)return;let a=G(),o=this.center(G()),s=.955;for(let e of this.g.actors){if(e.team!==`e`||e.dead)continue;let t=e.center(a).clone().sub(r),i=t.length();if(i>60||!this.g.map.col.los(o,a))continue;let c=t.divideScalar(i).dot(n);c>s&&(s=c,this.aimPoint.copy(a))}}reload(){this.reloadT>0||this.mag>=X.mag(this.weapon)||(this.reloadT=p3[this.weapon].reload,Q.reload())}shooting(e){let t=this.g,n=t.input,r=p3[this.weapon];if(this.cd-=e,this.sinceShot+=e,this.shotQueued-=e,this.bloom=q(this.bloom,Math.hypot(this.vel.x,this.vel.z)*.06,7,e),this.reloadT>0){this.reloadT-=e,this.reloadT<=0&&(this.ammo[this.weapon]=X.mag(this.weapon),Q.click());return}if(n.hit(`KeyR`)&&this.reload(),n.click(0)&&(this.shotQueued=.18),this.swim||this.cd>0||!(r.auto&&n.btn[0]||this.shotQueued>0))return;if(this.shotQueued=0,this.mag<=0){Q.empty(),this.reload();return}let i=this.car;if(i&&(r.kind===`razzo`||r.kind===`onda`)){t.ui.toast(`Arma troppo grande per il finestrino: cambia arma`,1.5);return}this.ammo[this.weapon]=this.mag-1,this.cd=1/X.rate(this.weapon),this.sinceShot=0,t.scare(this.pos,32),this.face=this.yaw,this.root.rotation.y=this.face,this.root.position.copy(this.pos);let a=i?G():this.hu.muzzle(G());if(i){let e=this.aimPoint.x-i.pos.x,t=this.aimPoint.z-i.pos.z,n=-e*Math.cos(i.yaw)+t*Math.sin(i.yaw)>0?1:-1;a.set(i.pos.x-Math.cos(i.yaw)*n*1.15+Math.sin(i.yaw)*.3,i.pos.y+i.h*.8,i.pos.z+Math.sin(i.yaw)*n*1.15+Math.cos(i.yaw)*.3)}let o=this.aimPoint.clone().sub(a);o.length()<1.2&&t.stage.cam.getWorldDirection(o),o.normalize();let s=X.dmg(this.weapon),c=r.spread*(this.aiming?.45:1)*(this.crouched?.7:1)*(1+this.bloom*1.6),l=e=>o.clone().add(G(J(-e,e),J(-e,e),J(-e,e))).normalize();if(this.hu.kick(r.kind===`colpo`?.6:1.3),this.bloom=Math.min(1.6,this.bloom+(r.kind===`colpo`?.16:.6)),this.pitch+=r.kind===`colpo`?.0035:.018,Q.shot(r.kind,0),r.kind===`colpo`||r.kind===`pallettoni`){for(let e=0;e<(r.kind===`pallettoni`?9:1);e++){let e=t.hitscan(a,l(c),r.range,`a`,1.15);if(t.fx.tracer(a,e.point),e.actor){let n=e.point.y>e.actor.pos.y+e.actor.h*.83&&e.actor.h<2.4;e.actor.hurt(s*(n?1.8:1),this.pos,!0),e.actor.knock(o,r.kind===`pallettoni`?1.2:.4),t.fx.sparks(e.point,5,0xffd0a0,3)}else e.wall&&(t.fx.sparks(e.point,4),t.fx.dust(e.point,2))}t.fx.muzzle(a,0xffc070,r.kind===`pallettoni`?1.8:1)}else if(r.kind===`plasma`)t.shootProjectile(`plasma`,a,l(c),75,s,2.2,`a`,!0),t.fx.muzzle(a,3532031,1.4);else if(r.kind===`razzo`){for(let e=0;e<4;e++)t.shootProjectile(`razzo`,a.clone().add(G(J(-.1,.1),J(-.1,.1),0)),l(.03+e*.014),40+e*4,s,4.6,`a`,!0,!0);t.fx.muzzle(a,0xff9040,2.4),t.fx.shake=.35}else t.sonicWave(a,o,s,r.range),t.fx.shake=.55;this.mag<=0&&this.reload()}camera(e){let t=this.g,n=t.stage.cam,r=Math.cos(this.pitch),i=G(Math.sin(this.yaw)*r,Math.sin(this.pitch),Math.cos(this.yaw)*r),a=G(-Math.cos(this.yaw),0,Math.sin(this.yaw)),o,s,c=62;if(this.vehicle)o=G(this.vehicle.pos.x,this.vehicle.pos.y+4.6,this.vehicle.pos.z),s=14,c=66;else if(this.car){let e=this.car,t=e.spec.H>1.7;o=G(e.pos.x,e.pos.y+(t?2.5:1.95),e.pos.z),s=t?7.6:6.4,c=62+Math.min(14,Math.abs(e.speed)*.45)}else{this.shoulder=q(this.shoulder,this.aiming?.62:.5,8,e);let n=this.dead?.8:this.crouched?1.2:this.swim?1.75:1.62;o=G(this.root.position.x,this.root.position.y+n,this.root.position.z);let r=Math.min(this.shoulder,t.map.col.ray(o.x,o.y,o.z,a.x,0,a.z,1,!0)-.2);o.addScaledVector(a,r),s=this.dead?5:this.aiming?1.7:3.4,this.aiming?c=46:Math.hypot(this.vel.x,this.vel.z)>6&&(c=68)}let l=K(t.map.col.ray(o.x,o.y,o.z,-i.x,-i.y,-i.z,s+.3,!0)-.3,.35,s),u=t.map.ground(o.x,o.z)+.25;i.y>0&&o.y-i.y*l<u&&(l=Math.max(.35,(o.y-u)/i.y)),this.dist=l<this.dist?l:q(this.dist,l,7,e),n.position.copy(o).addScaledVector(i,-this.dist);let d=t.fx.shake*t.fx.shake*.35*(this.vehicle?2.5:1);n.position.add(G(J(-d,d),J(-d,d),J(-d,d))),n.lookAt(n.position.x+i.x,n.position.y+i.y,n.position.z+i.z),c=t.stage.fit(c),Math.abs(n.fov-c)>.05&&(n.fov=q(n.fov,c,10,e),n.updateProjectionMatrix()),this.vehicle||this.car||this.dead||(this.root.visible=this.dist>.75)}},cx=class extends g8{yaw=J(6.28);t=0;state=``;st=0;deadT=0;set(e){this.state=e,this.st=0}get prey(){return this.g.player}bite(e,t,n=1.6){let r=this.prey;return r.dead||Y(r.pos,this.pos)>t||Math.abs(r.pos.y-this.pos.y)>n?!1:(r.hurt(e,this.pos),!0)}keepOut(){let e=this.pos;Math.abs(e.x)<Z.x+this.r&&Math.abs(e.z)<Z.z+this.r&&(Z.x-Math.abs(e.x)<Z.z-Math.abs(e.z)?e.x=Math.sign(e.x||1)*(Z.x+this.r):e.z=Math.sign(e.z||1)*(Z.z+this.r)),this.g.map.col.resolve(e,this.r,this.h,.2),e.x=K(e.x,-this.g.map.bx+1,this.g.map.bx-1),e.z=K(e.z,-this.g.map.bz+1,this.g.map.bz-1)}steer(e,t,n,r,i){this.yaw=C2(this.yaw,Math.atan2(e-this.pos.x,t-this.pos.z),r,i),this.vel.set(Math.sin(this.yaw)*n,0,Math.cos(this.yaw)*n),this.pos.addScaledVector(this.vel,i)}around(e,t,n,r,i){let a=this.g.map;if(a.nav.reachable(this.pos.x,this.pos.z)&&!a.col.los(G(this.pos.x,.4,this.pos.z),G(e,.4,t))||this.crossesPool(e,t)){let[n,r]=a.nav.dir(this.pos.x,this.pos.z);(n||r)&&(e=this.pos.x+n*4,t=this.pos.z+r*4)}this.steer(e,t,n,r,i)}crossesPool(e,t){for(let n=.1;n<1;n+=.1)if(Math.abs(y2(this.pos.x,e,n))<Z.x&&Math.abs(y2(this.pos.z,t,n))<Z.z)return!0;return!1}},lx=class extends cx{tail;jaw;a=J(6.28);pitch=0;cd=3;constructor(e){super(e,`e`),this.name=`Grande squalo bianco`,this.hp=this.maxHp=520,this.bounty=900,this.r=1.3,this.h=1.7;let t=c4(`shark`,e=>{let t=5858668;e.add(`skin`,l4([{z:2.75,w:.04,h:.04,y:.12},{z:2.5,w:.24,h:.2,y:.1},{z:2,w:.46,h:.44,y:.04},{z:1.2,w:.64,h:.68},{z:.2,w:.7,h:.76},{z:-.8,w:.54,h:.6},{z:-1.6,w:.32,h:.38,y:.04}],t,0xd9dcd8,-.12,20),t),e.add(`skin`,u4([[-.75,0],[.6,0],[-.35,1.05],[-.6,.95]],.09),t,{p:[0,.6,.1],r:[0,-Math.PI/2,0]});for(let n of[-1,1]){e.add(`skin`,u4([[-.35,0],[.55,0],[-.55,1.35],[-.72,1.2]],.07).rotateY(-Math.PI/2).rotateZ(n*-2),t,{p:[n*.5,-.3,.75]}),e.sph(`gloss`,328965,.065,n*.36,.2,2.05);for(let t=0;t<5;t++)e.box(`skin`,3555141,.03,.42,.035,n*.625,.02,1.25-t*.12,[0,0,n*.1])}for(let t=-5;t<=5;t++)e.add(`skin`,new lu(.035,.11,4),0xf4f2ea,{p:[t*.062,-.18+Math.abs(t)*.008,2.28-t*t*.017],r:[Math.PI,0,0]})});this.jaw=c4(`sharkjaw`,e=>{e.add(`skin`,l4([{z:.72,w:.05,h:.03},{z:.5,w:.3,h:.08},{z:0,w:.46,h:.16}],8007475,0xd9dcd8,.35),0);for(let t=-4;t<=4;t++)e.add(`skin`,new lu(.03,.1,4),0xf4f2ea,{p:[t*.065,.1,.52-t*t*.02]})}),this.jaw.position.set(0,-.32,1.62),this.tail=c4(`sharktail`,e=>{let t=5858668;e.add(`skin`,l4([{z:0,w:.32,h:.38},{z:-.7,w:.17,h:.22,y:.04},{z:-1.2,w:.08,h:.12,y:.07}],t,0xd9dcd8,-.12),0),e.add(`skin`,u4([[-1.05,0],[-1.25,0],[-1.95,1.25],[-1.78,1.28],[-.95,.15]],.06),t,{r:[0,-Math.PI/2,0]}),e.add(`skin`,u4([[-1,.12],[-1.25,.1],[-1.7,-.8],[-1.55,-.82]],.06),t,{r:[0,-Math.PI/2,0]})}),this.tail.position.set(0,.04,-1.55),this.root.add(t,this.jaw,this.tail),this.pos.set(-8,-1.3,0),this.set(`ronda`)}update(e){this.t+=e,this.st+=e,this.cd-=e;let t=this.g,n=this.pos,r=this.prey;if(this.dead){this.deadT+=e,n.y=q(n.y,-.7,2,e),this.root.rotation.z=q(this.root.rotation.z,Math.PI,1.5,e),this.root.position.copy(n);return}let i=t.map.inWater(r.pos.x,r.pos.z)&&r.pos.y<0,a=K(r.pos.x,-Z.x,Z.x),o=K(r.pos.z,-Z.z,Z.z),s=Math.hypot(r.pos.x-a,r.pos.z-o),c=4.5,l=1.6;if(this.state===`ronda`)this.a+=e*.32,this.steer(Math.cos(this.a)*15,Math.sin(this.a)*6,c,l,e),n.y=q(n.y,-.95,2,e),(i||s<3.6&&this.cd<=0)&&this.set(`caccia`);else if(this.state===`caccia`){c=i?7.5:8.5,l=4,this.steer(a,o,c,l,e),n.y=q(n.y,-.8,3,e);let u=Y(n,{x:a,z:o});i&&u<2.6&&this.cd<=0?(this.bite(24,3.4,3),this.cd=1.7,t.fx.splash(r.pos,22,1.4),Q.splash(),this.set(`giro`)):!i&&u<3&&s<3.6?(this.set(`balzo`),this.vel.y=6.6,t.fx.splash(n,34,1.8),Q.splash(),Q.growl(.7)):!i&&s>6&&this.set(`ronda`)}else if(this.state===`balzo`){let r=Math.sin(this.yaw),i=Math.cos(this.yaw);n.x+=r*7*e,n.z+=i*7*e,n.x=K(n.x,-Z.x-1.2,Z.x+1.2),n.z=K(n.z,-Z.z-1.2,Z.z+1.2),this.vel.y-=13*e,n.y+=this.vel.y*e,this.cd<=0&&this.bite(30,3,2.6)&&(this.cd=1,t.player.push.set(r,0,i).multiplyScalar(11)),this.vel.y<0&&n.y<-.6&&(t.fx.splash(n,40,2),Q.splash(),this.cd=5,this.set(`giro`))}else this.steer(0,0,6,2,e),n.y=q(n.y,-1.3,3,e),this.st>1.8&&this.set(`ronda`);this.state!==`balzo`&&(n.x=K(n.x,-Z.x+1.4,Z.x-1.4),n.z=K(n.z,-Z.z+1.4,Z.z-1.4)),this.pitch=q(this.pitch,this.state===`balzo`?K(-this.vel.y*.12,-.8,.9):0,6,e);let u=this.t*(this.state===`caccia`?11:5);this.tail.rotation.y=Math.sin(u)*.45,this.jaw.rotation.x=q(this.jaw.rotation.x,this.state===`balzo`||this.state===`caccia`&&i?.75:.06,8,e),this.root.position.set(n.x,n.y+.35,n.z),this.root.rotation.set(this.pitch,this.yaw+Math.sin(u-1)*.06,0,`YXZ`),n.y>-1.2&&this.state!==`balzo`&&Math.random()<e*9&&t.fx.smoke.emit(n.x,-.23000000000000004,n.z,J(-.5,.5),.3,J(-.5,.5),.8,.95,1,.3,.4,.9,.8)}},ux=class extends cx{jaw;tails=[];legs=[];cd=2;constructor(e){super(e,`e`),this.name=`Coccodrillo marino`,this.hp=this.maxHp=460,this.bounty=800,this.r=1.1,this.h=.95;let t=4870708,n=0xa39a70,r=c4(`croc`,e=>{e.add(`matte`,l4([{z:1.35,w:.3,h:.22},{z:.9,w:.46,h:.3},{z:0,w:.62,h:.36},{z:-.9,w:.48,h:.32},{z:-1.4,w:.34,h:.27}],t,n,-.35,16,(e,t)=>.8+.25*Math.sin(e*17)*Math.sin(t*6)),0);for(let t=0;t<11;t++)for(let n of[-.27,-.09,.09,.27])e.add(`matte`,new lu(.06,.13,4),3620134,{p:[n,.34-Math.abs(n)*.2,1-t*.22]});e.add(`matte`,l4([{z:2.95,w:.13,h:.07,y:.1},{z:2.75,w:.2,h:.1,y:.1},{z:2.1,w:.19,h:.1,y:.1},{z:1.75,w:.32,h:.17,y:.1},{z:1.3,w:.32,h:.21,y:.03}],t,0x9b5a50,-.3,14),0);for(let n of[-1,1]){e.sph(`matte`,t,.09,n*.17,.27,1.72),e.sph(`glow`,0xffd23a,.045,n*.215,.285,1.77,void 0,8,1.6),e.sph(`matte`,t,.05,n*.07,.19,2.85);for(let t=0;t<9;t++)e.add(`matte`,new lu(.024,.1,4),0xf0ead6,{p:[n*(.18-t%3*.008),0,2.05+t*.1],r:[Math.PI,0,0]})}});this.jaw=c4(`crocjaw`,e=>{e.add(`matte`,l4([{z:1.3,w:.11,h:.05},{z:1,w:.17,h:.06},{z:.4,w:.18,h:.07},{z:0,w:.3,h:.1}],0x9b5a50,n,.3,12),0);for(let t of[-1,1])for(let n=0;n<9;n++)e.add(`matte`,new lu(.022,.09,4),0xf0ead6,{p:[t*.155,.08,.38+n*.1]})}),this.jaw.position.set(0,-.08,1.6),this.root.add(r,this.jaw);let i=this.root,a=-1.3;for(let e=0;e<4;e++){let r=.33-e*.075,o=c4(`croctail`+e,e=>{e.add(`matte`,l4([{z:.05,w:r,h:r*.95},{z:-.75,w:Math.max(.02,r-.08),h:Math.max(.03,(r-.06)*.95)}],t,n,-.35),0);for(let t=0;t<3;t++)e.add(`matte`,new lu(.06,.2,4),3620134,{p:[0,r*.95+.04,-.1-t*.25]})});o.position.z=a,a=-.7,i.add(o),i=o,this.tails.push(o)}for(let[e,n]of[[-1,.85],[1,.85],[-1,-.85],[1,-.85]]){let r=c4(`crocleg`+e,n=>{n.cap(`matte`,t,.11,.28,e*.2,-.04,0,[0,0,e*1.2]),n.cap(`matte`,t,.085,.24,e*.38,-.2,.03,[0,0,e*.2]),n.rbox(`matte`,3620134,.2,.07,.3,e*.4,-.37,.09,.03)});r.position.set(e*.42,-.02,n),this.root.add(r),this.legs.push(r)}this.pos.set(12,-.6,6),this.set(`agguato`)}update(e){this.t+=e,this.st+=e,this.cd-=e;let t=this.g,n=this.pos,r=this.prey;if(this.dead){this.root.rotation.z=q(this.root.rotation.z,Math.PI*.95,3,e),this.root.position.y=q(this.root.position.y,t.map.inWater(n.x,n.z)?-.4:.35,3,e);return}let i=t.map.inWater(n.x,n.z),a=K(r.pos.x,-Z.x+1.2,Z.x-1.2),o=K(r.pos.z,-Z.z+1.2,Z.z-1.2),s=Math.hypot(r.pos.x-a,r.pos.z-o),c=Y(n,r.pos),l=0;if(this.state===`agguato`){let i=Y(n,{x:a,z:o});(l=i>1?4:0)?this.steer(a,o,l,2.5,e):this.yaw=C2(this.yaw,Math.atan2(r.pos.x-n.x,r.pos.z-n.z),4,e),this.cd<=0&&s<9&&i<3&&(this.set(`scatto`),Q.growl(.8),t.fx.splash(n,26,1.4),Q.splash())}else this.state===`scatto`?(l=8.6,this.steer(r.pos.x,r.pos.z,l,3.4,e),c<2.9&&this.cd<=0&&(this.bite(26,3)&&t.player.push.set(Math.sin(this.yaw),0,Math.cos(this.yaw)).multiplyScalar(8),this.cd=1.3),this.st>3.2&&this.set(`ritorno`)):(l=4.2,this.steer(K(n.x,-Z.x+3,Z.x-3),K(n.z,-Z.z+3,Z.z-3),l,3,e),i&&this.st>.8&&(this.cd=J(1.8,3.4),this.set(`agguato`)));n.x=K(n.x,-39,39),n.z=K(n.z,-31,31),i||t.map.col.resolve(n,.8,.9,.2),n.y=q(n.y,i?-.55:0,8,e);let u=this.t*(l>5?13:6),d=l>0?1:.2;this.tails.forEach((e,t)=>e.rotation.y=Math.sin(u*.7-t*.8)*.24*d),this.legs.forEach((e,t)=>e.rotation.y=Math.sin(u+(t===0||t===3?0:Math.PI))*.5*d);let f=this.state===`scatto`?.32+.3*Math.abs(Math.sin(this.t*7)):.03;this.jaw.rotation.x=q(this.jaw.rotation.x,f,14,e),this.root.position.set(n.x,n.y+.44,n.z),this.root.rotation.set(0,this.yaw+Math.sin(u*.7)*.05*d,0)}},dx=class extends cx{segs=[];headG;trail=[];rise=0;cd=2;lunge=0;constructor(e,t,n){super(e,`e`),this.name=`Cobra reale`,this.hp=this.maxHp=150,this.bounty=500,this.r=.6,this.h=1.7,this.pos.set(t,0,n);for(let e=0;e<34;e++)this.trail.push(G(t,.13,n-e*.13));for(let e=0;e<34;e++){let t=.135*(e<6?.8+e*.035:1-(e-6)/30*.85),n=c4(`cob`+e,n=>{n.sph(`skin`,e%4<1?0xc9b56a:3814688,t,0,0,0,[1,.92,1.25],12),n.sph(`skin`,0xb7a766,t*.86,0,-t*.2,0,[.9,.9,1.2],10)});this.segs.push(n),this.root.add(n)}this.headG=c4(`cobhead`,e=>{e.add(`skin`,l4([{z:.42,w:.03,h:.03},{z:.34,w:.1,h:.065},{z:.12,w:.145,h:.095},{z:-.08,w:.1,h:.09}],3814688,0xc9b56a,-.25),0);for(let t of[-1,1])e.sph(`glow`,0xff5a1a,.024,t*.115,.04,.22,void 0,8,2),e.add(`skin`,new lu(.012,.085,5),0xf4efe0,{p:[t*.045,-.09,.32],r:[Math.PI,0,0]}),e.box(`skin`,0xb01c2a,.012,.006,.12,t*.014,-.035,.48,[0,t*.25,0])});let r=c4(`cobhood`,e=>{e.sph(`skin`,3814688,.3,0,-.32,-.07,[1,1.35,.2],18),e.sph(`skin`,0xc9b56a,.27,0,-.32,-.045,[.95,1.3,.18],18);for(let t=0;t<4;t++)e.box(`skin`,3814688,.3-Math.abs(t-1.5)*.05,.03,.02,0,-.52+t*.12,.008);for(let t of[-1,1])e.add(`skin`,new Cf(.055,.014,6,14),0xe8dba0,{p:[t*.09,-.24,-.135]})});r.name=`hood`,this.headG.add(r),this.root.add(this.headG)}update(e){this.t+=e,this.cd-=e;let t=this.g,n=this.pos,r=this.prey,i=Y(n,r.pos);if(this.dead){this.rise=q(this.rise,0,5,e),this.place(),(this.deadT+=e)>8&&(this.gone=!0);return}let a=t.map.col.los(G(n.x,1.2,n.z),r.center(G()));if(i>10||!a){let t=Math.sin(this.t*3)*3.2,i=Math.atan2(r.pos.x-n.x,r.pos.z-n.z);this.around(r.pos.x+Math.cos(i)*t,r.pos.z-Math.sin(i)*t,4.4,4.5,e),this.rise=q(this.rise,.12,4,e)}else if(this.rise=q(this.rise,1,5,e),this.yaw=C2(this.yaw,Math.atan2(r.pos.x-n.x,r.pos.z-n.z),6,e),i>4&&(n.x+=Math.sin(this.yaw)*1.3*e,n.z+=Math.cos(this.yaw)*1.3*e),this.cd<=0){if(this.lunge=1,i<2.7)this.bite(17,3),this.cd=1.3;else{let e=G(n.x,1.35,n.z);for(let n of[-.1,0,.1]){let i=r.center(G()).sub(e).normalize().applyAxisAngle(fx,n);t.shootProjectile(`veleno`,e.clone().addScaledVector(i,.5),i,17,9,0,`e`)}this.cd=2.3}Q.hiss()}this.lunge=q(this.lunge,0,6,e),this.keepOut();let o=G(n.x-Math.sin(this.yaw)*.5*this.rise,.13,n.z-Math.cos(this.yaw)*.5*this.rise);for(let e=0;e<this.trail.length;e++){let t=this.trail[e],n=t.distanceTo(o),r=.128;e===0?t.copy(o):n>r&&t.lerp(o,(n-r)/n),o=t}this.place()}place(){let e=Math.sin(this.yaw),t=Math.cos(this.yaw),n=this.trail[0],r=1.35*this.rise,i=this.lunge*.9;for(let a=0;a<this.segs.length;a++){let o=this.segs[a];if(a<10){let s=1-a/10,c=Math.sin(this.t*2)*.07*s*this.rise,l=(Math.sin(s*Math.PI)*-.16+s*s*.3)*this.rise+s*(1-this.rise)*1.15+s*s*i;o.position.set(n.x+e*l+t*c,.13+r*s**.85-s*s*i*.5,n.z+t*l-e*c)}else{let e=this.trail[a-10+1],t=Math.sin(this.t*6-a*.6)*.05;o.position.set(e.x+t,e.y-a*.002,e.z+t)}}for(let e=0;e<this.segs.length;e++){let t=this.segs[Math.max(0,e-1)].position,n=this.segs[Math.min(33,e+1)].position;t.distanceToSquared(n)>1e-6&&this.segs[e].lookAt(t.x*2-n.x,t.y*2-n.y,t.z*2-n.z)}let a=this.segs[0].position;this.headG.position.set(a.x+e*.1,a.y+.07,a.z+t*.1),this.headG.rotation.set(.1,this.yaw,0,`YXZ`);let o=this.headG.getObjectByName(`hood`);o.scale.set(.2+this.rise*.8,1,.5+this.rise*.5),o.visible=this.rise>.3}},fx=G(0,1,0),px=class extends cx{legs=[];tails=[];headG;jaw;side=Math.random()>.5?1:-1;wait=J(2,4);hitDone=!1;spd=0;constructor(e,t,n){super(e,`e`),this.name=`Pantera nera`,this.hp=this.maxHp=250,this.bounty=700,this.r=.75,this.h=1.15,this.pos.set(t,0,n);let r=1513244,i=921106,a=c4(`pan`,e=>{e.add(`gloss`,l4([{z:.85,w:.1,h:.14,y:.1},{z:.62,w:.19,h:.26,y:.02},{z:.3,w:.235,h:.29,y:-.02},{z:-.15,w:.2,h:.225,y:.02},{z:-.55,w:.215,h:.26,y:.01},{z:-.82,w:.1,h:.15,y:.05}],r,i,-.3,18),0);for(let t of[-1,1])e.sph(`gloss`,r,.19,t*.13,-.02,.52,[.65,1.25,1],12),e.sph(`gloss`,r,.21,t*.13,-.03,-.55,[.65,1.25,1.1],12)});this.root.add(a),this.headG=c4(`panhead`,e=>{e.sph(`gloss`,r,.18,0,0,0,[.95,.9,1.05],16),e.add(`gloss`,l4([{z:.31,w:.06,h:.045,y:-.03},{z:.24,w:.095,h:.075,y:-.03},{z:.08,w:.13,h:.11,y:-.02}],r,i,-.3),0),e.sph(`gloss`,328965,.032,0,0,.305,[1.2,.8,.7],8);for(let t of[-1,1])e.sph(`gloss`,r,.06,t*.12,.16,-.03,[1,1.1,.45],10),e.sph(`glow`,0xb8ff3a,.028,t*.076,.052,.158,[1.2,.75,.6],8,2.4),e.add(`gloss`,new lu(.014,.075,5),0xf4efe0,{p:[t*.045,-.115,.255],r:[Math.PI,0,0]})}),this.headG.position.set(0,.24,1.02),this.jaw=c4(`panjaw`,e=>{e.add(`gloss`,l4([{z:.24,w:.045,h:.02},{z:0,w:.09,h:.04}],8006192,i,.4),0);for(let t of[-1,1])e.add(`gloss`,new lu(.012,.06,5),0xf4efe0,{p:[t*.03,.035,.2]})}),this.jaw.position.set(0,-.1,.04),this.headG.add(this.jaw),this.root.add(this.headG);let o=0;for(let e of[!0,!1])for(let t of[-1,1]){let n=c4(`panA`+e,t=>t.cap(`gloss`,r,e?.075:.1,.24,0,-.17,0)),a=c4(`panB`,e=>{e.cap(`gloss`,r,.052,.26,0,-.15,0),e.rbox(`gloss`,i,.125,.075,.18,0,-.32,.045,.035);for(let t of[-.035,0,.035])e.add(`gloss`,new lu(.009,.045,4),0xd8d2c0,{p:[t,-.335,.15],r:[Math.PI/2,0,0]})});n.position.set(t*.15,-.1,e?.5:-.58),a.position.y=-.34,n.add(a),this.root.add(n),this.legs.push({a:n,b:a,f:e,i:o++})}let s=this.root,c=-.82;for(let e=0;e<6;e++){let t=c4(`pant`+e,t=>t.cap(`gloss`,r,.038-e*.002,.17,0,0,-.1,[Math.PI/2,0,0]));t.position.set(0,e?0:.08,c),c=-.2,s.add(t),s=t,this.tails.push(t)}this.set(`caccia`)}update(e){this.t+=e,this.st+=e;let t=this.g,n=this.pos,r=this.prey,i=Y(n,r.pos);if(this.dead){this.deadT+=e,this.root.rotation.z=q(this.root.rotation.z,1.45,5,e),this.root.position.y=q(this.root.position.y,.25,6,e),this.deadT>8&&(this.gone=!0);return}let a=0,o=!1;if(this.state===`caccia`){if(i>13)a=7.2,this.around(r.pos.x,r.pos.z,a,5,e);else{a=3.3;let i=Math.atan2(n.x-r.pos.x,n.z-r.pos.z)+this.side*.5;this.steer(r.pos.x+Math.sin(i)*9.5,r.pos.z+Math.cos(i)*9.5,a,4,e),this.wait-=e,this.wait<=0&&t.map.col.los(G(n.x,.8,n.z),G(r.pos.x,r.pos.y+.8,r.pos.z))&&(this.set(`carica`),Q.growl(1.2))}}else if(this.state===`carica`){if(this.yaw=C2(this.yaw,Math.atan2(r.pos.x-n.x,r.pos.z-n.z),9,e),this.st>.55){this.set(`balzo`),this.hitDone=!1;let e=K(i/.62,6,19);this.vel.set(Math.sin(this.yaw)*e,5.2,Math.cos(this.yaw)*e)}}else this.state===`balzo`?(o=!0,a=8,this.vel.y-=16*e,n.addScaledVector(this.vel,e),!this.hitDone&&this.bite(20,1.7)&&(this.hitDone=!0,t.player.push.set(this.vel.x,0,this.vel.z).normalize().multiplyScalar(7)),n.y<=0&&(n.y=0,this.set(`ritiro`),this.side*=-1)):(a=6.5,this.steer(n.x+(n.x-r.pos.x),n.z+(n.z-r.pos.z),a,3,e),this.st>1.1&&(this.wait=J(1.4,3),this.set(`caccia`)));this.keepOut(),this.spd=q(this.spd,a,6,e);let s=this.t*(3+this.spd*1.5),c=K(this.spd/6,.05,.85),l=this.state===`carica`?.17:this.spd<4?.06:0;for(let e of this.legs){let t=s+(e.i===0||e.i===3?0:Math.PI)+ +(this.spd>5&&!e.f);e.a.rotation.x=o?e.f?-1.25:1:Math.sin(t)*c-l*2,e.b.rotation.x=o?.25:Math.max(0,Math.cos(t))*c*1.1+l*4}this.tails.forEach((e,t)=>{e.rotation.y=Math.sin(this.t*2.5-t*.6)*.2,e.rotation.x=t<2?.38:-.24}),this.jaw.rotation.x=q(this.jaw.rotation.x,this.state===`carica`||o?.7:.05,10,e),this.headG.rotation.y=this.state===`caccia`&&i<14?K(Math.sin(Math.atan2(r.pos.x-n.x,r.pos.z-n.z)-this.yaw),-.9,.9):0,this.root.position.set(n.x,n.y+.84-l+Math.abs(Math.sin(s))*c*.05,n.z),this.root.rotation.set(o?K(-this.vel.y*.09,-.5,.5):0,this.yaw,0,`YXZ`)}};function*mx(e,t){let n=e.time+t;for(;e.time<n;)yield}var hx=(e,t,n)=>Y(e.player.pos,t)<n,gx=(e,...t)=>Array.from({length:e},(e,n)=>t[n%t.length]),_x=(e,t)=>`${Math.round(Y(e.player.pos,t))} m`,vx=e=>`${Math.floor(Math.max(0,e)/60)}:${String(Math.ceil(Math.max(0,e))%60).padStart(2,`0`)}`;function yx(e){e.objective=null,e.fx.marker(null)}function*bx(e,t,n,r,i,a=!1){a&&e.retry||(e.play({at:t,yaw:n,cast:r,lines:i}),yield)}var xx=(e,t,n=[])=>bx(e,e.player.pos.clone(),e.player.car?.yaw??e.player.yaw,n,t);function*Sx(e,t){for(e.failed(t);;)yield}function*Cx(e,t,n,r,i=0){let a=e.time+i;for(e.objective=t,e.fx.marker(t);!hx(e,t,n);){if(i&&e.time>a||e.quit)return yx(e),!1;e.ui.goal(r,_x(e,t)+(i?` · tempo ${vx(a-e.time)}`:``)),yield}return yx(e),Q.check(),!0}function*wx(e,t,n,r,i){let a=e.time+n;for(let n=0;n<t.length;n++){let o=t[n];for(e.objective=o,e.fx.marker(o,n===t.length-1?8257418:0xffc23c,3.2);!hx(e,o,7.5);){if(e.time>a||e.quit)return yx(e),!1;e.ui.goal(i,`Checkpoint ${n+1} di ${t.length} · tempo ${vx(a-e.time)}`),yield}a+=r,Q.check(),n<t.length-1&&e.ui.toast(`Checkpoint! +${r} s`,1)}return yx(e),!0}function*Tx(e,t,n){for(t.marked=!0,t.keep=!0;e.player.car!==t;){if(t.dead||t.gone||e.quit)return yx(e),!1;e.objective=t.pos,e.fx.marker(hx(e,t.pos,5)?null:t.pos),e.ui.goal(n,hx(e,t.pos,9)&&e.player.car?`Scendi dalla tua auto`:hx(e,t.pos,6)?e.input.touch?`Tocca il pulsante giallo per salire`:`E per salire`:_x(e,t.pos)),yield}return t.marked=!1,yx(e),Q.check(),!0}function*Ex(e,t){for(;!e.player.car;){if(e.quit)return!1;e.ui.goal(t,e.input.touch?`Avvicinati a un'auto e tocca il pulsante giallo`:`Avvicinati a un'auto e premi E`),yield}return!0}function*e5(e,t,n,r,i=0){let a=e.time+i;for(t.marked=!0;;){if(t.dead||t.gone||i&&e.time>a||e.quit)return yx(e),!1;let o=e.player.car===t,s=o?n:t.pos,c=i?` · tempo ${vx(a-e.time)}`:``;if(e.objective=s,e.fx.marker(o||!hx(e,s,5)?s:null),o&&hx(e,n,6)){if(Math.abs(t.speed)<2.5)break;e.ui.goal(r,`Fermati qui`+c)}else e.ui.goal(o?r:`Risali sul veicolo: ${t.name}`,`${_x(e,s)} · carrozzeria ${Math.round(t.hp/t.maxHp*100)}%${c}`);yield}return t.marked=!1,yx(e),Q.check(),!0}function*t5(e,t,n,r){r&&(e.objective=r);let i;for(;(i=e.left(t))>0;){if(e.quit)return yx(e),!1;r&&e.fx.marker(hx(e,r,26)?null:r),e.ui.goal(n,`Nemici rimasti: ${i}`),yield}return yx(e),!0}function*n5(e,t,n,r,i=0){let a=e.time+i,o=n.map(n=>({p:n,m:e.prop(t,n.x,n.z,.7)})),s=o.length;for(;o.length;){if(i&&e.time>a||e.quit){for(let t of o)e.unprop(t.m);return yx(e),!1}o.sort((t,n)=>Y(t.p,e.player.pos)-Y(n.p,e.player.pos));for(let t of o)t.m.rotation.y+=.03,t.m.position.y=e.map.ground(t.p.x,t.p.z)+.75+Math.sin(e.time*3)*.12;let t=o[0];e.objective=t.p,e.fx.marker(t.p),e.ui.goal(r,`${s-o.length} di ${s} · ${_x(e,t.p)}${i?` · tempo ${vx(a-e.time)}`:``}`),!e.player.vehicle&&hx(e,t.p,e.player.car?3.2:1.9)&&(e.unprop(t.m),o.shift(),Q.pickup(),e.ui.toast(o.length?`Preso! Ne mancano ${o.length}`:`Presi tutti!`,1.6)),yield}return yx(e),!0}function*r5(e,t,n){t.marked=!0,t.sealed=!0,t.invulnerable=!0;let r=0,i=0,a=e.time;for(;!t.arrived;){let o=e.time-a,s=Y(e.player.pos,t.pos);if(a=e.time,r=s>80?r+o:Math.max(0,r-o),i=s<11?i+o:Math.max(0,i-o*.6),r>9||i>5||e.quit)return yx(e),e.ui.toast(i>5?`Ti ha scoperto!`:`L'hai perso di vista`),!1;t.cruise=s>55?5:s<20?11:8.5,e.objective=t.pos,e.ui.goal(n,s>80?`Troppo lontano! Lo perdi tra ${Math.ceil(9-r)} s`:s<11?`Troppo vicino! Rallenta (${Math.ceil(5-i)} s)`:`Distanza ${Math.round(s)} m · resta tra 11 e 80 m`),yield}return t.invulnerable=!1,yx(e),Q.check(),!0}function*i5(e,t,n,r,i){t.team=`a`,t.marked=!0,t.sealed=!0,t.goTo(n),t.lawful=!1;let a=[...i],o=0;for(;!t.arrived;){if(t.dead||t.burn>=0||e.quit)return yx(e),!1;if(a.length&&Y(t.pos,a[0].at)<32){let t=a.shift();e.squad(t.kinds,t.at.x,t.at.z,8,!0,`agguato`+o++),e.ui.banner(`Agguato!`),Q.impact()}let i=e.actors.some(e=>e instanceof v8&&e.team===`e`&&!e.dead&&Y(e.pos,t.pos)<30),s=Y(e.player.pos,t.pos);t.cruise=i||s>40?0:6.5,e.objective=t.pos,e.ui.goal(r,i?`Elimina gli assalitori · veicolo ${Math.round(t.hp/t.maxHp*100)}%`:s>40?`Ti aspetta: torna vicino`:`Mancano ${Math.round(Y(t.pos,n))} m · veicolo ${Math.round(t.hp/t.maxHp*100)}%`),yield}return t.marked=!1,yx(e),Q.check(),!0}function*a5(e,t,n,r=.3){t.team=`e`,t.sealed=!0,t.marked=!0,t.lawful=!1,t.roam=!0;let i=0,a=e.time;for(;!t.dead&&t.hp>t.maxHp*r;){let o=e.time-a,s=Y(e.player.pos,t.pos);if(a=e.time,(i=s>120?i+o:0)>14||t.gone||e.quit)return yx(e),!1;t.cruise=s>70?9:s>35?13:16.5,e.objective=t.pos,e.ui.goal(n,`${Math.round(s)} m · resistenza ${Math.round(Math.max(0,(t.hp/t.maxHp-r)/(1-r))*100)}% · speronala o spara${i?` · LA PERDI!`:``}`),yield}return t.driver=`nessuno`,t.team=`n`,t.invulnerable=!t.dead,yx(e),!0}function*o5(e,t,n,r,i,a,o,s=11,c=9){let l=0,u=e.time,d=e.time+1.5;for(;l<r;){if(e.quit)return yx(e),!1;let f=e.time-u,p=hx(e,t,n);u=e.time;let m=e.actors.filter(e=>e.tag===o&&!e.dead&&Y(e.pos,t)<n*.55).length;p&&m<3&&(l+=f),e.time>d&&e.left(o)<c&&l<r-6&&(d=e.time+s,e.wave(a,o,26,44,t)),e.objective=t,e.fx.marker(p?null:t),e.ui.goal(i,p?m>=3?`Troppi nemici: allontanali!`:`Completato ${Math.min(100,Math.round(l/r*100))}%`:`Torna in posizione: ${_x(e,t)}`),yield}return yx(e),Q.check(),!0}function s5(e,t,n=`suv`){let r=e.player.pos,i=h4.flatMap(e=>h4.map(t=>G(e,0,t))).filter(t=>{let n=Y(t,r);return n>45&&n<105&&!e.cars.some(e=>e.keep&&Y(e.pos,t)<14)}),a=b2(i.length?i:[G(0,0,0)]),o=e.car(n,a.x,a.z,J(6.28),1513756,t);o.team=`e`,o.sealed=!0,o.lawful=!1,o.hp=o.maxHp=190,o.name=`Auto di Ferro`,o.bounty=350;let s=[0,1].map(()=>{let t=e.soldier(`corridore`,a.x,a.z,!0);return t.riding=o,t.hidden=!0,t.root.visible=!1,t}),c=0;return e.task(()=>{if(o.dead||o.gone){for(let e of s)e.riding===o&&(e.gone=!0);return!0}if((c-=1/60)>0)return!1;c=.8;let n=e.player,r=Y(n.pos,o.pos);return!n.car&&!n.vehicle&&r<20?(o.driver=`nessuno`,o.team=`n`,o.sealed=!1,o.tag=``,s.forEach((n,r)=>{n.riding=null,n.hidden=!1,n.root.visible=!0,n.tag=t;let i=r?1.7:-1.7;n.pos.set(o.pos.x+Math.cos(o.yaw)*i,0,o.pos.z-Math.sin(o.yaw)*i),e.map.col.resolve(n.pos,n.r,1.7)}),!0):(o.cruise=r<14?11:17,o.goTo(n.pos),!1)}),o}function c5(e,t){let n=e.actors.filter(e=>e instanceof v8&&e.team===`a`&&!e.dead&&!e.post).length;n<t&&e.allies(t-n)}function l5(e,t,n){e.pickup(`medikit`,t,n),e.pickup(`corazza`,t+1.6,n)}function u5(e,t,n,r=5){e.map.nav.flow(e.player.pos.x,e.player.pos.z);let i=e.map.nav.near(t,n,0,r);return G(i[0],0,i[1])}var d5=`att`,f5=(e,t,n)=>{let r=h4.flatMap(e=>h4.map(t=>G(e,0,t))).filter(r=>{let i=Y(r,e.player.pos);return i>t&&i<n});return b2(r.length?r:[G(0,0,0)])};function p5(e,t,n){for(let r=0;r<40;r++){let r=b2(h4),i=b2([-87,-29,29,87])+J(-12,12),a=Math.random()>.5,o=Math.random()>.5?1:-1,s=a?G(r-o*5.6,0,i):G(i,0,r+o*5.6),c=Y(s,e.player.pos);if(!(c<t||c>n||Math.abs(s.x)>119||Math.abs(s.z)>119||Object.values(m6).some(e=>Y(e,s)<9))&&!e.map.col.boxes.some(e=>!e.car&&s.x>e.x0-3&&s.x<e.x1+3&&s.z>e.z0-3&&s.z<e.z1+3&&e.y0<2))return{p:s,yaw:a?o>0?0:Math.PI:o*Math.PI/2}}return{p:G(-52.4,0,0),yaw:Math.PI}}function m5(e,t){if(e.player.car||e.cars.some(t=>!t.dead&&!t.sealed&&t.driver===`nessuno`&&Y(t.pos,e.player.pos)<16))return;let n=p5(e,5,30);Y(n.p,e.player.pos)<31&&e.car(t,n.p.x,n.p.z,n.yaw,void 0,d5)}var h5=[{id:`gara`,name:`Corsa dei Mille`,icon:`C`,color:`#ff8f3c`,pos:m6.gara,who:`nico`,pay:1200,before:[[`nico`,`Capo! I ragazzi del porto dicono di essere i più veloci di Leonese.`,`largo`],[`leo`,`E tu che gli hai detto?`],[`nico`,`Che tu fai il giro della città a occhi chiusi. Ehm… però tienili aperti, eh!`]],after:[[`nico`,`Hai lasciato mezza gomma sull'asfalto! Stanno ancora cercando le parole.`],[`leo`,`Digli che la prossima volta parto con calma.`]],lost:`Troppo lento: i ragazzi del porto ridono`,*run(e,t){if(!(yield*Tx(e,e.car(`sportiva`,-5.7,84,0,0xa8701c,d5),`Sali sulla Falco GT`)))return!1;for(let t of[`3`,`2`,`1`])e.ui.banner(t),Q.click(),yield*mx(e,.7);return e.ui.banner(`Via!`),Q.horn(),yield*wx(e,[[G(0,0,104),G(58,0,116),G(116,0,87),G(116,0,29),G(58,0,0),G(0,0,0),G(-58,0,-29),G(-58,0,29),G(-29,0,58),G(0,0,84)],[G(0,0,104),G(-58,0,116),G(-116,0,58),G(-116,0,-29),G(-58,0,-58),G(0,0,-58),G(58,0,-29),G(58,0,29),G(29,0,58),G(0,0,84)]][t%2],Math.max(15,22-t),5,`Corsa dei Mille: passa dai checkpoint`)}},{id:`furto`,name:`Auto su commissione`,icon:`A`,color:`#58c4e8`,pos:m6.furto,who:`mara`,pay:1400,before:[[`mara`,`Leo, ho un cliente con gusti precisi: vuole un'auto e la vuole intera.`,`largo`],[`leo`,`Intera quanto?`],[`mara`,`Intera che se la strisci te la fai pagare meno. Vai piano, se sai come si fa.`]],after:[[`mara`,`Motore perfetto. Tu invece sei tutto spettinato.`],[`leo`,`È il vento della velocità, Mara.`]],lost:`L'auto è andata: il cliente ha cambiato idea`,*run(e,t){let n=[`sportiva`,`suv`,`blindata`,`taxi`][t%4],r=p5(e,60,190),i=e.car(n,r.p.x,r.p.z,r.yaw,void 0,d5);if(i.hp=i.maxHp*=1.5,e.ui.say(`Mara`,`Cerco una ${E4[n].name}. Te la segno sulla mappa.`,5),e.squad(t?[`fante`,`fante`,`corridore`]:[`fante`,`fante`],r.p.x,r.p.z,7,!1,d5),!(yield*Tx(e,i,`Ruba la ${E4[n].name}`))||(e.ui.say(`Leonardo`,`Presa! Adesso senza un graffio… più o meno.`,3),t&&e.later(4,()=>s5(e,d5)),!(yield*e5(e,i,m6.officina,`Porta l'auto all'Officina di Mara`,110))))return!1;let a=Math.round(i.hp/i.maxHp*E4[n].value);return e.player.exitCar(!0),i.gone=!0,e.reward(a,`Bonus carrozzeria`),!0}},{id:`scorta`,name:`Scorta Zio Tano`,icon:`S`,color:`#c9c4b6`,pos:m6.scorta,who:`tano`,pay:1700,before:[[`tano`,`Ragazzo, devo andare a trovare la mia vecchia maestra. Compie cento anni.`,`largo`],[`leo`,`E serve la scorta per una torta?`],[`tano`,`Gli uomini di Ferro sanno dove passo. E la torta è alla crema: deve arrivare intera.`]],after:[[`tano`,`La torta è salva e io pure. In quest'ordine d'importanza.`],[`leo`,`Quando vuoi, Zio.`]],lost:`L'auto di Tano è distrutta: lui sta bene, la torta no`,*run(e,t){let n=e.car(`blindata`,-60.7,-34,0,1052947,d5);n.hp=n.maxHp=1300,c5(e,3);let r=b2([G(29,0,58),G(58,0,87),G(29,0,-58)]),i=x4(n.pos,r),a=e=>{let t=Math.max(1,Math.min(i.length-2,Math.round((i.length-1)*e)));return i[t]};return yield*i5(e,n,r,`Scorta l'auto di Zio Tano`,[{at:a(.4),kinds:gx(4+t,`fante`,`corridore`)},{at:a(.8),kinds:[...gx(4+t,`fante`,`corridore`),`pesante`]}])}},{id:`corriere`,name:`Segui il corriere`,icon:`P`,color:`#c79be8`,pos:m6.corriere,who:`nico`,pay:1500,before:[[`nico`,`Vedi quel furgone? Porta la paga di tutti gli uomini di Ferro.`,`largo`],[`leo`,`Allora lo fermiamo.`],[`nico`,`No! Lo seguiamo zitti zitti fino al nascondiglio. Poi li lasciamo tutti in mutande.`],[`leo`,`Nico, a volte sei quasi intelligente.`]],after:[[`nico`,`Hai visto le loro facce? Senza paga nessuno vuole più lavorare per Ferro!`]],lost:`Il corriere ti è scappato`,*run(e,t){let n=e.car(`furgone`,-44,55.3,-Math.PI/2,5070960,d5);if(m5(e,`berlina`),yield*Ex(e,`Prendi un'auto per il pedinamento`),e.quit)return!1;let r=b2([[G(-58,0,58),G(-58,0,0),G(0,0,0),G(0,0,-58),G(58,0,-58),G(58,0,-29)],[G(-58,0,58),G(-116,0,58),G(-116,0,0),G(-58,0,0),G(0,0,0),G(0,0,58),G(29,0,58)]]);if(n.setNodes([G(-44,0,58),...r]),n.lawful=!1,!(yield*r5(e,n,`Segui il corriere senza farti scoprire`)))return!1;let i=n.pos.clone();return e.ui.banner(`Il nascondiglio!`),e.squad([...gx(4+t,`fante`,`corridore`),`pesante`],i.x,i.z,11,!0,d5),(yield*t5(e,d5,`Metti fuori gioco le guardie`,i))?yield*n5(e,`borsa`,[0,1,2].map(()=>u5(e,i.x,i.z,11)),`Raccogli le borse della paga`):!1}},{id:`bersaglio`,name:`Bersaglio: il Contabile`,icon:`B`,color:`#ff6a55`,pos:m6.bersaglio,who:`rocco`,pay:1900,before:[[`rocco`,`Il Contabile di Ferro è in città. Ha il libro con tutti i loro segreti.`,`largo`],[`leo`,`Dov'è?`],[`rocco`,`In giro su un'auto blindata. Appena ti vede, scappa. Fermalo e prendi il libro.`]],after:[[`conta`,`Va bene, va bene! Il libro è tuo! Ma non toccarmi gli occhiali!`,`primo`],[`leo`,`Vai a casa e cambia lavoro. Magari insegna matematica.`]],lost:`Il Contabile è fuggito`,*run(e,t){if(m5(e,`sportiva`),yield*Ex(e,`Prendi un'auto veloce`),e.quit)return!1;let n=f5(e,40,90),r=e.car(`blindata`,n.x,n.z,0,2759453,d5);return r.hp=r.maxHp=420+t*60,r.wander(n,G(n.x,0,n.z+(n.z>60?-58:58))),t&&s5(e,d5),yield*a5(e,r,`Ferma l'auto del Contabile`)}},{id:`difesa`,name:`Difendi il Faro`,icon:`D`,color:`#7ddc8a`,pos:m6.difesa,who:`mara`,pay:1800,before:[[`mara`,`Sto montando un'antenna: così ascoltiamo la radio di Ferro.`,`largo`],[`leo`,`Quanto ti serve?`],[`mara`,`Meno di un minuto. Il problema è che la sentono anche loro.`],[`leo`,`Che vengano. Tu avvita, al resto pensiamo noi.`]],after:[[`mara`,`Antenna accesa! Senti: litigano per chi deve lavare i piatti.`],[`leo`,`Informazione preziosissima.`]],lost:`L'antenna è rimasta spenta`,*run(e,t){let n=G(-66.8,0,32),r=e.prop(`centralina`,n.x,n.z,0);c5(e,3),l5(e,-64,38);let i=yield*o5(e,m6.difesa,17,42,`Difendi l'antenna`,gx(4+Math.min(4,t),`fante`,`corridore`),d5,11,9);return e.unprop(r),i&&(yield*t5(e,d5,`Elimina gli ultimi assalitori`))}},{id:`consegne`,name:`Pizza Express`,icon:`Z`,color:`#ffd35a`,pos:m6.consegne,who:`nico`,pay:1100,before:[[`nico`,`Emergenza! Il fattorino della pizzeria si è rotto il motorino.`,`largo`],[`leo`,`Io sono il boss di Leonese, Nico. Non porto le pizze.`],[`nico`,`Le pizze sono per i nostri ragazzi. E una è per te, doppia mozzarella.`],[`leo`,`…Dammi le chiavi.`]],after:[[`nico`,`Tutte calde! La tua però l'ho assaggiata. Un pochino.`],[`leo`,`Nico, manca metà pizza.`]],lost:`Le pizze si sono raffreddate`,*run(e,t){if(m5(e,`taxi`),yield*Ex(e,`Prendi un'auto per le consegne`),e.quit)return!1;let n=e.time+Math.max(80,115-t*6);for(let t=0;t<4;t++){let{p:r}=p5(e,45,120),i=e.prop(`pizza`,r.x,r.z,2.6),a=yield*Cx(e,r,5.5,`Consegna la pizza ${t+1} di 4`,Math.max(1,n-e.time));if(e.unprop(i),!a)return!1;e.reward(120,`Mancia`),e.ui.toast(b2([`Buon appetito!`,`Era ora, avevo fame!`,`Grazie, boss!`,`Tieni il resto!`]),1.6)}return!0}},{id:`avamposto`,name:`Smantella l'avamposto`,icon:`X`,color:`#e0705a`,pos:m6.avamposto,who:`rocco`,pay:1700,before:[[`rocco`,`Ferro ha piazzato un generatore per il suo avamposto. Lo spegniamo?`,`largo`],[`leo`,`Con le cattive.`]],after:[[`rocco`,`Pulito. Ferro deve comprare un altro generatore. E un altro avamposto.`]],lost:`L'avamposto è ancora in piedi`,*run(e,t){let n=f5(e,55,130);c5(e,3);let r=G(n.x,0,n.z),i=e.struct(`generatore`,r.x+3.2,0,r.z+3.2,0,d5);e.squad([...gx(4+t,`fante`,`fante`,`corridore`),`pesante`],r.x,r.z,10,!1,d5);let a=yield*t5(e,d5,`Smantella l'avamposto e il generatore`,r);return i.release(),a}},{id:`blindato`,name:`Caccia al blindato`,icon:`T`,color:`#d84a3a`,pos:m6.blindato,who:`tano`,pay:2400,before:[[`tano`,`Un blindato di Ferro blocca la strada del pane. Mezza città senza focaccia!`,`largo`],[`leo`,`Questo è troppo. Nessuno tocca la focaccia.`]],after:[[`tano`,`Il panettiere ti manda un sacco di focaccia. Io ne ho già mangiata metà.`]],lost:`Il blindato blocca ancora la strada`,*run(e,t){let n=f5(e,60,140),r=e.struct(`blindato`,n.x,0,n.z+(n.z>60?-26:26),0,d5);c5(e,3),e.squad(gx(3+t,`fante`,`corridore`),r.pos.x,r.pos.z,9,!1,d5),e.ui.boss(r);let i=yield*t5(e,d5,`Distruggi il blindato`,r.pos);return e.ui.boss(null),r.release(),i}}];function g5(e){let t=y4(e),n=G(e.x-t.at.x,0,e.z-t.at.z).normalize();return{at:G(e.x+n.x*3.7,0,e.z+n.z*3.7),yaw:Math.atan2(-n.x,-n.z)}}function*_5(e){let t={id:`officina`,name:`Officina di Mara: vendi auto`,icon:`M`,color:`#f0a63a`,pos:m6.officina},n=[...h5,t],r=n.map(t=>e.mark(t)),i=h5.map(t=>{let n=g5(t.pos);return e.npc(t.who,n.at.x,n.at.z,n.yaw)});e.npc(`mara`,m6.officina.x-4.2,m6.officina.z+.9,Math.PI/2);let a=t=>{e.places=t?n:[];for(let e of[...r,...i])e.visible=t};a(!0);let o=!0,s=null,c=e.time+6;for(;;){let t=e.player;if(t.car&&hx(e,m6.officina,7)?e.ui.goal(`Officina di Mara`,`Scendi qui per vendere: ${x2(v5(t.car))}`):e.ui.goal(`Leonese è tua: scegli cosa fare`,e.time>c?y5(e,n):`I simboli colorati sul radar sono le attività`),s&&!t.car&&!s.dead&&Y(s.pos,m6.officina)<8){let t=v5(s);s.gone=!0,e.reward(t,`Venduta: ${s.name}`),e.ui.say(`Mara`,b2([`Bella! Domani è già di un altro colore.`,`Questa la smonto e la rimonto meglio.`,`Ne hai altre? Il garage ha ancora posto.`]),4),Q.cash()}s=t.car;let r=h5.find(n=>hx(e,n.pos,3.4)&&!t.vehicle&&Math.abs(t.car?.speed??0)<7);if(!r)o=!0;else if(o){o=!1;let n=X.d.side[r.id]??0,i=g5(r.pos);a(!1),e.busy=!0,e.quit=!1,t.car&&(t.car.vel.set(0,0,0),t.car.speed=0),yield*bx(e,i.at,i.yaw,[r.who],r.before),e.ui.title(`Attività`,r.name);let s=yield*r.run(e,n);if(e.objective=null,e.fx.marker(null),s){let i=Math.round(r.pay*(1+Math.min(8,n)*.2)+X.d.conquered.length*25);e.reward(i,r.name),X.d.side[r.id]=n+1,X.write(),Q.fanfare(),e.ui.banner(`Attività completata`,x2(i)),yield*mx(e,1.6),t.vehicle||(yield*bx(e,t.pos.clone(),t.car?.yaw??t.yaw,r.after[0][0]===`leo`?[r.who]:[r.after[0][0]],r.after))}else e.ui.banner(e.quit?`Attività abbandonata`:`Attività fallita`,e.quit?``:r.lost),Q.fail();e.sweep(d5);for(let t of e.actors)t.tag.startsWith(`agguato`)&&(t.gone=!0);e.busy=e.quit=!1,a(!0),o=!1}yield}}var v5=e=>Math.round(e.spec.value*(.25+.75*(e.hp/e.maxHp))/10)*10;function y5(e,t){let n=t.reduce((t,n)=>Y(t.pos,e.player.pos)<Y(n.pos,e.player.pos)?t:n);return`Più vicino: ${n.icon} ${n.name}, ${Math.round(Y(n.pos,e.player.pos))} m`}var b5=G(80,0,-68.6),x5=G(80,0,-63.4),S5=m6.piazza;function*C5(e,t,n){(yield*t)||(yield*Sx(e,n))}var w5={title:`Casa nostra`,short:`Ruba un'auto, corri da Mara e riprenditi la piazza.`,map:`citta`,env:`tramonto`,reward:3e3,*run(e,t){let n=[[S5.x,S5.z,0],[-30,-9,0],[48.6,36,Math.PI/2],[4,72,Math.PI],[S5.x,S5.z,Math.PI]][t];e.player.reset(n[0],n[1],n[2]),e.traffic=6,e.crowd=8;let r=t<2?e.car(`berlina`,-30,-5.75,-Math.PI/2,8331050):null;t<1&&(yield*bx(e,S5,0,[`tano`,`nico`],[[`tano`,`Leonardo, guardati intorno. Questa piazza porta il tuo nome.`,`alto`],[`tano`,`Ma da stamattina gli uomini di Ferro fermano la gente e chiedono il pizzo perfino al gelataio.`],[`leo`,`Ferro. Quello del cortile della scuola, nel 2009.`],[`nico`,`Proprio lui, capo. Il bullo che ti rubava la merenda. Adesso si fa chiamare "Comandante".`],[`leo`,`A tredici anni ho abbassato la testa. Adesso ne ho trentuno e ho una banda intera.`],[`tano`,`Prima regola: un boss non va a piedi. Passa da Mara, all'Officina. Ti serve gente fidata.`],[`nico`,`Lì c'è una berlina rossa. Il proprietario è un amico di Ferro. Cioè… era sua.`]],!0),yield*C5(e,Tx(e,r,`Ruba la berlina rossa`),`L'auto è distrutta`)),t<2&&(e.checkpoint=1,t===1&&e.player.enterCar(r),e.ui.say(`Nico`,`Mara chiude tra poco! Passa dai checkpoint e fai fischiare le gomme!`,5),yield*C5(e,wx(e,[G(-58,0,0),G(-58,0,50),G(0,0,58),G(44,0,58),m6.officina],50,9,`Corri all'Officina di Mara`),`Mara ha chiuso l'officina`),e.player.car&&(e.player.car.vel.multiplyScalar(.2),e.player.exitCar(!0)),e.player.pos.set(48.6,.16,36)),t<3&&(e.checkpoint=2,t<2&&(yield*bx(e,G(48.4,0,36),Math.PI/2,[`mara`],[[`mara`,`Leonardo! Hai parcheggiato sopra il mio piede. Quasi.`,`largo`],[`leo`,`Mara, mi serve la tua officina. E la tua testa.`],[`mara`,`La testa costa di più. Però Ferro mi ha portato via tre casse di attrezzi: riportamele e siamo a posto.`],[`leo`,`Dove le tiene?`],[`mara`,`All'avamposto di Via del Mercato. Portati i ragazzi: loro non bussano.`]])),c5(e,4),e.squad(gx(6,`fante`,`fante`,`corridore`),0,56,10,!1,`a1`),l5(e,9.4,70),yield*t5(e,`a1`,`Libera l'avamposto di Via del Mercato`,G(0,0,58)),e.ui.say(`Leonardo`,`Avamposto libero! Adesso le casse di Mara.`,4),yield*n5(e,`cassa`,[u5(e,-9,49,3),u5(e,9,68,3),u5(e,-20,58,4)],`Recupera le casse di Mara`),yield*xx(e,[[`mara`,`Tutte e tre? Allora sei affidabile. Sono dei vostri.`],[`nico`,`Capo! CAPO! Ferro ha saputo tutto: sta mandando i suoi in piazza!`],[`leo`,`Che nessuno tocchi il leone di bronzo. Arrivo.`]])),t<4&&(e.checkpoint=3,c5(e,4),e.car(`suv`,5.75,40,Math.PI,2901044),yield*C5(e,Cx(e,G(-29,0,-8),15,`Torna in Piazza Leonardo: prendi un'auto`,100),`La piazza è caduta`)),e.checkpoint=4,e.player.car&&e.player.exitCar(!0),e.traffic=0,c5(e,4),l5(e,p6.x+9,p6.z+3),e.ui.banner(`Difendi la piazza!`),yield*o5(e,p6,24,45,`Difendi Piazza Leonardo`,gx(5,`fante`,`corridore`),`w`,12,10),yield*t5(e,`w`,`Caccia gli ultimi uomini di Ferro`),yield*bx(e,S5,0,[`nico`,`mara`,`tano`],[[`nico`,`Scappano! Uno ha perso perfino una scarpa!`,`largo`],[`mara`,`Numero quarantadue. La metto in vetrina.`],[`tano`,`Bravo, ragazzo. Ma Ferro non perde mai senza fare dispetti.`],[`leo`,`Che ci provi. Da oggi a Leonese nessuno abbassa più la testa.`]]),e.victory(w5.reward)}},T5={title:`La notte senza luce`,short:`Blackout: trova i fusibili, proteggi Mara, scappa nella notte.`,map:`citta`,env:`blackout`,reward:4e3,*run(e,t){let n=G(49.5,0,-29),r=[[S5.x,S5.z,0],[44,-52.2,Math.PI],[54,-29,0]][t];e.player.reset(r[0],r[1],r[2]),e.player.torch=!0;let i=e.prop(`centralina`,n.x,n.z,0);if(i.rotation.y=Math.PI/2,e.map.col.add(n.x,n.z,.9,1.6,0,2.1),t<1){yield*bx(e,S5,0,[`mara`,`tano`],[[`tano`,`Chi ha spento Leonese? Non vedo nemmeno i miei baffi!`,`largo`],[`mara`,`Ferro ha rubato i fusibili della centralina. Niente luce, niente radio, niente gelato.`],[`leo`,`Il gelato è una faccenda seria. Dove sono?`],[`mara`,`Li hanno buttati in giro per la città. Brillano di azzurro: con la torcia li vedi.`],[`tano`,`Attento, ragazzo. Al buio i suoi uomini si muovono come gatti.`]],!0),e.allies(2),e.ui.say(`Leonardo`,`Torce accese${e.input.touch?``:` (tasto F)`}. State vicini.`,4);let t=[u5(e,-49,18,4),u5(e,9.5,-46,4),u5(e,9.5,34,4)];for(let n of t)e.squad(gx(3,`corridore`,`fante`),n.x,n.z,9,!1,`n`);l5(e,-9.5,9.5),yield*n5(e,`fusibile`,t,`Trova i fusibili nel buio`),e.ui.say(`Mara`,`Li hai! Ti aspetto alla centralina di Via dei Mille.`,5),yield*Cx(e,G(54,0,-29),6,`Porta i fusibili alla centralina`),e.player.car&&e.player.exitCar(!0)}if(t<2){e.checkpoint=1,c5(e,3);let t=e.npc(`mara`,51.4,-29,-Math.PI/2);l5(e,50,-20),e.ui.say(`Mara`,`Mi serve un minuto. Voi tenetemi lontani quei brutti ceffi!`,5),yield*o5(e,G(54,0,-29),15,45,`Proteggi Mara mentre ripara la luce`,gx(4,`corridore`,`corridore`,`fante`),`x`,10,9),e.unprop(t),e.mood(`notte`),Q.fanfare(),e.ui.banner(`Luce!`),e.fx.sparks(G(n.x,2.4,n.z),30,5822719,6),yield*t5(e,`x`,`Elimina chi è rimasto`),yield*bx(e,G(50.2,0,-36),0,[`mara`],[[`mara`,`E luce fu! Applausi, prego.`,`largo`],[`leo`,`Sei un genio. Perché sento dei motori?`],[`mara`,`Perché adesso ci vedono anche loro. Rocco ci aspetta all'eliporto: guida tu, io chiudo gli occhi.`]])}e.checkpoint=2,t>1&&e.mood(`notte`);let a=e.car(`suv`,63.75,-29,Math.PI,2375772);a.hp=a.maxHp=700,yield*C5(e,Tx(e,a,`Sali sul fuoristrada con Mara`),`Il fuoristrada è distrutto`),e.later(2,()=>{e.mode===`play`&&s5(e,`inseg`)}),e.later(9,()=>{e.mode===`play`&&s5(e,`inseg`)}),e.ui.say(`Mara`,`Ci seguono! Non passare di lì, è bloccato… fai il giro largo!`,5),yield*C5(e,wx(e,[G(58,0,0),G(100,0,0),G(116,0,-30),G(110,0,-58)],48,8,`Semina gli inseguitori`),`Vi hanno raggiunti`),yield*C5(e,e5(e,a,x5,`Raggiungi l'eliporto`,45),`Vi hanno raggiunti`),e.sweep(`inseg`),e.player.exitCar(!0),yield*bx(e,b5,Math.PI,[`mara`,`rocco`],[[`mara`,`Siamo vivi? Posso aprire gli occhi?`,`largo`],[`rocco`,`Io sono Rocco. Quello lì è il mio elicottero. Si chiama Gina.`],[`leo`,`Rocco, sai far volare la Gina sopra le navi di Ferro?`],[`rocco`,`Se mi trovi il carburante, la Gina vola anche sopra la luna.`]]),e.victory(T5.reward)}},E5={title:`Furto e volo`,short:`Pedina il corriere, ruba il carburante e prendi il cielo.`,map:`citta`,env:`volo`,reward:5e3,*run(e,t){let n=[[74,-66.5,0],[29,70,Math.PI],[d6.x,d6.z,-2.35],[d6.x,d6.z,-2.35]][t];e.player.reset(n[0],n[1],n[2]),e.crowd=t<2?8:0,e.traffic=t<2?5:3;let r=e.spawnHeli(d6.x,d6.y,d6.z),i=null;if(t<1){yield*bx(e,b5,Math.PI,[`rocco`,`nico`],[[`rocco`,`Gina è pronta. Il serbatoio invece è asciutto come il deserto.`,`largo`],[`nico`,`Il carburante ce l'ha Ferro! C'è un furgone che va al deposito proprio adesso.`],[`leo`,`Allora lo seguiamo fino a casa.`],[`rocco`,`Non farti vedere, però. Se ti scopre, cambia strada e addio serbatoio.`]],!0);let t=e.car(`sportiva`,74,-63.75,-Math.PI/2,1382170);i=e.car(`furgone`,30,-60.7,-Math.PI/2,6965810),yield*C5(e,Tx(e,t,`Sali sulla Falco GT`),`L'auto è distrutta`),i.setNodes([G(30,0,-58),G(0,0,-58),G(0,0,0),G(-58,0,0),G(-58,0,58),G(0,0,58),G(24,0,58)]),i.lawful=!1,yield*C5(e,r5(e,i,`Segui il furgone del carburante`),`Il furgone è sparito nel traffico`),i.driver=`nessuno`,yield*xx(e,[[`nico`,`È il deposito dello Scalo Merci! Guarda quante guardie, capo.`],[`leo`,`Il furgone è pieno e ha le chiavi nel cruscotto. Che gentili.`]])}t<2&&(e.checkpoint=1,i??=e.car(`furgone`,24,60.7,Math.PI/2,6965810),i.sealed=!1,i.hp=i.maxHp=850,c5(e,3),e.squad([`fante`,`fante`,`pesante`,`corridore`,`fante`],i.pos.x,62,11,!1,`dep`),l5(e,14,48.5),yield*C5(e,Tx(e,i,`Ruba il furgone del carburante`),`Il carburante è saltato in aria`),e.ui.say(`Leonardo`,`Preso! Rocco, scalda la Gina: arrivo con la spesa.`,4),e.later(3,()=>{e.mode===`play`&&s5(e,`inseg`)}),yield*C5(e,e5(e,i,x5,`Porta il carburante all'eliporto`,120),i.dead?`Il carburante è saltato in aria`:`Troppo tardi: la nave di Ferro è salpata`),e.sweep(`inseg`),e.sweep(`dep`),e.player.exitCar(!0),yield*bx(e,b5,Math.PI,[`rocco`],[[`rocco`,`Senza una goccia versata! Gina, bevi piano.`,`largo`],[`leo`,`Adesso tocca a me guidare. Dove sono le difese di Ferro?`],[`rocco`,`Contraerea in città, motovedette a nord. E occhio: anche lui ha degli elicotteri.`]]),e.player.pos.set(d6.x,.35,d6.z));for(let t of e.actors)t.team===`a`&&!t.riding&&(t.gone=!0);if(e.crowd=0,e.player.yaw=-2.35,e.player.board(r),t>2&&(r.pos.y=45,r.landed=!1,r.power=1),t<3){e.checkpoint=2,e.ui.say(`Leonardo`,`Tieni premuto ${e.input.touch?`Sali`:`E`} per salire. Oggi il cielo di Leonese è mio.`,5),e.struct(`antiaerea`,-58,0,29,0,`t`),e.struct(`antiaerea`,58,0,29,0,`t`),e.struct(`radar`,0,0,-87,0,`t`),e.struct(`motovedetta`,-30,-1.5,-160,0,`t`),e.struct(`motovedetta`,60,-1.5,-172,0,`t`),e.squad(gx(4,`fante`),0,-78,8,!1,`fanti`);let t;for(;(t=e.left(`t`))>0;){let n=e.actors.filter(e=>e.tag===`t`&&!e.dead).sort((e,t)=>Y(e.pos,r.pos)-Y(t.pos,r.pos));e.objective=n[0].pos,e.ui.goal(`Distruggi le difese nemiche`,`Obiettivi rimasti: ${t} · più vicino: ${n[0].name}, ${Math.round(Y(n[0].pos,r.pos))} m`),yield}r.hp=Math.min(r.maxHp,r.hp+200)}for(e.checkpoint=3,e.ui.say(`Rocco`,`Attento! Due elicotteri nemici in avvicinamento!`,4),e.enemyHeli(-150,55,-90,`eli`),e.enemyHeli(-140,50,100,`eli`);e.left(`eli`)>0;){let t=e.actors.filter(e=>e.tag===`eli`&&!e.dead);e.objective=t[0].pos,e.ui.goal(`Abbatti gli elicotteri nemici`,`Rimasti: ${t.length}`),yield}e.ui.say(`Leonardo`,`Cielo pulito. Riporto la Gina a casa.`,4);let a=G(d6.x,0,d6.z);for(e.objective=a,e.fx.marker(a);!(r.landed&&hx(e,a,9));)e.ui.goal(`Atterra sull'eliporto`,`${Math.round(Y(r.pos,a))} m · quota ${Math.max(0,Math.round(r.altitude))} m · ${e.input.touch?`tieni premuto Scendi`:`Q per scendere`}`),yield;e.fx.marker(null),yield*bx(e,b5,Math.PI,[`rocco`,`mara`],[[`rocco`,`Un solo graffio! La Gina ti adora.`,`largo`],[`mara`,`Leo, dalla radio di Ferro: chi paga tutto è un certo Barone. Ha una villa con piscina.`],[`leo`,`Una piscina? Porto il costume.`],[`mara`,`Porta anche il fucile. Dicono che in quella piscina non ci siano paperelle.`]]),e.victory(E5.reward)}},e7={title:`Il Boss della Piscina`,short:`Belve, valvole e segreti nella villa del Barone.`,map:`piscina`,env:`piscina`,reward:7e3,*run(e,t){e.player.reset(0,29,Math.PI);let n=e.soldier(`barone`,0,-27,!1,`boss`);n.passive=n.invulnerable=!0,n.pos.y=1,n.yaw=0;let r=e.add(new lx(e));if(l5(e,-12,27),l5(e,30,8),t<1&&(yield*bx(e,G(0,0,22.4),0,[`nico`],[[`nico`,`Capo, in quell'acqua c'è una pinna. Le piscine normali non hanno la pinna.`,`alto`],[`barone`,`Benvenuto, Leonardo! Ti piacciono i miei cuccioli? Non mangiano da ieri.`],[`leo`,`Barone, sei tu che paghi Ferro?`],[`barone`,`Io pago tutti. Con Leonese in mano mia, ogni nave del Mediterraneo dovrà chiedermi permesso.`],[`nico`,`Io… ti aspetto in macchina. Per sicurezza. Della macchina.`]],!0),e.ui.say(`Leonardo`,`Lontano dal bordo: lo squalo salta fuori.`,5),e.add(new ux(e)).tag=`b1`,e.add(new dx(e,-26,-8)).tag=`b1`,e.add(new dx(e,26,-10)).tag=`b1`,yield*t5(e,`b1`,`Neutralizza coccodrillo e cobra reali`),l5(e,12,27)),t<2){e.checkpoint=1,e.ui.say(`Mara`,`Leo, ho la pianta della villa: quattro valvole chiudono lo squalo nella sua gabbia!`,6),e.add(new px(e,-34,-24)).tag=`b2`;let t=[G(-24.4,0,15),G(24.4,0,15),G(24.4,0,-14.4),G(-24.4,0,-14.4)].map(t=>({p:t,m:e.prop(`valvola`,t.x,t.z,0),k:0})),n=e.time,i=t.length;for(;i>0;){let r=e.time-n,a=t.filter(e=>e.k<2.2).sort((t,n)=>Y(t.p,e.player.pos)-Y(n.p,e.player.pos))[0];n=e.time;let o=hx(e,a.p,2.1);o&&(a.k+=r,a.m.rotation.y+=r*5),e.objective=a.p,e.fx.marker(o?null:a.p),e.ui.goal(`Chiudi le valvole della vasca`,o?`Gira! ${Math.min(100,Math.round(a.k/2.2*100))}%`:`Rimaste: ${i} · ${Math.round(Y(a.p,e.player.pos))} m`),a.k>=2.2&&(i--,Q.check(),e.fx.splash(a.p,16),i===2&&(e.ui.say(`Il Barone`,`Giù le mani dalle mie valvole! Ombra, pensaci tu!`,4),e.add(new px(e,34,-24)).tag=`b2`)),yield}e.objective=null,r.dead||(r.gone=!0,e.fx.splash(G(r.pos.x,0,r.pos.z),40,2),Q.splash()),e.ui.banner(`Squalo in gabbia!`),yield*t5(e,`b2`,`Neutralizza le pantere nere`),l5(e,0,28)}else r.gone=!0;e.checkpoint=2,e.ui.banner(`BOSS: IL BARONE`),Q.impact(),e.ui.say(`Il Barone`,`Basta giochi. Adesso te la vedi con me!`,4),n.passive=n.invulnerable=!1,n.alert=!0,e.ui.boss(n);let i=0;for(;!n.dead;)i<1&&n.hp<n.maxHp*.6&&(i=1,e.add(new ux(e)).tag=`b3`,e.ui.say(`Il Barone`,`Bestiolina, a cuccia no: a pranzo!`,3),l5(e,-30,8)),i<2&&n.hp<n.maxHp*.3&&(i=2,e.add(new px(e,30,-24)).tag=`b3`,e.ui.say(`Il Barone`,`Finiscilo, ombra nera!`,3),l5(e,30,12)),e.objective=n.pos,e.ui.goal(`Sconfiggi il Barone`,`Schiva i razzi: muoviti sempre`),yield;e.ui.boss(null);for(let t of e.actors)t.team===`e`&&!t.dead&&(t.bounty=0,t.hurt(1e6));yield*mx(e,2.2),yield*bx(e,G(0,0,22.4),0,[`barone`,`nico`],[[`barone`,`Mi arrendo! Prendi la villa, prendi tutto! Ma non dire allo squalo che ho perso.`,`largo`],[`leo`,`Dimmi dov'è Ferro.`],[`barone`,`Chiuso nella Roccaforte. Il cancello è d'acciaio: a mani nude non lo apri.`],[`nico`,`Mara sta caricando un furgone di botti di Capodanno. Tantissime botti.`],[`leo`,`Allora stanotte si festeggia.`]]),e.victory(e7.reward)}},t7={title:`La Presa Finale`,short:`Scorta il furgone, assalta la Roccaforte, insegui Ferro.`,map:`citta`,env:`assalto`,reward:12e3,*run(e,t){let n=[[S5.x,S5.z,0],[-58,-76,-2.4],[-58,-87,-1.57],[-60.5,-78,0]][t],r=G(f6.x+20,0,f6.z);if(e.player.reset(n[0],n[1],n[2]),t<1){yield*bx(e,S5,0,[`tano`,`mara`,`rocco`],[[`tano`,`Ci siamo tutti. Diciotto anni fa eri un ragazzino con la merenda rubata. Guardati adesso.`,`alto`],[`mara`,`Il furgone è carico. Se prende troppi colpi, i fuochi li vediamo da qui.`],[`rocco`,`Guido io. Tu tienimi puliti i fianchi.`],[`leo`,`Il cancello salta, noi entriamo, Ferro esce. Per sempre.`],[`tano`,`E ricorda, ragazzo: un bullo fa paura. Un boss protegge.`]],!0),e.allies(5);let t=e.car(`furgone`,-13,-2.7,-Math.PI/2,0xb9b5a8);t.hp=t.maxHp=1500,t.name=`Furgone dei botti`,yield*C5(e,i5(e,t,G(-58,0,-84),`Scorta il furgone fino alla Roccaforte`,[{at:G(-58,0,-30),kinds:gx(5,`fante`,`corridore`)},{at:G(-58,0,-62),kinds:[...gx(5,`fante`,`corridore`),`pesante`]}]),`Il furgone è esploso troppo presto`),e.ui.say(`Rocco`,`Freno a mano tolto, io salto giù! Tutti al riparo!`,4),yield*mx(e,2.6),t.gone=!0,e.player.car&&e.player.exitCar(!0)}e.openGate(t<2),t<2&&(e.checkpoint=1,e.ui.say(`Leonardo`,`Cancello aperto! Dentro, dentro, dentro!`,4),c5(e,6),l5(e,-60,-92),yield*mx(e,.5),e.squad([`pesante`,`fante`,`fante`,`fante`,`pesante`,`fante`,`corridore`,`corridore`],f6.x+8,f6.z,13,!0,`f3`),yield*t5(e,`f3`,`Conquista il cortile della Roccaforte`,G(f6.x+9,0,f6.z)),yield*bx(e,G(f6.x+12,0,f6.z),-Math.PI/2,[`ferro`],[[`ferro`,`Ma guarda chi si vede: Leonardino della seconda B.`,`largo`],[`leo`,`Ferro. Nel 2009 eravate in cinque contro uno.`],[`ferro`,`E tu scappavi. Perché oggi dovrebbe essere diverso?`],[`leo`,`Perché oggi non sono solo. E non scappo più.`]]));let i=G(-60.7,0,-40);if(t<3){e.checkpoint=2,c5(e,6),l5(e,f6.x+15,f6.z+6),e.map.nav.flow(e.player.pos.x,e.player.pos.z);let t=e.soldier(`comandante`,f6.x+1,f6.z+4,!0,`boss`);e.ui.banner(`COMANDANTE FERRO`),Q.impact(),e.ui.boss(t);let n=0;for(;t.hp>t.maxHp*.12&&!t.dead;)n<2&&t.hp<t.maxHp*[.7,.4][n]&&(t.invulnerable=!0,e.ui.say(`Comandante Ferro`,n?`Tutti gli uomini su di loro!`:`Guardie! Scudo attivo!`,4),e.wave(n?[`pesante`,`corridore`,`corridore`,`fante`]:[`fante`,`fante`,`corridore`,`corridore`],`r`+n,14,34),l5(e,f6.x+12,f6.z-8),yield*t5(e,`r`+n,`Il comandante ha lo scudo: elimina le guardie`),t.invulnerable=!1,e.ui.toast(`Scudo disattivato: colpisci il comandante!`,3),n++),e.objective=t.pos,e.ui.goal(`Sconfiggi il Comandante Ferro`,`Usa le coperture e allontanati se carica l'onda d'urto`),yield;e.ui.boss(null),e.objective=null,t.gone=!0,yield*bx(e,G(f6.x+12,0,f6.z),-Math.PI/2,[`ferro`],[[`ferro`,`Basta! Ho… ho un appuntamento! Addio!`,`largo`],[`leo`,`Sta scappando verso l'auto. Nico, le chiavi!`],[`nico`,`Falco GT, serbatoio pieno, davanti al cancello! Prendilo, capo!`]]),e.player.pos.set(r.x+3.4,0,r.z)}e.checkpoint=3;let a=e.car(`sportiva`,-60.7,-84,0,0xc9c5b8);a.hp=a.maxHp=520,yield*C5(e,Tx(e,a,`Sali sulla Falco GT e insegui Ferro`),`Ferro è fuggito`);let o=e.car(`blindata`,i.x,i.z,0,2759453);o.name=`Auto di Ferro`,o.hp=o.maxHp=620,o.wander(G(-58,0,-58),G(-58,0,0)),e.later(12,()=>{e.mode===`play`&&s5(e,`inseg`)}),e.ui.say(`Leonardo`,`Stavolta sei tu che scappi, Ferro!`,4),yield*C5(e,a5(e,o,`Ferma l'auto di Ferro`),`Ferro è fuggito`),e.sweep(`inseg`);for(let t of e.actors)t.team===`e`&&!t.dead&&t.hurt(1e6);e.reward(5e3,`Comandante Ferro sconfitto`),yield*mx(e,1.8),e.player.car&&e.player.exitCar(!0),yield*bx(e,S5,0,[`ferro`,`tano`,`nico`],[[`ferro`,`Avanti, fallo. Vendicati. È quello che farei io.`,`largo`],[`leo`,`Lo so. Per questo tu sei un bullo e io sono il boss.`],[`leo`,`Prendi la prima nave e non tornare più a Leonese. Ah… Ferro?`],[`ferro`,`Che c'è?`],[`leo`,`Mi devi una merenda.`],[`nico`,`Leonese è nostra! Capo, e adesso?`],[`leo`,`Da bambino sognavo di conquistare tutto il pianeta. Tano, hai una mappa del mondo?`],[`tano`,`Ragazzo mio, ce l'ho in tasca dal 1996.`]]),e.victory(t7.reward)}},n7=[w5,T5,E5,e7,t7],r7=[-116,-58,0,58,116];function*i7(e){e.player.reset(S5.x,S5.z,0),e.spawnHeli(d6.x,d6.y,d6.z),e.openGate(!1),e.allies(2),e.traffic=11,e.crowd=12,e.car(`sportiva`,-36,-5.75,-Math.PI/2,8331050),X.d.tour||(X.d.tour=!0,X.write(),yield*bx(e,S5,0,[`tano`,`nico`],[[`tano`,`La città è tutta tua da girare, ragazzo. Prendi l'auto che vuoi: qui ti conoscono tutti.`,`alto`],[`nico`,`I simboli sul radar siamo noi! C'è sempre qualcosa da fare: corse, scorte, inseguimenti, pizze…`],[`tano`,`E Mara compra le auto che trovi. Non chiederle dove finiscono.`],[`leo`,`Con i soldi potenziamo le armi. E poi si parte alla conquista del mondo.`]]));let t=e.time+20,n=e.time+20,r=_5(e);for(;;){let i=e.time,a=e.player.pos;if(i>t){t=i+6;for(let t of e.actors)t.tag===`pattuglia`&&!t.dead&&(e.busy||Y(t.pos,a)>115)&&(t.gone=!0);if(!e.busy&&e.left(`pattuglia`)<4&&!(e.player.vehicle&&a.y>30)){e.map.nav.flow(a.x,a.z);for(let t=0;t<12;t++){let t=b2(r7)+J(-4,4),n=b2(r7)+J(-4,4),r=Math.hypot(t-a.x,n-a.z);if(!(r<55||r>100)){e.squad(b2([gx(3,`fante`),[`fante`,`fante`,`corridore`],[`fante`,`pesante`]]),t,n,5,!1,`pattuglia`);break}}}}i>n&&(n=i+30,!e.player.vehicle&&!e.player.car&&c5(e,2)),r.next(),yield}}function*a7(e,t){e.map.place=()=>`Fronte: ${t.name}`,e.player.reset(0,104,Math.PI);let n=t.level;e.openGate(!1),e.allies(3+Math.min(3,Math.floor(X.d.conquered.length/8)));let r=e=>{for(let t of e)t.hp=t.maxHp*=.85+n*.13,t.mul=.8+n*.07;return e};if(yield*bx(e,G(0,0,104),Math.PI,[`rocco`,`nico`],[[`rocco`,`Siamo arrivati: ${t.region}. Laggiù c'è ${t.name}.`,`largo`],[`nico`,b2([`Ho letto che qui si mangia benissimo!`,`Capo, io tengo la bandiera!`,`Difesa livello `+n+`. Ho visto di peggio. Forse.`])],[`leo`,`Banda di Leonese, avanti! Stasera ${t.name} avrà un nuovo boss.`]],!0),e.car(`blindata`,5.75,92,Math.PI,1052947).hp=900,e.car(`suv`,-5.75,92,Math.PI,2901044),r(e.squad(gx(4+Math.ceil(n/3),`fante`,`fante`,`corridore`),0,54,10,!1,`c0`)),l5(e,3,84),yield*t5(e,`c0`,`Sfonda la prima linea: ${t.name}`,G(0,0,56)),t.id%2){for(let[t,n]of[[52.5,14],[-52.5,14]]){let r=e.struct(`generatore`,t,0,n,0,`sab`);e.squad(gx(2,`fante`),r.pos.x,r.pos.z,7,!1,`sab`)}yield*t5(e,`sab`,`Sabota i generatori nemici`)}else yield*n5(e,`cassa`,[u5(e,48,9,5),u5(e,-48,9,5),u5(e,9,-46,5)],`Ruba i rifornimenti nemici`);c5(e,3),l5(e,2,30),yield*Cx(e,p6,13,`Raggiungi la piazza centrale`);let i=1+Math.floor(n/3);for(let t=0;t<i;t++)e.ui.banner(`Contrattacco ${t+1} di ${i}`),yield*mx(e,2),r(e.wave([...gx(4+Math.ceil(n/2),`fante`,`corridore`),...gx(Math.floor((n+t)/4),`pesante`)],`c`+(t+1),28,48,p6)),yield*t5(e,`c`+(t+1),`Respingi il contrattacco ${t+1} di ${i}`),l5(e,p6.x+9,p6.z+J(-6,6));if(n>=6){let t=e.struct(`blindato`,0,0,-20,0,`apc`);t.hp=t.maxHp*=.7+n*.06,e.ui.boss(t),yield*t5(e,`apc`,`Distruggi il blindato`,t.pos),e.ui.boss(null)}let a=0,o=e.time;for(e.fx.marker(p6),e.objective=p6;a<5;)hx(e,p6,13)&&(a+=e.time-o),o=e.time,e.ui.goal(`Resta in piazza e alza la bandiera di Leonese`,`${Math.min(100,Math.round(a*20))}%`),yield;e.fx.marker(null),e.victory(t.reward)}function o7(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function s7(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function c7(e){let t,n,r;e.length===2?(t=e===o7||e===s7?e:l7,r=n=e):(t=o7,n=(t,n)=>o7(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}return{left:i,center:function(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o},right:function(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}}}function l7(){return 0}var u7=c7(o7);u7.right,u7.left,c7(function(e){return e===null?NaN:+e}).center;var d7=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,!(i=r-(a-n))););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};function*f7(e){for(let t of e)yield*t}function p7(e){return Array.from(f7(e))}function m7(e,t,n){e=+e,t=+t,n=(i=arguments.length)<2?(t=e,e=0,1):i<3?1:+n;for(var r=-1,i=Math.max(0,Math.ceil((t-e)/n))|0,a=Array(i);++r<i;)a[r]=e+r*n;return a}var h7=1e-6,g7=1e-12,_7=Math.PI,v7=_7/2,y7=_7/4,b7=_7*2,x7=180/_7,S7=_7/180,C7=Math.abs,w7=Math.atan,T7=Math.atan2,E7=Math.cos,e9=Math.ceil,t9=Math.hypot,n9=Math.sin,r9=Math.sign||function(e){return e>0?1:e<0?-1:0},i9=Math.sqrt;function a9(e){return e>1?0:e<-1?_7:Math.acos(e)}function o9(e){return e>1?v7:e<-1?-v7:Math.asin(e)}function s9(){}function c9(e,t){e&&u9.hasOwnProperty(e.type)&&u9[e.type](e,t)}var l9={Feature:function(e,t){c9(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)c9(n[r].geometry,t)}},u9={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){d9(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)d9(n[r],t,0)},Polygon:function(e,t){f9(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)f9(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)c9(n[r],t)}};function d9(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function f9(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)d9(e[n],t,1);t.polygonEnd()}function p9(e,t){e&&l9.hasOwnProperty(e.type)?l9[e.type](e,t):c9(e,t)}new d7,new d7;function m9(e){return[T7(e[1],e[0]),o9(e[2])]}function h9(e){var t=e[0],n=e[1],r=E7(n);return[r*E7(t),r*n9(t),n9(n)]}function g9(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function _9(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function v9(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function y9(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function b9(e){var t=i9(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}var x9,S9,C9,w9,T9,E9,eS,tS,nS,rS,iS,aS,oS,sS,cS,lS,uS={sphere:s9,point:dS,lineStart:pS,lineEnd:gS,polygonStart:function(){uS.lineStart=_S,uS.lineEnd=vS},polygonEnd:function(){uS.lineStart=pS,uS.lineEnd=gS}};function dS(e,t){e*=S7,t*=S7;var n=E7(t);fS(n*E7(e),n*n9(e),n9(t))}function fS(e,t,n){++x9,C9+=(e-C9)/x9,w9+=(t-w9)/x9,T9+=(n-T9)/x9}function pS(){uS.point=mS}function mS(e,t){e*=S7,t*=S7;var n=E7(t);sS=n*E7(e),cS=n*n9(e),lS=n9(t),uS.point=hS,fS(sS,cS,lS)}function hS(e,t){e*=S7,t*=S7;var n=E7(t),r=n*E7(e),i=n*n9(e),a=n9(t),o=T7(i9((o=cS*a-lS*i)*o+(o=lS*r-sS*a)*o+(o=sS*i-cS*r)*o),sS*r+cS*i+lS*a);S9+=o,E9+=o*(sS+(sS=r)),eS+=o*(cS+(cS=i)),tS+=o*(lS+(lS=a)),fS(sS,cS,lS)}function gS(){uS.point=dS}function _S(){uS.point=yS}function vS(){bS(aS,oS),uS.point=dS}function yS(e,t){aS=e,oS=t,e*=S7,t*=S7,uS.point=bS;var n=E7(t);sS=n*E7(e),cS=n*n9(e),lS=n9(t),fS(sS,cS,lS)}function bS(e,t){e*=S7,t*=S7;var n=E7(t),r=n*E7(e),i=n*n9(e),a=n9(t),o=cS*a-lS*i,s=lS*r-sS*a,c=sS*i-cS*r,l=t9(o,s,c),u=o9(l),d=l&&-u/l;nS.add(d*o),rS.add(d*s),iS.add(d*c),S9+=u,E9+=u*(sS+(sS=r)),eS+=u*(cS+(cS=i)),tS+=u*(lS+(lS=a)),fS(sS,cS,lS)}function xS(e){x9=S9=C9=w9=T9=E9=eS=tS=0,nS=new d7,rS=new d7,iS=new d7,p9(e,uS);var t=+nS,n=+rS,r=+iS,i=t9(t,n,r);return i<g7&&(t=E9,n=eS,r=tS,S9<h7&&(t=C9,n=w9,r=T9),(i=t9(t,n,r))<g7)?[NaN,NaN]:[T7(n,t)*x7,o9(r/i)*x7]}function SS(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return(n=t.invert(n,r))&&e.invert(n[0],n[1])}),n}function CS(e,t){return C7(e)>_7&&(e-=Math.round(e/b7)*b7),[e,t]}CS.invert=CS;function wS(e){return function(t,n){return t+=e,C7(t)>_7&&(t-=Math.round(t/b7)*b7),[t,n]}}function TS(e){var t=wS(e);return t.invert=wS(-e),t}function ES(e,t){var n=E7(e),r=n9(e),i=E7(t),a=n9(t);function o(e,t){var o=E7(t),s=E7(e)*o,c=n9(e)*o,l=n9(t),u=l*n+s*r;return[T7(c*i-u*a,s*n-l*r),o9(u*i+c*a)]}return o.invert=function(e,t){var o=E7(t),s=E7(e)*o,c=n9(e)*o,l=n9(t),u=l*i-c*a;return[T7(c*i+l*a,s*n+u*r),o9(u*n-s*r)]},o}function eC(e,t,n,r,i,a){if(n){var o=E7(t),s=n9(t),c=r*n;i==null?(i=t+r*b7,a=t-c/2):(i=tC(o,i),a=tC(o,a),(r>0?i<a:i>a)&&(i+=r*b7));for(var l,u=i;r>0?u>a:u<a;u-=c)l=m9([o,-s*E7(u),-s*n9(u)]),e.point(l[0],l[1])}}function tC(e,t){t=h9(t),t[0]-=e,b9(t);var n=a9(-t[1]);return((-t[2]<0?-n:n)+b7-h7)%b7}function nC(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:s9,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function rC(e,t){return C7(e[0]-t[0])<h7&&C7(e[1]-t[1])<h7}function iC(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function aC(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(rC(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*h7}a.push(c=new iC(n,e,null,!0)),o.push(c.o=new iC(n,null,c,!1)),a.push(c=new iC(r,e,null,!1)),o.push(c.o=new iC(r,null,c,!0))}}),a.length){for(o.sort(t),oC(a),oC(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var l=a[0],u,d;;){for(var f=l,p=!0;f.v;)if((f=f.n)===l)return;u=f.z,i.lineStart();do{if(f.v=f.o.v=!0,f.e){if(p)for(s=0,c=u.length;s<c;++s)i.point((d=u[s])[0],d[1]);else r(f.x,f.n.x,1,i);f=f.n}else{if(p)for(u=f.p.z,s=u.length-1;s>=0;--s)i.point((d=u[s])[0],d[1]);else r(f.x,f.p.x,-1,i);f=f.p}f=f.o,u=f.z,p=!p}while(!f.v);i.lineEnd()}}}function oC(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function sC(e){return C7(e[0])<=_7?e[0]:r9(e[0])*((C7(e[0])+_7)%b7-_7)}function cC(e,t){var n=sC(t),r=t[1],i=n9(r),a=[n9(n),-E7(n),0],o=0,s=0,c=new d7;i===1?r=v7+h7:i===-1&&(r=-v7-h7);for(var l=0,u=e.length;l<u;++l)if(f=(d=e[l]).length)for(var d,f,p=d[f-1],m=sC(p),h=p[1]/2+y7,g=n9(h),_=E7(h),v=0;v<f;++v,m=b,g=S,_=C,p=y){var y=d[v],b=sC(y),x=y[1]/2+y7,S=n9(x),C=E7(x),w=b-m,T=w>=0?1:-1,E=T*w,D=E>_7,O=g*S;if(c.add(T7(O*T*n9(E),_*C+O*E7(E))),o+=D?w+T*b7:w,D^m>=n^b>=n){var k=_9(h9(p),h9(y));b9(k);var A=_9(a,k);b9(A);var ee=(D^w>=0?-1:1)*o9(A[2]);(r>ee||r===ee&&(k[0]||k[1]))&&(s+=D^w>=0?1:-1)}}return(o<-h7||o<h7&&c<-g7)^s&1}function lC(e,t,n,r){return function(i){var a=t(i),o=nC(),s=t(o),c=!1,l,u,d,f={point:p,lineStart:h,lineEnd:g,polygonStart:function(){f.point=_,f.lineStart=v,f.lineEnd=y,u=[],l=[]},polygonEnd:function(){f.point=p,f.lineStart=h,f.lineEnd=g,u=p7(u);var e=cC(l,r);u.length?(c||=(i.polygonStart(),!0),aC(u,dC,e,n,i)):e&&(c||=(i.polygonStart(),!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),c&&=(i.polygonEnd(),!1),u=l=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function p(t,n){e(t,n)&&i.point(t,n)}function m(e,t){a.point(e,t)}function h(){f.point=m,a.lineStart()}function g(){f.point=p,a.lineEnd()}function _(e,t){d.push([e,t]),s.point(e,t)}function v(){s.lineStart(),d=[]}function y(){_(d[0][0],d[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,f,p;if(d.pop(),l.push(d),d=null,r){if(e&1){if(f=t[0],(a=f.length-1)>0){for(c||=(i.polygonStart(),!0),i.lineStart(),n=0;n<a;++n)i.point((p=f[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),u.push(t.filter(uC))}}return f}}function uC(e){return e.length>1}function dC(e,t){return((e=e.x)[0]<0?e[1]-v7-h7:v7-e[1])-((t=t.x)[0]<0?t[1]-v7-h7:v7-t[1])}var fC=lC(function(){return!0},function(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?_7:-_7,c=C7(a-t);C7(c-_7)<h7?(e.point(t,n=(n+o)/2>0?v7:-v7),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=_7&&(C7(t-r)<h7&&(t-=r*h7),C7(a-s)<h7&&(a-=s*h7),n=pC(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}},function(e,t,n,r){var i;if(e==null)i=n*v7,r.point(-_7,i),r.point(0,i),r.point(_7,i),r.point(_7,0),r.point(_7,-i),r.point(0,-i),r.point(-_7,-i),r.point(-_7,0),r.point(-_7,i);else if(C7(e[0]-t[0])>h7){var a=e[0]<t[0]?_7:-_7;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])},[-_7,-v7]);function pC(e,t,n,r){var i,a,o=n9(e-n);return C7(o)>h7?w7((n9(t)*(a=E7(r))*n9(n)-n9(r)*(i=E7(t))*n9(e))/(i*a*o)):(t+r)/2}function mC(e){var t=E7(e),n=2*S7,r=t>0,i=C7(t)>h7;function a(e,n){return E7(e)*E7(n)>t}function o(e,n,r){var i=h9(e),a=h9(n),o=[1,0,0],s=_9(i,a),c=g9(s,s),l=s[0],u=c-l*l;if(!u)return!r&&e;var d=t*c/u,f=-t*l/u,p=_9(o,s),m=y9(o,d);v9(m,y9(s,f));var h=p,g=g9(m,h),_=g9(h,h),v=g*g-_*(g9(m,m)-1);if(!(v<0)){var y=i9(v),b=y9(h,(-g-y)/_);if(v9(b,m),b=m9(b),!r)return b;var x=e[0],S=n[0],C=e[1],w=n[1],T;S<x&&(T=x,x=S,S=T);var E=S-x,D=C7(E-_7)<h7,O=D||E<h7;if(!D&&w<C&&(T=C,C=w,w=T),O?D?C+w>0^b[1]<(C7(b[0]-x)<h7?C:w):C<=b[1]&&b[1]<=w:E>_7^(x<=b[0]&&b[0]<=S)){var k=y9(h,(-g+y)/_);return v9(k,m),[b,m9(k)]}}}function s(t,n){var i=r?e:_7-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return lC(a,function(e){var t,n,c,l,u;return{lineStart:function(){l=c=!1,u=1},point:function(d,f){var p=[d,f],m,h=a(d,f),g=r?h?0:s(d,f):h?s(d+(d<0?_7:-_7),f):0;if(!t&&(l=c=h)&&e.lineStart(),h!==c&&(!(m=o(t,p))||rC(t,m)||rC(p,m))&&(p[2]=1),h!==c)u=0,h?(e.lineStart(),m=o(p,t),e.point(m[0],m[1])):(m=o(t,p),e.point(m[0],m[1],2),e.lineEnd()),t=m;else if(i&&t&&r^h){var _;!(g&n)&&(_=o(p,t,!0))&&(u=0,r?(e.lineStart(),e.point(_[0][0],_[0][1]),e.point(_[1][0],_[1][1]),e.lineEnd()):(e.point(_[1][0],_[1][1]),e.lineEnd(),e.lineStart(),e.point(_[0][0],_[0][1],3)))}!h||t&&rC(t,p)||e.point(p[0],p[1]),t=p,c=h,n=g},lineEnd:function(){c&&e.lineEnd(),t=null},clean:function(){return u|(l&&c)<<1}}},function(t,r,i,a){eC(a,e,n,i,t,r)},r?[0,-e]:[-_7,e-_7])}function hC(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var gC=1e9,_C=-gC;function vC(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,l){var u=0,d=0;if(i==null||(u=o(i,s))!==(d=o(a,s))||c(i,a)<0^s>0)do l.point(u===0||u===3?e:n,u>1?r:t);while((u=(u+s+4)%4)!==d);else l.point(a[0],a[1])}function o(r,i){return C7(r[0]-e)<h7?i>0?0:3:C7(r[0]-n)<h7?i>0?2:1:C7(r[1]-t)<h7?+(i>0):i>0?3:2}function s(e,t){return c(e.x,t.x)}function c(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var c=o,l=nC(),u,d,f,p,m,h,g,_,v,y,b,x={point:S,lineStart:function(){x.point=w,d&&d.push(f=[]),y=!0,v=!1,g=_=NaN},lineEnd:function(){u&&(w(p,m),h&&v&&l.rejoin(),u.push(l.result())),x.point=S,v&&c.lineEnd()},polygonStart:function(){c=l,u=[],d=[],b=!0},polygonEnd:function(){var e=C(),t=b&&e,n=(u=p7(u)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&aC(u,s,e,a,o),o.polygonEnd()),c=o,u=d=f=null}};function S(e,t){i(e,t)&&c.point(e,t)}function C(){for(var t=0,n=0,i=d.length;n<i;++n)for(var a=d[n],o=1,s=a.length,c=a[0],l,u,f=c[0],p=c[1];o<s;++o)l=f,u=p,c=a[o],f=c[0],p=c[1],u<=r?p>r&&(f-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(f-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function w(a,o){var s=i(a,o);if(d&&f.push([a,o]),y)p=a,m=o,h=s,y=!1,s&&(c.lineStart(),c.point(a,o));else if(s&&v)c.point(a,o);else{var l=[g=Math.max(_C,Math.min(gC,g)),_=Math.max(_C,Math.min(gC,_))],u=[a=Math.max(_C,Math.min(gC,a)),o=Math.max(_C,Math.min(gC,o))];hC(l,u,e,t,n,r)?(v||(c.lineStart(),c.point(l[0],l[1])),c.point(u[0],u[1]),s||c.lineEnd(),b=!1):s&&(c.lineStart(),c.point(a,o),b=!1)}g=a,_=o,v=s}return x}}function yC(e,t,n){var r=m7(e,t-h7,n).concat(t);return function(e){return r.map(function(t){return[e,t]})}}function bC(e,t,n){var r=m7(e,t-h7,n).concat(t);return function(e){return r.map(function(t){return[t,e]})}}function xC(){var e,t,n,r,i,a,o,s,c=10,l=c,u=90,d=360,f,p,m,h,g=2.5;function _(){return{type:`MultiLineString`,coordinates:v()}}function v(){return m7(e9(r/u)*u,n,u).map(m).concat(m7(e9(s/d)*d,o,d).map(h)).concat(m7(e9(t/c)*c,e,c).filter(function(e){return C7(e%u)>h7}).map(f)).concat(m7(e9(a/l)*l,i,l).filter(function(e){return C7(e%d)>h7}).map(p))}return _.lines=function(){return v().map(function(e){return{type:`LineString`,coordinates:e}})},_.outline=function(){return{type:`Polygon`,coordinates:[m(r).concat(h(o).slice(1),m(n).reverse().slice(1),h(s).reverse().slice(1))]}},_.extent=function(e){return arguments.length?_.extentMajor(e).extentMinor(e):_.extentMinor()},_.extentMajor=function(e){return arguments.length?(r=+e[0][0],n=+e[1][0],s=+e[0][1],o=+e[1][1],r>n&&(e=r,r=n,n=e),s>o&&(e=s,s=o,o=e),_.precision(g)):[[r,s],[n,o]]},_.extentMinor=function(n){return arguments.length?(t=+n[0][0],e=+n[1][0],a=+n[0][1],i=+n[1][1],t>e&&(n=t,t=e,e=n),a>i&&(n=a,a=i,i=n),_.precision(g)):[[t,a],[e,i]]},_.step=function(e){return arguments.length?_.stepMajor(e).stepMinor(e):_.stepMinor()},_.stepMajor=function(e){return arguments.length?(u=+e[0],d=+e[1],_):[u,d]},_.stepMinor=function(e){return arguments.length?(c=+e[0],l=+e[1],_):[c,l]},_.precision=function(c){return arguments.length?(g=+c,f=yC(a,i,90),p=bC(t,e,g),m=yC(s,o,90),h=bC(r,n,g),_):g},_.extentMajor([[-180,-90+h7],[180,90-h7]]).extentMinor([[-180,-80-h7],[180,80+h7]])}function SC(){return xC()()}var CC=e=>e,wC=new d7,TC=new d7,EC,ew,tw,nw,rw={point:s9,lineStart:s9,lineEnd:s9,polygonStart:function(){rw.lineStart=iw,rw.lineEnd=sw},polygonEnd:function(){rw.lineStart=rw.lineEnd=rw.point=s9,wC.add(C7(TC)),TC=new d7},result:function(){var e=wC/2;return wC=new d7,e}};function iw(){rw.point=aw}function aw(e,t){rw.point=ow,EC=tw=e,ew=nw=t}function ow(e,t){TC.add(nw*e-tw*t),tw=e,nw=t}function sw(){ow(EC,ew)}var cw=1/0,lw=cw,uw=-cw,dw=uw,fw={point:function(e,t){e<cw&&(cw=e),e>uw&&(uw=e),t<lw&&(lw=t),t>dw&&(dw=t)},lineStart:s9,lineEnd:s9,polygonStart:s9,polygonEnd:s9,result:function(){var e=[[cw,lw],[uw,dw]];return uw=dw=-(lw=cw=1/0),e}},pw=0,mw=0,hw=0,gw=0,_w=0,vw=0,yw=0,bw=0,xw=0,Sw,Cw,ww,Tw,Ew={point:eT,lineStart:tT,lineEnd:iT,polygonStart:function(){Ew.lineStart=aT,Ew.lineEnd=oT},polygonEnd:function(){Ew.point=eT,Ew.lineStart=tT,Ew.lineEnd=iT},result:function(){var e=xw?[yw/xw,bw/xw]:vw?[gw/vw,_w/vw]:hw?[pw/hw,mw/hw]:[NaN,NaN];return pw=mw=hw=gw=_w=vw=yw=bw=xw=0,e}};function eT(e,t){pw+=e,mw+=t,++hw}function tT(){Ew.point=nT}function nT(e,t){Ew.point=rT,eT(ww=e,Tw=t)}function rT(e,t){var n=e-ww,r=t-Tw,i=i9(n*n+r*r);gw+=i*(ww+e)/2,_w+=i*(Tw+t)/2,vw+=i,eT(ww=e,Tw=t)}function iT(){Ew.point=eT}function aT(){Ew.point=sT}function oT(){cT(Sw,Cw)}function sT(e,t){Ew.point=cT,eT(Sw=ww=e,Cw=Tw=t)}function cT(e,t){var n=e-ww,r=t-Tw,i=i9(n*n+r*r);gw+=i*(ww+e)/2,_w+=i*(Tw+t)/2,vw+=i,i=Tw*e-ww*t,yw+=i*(ww+e),bw+=i*(Tw+t),xw+=i*3,eT(ww=e,Tw=t)}function lT(e){this._context=e}lT.prototype={_radius:4.5,pointRadius:function(e){return this._radius=e,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(e,t){switch(this._point){case 0:this._context.moveTo(e,t),this._point=1;break;case 1:this._context.lineTo(e,t);break;default:this._context.moveTo(e+this._radius,t),this._context.arc(e,t,this._radius,0,b7)}},result:s9};var uT=new d7,dT,fT,pT,mT,hT,gT={point:s9,lineStart:function(){gT.point=_T},lineEnd:function(){dT&&vT(fT,pT),gT.point=s9},polygonStart:function(){dT=!0},polygonEnd:function(){dT=null},result:function(){var e=+uT;return uT=new d7,e}};function _T(e,t){gT.point=vT,fT=mT=e,pT=hT=t}function vT(e,t){mT-=e,hT-=t,uT.add(i9(mT*mT+hT*hT)),mT=e,hT=t}var yT,bT,xT,ST,CT=class{constructor(e){this._append=e==null?wT:TT(e),this._radius=4.5,this._=``}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+=`Z`),this._point=NaN}point(e,t){switch(this._point){case 0:this._append`M${e},${t}`,this._point=1;break;case 1:this._append`L${e},${t}`;break;default:if(this._append`M${e},${t}`,this._radius!==xT||this._append!==bT){let e=this._radius,t=this._;this._=``,this._append`m0,${e}a${e},${e} 0 1,1 0,${-2*e}a${e},${e} 0 1,1 0,${2*e}z`,xT=e,bT=this._append,ST=this._,this._=t}this._+=ST}}result(){let e=this._;return this._=``,e.length?e:null}};function wT(e){let t=1;this._+=e[0];for(let n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function TT(e){let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);if(t>15)return wT;if(t!==yT){let e=10**t;yT=t,bT=function(t){let n=1;this._+=t[0];for(let r=t.length;n<r;++n)this._+=Math.round(arguments[n]*e)/e+t[n]}}return bT}function ET(e,t){let n=3,r=4.5,i,a;function o(e){return e&&(typeof r==`function`&&a.pointRadius(+r.apply(this,arguments)),p9(e,i(a))),a.result()}return o.area=function(e){return p9(e,i(rw)),rw.result()},o.measure=function(e){return p9(e,i(gT)),gT.result()},o.bounds=function(e){return p9(e,i(fw)),fw.result()},o.centroid=function(e){return p9(e,i(Ew)),Ew.result()},o.projection=function(t){return arguments.length?(i=t==null?(e=null,CC):(e=t).stream,o):e},o.context=function(e){return arguments.length?(a=e==null?(t=null,new CT(n)):new lT(t=e),typeof r!=`function`&&a.pointRadius(r),o):t},o.pointRadius=function(e){return arguments.length?(r=typeof e==`function`?e:(a.pointRadius(+e),+e),o):r},o.digits=function(e){if(!arguments.length)return n;if(e==null)n=null;else{let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);n=t}return t===null&&(a=new CT(n)),o},o.projection(e).digits(n).context(t)}function eE(e){return function(t){var n=new tE;for(var r in e)n[r]=e[r];return n.stream=t,n}}function tE(){}tE.prototype={constructor:tE,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function nE(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),p9(n,e.stream(fw)),t(fw.result()),r!=null&&e.clipExtent(r),e}function rE(e,t,n){return nE(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function iE(e,t,n){return nE(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function aE(e,t,n){return nE(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var oE=16,sE=E7(30*S7);function cE(e,t){return+t?lE(e,t):function(e){return eE({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}(e)}function lE(e,t){function n(r,i,a,o,s,c,l,u,d,f,p,m,h,g){var _=l-r,v=u-i,y=_*_+v*v;if(y>4*t&&h--){var b=o+f,x=s+p,S=c+m,C=i9(b*b+x*x+S*S),w=o9(S/=C),T=C7(C7(S)-1)<h7||C7(a-d)<h7?(a+d)/2:T7(x,b),E=e(T,w),D=E[0],O=E[1],k=D-r,A=O-i,ee=v*k-_*A;(ee*ee/y>t||C7((_*k+v*A)/y-.5)>.3||o*f+s*p+c*m<sE)&&(n(r,i,a,o,s,c,D,O,T,b/=C,x/=C,S,h,g),g.point(D,O),n(D,O,T,b,x,S,l,u,d,f,p,m,h,g))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=h9([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],oE,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,oE,t),h.lineEnd=y,y()}return h}}var uE=eE({point:function(e,t){this.stream.point(e*S7,t*S7)}});function dE(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function fE(e,t,n,r,i,a){if(!a)return dE(e,t,n,r,i);var o=E7(a),s=n9(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function pE(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,h=fC,g=null,_,v,y,b=CC,x=.5,S,C,w,T,E;function D(e){return w(e[0]*S7,e[1]*S7)}function O(e){return(e=w.invert(e[0],e[1]))&&[e[0]*x7,e[1]*x7]}D.stream=function(e){return T&&E===e?T:T=uE(function(e){return eE({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}(u)(h(S(b(E=e)))))},D.preclip=function(e){return arguments.length?(h=e,m=void 0,A()):h},D.postclip=function(e){return arguments.length?(b=e,g=_=v=y=null,A()):b},D.clipAngle=function(e){return arguments.length?(h=+e?mC(m=e*S7):(m=null,fC),A()):m*x7},D.clipExtent=function(e){return arguments.length?(b=e==null?(g=_=v=y=null,CC):vC(g=+e[0][0],_=+e[0][1],v=+e[1][0],y=+e[1][1]),A()):g==null?null:[[g,_],[v,y]]},D.scale=function(e){return arguments.length?(n=+e,k()):n},D.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],k()):[r,i]},D.center=function(e){return arguments.length?(a=e[0]%360*S7,o=e[1]%360*S7,k()):[a*x7,o*x7]},D.rotate=function(e){return arguments.length?(s=e[0]%360*S7,c=e[1]%360*S7,l=e.length>2?e[2]%360*S7:0,k()):[s*x7,c*x7,l*x7]},D.angle=function(e){return arguments.length?(d=e%360*S7,k()):d*x7},D.reflectX=function(e){return arguments.length?(f=e?-1:1,k()):f<0},D.reflectY=function(e){return arguments.length?(p=e?-1:1,k()):p<0},D.precision=function(e){return arguments.length?(S=cE(C,x=e*e),A()):i9(x)},D.fitExtent=function(e,t){return rE(D,e,t)},D.fitSize=function(e,t){return function(e,t,n){return rE(e,[[0,0],t],n)}(D,e,t)},D.fitWidth=function(e,t){return iE(D,e,t)},D.fitHeight=function(e,t){return aE(D,e,t)};function k(){var e=fE(n,0,0,f,p,d).apply(null,t(a,o)),m=fE(n,r-e[0],i-e[1],f,p,d);return u=function(e,t,n){return(e%=b7)?t||n?SS(TS(e),ES(t,n)):TS(e):t||n?ES(t,n):CS}(s,c,l),C=SS(t,m),w=SS(u,C),S=cE(C,x),A()}function A(){return T=E=null,D}return function(){return t=e.apply(this,arguments),D.invert=t.invert&&O,k()}}function mE(e){return function(t,n){var r=E7(t),i=E7(n),a=e(r*i);return a===1/0?[2,0]:[a*i*n9(t),a*n9(n)]}}function hE(e){return function(t,n){var r=i9(t*t+n*n),i=e(r),a=n9(i),o=E7(i);return[T7(t*a,r*o),o9(r&&n*a/r)]}}var gE=mE(function(e){return i9(2/(1+e))});gE.invert=hE(function(e){return 2*o9(e/2)});var _E=mE(function(e){return(e=a9(e))&&e/n9(e)});_E.invert=hE(function(e){return e});function vE(e,t){return[e,t]}vE.invert=vE,i9(3)/2;function yE(e,t){var n=t*t,r=n*n;return[e*(.8707-.131979*n+r*(-.013791+r*(.003971*n-.001529*r))),t*(1.007226+n*(.015085+r*(-.044475+.028874*n-.005916*r)))]}yE.invert=function(e,t){var n=t,r=25,i;do{var a=n*n,o=a*a;n-=i=(n*(1.007226+a*(.015085+o*(-.044475+.028874*a-.005916*o)))-t)/(1.007226+a*(.045255+o*(-.311325+.259866*a-.005916*11*o)))}while(C7(i)>h7&&--r>0);return[e/(.8707+(a=n*n)*(-.131979+a*(-.013791+a*a*a*(.003971-.001529*a)))),n]};function bE(){return function(e){return pE(function(){return e})()}(yE).scale(175.295)}var xE=`modulepreload`,SE=function(e,t){return new URL(e,t).href},CE={},wE={},TE=function(e){return e.pathname.endsWith(`.css`)},EE=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},eD=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=SE(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=TE(i);return EE(CE,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?wE[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:xE,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete wE[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(wE[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tD=1e3,nD=520,rD={Europa:`#4f6377`,Africa:`#7a6242`,Asia:`#6d4a4c`,"Nord America":`#4c6656`,"Sud America":`#6b6a3c`,Oceania:`#50617f`},iD=class{cv;onPick;x;shapes=[];leonese=null;leonesePt=[0,0];grat=new Path2D;sphere=new Path2D;z=1;ox=0;oy=0;hover=null;ptrs=new Map;moved=!1;centers=new Map;ro;selected=null;ready;constructor(e,t){this.cv=e,this.onPick=t,this.x=e.getContext(`2d`),this.ready=this.build(),e.addEventListener(`wheel`,e=>{e.preventDefault();let[t,n]=this.at(e),r=Math.exp(-e.deltaY*.0014);this.zoom(t,n,r),this.draw()},{passive:!1}),e.addEventListener(`pointerdown`,t=>{this.moved=this.ptrs.size>0,this.ptrs.set(t.pointerId,{x:t.clientX,y:t.clientY}),e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,t=>{let n=this.ptrs.get(t.pointerId);if(n){let r=t.clientX-n.x,i=t.clientY-n.y;if(!this.moved&&Math.hypot(r,i)<(t.pointerType===`mouse`?4:10))return;this.moved=!0;let a=this.dpr,o=[...this.ptrs].find(([e])=>e!==t.pointerId)?.[1];if(o){let r=e.getBoundingClientRect(),i=Math.hypot(t.clientX-o.x,t.clientY-o.y)/Math.max(1,Math.hypot(n.x-o.x,n.y-o.y));this.zoom((o.x-r.left)*a,(o.y-r.top)*a,i)}else this.ox+=r*a,this.oy+=i*a;n.x=t.clientX,n.y=t.clientY}else{let n=this.pick(t);if(n===this.hover)return;this.hover=n,e.style.cursor=n?`pointer`:`grab`}this.draw()}),e.addEventListener(`pointerup`,e=>{this.ptrs.delete(e.pointerId)&&!this.moved&&this.select(this.pick(e),!1)}),e.addEventListener(`pointercancel`,e=>this.ptrs.delete(e.pointerId)),this.ro=new ResizeObserver(()=>{this.size(),this.draw()}),this.ro.observe(e)}destroy(){this.ro.disconnect()}get dpr(){return Math.min(2,devicePixelRatio||1)}at(e){let t=this.cv.getBoundingClientRect();return[(e.clientX-t.left)*this.dpr,(e.clientY-t.top)*this.dpr]}zoom(e,t,n){let r=Math.max(this.minZ(),Math.min(70,this.z*n));this.ox=e-(e-this.ox)*r/this.z,this.oy=t-(t-this.oy)*r/this.z,this.z=r}minZ(){return Math.min(this.cv.width/tD,this.cv.height/nD)*.95}size(){let e=this.cv.getBoundingClientRect(),t=Math.round(e.width*this.dpr),n=Math.round(e.height*this.dpr);if(!t||!n||this.cv.width===t&&this.cv.height===n)return;let r=this.cv.width===300,i=t-this.cv.width,a=n-this.cv.height;this.cv.width=t,this.cv.height=n,r?this.home():(this.ox+=i/2,this.oy+=a/2,this.zoom(t/2,n/2,1))}home(){this.z=this.minZ(),this.ox=(this.cv.width-tD*this.z)/2,this.oy=(this.cv.height-nD*this.z)/2,this.draw()}focus(e,t){this.z=t*this.dpr,this.ox=this.cv.width/2-e[0]*this.z,this.oy=this.cv.height/2-e[1]*this.z,this.draw()}focusLeonese(){this.focus(this.leonesePt,9)}async build(){let[{feature:e},t]=await Promise.all([eD(()=>import(`./src-aU0y4ekx.js`),[],import.meta.url),eD(()=>import(`./countries-50m-IEL1JSG2.js`),[],import.meta.url)]),n=t.default,r=e(n,n.objects.countries).features,i=bE().fitExtent([[6,6],[994,514]],{type:`Sphere`}),a=ET(i),o=e=>new Path2D(a(e)??``);this.sphere=o({type:`Sphere`}),this.grat=o(SC());let s=new Map(l3.map(e=>[e.id,e]));for(let e of r){if(e.id===`010`)continue;let t=s.get(String(e.id))??null,n=e.geometry;if(e.id===`250`&&n.type===`MultiPolygon`){let e=n.coordinates.findIndex(e=>{let[t,n]=xS({type:`Polygon`,coordinates:e});return Math.abs(t-9.1)<.6&&Math.abs(n-42.2)<.6});if(e>=0){let t={type:`Polygon`,coordinates:n.coordinates[e]};this.leonese=o(t),this.leonesePt=a.centroid(t),n={type:`MultiPolygon`,coordinates:n.coordinates.filter((t,n)=>n!==e)}}}let r=null;if(t&&!this.centers.has(t.id)){let e=(n.type===`Polygon`?[n]:n.coordinates.map(e=>({type:`Polygon`,coordinates:e}))).reduce((e,t)=>a.area(e)>a.area(t)?e:t),i=a.centroid(e);this.centers.set(t.id,i),a.area(e)<2.2&&(r=i)}this.shapes.push({path:o(n),c:t,dot:r})}for(let e of l3)if(!this.centers.has(e.id)&&e.ll){let t=i([e.ll[1],e.ll[0]]);this.centers.set(e.id,t),this.shapes.push({path:new Path2D,c:e,dot:t})}this.size(),this.home()}select(e,t=!0){if(this.selected=e,e&&t){let t=this.centers.get(e.id);t&&this.focus(t,Math.max(this.z/this.dpr,4))}this.draw(),this.onPick(e)}pick(e){let[t,n]=this.at(e),r=this.dpr,i=e=>{let r=null;for(let i of this.shapes){let a=i.dot?Math.hypot(i.dot[0]*this.z+this.ox-t,i.dot[1]*this.z+this.oy-n):1/0;a<e&&(e=a,r=i.c)}return r},a=i(7*r);if(a)return a;let o=(t-this.ox)/this.z,s=(n-this.oy)/this.z;this.x.setTransform(1,0,0,1,0,0);for(let e of this.shapes)if(e.c&&this.x.isPointInPath(e.path,o,s))return e.c;return e.pointerType===`mouse`?null:i(18*r)}draw(){let{x:e,cv:t,z:n,ox:r,oy:i}=this,a=this.dpr;e.setTransform(1,0,0,1,0,0),e.fillStyle=`#0c0d0e`,e.fillRect(0,0,t.width,t.height),e.setTransform(n,0,0,n,r,i),e.fillStyle=`#141b20`,e.fill(this.sphere),e.strokeStyle=`rgba(160,180,190,.09)`,e.lineWidth=a/n,e.stroke(this.grat);let o=new Set(X.d.conquered);for(let t of this.shapes){let r=t.c&&o.has(t.c.id);e.fillStyle=t.c?r?`#f0a63a`:rD[t.c.continent]:`#2a2d2f`,t.c&&t.c===this.hover&&!r&&(e.fillStyle=`#93a3ad`),e.fill(t.path),e.strokeStyle=r?`#5e3c0c`:`#101416`,e.lineWidth=.7*a/n,e.stroke(t.path)}if(this.selected)for(let t of this.shapes)t.c===this.selected&&(e.strokeStyle=`#fff`,e.lineWidth=2*a/n,e.stroke(t.path));this.leonese&&(e.fillStyle=`#e0402c`,e.fill(this.leonese),e.strokeStyle=`#ffd9a0`,e.lineWidth=1.4*a/n,e.stroke(this.leonese)),e.setTransform(1,0,0,1,0,0);for(let t of this.shapes){if(!t.dot||!t.c)continue;let s=o.has(t.c.id),c=t.c===this.selected||t.c===this.hover;e.beginPath(),e.arc(t.dot[0]*n+r,t.dot[1]*n+i,(c?5.5:3.6)*a,0,7),e.fillStyle=s?`#f0a63a`:c?`#fff`:rD[t.c.continent],e.fill(),e.strokeStyle=c?`#fff`:`#0a0c0d`,e.lineWidth=1.2*a,e.stroke()}let s=(t,o,s=!1)=>{e.font=`700 ${(s?15:12)*a}px "Bahnschrift","Arial Narrow",sans-serif`;let c=e.measureText(t).width,l=o[0]*n+r,u=o[1]*n+i-14*a;e.fillStyle=s?`#e0402c`:`rgba(8,9,10,.88)`,e.fillRect(l-c/2-7*a,u-17*a,c+14*a,22*a),e.fillStyle=`#fff`,e.textAlign=`center`,e.fillText(t,l,u)};this.leonese&&s(`LEONESE`,this.leonesePt,!0);for(let e of new Set([this.selected,this.hover]))e&&this.centers.has(e.id)&&s(e.name,this.centers.get(e.id))}},aD=e=>{let t=e?l3.filter(t=>t.continent===e):l3;return{done:t.filter(e=>X.d.conquered.includes(e.id)).length,tot:t.length}},oD=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}"/></svg>`,sD={spara:oD(`M12 2v5M12 17v5M2 12h5M17 12h5M12 12h.01M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z`),mira:oD(`M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M12 9.5v5M9.5 12h5`),razzi:oD(`M12 2c3 3 4 6 4 10v4H8v-4c0-4 1-7 4-10ZM8 13l-3 4v3l3-2M16 13l3 4v3l-3-2M12 19v3`),salta:oD(`M6 13l6-6 6 6M6 19l6-6 6 6`),torcia:oD(`M7 3h10v4l-3 4v10h-4V11L7 7V3ZM12 14v2`),ricarica:oD(`M20 11a8 8 0 1 0-2.3 6.3M20 4v7h-7`),arma:oD(`M3 8h18v4h-8l-1 3H8l-1 5H3l2-8H3V8Z`),giu:oD(`M5 9l7 7 7-7M5 20h14`),sali:oD(`M12 20V5M5 12l7-7 7 7`),freno:oD(`M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM9 8.5h6M9 12h6M9 15.5h6`),derapa:oD(`M4 20c0-6 3-9 8-9h7M15 7l4 4-4 4M4 13c0-5 3-8 7-8`),clacson:oD(`M4 10v4h4l7 5V5L8 10H4ZM18 9c1.4 1.6 1.4 4.4 0 6`),scendi:oD(`M12 4v15M5 12l7 7 7-7`)},cD=[[`spara`,`fire:0`,sD.spara,`Spara`,``],[`mira`,`aim`,sD.mira,`Mira`,`foot`],[`salta`,`tap:Space`,sD.salta,`Salta`,`foot`],[`torcia`,`tap:KeyF`,sD.torcia,`Torcia`,`foot`],[`ricarica`,`tap:KeyR`,sD.ricarica,`Ricarica`,`foot drive`],[`arma`,`next`,sD.arma,`Arma`,`foot drive`],[`freno`,`hold:KeyS`,sD.freno,`Freno`,`drive`],[`derapa`,`hold:Space`,sD.derapa,`Derapa`,`drive`],[`clacson`,`tap:KeyH`,sD.clacson,`Clacson`,`drive`],[`giu`,`tap:KeyC`,sD.giu,`Giù`,`foot`],[`sali`,`hold:KeyE`,sD.sali,`Sali`,`fly`],[`scendi`,`hold:KeyQ`,sD.scendi,`Scendi`,`fly`],[`razzi`,`fire:2`,sD.razzi,`Razzi`,`fly`]],lD=2.6,uD=.14,dD=class{g;el;stick;knob;use;fingers=new Map;modeOn=`foot`;constructor(e,t){this.g=e,this.el=t,t.dataset.mode=`foot`,t.innerHTML=`<div class="stick"><i></i></div>
      ${cD.map(([e,t,n,r,i])=>`<button type="button" tabindex="-1" class="tb ${e} ${i}" data-t="${t}">${n}<span>${r}</span></button>`).join(``)}
      <button type="button" tabindex="-1" class="use" data-t="tap:KeyG" hidden></button>`,this.stick=t.querySelector(`.stick`),this.knob=t.querySelector(`.stick i`),this.use=t.querySelector(`.use`),t.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),t.addEventListener(`pointerdown`,e=>this.start(e)),t.addEventListener(`pointermove`,e=>this.move(e));for(let e of[`pointerup`,`pointercancel`])t.addEventListener(e,e=>this.release(e.pointerId));e.input.onClear=()=>this.reset()}start(e){if(e.pointerType===`mouse`)return;let t=this.g.input,n=e.target.closest(`[data-t]`),r={kind:`look`,x:e.clientX,y:e.clientY};if(n){r.kind=`btn`,r.btn=n,r.cmd=n.dataset.t;let[e,i]=r.cmd.split(`:`);n.classList.add(`down`),e===`tap`?t.tap(i):e===`hold`?t.down.add(i):e===`fire`?t.press(+i):e===`aim`?t.btn[2]=!t.btn[2]:e===`next`&&(t.wheel=1)}else if(e.clientX<innerWidth*.45&&![...this.fingers.values()].some(e=>e.kind===`stick`)){r.kind=`stick`;let t=this.radius;r.x=Math.max(t+8,e.clientX),r.y=Math.min(innerHeight-t-8,e.clientY),this.stick.style.left=`${r.x-t}px`,this.stick.style.top=`${r.y-t}px`,this.stick.style.bottom=`auto`,this.stick.classList.add(`on`)}this.fingers.set(e.pointerId,r),r.kind===`stick`&&this.move(e)}get radius(){return this.stick.offsetWidth/2}move(e){let t=this.fingers.get(e.pointerId),n=this.g.input;if(!t)return;let r=e.clientX-t.x,i=e.clientY-t.y;if(t.kind===`stick`){let e=this.radius,t=Math.hypot(r,i)||1,a=Math.min(1,t/e),o=K((a-uD)/.66,0,1);n.ax=r/t*o,n.ay=-i/t*o,n.dash=a>=.95,this.stick.classList.toggle(`run`,n.dash),this.knob.style.transform=`translate(${r/t*a*e}px, ${i/t*a*e}px)`}else(t.kind!==`btn`||t.cmd.startsWith(`fire`))&&(n.mx+=r*lD,n.my+=i*lD,t.x=e.clientX,t.y=e.clientY)}release(e){let t=this.fingers.get(e),n=this.g.input;if(!t||(this.fingers.delete(e),t.kind===`stick`&&this.center(),!t.btn))return;t.btn.classList.remove(`down`);let[r,i]=t.cmd.split(`:`);r===`hold`?n.down.delete(i):r===`fire`&&(n.btn[+i]=!1)}center(){let e=this.g.input;e.ax=e.ay=0,e.dash=!1,this.stick.removeAttribute(`style`),this.stick.className=`stick`,this.knob.style.transform=``}reset(){for(let e of[...this.fingers.keys()])this.release(e);this.center()}update(){let{g:e}=this,t=e.input,n=e.player,r=t.touch&&e.mode===`play`&&!e.paused&&!e.scene;if(this.el.hidden===r&&(this.el.hidden=!r,r||this.reset()),!r)return;let i=n.vehicle,a=i?`fly`:n.car?`drive`:`foot`;this.modeOn!==a&&(this.modeOn=a,this.el.dataset.mode=a,t.clear()),this.el.querySelector(`.mira`).classList.toggle(`active`,t.btn[2]),this.el.querySelector(`.torcia`).classList.toggle(`active`,n.torch),this.el.querySelector(`.giu`).classList.toggle(`active`,n.crouched);let o=i?i.altitude<=1.2?`Esci dall'elicottero`:``:n.car?`Scendi dall'auto`:n.canBoard?`Sali sull'elicottero`:n.nearCar?n.nearCar.driver===`ia`?`Ruba l'auto`:`Sali in auto`:``;this.use.hidden=!o,this.use.textContent!==o&&(this.use.textContent=o)}},$=(e,t=document)=>t.querySelector(e),fD=[[`W A S D`,`Muoviti`],[`Mouse`,`Guarda e mira`],[`Click sinistro`,`Spara`],[`Click destro`,`Mira di precisione`],[`Shift`,`Corri`],[`Spazio`,`Salta`],[`C`,`Accovacciati dietro le coperture`],[`R`,`Ricarica`],[`F`,`Torcia tattica`],[`1 – 6 / rotella`,`Cambia arma`],[`E`,`Sali in auto o rubala`],[`G`,`Sali o scendi dall'elicottero`],[`B`,`Armeria`],[`M`,`Mappa mondo`],[`Esc`,`Pausa`]],pD=[[`W A S D`,`Avanti, indietro, laterale`],[`E / Q`,`Sali / scendi di quota`],[`Mouse`,`Direzione e mira`],[`Click sinistro`,`Mitragliatrice`],[`Click destro`,`Razzi`],[`Shift`,`Spinta extra`]],mD=[[`W / S`,`Gas / freno e retromarcia`],[`A D`,`Sterzo`],[`Spazio`,`Freno a mano: derapa`],[`Mouse`,`Guarda e mira dal finestrino`],[`Click sinistro`,`Spara dal finestrino`],[`H`,`Clacson`],[`F`,`Fari`],[`E`,`Scendi`]],hD=[[`Joystick`,`Su: gas. Lati: sterzo. Giù: freno e retromarcia`],[`Freno`,`Rallenta, poi va in retromarcia`],[`Derapa`,`Freno a mano per le curve strette`],[`Spara`,`Spara dal finestrino: aggancia il nemico vicino al mirino`],[`Trascina a destra`,`Guardati attorno: poi la visuale torna dietro l'auto`],[`Pulsante giallo`,`Sali, ruba o scendi`]],gD=[[`Joystick`,`Muoviti: spingilo fino al bordo per correre`],[`Trascina a destra`,`Guarda e mira`],[`Spara`,`Tieni premuto; trascina per correggere la mira`],[`Mira`,`Attiva o disattiva la mira di precisione`],[`Salta`,`Salta`],[`Giù`,`Accovacciati dietro le coperture`],[`Ricarica`,`Ricarica l'arma`],[`Arma`,`Passa all'arma successiva`],[`Torcia`,`Accendi o spegni la torcia`],[`In alto`,`Armeria, Mappa Mondo e Menu`]],_D=[[`Joystick`,`Avanti, indietro, laterale; al bordo dà più spinta`],[`Sali / Scendi`,`Tieni premuto per cambiare quota`],[`Trascina a destra`,`Direzione e mira`],[`Spara`,`Mitragliatrice`],[`Razzi`,`Lancia i razzi`],[`Esci`,`Appare quando sei atterrato`]],vD=e=>`<dl class="keys">${e.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl>`,yD=class{g;root=document.getElementById(`ui`);screen;hudEl;overlay=``;radar;bossA=null;hm=0;sayT=0;toastT=0;bannerT=0;titleT=0;moneyShown=X.d.money;cache=new Map;wm=null;menuPage=()=>this.menu();busy=!1;pad;way=[];wayT=0;constructor(e){this.g=e,this.root.innerHTML=`
      <div id="touch" hidden></div>
      <div id="hud" hidden>
        <div class="tl"><div class="goal"><b id="goal"></b><span id="goalsub"></span></div></div>
        <div class="tr"><div id="money"></div><div id="feed"></div>
          <div class="wpn"><span id="wname"></span><b id="ammo"></b></div>
          <div class="hbtns"><button data-act="armeria"><kbd>B</kbd> Armeria</button><button data-act="mappa"><kbd>M</kbd> Mappa<span class="donly"> Mondo</span></button><button data-act="pausa" class="tonly">Menu</button></div>
        </div>
        <div class="bl"><canvas id="radar" width="420" height="420"></canvas><div id="place"></div></div>
        <div id="boss" hidden><span></span><i><em></em></i></div>
        <div id="cross"><i></i><i></i><i></i><i></i><u></u></div>
        <div id="hit"></div><div id="hurt"></div>
        <div id="say"></div><div id="toast"></div>
        <div id="banner"></div><div id="title"></div>
        <div id="heli" hidden></div>
        <div id="wp" hidden><i></i><span></span></div>
        <div id="use" class="donly" hidden></div>
        <div id="relock" hidden>Clicca per riprendere il controllo del mouse</div>
      </div>
      <div id="cine" data-act="avanti" hidden><div class="bar"></div><div class="card"></div><div class="bar"><span class="donly">Spazio o click: avanti</span><span class="donly">Esc: salta la scena</span><button class="tonly" data-act="salta">Salta la scena</button><button class="tonly go" data-act="avanti">Avanti</button></div></div>
      <div id="talk" data-act="avanti" hidden><div class="bar"></div>
        <div class="box"><img id="tface" alt=""><div><b id="tname"></b><p id="ttext"></p></div></div>
        <div class="bar"><span class="donly">Click o Spazio: avanti · Esc: salta</span><button class="tonly" data-act="salta">Salta</button><i id="tdots"></i><button class="tonly go" data-act="avanti">Avanti</button></div></div>
      <div id="screen"></div>
      <div id="load" hidden><b>LEONESE 2027</b><span>Caricamento…</span></div>`,this.screen=$(`#screen`),this.hudEl=$(`#hud`),this.radar=$(`#radar`).getContext(`2d`),this.root.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);t&&!t.hasAttribute(`disabled`)&&(Q.init(),this.act(t.dataset.act,t.dataset.v??``))}),$(`.hbtns`).addEventListener(`touchstart`,e=>{let t=e.target.closest(`[data-act]`);t&&(e.preventDefault(),this.act(t.dataset.act,``))},{passive:!1}),this.pad=new dD(e,$(`#touch`)),this.root.addEventListener(`input`,e=>{e.target.id===`cerca`&&this.list()}),addEventListener(`pointerdown`,()=>Q.init())}act(e,t){let n=this.g;switch(Q.click(),e){case`avanti`:n.input.tap(`Space`);break;case`salta`:n.input.tap(`Escape`);break;case`pausa`:this.pause();break;case`schermo`:document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:`hide`}).catch(()=>void 0);break;case`nuova`:X.reset(),n.playIntro();break;case`nuova?`:X.d.done.length||X.d.conquered.length||X.d.owned.length>2?this.confirmNew():this.act(`nuova`,``);break;case`missioni`:this.missions();break;case`guida`:this.guide();break;case`menu`:this.menu();break;case`missione`:n.start({type:`mission`,n:+t});break;case`aperto`:n.start({type:`open`});break;case`esci`:this.overlay=``,n.toMenu();break;case`abbandona`:this.g.quit=!0,this.close();break;case`riprendi`:this.close();break;case`riprova`:this.overlay=``,n.restart();break;case`daccapo`:this.overlay=``,n.checkpoint=0,n.restart();break;case`armeria`:this.armory();break;case`mappa`:this.world();break;case`chiudi`:this.close();break;case`suono`:Q.setOn(!X.d.sound),this.refreshOpts();break;case`qualita`:X.d.quality=X.d.quality===`bassa`?`media`:X.d.quality===`media`?`alta`:`bassa`,X.write(),n.stage.quality(X.d.quality),n.mode===`menu`&&n.toMenu(),this.refreshOpts();break;case`compra`:X.buy(t)?(Q.fanfare(),n.player.equip(t)):Q.deny(),this.armory();break;case`migliora`:{let[e,r]=t.split(`:`);X.upgrade(e,r)?(Q.cash(),r===`caricatore`&&(n.player.ammo[e]=X.mag(e))):Q.deny(),this.armory();break}case`paese`:this.wm?.select(l3.find(e=>e.id===t)??null);break;case`leonese`:this.wm?.focusLeonese();break;case`mondo`:this.wm?.home();break;case`assalto`:{let e=this.wm?.selected;e&&this.canConquer()&&(this.overlay=``,n.start({type:`conquest`,c:e}));break}case`invia`:this.auto()}}set(e,t){t.includes(`world`)||(this.wm?.destroy(),this.wm=null),this.screen.className=t,this.screen.innerHTML=e}hideAll(){this.set(``,``),this.overlay=``,this.hud(!1)}loading(e){$(`#load`).hidden=!e}refreshOpts(){this.screen.querySelectorAll(`[data-act="suono"]`).forEach(e=>e.textContent=`Audio: ${X.d.sound?`acceso`:`spento`}`),this.screen.querySelectorAll(`[data-act="qualita"]`).forEach(e=>e.textContent=`Grafica: ${X.d.quality}`)}opts(){return`<div class="opts"><button data-act="suono">Audio: ${X.d.sound?`acceso`:`spento`}</button><button data-act="qualita">Grafica: ${X.d.quality}</button>${document.fullscreenEnabled?`<button class="tonly" data-act="schermo">Schermo intero</button>`:``}</div>`}menu(){this.overlay=``,this.menuPage=()=>this.menu(),this.hud(!1);let e=[0,1,2,3,4].find(e=>!X.d.done.includes(e)),t=X.d.done.length>0;this.set(`
      <div class="home">
        <h1>LEONESE<b>2027</b></h1>
        <nav>
          ${t&&e!==void 0?`<button data-act="missione" data-v="${e}">Continua <small>Missione ${e+1}: ${n7[e].title}</small></button>`:``}
          <button data-act="nuova?">Nuova Campagna</button>
          <button data-act="missioni">Selezione Missione</button>
          <button data-act="aperto">Mondo Aperto ${X.d.open?`<small>Leonese è tua</small>`:``}</button>
          <button data-act="mappa">Mappa Mondo <small>${aD().done} / 195 paesi</small></button>
          <button data-act="armeria">Armeria <small>${x2(X.d.money)}</small></button>
          <button data-act="guida">Guida Comandi</button>
        </nav>
        ${this.opts()}
      </div>`,`menu`)}confirmNew(){this.set(`<div class="dialog"><h2>Ricominciare da zero?</h2><p>La nuova campagna cancella soldi, armi, missioni completate e paesi conquistati.</p>
      <div class="row"><button class="go" data-act="nuova">Ricomincia</button><button data-act="menu">Annulla</button></div></div>`,`modal`)}missions(){this.menuPage=()=>this.missions(),this.set(`<div class="page"><header><h2>Selezione Missione</h2><button data-act="menu">Indietro</button></header>
      <ol class="mis">${n7.map((e,t)=>`<li><button data-act="missione" data-v="${t}"><i>${t+1}</i><span><b>${e.title}</b>${e.short}</span><em>${X.d.done.includes(t)?`Completata`:x2(e.reward)}</em></button></li>`).join(``)}
      <li><button data-act="aperto"><i>∞</i><span><b>Mondo Aperto</b>Ruba auto, corri, scorta, consegna: tante attività per guadagnare in giro per Leonese.</span><em>${X.d.open?`Sbloccato`:`Accesso di prova`}</em></button></li></ol></div>`,`menu`)}guide(){this.set(`<div class="page"><header><h2>Guida Comandi</h2><button data-act="menu">Indietro</button></header>
      <div class="cols"><section><h3>A piedi</h3>${vD(this.g.input.touch?gD:fD)}</section><section><h3>In auto</h3>${vD(this.g.input.touch?hD:mD)}<h3>In elicottero</h3>${vD(this.g.input.touch?_D:pD)}
      <h3>Consigli</h3><p>La salute si ricarica se resti al riparo per qualche secondo. I colpi alla testa fanno più danni. I soldati vicini salgono in auto con te e sparano dai finestrini. Mara compra le auto rubate: più sono intere, più paga.</p></section></div></div>`,`menu`)}open(e){this.overlay=e,this.g.mode===`play`&&!this.g.paused&&this.g.setPaused(!0)}close(){this.busy||(this.overlay=``,this.g.mode===`play`?(this.set(``,``),this.g.setPaused(!1)):this.g.mode===`end`?this.victory():this.menuPage())}pause(){if(this.overlay)return;this.open(`pausa`);let e=this.g.session,t=e?.type===`mission`?n7[e.n].title:e?.type===`conquest`?e.c.name:`Leonese, mondo aperto`,n=this.g.map.kind===`citta`&&e?.type!==`conquest`;this.set(`<div class="dialog wide"><h2>Pausa</h2><p>${t}${e?.type===`mission`?`: ${$(`#goal`).textContent}`:``}</p>
      <div class="row"><button class="go" data-act="riprendi">Riprendi</button>${e?.type===`open`?``:`<button data-act="riprova">Riparti dal checkpoint</button>`}${this.g.busy?`<button data-act="abbandona">Abbandona attività</button>`:``}<button data-act="armeria">Armeria</button><button data-act="mappa">Mappa Mondo</button><button data-act="esci">Menu principale</button></div>
      ${n?`<canvas id="city" width="720" height="720"></canvas><ul id="legend"></ul>`:``}
      ${this.opts()}${vD(this.g.input.touch?this.g.player.vehicle?_D:this.g.player.car?hD:gD:this.g.player.vehicle?pD:this.g.player.car?mD:fD)}</div>`,`modal`),n&&this.cityMap()}cityMap(){let e=this.g,t=$(`#city`).getContext(`2d`),n=720/260,r=e.map.mini,i=e=>[360+e.x*n,360+e.z*n];if(t.drawImage(r,0,0,720,720),e.objective){t.strokeStyle=`#ffc93c`,t.lineWidth=7,t.lineJoin=`round`,t.beginPath();for(let n of x4(e.player.pos,e.objective))t.lineTo(...i(n));t.stroke()}let a=(e,n,r,a=17)=>{let[o,s]=i(e);t.beginPath(),t.arc(o,s,a,0,7),t.fillStyle=n,t.fill(),t.lineWidth=3,t.strokeStyle=`#000`,t.stroke(),t.fillStyle=`#0d0e0f`,t.font=`800 21px Arial`,t.textAlign=`center`,t.fillText(r,o,s+7.5)};for(let t of e.places)a(t.pos,t.color,t.icon);e.heli?.m.root.visible&&a(e.heli.pos,`#7ddc8a`,`H`),e.objective&&a(e.objective,`#ffc93c`,`!`);let[o,s]=i(e.player.pos);t.save(),t.translate(o,s),t.rotate(Math.PI-e.player.yaw),t.beginPath(),t.moveTo(0,-19),t.lineTo(13,14),t.lineTo(0,7),t.lineTo(-13,14),t.closePath(),t.fillStyle=`#fff`,t.fill(),t.lineWidth=3,t.strokeStyle=`#000`,t.stroke(),t.restore(),$(`#legend`).innerHTML=[...e.places.map(e=>`<li><i style="background:${e.color}">${e.icon}</i>${e.name}</li>`),e.objective?`<li><i style="background:#ffc93c">!</i>Obiettivo</li>`:``].join(``)}defeat(e=``){this.overlay=`fine`;let t=this.g.session;this.set(`<div class="dialog end bad"><h2>${e?`Missione fallita`:`Abbattuto`}</h2><p>${e?e+`. Riparti dall'ultimo checkpoint.`:t.type===`open`?`La banda ti ha riportato in piazza.`:`Leonardo si rialza sempre. Riparti dall'ultimo checkpoint.`}</p>
      <p class="sum">Guadagno conservato: <b>${x2(this.g.earned)}</b></p>
      <div class="row"><button class="go" data-act="riprova">Riprova</button>${this.g.checkpoint?`<button data-act="daccapo">Dall'inizio</button>`:``}<button data-act="armeria">Armeria</button><button data-act="esci">Menu principale</button></div></div>`,`modal`)}victory(){if(this.g.player.dead){this.defeat();return}this.overlay=`fine`;let e=this.g.session,t=`Missione completata`,n=``,r=``;if(e.type===`mission`)n=n7[e.n].title,e.n<4?r=`<button class="go" data-act="missione" data-v="${e.n+1}">Missione ${e.n+2}: ${n7[e.n+1].title}</button>`:(t=`Leonese è tua`,n=`Il Mondo Aperto è sbloccato. Da qui comincia la conquista del pianeta.`,r=`<button class="go" data-act="aperto">Entra nel Mondo Aperto</button><button data-act="mappa">Mappa Mondo</button>`);else if(e.type===`conquest`){let i=aD(),a=aD(e.c.continent);t=`${e.c.name} conquistato`,n=i.done===i.tot?`Tutti i 195 paesi sono tuoi. Il sogno del 1996 è realtà: hai conquistato il pianeta!`:`Paesi: ${i.done} / 195 · ${e.c.continent}: ${a.done} / ${a.tot}`,a.done===a.tot&&(n+=` Continente completo: bonus ${x2(d3)}.`),r=`<button class="go" data-act="mappa">Prossima conquista</button><button data-act="aperto">Torna a Leonese</button>`}this.set(`<div class="dialog end"><h2>${t}</h2><p>${n}</p>
      <p class="sum">Nemici sconfitti: <b>${this.g.kills}</b> · Guadagno: <b>${x2(this.g.earned)}</b></p>
      <div class="row">${r}<button data-act="armeria">Armeria</button><button data-act="esci">Menu principale</button></div></div>`,`modal`)}armory(){let e=$(`.arms`,this.screen)?.scrollTop??0;this.open(`armeria`);let t={danno:e=>X.dmg(e).toFixed(0),cadenza:e=>`${X.rate(e).toFixed(1)}/s`,caricatore:e=>`${X.mag(e)}`},n={danno:`Danno`,cadenza:`Cadenza di fuoco`,caricatore:`Caricatore`},r=(e,r)=>{let i=p3[e],a=X.d.owned.includes(e);return`<article class="${a?`own`:``}"><h3>${i.name}</h3><kbd>${r+1}</kbd><p>${i.desc}</p>${u3.map(r=>{let i=X.level(e,r),o=X.upCost(e,r),s=i>=5;return`<div class="stat"><span>${n[r]}</span><b>${t[r](e)}</b><i>${`<u class="on"></u>`.repeat(i)}${`<u></u>`.repeat(5-i)}</i>${a?`<button data-act="migliora" data-v="${e}:${r}" ${s||X.d.money<o?`disabled`:``}>${s?`Massimo`:x2(o)}</button>`:``}</div>`}).join(``)}${a?``:`<button class="go" data-act="compra" data-v="${e}" ${X.d.money<i.cost?`disabled`:``}>${i.exp?`Inventa`:`Acquista`} · ${x2(i.cost)}</button>`}</article>`};this.set(`<div class="page full"><header><h2>Armeria</h2><div class="cash">${x2(X.d.money)}</div><button data-act="chiudi">Chiudi</button></header>
      <div class="arms"><h4>Arsenale della banda</h4><div class="grid">${f3.map((e,t)=>e.exp?``:r(e.id,t)).join(``)}</div>
      <h4>Laboratorio: armi sperimentali</h4><div class="grid">${f3.map((e,t)=>e.exp?r(e.id,t):``).join(``)}</div></div></div>`,`menu solid`),$(`.arms`,this.screen).scrollTop=e}canConquer(){let e=this.g.session;return this.g.mode!==`play`||e?.type===`open`}world(){this.open(`mappa`),this.wm?.destroy(),this.set(`<div class="wm"><aside><header><h2>Conquista Mondiale</h2></header><div id="tot"></div><div id="cont"></div>
      <input id="cerca" type="search" placeholder="Cerca un paese" autocomplete="off" aria-label="Cerca un paese"><div id="lista"></div></aside>
      <main><canvas></canvas><div class="maptools"><button data-act="leonese">Leonese</button><button data-act="mondo">Tutto il mondo</button><button data-act="chiudi">Chiudi</button></div><div id="paese"></div></main></div>`,`world solid`),this.wm=new iD($(`canvas`,this.screen),()=>this.country()),this.wm.ready.catch(()=>this.toast(`Mappa non disponibile: usa l'elenco dei paesi`)),this.list(),this.country()}list(){let e=$(`#cerca`).value.trim().toLowerCase(),t=aD();$(`#tot`).innerHTML=`<b>${t.done} / ${t.tot}</b><span>paesi conquistati, più Leonese</span>`,$(`#cont`).innerHTML=c3.map(e=>{let t=aD(e);return`<div><span>${e}</span><i><em style="width:${t.done/t.tot*100}%"></em></i><b>${t.done}/${t.tot}</b></div>`}).join(``);let n=new Set([...document.querySelectorAll(`#lista details[open]`)].map(e=>e.dataset.k)),r=t=>{let r=l3.filter(n=>n.continent===t&&(!e||n.name.toLowerCase().includes(e)||n.region.toLowerCase().includes(e)));if(!r.length)return``;let i=[...new Set(r.map(e=>e.region))];return`<details data-k="${t}" ${e||n.has(t)?`open`:``}><summary>${t}</summary>${i.map(e=>`<h5>${e}</h5>${r.filter(t=>t.region===e).map(e=>{let t=X.d.conquered.includes(e.id);return`<button data-act="paese" data-v="${e.id}" class="${t?`own`:``}"><span>${e.name}</span><small>${t?`Conquistato`:`Difesa ${e.defense}`}</small></button>`}).join(``)}`).join(``)}</details>`};$(`#lista`).innerHTML=c3.map(r).join(``)||`<p>Nessun paese trovato.</p>`}odds(e){return K(X.power()/e.defense-.5,.03,.97)}country(){let e=$(`#paese`),t=this.wm?.selected;if(!e)return;if(!t){e.innerHTML=`<h3>Leonese</h3><p>La tua base nel Mediterraneo, al posto della Corsica. Scegli un paese sulla mappa o nell'elenco.</p><p>Forza della banda: <b>${X.power()}</b></p>`;return}let n=X.d.conquered.includes(t.id),r=this.canConquer(),i=Math.round(t.reward*.1),a=this.odds(t);e.innerHTML=`<h3>${t.name}</h3><p>${t.region}, ${t.continent}</p>
      <table><tr><td>Difesa</td><td>${t.defense}</td></tr><tr><td>Forza della banda</td><td>${X.power()}</td></tr><tr><td>Ricompensa</td><td>${x2(t.reward)}</td></tr></table>
      ${n?`<p class="ok">Territorio conquistato</p>`:r?`
        <button class="go" data-act="assalto">Guida l'assalto in 3D · ${x2(t.reward)}</button>
        <button data-act="invia" ${X.d.money<i?`disabled`:``}>Manda la banda · probabilità ${Math.round(a*100)}%</button>
        <small>Mandare la banda costa ${x2(i)} e rende metà ricompensa. Armi potenziate e inventate aumentano la forza.</small>`:`<p class="ok">Finisci o abbandona la missione in corso per lanciare una conquista.</p>`}`}auto(){let e=this.wm?.selected;if(!e||this.busy||!this.canConquer()||X.d.conquered.includes(e.id))return;let t=Math.round(e.reward*.1);if(X.d.money<t){Q.deny();return}this.busy=!0;let n=Math.random()<this.odds(e);X.earn(-t);let r=X.d.owned.filter(e=>p3[e].exp).map(e=>p3[e].name);$(`#paese`).innerHTML=`<h3>${e.name}</h3><p>Battaglia in corso${r.length?`: la banda usa ${r.join(`, `)}`:``}…</p><div class="battle"><em class="a"></em><em class="d"></em></div>`;let i=setInterval(()=>Q.boom(30),420);requestAnimationFrame(()=>requestAnimationFrame(()=>{let e=$(`.battle .a`),t=$(`.battle .d`);e&&t&&(e.style.width=n?`100%`:`12%`,t.style.width=n?`0%`:`88%`)})),setTimeout(()=>{clearInterval(i),this.busy=!1;let r=`Attacco respinto: persi ${x2(t)}. Potenzia le armi e riprova.`;if(n){let t=Math.round(e.reward/2);X.earn(t);let n=X.conquer(e.id);r=`${e.name} è tuo: +${x2(t)}`+(n?` · ${n} completa: +${x2(d3)}`:``),aD().done===195&&(r=`Hai conquistato tutti i 195 paesi: il pianeta è tuo!`),Q.fanfare()}else Q.fail();this.wm&&(this.list(),this.country(),this.wm.draw(),$(`#paese`).insertAdjacentHTML(`afterbegin`,`<p class="${n?`win`:`lose`}">${r}</p>`))},2300)}cinema(e){$(`#cine`).hidden=!e}card(e,t,n,r,i){$(`#cine .card`).innerHTML=`<h2>${e}</h2><h3>${t}</h3><p>${n}</p><div>${Array.from({length:i},(e,t)=>`<i class="${t<=r?`on`:``}"></i>`).join(``)}</div>`}talking(e){$(`#talk`).hidden=!e,this.hudEl.classList.toggle(`away`,e)}talk(e,t,n,r,i,a){$(`#tface`).src=t,$(`#tname`).textContent=e,$(`#tname`).style.color=n,$(`#ttext`).innerHTML=`<span></span><s></s>`,$(`#ttext s`).textContent=r,$(`#tdots`).textContent=`${i+1} / ${a}`}talkText(e){let t=$(`#ttext span`),n=$(`#ttext s`),r=t.textContent+n.textContent;t.textContent=r.slice(0,e),n.textContent=r.slice(e)}hud(e){this.hudEl.hidden=!e,this.moneyShown=X.d.money}resetHud(){this.boss(null),this.cache.clear();for(let e of[`say`,`toast`,`banner`,`title`,`feed`]){let t=$(`#`+e);t.innerHTML=``,e!==`feed`&&(t.className=``)}this.goal(``,``)}put(e,t){this.cache.get(e)!==t&&(this.cache.set(e,t),$(`#`+e).textContent=t)}goal(e,t){this.put(`goal`,e),this.put(`goalsub`,t)}place(e){this.put(`place`,e)}say(e,t,n=4){let r=ix(e);$(`#say`).innerHTML=`${r?`<img src="${rx(this.g,r)}" alt="">`:``}<span><b>${e}</b>${t}</span>`,$(`#say`).className=`on`,this.sayT=n}toast(e,t=3){$(`#toast`).textContent=e,$(`#toast`).className=`on`,this.toastT=t}banner(e,t=``){let n=$(`#banner`);n.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:``}`,n.className=``,n.offsetWidth,n.className=`on`,this.bannerT=2.8}title(e,t){$(`#title`).innerHTML=`<span>${e}</span><b>${t}</b>`,$(`#title`).className=`on`,this.titleT=3.6}money(e,t){let n=document.createElement(`div`);n.textContent=`+${x2(e)}  ${t}`;let r=$(`#feed`);for(r.prepend(n);r.children.length>4;)r.lastElementChild.remove();setTimeout(()=>n.remove(),3200)}boss(e){this.bossA=e;let t=$(`#boss`);t.hidden=!e,e&&($(`span`,t).textContent=e.name)}hitMark(e){this.hm=.16,$(`#hit`).className=e?`on kill`:`on`,e||Q.hit()}shielded(){this.toast(`Scudo attivo: colpi inutili!`,1.2)}hurtFrom(e){let t=document.createElement(`i`);t.style.transform=`rotate(${-e*180/Math.PI}deg)`;let n=$(`#hurt`);for(n.append(t);n.children.length>5;)n.firstElementChild.remove();setTimeout(()=>t.remove(),900)}frame(e){let t=this.g,n=t.input,r=document.activeElement instanceof HTMLInputElement;if(t.mode!==`intro`&&!t.scene&&!this.busy&&$(`#load`).hidden&&(n.hit(`Escape`)&&(this.overlay===`armeria`||this.overlay===`mappa`||this.overlay===`pausa`?this.close():t.mode===`play`&&!this.overlay?this.pause():t.mode===`menu`&&this.menu()),!r&&n.hit(`KeyB`)?this.overlay===`armeria`?this.close():this.armory():!r&&n.hit(`KeyM`)&&(this.overlay===`mappa`?this.close():this.world())),this.pad.update(),this.hudEl.hidden)return;let i=t.player,a=i.vehicle,o=i.car;this.moneyShown+=(X.d.money-this.moneyShown)*Math.min(1,e*8),this.put(`money`,x2(this.moneyShown)),a?(this.put(`wname`,`Mitragliatrice · Razzi`),this.put(`ammo`,`${Math.floor(a.rockets)} / 8`)):(this.put(`wname`,p3[i.weapon].name),this.put(`ammo`,i.reloadT>0?`Ricarica…`:`${i.mag} / ${X.mag(i.weapon)}`));let s=$(`#heli`);s.hidden=!a&&!o,o&&(s.innerHTML=`<span>${o.name}</span><span><b>${Math.round(Math.abs(o.speed)*3.6*1.25)} km/h</b></span><span>Carrozzeria <b>${Math.round(o.hp/o.maxHp*100)}%</b></span>`);let c=!a&&!o&&t.mode===`play`?i.canBoard?`Sali sull'elicottero`:i.nearCar?i.nearCar.driver===`ia`?`Ruba l'auto`:`Sali in auto`:``:``;$(`#use`).hidden=!c,c&&($(`#use`).innerHTML=`<kbd>${i.canBoard?`G`:`E`}</kbd> ${c}`),this.waypoint(),a&&(s.innerHTML=`<span>Quota <b>${Math.max(0,Math.round(a.altitude))} m</b></span><span>Velocità <b>${Math.round(Math.hypot(a.vel.x,a.vel.z)*3.6)} km/h</b></span><span>Integrità <b>${Math.round(a.hp/a.maxHp*100)}%</b></span>`),this.bossA&&($(`#boss em`).style.width=`${this.bossA.hp/this.bossA.maxHp*100}%`),$(`#boss`).classList.toggle(`shield`,!!this.bossA?.invulnerable);let l=7+i.bloom*15+(i.aiming?-3:0),u=$(`#cross`);u.style.setProperty(`--g`,`${a?12:l}px`),u.style.opacity=t.mode===`play`?`1`:`0`,(this.hm-=e)<=0&&($(`#hit`).className=``),(this.sayT-=e)<=0&&($(`#say`).className=``),(this.toastT-=e)<=0&&($(`#toast`).className=``),(this.bannerT-=e)<=0&&($(`#banner`).className=``),(this.titleT-=e)<=0&&($(`#title`).className=``),$(`#relock`).hidden=n.locked||n.touch||t.paused||!!t.scene||t.mode!==`play`,this.drawRadar()}waypoint(){let e=this.g,t=$(`#wp`),n=e.objective;if(t.hidden=!n||e.mode!==`play`||e.paused,!n||t.hidden)return;let r=e.stage.cam,i=n.clone().setY(n.y+2.4),a=Math.hypot(n.x-e.player.pos.x,n.z-e.player.pos.z);i.applyMatrix4(r.matrixWorldInverse);let o=i.z>-.1;i.applyMatrix4(r.projectionMatrix);let s=o?-i.x:i.x,c=o?-1:i.y,l=.86,u=.62,d=Math.max(Math.abs(s)/l,Math.abs(c)/u);(o||d>1)&&(s=o?Math.sign(s||1)*l:K(s,-.86,l),c=K(c,-.248,u)),t.style.transform=`translate(${(s+1)/2*innerWidth}px, ${(1-c)/2*innerHeight}px)`,t.style.opacity=a<5?`0`:`1`,$(`span`,t).textContent=`${Math.round(a)} m`}drawRadar(){let e=this.g,t=this.radar,n=e.map,r=e.player,i=(r.vehicle?1.5:r.car?2.1:3.1)*(n.kind===`piscina`?1.2:1);t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,420,420),t.save(),t.beginPath(),t.arc(210,210,178,0,7),t.fillStyle=`#17262d`,t.fill(),t.clip(),t.translate(210,210),t.rotate(r.yaw-Math.PI),t.scale(i,i),t.translate(-r.pos.x,-r.pos.z);let a=n.mini.width/n.miniScale;if(t.drawImage(n.mini,-a/2,-a/2,a,a),e.objective&&n.kind===`citta`&&!r.vehicle&&Math.hypot(e.objective.x-r.pos.x,e.objective.z-r.pos.z)>22){(e.time>this.wayT||e.time<this.wayT-2)&&(this.wayT=e.time+.4,this.way=x4(r.pos,e.objective)),t.strokeStyle=`#ffc93c`,t.lineWidth=9/i,t.lineJoin=t.lineCap=`round`,t.beginPath();for(let e of this.way)t.lineTo(e.x,e.z);t.stroke()}t.restore();let o=r.yaw-Math.PI,s=Math.cos(o),c=Math.sin(o),l=(e,t,n)=>{let a=(e-r.pos.x)*i,o=(t-r.pos.z)*i,l=a*s-o*c,u=a*c+o*s,d=Math.hypot(l,u),f=d>168;return f&&n&&(l*=168/d,u*=168/d),[210+l,210+u,f]},u=(e,n,r)=>{t.beginPath(),t.arc(e[0],e[1],n,0,7),t.fillStyle=r,t.fill(),t.lineWidth=3,t.strokeStyle=`rgba(0,0,0,.75)`,t.stroke()};for(let t of e.actors){if(t instanceof C8){if(t.dead||!t.marked&&t.team!==`e`||t===r.car)continue;u(l(t.pos.x,t.pos.z,!0),10,t.team===`e`?`#e0402c`:`#58c4e8`);continue}if(t.dead||!t.blip||t.hidden)continue;let e=l(t.pos.x,t.pos.z,t.boss||t instanceof x8);(!e[2]||t.boss||t instanceof x8)&&u(e,t.boss?12:t instanceof x8?10:7,t.team===`a`?`#58a7e8`:t instanceof v8&&!t.alert?`#e88b3a`:`#e0402c`)}for(let n of e.places){let e=l(n.pos.x,n.pos.z,!0);u(e,e[2]?11:15,n.color),t.fillStyle=`#0d0e0f`,t.font=`800 ${e[2]?15:20}px Arial`,t.textAlign=`center`,t.fillText(n.icon,e[0],e[1]+(e[2]?5.5:7))}if(e.heli&&!r.vehicle&&e.heli.m.root.visible){let n=l(e.heli.pos.x,e.heli.pos.z,!0);u(n,12,`#7ddc8a`),t.fillStyle=`#08130a`,t.font=`700 18px Arial`,t.textAlign=`center`,t.fillText(`H`,n[0],n[1]+6)}if(e.objective){let n=l(e.objective.x,e.objective.z,!0);t.save(),t.translate(n[0],n[1]),t.rotate(Math.PI/4),t.fillStyle=`#ffc93c`,t.strokeStyle=`#000`,t.lineWidth=3,t.fillRect(-9,-9,18,18),t.strokeRect(-9,-9,18,18),t.restore()}t.beginPath(),t.moveTo(210,195),t.lineTo(221,221),t.lineTo(210,215),t.lineTo(199,221),t.closePath(),t.fillStyle=`#fff`,t.fill(),t.lineWidth=3,t.strokeStyle=`#000`,t.stroke();let d=[210+c*174,210-s*174];t.beginPath(),t.arc(d[0],d[1],15,0,7),t.fillStyle=`#0d0e0f`,t.fill(),t.fillStyle=`#fff`,t.font=`700 20px Arial`,t.textAlign=`center`,t.fillText(`N`,d[0],d[1]+7);let f=(e,n,r)=>{let i=n?Math.PI/2+.06:Math.PI/2-.06,a=(Math.PI-.12)*e;t.lineWidth=15,t.strokeStyle=`rgba(0,0,0,.6)`,t.beginPath(),t.arc(210,210,192,n?i:i-Math.PI+.12,n?i+Math.PI-.12:i),t.stroke(),e<=0||(t.lineWidth=9,t.strokeStyle=r,t.beginPath(),t.arc(210,210,192,n?i:i-a,n?i+a:i),t.stroke())},p=r.vehicle?r.vehicle.hp/r.vehicle.maxHp:r.hp/r.maxHp;f(K(p,0,1),!0,p<.3?`#e0402c`:`#6fae5a`),f(K(r.armor/100,0,1),!1,`#5b93c4`)}},bD=p6,xD=[{year:`1996`,age:`L'inizio`,text:`Sono nato nel 1996. Fin da bambino il mio sogno era uno solo: conquistare tutto il pianeta.`,from:G(-95,46,118),to:G(-20,40,96),at0:G(20,6,20),at1:G(10,6,-10),sepia:1},{year:`2009`,age:`13 anni`,text:`A 13 anni, nel 2009, i bulli mi hanno preso di mira. Mi hanno fatto lasciare perdere tutto.`,from:G(0,2.2,84),to:G(0,3.4,58),at0:G(0,3,0),at1:G(0,5,0),sepia:.75},{year:`2014`,age:`18 anni`,text:`Nel 2014, appena compiuti 18 anni, mi sono rialzato. E ho iniziato a conquistare il mondo.`,from:G(-58,3,0),to:G(-52,34,-30),at0:G(-80,8,-80),at1:G(-87,12,-87),sepia:.3},{year:`2027`,age:`31 anni`,text:`Oggi, a 31 anni, sono il boss di Leonese, al posto della Corsica. Con la mia banda di soldati organizzo la guerra del mondo.`,from:G(bD.x+1,1.5,bD.z+25),to:G(bD.x+.5,1.75,bD.z+18.6),at0:G(bD.x,2.6,bD.z),at1:G(bD.x,2.3,bD.z),sepia:0}],SD=11,CD=class{g;done;i=-1;t=0;cast=[];over=!1;constructor(e,t){this.g=e,this.done=t;for(let[t,n,r]of[[`leonardo`,0,15],[`alleato`,-1.5,13.8],[`alleato2`,1.5,13.8],[`alleato2`,-2.9,12.7],[`alleato`,2.9,12.7],[`alleato`,-.8,12.4],[`alleato2`,.9,12.2]]){let i=new u8(e8[t],`fucile`);i.root.position.set(bD.x+n,.16,bD.z+r),e.stage.scene.add(i.root),this.cast.push(i)}e.ui.cinema(!0),this.next()}next(){if(this.i++,this.t=0,this.i>=xD.length){this.end();return}let e=xD[this.i];this.g.ui.card(e.year,e.age,e.text,this.i,xD.length),Q.impact()}end(){this.over||(this.dispose(),this.done())}dispose(){this.over=!0;for(let e of this.cast)this.g.stage.scene.remove(e.root);this.g.ui.cinema(!1),this.g.stage.grade.uniforms.sepia.value=0}update(e){let{g:t}=this,n=t.input,r=t.stage.cam;if(n.hit(`Escape`)){this.i=xD.length,this.end();return}if(this.t+=e,(this.t>SD||this.t>.35&&(n.hit(`Space`)||n.click(0)))&&this.next(),this.over)return;let i=xD[this.i],a=Math.min(1,this.t/SD),o=a*a*(3-2*a);r.position.lerpVectors(i.from,i.to,o);let s=G().lerpVectors(i.at0,i.at1,o);r.lookAt(s),r.fov=t.stage.fit(this.i===3?36:44),r.updateProjectionMatrix();let c=t.stage.grade.uniforms;c.sepia.value=y2(c.sepia.value,i.sepia,1-Math.exp(-4*e)),c.hurt.value=0,this.cast.forEach(t=>t.update(e,0,0)),t.stage.update(e,this.i===3?bD:s,t.map),Q.music(!0)}},wD=class{stage;input;fx=new ub;ui;map;player;heli=null;actors=[];projs=[];picks=[];timers=[];script=null;cars=[];scene=null;traffic=0;crowd=0;power=!0;places=[];props=[];npcs=[];tasks=[];busy=!1;quit=!1;retry=!1;lifeT=0;tipCar=!1;mode=`menu`;paused=!1;session=null;checkpoint=0;time=0;hurtFx=0;godT=0;kills=0;earned=0;objective=null;flowT=0;slow=1;intro=null;last=performance.now();placeT=0;constructor(e){this.stage=new ob(e),this.input=new vb(this.stage.renderer.domElement),this.ui=new yD(this),this.player=new sx(this),this.stage.scene.add(this.fx.group),this.stage.quality(X.d.quality),this.input.onUnlock=()=>{this.scene?this.input.tap(`Escape`):!this.input.touch&&this.mode===`play`&&!this.paused&&this.ui.pause()};let t=()=>{!this.scene&&this.mode===`play`&&!this.paused&&this.ui.pause()};addEventListener(`blur`,()=>{this.input.touch||t()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&t()}),this.toMenu();let n=()=>{requestAnimationFrame(n);let e=performance.now(),t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.frame(t)};requestAnimationFrame(n)}load(e,t){this.clear(),this.map&&(this.stage.scene.remove(this.map.group),d4(this.map.group)),this.map=e===`citta`?C6():w6(),this.stage.scene.add(this.map.group),this.stage.apply(nb[t],this.map),this.power=t!==`blackout`;for(let e of this.map.parks)this.add(new C8(this,e.kind,e.x,e.z,e.yaw,e.color).park());this.cars=this.actors.slice(),tb(this.map,0,this.power)}mood(e){this.stage.apply(nb[e],this.map),this.power=e!==`blackout`}clear(){for(let e of this.actors)this.stage.scene.remove(e.root);for(let e of this.projs)this.stage.scene.remove(e.m);for(let e of this.picks)this.stage.scene.remove(e.m);this.heli&&this.stage.scene.remove(this.heli.m.root),this.scene?.end(),this.scene=null,this.actors=[],this.cars=[],this.places=[];for(let e of this.props)this.stage.scene.remove(e);this.props=[],this.npcs=[],this.tasks=[],this.busy=this.quit=!1,this.traffic=this.crowd=0,Q.engine(!1),this.projs=[],this.picks=[],this.timers=[],this.heli=null,this.script=null,this.objective=null,this.fx.clear(),this.ui.resetHud(),this.hurtFx=0,this.slow=1,this.kills=0,this.earned=0,Q.rotor(0),Q.tension=0}toMenu(){this.intro?.dispose(),this.intro=null,this.load(`citta`,`tramonto`),this.player.reset(-29,-14,.4),this.player.root.visible=!1,this.mode=`menu`,this.paused=!1,this.session=null,this.input.unlock(),this.ui.menu()}playIntro(){this.load(`citta`,`tramonto`),this.mode=`intro`,this.paused=!1,this.ui.hideAll(),this.intro=new CD(this,()=>{this.intro=null,this.start({type:`mission`,n:0})})}start(e,t=0,n=!1){this.retry=n,this.session=e,this.checkpoint=t,this.intro?.dispose(),this.intro=null,this.ui.hideAll(),this.ui.loading(!0),setTimeout(()=>{let n=e.type===`mission`?n7[e.n]:null,r=e.type===`conquest`?e.c:null;this.load(n?.map??`citta`,n?.env??r?.continent??`aperto`),this.script=n?n.run(this,t):r?a7(this,r):i7(this),this.mode=`play`,this.paused=!1,this.flowT=0,this.godT=2.5,this.input.clear(),this.script.next(),this.scene||this.player.camera(1),this.ui.loading(!1),this.ui.hud(!0),this.scene&&this.ui.talking(!0);let i=n?[`Missione ${e.type===`mission`?e.n+1:``}`,n.title]:e.type===`conquest`?[`Conquista mondiale`,e.c.name]:[`Mondo aperto`,`Leonese`];this.ui.title(i[0],i[1]),this.input.lock()},60)}restart(){this.session&&this.start(this.session,this.checkpoint,!0)}add(e){return this.actors.push(e),this.stage.scene.add(e.root),e}soldier(e,t,n,r=!0,i=``){let a=this.add(new v8(this,e,t,n,r));return a.tag=i,a}squad(e,t,n,r,i,a){return this.map.nav.flow(this.player.pos.x,this.player.pos.z),e.map(e=>{let[o,s]=this.map.nav.near(t,n,1.5,r);return this.soldier(e,o,s,i,a)})}wave(e,t,n=32,r=55,i=this.player.pos){let a=this.map.nav,o=this.stage.cam.position;return a.flow(this.player.pos.x,this.player.pos.z),e.map(e=>{let s=a.near(i.x,i.z,n,r);for(let e=0;e<14&&this.map.col.los(o,G(s[0],1.4,s[1]));e++)s=a.near(i.x,i.z,n,r);return this.soldier(e,s[0],s[1],!0,t)})}struct(e,t,n,r,i=0,a=``){let o=this.add(new x8(this,e,t,n,r,i));return o.tag=a,o}enemyHeli(e,t,n,r=``){let i=this.add(new S8(this,e,t,n));return i.tag=r,i}allies(e){this.map.nav.flow(this.player.pos.x,this.player.pos.z);for(let t=0;t<e;t++){let[e,t]=this.map.nav.near(this.player.pos.x,this.player.pos.z,2.5,7);this.soldier(`alleato`,e,t).yaw=this.player.yaw}}spawnHeli(e,t,n){return this.heli=new ox(this,e,t,n),this.stage.scene.add(this.heli.m.root),this.heli}pickup(e,t,n){let r=wb(e),i=G(t,this.map.ground(t,n)+.6,n);r.position.copy(i),this.stage.scene.add(r),this.picks.push({kind:e,pos:i,m:r,t:0})}left(e){let t=0;for(let n of this.actors)n.tag===e&&n.team===`e`&&!n.dead&&t++;return t}car(e,t,n,r,i=t3(e,Math.random()),a=``){for(let e of this.actors)e instanceof C8&&e!==this.player.car&&Math.hypot(e.pos.x-t,e.pos.z-n)<5.5&&(e.wake(),e.gone=!0,this.stage.scene.remove(e.root),this.actors.splice(this.actors.indexOf(e),1));let o=this.add(new C8(this,e,t,n,r,i));return o.wake(),o.keep=!0,o.tag=a,o}prop(e,t,n,r=.5){let i=Tb(e);return i.position.set(t,this.map.ground(t,n)+r,n),this.stage.scene.add(i),this.props.push(i),i}unprop(e){this.stage.scene.remove(e),this.props=this.props.filter(t=>t!==e)}npc(e,t,n,r){let i=new u8(tx[e].fit);return i.root.position.set(t,this.map.ground(t,n),n),i.root.rotation.y=r,this.stage.scene.add(i.root),this.props.push(i.root),this.npcs.push(i),i.root}mark(e){let t=new fi,n=new U(e.color),r=new hc(ED,new ws({color:n.clone().multiplyScalar(1.6),transparent:!0,opacity:.85})),i=new hc(eO,new ws({color:n,transparent:!0,opacity:.2,side:2,depthWrite:!1,blending:2})),a=new _s(new rs({map:a6([e.icon],`#0d0e0f`,e.color,128,128),fog:!1}));return a.position.y=3.1,a.scale.setScalar(.95),t.add(r,i,a),t.position.set(e.pos.x,this.map.ground(e.pos.x,e.pos.z)+.06,e.pos.z),this.stage.scene.add(t),this.props.push(t),t}task(e){this.tasks.push(e)}play(e){this.scene=new ax(this,e)}ride(e,t){let n=0;for(let r of this.actors)if(!(!(r instanceof v8)||r.team!==`a`||r.dead||r.post)){if(t){if(n>=3||Y(r.pos,e.pos)>16)continue;n++,r.riding=e,r.hidden=!0,r.root.visible=!1}else if(r.riding===e){r.riding=null,r.hidden=!1,r.root.visible=!0;let t=[[1.7,.8],[1.7,-1.4],[-1.8,-1.6]][n++%3],i=Math.sin(e.yaw),a=Math.cos(e.yaw);r.pos.set(e.pos.x-a*t[0]+i*t[1],e.pos.y,e.pos.z+i*t[0]+a*t[1]),this.map.col.resolve(r.pos,r.r,1.7)}}}carTip(){this.tipCar||(this.tipCar=!0,this.ui.toast(this.input.touch?`Joystick: gas e sterzo · Freno: rallenta e retromarcia · Derapa: freno a mano`:`W gas · S freno e retromarcia · A D sterzo · Spazio freno a mano · Click spara · H clacson · E scendi`,7))}scare(e,t){for(let n of this.actors)n instanceof ex&&Y(n.pos,e)<t&&n.scare()}life(){let e=this.player.pos,t=this.stage.cam,n=t.getWorldDirection(G()),r=X.d.quality===`bassa`,i=(e,r)=>(e-t.position.x)*n.x+(r-t.position.z)*n.z>0&&this.map.col.los(t.position,G(e,1.4,r)),a=r?Math.ceil(this.traffic*.65):this.traffic,o=r?Math.ceil(this.crowd*.5):this.crowd,s=0,c=0;for(let t of this.actors)if(t instanceof ex)c++;else if(t instanceof C8&&!t.boxes&&!t.keep&&t.team===`n`){let n=Y(t.pos,e);n>118||n>60&&t.driver===`nessuno`&&!i(t.pos.x,t.pos.z)?t.gone=!0:t.driver===`ia`&&!t.dead&&s++}if(s<a)for(let t=0;t<8;t++){let t=h4[Math.floor(J(5))],n=Math.floor(J(4)),r=J(h4[n]+14,h4[n+1]-14),a=Math.random()>.5,o=Math.random()>.5?1:-1,s=a?t-o*g4:r,c=a?r:t+o*g4,l=Math.hypot(s-e.x,c-e.z);if(l<34||l>105||l<75&&i(s,c)||this.actors.some(e=>e instanceof C8&&Math.hypot(e.pos.x-s,e.pos.z-c)<9))continue;let u=[`berlina`,`berlina`,`taxi`,`suv`,`furgone`,`sportiva`][Math.floor(J(6))],d=this.add(new C8(this,u,s,c,a?o>0?0:Math.PI:o*Math.PI/2,t3(u,Math.random()))),f=h4[n],p=h4[n+1],m=o>0?p:f,h=o>0?f:p;d.cruise=J(7.5,10.5),d.vel.set(Math.sin(d.yaw)*7,0,Math.cos(d.yaw)*7),d.wander(a?G(t,0,h):G(h,0,t),a?G(t,0,m):G(m,0,t));break}if(c<o){let t=ex.spot(this,e);t&&!i(t.x,t.z)&&this.add(new ex(this,t.x,t.z))}}bumps(){let e=this.cars,t=e.filter(e=>e.moving);for(let n of t)for(let t of e)n!==t&&!(t.moving&&e.indexOf(t)<e.indexOf(n))&&C8.collide(n,t);let n=this.player,r=e.filter(e=>!e.boxes);if(!n.car&&!n.vehicle&&!n.dead)for(let e of r){let t=e.push(n.pos,n.r);t>6&&e.bumpCd<=0&&(e.bumpCd=1,n.push.set(e.vel.x,0,e.vel.z).multiplyScalar(.8),n.hurt(t*1.2,e.pos),Q.crash(.4))}for(let e of this.actors)if(!(!(e instanceof v8)||e.dead||e.riding))for(let t of r){let r=t.push(e.pos,e.r);if(r<5||e.bumpT>0||e.team===t.team)continue;let i=t===n.car;(e.team!==`a`||i||t.team!==`n`)&&(e.bumpT=.8,e.hurt(r*(e.boss?6:9),t.pos,i),e.knock(G(t.vel.x,0,t.vel.z).normalize(),r*.8),t.vel.multiplyScalar(.86),Q.crash(.5,Y(e.pos,n.pos)))}}shades(){let e=this.stage.cam.position,t=[],n=this.player;!n.car&&!n.vehicle&&t.push({x:n.pos.x,y:this.map.ground(n.pos.x,n.pos.z),z:n.pos.z,w:1.1,l:1.1,yaw:0});for(let n of this.actors)n.hidden||n.flying||n instanceof x8||Y(n.pos,e)>70||(n instanceof C8?t.push({x:n.pos.x,y:n.pos.y,z:n.pos.z,w:n.spec.W*1.55,l:n.spec.L*1.3,yaw:n.yaw}):this.map.kind===`citta`&&t.push({x:n.pos.x,y:n.pos.y,z:n.pos.z,w:n.r*2.7,l:n.r*2.7,yaw:0}));this.fx.shade(t)}later(e,t){this.timers.push({t:e,f:t})}hitscan(e,t,n,r,i=1){let a=this.map.col.ray(e.x,e.y,e.z,t.x,t.y,t.z,n),o=a,s=null,c=a<n;if(t.y<-1e-4){let n=e.x-t.x*e.y/t.y,r=e.z-t.z*e.y/t.y,i=(e.y-this.map.ground(n,r))/-t.y;i>0&&i<o&&(o=i,c=!0)}for(let n of this.actors){if(n.dead||n.gone||n.hidden||n.team===r||n===this.player.car&&r===`a`)continue;let a=n.ray(e,t,i);a!==null&&a<o&&(o=a,s=n)}return{point:G(e.x+t.x*o,e.y+t.y*o,e.z+t.z*o),actor:s,wall:c&&!s,d:o}}shootProjectile(e,t,n,r,i,a,o,s=!1,c=!1){let l=c4(`proj:`+e,t=>{if(e===`razzo`)t.cyl(`metal`,5988176,.05,.05,.5,0,0,0,[Math.PI/2,0,0],8),t.cyl(`gloss`,0xb33a22,.005,.05,.14,0,0,.32,[Math.PI/2,0,0],8),t.sph(`glow`,0xffa040,.09,0,0,-.3,void 0,8,3);else{let n={plasma:3532031,cannone:0xff8a30,veleno:0x9dff3a}[e];t.sph(`glow`,n,e===`cannone`?.2:.12,0,0,0,[1,1,2.2],10,3)}},!1);l.position.copy(t),l.lookAt(t.x+n.x,t.y+n.y,t.z+n.z),this.stage.scene.add(l),this.projs.push({kind:e,pos:t.clone(),vel:n.clone().multiplyScalar(r),dmg:i,r:a,team:o,t:0,byP:s,seek:c,m:l,tr:0})}explode(e,t,n,r,i,a=0xff8a30){this.fx.explosion(e,t,a),this.scare(e,45),Q.boom(e.distanceTo(this.stage.cam.position));let o=G(),s=r===`a`?this.actors:[this.player,...this.actors];for(let a of[...s]){if(a.team===r||a.dead||a.hidden||a===this.player.car||a instanceof ex)continue;a.center(o);let s=Math.max(0,Math.min(o.distanceTo(e),Math.hypot(a.pos.x-e.x,a.pos.z-e.z)+Math.max(0,Math.abs(o.y-e.y)-a.h/2))-a.r);s>t||(a.hurt(n*(1-s/t*.65),e,i),a.knock(G(a.pos.x-e.x,0,a.pos.z-e.z).normalize(),7))}}sonicWave(e,t,n,r){for(let n=0;n<4;n++)this.later(n*.05,()=>this.fx.ring(e,3+n*1.6,0xffa02e,.75,t));for(let n=0;n<26;n++)this.fx.dust(G(e.x+t.x*J(1,12)+J(-2,2),.2,e.z+t.z*J(1,12)+J(-2,2)),1);this.fx.light(e,0xffa02e,90);let i=G();for(let a of[...this.actors]){if(a.dead||a.team===`a`||a instanceof ex)continue;a.center(i).sub(e);let o=i.length();if(o>r+a.r||i.normalize().dot(t)<.72&&o>2.5)continue;let s=a.center(G());this.map.col.los(e,s)&&(a.hurt(n*(1-o/r*.45),e,!0),a.knock(G(t.x,0,t.z).normalize(),17))}for(let t of this.projs)t.team===`e`&&t.pos.distanceTo(e)<r*.7&&(t.vel.multiplyScalar(-1),t.team=`a`,t.byP=!0)}killed(e,t){if(e.team!==`e`)return;this.kills++;let n=Math.round(e.bounty*(t?1:.5));if(n&&this.reward(n,e.name+(t?``:` (banda)`)),t&&Q.kill(),e instanceof v8&&!e.boss){let t=Math.random();t<.2&&this.player.hp<80?this.pickup(`medikit`,e.pos.x,e.pos.z):t<.32&&this.pickup(`corazza`,e.pos.x,e.pos.z)}e.boss&&(this.slow=.25,this.later(.5,()=>this.slow=1))}sweep(e){for(let t of this.actors)t.tag===e&&(t instanceof C8?(t.marked=t.sealed=!1,t.tag=``,t.keep=!1,(t.team===`e`||t!==this.player.car&&t.driver===`ia`)&&(t.gone=!0)):t.gone=!0)}reward(e,t){X.earn(e),this.earned+=e,this.ui.money(e,t)}playerDied(){this.mode=`end`,this.slow=.35,Q.fail(),Q.rotor(0),this.script=null,setTimeout(()=>{this.mode===`end`&&(this.input.unlock(),this.ui.defeat())},2200)}failed(e){this.mode===`play`&&(this.mode=`end`,this.script=null,Q.fail(),Q.rotor(0),Q.engine(!1),this.ui.banner(`Missione fallita`,e),setTimeout(()=>{this.mode===`end`&&(this.input.unlock(),this.ui.defeat(e))},1900))}victory(e){if(this.mode!==`play`)return;let t=this.session;this.reward(e,t.type===`conquest`?`Paese conquistato`:`Missione completata`),t.type===`mission`?(X.d.done.includes(t.n)||X.d.done.push(t.n),t.n===4&&(X.d.open=!0),X.write()):t.type===`conquest`&&X.conquer(t.c.id),this.mode=`end`,this.script=null,Q.fanfare(),Q.rotor(0),setTimeout(()=>{this.mode===`end`&&(this.input.unlock(),this.ui.victory())},1600)}setPaused(e){this.paused=e,this.input.clear(),e?(Q.rotor(0),Q.engine(!1),this.input.unlock()):this.mode===`play`&&this.input.lock()}frame(e){let t=this.stage.cam;if(this.mode===`play`&&!this.paused&&this.input.click(0)&&!this.input.locked&&this.input.lock(),!this.paused){if(this.mode===`menu`){this.time+=e;let n=this.time*.035+.9;t.position.set(TD.x+Math.cos(n)*62,31+Math.sin(this.time*.1)*3,TD.z+Math.sin(n)*62),t.fov=this.stage.fit(48),t.updateProjectionMatrix(),t.lookAt(TD.x,9,TD.z),this.stage.update(e,TD,this.map)}else this.mode===`intro`?(this.time+=e,this.intro?.update(e),this.fx.update(e,t)):this.sim(e*this.slow)}this.ui.frame(e),this.mode===`menu`&&(this.shades(),tb(this.map,this.time,!0)),this.stage.adapt(e),this.stage.render(),this.input.end()}sim(e){if(this.time+=e,this.scene){this.scene.update(e),Q.music(!0),this.scene.done&&(this.scene=null,this.player.camera(1),this.godT=Math.max(this.godT,1.5),this.input.lock());return}this.cars=this.actors.filter(e=>e instanceof C8),this.godT-=e;let t=this.player;if(this.mode===`play`&&this.script?.next(),this.scene)return;this.mode===`play`&&(this.tasks=this.tasks.filter(e=>!e()));for(let n of this.npcs)n.root.position.distanceToSquared(t.pos)<2500&&n.update(e,0,0);for(let t of[...this.timers])(t.t-=e)<=0&&(this.timers.splice(this.timers.indexOf(t),1),t.f());(this.flowT-=e)<=0&&(this.flowT=.35,this.map.nav.flow(t.pos.x,t.pos.z)),(this.mode===`play`||t.dead)&&t.update(e),this.heli&&t.vehicle!==this.heli&&this.heli.update(e,!1);for(let t of this.actors)t.update(e);for(let e=this.actors.length-1;e>=0;e--)this.actors[e].gone&&(this.stage.scene.remove(this.actors[e].root),this.actors.splice(e,1));this.bumps(),this.shades(),this.map.kind===`citta`&&((this.lifeT-=e)<=0&&(this.lifeT=.4,this.mode===`play`&&this.life()),tb(this.map,this.time,this.power)),this.projectiles(e),this.pickups(e),t.camera(e),this.stage.update(e,t.vehicle?G(t.pos.x+Math.sin(t.yaw)*14,0,t.pos.z+Math.cos(t.yaw)*14):G(t.pos.x+Math.sin(t.yaw)*16,0,t.pos.z+Math.cos(t.yaw)*16),this.map),this.fx.update(e,this.stage.cam),this.fx.fade(this.stage.cam.position),this.hurtFx=q(this.hurtFx,t.hp<30&&!t.vehicle?.35:0,2.4,e);let n=this.stage.grade.uniforms;n.hurt.value=this.hurtFx,n.sepia.value=0;let r=this.actors.some(e=>e.team===`e`&&!e.dead&&Y(e.pos,t.pos)<60&&(!(e instanceof v8)||e.alert));if(Q.tension=q(Q.tension,+!!r,.8,e),this.mode===`play`){Q.music(!0),t.vehicle&&Q.rotor(t.vehicle.power*.9);let n=t.car;Q.engine(!!n,n?Math.min(1,Math.abs(n.speed)/n.spec.max):0,n?Math.abs(this.input.fwd):0,n&&n.slip>3?n.slip/9:0),(this.placeT-=e)<0&&(this.placeT=.5,this.ui.place(this.map.place(t.pos.x,t.pos.z)))}}projectiles(e){let t=this.projs,n=G();for(let r=t.length-1;r>=0;r--){let i=t[r];if(i.t+=e,i.seek&&i.t>.12){let t=null,r=26;for(let e of this.actors){if(e.dead||e.team===i.team||e.team===`n`)continue;e.center(n);let a=n.distanceTo(i.pos);a<r&&n.sub(i.pos).normalize().dot(tO.copy(i.vel).normalize())>.6&&(r=a,t=e)}if(t){let r=i.vel.length();i.vel.lerp(t.center(n).sub(i.pos).normalize().multiplyScalar(r),1-Math.exp(-5*e)).setLength(r)}}let a=i.vel.length(),o=a*e,s=tO.copy(i.vel).divideScalar(a).clone(),c=i.t>6,l=i.pos,u=this.hitscan(i.pos,s,o+.1,i.team,1.1),d=u.actor;if((u.actor||u.wall)&&(c=!0,l=u.point),i.team===`e`&&!this.player.dead){let e=h8(i.pos,s,this.player,1.1);e!==null&&e<=o+.15&&e<u.d+.01&&(c=!0,d=this.player,l=i.pos.clone().addScaledVector(s,e))}c?(this.stage.scene.remove(i.m),t.splice(r,1),i.r>0?this.explode(l.clone().addScaledVector(s,-.15),i.r,i.dmg,i.team,i.byP,i.kind===`plasma`?3523839:0xff8a30):(d?.hurt(i.dmg,i.pos),this.fx.sparks(l,10,0x9dff3a,3))):(i.pos.addScaledVector(i.vel,e),i.pos.y<-3&&(c=!0),i.m.position.copy(i.pos),i.m.lookAt(i.pos.x+s.x,i.pos.y+s.y,i.pos.z+s.z),(i.tr-=e)<=0&&(i.tr=.018,i.kind===`razzo`?this.fx.trail(G().copy(i.pos).addScaledVector(s,-.4)):this.fx.trail(i.pos,{plasma:3532031,cannone:0xff8a30,veleno:0x9dff3a}[i.kind],!1)))}}pickups(e){let t=this.player;for(let n=this.picks.length-1;n>=0;n--){let r=this.picks[n];if(r.t+=e,r.m.rotation.y+=e*1.8,r.m.position.y=r.pos.y+Math.sin(r.t*2.4)*.08,t.vehicle||t.dead||Y(r.pos,t.pos)>(t.car?2.4:1.4)||Math.abs(t.pos.y-r.pos.y)>2){if(r.t<45)continue}else{if(r.kind===`medikit`){if(t.hp>=t.maxHp)continue;t.hp=Math.min(t.maxHp,t.hp+50)}else{if(t.armor>=100)continue;t.armor=Math.min(100,t.armor+40)}this.ui.toast(r.kind===`medikit`?`Medikit: +50 salute`:`Corazza: +40`),Q.pickup()}this.stage.scene.remove(r.m),this.picks.splice(n,1)}}openGate(e){let t=this.map.gate;if(t){if(this.map.group.remove(t.mesh),this.map.col.remove(t.box),this.map.rebake(),e){let e=t.mesh.position;this.explode(G(e.x,2,e.z),8,60,`a`,!1),this.explode(G(e.x,1,e.z+2.5),6,40,`a`,!1)}this.map.gate=void 0}}},TD=G(-29,0,-29),ED=new Cf(2.3,.07,6,40).rotateX(Math.PI/2),eO=new cu(2.3,2.3,1.1,40,1,!0).translate(0,.55,0),tO=G(),nO=document.getElementById(`game`);try{new wD(nO)}catch(e){console.error(e),document.getElementById(`ui`).innerHTML=`<div class="fatal"><h1>LEONESE 2027</h1><p>Il gioco non può partire: questo browser non ha WebGL 2 attivo. Aggiorna Chrome, Edge o Firefox e controlla che l'accelerazione hardware sia accesa.</p></div>`}