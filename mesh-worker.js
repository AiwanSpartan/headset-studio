"use strict";(()=>{self.document={createElement:()=>new OffscreenCanvas(1,1),createElementNS:()=>new OffscreenCanvas(1,1)};var ju=0,wl=1,Qu=2;var Vr=1,ed=2,ks=3,si=0,mn=1,Ut=2,rs=0,Ws=1,kr=2,Rl=3,Al=4,td=5;var os=100,nd=101,id=102,sd=103,rd=104,od=200,ad=201,cd=202,ld=203,Cl=204,Pl=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,xd=213,_d=214,Zo=0,Jo=1,$o=2,Ds=3,Ko=4,jo=5,Qo=6,ea=7,Aa=0,yd=1,vd=2,ri=0,Il=1,Ll=2,Dl=3,Wr=4,Nl=5,Ul=6,Fl=7;var Bl=300,as=301,Xs=302,Ca=303,Pa=304,gi=1e3,ni=1001,ta=1002,ln=1003,Md=1004;var Xr=1005;var Sn=1006,Ia=1007;var vi=1008;var Rn=1009,Hl=1010,Ol=1011,qs=1012,La=1013,jn=1014,Vn=1015,Qn=1016,Da=1017,Na=1018,cs=1020,zl=35902,Gl=35899,Vl=1021,kl=1022,ei=1023,xi=1026,Mi=1027,Ua=1028,Fa=1029,Bi=1030,Ba=1031;var Ha=1033,qr=33776,Yr=33777,Zr=33778,Jr=33779,Oa=35840,za=35841,Ga=35842,Va=35843,ka=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,$r=37490,Za=37491,Ja=37808,$a=37809,Ka=37810,ja=37811,Qa=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,cc=37821,lc=36492,hc=36494,uc=36495,dc=36283,fc=36284,Kr=36285,pc=36286;var pr=2300,na=2301,qo=2302,pl=2303,ml=2400,gl=2401,xl=2402;var Ed=3200;var jr=0,bd=1,kn="",Ht="srgb",mr="srgb-linear",gr="linear",St="srgb";var Yo=7680;var Sd=519,Td=512,wd=513,Rd=514,Wl=515,Ad=516,Cd=517,Xl=518,ql=519,Pd=35044;var Yl="300 es",Hn=2e3,Ns=2001;function Jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=xr("canvas");return i.style.display="block",i}var vu={},Us=null;function Zl(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function Ld(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Ld(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Ld(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ki(...i){let e=i.join(" ");e in vu||(vu[e]=!0,Ze(...i))}function Dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nd={[Zo]:Zo,[$o]:Qo,[Ko]:Ko,[Ds]:jo,[Jo]:Jo,[Qo]:$o,[ea]:ea,[jo]:Ds},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,hr=Math.PI/180,ji=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Jl(i,e){return(i%e+e)%e}function Kp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jp(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function Qp(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function e0(i,e=1){return e-Math.abs(Jl(i,e*2)-e)}function t0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function n0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function i0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function s0(i,e){return i+Math.random()*(e-i)}function r0(i){return i*(.5-Math.random())}function o0(i){i!==void 0&&(Mu=i);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a0(i){return i*hr}function c0(i){return i*ji}function l0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function h0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $l(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function u0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fd(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jl={DEG2RAD:hr,RAD2DEG:ji,generateUUID:ls,clamp:ht,euclideanModulo:Jl,mapLinear:Kp,inverseLerp:jp,lerp:ur,damp:Qp,pingpong:e0,smoothstep:t0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:o0,degToRad:a0,radToDeg:c0,isPowerOfTwo:l0,ceilPowerOfTwo:h0,floorPowerOfTwo:$l,setQuaternionFromProperEuler:u0,normalize:Fd,denormalize:Ud},sh=class sh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sh.prototype.isVector2=!0;var se=sh,qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rh=class rh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rh.prototype.isVector3=!0;var z=rh,Xc=new z,Eu=new qt,oh=class oh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],M=s[4],v=s[7],T=s[2],b=s[5],_=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*g+a*M+l*b,r[6]=o*m+a*v+l*_,r[1]=c*x+h*y+u*T,r[4]=c*g+h*M+u*b,r[7]=c*m+h*v+u*_,r[2]=f*x+d*y+p*T,r[5]=f*g+d*M+p*b,r[8]=f*m+d*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;var Qe=oh,qc=new Qe,bu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:St,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var _t=d0();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=xr("canvas")),_s.width=e.width,_s.height=e.height;let s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var p0=0,Zc=new z,Tn=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=Sn,o=vi,a=ei,l=Rn,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ls(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Bl;Tn.DEFAULT_ANISOTROPY=1;var ah=class ah{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(m+1)/2,b=(h+f)/4,_=(u+x)/4,E=(p+g)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ah.prototype.isVector4=!0;var Ot=ah,sa=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ra=class Ra{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ra().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Si.crossVectors(n,An),Si.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Si.crossVectors(n,An)),Si.normalize(),bo.crossVectors(An,Si),s[0]=Si.x,s[4]=bo.x,s[8]=An.x,s[1]=Si.y,s[5]=bo.y,s[9]=An.y,s[2]=Si.z,s[6]=bo.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],M=n[7],v=n[11],T=n[15],b=s[0],_=s[4],E=s[8],R=s[12],S=s[1],A=s[5],D=s[9],C=s[13],w=s[2],I=s[6],N=s[10],U=s[14],H=s[3],F=s[7],O=s[11],V=s[15];return r[0]=o*b+a*S+l*w+c*H,r[4]=o*_+a*A+l*I+c*F,r[8]=o*E+a*D+l*N+c*O,r[12]=o*R+a*C+l*U+c*V,r[1]=h*b+u*S+f*w+d*H,r[5]=h*_+u*A+f*I+d*F,r[9]=h*E+u*D+f*N+d*O,r[13]=h*R+u*C+f*U+d*V,r[2]=p*b+x*S+g*w+m*H,r[6]=p*_+x*A+g*I+m*F,r[10]=p*E+x*D+g*N+m*O,r[14]=p*R+x*C+g*U+m*V,r[3]=y*b+M*S+v*w+T*H,r[7]=y*_+M*A+v*I+T*F,r[11]=y*E+M*D+v*N+T*O,r[15]=y*R+M*C+v*U+T*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=l*d-c*f,M=a*d-c*u,v=a*f-l*u,T=o*d-c*h,b=o*f-l*h,_=o*u-a*h;return t*(x*y-g*M+m*v)-n*(p*y-g*T+m*b)+s*(p*M-x*T+m*_)-r*(p*v-x*b+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*a-n*o,M=t*l-s*o,v=t*c-r*o,T=n*l-s*a,b=n*c-r*a,_=s*c-r*l,E=h*x-u*p,R=h*g-f*p,S=h*m-d*p,A=u*g-f*x,D=u*m-d*x,C=f*m-d*g,w=y*C-M*D+v*A+T*S-b*R+_*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=(a*C-l*D+c*A)*I,e[1]=(s*D-n*C-r*A)*I,e[2]=(x*_-g*b+m*T)*I,e[3]=(f*b-u*_-d*T)*I,e[4]=(l*S-o*C-c*R)*I,e[5]=(t*C-s*S+r*R)*I,e[6]=(g*v-p*_-m*M)*I,e[7]=(h*_-f*v+d*M)*I,e[8]=(o*D-a*S+c*E)*I,e[9]=(n*S-t*D-r*E)*I,e[10]=(p*b-x*v+m*y)*I,e[11]=(u*v-h*b-d*y)*I,e[12]=(a*R-o*A-l*E)*I,e[13]=(t*A-n*R+s*E)*I,e[14]=(x*M-p*T-g*y)*I,e[15]=(h*T-u*M+f*y)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=l*c,M=l*h,v=l*u,T=n.x,b=n.y,_=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+v)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+M)*_,s[9]=(g-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ys.set(s[0],s[1],s[2]).length(),a=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,h=1/a,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Hn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ns)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Hn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ns)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ra.prototype.isMatrix4=!0;var rt=Ra,ys=new z,Zn=new rt,m0=new z(0,0,0),g0=new z(1,1,1),Si=new z,bo=new z,An=new z,Tu=new rt,wu=new qt,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,Ru=new z,vs=new qt,hi=new rt,So=new z,ir=new z,_0=new z,y0=new qt,Au=new z(1,0,0),Cu=new z(0,1,0),Pu=new z(0,0,1),Iu={type:"added"},v0={type:"removed"},Ms={type:"childadded",child:null},Jc={type:"childremoved",child:null},Vt=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new On,n=new qt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Qe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Au,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Au,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ir,So,this.up):hi.lookAt(So,ir,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(hi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,_0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new z(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ne=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},To={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Jl(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return _t.workingToColorSpace(vn.copy(this),e),Math.round(ht(vn.r*255,0,255))*65536+Math.round(ht(vn.g*255,0,255))*256+Math.round(ht(vn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ht){_t.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(To);let n=ur(Ti.h,To.h,t),s=ur(Ti.s,To.s,t),r=ur(Ti.l,To.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new re;re.NAMES=Bd;var Qi=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new z,ui=new z,Kc=new z,di=new z,Es=new z,bs=new z,Lu=new z,jc=new z,Qc=new z,el=new z,tl=new Ot,nl=new Ot,il=new Ot,Ci=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),ui.subVectors(n,t),Kc.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(ui),l=Jn.dot(Kc),c=ui.dot(ui),h=ui.dot(Kc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tl,r.x),o.addScaledVector(nl,r.y),o.addScaledVector(il,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),ui.subVectors(e,t),Jn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Jn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),bs.subVectors(r,n),jc.subVectors(e,n);let l=Es.dot(jc),c=bs.dot(jc);if(l<=0&&c<=0)return t.copy(n);Qc.subVectors(e,s);let h=Es.dot(Qc),u=bs.dot(Qc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Es,o);el.subVectors(e,r);let d=Es.dot(el),p=bs.dot(el);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(bs,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Lu.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Lu,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Es,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),Ro.subVectors(this.max,sr),Ss.subVectors(e.a,sr),Ts.subVectors(e.b,sr),ws.subVectors(e.c,sr),wi.subVectors(Ts,Ss),Ri.subVectors(ws,Ts),qi.subVectors(Ss,ws);let t=[0,-wi.z,wi.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!sl(t,Ss,Ts,ws,Ro)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Ss,Ts,ws,Ro))?!1:(Ao.crossVectors(wi,Ri),t=[Ao.x,Ao.y,Ao.z],sl(t,Ss,Ts,ws,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new z,new z,new z,new z,new z,new z,new z,new z],$n=new z,wo=new zn,Ss=new z,Ts=new z,ws=new z,wi=new z,Ri=new z,qi=new z,sr=new z,Ro=new z,Ao=new z,Yi=new z;function sl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qt=new z,Co=new se,E0=0,cn=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pd,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fd(e,this.array)}};var vr=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},b0=new zn,rr=new z,rl=new z,Pi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):b0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(rl)),this.expandByPoint(rr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},S0=0,Bn=new rt,ol=new Vt,Rs=new z,Cn=new zn,or=new zn,an=new z,zt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jp(e)?Mr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Cn.min,or.min),Cn.expandByPoint(an),an.addVectors(Cn.max,or.max),Cn.expandByPoint(an)):(Cn.expandByPoint(or.min),Cn.expandByPoint(or.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),an.add(Rs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new z,l[R]=new z;let h=new z,u=new z,f=new z,d=new se,p=new se,x=new se,g=new z,m=new z;function y(R,S,A){c[R]=c[S]=c[A]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),a[R].add(g),a[S].add(g),a[A].add(g),l[R].add(m),l[S].add(m),l[A].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,S=M.length;R<S;++R){let A=M[R],D=A.start,C=A.count;for(let w=D,I=D+C;w<I;w+=3)y(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let v=new z,T=new z,b=new z,_=new z;function E(R){b.fromBufferAttribute(s,R),_.copy(b);let S=a[R];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),T.crossVectors(_,S);let D=T.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,S=n.count;R<S;++R)c[R]&&E(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new cn(f,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var al=new z,T0=new z,w0=new Qe,Kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=al.subVectors(n,t).cross(T0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||w0.getNormalMatrix(e),s=this.coplanarPoint(al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},R0=0,Nt=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Ws,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Pl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new z,cl=new z,Po=new z,Io=new z,oa=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cl.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),Io.copy(this.origin).sub(cl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=Io.dot(this.direction),l=-Io.dot(Po),c=Io.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cl).addScaledVector(Po,f),d}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(l),T=Math.abs(c),b=Math.abs(h),_,E,R,S,A,D,C,w,I,N,U,H;if(v>=T&&v>=b?(R=l,D=u,I=p,H=m,l>=0?(_=c,E=h,S=f,A=d,C=x,w=g,N=y,U=M):(_=h,E=c,S=d,A=f,C=g,w=x,N=M,U=y)):T>=b?(R=c,D=f,I=x,H=y,c>=0?(_=h,E=l,S=d,A=u,C=g,w=p,N=M,U=m):(_=l,E=h,S=u,A=d,C=p,w=g,N=m,U=M)):(R=h,D=d,I=g,H=M,h>=0?(_=l,E=c,S=u,A=f,C=p,w=x,N=m,U=y):(_=c,E=l,S=f,A=u,C=x,w=p,N=y,U=m)),R===0)return null;let F=_/R,O=E/R,V=1/R,j=S-F*D,oe=A-O*D,J=C-F*I,he=w-O*I,ce=N-F*H,pe=U-O*H,ue=ce*he-pe*J,Ue=j*pe-oe*ce,vt=J*oe-he*j;if(s){if(ue<0||Ue<0||vt<0)return null}else if((ue<0||Ue<0||vt<0)&&(ue>0||Ue>0||vt>0))return null;let Ye=ue+Ue+vt;if(Ye===0)return null;let ut=V*(ue*D+Ue*I+vt*H);return(Ye>0?ut<0:ut>0)?null:this.at(ut/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class extends Nt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Du=new rt,Zi=new oa,Lo=new Pi,Nu=new z,Do=new z,No=new z,Uo=new z,ll=new z,Fo=new z,Uu=new z,Bo=new z,k=class extends Vt{constructor(e=new zt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ll.fromBufferAttribute(u,e),o?Fo.addScaledVector(ll,h):Fo.addScaledVector(ll.sub(t),h))}t.add(Fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Lo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Lo,Nu)===null||Zi.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Du.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=M;v<T;v+=3){let b=a.getX(v),_=a.getX(v+1),E=a.getX(v+2);s=Ho(this,m,e,n,c,h,u,b,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Ho(this,o,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=M;v<T;v+=3){let b=v,_=v+1,E=v+2;s=Ho(this,m,e,n,c,h,u,b,_,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,M=g+1,v=g+2;s=Ho(this,o,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function A0(i,e,t,n,s,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===si,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:i}}function Ho(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Do),i.getVertexPosition(l,No),i.getVertexPosition(c,Uo);let h=A0(i,e,t,n,Do,No,Uo,Uu);if(h){let u=new z;Ci.getBarycoord(Uu,Do,No,Uo,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new se)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new se)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Ci.getNormal(Do,No,Uo,f.normal),h.face=f,h.barycoord=u}return h}var Er=class extends Tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,h=ln,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new rt,Fu=new rt,Oo=[],Bu=new zn,C0=new rt,ar=new k,cr=new Pi,Sr=class extends k{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),Bu.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),cr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Fu.multiplyMatrices(n,As),ar.matrixWorld=Fu,ar.raycast(e,Oo);for(let o=0,a=Oo.length;o<a;o++){let l=Oo[o];l.instanceId=r,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,Ua,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ji=new Pi,P0=new se(.5,.5),zo=new z,Ii=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,m-p,T-y).normalize(),s[1].setComponents(c+o,d+h,m+p,T+y).normalize(),s[2].setComponents(c+a,d+u,m+x,T+M).normalize(),s[3].setComponents(c-a,d-u,m-x,T-M).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,T-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,T-v).normalize(),t===Hn)s[5].setComponents(c+l,d+f,m+g,T+v).normalize();else if(t===Ns)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=P0.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zo.x=s.normal.x>0?e.max.x:e.min.x,zo.y=s.normal.y>0?e.max.y:e.min.y,zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new rt,aa=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(Hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Tr=class extends Tn{constructor(e=[],t=as,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mn=class extends Tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends Tn{constructor(e,t,n=jn,s,r,o,a=ln,l=ln,c,h=xi,u=1){if(h!==xi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends _i{constructor(e,t=jn,n=as,s,r,o=ln,a=ln,l,c=xi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function p(x,g,m,y,M,v,T,b,_,E,R){let S=v/_,A=T/E,D=v/2,C=T/2,w=b/2,I=_+1,N=E+1,U=0,H=0,F=new z;for(let O=0;O<N;O++){let V=O*A-C;for(let j=0;j<I;j++){let oe=j*S-D;F[x]=oe*y,F[g]=V*M,F[m]=w,c.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[m]=b>0?1:-1,h.push(F.x,F.y,F.z),u.push(j/_),u.push(1-O/E),U+=1}}for(let O=0;O<E;O++)for(let V=0;V<_;V++){let j=f+V+I*O,oe=f+V+I*(O+1),J=f+(V+1)+I*(O+1),he=f+(V+1)+I*O;l.push(j,oe,he),l.push(oe,J,he),H+=6}a.addGroup(d,H,R),d+=H,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ct=class i extends zt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,g=new z,m=new z;for(let y=0;y<=p;y++){let M=0,v=0,T=0,b=0;if(y<=n){let R=y/n,S=R*Math.PI/2;v=-h-e*Math.cos(S),T=e*Math.sin(S),b=-e*Math.cos(S),M=R*u}else if(y<=n+r){let R=(y-n)/r;v=-h+R*t,T=e,b=0,M=u+R*f}else{let R=(y-n-r)/n,S=R*Math.PI/2;v=h+e*Math.sin(S),T=e*Math.cos(S),b=e*Math.sin(S),M=u+f+R*u}let _=Math.max(0,Math.min(1,M/d)),E=0;y===0?E=.5/s:y===p&&(E=-.5/s);for(let R=0;R<=s;R++){let S=R/s,A=S*Math.PI*2,D=Math.sin(A),C=Math.cos(A);m.x=-T*C,m.y=v,m.z=T*D,a.push(m.x,m.y,m.z),g.set(-T*C,b,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+E,_)}if(y>0){let R=(y-1)*x;for(let S=0;S<s;S++){let A=R+S,D=R+S+1,C=y*x+S,w=y*x+S+1;o.push(A,D,C),o.push(D,w,C)}}}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tt=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ne=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function y(){let v=new z,T=new z,b=0,_=(t-e)/n;for(let E=0;E<=r;E++){let R=[],S=E/r,A=S*(t-e)+e;for(let D=0;D<=s;D++){let C=D/s,w=C*l+a,I=Math.sin(w),N=Math.cos(w);T.x=A*I,T.y=-S*n+g,T.z=A*N,u.push(T.x,T.y,T.z),v.set(I,_,N).normalize(),f.push(v.x,v.y,v.z),d.push(C,1-S),R.push(p++)}x.push(R)}for(let E=0;E<s;E++)for(let R=0;R<r;R++){let S=x[R][E],A=x[R+1][E],D=x[R+1][E+1],C=x[R][E+1];(e>0||R!==0)&&(h.push(S,A,C),b+=3),(t>0||R!==r-1)&&(h.push(A,D,C),b+=3)}c.addGroup(m,b,0),m+=b}function M(v){let T=p,b=new se,_=new z,E=0,R=v===!0?e:t,S=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;let A=p;for(let D=0;D<=s;D++){let w=D/s*l+a,I=Math.cos(w),N=Math.sin(w);_.x=R*N,_.y=g*S,_.z=R*I,u.push(_.x,_.y,_.z),f.push(0,S,0),b.x=I*.5+.5,b.y=N*.5*S+.5,d.push(b.x,b.y),p++}for(let D=0;D<s;D++){let C=T+D,w=A+D;v===!0?h.push(w,w+1,C):h.push(w+1,w,C),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new rt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},es=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends es{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ou=new z,zu=new z,hl=new Ql,ul=new Ql,dl=new Ql,yi=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zu.subVectors(s[0],s[1]).add(s[0]),c=zu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),hl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),ul.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),dl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ul.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(hl.calc(l),ul.calc(l),dl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function I0(i,e){let t=1-i;return t*t*e}function L0(i,e){return 2*(1-i)*i*e}function D0(i,e){return i*i*e}function dr(i,e,t,n){return I0(i,e)+L0(i,t)+D0(i,n)}function N0(i,e){let t=1-i;return t*t*t*e}function U0(i,e){let t=1-i;return 3*t*t*i*e}function F0(i,e){return 3*(1-i)*i*i*e}function B0(i,e){return i*i*i*e}function fr(i,e,t,n,s){return N0(i,e)+U0(i,t)+F0(i,n)+B0(i,s)}var Ar=class extends In{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends In{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,s.x,r.x,o.x,a.x),fr(e,s.y,r.y,o.y,a.y),fr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends In{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends In{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends In{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends In{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,l.x,c.x,h.x,u.x),Gu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:yi,CubicBezierCurve:Ar,CubicBezierCurve3:la,EllipseCurve:es,LineCurve:Cr,LineCurve3:ha,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:Ir,SplineCurve:Lr}),da=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ua[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ts=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cr(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pr(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ar(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new es(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends ts{constructor(e){super(e),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ts().fromJSON(s))}return this}};function H0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=k0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Dr(r,o,t,a,l,c,0),o}function Hd(i,e,t,n,s){let r;if(s===em(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vu(o/n|0,i[o],i[o+1],r);return r&&Hs(r,r.next)&&(Ur(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hs(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Z0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?z0(i,n,s,r):O0(i)){e.push(l.i,i.i,c.i),Ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=G0(ns(i),e),Dr(i,e,t,n,s,r,2)):o===2&&V0(i,e,t,n,s,r):Dr(ns(i),e,t,n,s,r,1);break}}}function O0(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&lr(s,a,r,l,o,c,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function z0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=_l(d,p,e,t,n),y=_l(x,g,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&lr(a,h,l,u,c,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&lr(a,h,l,u,c,f,v.x,v.y)&&Xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&lr(a,h,l,u,c,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&lr(a,h,l,u,c,f,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function G0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Hs(n,s)&&zd(n,t,t.next,s)&&Nr(n,s)&&Nr(s,n)&&(e.push(n.i,t.i,s.i),Ur(t),Ur(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function V0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K0(o,a)){let l=Gd(o,a);o=ns(o,o.next),l=ns(l,l.next),Dr(o,e,t,n,s,r,0),Dr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function k0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Hd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($0(c))}s.sort(W0);for(let r=0;r<s.length;r++)t=X0(s[r],t);return t}function W0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function X0(i,e){let t=q0(i,e);if(!t)return e;let n=Gd(t,i);return ns(n,n.next),ns(t,t.next)}function q0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Hs(i,t))return t;do{if(Hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Nr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Y0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Y0(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function Z0(i,e,t,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,J0(s)}function J0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _l(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Od(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Od(i,e,t,n,s,r,o,a)}function K0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!j0(i,e)&&(Nr(i,e)&&Nr(e,i)&&Q0(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Hs(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hs(i,e){return i.x===e.x&&i.y===e.y}function zd(i,e,t,n){let s=Vo(Xt(i,e,t)),r=Vo(Xt(i,e,n)),o=Vo(Xt(t,n,i)),a=Vo(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&Go(i,t,e)||r===0&&Go(i,n,e)||o===0&&Go(t,i,n)||a===0&&Go(t,e,n))}function Go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vo(i){return i>0?1:i<0?-1:0}function j0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Nr(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function Q0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gd(i,e){let t=yl(i.i,i.x,i.y),n=yl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vu(i,e,t,n){let s=yl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function em(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vl=class{static triangulate(e,t,n=2){return H0(e,t,n)}},$i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ku(e),Wu(n,e);let o=e.length;t.forEach(ku);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Wu(n,t[l]);let a=vl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var is=class i extends zt{constructor(e=new Li([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:tm,M,v=!1,T,b,_,E;if(m){M=m.getSpacedPoints(h),v=!0,f=!1;let le=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,le),b=new z,_=new z,E=new z}f||(g=0,d=0,p=0,x=0);let R=a.extractPoints(c),S=R.shape,A=R.holes;if(!$i.isClockWise(S)){S=S.reverse();for(let le=0,ye=A.length;le<ye;le++){let ge=A[le];$i.isClockWise(ge)&&(A[le]=ge.reverse())}}function C(le){let ge=10000000000000001e-36,Pe=le[0];for(let we=1;we<=le.length;we++){let it=we%le.length,ze=le[it],pt=ze.x-Pe.x,mt=ze.y-Pe.y,Et=pt*pt+mt*mt,X=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Pe.x),Math.abs(Pe.y)),Kt=ge*X*X;if(Et<=Kt){le.splice(it,1),we--;continue}Pe=ze}}C(S),A.forEach(C);let w=A.length,I=S;for(let le=0;le<w;le++){let ye=A[le];S=S.concat(ye)}function N(le,ye,ge){return ye||$e("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ye,ge)}let U=S.length;function H(le,ye,ge){let Pe,we,it,ze=le.x-ye.x,pt=le.y-ye.y,mt=ge.x-le.x,Et=ge.y-le.y,X=ze*ze+pt*pt,Kt=ze*Et-pt*mt;if(Math.abs(Kt)>Number.EPSILON){let dt=Math.sqrt(X),Lt=Math.sqrt(mt*mt+Et*Et),be=ye.x-pt/dt,Yt=ye.y+ze/dt,qe=ge.x-Et/Lt,je=ge.y+mt/Lt,B=((qe-be)*Et-(je-Yt)*mt)/(ze*Et-pt*mt);Pe=be+ze*B-le.x,we=Yt+pt*B-le.y;let P=Pe*Pe+we*we;if(P<=2)return new se(Pe,we);it=Math.sqrt(P/2)}else{let dt=!1;ze>Number.EPSILON?mt>Number.EPSILON&&(dt=!0):ze<-Number.EPSILON?mt<-Number.EPSILON&&(dt=!0):Math.sign(pt)===Math.sign(Et)&&(dt=!0),dt?(Pe=-pt,we=ze,it=Math.sqrt(X)):(Pe=ze,we=pt,it=Math.sqrt(X/2))}return new se(Pe/it,we/it)}let F=[];for(let le=0,ye=I.length,ge=ye-1,Pe=le+1;le<ye;le++,ge++,Pe++)ge===ye&&(ge=0),Pe===ye&&(Pe=0),F[le]=H(I[le],I[ge],I[Pe]);let O=[],V,j=F.concat();for(let le=0,ye=w;le<ye;le++){let ge=A[le];V=[];for(let Pe=0,we=ge.length,it=we-1,ze=Pe+1;Pe<we;Pe++,it++,ze++)it===we&&(it=0),ze===we&&(ze=0),V[Pe]=H(ge[Pe],ge[it],ge[ze]);O.push(V),j=j.concat(V)}let oe;if(g===0)oe=$i.triangulateShape(I,A);else{let le=[],ye=[];for(let ge=0;ge<g;ge++){let Pe=ge/g,we=d*Math.cos(Pe*Math.PI/2),it=p*Math.sin(Pe*Math.PI/2)+x;for(let ze=0,pt=I.length;ze<pt;ze++){let mt=N(I[ze],F[ze],it);Ue(mt.x,mt.y,-we),Pe===0&&le.push(mt)}for(let ze=0,pt=w;ze<pt;ze++){let mt=A[ze];V=O[ze];let Et=[];for(let X=0,Kt=mt.length;X<Kt;X++){let dt=N(mt[X],V[X],it);Ue(dt.x,dt.y,-we),Pe===0&&Et.push(dt)}Pe===0&&ye.push(Et)}}oe=$i.triangulateShape(le,ye)}let J=oe.length,he=p+x;for(let le=0;le<U;le++){let ye=f?N(S[le],j[le],he):S[le];v?(_.copy(T.normals[0]).multiplyScalar(ye.x),b.copy(T.binormals[0]).multiplyScalar(ye.y),E.copy(M[0]).add(_).add(b),Ue(E.x,E.y,E.z)):Ue(ye.x,ye.y,0)}for(let le=1;le<=h;le++)for(let ye=0;ye<U;ye++){let ge=f?N(S[ye],j[ye],he):S[ye];v?(_.copy(T.normals[le]).multiplyScalar(ge.x),b.copy(T.binormals[le]).multiplyScalar(ge.y),E.copy(M[le]).add(_).add(b),Ue(E.x,E.y,E.z)):Ue(ge.x,ge.y,u/h*le)}for(let le=g-1;le>=0;le--){let ye=le/g,ge=d*Math.cos(ye*Math.PI/2),Pe=p*Math.sin(ye*Math.PI/2)+x;for(let we=0,it=I.length;we<it;we++){let ze=N(I[we],F[we],Pe);Ue(ze.x,ze.y,u+ge)}for(let we=0,it=A.length;we<it;we++){let ze=A[we];V=O[we];for(let pt=0,mt=ze.length;pt<mt;pt++){let Et=N(ze[pt],V[pt],Pe);v?Ue(Et.x,Et.y+M[h-1].y,M[h-1].x+ge):Ue(Et.x,Et.y,u+ge)}}}ce(),pe();function ce(){let le=s.length/3;if(f){let ye=0,ge=U*ye;for(let Pe=0;Pe<J;Pe++){let we=oe[Pe];vt(we[2]+ge,we[1]+ge,we[0]+ge)}ye=h+g*2,ge=U*ye;for(let Pe=0;Pe<J;Pe++){let we=oe[Pe];vt(we[0]+ge,we[1]+ge,we[2]+ge)}}else{for(let ye=0;ye<J;ye++){let ge=oe[ye];vt(ge[2],ge[1],ge[0])}for(let ye=0;ye<J;ye++){let ge=oe[ye];vt(ge[0]+U*h,ge[1]+U*h,ge[2]+U*h)}}n.addGroup(le,s.length/3-le,0)}function pe(){let le=s.length/3,ye=0;ue(I,ye),ye+=I.length;for(let ge=0,Pe=A.length;ge<Pe;ge++){let we=A[ge];ue(we,ye),ye+=we.length}n.addGroup(le,s.length/3-le,1)}function ue(le,ye){let ge=le.length;for(;--ge>=0;){let Pe=ge,we=ge-1;we<0&&(we=le.length-1);for(let it=0,ze=h+g*2;it<ze;it++){let pt=U*it,mt=U*(it+1),Et=ye+Pe+pt,X=ye+we+pt,Kt=ye+we+mt,dt=ye+Pe+mt;Ye(Et,X,Kt,dt)}}}function Ue(le,ye,ge){l.push(le),l.push(ye),l.push(ge)}function vt(le,ye,ge){ut(le),ut(ye),ut(ge);let Pe=s.length/3,we=y.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);ft(we[0]),ft(we[1]),ft(we[2])}function Ye(le,ye,ge,Pe){ut(le),ut(ye),ut(Pe),ut(ye),ut(ge),ut(Pe);let we=s.length/3,it=y.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);ft(it[0]),ft(it[1]),ft(it[3]),ft(it[1]),ft(it[2]),ft(it[3])}function ut(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function ft(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return nm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ua[s.type]().fromJSON(s)),new i(n,e.options)}},tm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-u),new se(f,1-p),new se(x,1-m)]:[new se(a,1-l),new se(h,1-u),new se(d,1-p),new se(g,1-m)]}};function nm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wt=class i extends zt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new z,f=new se,d=new z,p=new z,x=new z,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let M=n+y*h*s,v=Math.sin(M),T=Math.cos(M);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*T,o.push(u.x,u.y,u.z),f.x=y/t,f.y=b/(e.length-1),a.push(f.x,f.y);let _=l[3*b+0]*v,E=l[3*b+1],R=l[3*b+0]*T;c.push(_,E,R)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,T=v,b=v+e.length,_=v+e.length+1,E=v+1;r.push(T,b,E),r.push(_,E,b)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ln=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-o;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+c*m,v=y+c*(m+1),T=y+1+c*(m+1),b=y+1+c*m;d.push(M,v,b),d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jt=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,v=o+M*a,T=e*Math.cos(v),b=Math.sqrt(e*e-T*T),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let R=E/t,S=s+R*r;u.x=-b*Math.cos(S),u.y=T,u.z=b*Math.sin(S),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(R+_,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let M=h[m][y+1],v=h[m][y],T=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&d.push(M,v,b),(m!==n-1||l<Math.PI)&&d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hn=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new z,d=new z,p=new z;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Di=class i extends zt{constructor(e=new Ir(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new se,h=new z,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),y(),m()}function g(M){h=e.getPointAt(M/t,h);let v=o.normals[M],T=o.binormals[M];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,E=Math.sin(_),R=-Math.cos(_);l.x=R*v.x+E*T.x,l.y=R*v.y+E*T.y,l.z=R*v.z+E*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),_=(s+1)*M+v,E=(s+1)*(M-1)+v;p.push(T,b,E),p.push(b,_,E)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xu(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Vd={clone:hs,merge:En},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Nt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fa=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends Nt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ie=class extends Ve{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fr=class extends Nt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends Nt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Nt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gl:r=e,a=2*t-n;break;case xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gl:o=e,l=2*n-t;break;case xl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[c+T]+M*o[l+T]+v*o[u+T];return r}},xa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},_a=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ya=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=d*f+p*2,y=u[m],M=u[m+1],v=e*f+p*2,T=h[v],b=h[v+1],_=am(n,t,y,T,s);r[p]=kd(_,x,M,b,g)}return r}};function kd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function om(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function am(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=kd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=om(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ko(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case pl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ko(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ko(this.settings)&&(Yu(this.settings.inTangents,e),Yu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$p(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=na;var Ui=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=pr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="color";var Ma=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="number";var Ea=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Br=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=pr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};ba.prototype.ValueTypeName="vector";var Sa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new Sa,Ta=class{constructor(e){this.manager=e!==void 0?e:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hr=class extends ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fl=new rt,Zu=new z,Ju=new z,Os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wo=new z,Xo=new qt,ti=new z,Or=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wo,Xo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wo,Xo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,Xo,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new z,$u=new se,Ku=new se,fn=class extends Or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Ku),t.subVectors(Ku,$u)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ml=class extends Os{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ji*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zs=class extends ss{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ml}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},El=class extends Os{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},zr=class extends ss{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gr=class extends Or{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bl=class extends Os{constructor(){super(new Gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new bl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ps=-90,Is=1,Vs=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ps,Is,e,t);s.layers=this.layers,this.add(s);let r=new fn(Ps,Is,e,t);r.layers=this.layers,this.add(r);let o=new fn(Ps,Is,e,t);o.layers=this.layers,this.add(o);let a=new fn(Ps,Is,e,t);a.layers=this.layers,this.add(a);let l=new fn(Ps,Is,e,t);l.layers=this.layers,this.add(l);let c=new fn(Ps,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wa=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var th="\\[\\]\\.:\\/",cm=new RegExp("["+th+"]","g"),nh="[^"+th+"]",lm="[^"+th.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",nh),um=/(WCOD+)?/.source.replace("WCOD",lm),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),pm=new RegExp("^"+hm+um+dm+fm+"$"),mm=["material","materials","bones","map"],Sl=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(e){let t=pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Sl;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var ch=class ch{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ch.prototype.isMatrix2=!0;var Tl=ch;function ih(i,e,t,n){let s=gm(n);switch(t){case Vl:return i*e;case Ua:return i*e/s.components*s.byteLength;case Fa:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case Ba:return i*e*2/s.components*s.byteLength;case kl:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Ha:return i*e*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(e,8)/4;case Oa:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Wa:case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case $r:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(i){switch(i){case Rn:case Hl:return{byteLength:1,components:1};case qs:case Ol:case Qn:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case jn:case La:case Vn:return{byteLength:4,components:1};case zl:case Gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ff(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _m(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xg=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:ym,alphahash_pars_fragment:vm,alphamap_fragment:Mm,alphamap_pars_fragment:Em,alphatest_fragment:bm,alphatest_pars_fragment:Sm,aomap_fragment:Tm,aomap_pars_fragment:wm,batching_pars_vertex:Rm,batching_vertex:Am,begin_vertex:Cm,beginnormal_vertex:Pm,bsdfs:Im,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Bm,color_fragment:Hm,color_pars_fragment:Om,color_pars_vertex:zm,color_vertex:Gm,common:Vm,defaultnormal_vertex:km,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:$m,envmap_common_pars_fragment:Km,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:hg,envmap_vertex:eg,fog_vertex:tg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:cg,lights_pars_begin:lg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:xg,lights_fragment_maps:_g,lights_fragment_end:yg,lightprobes_pars_fragment:vg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:Sg,map_fragment:Tg,map_pars_fragment:wg,map_particle_fragment:Rg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Ig,morphcolor_vertex:Lg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:Fg,normal_fragment_maps:Bg,normal_pars_fragment:Hg,normal_pars_vertex:Og,normal_vertex:zg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:Zg,project_vertex:Jg,dithering_fragment:$g,dithering_pars_fragment:Kg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:tx,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ox,skinnormal_vertex:ax,specularmap_fragment:cx,specularmap_pars_fragment:lx,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:dx,transmission_pars_fragment:fx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:_x,background_frag:yx,backgroundCube_vert:vx,backgroundCube_frag:Mx,cube_vert:Ex,cube_frag:bx,depth_vert:Sx,depth_frag:Tx,distance_vert:wx,distance_frag:Rx,equirect_vert:Ax,equirect_frag:Cx,linedashed_vert:Px,linedashed_frag:Ix,meshbasic_vert:Lx,meshbasic_frag:Dx,meshlambert_vert:Nx,meshlambert_frag:Ux,meshmatcap_vert:Fx,meshmatcap_frag:Bx,meshnormal_vert:Hx,meshnormal_frag:Ox,meshphong_vert:zx,meshphong_frag:Gx,meshphysical_vert:Vx,meshphysical_frag:kx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:qx,points_frag:Yx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:$x,sprite_frag:Kx},Ae={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ai={basic:{uniforms:En([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:En([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:En([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:En([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:En([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new re(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:En([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:En([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:En([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:En([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:En([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:En([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:En([Ae.common,Ae.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:En([Ae.lights,Ae.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ai.physical={uniforms:En([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var mc={r:0,b:0,g:0},jx=new rt,pf=new Qe;pf.set(-1,0,0,0,1,0,0,0,1);function Qx(i,e,t,n,s,r){let o=new re(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(y){let M=!1,v=d(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let v=d(M);v&&v.isCubeTexture?(c===void 0&&(c=new k(new pn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:hs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pf),c.material.toneMapped=_t.getTransfer(v.colorSpace)!==St,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new k(new Ln(2,2),new Gn({name:"BackgroundMaterial",uniforms:hs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_t.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(mc,eh(i)),t.buffers.color.setClear(mc.r,mc.g,mc.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function e_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,D,C,w,I){let N=!1,U=u(A,w,C,D);r!==U&&(r=U,c(r.object)),N=d(A,w,C,I),N&&p(A,w,C,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(A,D,C,w),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,D,C,w){let I=w.wireframe===!0,N=n[D.id];N===void 0&&(N={},n[D.id]=N);let U=A.isInstancedMesh===!0?A.id:0,H=N[U];H===void 0&&(H={},N[U]=H);let F=H[C.id];F===void 0&&(F={},H[C.id]=F);let O=F[I];return O===void 0&&(O=f(l()),F[I]=O),O}function f(A){let D=[],C=[],w=[];for(let I=0;I<t;I++)D[I]=0,C[I]=0,w[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:w,object:A,attributes:{},index:null}}function d(A,D,C,w){let I=r.attributes,N=D.attributes,U=0,H=C.getAttributes();for(let F in H)if(H[F].location>=0){let V=I[F],j=N[F];if(j===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),V===void 0||V.attribute!==j||j&&V.data!==j.data)return!0;U++}return r.attributesNum!==U||r.index!==w}function p(A,D,C,w){let I={},N=D.attributes,U=0,H=C.getAttributes();for(let F in H)if(H[F].location>=0){let V=N[F];V===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(V=A.instanceColor));let j={};j.attribute=V,V&&V.data&&(j.data=V.data),I[F]=j,U++}r.attributes=I,r.attributesNum=U,r.index=w}function x(){let A=r.newAttributes;for(let D=0,C=A.length;D<C;D++)A[D]=0}function g(A){m(A,0)}function m(A,D){let C=r.newAttributes,w=r.enabledAttributes,I=r.attributeDivisors;C[A]=1,w[A]===0&&(i.enableVertexAttribArray(A),w[A]=1),I[A]!==D&&(i.vertexAttribDivisor(A,D),I[A]=D)}function y(){let A=r.newAttributes,D=r.enabledAttributes;for(let C=0,w=D.length;C<w;C++)D[C]!==A[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function M(A,D,C,w,I,N,U){U===!0?i.vertexAttribIPointer(A,D,C,I,N):i.vertexAttribPointer(A,D,C,w,I,N)}function v(A,D,C,w){x();let I=w.attributes,N=C.getAttributes(),U=D.defaultAttributeValues;for(let H in N){let F=N[H];if(F.location>=0){let O=I[H];if(O===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),O!==void 0){let V=O.normalized,j=O.itemSize,oe=e.get(O);if(oe===void 0)continue;let J=oe.buffer,he=oe.type,ce=oe.bytesPerElement,pe=he===i.INT||he===i.UNSIGNED_INT||O.gpuType===La;if(O.isInterleavedBufferAttribute){let ue=O.data,Ue=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,vt=O.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ye=0;Ye<F.locationSize;Ye++)m(F.location+Ye,ue.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ye=0;Ye<F.locationSize;Ye++)g(F.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ye=0;Ye<F.locationSize;Ye++)M(F.location+Ye,j/F.locationSize,he,V,Ue*ce,(vt+j/F.locationSize*Ye)*ce,pe)}else{if(O.isInstancedBufferAttribute){for(let ue=0;ue<F.locationSize;ue++)m(F.location+ue,O.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ue=0;ue<F.locationSize;ue++)g(F.location+ue);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ue=0;ue<F.locationSize;ue++)M(F.location+ue,j/F.locationSize,he,V,j*ce,j/F.locationSize*ue*ce,pe)}}else if(U!==void 0){let V=U[H];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(F.location,V);break;case 3:i.vertexAttrib3fv(F.location,V);break;case 4:i.vertexAttrib4fv(F.location,V);break;default:i.vertexAttrib1fv(F.location,V)}}}}y()}function T(){R();for(let A in n){let D=n[A];for(let C in D){let w=D[C];for(let I in w){let N=w[I];for(let U in N)h(N[U].object),delete N[U];delete w[I]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let D=n[A.id];for(let C in D){let w=D[C];for(let I in w){let N=w[I];for(let U in N)h(N[U].object),delete N[U];delete w[I]}}delete n[A.id]}function _(A){for(let D in n){let C=n[D];for(let w in C){let I=C[w];if(I[A.id]===void 0)continue;let N=I[A.id];for(let U in N)h(N[U].object),delete N[U];delete I[A.id]}}}function E(A){for(let D in n){let C=n[D],w=A.isInstancedMesh===!0?A.id:0,I=C[w];if(I!==void 0){for(let N in I){let U=I[N];for(let H in U)h(U[H].object),delete U[H];delete I[N]}delete C[w],Object.keys(C).length===0&&delete n[D]}}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function t_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function n_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ei&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Rn&&_!==Vn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:b}}function i_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,M=y*4,v=m.clippingState||null;l.value=v,v=h(p,f,M,d);for(let T=0;T!==M;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var to=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:rs});r.uniforms.tEquirect.value=t;let o=new k(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=Sn),new Vs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xd=256,s_=3,r_=20,mf=256,gf=16,o_=3,a_=new z,c_=new re,Zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new k(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=a_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(c_));let g=new Vs(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,$l(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Xs?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qd(e,!1,!1),n=Math.log2(e)-s_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===as||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=h_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-o_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(mf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function qd(i,e,t){return new to(i,{minFilter:vi,generateMipmaps:e,type:Qn,colorSpace:mr,depthBuffer:t})}function no(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:mn,blending:rs,depthTest:!1,depthWrite:!1})}function l_(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function h_(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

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
	`)}function u_(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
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
	`)}function Yd(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ca||d===Pa)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new to(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ca||d===Pa,x=d===as||d===Xs;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Zs(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Zs(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Ca?f.mapping=as:d===Pa&&(f.mapping=Xs),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ki("WebGLRenderer: "+n+" extension not supported."),s}}}function p_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?Mr:vr,v=new M(Math.ceil(y/3)*6,1),T=v.array;if(x!==null){let _=x.array;m=x.version;for(let E=0,R=0;E<y;E+=3){let S=_[E+0],A=_[E+1],D=_[E+2];T[R++]=S,T[R++]=A,T[R++]=A,T[R++]=D,T[R++]=D,T[R++]=S}}else{m=g.version;for(let _=0,E=0;_<y;_+=3){let R=_+0,S=_+1,A=_+2;T[E++]=R,T[E++]=S,T[E++]=S,T[E++]=A,T[E++]=A,T[E++]=R}}v.version=m;let b=r.get(p);b&&e.remove(b),r.set(p,v)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function m_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function g_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function x_(i,e,t){let n=new WeakMap,s=new Ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*T*4*u),_=new _r(b,v,T,u);_.type=Vn,_.needsUpdate=!0;let E=M*4;for(let S=0;S<u;S++){let A=g[S],D=m[S],C=y[S],w=v*T*4*S;for(let I=0;I<A.count;I++){let N=I*E;d===!0&&(s.fromBufferAttribute(A,I),b[w+N+0]=s.x,b[w+N+1]=s.y,b[w+N+2]=s.z,b[w+N+3]=0),p===!0&&(s.fromBufferAttribute(D,I),b[w+N+4]=s.x,b[w+N+5]=s.y,b[w+N+6]=s.z,b[w+N+7]=0),x===!0&&(s.fromBufferAttribute(C,I),b[w+N+8]=s.x,b[w+N+9]=s.y,b[w+N+10]=s.z,b[w+N+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new se(v,T)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function __(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var y_={[Il]:"LINEAR_TONE_MAPPING",[Ll]:"REINHARD_TONE_MAPPING",[Dl]:"CINEON_TONE_MAPPING",[Wr]:"ACES_FILMIC_TONE_MAPPING",[Ul]:"AGX_TONE_MAPPING",[Fl]:"NEUTRAL_TONE_MAPPING",[Nl]:"CUSTOM_TONE_MAPPING"};function v_(i,e,t,n,s,r){let o=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new zt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let u=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new k(h,u),d=new Gr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,M=[],v=!1;this.setSize=function(T,b){o.setSize(T,b),a!==null&&a.setSize(T,b),l!==null&&l.setSize(T,b);for(let _=0;_<M.length;_++){let E=M[_];E.setSize&&E.setSize(T,b)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let b=o.width,_=o.height;M.length>0&&a===null&&(a=new Pn(b,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(b,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(R=>R.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new _i(b,_),r===!0&&(c.format=Mi,c.type=cs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let R=0;R<M.length;R++){let S=M[R];S.setSize&&S.setSize(b,_),E&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===ri&&M.length===0)return!1;if(y=b,b!==null){let _=b.width,E=b.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return v===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=ri,!0},this.hasRenderPass=function(){return v},this.end=function(T,b){T.toneMapping=m,g=!0;let _=o,E=a;for(let R=0;R<M.length;R++){let S=M[R];S.enabled!==!1&&(S.render(T,E,_,b),S.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},_t.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");let R=y_[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var xf=new Tn,_f=new _i(1,1),yf=new wr(1),vf=new _r,Mf=new ra,Ef=new Tr,Jd=[],$d=[],Kd=new Float32Array(16),jd=new Float32Array(9),Qd=new Float32Array(4);function Js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function T_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),sn(t,n)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;jd.set(n),i.uniformMatrix3fv(this.addr,!1,jd),sn(t,n)}}function R_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),sn(t,n)}}function A_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function yc(i){return i.version===0&&(i.compareFunction=ql,i.needsUpdate=!0),i}function F_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(_f):r=xf,t.setTexture2D(e||r,s)}function B_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mf,s)}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(yf):r=Ef,t.setTextureCube(e||r,s)}function O_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vf,s)}function z_(i){switch(i){case 5126:return M_;case 35664:return E_;case 35665:return b_;case 35666:return S_;case 35674:return T_;case 35675:return w_;case 35676:return R_;case 5124:case 35670:return A_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return O_}}function G_(i,e){i.uniform1fv(this.addr,e)}function V_(i,e){let t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function k_(i,e){let t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function W_(i,e){let t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function X_(i,e){let t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q_(i,e){let t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y_(i,e){let t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Z_(i,e){i.uniform1iv(this.addr,e)}function J_(i,e){i.uniform2iv(this.addr,e)}function $_(i,e){i.uniform3iv(this.addr,e)}function K_(i,e){i.uniform4iv(this.addr,e)}function j_(i,e){i.uniform1uiv(this.addr,e)}function Q_(i,e){i.uniform2uiv(this.addr,e)}function ey(i,e){i.uniform3uiv(this.addr,e)}function ty(i,e){i.uniform4uiv(this.addr,e)}function ny(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(_f):o=xf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function iy(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mf,r[o])}function sy(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc(yf):o=Ef;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function ry(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vf,r[o])}function oy(i){switch(i){case 5126:return G_;case 35664:return V_;case 35665:return k_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return $_;case 35669:case 35673:return K_;case 5125:return j_;case 36294:return Q_;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oy(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function ay(i,e,t){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ef(t,c===void 0?new uh(a,i,e):new dh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new fh(a),ef(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ay(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cy=37297,ly=0;function hy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var nf=new Qe;function uy(i){_t._getMatrix(nf,_t.workingColorSpace,i);let e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hy(i.getShaderSource(e),a)}else return r}function dy(i,e){let t=uy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fy={[Il]:"Linear",[Ll]:"Reinhard",[Dl]:"Cineon",[Wr]:"ACESFilmic",[Ul]:"AgX",[Fl]:"Neutral",[Nl]:"Custom"};function py(i,e){let t=fy[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new z;function my(){_t.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function xy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _y(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function eo(i){return i!==""}function rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(yy,vy)}function vy(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(i){return i.replace(My,Ey)}function Ey(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var by={[Vr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Sy(i){return by[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ty={[Xs]:"ENVMAP_MODE_REFRACTION"};function wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ty[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ry={[Aa]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function Ay(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[i.combine]||"ENVMAP_BLENDING_NONE"}function Cy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Sy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wy(t),u=Ay(t),f=gy(t),d=xy(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(eo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(eo).join(`
`),g.length>0&&(g+=`
`)):(x=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),g=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?ot.tonemapping_pars_fragment:"",t.toneMapping!==ri?py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,dy("linearToOutputTexel",t.outputColorSpace),my(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),o=ph(o),o=rf(o,t),o=of(o,t),a=ph(a),a=rf(a,t),a=of(a,t),o=af(o),a=af(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,M=m+g+a,v=tf(s,s.VERTEX_SHADER,y),T=tf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(S){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(v)||"",C=s.getShaderInfoLog(T)||"",w=A.trim(),I=D.trim(),N=C.trim(),U=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,T);else{let F=sf(s,v,"vertex"),O=sf(s,T,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+w+`
`+F+`
`+O)}else w!==""?Ze("WebGLProgram: Program Info Log:",w):(I===""||N==="")&&(H=!1);H&&(S.diagnostics={runnable:U,programLog:w,vertexShader:{log:I,prefix:x},fragmentShader:{log:N,prefix:g}})}s.deleteShader(v),s.deleteShader(T),_=new Ys(s,p),E=_y(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,cy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ly++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var Py=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gh(e),t.set(e,n)),n}},gh=class{constructor(e){this.id=Py++,this.code=e,this.usedTimes=0}};function Iy(i){return i===Bi||i===$r||i===Kr}function Ly(i,e,t,n,s,r){let o=new yr,a=new mh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,R,S,A,D){let C=S.fog,w=A.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?S.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||I,N),H=f[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let O=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,V=O!==void 0?O.length:0,j=0;w.morphAttributes.position!==void 0&&(j=1),w.morphAttributes.normal!==void 0&&(j=2),w.morphAttributes.color!==void 0&&(j=3);let oe,J,he,ce;if(H){let Re=ai[H];oe=Re.vertexShader,J=Re.fragmentShader}else{oe=_.vertexShader,J=_.fragmentShader;let Re=a.getVertexShaderStage(_),Rt=a.getFragmentShaderStage(_);a.update(_,Re,Rt),he=Re.id,ce=Rt.id}let pe=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ue=A.isInstancedMesh===!0,vt=A.isBatchedMesh===!0,Ye=!!_.map,ut=!!_.matcap,ft=!!U,le=ft&&U.isPMREMTexture===!0,ye=!!_.aoMap,ge=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,it=!!_.displacementMap,ze=!!_.emissiveMap,pt=!!_.metalnessMap,mt=!!_.roughnessMap,Et=_.anisotropy>0,X=_.clearcoat>0,Kt=_.diffuseRoughness>0,dt=_.dispersion>0,Lt=_.retroreflectivity>0,be=_.iridescence>0,Yt=_.sheen>0,qe=_.transmission>0,je=Et&&!!_.anisotropyMap,B=X&&!!_.clearcoatMap,P=X&&!!_.clearcoatNormalMap,Y=X&&!!_.clearcoatRoughnessMap,de=Kt&&!!_.diffuseRoughnessMap,ae=be&&!!_.iridescenceMap,xe=be&&!!_.iridescenceThicknessMap,Se=Yt&&!!_.sheenColorMap,ee=Yt&&!!_.sheenRoughnessMap,te=!!_.specularMap,ve=!!_.specularColorMap,G=!!_.specularIntensityMap,ie=qe&&!!_.transmissionMap,K=qe&&!!_.thicknessMap,Me=!!_.gradientMap,me=!!_.alphaMap,_e=_.alphaTest>0,Ge=!!_.alphaHash,lt=!!_.extensions,fe=ri;_.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Xe=le?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ct={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:J,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:vt,batchingColor:vt&&A._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&A.instanceColor!==null,instancingMorph:Ue&&A.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:ut,envMap:ft,envMapMode:ft&&U.mapping,envMapPMREM:le,envMapMaxLod:le?Xe.length-1:null,envMapSize:le?Xe[0].width:null,aoMap:ye,lightMap:ge,bumpMap:Pe,normalMap:we,displacementMap:it,emissiveMap:ze,normalMapObjectSpace:we&&_.normalMapType===bd,normalMapTangentSpace:we&&_.normalMapType===jr,packedNormalMap:we&&_.normalMapType===jr&&Iy(_.normalMap.format),metalnessMap:pt,roughnessMap:mt,anisotropy:Et,anisotropyMap:je,clearcoat:X,clearcoatMap:B,clearcoatNormalMap:P,clearcoatRoughnessMap:Y,diffuseRoughness:Kt,diffuseRoughnessMap:de,dispersion:dt,retroreflection:Lt,iridescence:be,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:Yt,sheenColorMap:Se,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ve,specularIntensityMap:G,transmission:qe,transmissionMap:ie,thicknessMap:K,gradientMap:Me,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:me,alphaTest:_e,alphaHash:Ge,combine:_.combine,mapUv:Ye&&d(_.map.channel),aoMapUv:ye&&d(_.aoMap.channel),lightMapUv:ge&&d(_.lightMap.channel),bumpMapUv:Pe&&d(_.bumpMap.channel),normalMapUv:we&&d(_.normalMap.channel),displacementMapUv:it&&d(_.displacementMap.channel),emissiveMapUv:ze&&d(_.emissiveMap.channel),metalnessMapUv:pt&&d(_.metalnessMap.channel),roughnessMapUv:mt&&d(_.roughnessMap.channel),anisotropyMapUv:je&&d(_.anisotropyMap.channel),clearcoatMapUv:B&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(_.sheenRoughnessMap.channel),specularMapUv:te&&d(_.specularMap.channel),specularColorMapUv:ve&&d(_.specularColorMap.channel),specularIntensityMapUv:G&&d(_.specularIntensityMap.channel),transmissionMapUv:ie&&d(_.transmissionMap.channel),thicknessMapUv:K&&d(_.thicknessMap.channel),alphaMapUv:me&&d(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(we||Et),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!w.attributes.uv&&(Ye||me),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:j,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ut,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:lt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&_.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)E.push(R),E.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let E=f[_.type],R;if(E){let S=ai[E];R=Vd.clone(S.uniforms)}else R=_.uniforms;return R}function M(_,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new Cy(i,E,_,s),c.push(R),h.set(E,R)),R}function v(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:b}}function Dy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function l(f,d,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=a(f,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,x,g,m){let y=a(f,d,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||Ny),n.length>1&&n.sort(d||lf),s.length>1&&s.sort(d||lf)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Uy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hf,i.set(n,[o])):s>=r.length?(o=new hf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new re};break;case"SpotLight":t={position:new z,direction:new z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function By(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hy=0;function Oy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zy(i){let e=new Fy,t=By(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new rt,o=new rt;function a(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,M=0,v=0,T=0,b=0,_=0,E=0,R=0,S=0;c.sort(Oy);for(let D=0,C=c.length;D<C;D++){let w=c[D],I=w.color,N=w.intensity,U=w.distance,H=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Bi?H=w.shadow.map.texture:H=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=I.r*N,u+=I.g*N,f+=I.b*N;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],N);S++}else if(w.isSunLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,V=t.get(w);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=H;let j=O.getViewportCount();for(let oe=0;oe<j;oe++)n.sunShadowMatrix[x+oe]=O.getMatrix(oe),n.sunShadowCascade[x+oe]=O._cascadeData[oe];x+=j,p++}n.sun[d]=F,d++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,V=t.get(w);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=w.shadow.matrix,T++}n.directional[g]=F,g++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(I).multiplyScalar(N),F.distance=U,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[y]=F;let O=w.shadow;if(w.map&&(n.spotLightMap[E]=w.map,E++,O.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[y]=O.matrix,w.castShadow){let V=t.get(w);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=H,_++}y++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(I).multiplyScalar(N),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[M]=F,M++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let O=w.shadow,V=t.get(w);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=w.shadow.matrix,b++}n.point[m]=F,m++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(N),F.groundColor.copy(w.groundColor).multiplyScalar(N),n.hemi[v]=F,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==S)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=S,n.version=Hy++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function uf(i){let e=new zy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new uf(i),e.set(s,[a])):r>=o.length?(a=new uf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Wy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Xy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],df=new rt,Qr=new z,hh=new z;function qy(i,e,t){let n=new Ii,s=new se,r=new se,o=new Ot,a=new pa,l=new ma,c={},h=t.maxTextureSize,u={[si]:mn,[mn]:si,[Ut]:Ut},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Vy,fragmentShader:ky}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new zt;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new k(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let m=this.type;this.render=function(b,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===ed&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let R=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(rs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=m!==this.type;C&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(I=>I.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,I=b.length;w<I;w++){let N=b[w],U=N.shadow;if(U===void 0){Ze("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ks){if(N.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Pn(s.x,s.y,{format:Bi,type:Qn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new _i(s.x,s.y,Vn),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=xi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ln,U.map.depthTexture.magFilter=ln}else N.isPointLight?(U.map=new to(s.x),U.map.depthTexture=new wr(s.x,jn)):(U.map=new Pn(s.x,s.y),U.map.depthTexture=new _i(s.x,s.y,jn)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=xi,this.type===Vr?(U.map.depthTexture.compareFunction=F?Xl:Wl,U.map.depthTexture.minFilter=Sn,U.map.depthTexture.magFilter=Sn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ln,U.map.depthTexture.magFilter=ln);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let O=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,E);let V=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let j=0;j<O;j++){let oe=U.getCamera(j);if(N.isPointLight){let J=U.camera,he=U.matrix,ce=N.distance||J.far;ce!==J.far&&(J.far=ce,J.updateProjectionMatrix()),Qr.setFromMatrixPosition(N.matrixWorld),J.position.copy(Qr),hh.copy(J.position),hh.add(Wy[j]),J.up.copy(Xy[j]),J.lookAt(hh),J.updateMatrixWorld(),he.makeTranslation(-Qr.x,-Qr.y,-Qr.z),df.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(df,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,j),i.clear();else{j===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(j);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=U.getFrustum(j),v(_,E,oe,N,V,this.type)}U.isPointLightShadow!==!0&&this.type===ks&&y(U,E),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,S,A)};function y(b,_){let E=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pn(s.x,s.y,{format:Bi,type:Qn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,E,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,E,d,x,null)}function M(b,_,E,R){let S=null,A=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=S.uuid,C=_.uuid,w=c[D];w===void 0&&(w={},c[D]=w);let I=w[C];I===void 0&&(I=S.clone(),w[C]=I,_.addEventListener("dispose",T)),S=I}if(S.visible=_.visible,S.wireframe=_.wireframe,R===ks?S.side=_.shadowSide!==null?_.shadowSide:_.side:S.side=_.shadowSide!==null?_.shadowSide:u[_.side],S.alphaMap=_.alphaMap,S.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,S.map=_.map,S.clipShadows=_.clipShadows,S.clippingPlanes=_.clippingPlanes,S.clipIntersection=_.clipIntersection,S.displacementMap=_.displacementMap,S.displacementScale=_.displacementScale,S.displacementBias=_.displacementBias,S.wireframeLinewidth=_.wireframeLinewidth,S.linewidth=_.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=E}return S}function v(b,_,E,R,S,A){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let w=e.update(b),I=b.material;if(Array.isArray(I)){let N=w.groups;for(let U=0,H=N.length;U<H;U++){let F=N[U],O=I[F.materialIndex];if(O&&O.visible){let V=M(b,O,R,A);b.onBeforeShadow(i,b,_,E,w,V,F),i.renderBufferDirect(E,null,w,V,b,F),b.onAfterShadow(i,b,_,E,w,V,F)}}}else if(I.visible){let N=M(b,I,R,A);b.onBeforeShadow(i,b,_,E,w,N,null),i.renderBufferDirect(E,null,w,N,b,null),b.onAfterShadow(i,b,_,E,w,N,null)}}let C=b.children;for(let w=0,I=C.length;w<I;w++)v(C[w],_,E,R,S,A)}function T(b){b.target.removeEventListener("dispose",T);for(let E in c){let R=c[E],S=b.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function Yy(i,e){function t(){let G=!1,ie=new Ot,K=null,Me=new Ot(0,0,0,0);return{setMask:function(me){K!==me&&!G&&(i.colorMask(me,me,me,me),K=me)},setLocked:function(me){G=me},setClear:function(me,_e,Ge,lt,fe){fe===!0&&(me*=lt,_e*=lt,Ge*=lt),ie.set(me,_e,Ge,lt),Me.equals(ie)===!1&&(i.clearColor(me,_e,Ge,lt),Me.copy(ie))},reset:function(){G=!1,K=null,Me.set(-1,0,0,0)}}}function n(){let G=!1,ie=!1,K=null,Me=null,me=null;return{setReversed:function(_e){if(ie!==_e){let Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ie=_e;let lt=me;me=null,this.setClear(lt)}},getReversed:function(){return ie},setTest:function(_e){_e?ue(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(_e){K!==_e&&!G&&(i.depthMask(_e),K=_e)},setFunc:function(_e){if(ie&&(_e=Nd[_e]),Me!==_e){switch(_e){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=_e}},setLocked:function(_e){G=_e},setClear:function(_e){me!==_e&&(me=_e,ie&&(_e=1-_e),i.clearDepth(_e))},reset:function(){G=!1,K=null,Me=null,me=null,ie=!1}}}function s(){let G=!1,ie=null,K=null,Me=null,me=null,_e=null,Ge=null,lt=null,fe=null;return{setTest:function(Xe){G||(Xe?ue(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Xe){ie!==Xe&&!G&&(i.stencilMask(Xe),ie=Xe)},setFunc:function(Xe,ct,Re){(K!==Xe||Me!==ct||me!==Re)&&(i.stencilFunc(Xe,ct,Re),K=Xe,Me=ct,me=Re)},setOp:function(Xe,ct,Re){(_e!==Xe||Ge!==ct||lt!==Re)&&(i.stencilOp(Xe,ct,Re),_e=Xe,Ge=ct,lt=Re)},setLocked:function(Xe){G=Xe},setClear:function(Xe){fe!==Xe&&(i.clearStencil(Xe),fe=Xe)},reset:function(){G=!1,ie=null,K=null,Me=null,me=null,_e=null,Ge=null,lt=null,fe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,T=null,b=null,_=null,E=new re(0,0,0),R=0,S=!1,A=null,D=null,C=null,w=null,I=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=H>=2);let O=null,V={},j=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),J=new Ot().fromArray(j),he=new Ot().fromArray(oe);function ce(G,ie,K,Me){let me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(G,_e),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<K;Ge++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ie+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return _e}let pe={};pe[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(Ds),Pe(!1),we(wl),ue(i.CULL_FACE),ye(rs);function ue(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function Ue(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function vt(G,ie){return f[G]!==ie?(i.bindFramebuffer(G,ie),f[G]=ie,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ie),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ye(G,ie){let K=p,Me=!1;if(G){K=d.get(ie),K===void 0&&(K=[],d.set(ie,K));let me=G.textures;if(K.length!==me.length||K[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ge=me.length;_e<Ge;_e++)K[_e]=i.COLOR_ATTACHMENT0+_e;K.length=me.length,Me=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Me=!0);Me&&i.drawBuffers(K)}function ut(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let ft={[os]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};ft[sd]=i.MIN,ft[rd]=i.MAX;let le={[od]:i.ZERO,[ad]:i.ONE,[cd]:i.SRC_COLOR,[Cl]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[Pl]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(G,ie,K,Me,me,_e,Ge,lt,fe,Xe){if(G===rs){g===!0&&(Ue(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),G!==td){if(G!==m||Xe!==S){if((y!==os||T!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,T=os),Xe)switch(G){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",G);break}else switch(G){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",G);break}M=null,v=null,b=null,_=null,E.set(0,0,0),R=0,m=G,S=Xe}return}me=me||ie,_e=_e||K,Ge=Ge||Me,(ie!==y||me!==T)&&(i.blendEquationSeparate(ft[ie],ft[me]),y=ie,T=me),(K!==M||Me!==v||_e!==b||Ge!==_)&&(i.blendFuncSeparate(le[K],le[Me],le[_e],le[Ge]),M=K,v=Me,b=_e,_=Ge),(lt.equals(E)===!1||fe!==R)&&(i.blendColor(lt.r,lt.g,lt.b,fe),E.copy(lt),R=fe),m=G,S=!1}function ge(G,ie){G.side===Ut?Ue(i.CULL_FACE):ue(i.CULL_FACE);let K=G.side===mn;ie&&(K=!K),Pe(K),G.blending===Ws&&G.transparent===!1?ye(rs):ye(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Me=G.stencilWrite;a.setTest(Me),Me&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ze(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function we(G){G!==ju?(ue(i.CULL_FACE),G!==D&&(G===wl?i.cullFace(i.BACK):G===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),D=G}function it(G){G!==C&&(U&&i.lineWidth(G),C=G)}function ze(G,ie,K){G?(ue(i.POLYGON_OFFSET_FILL),(w!==ie||I!==K)&&(w=ie,I=K,o.getReversed()&&(ie=-ie,K=-K),i.polygonOffset(ie,K))):Ue(i.POLYGON_OFFSET_FILL)}function pt(G){G?ue(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function mt(G){G===void 0&&(G=i.TEXTURE0+N-1),O!==G&&(i.activeTexture(G),O=G)}function Et(G,ie,K){K===void 0&&(O===null?K=i.TEXTURE0+N-1:K=O);let Me=V[K];Me===void 0&&(Me={type:void 0,texture:void 0},V[K]=Me),(Me.type!==G||Me.texture!==ie)&&(O!==K&&(i.activeTexture(K),O=K),i.bindTexture(G,ie||pe[G]),Me.type=G,Me.texture=ie)}function X(){let G=V[O];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function be(){try{i.texSubImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function je(){try{i.texStorage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function B(){try{i.texStorage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function P(){try{i.texImage2D(...arguments)}catch(G){$e("WebGLState:",G)}}function Y(){try{i.texImage3D(...arguments)}catch(G){$e("WebGLState:",G)}}function de(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function ae(G,ie){u[G]!==ie&&(i.pixelStorei(G,ie),u[G]=ie)}function xe(G){J.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),J.copy(G))}function Se(G){he.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),he.copy(G))}function ee(G,ie){let K=c.get(ie);K===void 0&&(K=new WeakMap,c.set(ie,K));let Me=K.get(G);Me===void 0&&(Me=i.getUniformBlockIndex(ie,G.name),i.uniformBlockBinding(ie,Me,Me),K.set(G,Me))}function te(G,ie,K){let me=c.get(ie).get(G);l[me]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,K),l[me]=K)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,V={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,T=null,b=null,_=null,E=new re(0,0,0),R=0,S=!1,A=null,D=null,C=null,w=null,I=null,J.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ue,bindFramebuffer:vt,drawBuffers:Ye,useProgram:ut,setBlending:ye,setMaterial:ge,setFlipSided:Pe,setCullFace:we,setLineWidth:it,setPolygonOffset:ze,setScissorTest:pt,activeTexture:mt,bindTexture:Et,unbindTexture:X,compressedTexImage2D:Kt,compressedTexImage3D:dt,texImage2D:P,texImage3D:Y,pixelStorei:ae,getParameter:de,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:je,texStorage3D:B,texSubImage2D:Lt,texSubImage3D:be,compressedTexSubImage2D:Yt,compressedTexSubImage3D:qe,scissor:xe,viewport:Se,reset:ve}}function Zy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,P){return g?new OffscreenCanvas(B,P):xr("canvas")}function y(B,P,Y){let de=1,ae=je(B);if((ae.width>Y||ae.height>Y)&&(de=Y/Math.max(ae.width,ae.height)),de<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let xe=Math.floor(de*ae.width),Se=Math.floor(de*ae.height);f===void 0&&(f=m(xe,Se));let ee=P?m(xe,Se):f;return ee.width=xe,ee.height=Se,ee.getContext("2d").drawImage(B,0,0,xe,Se),Ze("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+Se+")."),ee}else return"data"in B&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),B;return B}function M(B){return B.generateMipmaps}function v(B){i.generateMipmap(B)}function T(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(B,P,Y,de,ae,xe=!1){if(B!==null){if(i[B]!==void 0)return i[B];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Se;de&&(Se=e.get("EXT_texture_norm16"),Se||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=P;if(P===i.RED&&(Y===i.FLOAT&&(ee=i.R32F),Y===i.HALF_FLOAT&&(ee=i.R16F),Y===i.UNSIGNED_BYTE&&(ee=i.R8),Y===i.UNSIGNED_SHORT&&Se&&(ee=Se.R16_EXT),Y===i.SHORT&&Se&&(ee=Se.R16_SNORM_EXT)),P===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.R8UI),Y===i.UNSIGNED_SHORT&&(ee=i.R16UI),Y===i.UNSIGNED_INT&&(ee=i.R32UI),Y===i.BYTE&&(ee=i.R8I),Y===i.SHORT&&(ee=i.R16I),Y===i.INT&&(ee=i.R32I)),P===i.RG&&(Y===i.FLOAT&&(ee=i.RG32F),Y===i.HALF_FLOAT&&(ee=i.RG16F),Y===i.UNSIGNED_BYTE&&(ee=i.RG8),Y===i.UNSIGNED_SHORT&&Se&&(ee=Se.RG16_EXT),Y===i.SHORT&&Se&&(ee=Se.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RG16UI),Y===i.UNSIGNED_INT&&(ee=i.RG32UI),Y===i.BYTE&&(ee=i.RG8I),Y===i.SHORT&&(ee=i.RG16I),Y===i.INT&&(ee=i.RG32I)),P===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),Y===i.UNSIGNED_INT&&(ee=i.RGB32UI),Y===i.BYTE&&(ee=i.RGB8I),Y===i.SHORT&&(ee=i.RGB16I),Y===i.INT&&(ee=i.RGB32I)),P===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ee=i.RGBA32UI),Y===i.BYTE&&(ee=i.RGBA8I),Y===i.SHORT&&(ee=i.RGBA16I),Y===i.INT&&(ee=i.RGBA32I)),P===i.RGB&&(Y===i.UNSIGNED_SHORT&&Se&&(ee=Se.RGB16_EXT),Y===i.SHORT&&Se&&(ee=Se.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),P===i.RGBA){let te=xe?gr:_t.getTransfer(ae);Y===i.FLOAT&&(ee=i.RGBA32F),Y===i.HALF_FLOAT&&(ee=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ee=te===St?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Se&&(ee=Se.RGBA16_EXT),Y===i.SHORT&&Se&&(ee=Se.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(B,P){let Y;return B?P===null||P===jn||P===cs?Y=i.DEPTH24_STENCIL8:P===Vn?Y=i.DEPTH32F_STENCIL8:P===qs&&(Y=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===jn||P===cs?Y=i.DEPTH_COMPONENT24:P===Vn?Y=i.DEPTH_COMPONENT32F:P===qs&&(Y=i.DEPTH_COMPONENT16),Y}function E(B,P){return M(B)===!0||B.isFramebufferTexture&&B.minFilter!==ln&&B.minFilter!==Sn?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function R(B){let P=new WeakRef(B);n.get(B).__ref=P,p.add(P),x.register(B,P,P)}function S(B){let P=n.get(B).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function A(B){C(B.target)}function D(B){w(B.target)}function C(B){B.removeEventListener("dispose",A),S(B),N(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function w(B){B.removeEventListener("dispose",D),S(B),H(B)}function I(){for(let B of p){let P=B.deref();P!==void 0&&(P.isRenderTarget===!0?w(P):C(P))}p.clear(),u.clear()}function N(B){let P=n.get(B);if(P.__webglInit===void 0)return;let Y=B.source,de=d.get(Y);if(de){let ae=de[P.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&U(B),Object.keys(de).length===0&&d.delete(Y)}n.remove(B)}function U(B){let P=n.get(B);i.deleteTexture(P.__webglTexture);let Y=B.source,de=d.get(Y);delete de[P.__cacheKey],o.memory.textures--}function H(B){let P=n.get(B);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Y=B.depthTexture;if(Y&&Y.renderTarget===B&&C(Y),B.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(P.__webglFramebuffer[ae]))for(let xe=0;xe<P.__webglFramebuffer[ae].length;xe++)i.deleteFramebuffer(P.__webglFramebuffer[ae][xe]);else i.deleteFramebuffer(P.__webglFramebuffer[ae]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ae])}else{if(Array.isArray(P.__webglFramebuffer))for(let ae=0;ae<P.__webglFramebuffer.length;ae++)i.deleteFramebuffer(P.__webglFramebuffer[ae]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ae=0;ae<P.__webglColorRenderbuffer.length;ae++)P.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ae]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let de=B.textures;for(let ae=0,xe=de.length;ae<xe;ae++){let Se=n.get(de[ae]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(de[ae])}n.remove(B)}let F=0;function O(){F=0}function V(){return F}function j(B){F=B}function oe(){let B=F;return B>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,B}function J(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.mipmapsAutoUpdate),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function he(B,P){let Y=n.get(B);if(B.isVideoTexture&&Yt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){let de=B.image;if(de===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Y,B,P);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+P)}function ce(B,P){let Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){ge(Y,B,P);return}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+P)}function pe(B,P){let Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){ge(Y,B,P);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+P)}function ue(B,P){let Y=n.get(B);if(B.version>0&&Y.__version!==B.version){Pe(Y,B,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+P)}let Ue={[gi]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},vt={[ln]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Ye={[Td]:i.NEVER,[ql]:i.ALWAYS,[wd]:i.LESS,[Wl]:i.LEQUAL,[Rd]:i.EQUAL,[Xl]:i.GEQUAL,[Ad]:i.GREATER,[Cd]:i.NOTEQUAL};function ut(B,P){if(P.type===Vn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Sn||P.magFilter===Ia||P.magFilter===Xr||P.magFilter===vi||P.minFilter===Sn||P.minFilter===Ia||P.minFilter===Xr||P.minFilter===vi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Ue[P.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Ue[P.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Ue[P.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,vt[P.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,vt[P.minFilter]),P.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Ye[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ln||P.minFilter!==Xr&&P.minFilter!==vi||P.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ft(B,P){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",A),R(P));let de=P.source,ae=d.get(de);ae===void 0&&(ae={},d.set(de,ae));let xe=J(P);if(xe!==B.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ae[xe].usedTimes++;let Se=ae[B.__cacheKey];Se!==void 0&&(ae[B.__cacheKey].usedTimes--,Se.usedTimes===0&&U(P)),B.__cacheKey=xe,B.__webglTexture=ae[xe].texture}return Y}function le(B,P,Y){return Math.floor(Math.floor(B/Y)/P)}function ye(B,P,Y,de){let xe=B.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Y,de,P.data);else{xe.sort((G,ie)=>G.start-ie.start);let Se=0;for(let G=1;G<xe.length;G++){let ie=xe[Se],K=xe[G],Me=ie.start+ie.count,me=le(K.start,P.width,4),_e=le(ie.start,P.width,4);K.start<=Me+1&&me===_e&&le(K.start+K.count-1,P.width,4)===me?ie.count=Math.max(ie.count,K.start+K.count-ie.start):(++Se,xe[Se]=K)}xe.length=Se+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let G=0,ie=xe.length;G<ie;G++){let K=xe[G],Me=Math.floor(K.start/4),me=Math.ceil(K.count/4),_e=Me%P.width,Ge=Math.floor(Me/P.width),lt=me,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,_e,Ge,lt,fe,Y,de,P.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ge(B,P,Y){let de=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(de=i.TEXTURE_3D);let ae=ft(B,P),xe=P.source;t.bindTexture(de,B.__webglTexture,i.TEXTURE0+Y);let Se=n.get(xe);if(xe.version!==Se.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let fe=_t.getPrimaries(_t.workingColorSpace),Xe=P.colorSpace===kn?null:_t.getPrimaries(P.colorSpace),ct=P.colorSpace===kn||fe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let te=y(P.image,!1,s.maxTextureSize);te=qe(P,te);let ve=r.convert(P.format,P.colorSpace),G=r.convert(P.type),ie=b(P.internalFormat,ve,G,P.normalized,P.colorSpace,P.isVideoTexture);ut(de,P);let K,Me=P.mipmaps,me=P.isVideoTexture!==!0,_e=Se.__version===void 0||ae===!0,Ge=xe.dataReady,lt=E(P,te);if(P.isDepthTexture)ie=_(P.format===Mi,P.type),_e&&(me?t.texStorage2D(i.TEXTURE_2D,1,ie,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ie,te.width,te.height,0,ve,G,null));else if(P.isDataTexture)if(Me.length>0){me&&_e&&t.texStorage2D(i.TEXTURE_2D,lt,ie,Me[0].width,Me[0].height);for(let fe=0,Xe=Me.length;fe<Xe;fe++)K=Me[fe],me?Ge&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,K.width,K.height,ve,G,K.data):t.texImage2D(i.TEXTURE_2D,fe,ie,K.width,K.height,0,ve,G,K.data);P.generateMipmaps=!1}else me?(_e&&t.texStorage2D(i.TEXTURE_2D,lt,ie,te.width,te.height),Ge&&ye(P,te,ve,G)):t.texImage2D(i.TEXTURE_2D,0,ie,te.width,te.height,0,ve,G,te.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){me&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ie,Me[0].width,Me[0].height,te.depth);for(let fe=0,Xe=Me.length;fe<Xe;fe++)if(K=Me[fe],P.format!==ei)if(ve!==null)if(me){if(Ge)if(P.layerUpdates.size>0){let ct=ih(K.width,K.height,P.format,P.type);for(let Re of P.layerUpdates){let Rt=K.data.subarray(Re*ct/K.data.BYTES_PER_ELEMENT,(Re+1)*ct/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Re,K.width,K.height,1,ve,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,te.depth,ve,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,ie,K.width,K.height,te.depth,0,K.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,te.depth,ve,G,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,ie,K.width,K.height,te.depth,0,ve,G,K.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{me&&_e&&t.texStorage2D(i.TEXTURE_2D,lt,ie,Me[0].width,Me[0].height);for(let fe=0,Xe=Me.length;fe<Xe;fe++)K=Me[fe],P.format!==ei?ve!==null?me?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,K.width,K.height,ve,K.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,ie,K.width,K.height,0,K.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ge&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,K.width,K.height,ve,G,K.data):t.texImage2D(i.TEXTURE_2D,fe,ie,K.width,K.height,0,ve,G,K.data)}else if(P.isDataArrayTexture)if(me){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ie,te.width,te.height,te.depth),Ge)if(P.layerUpdates.size>0){let fe=ih(te.width,te.height,P.format,P.type);for(let Xe of P.layerUpdates){let ct=te.data.subarray(Xe*fe/te.data.BYTES_PER_ELEMENT,(Xe+1)*fe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,te.width,te.height,1,ve,G,ct)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,G,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,te.width,te.height,te.depth,0,ve,G,te.data);else if(P.isData3DTexture)me?(_e&&t.texStorage3D(i.TEXTURE_3D,lt,ie,te.width,te.height,te.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,G,te.data)):t.texImage3D(i.TEXTURE_3D,0,ie,te.width,te.height,te.depth,0,ve,G,te.data);else if(P.isFramebufferTexture){if(_e)if(me)t.texStorage2D(i.TEXTURE_2D,lt,ie,te.width,te.height);else{let fe=te.width,Xe=te.height;for(let ct=0;ct<lt;ct++)t.texImage2D(i.TEXTURE_2D,ct,ie,fe,Xe,0,ve,G,null),fe>>=1,Xe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),te.parentNode!==fe){fe.appendChild(te),u.add(P),fe.onpaint=Xe=>{let ct=Xe.changedElements;for(let Re of u)ct.includes(Re.image)&&(Re.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let ct=i.RGBA,Re=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Re,Rt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(me&&_e){let fe=je(Me[0]);t.texStorage2D(i.TEXTURE_2D,lt,ie,fe.width,fe.height)}for(let fe=0,Xe=Me.length;fe<Xe;fe++)K=Me[fe],me?Ge&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ve,G,K):t.texImage2D(i.TEXTURE_2D,fe,ie,ve,G,K);P.generateMipmaps=!1}else if(me){if(_e){let fe=je(te);t.texStorage2D(i.TEXTURE_2D,lt,ie,fe.width,fe.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,G,te)}else t.texImage2D(i.TEXTURE_2D,0,ie,ve,G,te);M(P)&&P.mipmapsAutoUpdate===!0&&v(de),Se.__version=xe.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Pe(B,P,Y){if(P.image.length!==6)return;let de=ft(B,P),ae=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Y);let xe=n.get(ae);if(ae.version!==xe.__version||de===!0){t.activeTexture(i.TEXTURE0+Y);let Se=_t.getPrimaries(_t.workingColorSpace),ee=P.colorSpace===kn?null:_t.getPrimaries(P.colorSpace),te=P.colorSpace===kn||Se===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ve=P.isCompressedTexture||P.image[0].isCompressedTexture,G=P.image[0]&&P.image[0].isDataTexture,ie=[];for(let Re=0;Re<6;Re++)!ve&&!G?ie[Re]=y(P.image[Re],!0,s.maxCubemapSize):ie[Re]=G?P.image[Re].image:P.image[Re],ie[Re]=qe(P,ie[Re]);let K=ie[0],Me=r.convert(P.format,P.colorSpace),me=r.convert(P.type),_e=b(P.internalFormat,Me,me,P.normalized,P.colorSpace),Ge=P.isVideoTexture!==!0,lt=xe.__version===void 0||de===!0,fe=ae.dataReady,Xe=E(P,K);ut(i.TEXTURE_CUBE_MAP,P);let ct;if(P.isDepthTexture){if(_e=_(P.format===Mi,P.type),lt)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,K.width,K.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,K.width,K.height,0,Me,me,null)}else if(ve){Ge&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,_e,K.width,K.height);for(let Re=0;Re<6;Re++){ct=ie[Re].mipmaps;for(let Rt=0;Rt<ct.length;Rt++){let rn=ct[Rt];P.format!==ei?Me!==null?Ge?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt,0,0,rn.width,rn.height,Me,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt,_e,rn.width,rn.height,0,rn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt,0,0,rn.width,rn.height,Me,me,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt,_e,rn.width,rn.height,0,Me,me,rn.data)}}}else{if(ct=P.mipmaps,Ge&&lt){ct.length>0&&Xe++;let Re=je(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,_e,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(G){Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ie[Re].width,ie[Re].height,Me,me,ie[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,ie[Re].width,ie[Re].height,0,Me,me,ie[Re].data);for(let Rt=0;Rt<ct.length;Rt++){let Ei=ct[Rt].image[Re].image;Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt+1,0,0,Ei.width,Ei.height,Me,me,Ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt+1,_e,Ei.width,Ei.height,0,Me,me,Ei.data)}}else{Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Me,me,ie[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,Me,me,ie[Re]);for(let Rt=0;Rt<ct.length;Rt++){let rn=ct[Rt];Ge?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt+1,0,0,Me,me,rn.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Rt+1,_e,Me,me,rn.image[Re])}}}M(P)&&P.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xe.__version=ae.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function we(B,P,Y,de,ae,xe){let Se=r.convert(Y.format,Y.colorSpace),ee=r.convert(Y.type),te=b(Y.internalFormat,Se,ee,Y.normalized,Y.colorSpace),ve=n.get(P),G=n.get(Y);if(G.__renderTarget=P,!ve.__hasExternalTextures){let ie=Math.max(1,P.width>>xe),K=Math.max(1,P.height>>xe);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,te,ie,K,P.depth,0,Se,ee,null):t.texImage2D(ae,xe,te,ie,K,0,Se,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),be(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ae,G.__webglTexture,0,Lt(P)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ae,G.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(B,P,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,B),P.depthBuffer){let de=P.depthTexture,ae=de&&de.isDepthTexture?de.type:null,xe=_(P.stencilBuffer,ae),Se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(P),xe,P.width,P.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(P),xe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,xe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,B)}else{let de=P.textures;for(let ae=0;ae<de.length;ae++){let xe=de[ae],Se=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),te=b(xe.internalFormat,Se,ee,xe.normalized,xe.colorSpace);be(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(P),te,P.width,P.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(P),te,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,te,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(B,P,Y){let de=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(P.depthTexture);ae.__renderTarget=P;let xe=de?P.depthTexture.image[0]:P.depthTexture.image;(!ae.__webglTexture||xe.width!==P.width||xe.height!==P.height)&&(xe.width=P.width,xe.height=P.height,P.depthTexture.needsUpdate=!0),de?ue(P.depthTexture,0):he(P.depthTexture,0);let Se=ae.__webglTexture,ee=Lt(P),te=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ve=P.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===xi)be(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,Se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,Se,0);else if(P.depthTexture.format===Mi)be(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,Se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(B){let P=n.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let de=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),de){let ae=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,de.removeEventListener("dispose",ae)};de.addEventListener("dispose",ae),P.__depthDisposeCallback=ae}P.__boundDepthTexture=de}if(B.depthTexture&&!P.__autoAllocateDepthBuffer)if(Y)for(let de=0;de<6;de++)ze(P.__webglFramebuffer[de],B,de);else B.texture.mipmaps.length>0?ze(P.__webglFramebuffer[0],B,0):ze(P.__webglFramebuffer,B,0);else if(Y){P.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[de]),P.__webglDepthbuffer[de]===void 0)P.__webglDepthbuffer[de]=i.createRenderbuffer(),it(P.__webglDepthbuffer[de],B,!1);else{let ae=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),it(P.__webglDepthbuffer,B,!1);else{let ae=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(B,P,Y){let de=n.get(B);P!==void 0&&we(de.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&pt(B)}function Et(B){let P=B.texture,Y=n.get(B),de=n.get(P);B.addEventListener("dispose",D),R(B);let ae=B.textures,xe=B.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=P.version,o.memory.textures++),xe){Y.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(P.mipmaps.length>0){Y.__webglFramebuffer[ee]=[];for(let te=0;te<P.mipmaps.length;te++)Y.__webglFramebuffer[ee][te]=i.createFramebuffer()}else Y.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(P.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ee=0;ee<P.mipmaps.length;ee++)Y.__webglFramebuffer[ee]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ee=0,te=ae.length;ee<te;ee++){let ve=n.get(ae[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&be(B)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ee=0;ee<ae.length;ee++){let te=ae[ee];Y.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ee]);let ve=r.convert(te.format,te.colorSpace),G=r.convert(te.type),ie=b(te.internalFormat,ve,G,te.normalized,te.colorSpace,B.isXRRenderTarget===!0),K=Lt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ie,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),it(Y.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),ut(i.TEXTURE_CUBE_MAP,P);for(let ee=0;ee<6;ee++)if(P.mipmaps.length>0)for(let te=0;te<P.mipmaps.length;te++)we(Y.__webglFramebuffer[ee][te],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else we(Y.__webglFramebuffer[ee],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(P)?v(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ee=0,te=ae.length;ee<te;ee++){let ve=ae[ee],G=n.get(ve),ie=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ie=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,G.__webglTexture),ut(ie,ve),we(Y.__webglFramebuffer,B,ve,i.COLOR_ATTACHMENT0+ee,ie,0),M(ve)&&v(ie)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ee=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,de.__webglTexture),ut(ee,P),P.mipmaps.length>0)for(let te=0;te<P.mipmaps.length;te++)we(Y.__webglFramebuffer[te],B,P,i.COLOR_ATTACHMENT0,ee,te);else we(Y.__webglFramebuffer,B,P,i.COLOR_ATTACHMENT0,ee,0);M(P)?v(ee):P.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&pt(B)}function X(B){let P=B.textures;for(let Y=0,de=P.length;Y<de;Y++){let ae=P[Y];if(M(ae)&&ae.mipmapsAutoUpdate===!0){let xe=T(B),Se=n.get(ae).__webglTexture;t.bindTexture(xe,Se),v(xe),t.unbindTexture()}}}let Kt=[];function dt(B){if(B.samples>0){if(be(B)===!1){let P=B.textures,Y=B.width,de=B.height,ae=i.COLOR_BUFFER_BIT,xe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(B),ee=P.length>1;if(ee)for(let ve=0;ve<P.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ve=0;ve<P.length;ve++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let G=n.get(P[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,Y,de,0,0,Y,de,ae,i.NEAREST),l===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+ve),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Kt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<P.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let G=n.get(P[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let P=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Lt(B){return Math.min(s.maxSamples,B.samples)}function be(B){let P=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Yt(B){let P=o.render.frame;h.get(B)!==P&&(h.set(B,P),B.update())}function qe(B,P){let Y=B.colorSpace,de=B.format,ae=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==mr&&Y!==kn&&(_t.getTransfer(Y)===St?(de!==ei||ae!==Rn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",Y)),P}function je(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=O,this.getTextureUnits=V,this.setTextureUnits=j,this.setTexture2D=he,this.setTexture2DArray=ce,this.setTexture3D=pe,this.setTextureCube=ue,this.rebindTextures=mt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=be,this.dispose=I}function Jy(i,e){function t(n,s=kn){let r,o=_t.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===kl)return i.RGB;if(n===ei)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===qr||n===Yr||n===Zr||n===Jr)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===za||n===Ga||n===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Wa||n===Xa||n===qa||n===Ya||n===$r||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Wa)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qa)return r.COMPRESSED_R11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===hc||n===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===fc||n===Kr||n===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:$y,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new k(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new xh,m={},y=t.getContextAttributes(),M=null,v=null,T=[],b=[],_=new se,E=null,R=null,S=new fn;S.viewport=new Ot;let A=new fn;A.viewport=new Ot;let D=[S,A],C=new wa,w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=T[J];return he===void 0&&(he=new Bs,T[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=T[J];return he===void 0&&(he=new Bs,T[J]=he),he.getGripSpace()},this.getHand=function(J){let he=T[J];return he===void 0&&(he=new Bs,T[J]=he),he.getHandSpace()};function N(J){let he=b.indexOf(J.inputSource);if(he===-1)return;let ce=T[he];ce!==void 0&&(ce.update(J.inputSource,J.frame,c||o),ce.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let J=0;J<T.length;J++){let he=b[J];he!==null&&(b[J]=null,T[J].disconnect(he))}w=null,I=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,pe=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?Mi:xi,pe=y.stencil?cs:jn);let Ue={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Pn(f.textureWidth,f.textureHeight,{format:ei,type:Rn,depthTexture:new _i(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Pn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(J){for(let he=0;he<J.removed.length;he++){let ce=J.removed[he],pe=b.indexOf(ce);pe>=0&&(b[pe]=null,T[pe].disconnect(ce))}for(let he=0;he<J.added.length;he++){let ce=J.added[he],pe=b.indexOf(ce);if(pe===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=b.length){b.push(ce),pe=Ue;break}else if(b[Ue]===null){b[Ue]=ce,pe=Ue;break}if(pe===-1)break}let ue=T[pe];ue&&ue.connect(ce)}}function F(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let he=J.near,ce=J.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),C.near=A.near=S.near=he,C.far=A.far=S.far=ce,(w!==C.near||I!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),w=C.near,I=C.far),C.layers.mask=J.layers.mask|6,S.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let pe=J.parent,ue=C.cameras;F(C,pe);for(let Ue=0;Ue<ue.length;Ue++)F(ue[Ue],pe);C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),O(J,C,pe)};function O(J,he,ce){ce===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ji*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(J){return m[J]};let V=null;function j(J,he){if(h=he.getViewerPose(c||o),p=he,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let pe=!1;ce.length!==C.cameras.length&&(C.cameras.length=0,pe=!0);for(let Ye=0;Ye<ce.length;Ye++){let ut=ce[Ye],ft=null;if(d!==null)ft=d.getViewport(ut);else{let ye=u.getViewSubImage(f,ut);ft=ye.viewport,Ye===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let le=D[Ye];le===void 0&&(le=new fn,le.layers.enable(Ye),le.viewport=new Ot,D[Ye]=le),le.matrix.fromArray(ut.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ut.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ft.x,ft.y,ft.width,ft.height),Ye===0&&(C.matrix.copy(le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),pe===!0&&C.cameras.push(le)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ye=u.getDepthInformation(ce[0]);Ye&&Ye.isValid&&Ye.texture&&g.init(Ye,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ye=0;Ye<ce.length;Ye++){let ut=ce[Ye].camera;if(ut){let ft=m[ut];ft||(ft=new Rr,m[ut]=ft);let le=u.getCameraImage(ut);ft.sourceTexture=le}}}}for(let ce=0;ce<T.length;ce++){let pe=b[ce],ue=T[ce];pe!==null&&ue!==void 0&&ue.update(pe,he,c||o)}V&&V(J,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let oe=new ff;oe.setAnimationLoop(j),this.setAnimationLoop=function(J){V=J},this.dispose=function(){}}},jy=new rt,bf=new Qe;bf.set(-1,0,0,0,1,0,0,0,1);function Qy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(jy.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,e,t,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(y,T);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=v.length;b<_;b++){let E=v[b];if(Array.isArray(E))for(let R=0,S=E.length;R<S;R++)h(E[R],b,R,T);else h(E,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,T){if(f(y,M,v,T)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let R=0;R<_.length;R++){let S=_[R],A=x(S,!0);u(S,y.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function f(y,M,v,T){let b=y.value,_=M+"_"+v;if(Array.isArray(b)){T[_]===void 0&&(T[_]=[]);let E=T[_],R=!1;for(let S=0;S<b.length;S++)d(b[S],E,S)===!0&&(R=!0);return R}return d(b,T,_)}function d(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let T=M[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,T=16;for(let _=0,E=M.length;_<E;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let S=0,A=R.length;S<A;S++){let D=R[S],C=Array.isArray(D.value)?D.value:[D.value],w=Array.isArray(M[_])||Array.isArray(D.value),I=v;for(let U=0,H=C.length;U<H;U++){let F=C[U],O=x(F,w),V=v%T,j=V%O.boundary,oe=V+j;v+=j,oe!==0&&T-oe<O.storage&&(v+=T-oe),U===0&&(I=v),v+=O.storage}let N=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new N((v-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}let b=v%T;return b>0&&(v+=T-b),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function nv(){return oi===null&&(oi=new Er(tv,16,16,Bi,Qn),oi.name="DFG_LUT",oi.minFilter=Sn,oi.magFilter=Sn,oi.wrapS=ni,oi.wrapT=ni,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var xc=class{constructor(e={}){let{canvas:t=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,g=new Set([Ha,Ba,Fa]),m=new Set([Rn,jn,qs,cs,Da,Na]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,b=null,_=[],E=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,D=null,C=null,w=null,I=null;this._outputColorSpace=Ht;let N=0,U=0,H=null,F=-1,O=null,V=new Ot,j=new Ot,oe=null,J=new re(0),he=0,ce=t.width,pe=t.height,ue=1,Ue=null,vt=null,Ye=new Ot(0,0,ce,pe),ut=new Ot(0,0,ce,pe),ft=!1,le=new Ii,ye=new aa,ge=!1,Pe=!1,we=new rt,it=new z,ze=new Ot,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Et(){return H===null?ue:1}let X=n;function Kt(L,W){return t.getContext(L,W)}let dt,Lt,be,Yt,qe,je,B,P,Y,de,ae,xe,Se,ee,te,ve,G,ie,K,Me,me,_e,Ge;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Re,!1),X===null){let W="webgl2";if(X=Kt(W,L),X===null)throw Kt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(L){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),$e("WebGLRenderer: "+L.message),L}function lt(){dt=new f_(X),dt.init(),me=new Jy(X,dt),Lt=new n_(X,dt,e,me),be=new Yy(X,dt),Lt.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),C=X.createFramebuffer(),w=X.createFramebuffer(),I=X.createFramebuffer(),Yt=new g_(X),qe=new Dy,je=new Zy(X,dt,be,qe,Lt,me,Yt),B=new d_(S),P=new _m(X),_e=new e_(X,P),Y=new p_(X,P,Yt,_e),de=new __(X,Y,P,_e,Yt),ie=new x_(X,Lt,je),te=new i_(qe),ae=new Ly(S,B,dt,Lt,_e,te),xe=new Qy(S,qe),Se=new Uy,ee=new Gy(dt),G=new Qx(S,B,be,de,p,l),ve=new qy(S,de,Lt),Ge=new ev(X,Yt,Lt,be),K=new t_(X,dt,Yt),Me=new m_(X,dt,Yt),Yt.programs=ae.programs,S.capabilities=Lt,S.extensions=dt,S.properties=qe,S.renderLists=Se,S.shadowMap=ve,S.state=be,S.info=Yt}x!==Rn&&(R=new v_(x,t.width,t.height,a,s,r));let fe=new _h(S,X);this.xr=fe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=dt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=dt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(L){L!==void 0&&(ue=L,this.setSize(ce,pe,!1))},this.getSize=function(L){return L.set(ce,pe)},this.setSize=function(L,W,$=!0){if(fe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=L,pe=W,t.width=Math.floor(L*ue),t.height=Math.floor(W*ue),$===!0&&(t.style.width=L+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(ce*ue,pe*ue).floor()},this.setDrawingBufferSize=function(L,W,$){ce=L,pe=W,ue=$,t.width=Math.floor(L*$),t.height=Math.floor(W*$),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(x===Rn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(V)},this.getViewport=function(L){return L.copy(Ye)},this.setViewport=function(L,W,$,q){L.isVector4?Ye.set(L.x,L.y,L.z,L.w):Ye.set(L,W,$,q),be.viewport(V.copy(Ye).multiplyScalar(Et()).round())},this.getScissor=function(L){return L.copy(ut)},this.setScissor=function(L,W,$,q){L.isVector4?ut.set(L.x,L.y,L.z,L.w):ut.set(L,W,$,q),be.scissor(j.copy(ut).multiplyScalar(Et()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(L){be.setScissorTest(ft=L)},this.setOpaqueSort=function(L){Ue=L},this.setTransparentSort=function(L){vt=L},this.getClearColor=function(L){return L.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,$=!0){let q=0;if(L){let Z=!1;if(H!==null){let Te=H.texture.format;Z=g.has(Te)}if(Z){let Te=H.texture.type,De=m.has(Te),Ee=G.getClearColor(),Ce=G.getClearAlpha(),He=Ee.r,nt=Ee.g,gt=Ee.b;De?(y[0]=He,y[1]=nt,y[2]=gt,y[3]=Ce,X.clearBufferuiv(X.COLOR,0,y)):(M[0]=He,M[1]=nt,M[2]=gt,M[3]=Ce,X.clearBufferiv(X.COLOR,0,M))}else q|=X.COLOR_BUFFER_BIT}W&&(q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&X.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),D=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),G.dispose(),Se.dispose(),ee.dispose(),je.dispose(),qe.dispose(),B.dispose(),de.dispose(),Y.dispose(),_e.dispose(),Ge.dispose(),ae.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",hu),fe.removeEventListener("sessionend",uu),ki.stop()};function Xe(L){L.preventDefault(),Zl("WebGLRenderer: Context Lost."),A=!0}function ct(){Zl("WebGLRenderer: Context Restored."),A=!1;let L=Yt.autoReset,W=ve.enabled,$=ve.autoUpdate,q=ve.needsUpdate,Z=ve.type;lt(),Yt.autoReset=L,ve.enabled=W,ve.autoUpdate=$,ve.needsUpdate=q,ve.type=Z}function Re(L){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Rt(L){let W=L.target;W.removeEventListener("dispose",Rt),rn(W)}function rn(L){Ei(L),qe.remove(L)}function Ei(L){let W=qe.get(L).programs;W!==void 0&&(W.forEach(function($){ae.releaseProgram($)}),L.isShaderMaterial&&ae.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,$,q,Z,Te){W===null&&(W=pt);let De=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=qp(L,W,$,q,Z);be.setMaterial(q,De);let Ce=$.index,He=1;if(q.wireframe===!0){if(Ce=Y.getWireframeAttribute($),Ce===void 0)return;He=2}let nt=$.drawRange,gt=$.attributes.position,Fe=nt.start*He,xt=(nt.start+nt.count)*He;Te!==null&&(Fe=Math.max(Fe,Te.start*He),xt=Math.min(xt,(Te.start+Te.count)*He)),Ce!==null?(Fe=Math.max(Fe,0),xt=Math.min(xt,Ce.count)):gt!=null&&(Fe=Math.max(Fe,0),xt=Math.min(xt,gt.count));let jt=xt-Fe;if(jt<0||jt===1/0)return;_e.setup(Z,q,Ee,$,Ce);let Bt,Dt=K;if(Ce!==null&&(Bt=P.get(Ce),Dt=Me,Dt.setIndex(Bt)),Z.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*Et()),Dt.setMode(X.LINES)):Dt.setMode(X.TRIANGLES);else if(Z.isLine){let xn=q.linewidth;xn===void 0&&(xn=1),be.setLineWidth(xn*Et()),Z.isLineSegments?Dt.setMode(X.LINES):Z.isLineLoop?Dt.setMode(X.LINE_LOOP):Dt.setMode(X.LINE_STRIP)}else Z.isPoints?Dt.setMode(X.POINTS):Z.isSprite&&Dt.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let xn=Z._multiDrawStarts,Be=Z._multiDrawCounts,bn=Z._multiDrawCount,bt=Ce?P.get(Ce).bytesPerElement:1,Wi=qe.get(q).currentProgram.getUniforms();for(let _n=0;_n<bn;_n++)Wi.setValue(X,"_gl_DrawID",_n),Dt.render(xn[_n]/bt,Be[_n])}else if(Z.isInstancedMesh)Dt.renderInstances(Fe,jt,Z.count);else if($.isInstancedBufferGeometry){let xn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Be=Math.min($.instanceCount,xn);Dt.renderInstances(Fe,jt,Be)}else Dt.render(Fe,jt)};function lu(L,W,$,q){D!==null&&L.isNodeMaterial&&D.setObject(q,L),ge===!0&&te.setState(L,$,!1),L.transparent===!0&&L.side===Ut&&L.forceSinglePass===!1?(L.side=mn,L.needsUpdate=!0,nr(L,W,q),L.side=si,L.needsUpdate=!0,nr(L,W,q),L.side=Ut):nr(L,W,q)}this.compile=function(L,W,$=null){$===null&&($=L),D!==null&&D.renderStart(L,W,$),b=ee.get($),b.init(W),E.push(b),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),L!==$&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Pe=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Pe),ge===!0&&te.setGlobalState(this.clippingPlanes,W),D!==null&&ve.render(b.state.shadowsArray,$,W);let q=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){let Ee=Te[De];lu(Ee,$,W,Z),q.add(Ee)}else lu(Te,$,W,Z),q.add(Te)}),b=E.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(L,W,$=null){let q=this.compile(L,W,$);return new Promise(Z=>{function Te(){if(q.forEach(function(De){let Ce=qe.get(De).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(De)}),q.size===0){Z(L);return}setTimeout(Te,10)}dt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let kc=null;function Wp(L){kc&&kc(L)}function hu(){ki.stop()}function uu(){ki.start()}let ki=new ff;ki.setAnimationLoop(Wp),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(L){kc=L,fe.setAnimationLoop(L),L===null?ki.stop():ki.start()},fe.addEventListener("sessionstart",hu),fe.addEventListener("sessionend",uu),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(L,W);let $=fe.enabled===!0&&fe.isPresenting===!0,q=R!==null&&(H===null||$)&&R.begin(S,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(W),W=fe.getCamera()),L.isScene===!0&&L.onBeforeRender(S,L,W,H),b=ee.get(L,E.length),b.init(W),b.state.textureUnits=je.getTextureUnits(),E.push(b),we.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ye.setFromArrayCamera(W):le.setFromProjectionMatrix(we,Hn,W.reversedDepth),Pe=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Pe),T=Se.get(L,_.length),T.init(),_.push(T),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let De=S.xr.getDepthSensingMesh();De!==null&&Wc(De,W,-1/0,S.sortObjects)}Wc(L,W,0,S.sortObjects),T.finish(),D!==null&&D.updateLights(b.state.lightsArray),S.sortObjects===!0&&T.sort(Ue,vt),mt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,mt&&G.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),ge===!0&&te.beginShadows();let Z=b.state.shadowsArray;if(ve.render(Z,L,W),ge===!0&&te.endShadows(),(q&&R.hasRenderPass())===!1){let De=T.opaque,Ee=T.transmissive;if(b.setupLights(),W.isArrayCamera){let Ce=W.cameras;if(Ee.length>0)for(let He=0,nt=Ce.length;He<nt;He++){let gt=Ce[He];fu(De,Ee,L,gt)}mt&&G.render(L);for(let He=0,nt=Ce.length;He<nt;He++){let gt=Ce[He];du(T,L,gt,gt.viewport)}}else Ee.length>0&&fu(De,Ee,L,W),mt&&G.render(L),du(T,L,W)}H!==null&&U===0&&(je.updateMultisampleRenderTarget(H),je.updateRenderTargetMipmap(H)),q&&R.end(S),L.isScene===!0&&L.onAfterRender(S,L,W),_e.resetDefaultState(),F=-1,O=null,E.pop(),E.length>0?(b=E[E.length-1],je.setTextureUnits(b.state.textureUnits),ge===!0&&te.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function Wc(L,W,$,q){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)$=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let De=W.isArrayCamera?ye:le;if(!L.frustumCulled||L.intersectsFrustum(De)){q&&ze.setFromMatrixPosition(L.matrixWorld).applyMatrix4(we);let Ee=de.update(L),Ce=L.material;Ce.visible&&T.push(L,Ee,Ce,$,ze.z,null,W)}}else if(L.isMesh||L.isLine||L.isPoints){let De=W.isArrayCamera?ye:le;if(!L.frustumCulled||L.intersectsFrustum(De)){let Ee=de.update(L),Ce=L.material;if(q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ze.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ze.copy(Ee.boundingSphere.center)),ze.applyMatrix4(L.matrixWorld).applyMatrix4(we)),Array.isArray(Ce)){let He=Ee.groups;for(let nt=0,gt=He.length;nt<gt;nt++){let Fe=He[nt],xt=Ce[Fe.materialIndex];xt&&xt.visible&&T.push(L,Ee,xt,$,ze.z,Fe,W)}}else Ce.visible&&T.push(L,Ee,Ce,$,ze.z,null,W)}}}let Te=L.children;for(let De=0,Ee=Te.length;De<Ee;De++)Wc(Te[De],W,$,q)}function du(L,W,$,q){let{opaque:Z,transmissive:Te,transparent:De}=L;b.setupLightsView($),ge===!0&&te.setGlobalState(S.clippingPlanes,$),q&&be.viewport(V.copy(q)),Z.length>0&&Mo(Z,W,$),Te.length>0&&Mo(Te,W,$),De.length>0&&Mo(De,W,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function fu(L,W,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Fe=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Pn(1,1,{generateMipmaps:!0,type:Fe?Qn:Rn,minFilter:vi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Te=b.state.transmissionRenderTarget[q.id],De=q.viewport||V;Te.setSize(De.z*S.transmissionResolutionScale,De.w*S.transmissionResolutionScale);let Ee=S.getRenderTarget(),Ce=S.getActiveCubeFace(),He=S.getActiveMipmapLevel();S.setRenderTarget(Te),S.getClearColor(J),he=S.getClearAlpha(),he<1&&S.setClearColor(16777215,.5),S.clear(),mt&&G.render($);let nt=S.toneMapping;S.toneMapping=ri;let gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),ge===!0&&te.setGlobalState(S.clippingPlanes,q),Mo(L,$,q),je.updateMultisampleRenderTarget(Te),je.updateRenderTargetMipmap(Te),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let xt=0,jt=W.length;xt<jt;xt++){let Bt=W[xt],{object:Dt,geometry:xn,material:Be,group:bn}=Bt;if(Be.side===Ut&&Dt.layers.test(q.layers)){let bt=Be.side;Be.side=mn,Be.needsUpdate=!0,pu(Dt,$,q,xn,Be,bn),Be.side=bt,Be.needsUpdate=!0,Fe=!0}}Fe===!0&&(je.updateMultisampleRenderTarget(Te),je.updateRenderTargetMipmap(Te))}S.setRenderTarget(Ee,Ce,He),S.setClearColor(J,he),gt!==void 0&&(q.viewport=gt),S.toneMapping=nt}function Mo(L,W,$){let q=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,Te=L.length;Z<Te;Z++){let De=L[Z],{object:Ee,geometry:Ce,group:He}=De,nt=De.material;nt.allowOverride===!0&&q!==null&&(nt=q),Ee.layers.test($.layers)&&pu(Ee,W,$,Ce,nt,He)}}function pu(L,W,$,q,Z,Te){D!==null&&Z.isNodeMaterial&&D.setObject(L,Z),L.onBeforeRender(S,W,$,q,Z,Te),L.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(S,W,$,q,L,Te),Z.transparent===!0&&Z.side===Ut&&Z.forceSinglePass===!1?(Z.side=mn,Z.needsUpdate=!0,S.renderBufferDirect($,W,q,Z,L,Te),Z.side=si,Z.needsUpdate=!0,S.renderBufferDirect($,W,q,Z,L,Te),Z.side=Ut):S.renderBufferDirect($,W,q,Z,L,Te),L.onAfterRender(S,W,$,q,Z,Te)}function mu(L){let W=0;for(let $ of L)$.texture!==null&&W++;return W}function nr(L,W,$){W.isScene!==!0&&(W=pt);let q=qe.get(L),Z=b.state.lights,Te=b.state.shadowsArray,De=Z.state.version,Ee=ae.getParameters(L,Z.state,Te,W,$,b.state.lightProbeGridArray),Ce=ae.getProgramCacheKey(Ee),He=q.programs;q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,q.fog=W.fog;let nt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;q.envMap=B.get(L.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,He===void 0&&(L.addEventListener("dispose",Rt),He=new Map,q.programs=He,q.programVariants=new Map);let gt=He.get(Ce);if(gt!==void 0){if(q.currentProgram===gt&&q.lightsStateVersion===De)return xu(L,Ee),gt}else Ee.uniforms=ae.getUniforms(L),D!==null&&L.isNodeMaterial&&D.build(L,$,Ee),L.onBeforeCompile(Ee,S),gt=ae.acquireProgram(Ee,Ce),He.set(Ce,gt),q.uniforms=Ee.uniforms;let Fe=q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Fe.clippingPlanes=te.uniform),xu(L,Ee),q.needsLights=Zp(L),q.lightsStateVersion=De,q.needsLights&&(Fe.ambientLightColor.value=Z.state.ambient,Fe.lightProbe.value=Z.state.probe,Fe.sunLights.value=Z.state.sun,Fe.sunLightShadows.value=Z.state.sunShadow,Fe.directionalLights.value=Z.state.directional,Fe.directionalLightShadows.value=Z.state.directionalShadow,Fe.spotLights.value=Z.state.spot,Fe.spotLightShadows.value=Z.state.spotShadow,Fe.rectAreaLights.value=Z.state.rectArea,Fe.ltc_1.value=Z.state.rectAreaLTC1,Fe.ltc_2.value=Z.state.rectAreaLTC2,Fe.pointLights.value=Z.state.point,Fe.pointLightShadows.value=Z.state.pointShadow,Fe.hemisphereLights.value=Z.state.hemi,Fe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Fe.sunShadowCascade.value=Z.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Z.state.spotLightMatrix,Fe.spotLightMap.value=Z.state.spotLightMap,Fe.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=mu(b.state.lightProbeGridArray),q.currentProgram=gt,q.uniformsList=null,gt}function Xp(L,W,$,q,Z){let Te=qe.get(L),De=Te.currentProgram.id+","+q+","+Z,Ee=Te.programVariants.get(De);return Ee===void 0?(Ee=nr(L,W,$),Te.programVariants.set(De,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=q,Te.toneMapping=Z),Ee}function gu(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Ys.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function xu(L,W){let $=qe.get(L);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function qp(L,W,$,q,Z){W.isScene!==!0&&(W=pt),je.resetTextureUnits();let Te=W.fog,De=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?W.environment:null,Ee=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_t.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,He=B.get(q.envMap||De,Ce),nt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,gt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Fe=!!$.morphAttributes.position,xt=!!$.morphAttributes.normal,jt=!!$.morphAttributes.color,Bt=ri;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Bt=S.toneMapping);let Dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xn=Dt!==void 0?Dt.length:0,Be=qe.get(q),bn=b.state.lights;if(ge===!0&&(Pe===!0||L!==O)){let Wt=L===O&&q.id===F;te.setState(q,L,Wt)}let bt=!1,Wi=!1;q.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==bn.state.version||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==He||q.fog===!0&&Be.fog!==Te||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==te.numPlanes||Be.numIntersection!==te.numIntersection)||Be.vertexAlphas!==nt||Be.vertexTangents!==gt||Be.morphTargets!==Fe||Be.morphNormals!==xt||Be.morphColors!==jt||Be.morphTargetsCount!==xn||Be.numLightProbeGrids!==mu(b.state.lightProbeGridArray)?bt=!0:(Be.outputColorSpace!==Ee||Be.toneMapping!==Bt)&&(Wi=!0):(bt=!0,Be.__version=q.version);let _n=Be.currentProgram;(bt===!0||Wi===!0)&&(_n=Wi===!0?Xp(q,W,Z,Ee,Bt):nr(q,W,Z),D&&q.isNodeMaterial&&D.onUpdateProgram(q,_n,Be));let Eo=!1,bi=!1,Xi=!1,Mt=_n.getUniforms(),dn=Be.uniforms;if(be.useProgram(_n.program)&&(Eo=!0,bi=!0,Xi=!0),q.id!==F&&(F=q.id,bi=!0),Eo||O!==L){be.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Mt.setValue(X,"projectionMatrix",L.projectionMatrix),Mt.setValue(X,"viewMatrix",L.matrixWorldInverse);let on=Mt.map.cameraPosition;on!==void 0&&on.setValue(X,it.setFromMatrixPosition(L.matrixWorld)),Lt.logarithmicDepthBuffer&&Mt.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Mt.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),O!==L&&(O=L,bi=!0,Xi=!0)}if(Be.needsLights&&(bn.state.sunShadowMap.length>0&&Mt.setValue(X,"sunShadowMap",bn.state.sunShadowMap,je),bn.state.directionalShadowMap.length>0&&Mt.setValue(X,"directionalShadowMap",bn.state.directionalShadowMap,je),bn.state.spotShadowMap.length>0&&Mt.setValue(X,"spotShadowMap",bn.state.spotShadowMap,je),bn.state.pointShadowMap.length>0&&Mt.setValue(X,"pointShadowMap",bn.state.pointShadowMap,je)),Z.isSkinnedMesh){Mt.setOptional(X,Z,"bindMatrix"),Mt.setOptional(X,Z,"bindMatrixInverse");let Wt=Z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Mt.setValue(X,"boneTexture",Wt.boneTexture,je))}Z.isBatchedMesh&&(Mt.setOptional(X,Z,"batchingTexture"),Mt.setValue(X,"batchingTexture",Z._matricesTexture,je),Mt.setOptional(X,Z,"batchingIdTexture"),Mt.setValue(X,"batchingIdTexture",Z._indirectTexture,je),Mt.setOptional(X,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(X,"batchingColorTexture",Z._colorsTexture,je));let Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ie.update(Z,$,_n),(bi||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,Mt.setValue(X,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&W.environment!==null&&(dn.envMapIntensity.value=W.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=nv()),bi){if(Mt.setValue(X,"toneMappingExposure",S.toneMappingExposure),Be.needsLights&&Yp(dn,Xi),Te&&q.fog===!0&&xe.refreshFogUniforms(dn,Te),xe.refreshMaterialUniforms(dn,q,ue,pe,b.state.transmissionRenderTarget[L.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Wt=v,on=0;for(let li of b.state.lightProbeGridArray)li.texture!==null&&(Wt.textures[on]=li.texture,Wt.min[on]=li.boundingBox.min,Wt.max[on]=li.boundingBox.max,Wt.resolution[on]=li.resolution,on++);for(let li in Wt)Wt[li].length=on;dn.probesSH.value=Wt.textures,dn.probesMin.value=Wt.min,dn.probesMax.value=Wt.max,dn.probesResolution.value=Wt.resolution}Ys.upload(X,gu(Be),dn,je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ys.upload(X,gu(Be),dn,je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Mt.setValue(X,"center",Z.center),Mt.setValue(X,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(X,"normalMatrix",Z.normalMatrix),Mt.setValue(X,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Wt=q.uniformsGroups;for(let on=0,li=Wt.length;on<li;on++){let yu=Wt[on];Ge.update(yu,_n),Ge.bind(yu,_n)}}return _n}function Yp(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.sunLights.needsUpdate=W,L.sunLightShadows.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Zp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,W,$){let q=qe.get(L);q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qe.get(L.texture).__webglTexture=W,qe.get(L.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let $=qe.get(L);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,$=0){H=L,N=W,U=$;let q=null,Z=!1,Te=!1;if(L){let Ee=qe.get(L);if(Ee.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(X.FRAMEBUFFER,Ee.__webglFramebuffer),V.copy(L.viewport),j.copy(L.scissor),oe=L.scissorTest,be.viewport(V),be.scissor(j),be.setScissorTest(oe),F=-1;return}else if(Ee.__webglFramebuffer===void 0)je.setupRenderTarget(L);else if(Ee.__hasExternalTextures)je.rebindTextures(L,qe.get(L.texture).__webglTexture,qe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let nt=L.depthTexture;if(Ee.__boundDepthTexture!==nt){if(nt!==null&&qe.has(nt)&&(L.width!==nt.image.width||L.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(L)}}let Ce=L.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let He=qe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(He[W])?q=He[W][$]:q=He[W],Z=!0):L.samples>0&&je.useMultisampledRTT(L)===!1?q=qe.get(L).__webglMultisampledFramebuffer:Array.isArray(He)?q=He[$]:q=He,V.copy(L.viewport),j.copy(L.scissor),oe=L.scissorTest}else V.copy(Ye).multiplyScalar(ue).floor(),j.copy(ut).multiplyScalar(ue).floor(),oe=ft;if($!==0&&(q=C),be.bindFramebuffer(X.FRAMEBUFFER,q)&&be.drawBuffers(L,q),be.viewport(V),be.scissor(j),be.setScissorTest(oe),Z){let Ee=qe.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee.__webglTexture,$)}else if(Te){let Ee=W;for(let Ce=0;Ce<L.textures.length;Ce++){let He=qe.get(L.textures[Ce]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ce,He.__webglTexture,$,Ee)}}else if(L!==null&&$!==0){let Ee=qe.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ee.__webglTexture,$)}F=-1};function _u(L){let W=qe.get(L);return(W.__readFormat!==L.format||W.__readType!==L.type)&&(W.__readFormat=L.format,W.__readType=L.type,W.__formatReadable=Lt.textureFormatReadable(L.format),W.__typeReadable=Lt.textureTypeReadable(L.type)),W}this.readRenderTargetPixels=function(L,W,$,q,Z,Te,De,Ee=0){if(!(L&&L.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=qe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){be.bindFramebuffer(X.FRAMEBUFFER,Ce);try{let He=L.textures[Ee],nt=He.format,gt=He.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);let Fe=_u(He);if(Fe.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-q&&$>=0&&$<=L.height-Z&&X.readPixels(W,$,q,Z,me.convert(nt),me.convert(gt),Te)}finally{let He=H!==null?qe.get(H).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(L,W,$,q,Z,Te,De,Ee=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=qe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&De!==void 0&&(Ce=Ce[De],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(W>=0&&W<=L.width-q&&$>=0&&$<=L.height-Z){be.bindFramebuffer(X.FRAMEBUFFER,Ce);let He=L.textures[Ee],nt=He.format,gt=He.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);let Fe=_u(He);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,xt),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(W,$,q,Z,me.convert(nt),me.convert(gt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let jt=H!==null?qe.get(H).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,jt);let Bt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Dd(X,Bt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,xt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(xt),X.deleteSync(Bt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(L.image.width*q),Te=Math.floor(L.image.height*q),De=W!==null?W.x:0,Ee=W!==null?W.y:0;je.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,$,0,0,De,Ee,Z,Te),be.unbindTexture()},this.copyTextureToTexture=function(L,W,$=null,q=null,Z=0,Te=0){let De,Ee,Ce,He,nt,gt,Fe,xt,jt,Bt=L.isCompressedTexture?L.mipmaps[Te]:L.image;if($!==null)De=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,He=$.min.x,nt=$.min.y,gt=$.isBox3?$.min.z:0;else{let Mt=Math.pow(2,-Z);De=Math.floor(Bt.width*Mt),Ee=Math.floor(Bt.height*Mt),L.isDataArrayTexture?Ce=Bt.depth:L.isData3DTexture?Ce=Math.floor(Bt.depth*Mt):Ce=1,He=0,nt=0,gt=0}q!==null?(Fe=q.x,xt=q.y,jt=q.z):(Fe=0,xt=0,jt=0);let Dt=me.convert(W.format),xn=me.convert(W.type),Be;W.isData3DTexture?(je.setTexture3D(W,0),Be=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(je.setTexture2DArray(W,0),Be=X.TEXTURE_2D_ARRAY):(je.setTexture2D(W,0),Be=X.TEXTURE_2D),be.activeTexture(X.TEXTURE0),be.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),be.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),be.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let bn=be.getParameter(X.UNPACK_ROW_LENGTH),bt=be.getParameter(X.UNPACK_IMAGE_HEIGHT),Wi=be.getParameter(X.UNPACK_SKIP_PIXELS),_n=be.getParameter(X.UNPACK_SKIP_ROWS),Eo=be.getParameter(X.UNPACK_SKIP_IMAGES);be.pixelStorei(X.UNPACK_ROW_LENGTH,Bt.width),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Bt.height),be.pixelStorei(X.UNPACK_SKIP_PIXELS,He),be.pixelStorei(X.UNPACK_SKIP_ROWS,nt),be.pixelStorei(X.UNPACK_SKIP_IMAGES,gt);let bi=L.isDataArrayTexture||L.isData3DTexture,Xi=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let Mt=qe.get(L),dn=qe.get(W),Yn=qe.get(Mt.__renderTarget),Wt=qe.get(dn.__renderTarget);be.bindFramebuffer(X.READ_FRAMEBUFFER,Yn.__webglFramebuffer),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let on=0;on<Ce;on++)bi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(L).__webglTexture,Z,gt+on),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,Te,jt+on)),X.blitFramebuffer(He,nt,He+De,nt+Ee,Fe,xt,Fe+De,xt+Ee,X.DEPTH_BUFFER_BIT,X.NEAREST);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||qe.has(L)){let Mt=qe.get(L),dn=qe.get(W);be.bindFramebuffer(X.READ_FRAMEBUFFER,w),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let Yn=0;Yn<Ce;Yn++)bi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Mt.__webglTexture,Z,gt+Yn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Mt.__webglTexture,Z),Xi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,dn.__webglTexture,Te,jt+Yn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,dn.__webglTexture,Te),Z!==0?X.blitFramebuffer(He,nt,He+De,nt+Ee,Fe,xt,Fe+De,xt+Ee,X.COLOR_BUFFER_BIT,X.NEAREST):Xi?X.copyTexSubImage3D(Be,Te,Fe,xt,jt+Yn,He,nt,De,Ee):X.copyTexSubImage2D(Be,Te,Fe,xt,He,nt,De,Ee);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Xi?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Be,Te,Fe,xt,jt,De,Ee,Ce,Dt,xn,Bt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Be,Te,Fe,xt,jt,De,Ee,Ce,Dt,Bt.data):X.texSubImage3D(Be,Te,Fe,xt,jt,De,Ee,Ce,Dt,xn,Bt):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Te,Fe,xt,De,Ee,Dt,xn,Bt.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Te,Fe,xt,Bt.width,Bt.height,Dt,Bt.data):X.texSubImage2D(X.TEXTURE_2D,Te,Fe,xt,De,Ee,Dt,xn,Bt);be.pixelStorei(X.UNPACK_ROW_LENGTH,bn),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,bt),be.pixelStorei(X.UNPACK_SKIP_PIXELS,Wi),be.pixelStorei(X.UNPACK_SKIP_ROWS,_n),be.pixelStorei(X.UNPACK_SKIP_IMAGES,Eo),Te===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Be),be.unbindTexture()},this.initRenderTarget=function(L){qe.get(L).__webglFramebuffer===void 0&&je.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?je.setTextureCube(L,0):L.isData3DTexture?je.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?je.setTexture2DArray(L,0):je.setTexture2D(L,0),be.unbindTexture()},this.resetState=function(){N=0,U=0,H=null,be.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var vc=class extends Qi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new pn;e.deleteAttribute("uv");let t=new Ve({side:mn}),n=new Ve,s=new zr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new k(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Sr(e,n,6),a=new Vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new k(e,$s(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new k(e,$s(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new k(e,$s(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new k(e,$s(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new k(e,$s(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new k(e,$s(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $s(i){return new Fr({color:0,emissive:16777215,emissiveIntensity:i})}function Sf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function en(i=512,e=1){let[t,n]=Sf(i,i),s=n.createImageData(i,i),r=1337,o=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<i*i;l++){let c=128+(o()-.5)*90*e;s.data[l*4]=s.data[l*4+1]=s.data[l*4+2]=c,s.data[l*4+3]=255}n.putImageData(s,0,0),n.filter="blur(0.6px)",n.drawImage(t,0,0);let a=new Mn(t);return a.wrapS=a.wrapT=gi,a.repeat.set(3,3),a.colorSpace=kn,a}function Tf(i=512){let[e,t]=Sf(i,i);t.fillStyle="#808080",t.fillRect(0,0,i,i);let n=99,s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<2600;o++){let a=s()*i,l=s()*i,c=2+s()*7,h=t.createRadialGradient(a,l,0,a,l,c),u=s()>.5?255:0;h.addColorStop(0,`rgba(${u},${u},${u},0.16)`),h.addColorStop(1,`rgba(${u},${u},${u},0)`),t.fillStyle=h,t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}let r=new Mn(e);return r.wrapS=r.wrapT=gi,r.repeat.set(4,1),r.colorSpace=kn,r}var io=new z;function Wn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let c=.5*o/(o+a),h=1-io.angleTo(i)/l;return Math.sign(io[t])===1?h*c:a/(o+a)+c+c*(1-h)}var so=class i extends pn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new z,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[y+0]=Wn(x,c,"z","y",r,n),d[y+1]=1-Wn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Wn(x,c,"z","y",r,n),d[y+1]=1-Wn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-Wn(x,c,"x","z",r,e),d[y+1]=Wn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Wn(x,c,"x","z",r,e),d[y+1]=1-Wn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Wn(x,c,"x","y",r,e),d[y+1]=1-Wn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=Wn(x,c,"x","y",r,e),d[y+1]=1-Wn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var wf=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),e);function iv(i,e,t,n){return new se(i*wf(Math.cos(n),2/t),e*wf(Math.sin(n),2/t))}function gn(i,e,t,n,{rings:s=18,seg:r=128,flipU:o=!1}={}){let a=[],l=[],c=[];a.push(0,0,n(0,0)),l.push(.5,.5);for(let u=1;u<=s;u++){let f=u/s;for(let d=0;d<r;d++){let p=iv(i,e,t,d/r*Math.PI*2).multiplyScalar(f);a.push(p.x,p.y,n(p.x/i,p.y/e)),l.push(o?.5-p.x/(2*i):.5+p.x/(2*i),.5+p.y/(2*e))}}for(let u=0;u<r;u++)c.push(0,1+u,1+(u+1)%r);for(let u=1;u<s;u++){let f=1+(u-1)*r,d=1+u*r;for(let p=0;p<r;p++){let x=(p+1)%r;c.push(f+p,d+p,d+x,f+p,d+x,f+x)}}let h=new zt;return h.setAttribute("position",new Je(a,3)),h.setAttribute("uv",new Je(l,2)),h.setIndex(c),h.computeVertexNormals(),h}var sT=en(),rT=Tf();function un(i=[22,28]){return new Gn({transparent:!0,depthWrite:!1,blending:kr,uniforms:{uTime:{value:0},uColor:{value:new re(5941759)},uHover:{value:new se(-9,-9)},uHoverAmt:{value:0},uRipple:{value:new z(.5,.5,-10)},uSwipe:{value:new Ot(0,0,0,-10)},uEnabled:{value:1},uGrid:{value:new se(i[0],i[1])}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      uniform float uTime, uHoverAmt, uEnabled;
      uniform vec3 uColor, uRipple;
      uniform vec2 uHover, uGrid;
      uniform vec4 uSwipe;
      varying vec2 vUv;
      void main() {
        vec2 g = vUv * uGrid;
        vec2 cell = fract(g) - 0.5;
        float dotMask = smoothstep(0.18, 0.08, length(cell));
        vec2 c = (floor(g) + 0.5) / uGrid;
        float edge = smoothstep(0.5, 0.36, length((vUv - 0.5) * vec2(1.0, 0.95)));

        float hover = uHoverAmt * smoothstep(0.22, 0.0, distance(c, uHover));
        float age = uTime - uRipple.z;
        float ring = age > 0.0 && age < 1.2 ? smoothstep(0.05, 0.0, abs(distance(c, uRipple.xy) - age * 0.55)) * (1.0 - age / 1.2) : 0.0;
        // Swipe: a glowing head travelling along direction uSwipe.xy, started at time uSwipe.w.
        float sAge = uTime - uSwipe.w;
        float swipe = 0.0;
        if (sAge > 0.0 && sAge < 0.9) {
          float prog = sAge / 0.9;
          vec2 p = vec2(0.5) + uSwipe.xy * (prog - 0.5) * 0.75;
          vec2 q = c - p;
          float along = dot(q, uSwipe.xy);
          float across = length(q - uSwipe.xy * along);
          float trail = smoothstep(0.08, 0.0, across) * smoothstep(-0.3, 0.0, along) * smoothstep(0.05, 0.0, along);
          swipe = trail * (1.0 - prog);
        }
        float idle = 0.05 + 0.03 * sin(uTime * 1.6 + c.y * 9.0);
        float a = dotMask * edge * (idle * uEnabled + hover * 1.4 + ring * 1.8 + swipe * 2.0);
        gl_FragColor = vec4(uColor * a, a);
      }
    `})}var us={a:.33,b:.45,n:2.25,depth:.2,bevel:.075,bevelSize:.055,taper:.075},oT=us.a+us.bevelSize,aT=us.b+us.bevelSize,cT=us.bevel,lT=us.depth+2*us.bevel;var ro={},st=(i,e)=>ro[i]||(ro[i]=e()),yh=()=>Object.keys(ro);function Rf(i){let e={},t=[];for(let n of i){let s=ro[n],r={};for(let[o,a]of Object.entries(s.attributes))r[o]={array:a.array,itemSize:a.itemSize,normalized:a.normalized},t.push(a.array.buffer);s.index&&t.push(s.index.array.buffer),e[n]={attrs:r,index:s.index?s.index.array:null,groups:s.groups},delete ro[n]}return{data:e,transfer:t}}var wn=(i,e,t,n)=>(s,r,o)=>Math.hypot(s-i,r-e,o-t)-n,tn=(i,e,t,n,s,r)=>(o,a,l)=>{let c=(o-i)/n,h=(a-e)/s,u=(l-t)/r,f=Math.hypot(c,h,u),d=Math.hypot(c/n,h/s,u/r);return d<1e-9?-Math.min(n,s,r):f*(f-1)/d},Ke=(i,e,t,n,s,r,o)=>(a,l,c)=>{let h=a-i,u=l-e,f=c-t,d=n-i,p=s-e,x=r-t,g=Math.max(0,Math.min(1,(h*d+u*p+f*x)/(d*d+p*p+x*x)));return Math.hypot(h-d*g,u-p*g,f-x*g)-o},Hi=(i,e,t,n,s,r)=>(o,a,l)=>{let c=Math.hypot(a-e,l-t)-n+r,h=Math.abs(o-i)-s+r;return Math.min(Math.max(c,h),0)+Math.hypot(Math.max(c,0),Math.max(h,0))-r},Pt=(i,e,t,n,s,r,o)=>(a,l,c)=>{let h=Math.abs(a-i)-n+o,u=Math.abs(l-e)-s+o,f=Math.abs(c-t)-r+o;return Math.hypot(Math.max(h,0),Math.max(u,0),Math.max(f,0))+Math.min(Math.max(h,u,f),0)-o};function sv(i,e,t,n,s){let r=Math.abs(i)-t+s,o=Math.abs(e)-n+s;return Math.hypot(Math.max(r,0),Math.max(o,0))+Math.min(Math.max(r,o),0)-s}var yt=(i,e,t,n,s,r)=>(o,a,l)=>{let c=sv(o,l,i,e,t),h=(n+s)/2,u=(s-n)/2,f=c+r,d=Math.abs(a-h)-u+r;return Math.min(Math.max(f,d),0)+Math.hypot(Math.max(f,0),Math.max(d,0))-r};var ke=(i,e,t)=>{if(t<=0)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25},Q=(i,e,t)=>-ke(-i,-e,t),Ks=(i,...e)=>(t,n,s)=>e.reduce((r,o,a)=>a===0?o(t,n,s):ke(r,o(t,n,s),i),0);var rv=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function tt(i,e,t,n,{classify:s=null,mix:r=null,uvScale:o=3}={}){let a=Math.ceil((t[0]-e[0])/n)+1,l=Math.ceil((t[1]-e[1])/n)+1,c=Math.ceil((t[2]-e[2])/n)+1,h=new Float32Array(a*l*c),u=(C,w,I)=>C+a*(w+l*I);for(let C=0;C<c;C++){let w=e[2]+C*n;for(let I=0;I<l;I++){let N=e[1]+I*n;for(let U=0;U<a;U++)h[u(U,I,C)]=i(e[0]+U*n,N,w)}}let f=new Int32Array((a-1)*(l-1)*(c-1)).fill(-1),d=(C,w,I)=>C+(a-1)*(w+(l-1)*I),p=[],x=new Float32Array(8);for(let C=0;C<c-1;C++)for(let w=0;w<l-1;w++)for(let I=0;I<a-1;I++){let N=0;for(let V=0;V<8;V++)x[V]=h[u(I+(V&1),w+(V>>1&1),C+(V>>2&1))],x[V]<0&&(N|=1<<V);if(N===0||N===255)continue;let U=0,H=0,F=0,O=0;for(let[V,j]of rv){if(x[V]<0==x[j]<0)continue;let oe=x[V]/(x[V]-x[j]);U+=(V&1)+((j&1)-(V&1))*oe,H+=(V>>1&1)+((j>>1&1)-(V>>1&1))*oe,F+=(V>>2&1)+((j>>2&1)-(V>>2&1))*oe,O++}f[d(I,w,C)]=p.length/3,p.push(e[0]+(I+U/O)*n,e[1]+(w+H/O)*n,e[2]+(C+F/O)*n)}let g=n*.25,m=(C,w,I,N)=>{N[0]=i(C+g,w,I)-i(C-g,w,I),N[1]=i(C,w+g,I)-i(C,w-g,I),N[2]=i(C,w,I+g)-i(C,w,I-g);let U=Math.hypot(N[0],N[1],N[2])||1;N[0]/=U,N[1]/=U,N[2]/=U},y=[0,0,0],M=new Float32Array(p.length);for(let C=0;C<p.length;C+=3){for(let w=0;w<2;w++){let I=i(p[C],p[C+1],p[C+2]);m(p[C],p[C+1],p[C+2],y);let N=Math.max(-n,Math.min(n,I));p[C]-=y[0]*N,p[C+1]-=y[1]*N,p[C+2]-=y[2]*N}m(p[C],p[C+1],p[C+2],y),M[C]=y[0],M[C+1]=y[1],M[C+2]=y[2]}let v=[],T=(C,w,I)=>{let N=p[C*3],U=p[C*3+1],H=p[C*3+2],F=p[w*3]-N,O=p[w*3+1]-U,V=p[w*3+2]-H,j=p[I*3]-N,oe=p[I*3+1]-U,J=p[I*3+2]-H,he=O*J-V*oe,ce=V*j-F*J,pe=F*oe-O*j,ue=M[C*3]+M[w*3]+M[I*3],Ue=M[C*3+1]+M[w*3+1]+M[I*3+1],vt=M[C*3+2]+M[w*3+2]+M[I*3+2];he*ue+ce*Ue+pe*vt<0?v.push(C,I,w):v.push(C,w,I)},b=(C,w,I,N)=>{C<0||w<0||I<0||N<0||(T(C,w,I),T(C,I,N))};for(let C=1;C<c-1;C++)for(let w=1;w<l-1;w++)for(let I=0;I<a-1;I++)h[u(I,w,C)]<0!=h[u(I+1,w,C)]<0&&b(f[d(I,w-1,C-1)],f[d(I,w,C-1)],f[d(I,w,C)],f[d(I,w-1,C)]);for(let C=1;C<c-1;C++)for(let w=0;w<l-1;w++)for(let I=1;I<a-1;I++)h[u(I,w,C)]<0!=h[u(I,w+1,C)]<0&&b(f[d(I-1,w,C-1)],f[d(I,w,C-1)],f[d(I,w,C)],f[d(I-1,w,C)]);for(let C=0;C<c-1;C++)for(let w=1;w<l-1;w++)for(let I=1;I<a-1;I++)h[u(I,w,C)]<0!=h[u(I,w,C+1)]<0&&b(f[d(I-1,w-1,C)],f[d(I,w-1,C)],f[d(I,w,C)],f[d(I-1,w,C)]);let _=new Float32Array(p.length/3*2);for(let C=0,w=0;C<p.length;C+=3,w+=2){let I=Math.abs(M[C]),N=Math.abs(M[C+1]),U=Math.abs(M[C+2]);I>=N&&I>=U?(_[w]=p[C+2]*o,_[w+1]=p[C+1]*o):N>=U?(_[w]=p[C]*o,_[w+1]=p[C+2]*o):(_[w]=p[C]*o,_[w+1]=p[C+1]*o)}let E=new zt;if(E.setAttribute("position",new Je(p,3)),E.setAttribute("normal",new Je(M,3)),E.setAttribute("uv",new Je(_,2)),r){let C=new Float32Array(p.length/3);for(let w=0;w<p.length;w+=3)C[w/3]=r(p[w],p[w+1],p[w+2],M[w],M[w+1],M[w+2]);E.setAttribute("aMix",new Je(C,1))}if(!s)return E.setIndex(new cn(Uint32Array.from(v),1)),E;let R=[];for(let C=0;C<v.length;C+=3){let w=v[C]*3,I=v[C+1]*3,N=v[C+2]*3,U=s((p[w]+p[I]+p[N])/3,(p[w+1]+p[I+1]+p[N+1])/3,(p[w+2]+p[I+2]+p[N+2])/3,(M[w]+M[I]+M[N])/3,(M[w+1]+M[I+1]+M[N+1])/3,(M[w+2]+M[I+2]+M[N+2])/3)||0;(R[U]||=[]).push(v[C],v[C+1],v[C+2])}let S=R.reduce((C,w)=>C+(w?w.length:0),0),A=new Uint32Array(S),D=0;return R.forEach((C,w)=>{!C||!C.length||(E.addGroup(D,C.length,w),A.set(C,D),D+=C.length)}),E.setIndex(new cn(A,1)),E}function Ft(i,e,t,n=1){let s=e.clone(),r=0;for(let o=0;o<200&&r<n;o++){let a=i(s.x,s.y,s.z);if(a>-1e-4&&a<1e-4)break;let l=Math.max(Math.abs(a)*.7,1e-4)*Math.sign(-a);s.addScaledVector(t,l),r+=Math.abs(l)}return s}var ov=en(512,.7),Un=(i,e,t)=>new z(i,e,t),av=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function cv(i,e){let t=i.clone(),n=new re(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
varying float vMix;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),s.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uMetal2;
uniform float uCoat2;
varying float vMix;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, uMetal2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},t.customProgramCacheKey=()=>"twoTone-liberty",t}function lv(){let i=new Ie({color:2829619,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08});return{bud:cv(i,{color:1316120,roughness:.6,metalness:0,clearcoat:.1}),silicone:new Ie({side:Ut,color:1908258,roughness:.48,sheen:.5,sheenColor:new re(7041152),sheenRoughness:.5}),nozzleMesh:new Ve({color:328966,roughness:.9}),case:new Ie({color:1447706,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,bumpMap:ov,bumpScale:.05,sheen:.08,sheenColor:new re(5264476),sheenRoughness:.8}),inner:new Ie({color:526603,roughness:.38,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.45}),dark:new Ve({color:197380,roughness:1}),gold:new Ie({color:14264671,metalness:1,roughness:.25}),glass:new Ie({color:855568,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1})}}var $t={top:.1,bottom:-.5,wTop:.074,wBot:.064,t:.052,rr:.03},Mc={c:Un(-.105,.035,-.01),r:.138},ci={a:Un(-.15,.01,.01),b:Un(-.215,-.02,.05),r:.056};function hv(){let i=(o,a,l)=>{let c=Math.max($t.bottom,Math.min($t.top,a)),h=(c-$t.bottom)/($t.top-$t.bottom),u=$t.wBot+($t.wTop-$t.wBot)*h,d=Math.hypot(a-c,l)-u+$t.rr,p=Math.abs(o)-$t.t+$t.rr;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-$t.rr},e=wn(Mc.c.x,Mc.c.y,Mc.c.z,Mc.r),t=Ke(ci.a.x,ci.a.y,ci.a.z,ci.b.x,ci.b.y,ci.b.z,ci.r),n=Pt($t.t,$t.bottom+.075,0,.012,.018,.008,.007);return{f:(o,a,l)=>{let c=ke(i(o,a,l),e(o,a,l),.07);return c=ke(c,t(o,a,l),.05),c=Q(c,-n(o,a,l),.003),c},mix:o=>av(-.045,-.075,o)}}function uv(i,e){let t=new ne,n=[new se(.03,0)];for(let o=0;o<=24;o++){let a=o/24;n.push(new se(.044+.062*Math.sin(Math.min(1,(1-a)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,a*5)),a*.12))}let s=e(new k(new wt(n,48).rotateZ(Math.PI/2),i.silicone),"tips");s.scale.set(1,1,1.12);let r=new k(new Tt(.036,28).rotateY(-Math.PI/2),i.nozzleMesh);return r.position.x=-.118,t.add(s,r),t}function dv(i,e,t){let n=hv(),s=st("liberty-bud",()=>tt(n.f,[-.33,-.6,-.2],[.09,.22,.2],.0056,{mix:y=>n.mix(y)})),r=new ne,o=t(new k(s,e.bud),"mics"),a=new ne;a.add(uv(e,t));let l=new z().subVectors(ci.b,ci.a).normalize();a.position.copy(ci.b).addScaledVector(l,.01),a.quaternion.setFromUnitVectors(Un(-1,0,0),l);let c=a.position.x,h=new ne,u=[];for(let y=0;y<=16;y++)u.push(new se(.012+y/16*.1,-.018*Math.pow(1-y/16,1.5)));h.add(t(new k(new wt(u,48).rotateZ(Math.PI/2),e.driver),"driver"));let f=t(new k(new Ne(.042,.042,.035,32).rotateZ(Math.PI/2),e.magnet),"driver");f.position.x=.03,h.add(f),h.position.set(-.12,.03,0),h.visible=!1;let d=h.position.x,p=new k(gn(.052,.17,4,()=>0,{rings:10,seg:64}),un([7,26]));p.rotation.y=Math.PI/2,p.position.set($t.t+.0015,-.06,0),p.userData.part="touch",p.userData.side=i==="R"?1:0,p.renderOrder=2;let x=new Ve({color:131586,roughness:1,emissive:new re(0)}),g=t(new k(new Ct(.006,.02,4,10),x),"mics");g.position.set($t.t-.004,$t.bottom+.075,0);let m=t(new k(new Ct(.004,.024,4,10).rotateX(Math.PI/2),x),"mics");return m.position.set(0,$t.top+$t.wTop-.006,0),r.add(o,a,h,p,g,m),r.rotation.set(.1,0,-.08),r.position.y=.16,{group:r,head:o,tipGroup:a,driverGroup:h,touch:p,micMat:x,tipBase:c,drvBase:d}}var vh={hw:.6,hd:.47,r:.36,H:.9,LH:.34,rr:.24},Af=.0105;function fv(){let{hw:i,hd:e,r:t,H:n,LH:s,rr:r}=vh,o=n-s,a=.03,l=.005,c=yt(i,e,t,0,n,r),h=(y,M,v)=>{let T=1+.045*Math.max(0,Math.min(1,(o-M)/o))-.02*Math.max(0,(M-o)/s),b=.04*Math.max(0,Math.min(1,(M-o)/s))*Math.max(0,1-(y/i)**2-(v/e)**2*.5);return c(y/T,M,v/T)*T-b},u=yt(i-a,e-a,t-a,o-.2,n-a-.01,Math.max(.03,r-a)),f=yt(i-a,e-a,t-a,o-.035,o+.2,.012),d=[-.26,.26].map(y=>{let M=tn(y,o-.08,-.17,.16,.14,.17),v=Ke(y,o-.12,-.08,y,o-.2,.24,.085);return(T,b,_)=>ke(M(T,b,_),v(T,b,_),.05)}),p=Pt(0,o-.085,e+.02,.12,.024,.06,.022),x=Pt(0,.1,e+.04,.05,.016,.06,.014);return{HB:o,outer:h,base:(y,M,v)=>{let T=Q(h(y,M,v),M-(o-l),.008);return T=Q(T,-f(y,M,v),.01),T=Q(T,-Math.min(d[0](y,M,v),d[1](y,M,v)),.025),T=Q(T,-p(y,M,v),.004),T=Q(T,-x(y,M,v),.003),T},lid:(y,M,v)=>Q(Q(h(y,M,v),o+l-M,.008),-u(y,M,v),.012)}}function pv(i,e){let t=fv(),{hw:n,hd:s,H:r}=vh,o=t.HB,a=(y,M,v)=>t.outer(y,M,v)<-.012?1:0,l=.06,c=st("liberty-case",()=>tt(t.base,[-n-l,-l,-s-l],[n+l,o+.02,s+l],Af,{classify:a})),h=st("liberty-lid",()=>tt(t.lid,[-n-l,o-.02,-s-l],[n+l,r+.08,s+l],Af,{classify:a}).translate(0,-o,s)),u=new ne;u.position.y=-1.02,u.add(e(new k(c,[i.case,i.inner]),"case"));let f=new ne;f.position.set(0,o,-s),f.add(e(new k(h,[i.case,i.inner]),"case")),f.rotation.x=-1.9,u.add(f);for(let y of[-.26,.26])for(let M of[-.022,.022]){let v=new k(new Ne(.009,.009,.012,14),i.gold);v.position.set(y+M,o-.2-.085+.012,.2),u.add(v)}let d=Ft(t.base,Un(0,o-.085,0),Un(0,0,1),1).z,p=new k(new Ct(.018,.2,6,16).rotateZ(Math.PI/2),i.glass);p.scale.z=.4,p.position.set(0,o-.085,d+.004),p.userData.part="case",u.add(p);let x=[-.07,0,.07].map(y=>{let M=new k(new Ct(.008,.052,4,10).rotateZ(Math.PI/2),new At({color:0,toneMapped:!1}));return M.scale.z=.4,M.position.set(y,o-.085,d+.001),M.userData.part="case",u.add(M),M}),g=Ft(t.base,Un(0,.1,0),Un(0,0,1),1).z,m=new k(new Ct(.011,.07,4,12).rotateZ(Math.PI/2),i.dark);return m.scale.z=.3,m.position.set(0,.1,g-.004),u.add(m),{caseGroup:u,lidPivot:f,leds:x,HB:o}}function Pf(){let i=lv(),e={},t=new ne;t.name="earbuds";let n=(_,E)=>{_.userData.part=E,_.castShadow=!0;let R=S=>{let A=S.clone();return S.onBeforeCompile!==Nt.prototype.onBeforeCompile&&(A.onBeforeCompile=S.onBeforeCompile,A.customProgramCacheKey=S.customProgramCacheKey),A};_.material=Array.isArray(_.material)?_.material.map(R):R(_.material);for(let S of[_.material].flat())(e[E]||=new Set).add(S);return _},{caseGroup:s,lidPivot:r,leds:o,HB:a}=pv(i,n);t.add(s);let l={};for(let _ of["L","R"]){let E=_==="R"?1:-1,R=new ne;R.position.set(E*.6,.12,.05);let S=new ne,A=dv(_,i,n);A.group.scale.x=E,S.add(A.group),S.rotation.y=-E*.4,R.add(S),t.add(R),l[_]={...A,sideGroup:R,mount:S}}t.position.y=.1,t.scale.setScalar(1.12);let c=new re,h={},u=0,f=0,d=1,p=1,x="off",g=new re(16777215),m=0,y=0,M=0,v=[l.L.touch,l.R.touch],T=new Set([l.L.micMat,l.R.micMat]),b={root:t,sides:l,parts:e,touchPanel:l.R.touch,touchPanels:v,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:.1,shieldScale:[.36,.5,.44],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.25,polar:1.35,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.4,maxR:12},anchors:{touch:()=>l.R.touch.localToWorld(Un(0,.06,0)),mics:()=>l.L.head.localToWorld(Un($t.t,$t.bottom+.075,0)),tips:()=>l.R.tipGroup.localToWorld(Un(-.13,0,0)),case:()=>s.localToWorld(Un(.42,a*.6,vh.hd)),driver:()=>l.R.driverGroup.localToWorld(Un(0,.09,0))},setExplode(_){f=_?1:0},toggleSwivel(){p=p?0:1},setExtend(){},setLed(_,E){x=_,E&&g.set(E)},setMicGlow(_){y=_?1:0},thump(_=1){M=Math.max(M,_)},ripple(_,E,R){(R||b.touchPanel).material.uniforms.uRipple.value.set(_.x,_.y,E)},swipe(_,E,R){b.touchPanel.material.uniforms.uSwipe.value.set(_,E,0,R)},get exploded(){return u},update(_,E,R){let S=1-Math.pow(.0015,_);u+=(f-u)*S*.9;let A=Cf(u);d+=(Math.max(p,A)-d)*S*.7,r.rotation.x=-1.9*Cf(d);for(let I of["L","R"]){let N=l[I],U=I==="R"?1:-1,H=Math.sin(E*1.1+(U>0?0:1.7))*.03;N.sideGroup.position.set(U*(.6+.3*A),.12+.3*A+H,.05),N.tipGroup.position.x=N.tipBase-.28*A,N.driverGroup.visible=A>.02,N.driverGroup.position.x=N.drvBase-.16*A;let F=1+M*.02;N.group.scale.set(U*F,F,F)}M*=Math.pow(.02,_);for(let[I,N]of Object.entries(e)){h[I]=(h[I]||0)+((b.hover===I?1:0)-(h[I]||0))*S,c.copy(b.accent).multiplyScalar(.13*h[I]);for(let U of N)U.emissive&&!T.has(U)&&U.emissive.copy(c)}for(let I of v){let N=I.material.uniforms;N.uTime.value=E,N.uColor.value.copy(b.accent),N.uHoverAmt.value+=((b.hover==="touch"?1:0)-N.uHoverAmt.value)*S,N.uEnabled.value+=((R.touchPanel?1:.15)-N.uEnabled.value)*S}m+=(y-m)*S;let D=m*(.55+.45*Math.sin(E*5));for(let I of T)I.emissive.copy(b.accent).multiplyScalar(D*1.6+.13*(h.mics||0));let C=R.caseBattery,w=C==null||C>=4?3:C>=2?2:1;o.forEach((I,N)=>{let U=0;x==="connected"?U=N<w?.9:0:x==="pairing"?U=Math.sin(E*12)>0?1:0:x==="charging"&&(U=N<w?.4+.6*(.5+.5*Math.sin(E*2-N*.6)):0),I.material.color.copy(g).multiplyScalar(U*3)})}};return t.traverse(_=>{_.isMesh&&_.userData.part&&b.pickables.push(_)}),b.pickables.push(...v.filter(_=>!b.pickables.includes(_))),b}var Cf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Nf=en(512,.7);function mv(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Mn(t);return n.colorSpace=Ht,n.anisotropy=4,n}var If=(i,e,t=9)=>mv(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),Uf={wfxm5:{body:{color:1052947,roughness:.16,clearcoat:1,clearcoatRoughness:.06},face:{color:1513499,roughness:.72,bump:.1},case:{color:1710878,roughness:.8,bump:.22},tip:"foam"},wfxm4:{body:{color:1316120,roughness:.58,clearcoat:.2,clearcoatRoughness:.5,bump:.08},face:{color:1052947,roughness:.45,clearcoat:.5},case:{color:1513499,roughness:.62,bump:.12},tip:"foam"},linkbuds:{body:{color:3421754,roughness:.82,bump:.2},face:{color:3421754,roughness:.82,bump:.2},case:{color:3619133,roughness:.82,bump:.22},tip:"silicone"}};function Ec(i){return new Ie({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Nf:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new re(5922408),sheenRoughness:.7})}var Sc=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function gv(i,e){let t=i.clone(),n=new re(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
varying float vMix;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),s.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uCoat2;
varying float vMix;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function xv(i){let e=Uf[i];return{body:Ec(e.body),face:Ec(e.face),shell:gv(Ec(e.body),e.face),case:Ec(e.case),inner:new Ve({color:526346,roughness:.85}),foam:new Ve({color:1842464,roughness:1,bumpMap:Nf,bumpScale:.9}),silicone:new Ie({color:2303016,roughness:.5,sheen:.5,sheenColor:new re(7041152)}),sleeve:new Ve({color:2002802,roughness:.45}),copper:new Ie({color:13145208,metalness:.9,roughness:.32}),roseGrille:new Ie({map:If("#d7a894","#5a3b30",8),metalness:.7,roughness:.4}),darkGrille:new Ve({map:If("#2c2e32","#060607",7),roughness:.7}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1})}}function Mh(i,e,t){let n=new ne,s=t(new k(new Ne(.05,.06,.12,32).rotateZ(Math.PI/2),e.inner),"tips");s.position.x=-.04,n.add(s);let r=[];if(i==="foam")for(let c=0;c<=24;c++){let h=c/24,u=.072+.014*Math.sin(Math.min(1,h/.7)*Math.PI*.5),f=h<.7?1:Math.sqrt(Math.max(0,1-((h-.7)/.3)**2));r.push(new se(Math.max(.036,u*(.45+.55*f)),h*.17))}else for(let c=0;c<=24;c++){let h=c/24;r.push(new se(.05+.055*Math.sin(Math.min(1,h*1.15)*Math.PI*.62),h*.14))}let o=t(new k(new wt(r,48).rotateZ(Math.PI/2),i==="foam"?e.foam:e.silicone),"tips");o.position.x=-.06,n.add(o);let a=new k(new Ne(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),e.sleeve);a.position.x=i==="foam"?-.215:-.185;let l=new k(new Tt(.03,24).rotateY(-Math.PI/2),e.inner);return l.position.x=a.position.x-.02,n.add(a,l),n}function Eh(i,e,t,n){let s=new k(gn(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),un([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function bh(i,e){let t=new ne,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new k(new wt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new k(new Ne(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var Zt=(i,e,t)=>new z(i,e,t),Sh=.0058,oo=(i,e)=>(i.quaternion.setFromUnitVectors(Zt(0,1,0),e),i),_v=(i,e,t,n,s=.004)=>(r,o,a)=>{let l=r-i.x,c=o-i.y,h=a-i.z,u=l*e.x+c*e.y+h*e.z,d=Math.hypot(l-e.x*u,c-e.y*u,h-e.z*u)-t+s,p=Math.abs(u)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s};function yv(i){let e=Zt(0,1,0).addScaledVector(i,-i.y).normalize(),t=new z().crossVectors(i,e).normalize();return{up:e,fwd:t}}function Th(i,e,t){let n=new z().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(Zt(-1,0,0),n)}function vv(){let i=Zt(.93,.1,.36).normalize(),e=.112,t=tn(0,0,0,.2,.214,.232),n=tn(-.09,.025,-.045,.15,.158,.158),s=Zt(-.1,.04,-.06),r=Zt(-.212,.074,-.112),o=Ke(s.x,s.y,s.z,r.x,r.y,r.z,.05),{up:a,fwd:l}=yv(i),c=i.clone().multiplyScalar(e),h=c.clone().addScaledVector(a,-.072).addScaledVector(l,.072),u=Zt(.015,.212,-.03),f=Ke(u.x-.022,u.y,u.z,u.x+.022,u.y,u.z,.007);return{f:(p,x,g)=>{let m=ke(t(p,x,g),n(p,x,g),.06);return m=ke(m,o(p,x,g),.05),m=Q(m,p*i.x+x*i.y+g*i.z-e,.024),m=Q(m,-f(p,x,g),.004),m},n:i,D:e,c0:c,up:a,fwd:l,micAt:h,topMic:u,sA:s,sB:r}}function Mv(i,e,t){let n=vv(),s=st("xm5",()=>tt(n.f,[-.3,-.24,-.29],[.17,.25,.26],Sh,{mix:(x,g,m,y,M,v)=>Sc(.84,.95,y*n.n.x+M*n.n.y+v*n.n.z)*Sc(n.D-.014,n.D-.004,x*n.n.x+g*n.n.y+m*n.n.z)})),r=new ne,o=t(new k(s,e.shell),"mics"),a=new ne;a.quaternion.setFromUnitVectors(Zt(1,0,0),n.n),a.position.copy(n.c0).addScaledVector(n.n,.0015);let l=Eh(.15,.158,0,i);a.add(l);let c=e.roseGrille.clone();c.emissive=new re(0);let h=t(oo(new k(new Ne(.031,.031,.006,48),c),n.n),"mics");h.position.copy(n.micAt).addScaledVector(n.n,.0018);let u=oo(new k(new hn(.032,.0025,8,48).rotateX(Math.PI/2),e.copper),n.n);u.position.copy(n.micAt).addScaledVector(n.n,.0018);let f=new k(new Ct(.0045,.04,4,12).rotateZ(Math.PI/2),e.inner);f.position.copy(n.topMic).add(Zt(0,-.004,0));let d=Mh("foam",e,t);Th(d,n.sA,n.sB);let p=bh(e,t);return p.position.set(-.08,.02,-.02),r.add(o,a,h,u,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new ne,touch:l,micMat:h.material,tipBase:d.position.x,drvBase:p.position.x}}function Ev(){let i=Hi(.02,0,0,.228,.095,.05),e=tn(-.09,-.03,.02,.15,.17,.17),t=Zt(.3,.42,.86).normalize(),n=Zt(0,.11,.1),s=n.clone().addScaledVector(t,.1),r=Ke(n.x,n.y,n.z,s.x,s.y,s.z,.048),o=Zt(-.12,-.06,.03),a=Zt(-.232,-.08,.066),l=Ke(o.x,o.y,o.z,a.x,a.y,a.z,.052),c=Zt(.115,-.15,.09),h=Ke(c.x,c.y-.008,c.z-.02,c.x,c.y+.008,c.z+.02,.011);return{f:(f,d,p)=>{let x=ke(i(f,d,p),e(f,d,p),.07);return x=ke(x,Q(r(f,d,p),f*t.x+d*t.y+p*t.z-(s.x*t.x+s.y*t.y+s.z*t.z),.012),.04),x=ke(x,l(f,d,p),.05),x=Q(x,-h(f,d,p),.003),x},L:t,P1:s,sA:o,sB:a,pillAt:c}}function bv(i,e,t){let n=Ev(),s=st("xm4",()=>tt(n.f,[-.31,-.26,-.26],[.16,.27,.27],Sh,{mix:(x,g,m,y)=>Sc(.9,.97,y)*Sc(.095,.108,x)})),r=new ne,o=t(new k(s,e.shell),"mics"),a=new k(new hn(.2,.0028,8,160).rotateY(Math.PI/2),e.inner);a.position.x=.1135,r.add(a);let l=Eh(.19,.19,0,i);l.position.x=.1165;let c=e.copper.clone();c.emissive=new re(0);let h=t(oo(new k(new hn(.033,.009,12,48).rotateX(Math.PI/2),c),n.L),"mics");h.position.copy(n.P1).addScaledVector(n.L,.046);let u=oo(new k(new Ne(.026,.026,.004,32),e.darkGrille),n.L);u.position.copy(h.position).addScaledVector(n.L,-.002);let f=t(new k(new Ct(.008,.04,4,12),c),"mics");f.material=h.material,f.position.copy(n.pillAt).add(Zt(-.004,0,0)),f.rotation.x=Math.atan2(.04,.016);let d=Mh("foam",e,t);Th(d,n.sA,n.sB);let p=bh(e,t);return p.position.set(-.08,0,0),r.add(o,l,h,u,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new ne,touch:l,micMat:h.material,tipBase:d.position.x,drvBase:p.position.x}}function Sv(){let i=Zt(.04,.06,-.04),e=.19,t=wn(i.x,i.y,i.z,e),n=Zt(-.07,-.075,.085),s=tn(n.x,n.y,n.z,.14,.125,.145),r=Zt(-.13,-.08,.1),o=Zt(-.232,-.085,.122),a=Ke(r.x,r.y,r.z,o.x,o.y,o.z,.05),l=(d,p,x)=>ke(ke(t(d,p,x),s(d,p,x),.028),a(d,p,x),.045),c=Zt(.42,.05,.9).normalize(),h=Ft(l,n.clone(),c,.3),u=_v(h,c,.046,.009);return{f:(d,p,x)=>Q(l(d,p,x),-u(d,p,x),.005),BC:i,RB:e,G:h,gDir:c,sA:r,sB:o}}function Tv(i,e,t){let n=Sv(),s=st("linkbuds",()=>tt(n.f,[-.3,-.23,-.26],[.26,.28,.27],Sh)),r=new ne,o=t(new k(s,e.body),"touch"),a=Zt(1,.15,-.05).normalize(),l=Eh(.14,.14,n.RB-Math.sqrt(n.RB*n.RB-.14*.14),i),c=new ne;c.quaternion.setFromUnitVectors(Zt(1,0,0),a),c.position.copy(n.BC).addScaledVector(a,Math.sqrt(n.RB*n.RB-.14*.14)+.0015),c.add(l);let h=e.darkGrille.clone();h.emissive=new re(0);let u=t(oo(new k(new Ne(.044,.044,.004,48),h),n.gDir),"mics");u.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=Mh("silicone",e,t);Th(f,n.sA,n.sB);let d=bh(e,t);return d.position.set(-.1,-.08,.1),r.add(o,c,u,f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new ne,touch:l,micMat:u.material,tipBase:f.position.x,drvBase:d.position.x}}var wv={wfxm5:Mv,wfxm4:bv,linkbuds:Tv},bc={wfxm5:{hw:.61,hd:.31,r:.29,rr:.19,H:.66,LH:.25,dome:.025,well:[.26,.15,.17,.14],notch:!1},wfxm4:{hw:.67,hd:.36,r:.33,rr:.16,H:.62,LH:.22,dome:.05,well:[.29,.17,.18,.16],notch:!0},linkbuds:{hw:.62,hd:.3,r:.17,rr:.12,H:.74,LH:.27,dome:0,well:[.27,.16,.2,.15],notch:!0}},Lf=.0105;function Rv(i){let e=bc[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,h=.028,u=.005,f=yt(t,n,s,0,o,r),d=(S,A,D)=>f(S,A,D)-(l?l*Math.max(0,Math.min(1,(A-c)/a))*Math.max(0,1-(S/t)**2):0),p=yt(t-h,n-h,s-h,c-.2,o-h-.01,Math.max(.02,r-h)),x=yt(t-h,n-h,s-h,c-.03,c+.2,.01),[g,m,y,M]=e.well,v=tn(-g,c-.03,0,m,y,M),T=tn(g,c-.03,0,m,y,M),b=Pt(0,c*.42,-n,.048,.015,.03,.013),_=Pt(0,c-u,n,.075,.011,.03,.009);return{C:e,HB:c,outer:d,base:(S,A,D)=>{let C=Q(d(S,A,D),A-(c-u),.008);return C=Q(C,-x(S,A,D),.008),C=Q(C,-Math.min(v(S,A,D),T(S,A,D)),.02),C=Q(C,-b(S,A,D),.003),e.notch&&(C=Q(C,-_(S,A,D),.004)),C},lid:(S,A,D)=>Q(Q(d(S,A,D),c+u-A,.008),-p(S,A,D),.01)}}function Av(i,e,t){let n=Rv(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(y,M,v)=>n.outer(y,M,v)<-.012?1:0,c=.03,h=st(`case-${i}`,()=>tt(n.base,[-s-c,-c,-r-c],[s+c,a+.02,r+c],Lf,{classify:l})),u=st(`lid-${i}`,()=>tt(n.lid,[-s-c,a-.02,-r-c],[s+c,o+.08,r+c],Lf,{classify:l}).translate(0,-a,r)),f=new ne;f.position.y=-1;let d=t(new k(h,[e.case,e.inner]),"case"),p=t(new k(u,[e.case,e.inner]),"case");f.add(d);for(let y of[-bc[i].well[0],bc[i].well[0]])for(let M of[-.025,.025]){let v=new k(new Ne(.008,.008,.01,12),e.copper);v.position.set(y,a-.03-bc[i].well[2]+.012,M),f.add(v)}let x=new ne;x.position.set(0,a,-r),x.add(p),x.rotation.x=-1.9,f.add(x);let g=[],m=new At({color:0,toneMapped:!1});if(i==="wfxm4"){let y=new k(new Ct(.006,.12,4,12).rotateZ(Math.PI/2),m);y.position.set(0,a-.045,r+.001),f.add(y),g.push(y)}else{let y=new k(new Jt(.011,14,10),m);y.scale.z=.4,y.position.set(0,a*.6,r+.001),f.add(y),g.push(y)}for(let y of g)y.userData.part="case";return{caseGroup:f,lidPivot:x,leds:g,HB:a,D:r*2}}function Tc(i="wfxm5"){Uf[i]||(i="wfxm5");let e=xv(i),t={},n=new ne;n.name="sony-buds-"+i;let s=(S,A)=>{S.userData.part=A,S.castShadow=!0;let D=C=>{let w=C.clone();return C.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(w.onBeforeCompile=C.onBeforeCompile,w.customProgramCacheKey=C.customProgramCacheKey),w};S.material=Array.isArray(S.material)?S.material.map(D):D(S.material);for(let C of[S.material].flat())(t[A]||=new Set).add(C);return S},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=Av(i,e,s);n.add(r);let h={};for(let S of["L","R"]){let A=S==="R"?1:-1,D=new ne;D.position.set(A*.62,.12,.05);let C=new ne,w=wv[i](S,e,s);w.group.scale.x=A,C.add(w.group),C.rotation.y=-A*.35,D.add(C),n.add(D),h[S]={...w,sideGroup:D,mount:C}}n.position.y=.1,n.scale.setScalar(1.15);let u=new re,f={},d=0,p=0,x=1,g=1,m="off",y=new re(16777215),M=0,v=0,T=0,b=(S,A,D)=>new z(S,A,D),_=[h.L.touch,h.R.touch],E=new Set([h.L.micMat,h.R.micMat]),R={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:_,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(b(0,.06,0)),mics:()=>h.L.head.localToWorld(b(.12,.2,0)),tips:()=>h.R.tipGroup.localToWorld(b(-.22,0,0)),case:()=>r.localToWorld(b(.42,l*.6,c/2)),driver:()=>h.R.driverGroup.localToWorld(b(0,.09,0))},setExplode(S){p=S?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(S,A){m=S,A&&y.set(A)},setMicGlow(S){v=S?1:0},thump(S=1){T=Math.max(T,S)},ripple(S,A,D){(D||R.touchPanel).material.uniforms.uRipple.value.set(S.x,S.y,A)},swipe(S,A,D){R.touchPanel.material.uniforms.uSwipe.value.set(S,A,0,D)},get exploded(){return d},update(S,A,D){let C=1-Math.pow(.0015,S);d+=(p-d)*C*.9;let w=Df(d);x+=(Math.max(g,w)-x)*C*.7,o.rotation.x=-1.9*Df(x);for(let N of["L","R"]){let U=h[N],H=N==="R"?1:-1,F=Math.sin(A*1.1+(H>0?0:1.7))*.03;U.sideGroup.position.set(H*(.62+.3*w),.12+.3*w+F,.05),U.tipGroup.position.x=U.tipBase-.3*w,U.driverGroup.visible=w>.02,U.driverGroup.position.x=U.drvBase-.16*w;let O=1+T*.02;U.group.scale.set(H*O,O,O)}T*=Math.pow(.02,S);for(let[N,U]of Object.entries(t)){f[N]=(f[N]||0)+((R.hover===N?1:0)-(f[N]||0))*C,u.copy(R.accent).multiplyScalar(.13*f[N]);for(let H of U)H.emissive&&!E.has(H)&&H.emissive.copy(u)}for(let N of _){let U=N.material.uniforms;U.uTime.value=A,U.uColor.value.copy(R.accent),U.uHoverAmt.value+=((R.hover==="touch"?1:0)-U.uHoverAmt.value)*C,U.uEnabled.value+=((D.touchPanel?1:.15)-U.uEnabled.value)*C}M+=(v-M)*C;let I=M*(.55+.45*Math.sin(A*5));for(let N of E)N.emissive.copy(R.accent).multiplyScalar(I*1.2+.13*(f.mics||0));a.forEach(N=>{let U=0;m==="connected"?U=.9:m==="pairing"?U=Math.sin(A*12)>0?1:0:m==="charging"&&(U=.4+.6*(.5+.5*Math.sin(A*2))),N.material.color.copy(y).multiplyScalar(U*3)})}};return n.traverse(S=>{S.isMesh&&S.userData.part&&R.pickables.push(S)}),R.pickables.push(..._.filter(S=>!R.pickables.includes(S))),R}var Df=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Of=en(512,.7),kt=(i,e,t)=>new z(i,e,t),Rh=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Ff=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function zf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Mn(n);return s.colorSpace=Ht,s.anisotropy=4,s}var Cv=(i,e,t=8)=>zf(128,128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),Pv=i=>zf(64,64,(t,n)=>{t.clearRect(0,0,n,n),t.fillStyle="rgba(200,204,212,0.8)",t.font="600 46px 'Segoe UI', Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,n/2,n/2+2)}),ao={buds:{body:{color:1776670,roughness:.62,bump:.18},gloss:{color:657932,roughness:.07,clearcoat:1},case:{color:1842463,roughness:.66,bump:.1},cap:{rv:.045,rr:.07,rot:.35,D:.105,t:.009},dome:.012,mics:1},budsplus:{body:{color:1381912,roughness:.56,bump:.16},gloss:{color:526346,roughness:.06,clearcoat:1},case:{color:1513498,roughness:.56,bump:.16},cap:{rv:.058,rr:.066,rot:.55,D:.1,t:.009},dome:.03,mics:2}};function wc(i){return new Ie({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.4,bumpMap:i.bump?Of:null,bumpScale:i.bump||0,sheen:.12,sheenColor:new re(5198684),sheenRoughness:.7})}function Bf(i,e){let t=i.clone(),n=new re(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
varying float vMix;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),s.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uCoat2;
varying float vMix;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},t.customProgramCacheKey=()=>"gbcTwoTone",t}function Iv(i){let e=ao[i];return{body:wc(e.body),shell:Bf(wc({...e.body,clearcoat:0}),e.gloss),case:wc(e.case),caseShell:Bf(wc(e.case),{color:789518,roughness:.8,clearcoat:0}),inner:new Ve({color:723725,roughness:.78,bumpMap:Of,bumpScale:.1}),silicone:new Ie({color:1710878,roughness:.5,sheen:.1,sheenColor:new re(3158842),side:Ut}),hole:new Ve({color:131587,roughness:.9}),gold:new Ie({color:14201438,metalness:1,roughness:.28}),grille:new Ve({map:Cv("#34363b","#050506",6),roughness:.6,metalness:.4}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1}),metal:new Ve({color:2763824,roughness:.38,metalness:.85})}}var Lv=(i,e,t,n)=>{let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,h=1/a;return(u,f,d)=>{let p=u-i.x,x=f-i.y,g=d-i.z,m=p*s+x*r+g*o,y=m-a,M=p*a-s*m,v=x*a-r*m,T=g*a-o*m,b=M*M+v*v+T*T,_=m*m*a,E=y*y*a,R=Math.sign(l)*l*l*b;return Math.sign(y)*c*E>R?Math.sqrt(b+E)*h-n:Math.sign(m)*c*_<R?Math.sqrt(b+_)*h-t:(Math.sqrt(b*c*h)+m*l)*h-t}};function Dv(i,e,t,n,s){let r=n[0]-t[0],o=n[1]-t[1],a=s[0]-n[0],l=s[1]-n[1],c=t[0]-s[0],h=t[1]-s[1],u=i-t[0],f=e-t[1],d=i-n[0],p=e-n[1],x=i-s[0],g=e-s[1],m=Math.max(0,Math.min(1,(u*r+f*o)/(r*r+o*o))),y=Math.max(0,Math.min(1,(d*a+p*l)/(a*a+l*l))),M=Math.max(0,Math.min(1,(x*c+g*h)/(c*c+h*h))),v=u-r*m,T=f-o*m,b=d-a*y,_=p-l*y,E=x-c*M,R=g-h*M,S=Math.sign(r*h-o*c),A=Math.min(v*v+T*T,b*b+_*_,E*E+R*R),D=Math.min(S*(u*o-f*r),S*(d*l-p*a),S*(x*h-g*c));return-Math.sqrt(A)*Math.sign(D)}function Nv(i){let e=Math.abs(i.y)>.95?kt(0,0,1):kt(0,1,0),t=e.clone().addScaledVector(i,-e.dot(i)).normalize(),n=new z().crossVectors(i,t).normalize();return{up:t,fwd:n}}var Ah=(i,e)=>(i.quaternion.setFromUnitVectors(kt(0,1,0),e),i),Uv=.0058,Rc=kt(-.1,-.004,.012),Ac=kt(-.165,-.01,.02),Fv=kt(-.42,.66,-.62).normalize(),Bv=kt(-.2,.9,-.08).normalize(),Ch=(()=>{let i=Fv,e=kt(0,1,0).addScaledVector(i,-i.y).normalize(),t=new z().crossVectors(i,e).normalize();return new rt().makeBasis(i,e,t)})(),Hv=Bv.clone().applyMatrix4(new rt().copy(Ch).transpose()).normalize();function Gf(i){let e=ao[i].cap,t=Hv.clone(),n=e.D,{up:s,fwd:r}=Nv(t),o=Ke(0,0,-.012,0,0,.014,.172),a=Lv(kt(-.01,0,0),Rc,.162,.115),l=Ke(Rc.x,Rc.y,Rc.z,Ac.x,Ac.y,Ac.z,.06),c=[0,1,2].map(d=>[e.rv*Math.cos(e.rot+d*2*Math.PI/3),e.rv*Math.sin(e.rot+d*2*Math.PI/3)]),h=(d,p,x)=>{let g=ke(o(d,p,x),a(d,p,x),.07);return g=ke(g,l(d,p,x),.04),Q(g,d*t.x+p*t.y+x*t.z-n,.03)};return{f:h,body:h,capMix:(d,p,x)=>{let g=d*t.x+p*t.y+x*t.z-n,m=d*s.x+p*s.y+x*s.z,y=d*r.x+p*r.y+x*r.z;return(1-Rh(-.004,.0015,Dv(m,y,c[0],c[1],c[2])-e.rr))*Rh(-.012,-.004,g)},n:t,D:n,up:s,fwd:r,tri:c,P:e}}function Ov(i,e){let t=new ne,n=e(new k(new Ne(.062,.07,.03,32).rotateZ(Math.PI/2),i.silicone),"tips");n.position.x=-.012,t.add(n);let s=.1,r=[];for(let c=0;c<=20;c++){let h=c/20;r.push(new se(.07+.05*Math.sin(Math.min(1,h*1.12)*Math.PI*.68)*(1-.28*h*h),h*s))}for(let c=1;c<=8;c++){let h=c/8;r.push(new se(.115-h*.075,s-Math.sin(h*Math.PI)*.01-h*.012))}let o=e(new k(new wt(r,56).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.03,o.scale.z=.8,t.add(o);let a=new k(new Tt(.036,28).rotateY(-Math.PI/2),i.grille);a.position.x=-.03-s+.018;let l=new k(new Ne(.04,.04,.05,28,1,!0).rotateZ(Math.PI/2),i.inner);return l.position.x=a.position.x+.025,t.add(a,l),t}function zv(i,e,t,n,s,r){let o=new z().crossVectors(n,s).normalize(),a=new z().crossVectors(o,n).normalize(),l=28,c=12,h=[],u=[];for(let d=0;d<=l;d++){let p=d/l,x=p*r,g=n.clone().multiplyScalar(Math.cos(x)).addScaledVector(a,Math.sin(x)),m=Ft(t,kt(0,0,0),g,.4).length(),y=(.016+.05*Math.sin(Math.PI*Math.pow(p,.7)))*.5,M=.012*(.5+.5*Math.sin(Math.PI*p));for(let v=0;v<c;v++){let T=v/c*Math.PI*2,b=g.clone().multiplyScalar(m+.003+.004*Math.sin(Math.PI*p)+M*(.55+.45*Math.sin(T))).addScaledVector(o,Math.cos(T)*y);h.push(b.x,b.y,b.z)}}for(let d=0;d<l;d++)for(let p=0;p<c;p++){let x=d*c+p,g=d*c+(p+1)%c,m=(d+1)*c+p,y=(d+1)*c+(p+1)%c;u.push(x,m,g,g,m,y)}let f=new zt;return f.setAttribute("position",new Je(h,3)),f.setIndex(u),f.computeVertexNormals(),e(new k(f,i.silicone),"tips")}function Gv(i,e){let t=new ne,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new k(new wt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new k(new Ne(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}function Vv(i,e,t){let{tri:n,P:s,n:r,up:o,fwd:a}=i,l=[],c=72;for(let v=0;v<c;v++){let T=v/c*Math.PI*2,b=Math.cos(T),_=Math.sin(T),E=n[0],R=-1e9;for(let S of n){let A=S[0]*b+S[1]*_;A>R&&(R=A,E=S)}l.push([E[0]+s.rr*b,E[1]+s.rr*_])}let h=(s.rv+s.rr)*1.18,u=[0,0,0],f=[.5,.5],d=[];for(let[v,T]of l)u.push(0,v,T),f.push(.5+v/(2*h),.5+T/(2*h));for(let v=0;v<c;v++)d.push(0,1+v,1+(v+1)%c);let p=new zt;p.setAttribute("position",new Je(u,3)),p.setAttribute("uv",new Je(f,2)),p.setIndex(d);let x=un([13,13]);x.side=Ut;let g=new k(p,x);g.userData.part="touch",g.userData.side=e==="R"?1:0,g.renderOrder=2;let m=new ne;m.quaternion.setFromRotationMatrix(new rt().makeBasis(r,o,a)),m.position.copy(r).multiplyScalar(s.D+.0015),m.add(g);let y=l.map(([v,T])=>new z(.0012,v*1,T*1)),M=new k(new Di(new yi(y,!0),160,.0028,6,!0),t.hole);return M.scale.setScalar(1),m.add(M),{holder:m,touch:g}}function kv(i,e,t,n){let s=Gf(i),{n:r,D:o,up:a,fwd:l,P:c}=s,h=st(`gbc-bud-${i}`,()=>tt(s.f,[-.3,-.26,-.26],[.26,.26,.26],Uv,{mix:(U,H,F,O,V,j)=>s.capMix(U,H,F)})),u=new ne,f=n(new k(h,t.shell),"mics"),{holder:d,touch:p}=Vv(s,e,t),x=t.hole.clone();x.emissive=new re(0);let g=(U,H=kt(0,0,0))=>{let F=U.clone().normalize(),O=Ft(s.body,H,F,.4),V=.004,j=kt(s.body(O.x+V,O.y,O.z)-s.body(O.x-V,O.y,O.z),s.body(O.x,O.y+V,O.z)-s.body(O.x,O.y-V,O.z),s.body(O.x,O.y,O.z+V)-s.body(O.x,O.y,O.z-V)).normalize();return{p:O,nrm:j}},m=(U,H,F=6e-4)=>(U.position.copy(H.p).addScaledVector(H.nrm,F),Ah(U,H.nrm),U),y=[],M=g(kt(-.12,-.1,1));y.push(n(m(new k(new Ne(.0085,.0085,.004,16),x),M),"mics"));let v=m(new k(new hn(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),M,5e-4);if(u.add(v),ao[i].mics===2){let U=g(kt(.05,.85,.4));y.push(n(m(new k(new Ne(.0085,.0085,.004,16),x),U),"mics")),u.add(m(new k(new hn(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),U,5e-4))}let T=g(kt(-.4,-.55,.78)),b=m(new k(new Ct(.0075,.038,4,10).rotateZ(Math.PI/2),t.hole),T,5e-4);b.rotation.z+=0;let _=new qt().setFromUnitVectors(kt(0,1,0),T.nrm);b.quaternion.copy(_).multiply(new qt().setFromEuler(new On(Math.PI/2,0,.5))),b.scale.set(1,1,.3),b.position.copy(T.p).addScaledVector(T.nrm,-.001);let E=kt(-.5,-.05,-.86).normalize(),R=g(E),S=new ne,A=new z().crossVectors(R.nrm,kt(0,1,0)).normalize(),D=new z().crossVectors(A,R.nrm).normalize();for(let[U,H]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let F=new k(new Ne(.0078,.0078,.004,14),t.gold);F.position.copy(R.p).addScaledVector(A,U).addScaledVector(D,H).addScaledVector(R.nrm,4e-4),Ah(F,R.nrm),S.add(F)}let C=Ov(t,n);C.position.copy(Ac).add(kt(.035,0,0));let w=zv(t,n,s.body,kt(-.74,-.2,-.64).normalize(),kt(.18,.22,-.96).normalize(),1.2),I=Gv(t,n);I.position.set(-.04,0,0);let N=new Vt;return u.add(f,d,...y,b,S,C,w,I),{group:u,head:f,tipGroup:C,driverGroup:I,stemGroup:new ne,touch:p,micMat:x,mics:y,tipBase:C.position.x,drvBase:I.position.x,shieldAnchor:N,S:s,contact:R,cu:A,cv:D}}var Vf={hw:.675,hd:.373,H:.51,LH:.205,rr:.125},Hf=.0105,wh=kt(.335,.3,-.02),kf=()=>new rt().makeTranslation(wh.x,wh.y,wh.z).multiply(Ch);function Wv(i){let{hw:e,hd:t,H:n,LH:s,rr:r}=Vf,o=n-s,a=.028,l=.005,c=ao[i].dome,h=yt(e,t,t-.002,0,n,r),u=(C,w,I)=>h(C,w,I)-c*Math.max(0,Math.min(1,(w-o)/s))*Math.max(0,1-(C/e)**2),f=yt(e-a,t-a,t-a-.002,o-.2,n-.058,Math.max(.02,r-a)),d=yt(e-a,t-a,t-a-.002,o-.034,o+.2,.012),p=Gf(i),x=kf().invert().elements,g=(C,w,I,N)=>{N[0]=x[0]*C+x[4]*w+x[8]*I+x[12],N[1]=x[1]*C+x[5]*w+x[9]*I+x[13],N[2]=x[2]*C+x[6]*w+x[10]*I+x[14]},m=Ke(-.2,-.01,.02,-.3,-.014,.026,.115),y=[0,0,0],M=.012,v=(C,w,I)=>{g(C,w,I,y);let N=p.f(y[0],y[1],y[2])-M,U=m(y[0],y[1],y[2])-M*.4;return ke(N,U,.04)},T=(C,w,I)=>C>=0?v(C,w,I):v(-C,w,I),b=Pt(0,o-.042,t*.52,.05,.026,.012,.01),_=Pt(0,o-.045,t+.01,.19,.03,.035,.03),E=(C,w,I)=>{let N=Q(u(C,w,I),w-(o-l),.008);return N=Q(N,-d(C,w,I),.008),N<.1&&w>.02&&(N=Q(N,-T(C,w,I),.022)),N=Q(N,-b(C,w,I),.004),N=Q(N,-_(C,w,I),.01),N},R=C=>{let w=kt(C,n-.058,-.03);return(I,N,U)=>{let H=(I-w.x)/.2,F=(N-w.y)/.045,O=(U-w.z)/.21;return(Math.hypot(H,F,O)-1)*.045}},S=R(-.335),A=R(.335);return{HB:o,outer:u,base:E,lid:(C,w,I)=>{let N=Q(Q(u(C,w,I),o+l-w,.008),-f(C,w,I),.01);return w>n-.1&&(N=Q(N,-Math.min(S(C,w,I),A(C,w,I)),.02)),N},S:p,T:a}}function Xv(i,e,t,n){let{hw:s,hd:r,H:o}=Vf,a=Wv(i),l=a.HB,c=(_,E,R)=>Rh(.004,.016,-a.outer(_,E,R)),h=.03,u=st(`gbc-case-${i}`,()=>tt(a.base,[-s-h,-h,-r-h],[s+h,l+.02,r+h],Hf,{mix:c})),f=st(`gbc-lid-${i}`,()=>tt(a.lid,[-s-h,l-.02,-r-h],[s+h,o+.08,r+h],Hf,{mix:c}).translate(0,-l,r)),d=new ne;d.position.y=-1;let p=t(new k(u,e.caseShell),"case"),x=t(new k(f,e.caseShell),"case");d.add(p);let g=t(new k(new Ne(.03,.03,.3,24).rotateZ(Math.PI/2),e.metal),"case");g.position.set(0,l-.004,-r+.012),d.add(g);for(let _ of[-1,1]){let E=t(new k(new pn(.07,.05,.05),e.case),"case");E.position.set(_*.19,l-.01,-r+.016),d.add(E)}for(let _ of["L","R"]){let E=new ne;n(E,_),d.add(E),E.userData.side=_,E.userData.pinsAt=!0}let m=[];for(let[_,E]of[["L",-.13],["R",.13]]){let R=new k(new Ln(.06,.06).rotateX(-Math.PI/2),new At({map:Pv(_),transparent:!0,depthWrite:!1,opacity:.85}));R.position.set(E,l-.034+.0012,r*.52),d.add(R),m.push(R)}let y=new ne;y.position.set(0,l,-r),y.add(x),y.rotation.x=-1.9,d.add(y);let M=new k(new pn(.16,.012,.045),e.metal);M.position.set(0,.008,.012),y.add(M);let v=[],T=(_,E,R,S,A)=>{let D=new k(new Jt(_,14,10),new At({color:0,toneMapped:!1}));return D.scale.z=A,D.position.set(E,R,S),D.userData.part="case",d.add(D),v.push(D),D};return T(.0095,0,l-.034+.001,-r*.45,1).scale.set(1,.4,1),T(.011,0,l-.155,r-.004,.4).scale.set(1,1,.4),{caseGroup:d,lidPivot:y,leds:v,HB:l,D:r*2}}function Ph(i="buds"){ao[i]||(i="buds");let e=Iv(i),t={},n=new ne;n.name="galaxy-buds-"+i;let s=(N,U)=>{N.userData.part=U,N.castShadow=!0;let H=F=>{let O=F.clone();return F.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(O.onBeforeCompile=F.onBeforeCompile,O.customProgramCacheKey=F.customProgramCacheKey),O};N.material=Array.isArray(N.material)?N.material.map(H):H(N.material);for(let F of[N.material].flat())(t[U]||=new Set).add(F);return N},r=kf(),o=new rt().makeScale(-1,1,1),a=N=>N==="R"?r.clone():o.clone().multiply(r),l={},c=(N,U)=>{l[U]=N},{caseGroup:h,lidPivot:u,leds:f,HB:d,D:p}=Xv(i,e,s,c);n.add(h);let x={},g={};for(let N of["L","R"]){let U=N==="R"?1:-1,H=kv(i,N,e,s);g[N]=H;let F=l[N];F.matrixAutoUpdate=!1,F.matrix.copy(a(N)),F.matrixWorldNeedsUpdate=!0;for(let[ue,Ue]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let vt=new k(new Ne(.0085,.0085,.016,14),e.gold);vt.position.copy(H.contact.p).addScaledVector(H.cu,ue).addScaledVector(H.cv,Ue).addScaledVector(H.contact.nrm,.0105),Ah(vt,H.contact.nrm),F.add(vt)}let O=new ne,V=new ne,j=a(N),oe=new z,J=new qt,he=new z;if(j.decompose(oe,J,he),he.x<0||he.y<0||he.z<0){let ue=o.clone().multiply(Ch).multiply(o);J.setFromRotationMatrix(ue)}let ce=new ne;O.position.copy(oe),O.position.y+=h.position.y,V.quaternion.copy(J),H.group.scale.setScalar(1);let pe=new ne;pe.scale.x=U,pe.add(H.group),V.add(pe),V.add(H.shieldAnchor),ce.add(V),O.add(ce),n.add(O),x[N]={...H,sideGroup:O,mount:ce,tilt:V,shieldSize:[.37,.38,.38],rest:oe.clone()}}n.position.y=.1,n.scale.setScalar(1.3);let m=new re,y={},M=0,v=0,T=1,b=1,_="off",E=new re(16777215),R=0,S=0,A=0,D=[x.L.touch,x.R.touch],C=new Set([x.L.micMat,x.R.micMat]);for(let N of Object.values(x))for(let U of N.mics)U.material.emissive=new re(0),C.add(U.material);let w=kt,I={root:n,sides:x,parts:t,touchPanel:x.R.touch,touchPanels:D,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:.1,shieldScale:[.37,.38,.38],ringScale:.5,views:{home:{az:.45,polar:1.1,r:6},sound:{az:.45,polar:1.1,r:6},controls:{az:1.2,polar:1.2,r:4.8},device:{az:-.3,polar:1,r:5.6},explode:{az:.6,polar:1.05,r:7},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(w(0,.05,0)),mics:()=>x.L.head.localToWorld(w(.05,.12,.12)),tips:()=>x.R.tipGroup.localToWorld(w(-.15,0,0)),case:()=>h.localToWorld(w(.3,d*.5,p/2)),driver:()=>x.R.driverGroup.localToWorld(w(0,.08,0))},setExplode(N){v=N?1:0},toggleSwivel(){b=b?0:1},setExtend(){},setLed(N,U){_=N,U&&E.set(U)},setMicGlow(N){S=N?1:0},thump(N=1){A=Math.max(A,N)},ripple(N,U,H){(H||I.touchPanel).material.uniforms.uRipple.value.set(N.x,N.y,U)},swipe(N,U,H){I.touchPanel.material.uniforms.uSwipe.value.set(N,U,0,H)},get exploded(){return M},update(N,U,H){let F=1-Math.pow(.0015,N);M+=(v-M)*F*.9;let O=Ff(M);T+=(Math.max(b,O)-T)*F*.7,u.rotation.x=-1.9*Ff(T);for(let j of["L","R"]){let oe=x[j],J=j==="R"?1:-1,he=O*Math.sin(U*1.1+(J>0?0:1.7))*.02;oe.sideGroup.position.set(oe.rest.x+J*.34*O,oe.rest.y+h.position.y+.4*O+he,oe.rest.z+.08*O),oe.tipGroup.position.x=oe.tipBase-.3*O,oe.driverGroup.visible=O>.02,oe.driverGroup.position.x=oe.drvBase-.16*O;let ce=1+A*.02;oe.group.scale.setScalar(ce)}A*=Math.pow(.02,N);for(let[j,oe]of Object.entries(t)){y[j]=(y[j]||0)+((I.hover===j?1:0)-(y[j]||0))*F,m.copy(I.accent).multiplyScalar(.13*y[j]);for(let J of oe)J.emissive&&!C.has(J)&&J.emissive.copy(m)}for(let j of D){let oe=j.material.uniforms;oe.uTime.value=U,oe.uColor.value.copy(I.accent),oe.uHoverAmt.value+=((I.hover==="touch"?1:0)-oe.uHoverAmt.value)*F,oe.uEnabled.value+=((H.touchPanel?1:.15)-oe.uEnabled.value)*F}R+=(S-R)*F;let V=R*(.55+.45*Math.sin(U*5));for(let j of C)j.emissive.copy(I.accent).multiplyScalar(V*1.2+.13*(y.mics||0));f.forEach(j=>{let oe=0;_==="connected"?oe=.9:_==="pairing"?oe=Math.sin(U*12)>0?1:0:_==="charging"&&(oe=.4+.6*(.5+.5*Math.sin(U*2))),j.material.color.copy(E).multiplyScalar(oe*3)})}};return n.traverse(N=>{N.isMesh&&N.userData.part&&I.pickables.push(N)}),I.pickables.push(...D.filter(N=>!I.pickables.includes(N))),I}var qf=en(512,.7),Le=(i,e,t)=>new z(i,e,t),ds=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Yf={pro:{body:{color:1513500,roughness:.5,bump:.12,clearcoat:.15,clearcoatRoughness:.5},plateA:{color:328967,roughness:.07,clearcoat:1,clearcoatRoughness:.03},plateB:{color:3421758,roughness:.13,metalness:.85,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.82,bump:.16},inner:{color:2369066,roughness:.76,bump:.08},tip:1316120},buds2:{body:{color:1974051,roughness:.62,bump:.1},plateA:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04,metalness:.15},plateB:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.8,bump:.14},inner:{color:2369066,roughness:.76,bump:.07},tip:1447706},buds2pro:{body:{color:2631981,roughness:.74,bump:.16},plateA:{color:2631981,roughness:.74,bump:.16},plateB:{color:2631981,roughness:.74,bump:.16},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.1},tip:1381913},fe:{body:{color:2829360,roughness:.72,bump:.14},plateA:{color:2303015,roughness:.58,bump:.05},plateB:{color:3816257,roughness:.2,clearcoat:.8,clearcoatRoughness:.12},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.08},tip:1381913}};function Cc(i){return new Ie({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?qf:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new re(5592405),sheenRoughness:.7})}function qv(i,e,t){let n=Cc({...i,clearcoat:Math.max(i.clearcoat||0,.001)}),s=new re(e.color),r=new re(t.color);return n.onBeforeCompile=o=>{o.uniforms.uCA={value:s},o.uniforms.uCB={value:r},o.uniforms.uRA={value:[e.roughness,t.roughness]},o.uniforms.uMA={value:[e.metalness||0,t.metalness||0]},o.uniforms.uCC={value:[e.clearcoat||0,t.clearcoat||0]},o.uniforms.uCCR={value:[e.clearcoatRoughness??.1,t.clearcoatRoughness??.1]},o.vertexShader=`attribute float aP;
attribute float aB;
varying float vP;
varying float vB;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = aP; vB = aB;`);let a=ot.normal_fragment_maps.replace(/dHdxy_fwd\(\)/g,"dHdxy_fwd() * (1.0 - vP)");o.fragmentShader=`uniform vec3 uCA;
uniform vec3 uCB;
uniform float uRA[2];
uniform float uMA[2];
uniform float uCC[2];
uniform float uCCR[2];
varying float vP;
varying float vB;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, mix(uCA, uCB, vB), vP);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, mix(uRA[0], uRA[1], vB), vP);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, mix(uMA[0], uMA[1], vB), vP);`).replace("#include <normal_fragment_maps>",a).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, mix(uCC[0], uCC[1], vB), vP);
material.clearcoatRoughness = mix(material.clearcoatRoughness, mix(uCCR[0], uCCR[1], vB), vP);
#endif`)},n.customProgramCacheKey=()=>"gbpBlend3",n}function Yv(i){let e=Yf[i];return{body:Cc(e.body),shell:qv(e.body,e.plateA,e.plateB),case:Cc(e.case),inner:Cc(e.inner),dark:new Ve({color:394759,roughness:.85}),silicone:new Ie({color:e.tip,roughness:.5,sheen:.5,sheenColor:new re(7041152)}),sleeve:new Ve({color:855568,roughness:.5}),gold:new Ie({color:14266970,metalness:1,roughness:.28}),grille:new Ve({color:1381914,roughness:.75,bumpMap:qf,bumpScale:.6}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1}),hinge:new Ve({color:855568,roughness:.45,metalness:.4})}}var Oi=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s};function Zv(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,h=1/a;return(u,f,d)=>{let p=u-i.x,x=f-i.y,g=d-i.z,m=p*s+x*r+g*o,y=m-a,M=p*a-s*m,v=x*a-r*m,T=g*a-o*m,b=M*M+v*v+T*T,_=m*m*a,E=y*y*a,R=Math.sign(l)*l*l*b;return Math.sign(y)*c*E>R?Math.sqrt(b+E)*h-n:Math.sign(m)*c*_<R?Math.sqrt(b+_)*h-t:(Math.sqrt(b*c*h)+m*l)*h-t}}function Lh(i,e,t){let n=new rt().makeRotationFromQuaternion(e.clone().invert()).elements;return(s,r,o)=>{let a=s-t.x,l=r-t.y,c=o-t.z;return i(t.x+n[0]*a+n[4]*l+n[8]*c,t.y+n[1]*a+n[5]*l+n[9]*c,t.z+n[2]*a+n[6]*l+n[10]*c)}}function Pc(i,e=0){i=i.clone().normalize();let t=Le(0,1,0).addScaledVector(i,-i.y).normalize(),n=new z().crossVectors(i,t).normalize(),s=Math.cos(e),r=Math.sin(e),o=t.clone().multiplyScalar(s).addScaledVector(n,r),a=new z().crossVectors(i,o).normalize();return{n:i,up:o,side:a}}var Jv=(i,e,t,n,s)=>{let r=Math.min(n,s);return(o,a,l)=>{let c=o-i.x,h=a-i.y,u=l-i.z,f=(c*e.x+h*e.y+u*e.z)/n,d=(c*t.x+h*t.y+u*t.z)/s;return(Math.hypot(f,d)-1)*r}},$v=(i,e,t,n=.004)=>(s,r,o)=>{let a=i(s,r,o),l=Math.max(e(s,r,o),-(a+t));return Q(a,-l,n)},fs=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return wn(s.x,s.y,s.z,t)},Kv=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return Ke(o.x,o.y,o.z,a.x,a.y,a.z,n)};function jv(i,e){let t=i.attributes.position.array,n=i.attributes.normal.array,s=t.length/3,r=new Float32Array(s),o=new Float32Array(s);for(let a=0;a<s;a++){let l=e(t[a*3],t[a*3+1],t[a*3+2],n[a*3],n[a*3+1],n[a*3+2]);r[a]=l[0],o[a]=l[1]}return i.setAttribute("aP",new cn(r,1)),i.setAttribute("aB",new cn(o,1)),i}var Dh=(i,e,t,n)=>(s,r,o)=>Q(i(s,r,o),-(s*e.x+r*e.y+o*e.z)-t,n),Xn=(i,e,t,n=.4)=>Ft(i,e,t,n);function Qv(i,e,{r0:t=.055,dome:n=.088,len:s=.12,oval:r=1}={}){let o=new ne,a=e(new k(new Ne(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");a.position.x=-.03,a.scale.z=r,o.add(a);let l=[],c=t*.72;for(let d=0;d<=32;d++){let p=d/32,x=p<.6?t*.95+(n-t*.95)*Math.sin(p/.6*Math.PI*.5):c+(n-c)*Math.sqrt(Math.max(0,1-((p-.6)/.4)**2));l.push(new se(x,p*s))}let h=e(new k(new wt(l,48).rotateZ(Math.PI/2),i.silicone),"tips");h.position.x=-.05,h.scale.z=r,o.add(h);let u=new k(new Ne(t*.75,t*.75,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);u.position.x=-.05-s+0,u.scale.z=r;let f=new k(new Tt(t*.6,24).rotateY(-Math.PI/2),i.dark);return f.position.x=u.position.x-.022,f.scale.z=r,o.add(u,f),o}function eM(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Le(-1,0,0),t)}function Ih(i,e,t,n,s){let r=s||((a,l)=>t*(1-Math.min(1,a*a+l*l))),o=new k(gn(i,e,2.2,r,{rings:12,seg:72}),un([12,12]));return o.rotation.y=Math.PI/2,o.userData.part="touch",o.userData.side=n==="R"?1:0,o.renderOrder=2,o}function tM(i,e){let t=new ne;return t.quaternion.setFromRotationMatrix(new rt().makeBasis(i.n,i.up,i.side)),t.position.copy(e),t}function nM(i,e,t){let n=new ne,s=[];for(let o=0;o<=16;o++)s.push(new se(.01+o/16*.085,-.016*Math.pow(1-o/16,1.5)));n.add(e(new k(new wt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new k(new Ne(.036,.036,.03,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.026,n.add(r),n.quaternion.setFromUnitVectors(Le(1,0,0),t),n.visible=!1,n}var iM=.007,sM=[-.3,-.27,-.27],rM=[.17,.27,.27];function Ic(i,e,t,n,s,r,o=0){let a=[Ke(i.x,i.y,i.z,s.x,s.y,s.z,r)];return o&&a.push(Ke(i.x,i.y,i.z+o,s.x,s.y,s.z+o,r),Ke(i.x,i.y,i.z-o,s.x,s.y,s.z-o,r)),(l,c,h)=>{let u=a[0](l,c,h);for(let f of a.slice(1))u=ke(u,f(l,c,h),.012);return u}}function oM(){let i=Pc(Le(.9,.22,-.26),.5),e=new qt().setFromUnitVectors(Le(1,0,0),i.n),t=Dh(Lh(Oi(Le(0,0,0),.155,.2,.19),e,Le(0,0,0)),i.n,.118,.03),n=Le(-.06,-.06,.05),s=Le(-.13,-.09,.08),r=Le(-.16,-.105,.09),o=Ic(n,s,.1,.07,r,.068,.016),a=Ks(.05,t,o),l=.17,c=.108,h=i.n.clone().multiplyScalar(Math.cos(l)).addScaledVector(i.side,Math.sin(l)),u=i.n.clone().multiplyScalar(Math.cos(l)).addScaledVector(i.side,-Math.sin(l)),f=(b,_,E)=>b*h.x+_*h.y+E*h.z-c,d=(b,_,E)=>b*u.x+_*u.y+E*u.z-c,p=(b,_,E)=>Q(f(b,_,E),d(b,_,E),.004);{let b=a;a=(_,E,R)=>Q(b(_,E,R),p(_,E,R),.016)}let x=Xn(a,Le(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,.82).normalize(),.5),g=Xn(a,Le(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),m=fs(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,.85).normalize(),.0075,.016),y=fs(g,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.0065,.014),M=(b,_,E)=>Q(Q(a(b,_,E),-m(b,_,E),.002),-y(b,_,E),.002),v=(b,_,E)=>{let R=f(b,_,E),S=d(b,_,E);return[ds(-.0042,-.0012,Math.max(R,S)),ds(-.0035,.0035,S-R)]},T=i.n.clone().multiplyScalar(c/Math.cos(l));return{f:M,weights:v,F:i,tOrigin:T,A:n,B:s,E:r,topMic:x,lowMic:g,touch:{a:.115,b:.135,zFn:(b,_)=>-Math.tan(l)*Math.abs(b)*.115+Math.tan(l)*0+0},micPos:x,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1.1},drvAt:Le(-.07,-.04,.03),drvN:i.n,pins:[],sensor:null}}function aM(){let i=Pc(Le(.92,.12,-.3),-.35),e=Le(0,-.035,.03),t=Le(.015,.05,-.04),n=Zv(e,t,.165,.138),s=Oi(Le(-.06,-.03,.03),.11,.15,.15),r=Le(-.08,-.065,.055),o=Le(-.13,-.09,.08),a=Le(-.16,-.105,.09),l=Ic(r,o,.085,.068,a,.068),c=Ks(.045,Ks(.06,n,s),l),h=(y,M,v)=>y*i.n.x+M*i.n.y+v*i.n.z-.002,u=Xn(c,Le(0,0,0),i.n.clone().addScaledVector(i.up,.62).addScaledVector(i.side,.12).normalize(),.5),f=Xn(c,Le(0,0,0),i.n.clone().addScaledVector(i.up,-.62).addScaledVector(i.side,.05).normalize(),.5),d=fs(u,i.n.clone().addScaledVector(i.up,.62).normalize(),.0072,.015),p=fs(f,i.n.clone().addScaledVector(i.up,-.62).normalize(),.0064,.013),x=(y,M,v)=>Q(Q(c(y,M,v),-d(y,M,v),.002),-p(y,M,v),.002),g=(y,M,v)=>[ds(-7e-4,7e-4,h(y,M,v)),0],m=Xn(c,Le(0,0,0),i.n,.5);return{f:x,weights:g,F:i,tOrigin:m,A:e,B:o,E:a,mic1:u,mic2:f,touch:{a:.115,b:.13,dome:.03},micPos:u,tipDir:a.clone().sub(o).normalize(),tipAt:a,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Le(-.04,-.03,.02),drvN:i.n}}function cM(){let i=Pc(Le(.95,.14,-.27),-.55),e=new qt().setFromUnitVectors(Le(1,0,0),i.n),t=Dh(Lh(Oi(Le(.005,0,0),.155,.188,.178),e,Le(0,0,0)),i.n,.118,.03),n=Le(-.06,-.055,.045),s=Le(-.13,-.09,.08),r=Le(-.16,-.105,.09),o=Ic(n,s,.095,.068,r,.068),a=Ks(.045,t,o),l=Xn(a,Le(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.55).addScaledVector(i.side,.42).normalize(),.5),c=Xn(a,Le(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.8).addScaledVector(i.side,-.1).normalize(),.5),h=Kv(l,c,i.n.clone().multiplyScalar(.8).addScaledVector(i.up,.45).normalize(),.0125,.012),u=Xn(a,Le(0,0,0),i.n.clone().multiplyScalar(.75).addScaledVector(i.up,-.45).addScaledVector(i.side,-.4).normalize(),.5),f=fs(u,i.n.clone().multiplyScalar(.85).addScaledVector(i.up,-.3).normalize(),.0068,.014),d=(x,g,m)=>Q(Q(a(x,g,m),-h(x,g,m),.003),-f(x,g,m),.002),p=Xn(a,Le(0,0,0),i.n,.5);return{f:d,weights:null,F:i,tOrigin:p,A:n,B:s,E:r,slotA:l,slotB:c,pinP:u,touch:{a:.115,b:.13,dome:.03},micPos:l.clone().lerp(c,.5),tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Le(-.05,-.03,.025),drvN:i.n}}function lM(){let i=Pc(Le(.95,.12,-.28),-.4),e=new qt().setFromUnitVectors(Le(1,0,0),i.n),t=Dh(Lh(Oi(Le(.005,0,0),.155,.188,.18),e,Le(0,0,0)),i.n,.118,.03),n=Le(-.06,-.055,.045),s=Le(-.13,-.09,.08),r=Le(-.16,-.105,.09),o=Ic(n,s,.095,.07,r,.068),a=Ks(.042,t,o),l=Xn(a,Le(0,0,0),i.n,.5),c=l.clone(),h=Jv(c,i.side,i.up,.098,.122),u=(T,b,_)=>Math.max(h(T,b,_),-((T-c.x)*i.n.x+(b-c.y)*i.n.y+(_-c.z)*i.n.z+.03)),f=.01,d=$v(a,u,f,.006),p=Xn(a,Le(0,0,0),i.n.clone().multiplyScalar(.62).addScaledVector(i.up,.1).addScaledVector(i.side,.78).normalize(),.5),x=Xn(a,Le(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),g=fs(p,i.n.clone().multiplyScalar(.6).addScaledVector(i.side,.8).normalize(),.0062,.013),m=fs(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.006,.013),y=(T,b,_)=>Q(Q(d(T,b,_),-g(T,b,_),.002),-m(T,b,_),.002),M=i.up.clone().multiplyScalar(.8).addScaledVector(i.side,.6).normalize();return{f:y,weights:(T,b,_)=>{let E=ds(-.03,-.012,(T-c.x)*i.n.x+(b-c.y)*i.n.y+(_-c.z)*i.n.z),R=(1-ds(-.008,-.001,u(T,b,_)))*E,S=1-ds(-.006,-.002,a(T,b,_)),A=(T-c.x)*M.x+(b-c.y)*M.y+(_-c.z)*M.z,D=(T-c.x)*i.side.x+(b-c.y)*i.side.y+(_-c.z)*i.side.z;return[R*S,ds(-.004,.004,A+.45*D)]},F:i,tOrigin:l.clone().addScaledVector(i.n,-f),A:n,B:s,E:r,mic1:p,mic2:x,touch:{a:.09,b:.114,dome:.016},micPos:p,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Le(-.05,-.03,.025),drvN:i.n,panelC:c,recessDepth:f,wing:[Le(-.035,.1,-.1),Le(-.055,.155,-.135),Le(-.03,.205,-.155)]}}var hM={pro:oM,buds2:aM,buds2pro:cM,fe:lM};function uM(i,e,t,n){let s=hM[i](),r=st(`gbp-${i}-bud`,()=>{let v=tt(s.f,sM,rM,iM);return s.weights?jv(v,s.weights):v}),o=new ne,a=n(new k(r,s.weights?t.shell:t.body),"touch");if(o.add(a),s.wing){let v=new yi(s.wing,!1,"centripetal"),T=new k(new Di(v,28,.014,8,!1),t.silicone);T.scale.set(.72,1,.72),o.add(T)}let l=s.touch,c=tM(s.F,Le(0,0,0)),h;i==="pro"?(h=Ih(l.a,l.b,0,e,v=>-Math.tan(.17)*Math.abs(v)*l.a),c.position.copy(s.tOrigin).addScaledVector(s.F.n,.0018)):i==="fe"?(h=Ih(l.a,l.b,0,e,(v,T)=>l.dome*(1-Math.min(1,v*v+T*T))-l.dome),c.position.copy(s.tOrigin).addScaledVector(s.F.n,.0016)):(h=Ih(l.a,l.b,l.dome,e),c.position.copy(s.tOrigin).addScaledVector(s.F.n,-l.dome+.0016)),c.add(h),o.add(c);let u=t.dark.clone();u.emissive=new re(0);let f=[],d=(v,T,b)=>{let _=n(new k(new Ne(b,b,.004,20),u),"mics");return f.push(_.material),_.quaternion.setFromUnitVectors(Le(0,1,0),T),_.position.copy(v).addScaledVector(T,-.012),o.add(_),_},p=s.F;if(i==="pro")d(s.topMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,.85).normalize(),.0062),d(s.lowMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0055);else if(i==="buds2")d(s.mic1,p.n.clone().addScaledVector(p.up,.62).normalize(),.006),d(s.mic2,p.n.clone().addScaledVector(p.up,-.62).normalize(),.0054);else if(i==="buds2pro"){let v=n(new k(new Ct(.0095,s.slotA.distanceTo(s.slotB),6,14),u),"mics");f.push(v.material);let T=s.slotB.clone().sub(s.slotA).normalize(),b=p.n.clone().multiplyScalar(.8).addScaledVector(p.up,.45).normalize();v.quaternion.setFromUnitVectors(Le(0,1,0),T),v.scale.setScalar(1),v.position.copy(s.slotA).lerp(s.slotB,.5).addScaledVector(b,-.0125),o.add(v),d(s.pinP,p.n.clone().multiplyScalar(.85).addScaledVector(p.up,-.3).normalize(),.0055)}else d(s.mic1,p.n.clone().multiplyScalar(.6).addScaledVector(p.side,.8).normalize(),.005),d(s.mic2,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0048);let x=(v,T)=>{let b=T.clone().normalize(),_=Ft(s.f,v,b,.5),E=.004,R=Le(s.f(_.x+E,_.y,_.z)-s.f(_.x-E,_.y,_.z),s.f(_.x,_.y+E,_.z)-s.f(_.x,_.y-E,_.z),s.f(_.x,_.y,_.z+E)-s.f(_.x,_.y,_.z-E)).normalize();return{p:_,n:R}},g=(v,T,b,_=8e-4)=>{let E=new k(v,T);return E.quaternion.setFromUnitVectors(Le(0,1,0),b.n),E.position.copy(b.p).addScaledVector(b.n,_),o.add(E),E},m=s.inner||{sensor:Le(-.3,0,-.02),pins:[Le(-.3,.07,-.07),Le(-.3,.07,-.025)]};g(new Ne(.0125,.0125,.003,24),t.dark,x(Le(-.02,m.sensor.y,m.sensor.z),Le(-1,0,0)));for(let v of m.pins)g(new Ne(.0085,.0085,.004,16),t.gold,x(Le(-.02,v.y,v.z),Le(-1,-.1,0)));let y=Qv(t,n,s.tipOpts);eM(y,s.tipAt,s.tipDir);let M=nM(t,n,s.drvN);return M.position.copy(s.drvAt),o.add(y,M),{group:o,head:a,tipGroup:y,driverGroup:M,stemGroup:new ne,touch:h,micMats:f,tipBase:y.position.clone(),tipDir:s.tipDir,drvBase:M.position.clone(),drvDir:s.drvN.clone().negate(),micPos:s.micPos,S:s}}var dM={pro:{hw:.5,hd:.5,r:.24,rr:.2,H:.58,LH:.23,dome:.03,well:{x:.2,rx:.17,ry:.19,rz:.28,z:.06},ledOut:!0},buds2:{hw:.5,hd:.5,r:.21,rr:.18,H:.55,LH:.21,dome:.02,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},buds2pro:{hw:.5,hd:.5,r:.2,rr:.16,H:.54,LH:.21,dome:.012,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},fe:{hw:.5,hd:.5,r:.2,rr:.15,H:.54,LH:.2,dome:0,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1}},Wf=.014;function fM(i){let e=dM[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,h=.03,u=.005,f=yt(t,n,s,0,o,r),d=(R,S,A)=>f(R,S,A)-(l?l*Math.max(0,Math.min(1,(S-c)/a))*Math.max(0,1-(R/t)**2):0),p=yt(t-h,n-h,s-h,c-.2,o-h-.01,Math.max(.02,r-h)),x=yt(t-h,n-h,s-h,c-.035,c+.2,.012),g=e.well,m=Oi(Le(-g.x,c-.035,g.z),g.rx,g.ry,g.rz),y=Oi(Le(g.x,c-.035,g.z),g.rx,g.ry,g.rz),M=Pt(0,c-.035,-n+h+.1,t-h-.07,.022,.1,.015),v=Pt(0,c*.42,-n,.05,.016,.03,.014),T=Pt(0,c-u,n,.08,.012,.03,.009),b=(R,S,A)=>{let D=Q(d(R,S,A),S-(c-u),.008);return D=Q(D,-x(R,S,A),.008),D=ke(D,Q(M(R,S,A),d(R,S,A),.004),.012),D=Q(D,-Math.min(m(R,S,A),y(R,S,A)),.03),D=Q(D,-v(R,S,A),.003),D=Q(D,-T(R,S,A),.004),D},_=[Oi(Le(-g.x,o-h-.005,g.z),g.rx*.82,.02,g.rz*.8),Oi(Le(g.x,o-h-.005,g.z),g.rx*.82,.02,g.rz*.8)];return{C:e,HB:c,outer:d,base:b,lid:(R,S,A)=>{let D=Q(Q(d(R,S,A),c+u-S,.008),-p(R,S,A),.01);return D=Q(D,-Math.min(_[0](R,S,A),_[1](R,S,A)),.012),D},W:g}}function pM(i,e,t){let n=fM(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(v,T,b)=>n.outer(v,T,b)<-.012?1:0,c=.03,h=st(`gbp-${i}-case`,()=>tt(n.base,[-s-c,-c,-r-c],[s+c,a+.045,r+c],Wf,{classify:l})),u=st(`gbp-${i}-lid`,()=>tt(n.lid,[-s-c,a-.02,-r-c],[s+c,o+.08,r+c],Wf,{classify:l}).translate(0,-a,r)),f=new ne;f.position.y=-1;let d=t(new k(h,[e.case,e.inner]),"case"),p=t(new k(u,[e.case,e.inner]),"case");f.add(d);let x=n.W;for(let v of[-1,1])for(let T of[-.032,.032]){let b=a-.035-x.ry*Math.sqrt(Math.max(0,1-((v*x.x+T-v*x.x)/x.rx)**2-(-.215/x.rz)**2)),_=new k(new Ne(.009,.009,.01,14),e.gold);_.position.set(v*x.x+T,b+.004,x.z-.215),f.add(_)}let g=new ne;g.position.set(0,a,-r),g.add(p),g.rotation.x=-1.9,f.add(g);let m=new k(new Ne(.03,.03,.3,24).rotateZ(Math.PI/2),e.hinge);m.position.set(0,a-.002,-r+.012),f.add(m);let y=new At({color:0,toneMapped:!1}),M=new k(new Jt(.0085,14,10),y);return n.C.ledOut?(M.scale.z=.4,M.position.set(0,a*.55,r+.001)):(M.scale.y=.4,M.position.set(0,a-.033,r-.1)),f.add(M),M.userData.part="case",{caseGroup:f,lidPivot:g,leds:[M],HB:a,D:r*2,hd:r}}var Xf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function co(i="pro"){Yf[i]||(i="pro");let e=Yv(i),t={},n=new ne;n.name="galaxy-buds-"+i;let s=(A,D)=>{A.userData.part=D,A.castShadow=!0;let C=w=>{let I=w.clone();return w.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(I.onBeforeCompile=w.onBeforeCompile,I.customProgramCacheKey=w.customProgramCacheKey),I};A.material=Array.isArray(A.material)?A.material.map(C):C(A.material);for(let w of[A.material].flat())(t[D]||=new Set).add(w);return A},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=pM(i,e,s);n.add(r);let h=.6,u={};for(let A of["L","R"]){let D=A==="R"?1:-1,C=new ne;C.position.set(D*h,.12,.05);let w=new ne,I=uM(i,A,e,s);I.group.scale.x=D,w.add(I.group),w.rotation.y=-D*.35,C.add(w),n.add(C),u[A]={...I,sideGroup:C,mount:w}}n.position.y=.1,n.scale.setScalar(1.3);let f=new re,d={},p=0,x=0,g=1,m=1,y="off",M=new re(16777215),v=0,T=0,b=0,_=(A,D,C)=>new z(A,D,C),E=[u.L.touch,u.R.touch],R=new Set([...u.L.micMats,...u.R.micMats]),S={root:n,sides:u,parts:t,touchPanel:u.R.touch,touchPanels:E,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:.1,shieldScale:[.32,.35,.35],ringScale:.55,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>u.R.touch.localToWorld(_(0,.06,0)),mics:()=>u.L.head.localToWorld(u.L.micPos.clone()),tips:()=>u.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>r.localToWorld(_(.38,l*.6,c/2)),driver:()=>u.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(A){x=A?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(A,D){y=A,D&&M.set(D)},setMicGlow(A){T=A?1:0},thump(A=1){b=Math.max(b,A)},ripple(A,D,C){(C||S.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,D)},swipe(A,D,C){S.touchPanel.material.uniforms.uSwipe.value.set(A,D,0,C)},get exploded(){return p},update(A,D,C){let w=1-Math.pow(.0015,A);p+=(x-p)*w*.9;let I=Xf(p);g+=(Math.max(m,I)-g)*w*.7,o.rotation.x=-1.9*Xf(g);for(let U of["L","R"]){let H=u[U],F=U==="R"?1:-1,O=Math.sin(D*1.1+(F>0?0:1.7))*.03;H.sideGroup.position.set(F*(h+.3*I),.12+.3*I+O,.05),H.tipGroup.position.copy(H.tipBase).addScaledVector(H.tipDir,.3*I),H.driverGroup.visible=I>.02,H.driverGroup.position.copy(H.drvBase).addScaledVector(H.drvDir,.16*I);let V=1+b*.02;H.group.scale.set(F*V,V,V)}b*=Math.pow(.02,A);for(let[U,H]of Object.entries(t)){d[U]=(d[U]||0)+((S.hover===U?1:0)-(d[U]||0))*w,f.copy(S.accent).multiplyScalar(.13*d[U]);for(let F of H)F.emissive&&!R.has(F)&&F.emissive.copy(f)}for(let U of E){let H=U.material.uniforms;H.uTime.value=D,H.uColor.value.copy(S.accent),H.uHoverAmt.value+=((S.hover==="touch"?1:0)-H.uHoverAmt.value)*w,H.uEnabled.value+=((C.touchPanel?1:.15)-H.uEnabled.value)*w}v+=(T-v)*w;let N=v*(.55+.45*Math.sin(D*5));for(let U of R)U.emissive.copy(S.accent).multiplyScalar(N*1.2+.13*(d.mics||0));a.forEach(U=>{let H=0;y==="connected"?H=.9:y==="pairing"?H=Math.sin(D*12)>0?1:0:y==="charging"&&(H=.4+.6*(.5+.5*Math.sin(D*2))),U.material.color.copy(M).multiplyScalar(H*3)})}};return n.traverse(A=>{A.isMesh&&A.userData.part&&S.pickables.push(A)}),S.pickables.push(...E.filter(A=>!S.pickables.includes(A))),S}var OT=en(512,.7),It=(i,e,t)=>new z(i,e,t),lo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function mM(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Mn(t);return n.colorSpace=Ht,n.anisotropy=4,n}var gM=(i,e,t=9)=>mM(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),ho={buds3pro:{pro:!0,hasTip:!0,glass:{roughness:.03,transmission:1,tint:15002094,attDist:.55},tab:[2907391,16742958]},buds3:{pro:!1,hasTip:!1,glass:{roughness:.16,transmission:1,tint:14015200,attDist:.4},tab:[2907391,16742958]}};function Zf(i,e){let t=i.clone(),n=new re(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
varying float vMix;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),s.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uMetal2;
uniform float uCoat2;
varying float vMix;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, uMetal2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},t.customProgramCacheKey=()=>"twoTone-gb3",t}function xM(i){let e=ho[i],t=new Ie({color:11844033,metalness:1,roughness:.3,clearcoat:.35,clearcoatRoughness:.18,envMapIntensity:1});return{bud:e.pro?Zf(t,{color:723983,roughness:.1,metalness:.2,clearcoat:1}):t,case:Zf(new Ie({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),{color:460552,roughness:.7,metalness:0,clearcoat:0}),metal:new Ie({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),insert:new Ie({color:9278363,metalness:.28,roughness:.48,clearcoat:.18,clearcoatRoughness:.32}),glass:new Ie({color:10266806,metalness:0,roughness:.28,transparent:!0,opacity:.26,transmission:.46,ior:1.45,thickness:.035,attenuationColor:new re(6714246),attenuationDistance:1.2,specularIntensity:.16,envMapIntensity:.1,clearcoat:0,depthWrite:!1,side:si}),dark:new Ve({color:328966,roughness:.9}),silicone:new Ie({side:Ut,color:2434602,roughness:.5,sheen:.5,sheenColor:new re(7041152),sheenRoughness:.5}),grille:new Ve({map:gM("#2a2c30","#050506",7),roughness:.75,metalness:.2}),copper:new Ie({color:13145208,metalness:.9,roughness:.32}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1})}}function $f(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,h=1/a;return(u,f,d)=>{let p=u-i.x,x=f-i.y,g=d-i.z,m=p*s+x*r+g*o,y=m-a,M=p*a-s*m,v=x*a-r*m,T=g*a-o*m,b=M*M+v*v+T*T,_=m*m*a,E=y*y*a,R=Math.sign(l)*l*l*b;return Math.sign(y)*c*E>R?Math.sqrt(b+E)*h-n:Math.sign(m)*c*_<R?Math.sqrt(b+_)*h-t:(Math.sqrt(b*c*h)+m*l)*h-t}}function _M(i,e,t,n,s,r,o,a){return(l,c,h)=>{let u=l-i.x,f=c-i.y,d=h-i.z,p=Math.abs(u*e.x+f*e.y+d*e.z)-s+a,x=Math.abs(u*t.x+f*t.y+d*t.z)-r+a,g=Math.abs(u*n.x+f*n.y+d*n.z)-o+a;return Math.hypot(Math.max(p,0),Math.max(x,0),Math.max(g,0))+Math.min(Math.max(p,x,g),0)-a}}function Jf(i,e,t,n,s,r,o,a=.004){return(l,c,h)=>{let u=l-i.x,f=c-i.y,d=h-i.z,p=(u*e.x+f*e.y+d*e.z)/s,x=(u*t.x+f*t.y+d*t.z)/r,g=Math.abs(u*n.x+f*n.y+d*n.z),y=(Math.hypot(p,x)-1)*Math.min(s,r)+a,M=g-o+a;return Math.min(Math.max(y,M),0)+Math.hypot(Math.max(y,0),Math.max(M,0))-a}}function yM(i,e,t=.002){return It(i(e.x+t,e.y,e.z)-i(e.x-t,e.y,e.z),i(e.x,e.y+t,e.z)-i(e.x,e.y-t,e.z),i(e.x,e.y,e.z+t)-i(e.x,e.y,e.z-t)).normalize()}function Fh(i,e,t,n=It(1,0,0)){let s=Ft(i,e,t.clone().normalize(),1),r=yM(i,s),o=n.clone().addScaledVector(r,-n.dot(r)).normalize(),a=new z().crossVectors(r,o).normalize();return{p:s,n:r,u:o,v:a}}var Lc=(i,e,t)=>new qt().setFromRotationMatrix(new rt().makeBasis(i,e,t)),vM=.0052,Bh={buds3pro:{tx:.095,tz:.1,top:.06,bot:-.54},buds3:{tx:.088,tz:.094,top:.06,bot:-.5}};function Kf(i){let{tx:e,tz:t,top:n,bot:s}=Bh[i],r=Pt(0,(n+s)/2,0,e,(n-s)/2,t,.022),o=.034,a=Math.SQRT1_2,l=Math.hypot(.11,.065),c=Math.hypot(.07,.06),h=[.11/l,-.065/l],u=[.07/c,-.06/c],f=h[0]*e+h[1]*(s+.11),d=u[0]*t+u[1]*(s+.07);return(p,x,g)=>{let m=r(p,x,g),y=Math.abs(p),M=Math.abs(g);return m=Q(m,(y+M)*a-(e+t-o)*a,.01),m=Q(m,h[0]*y+h[1]*x-f,.007),m=Q(m,u[0]*M+u[1]*x-d,.007),m}}function MM(){let{tx:i,tz:e,top:t,bot:n}=Bh.buds3pro,s=Kf("buds3pro"),r=It(0,.05,0),o=It(.2,.034,.01),a=$f(r,o,.2,.092),l=Ke(.2,.034,.01,.28,.028,.013,.066),c=(M,v,T)=>Q(ke(a(M,v,T),l(M,v,T),.03),-M-i,.012),h=(M,v,T)=>ke(s(M,v,T),c(M,v,T),.011),u=Fh(h,It(.03,.05,0),It(.2,.78,.6),It(1,0,0)),f=_M(u.p,u.u,u.v,u.n,.034,.024,.011,.008),d=-.023,p=-.46,x=-.01,g=Ke(d,p,e,d,x,e,.0125);return{f:(M,v,T)=>{let b=Q(h(M,v,T),-f(M,v,T),.004);return b=Q(b,-g(M,v,T),.003),b},base:h,mix:(M,v,T,b,_,E)=>lo(.8,.95,E)*lo(-.01,-.003,M)*(1-lo(.044,.056,M))*(1-lo(0,.03,v))*lo(n+.04,n+.07,v),V0:u,sx:d,sy0:p,sy1:x,tx:i,tz:e,top:t,bot:n,tipAt:It(.255,.03,.012)}}function EM(){let{tx:i,tz:e,top:t,bot:n}=Bh.buds3,s=Kf("buds3"),r=$f(It(.035,.07,0),It(.15,.1,.004),.2,.158),o=(d,p,x)=>Q(r(d,p,x),-d-i,.014),a=(d,p,x)=>ke(s(d,p,x),o(d,p,x),.011),l=Fh(a,It(.07,.05,0),It(1,-.12,.2),It(0,1,0)),c=Jf(l.p,l.u,l.v,l.n,.115,.082,.014),h=Fh(a,It(0,.1,0),It(-.42,.5,.75),It(0,1,0)),u=Jf(h.p,h.u,h.v,h.n,.022,.022,.012,.003);return{f:(d,p,x)=>Q(Q(a(d,p,x),-c(d,p,x),.005),-u(d,p,x),.003),base:a,Vt:l,M0:h,tx:i,tz:e,top:t,bot:n}}function bM(i,e){let t=new ne,n=[new se(.03,0)],s=.17;for(let a=0;a<=26;a++){let l=a/26;n.push(new se(.056+.068*Math.sin(Math.min(1,l*1.05)*Math.PI*.56)*(.65+.35*Math.min(1,l*4)),l*s))}for(let a=1;a<=8;a++){let l=a/8*Math.PI*.5;n.push(new se(.118-.032*Math.sin(l)-.026*(a/8),s+.012*Math.sin(l)-.004))}let r=e(new k(new wt(n,56).rotateZ(-Math.PI/2),i.silicone),"tips");r.scale.set(1,1,.9);let o=new k(new Tt(.056,28).rotateY(Math.PI/2),i.grille);return o.position.x=s-.01,t.add(r,o),t}function SM(i,e){let t=new ne,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.095,-.018*Math.pow(1-r/16,1.5)));t.add(e(new k(new wt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new k(new Ne(.04,.04,.034,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.rotation.y=Math.PI,t.visible=!1,t}function TM(i,e,t,n){let s=ho[i],r=s.pro?MM():EM(),{tx:o,tz:a,bot:l}=r,c=st(`gb3-${i}-bud`,()=>tt(r.f,[-.17,l-.04,-.25],[.34,.31,.25],vM,s.pro?{mix:r.mix}:{})),h=new ne,u=n(new k(c,t.bud),"mics");h.add(u);let f=new Ve({color:328966,roughness:.9,emissive:new re(0)});f.map=t.grille.map;let d=[],p=E=>(E.userData.part="mics",h.add(E),d.push(E),E),x=It(0,-.65,.76).normalize(),g=It(0,l+.036,a-.012),m=Ft(r.f,g.clone().addScaledVector(x,-.04),x,.2),y=Lc(It(1,0,0),new z().crossVectors(x,It(1,0,0)).normalize(),x),M=new k(new pn(.05,.026,.006),new Ve({color:ho[i].tab[e==="R"?1:0],roughness:.45}));M.quaternion.copy(y),M.position.copy(m).addScaledVector(x,5e-4),h.add(M);for(let E of[-.052,.052]){let R=new k(new Tt(.0075,12),f);R.quaternion.copy(y),R.position.copy(m).add(It(E*.5,.012,.004)).addScaledVector(x,8e-4),p(R)}let v=null,T;if(s.pro){let E=new k(new Ln(.056,.04),f);E.quaternion.copy(Lc(r.V0.u,r.V0.v,r.V0.n)),E.position.copy(r.V0.p).addScaledVector(r.V0.n,-.0075),p(E);let R=r.sy1-r.sy0;v=new k(new Ct(.0085,R-.017,4,10),new At({color:16777215,toneMapped:!1})),v.scale.z=.5,v.position.set(r.sx,(r.sy0+r.sy1)/2,a-.0065),h.add(v),T=new ne;let S=bM(t,n);T.add(S),T.position.copy(r.tipAt)}else{T=new ne;let E=n(new k(new Tt(1,40),t.grille.clone()),"tips");E.scale.set(.098,.067,1),E.quaternion.copy(Lc(r.Vt.u,r.Vt.v,r.Vt.n)),E.position.copy(r.Vt.p).addScaledVector(r.Vt.n,-.0125),T.add(E);let R=new k(new Tt(.02,20),f);R.quaternion.copy(Lc(r.M0.u,r.M0.v,r.M0.n)),R.position.copy(r.M0.p).addScaledVector(r.M0.n,-.0105),p(R)}h.add(T);let b=new k(gn(o*.62,.2,4,()=>0,{rings:10,seg:64}),un([4,22]));b.position.set(0,-.22,a+.0015),b.userData.part="touch",b.userData.side=e==="R"?1:0,b.renderOrder=2,h.add(b);let _=SM(t,n);return _.position.set(.12,.03,.01),h.add(_),{group:h,head:u,tipGroup:T,driverGroup:_,touch:b,micMat:f,strip:v,tipBase:T.position.x,drvBase:_.position.x}}var jf={buds3pro:{hw:.72,hd:.6,r:.34,rr:.26,H:1.14,LH:.58,bx:.165},buds3:{hw:.72,hd:.58,r:.32,rr:.26,H:1.1,LH:.54,bx:.17}},Nh=.0085,zi=.036;function wM(i){let e=jf[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,l=o-a,c=.005,h=yt(t,n,s,0,o,r),u=(x,g,m)=>{let y=1-.03*Math.max(0,Math.min(1,(l-g)/l));return h(x/y,g,m/y)*y},f=yt(t-zi,n-zi,s-zi,l-.2,o-zi-.01,Math.max(.03,r-zi));return{C:e,HB:l,outer:u,base:(x,g,m)=>Q(u(x,g,m),g-(l-c),.008),lid:(x,g,m)=>Q(Q(u(x,g,m),l+c-g,.008),-f(x,g,m),.01)}}function RM(i){let{hw:e,hd:t,r:n}=i.C,s=i.HB-.04,r=i.HB+.075,o=yt(e-zi-.024,t-zi-.024,n-zi-.024,s,r,.075),a=[-1,1].map(c=>{let h=c*.245,u=Pt(h,r+.002,.15,.19,.075,.19,.075),f=Ke(h,r+.003,.04,c*.46,r+.003,-.28,.088);return(d,p,x)=>ke(u(d,p,x),f(d,p,x),.045)});return{f:(c,h,u)=>Q(o(c,h,u),-Math.min(a[0](c,h,u),a[1](c,h,u)),.018),y1:r}}function AM(i,e,t){let n=wM(i),{hw:s,hd:r,H:o,r:a}=n.C,l=n.HB,c=.03,h=st(`gb3-${i}-case`,()=>tt(n.base,[-s-c,-c,-r-c],[s+c,l+.12,r+c],Nh)),u=RM(n),f=st(`gb3-${i}-tray`,()=>tt(u.f,[-s,l-.04,-r],[s,u.y1+.03,r],Nh)),d=l+.07,p=st(`gb3-${i}-lid`,()=>tt(n.lid,[-s-c,l-.02,-r-c],[s+c,o+.08,r+c],Nh,{classify:(E,R,S)=>R<d?1:0}).translate(0,-l,r)),x=new ne;x.position.y=-1;let g=t(new k(h,e.metal),"case"),m=t(new k(f,e.insert),"case"),y=t(new k(p,[e.glass,e.metal]),"case");x.add(g,m);let M=new ne;M.position.set(0,l,-r),M.add(y),M.rotation.x=-1.9,x.add(M);for(let E of[-1,1])for(let R of[-.02,.02]){let S=new k(new Ne(.008,.008,.01,12),e.copper);S.position.set(E*.43,u.y1+.008,-.24+R),x.add(S)}let v=new At({color:0,toneMapped:!1}),T=l*.46,b=Ft(n.base,It(0,T,0),It(0,0,1),1).z,_=new k(new Jt(.0105,16,10),v);return _.scale.z=.35,_.position.set(0,T,b+5e-4),_.userData.part="case",x.add(_),{caseGroup:x,lidPivot:M,leds:[_],HB:l,D:r*2}}function Hh(i="buds3pro"){ho[i]||(i="buds3pro");let e=ho[i],t=xM(i),n={},s=new ne;s.name="galaxy-"+i;let r=(H,F)=>{H.userData.part=F,H.castShadow=!0;let O=V=>{let j=V.clone();return V.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(j.onBeforeCompile=V.onBeforeCompile,j.customProgramCacheKey=V.customProgramCacheKey),j};H.material=Array.isArray(H.material)?H.material.map(O):O(H.material);for(let V of[H.material].flat())(n[F]||=new Set).add(V);return H},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:h}=AM(i,t,r);s.add(o);let u=jf[i].bx,f=-1+c+.13,d={};for(let H of["L","R"]){let F=H==="R"?1:-1,O=new ne;O.position.set(F*.245,f,.15);let V=new ne,j=TM(i,H,t,r);j.group.scale.x=F,V.add(j.group);let oe=new Vt;oe.position.set(F*.15,-.13,0),V.add(oe),O.add(V),s.add(O),d[H]={...j,sideGroup:O,mount:V,shieldAnchor:oe,shieldSize:[.5,.56,.4]}}s.position.y=.1,s.scale.setScalar(1);let p=new re,x={},g=0,m=0,y=0,M=0,v=1,T=1,b="off",_=new re(16777215),E=0,R=0,S=0,A=[d.L.touch,d.R.touch],D=new Set([d.L.micMat,d.R.micMat]),C=new re(15397375),w=new re,I=new re(16773336),N=new re(14412031),U={root:s,sides:d,parts:n,touchPanel:d.R.touch,touchPanels:A,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:.1,shieldScale:[.5,.56,.4],ringScale:.8,views:{home:{az:.45,polar:1.28,r:7.4},sound:{az:.45,polar:1.28,r:7.4},controls:{az:.3,polar:1.3,r:5.2},device:{az:-.35,polar:1.12,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>d.R.touch.localToWorld(It(0,.05,.01)),mics:()=>d.L.head.localToWorld(It(0,-.46,.1)),tips:()=>d.R.tipGroup.localToWorld(It(.12,0,0)),case:()=>o.localToWorld(It(.42,c*.46,h/2)),driver:()=>d.R.driverGroup.localToWorld(It(0,.09,0))},setExplode(H){m=H?1:0},toggleSwivel(){T=T?0:1},setExtend(){},setShowcase(H){M=H?1:0},setLed(H,F){b=H,F&&_.set(F)},setMicGlow(H){R=H?1:0},thump(H=1){S=Math.max(S,H)},ripple(H,F,O){(O||U.touchPanel).material.uniforms.uRipple.value.set(H.x,H.y,F)},swipe(H,F,O){for(let V of A)V.material.uniforms.uSwipe.value.set(H,F,0,O)},get exploded(){return g},update(H,F,O){let V=1-Math.pow(.0015,H);g+=(m-g)*V*.9,y+=(M-y)*V*.9;let j=Uh(g),oe=Math.max(j,Uh(y)*.8);v+=(Math.max(T,oe)-v)*V*.7,a.rotation.x=-1.9*Uh(v);for(let he of["L","R"]){let ce=d[he],pe=he==="R"?1:-1,ue=oe*Math.sin(F*1.1+(pe>0?0:1.7))*.03;ce.sideGroup.position.set(pe*(.245+.42*oe),f+.62*oe+ue,.15+.1*oe),ce.mount.rotation.set(1.08*(1-j),-pe*.95*oe,0),ce.tipGroup.position.x=ce.tipBase+(e.pro?.3:.1)*j,ce.driverGroup.visible=j>.02,ce.driverGroup.position.x=ce.drvBase+.2*j;let Ue=1+S*.02;ce.group.scale.set(pe*Ue,Ue,Ue)}S*=Math.pow(.02,H);for(let[he,ce]of Object.entries(n)){x[he]=(x[he]||0)+((U.hover===he?1:0)-(x[he]||0))*V,p.copy(U.accent).multiplyScalar(.13*x[he]);for(let pe of ce)pe.emissive&&!D.has(pe)&&pe.emissive.copy(p)}for(let he of A){let ce=he.material.uniforms;ce.uTime.value=F,ce.uColor.value.copy(U.accent),ce.uHoverAmt.value+=((U.hover==="touch"?1:0)-ce.uHoverAmt.value)*V,ce.uEnabled.value+=((O.touchPanel?1:.15)-ce.uEnabled.value)*V}E+=(R-E)*V;let J=E*(.55+.45*Math.sin(F*5));for(let he of D)he.emissive.copy(U.accent).multiplyScalar(J*1.4+.13*(x.mics||0));if(l.forEach(he=>{let ce=0;b==="connected"?ce=.9:b==="pairing"?ce=Math.sin(F*12)>0?1:0:b==="charging"&&(ce=.4+.6*(.5+.5*Math.sin(F*2))),he.material.color.copy(_).multiplyScalar(ce*3)}),e.pro){let he=O.noiseMode;w.copy(C).lerp(he==="ambient"?I:N,he==="off"?0:.5);let ce=he==="off"?1.1:1.8+.2*Math.sin(F*1.4);b==="pairing"?ce=Math.sin(F*12)>0?3:.3:b==="charging"?ce=1+1.4*(.5+.5*Math.sin(F*2)):b==="connected"&&w.lerp(_,.25);for(let pe of["L","R"])d[pe].strip.material.color.copy(w).multiplyScalar(ce)}}};return s.traverse(H=>{H.isMesh&&H.userData.part&&U.pickables.push(H)}),U.pickables.push(...A.filter(H=>!U.pickables.includes(H))),U}var Uh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Wh=(i,e)=>st(i,()=>{let t=performance.now(),n=e();return console.log(i,Math.round(performance.now()-t),"ms"),n}),We=1/40,CM=en(512,.7),Vi=(i,e,t)=>new z(i,e,t),Dc=i=>Math.max(0,Math.min(1,i)),PM=(i,e,t)=>{let n=Dc((t-i)/(e-i));return n*n*(3-2*n)};function np(i,e,t,{repeat:n=!1,aniso:s=4}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new Mn(r);return o.colorSpace=Ht,o.anisotropy=s,n&&(o.wrapS=o.wrapT=gi),o}var IM=()=>np(64,64,(i,e,t)=>{i.fillStyle="#050607",i.fillRect(0,0,e,t),i.strokeStyle="#252a30",i.lineWidth=5;for(let n=-t;n<=e+t;n+=16)i.beginPath(),i.moveTo(n,0),i.lineTo(n+t,t),i.stroke(),i.beginPath(),i.moveTo(n+t,0),i.lineTo(n,t),i.stroke()},{repeat:!0,aniso:8}),LM=i=>np(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.arc(t/2,n/2,t*.46,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.beginPath(),e.arc(t/2,n/2,t*.45,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,0.55)",e.font="bold 70px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+4)}),ip={black:{shell:{color:855569,metalness:.18,roughness:.2,clearcoat:1,clearcoatRoughness:.12},matte:{color:1908258,metalness:0,roughness:.5,bump:.12},caseOuter:{color:987155,metalness:.25,roughness:.16,clearcoat:1,clearcoatRoughness:.05},caseIn:{color:723982,metalness:0,roughness:.92,bump:.1},gold:13214298},bronze:{shell:{color:12944488,metalness:.9,roughness:.14,clearcoat:1,clearcoatRoughness:.05},matte:{color:8212293,metalness:0,roughness:.55,bump:.12},caseOuter:{color:10907228,metalness:.5,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},caseIn:{color:9330517,metalness:0,roughness:.6,bump:.2},gold:14726250}};function Oh(i){return new Ie({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?CM:null,bumpScale:i.bump||0})}function DM(i,e){let t=i.clone(),n=new re(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness||0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
varying float vMix;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),s.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uMetal2;
uniform float uCoat2;
varying float vMix;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, uMetal2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},t.customProgramCacheKey=()=>"gbl-twoTone",t}function NM(i){let e=ip[i];return{shell:DM(Oh(e.shell),e.matte),case:Oh(e.caseOuter),inner:Oh(e.caseIn),dark:new At({color:329223,side:Ut,toneMapped:!1}),mesh:new At({color:1975080,map:IM(),side:Ut,toneMapped:!1}),mic:new Ve({color:460809,roughness:.82,metalness:.1,emissive:0,side:Ut}),gold:new Ie({color:e.gold,metalness:1,roughness:.25}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1}),hinge:new Ie({color:e.caseOuter.color,metalness:.7,roughness:.3,clearcoat:.6})}}var zh={y:1.6,z:22,r:18.5};function sp(i,e){let t=i+5.4,n=e-.15,s=10.9,r=-.8,o=Dc((t*s+n*r)/(s*s+r*r)),a=Math.hypot(t-s*o,n-r*o)-8.1,l=Math.hypot(i-zh.y,e-zh.z)-zh.r;return Q(a,-l,.85)}var rp=(i,e,t,n,s,r,o)=>{let a=s-t,l=r-n,c=i-t,h=e-n,u=Dc((c*a+h*l)/(a*a+l*l||1));return Math.hypot(c-a*u,h-l*u)-o},Fn={grille:[-6,3.9,-1.2,3.7,1.35],mic:[8.6,.6,.8],duct:[-8.6,-4.4,.4,-6.3,.7],ductHole:[-9.4,-4,1]},ps={vent:[-6.4,-.9,-1.4,-.9,1.3],mic:[-3.4,3.4,.7],pad:[-9.4,-.9,-9.4,1.6,2.3],pins:[[-9.4,-.55],[-9.4,1.25]]},kh={dir:Vi(-1,.22,-.08).normalize(),base:Vi(-4.8,5.4,-1.2),len:3.6,end:3.35,r:2.15,holeR:1.4},Gh=null;function op(){if(Gh)return Gh;let{dir:i,base:e,len:t,end:n,r:s}=kh,r=Ke(e.x,e.y-1,e.z,e.x+i.x*t,e.y-1+i.y*t,e.z+i.z*t,s),o=Ke(e.x,e.y+1,e.z,e.x+i.x*t,e.y+1+i.y*t,e.z+i.z*t,s),a=e.clone().addScaledVector(i,n),l=wn(0,-5.25,.45,7.35),c=wn(0,5.45,-.5,7.25),h=Ke(0,-5.25,.45,0,5.45,-.5,7.08),u=Ke(-48,1.4,43,48,1.4,43,36),f=(p,x,g)=>{let m=ke(ke(h(p,x,g),l(p,x,g),1.35),c(p,x,g),1.35);m=Q(m,-u(p,x,g),.9);let y=ke(r(p,x,g),o(p,x,g),1.5);return y=Q(y,(p-e.x)*i.x+(x-e.y)*i.y+(g-e.z)*i.z-n,.75),m=ke(m,y,1.55),m};return Gh={f:(p,x,g)=>{let m=f(p,x,g);if(m>2.5||m<-3.5)return m;let y=m,M=p-a.x,v=x-a.y,T=g-a.z,b=M*i.x+v*i.y+T*i.z,_=Math.hypot(M-i.x*b,v-i.y*b,T-i.z*b);return y=Q(y,-Math.max(_-kh.holeR,-1-b),.2),y},base:f}}function UM(i,e,t,n){let s=0,r=20*n;if(i(s,e,t)>0)return null;for(let o=0;o<30;o++){let a=(s+r)/2;i(a,e,t)<0?s=a:r=a}return(s+r)/2}function FM(i,e,t,n,s=.05){let r=Vi(i(e+s,t,n)-i(e-s,t,n),i(e,t+s,n)-i(e,t-s,n),i(e,t,n+s)-i(e,t,n-s));return r.length()?r.normalize():Vi(1,0,0)}function Nc(i,e,t,{side:n=1,depth:s=.5,rings:r=6,seg:o=40,uvFn:a,reach:l=30}){let c=[],h=[],u=[],f=(m,y)=>{let M=UM(i,m,y,n);if(M===null)return null;let v=FM(i,M,m,y);return Vi(M,m,y).addScaledVector(v,-s)},d=(m,y)=>{let M=f(m,y)||Vi(n*5,m,y);c.push(M.x*We,M.y*We,M.z*We);let v=a(m,y);h.push(v[0],v[1])};d(t[0],t[1]);for(let m=0;m<o;m++){let y=m/o*Math.PI*2,M=Math.cos(y),v=Math.sin(y),T=0;for(;T<l&&e(t[0]+M*(T+.15),t[1]+v*(T+.15))<0;)T+=.15;for(let b=1;b<=r;b++)d(t[0]+M*T*(b/r),t[1]+v*T*(b/r))}let p=(m,y)=>1+m%o*r+(y-1);for(let m=0;m<o;m++){u.push(0,p(m,1),p(m+1,1));for(let y=1;y<r;y++)u.push(p(m,y),p(m,y+1),p(m+1,y+1),p(m,y),p(m+1,y+1),p(m+1,y))}let x=new zt;if(x.setAttribute("position",new Je(c,3)),x.setAttribute("uv",new Je(h,2)),x.setIndex(u),x.computeVertexNormals(),x.attributes.normal.getX(0)*n<0){let m=x.index.array;for(let y=0;y<m.length;y+=3){let M=m[y+1];m[y+1]=m[y+2],m[y+2]=M}x.computeVertexNormals()}return x}var Qf={min:[-14,-14.5,-9.5],max:[9.5,16,9.5]};function BM(){return Wh("gbl-bud",()=>{let i=op();return tt(i.f,Qf.min,Qf.max,.21,{uvScale:3*We,mix:t=>1-PM(-5.8,-2.4,t)}).scale(We,We,We)})}var HM=(i,e=1/.55)=>(t,n)=>[(t-i[0])*e,(n-i[1])*e],Uc=(i,e)=>Wh(i,()=>e(op()));var OM=()=>Uc("gbl-grille-in",i=>Nc(i.f,(e,t)=>rp(e,t,...ps.vent)+.12,[(ps.vent[0]+ps.vent[2])/2,ps.vent[1]],{side:-1,depth:.55,uvFn:HM([0,0]),rings:5,seg:36})),Xh=(i,e,t)=>Uc(i,n=>Nc(n.f,(s,r)=>Math.hypot(s-e[0],r-e[1])-e[2],[e[0],e[1]],{side:t,depth:1.3,uvFn:()=>[0,0],rings:2,seg:20})),zM=()=>Xh("gbl-mic-out",Fn.mic,1),GM=()=>Xh("gbl-duct-hole",Fn.ductHole,1),VM=()=>Xh("gbl-mic-in",ps.mic,-1),kM=()=>Uc("gbl-duct",i=>Nc(i.f,(e,t)=>rp(e,t,Fn.duct[0],Fn.duct[1],Fn.duct[2],Fn.duct[3],Fn.duct[4]),[(Fn.duct[0]+Fn.duct[2])/2,(Fn.duct[1]+Fn.duct[3])/2],{depth:.6,uvFn:()=>[0,0],rings:3,seg:30})),js={y:[-11.5,11],z:[-6.5,6.6]};function WM(){return Uc("gbl-touch",i=>Nc(i.f,(e,t)=>sp(e,t)+2.2,[-1,-.6],{depth:-.12,rings:14,seg:72,uvFn:(e,t)=>[(js.z[1]-t)/(js.z[1]-js.z[0]),(e-js.y[0])/(js.y[1]-js.y[0])]}))}function XM(i,e,t,n){let s=new ne,r=t(new k(BM(),e.shell),"mics");s.add(r);let o=new k(WM(),un([8,14]));o.userData.part="touch",o.userData.side=i==="R"?1:0,o.renderOrder=2,s.add(o);let a=e.mic,l=(T,b,_)=>{let E=new k(T,_);return E.userData.part=b,s.add(E),E};l(zM(),"mics",e.mic),l(GM(),"mics",e.mic),l(kM(),"mics",e.dark),l(VM(),"mics",e.dark);let c=new ne,h=t(new k(OM(),e.mesh),"tips");c.add(h);let{dir:u,base:f,end:d,holeR:p}=kh,x=f.clone().addScaledVector(u,d),g=t(new k(new Tt(p*We*.98,32),e.dark),"tips");g.quaternion.setFromUnitVectors(Vi(0,0,1),u),g.position.copy(x).addScaledVector(u,-.55).multiplyScalar(We);let m=new k(new Tt(p*We*.8,24),e.mesh);m.quaternion.copy(g.quaternion),m.position.copy(x).addScaledVector(u,-.45).multiplyScalar(We),c.add(g,m),s.add(c);for(let[T,b]of ps.pins){let _=new k(new Ne(.62*We,.62*We,.7*We,14).rotateZ(Math.PI/2),e.gold);_.position.set(-7.35*We,T*We,b*We),s.add(_)}let y=new ne,M=[];for(let T=0;T<=16;T++)M.push(new se(.012+T/16*.138,-.02*Math.pow(1-T/16,1.5)));y.add(t(new k(new wt(M,48).rotateZ(Math.PI/2),e.driver),"driver"));let v=t(new k(new Ne(.095,.095,.04,32).rotateZ(Math.PI/2),e.magnet),"driver");return v.position.x=.035,y.add(v),y.position.set(-.04,-.02,.01),y.visible=!1,s.add(y),{group:s,head:r,tipGroup:c,driverGroup:y,stemGroup:new ne,touch:o,micMat:a,tipBase:0,drvBase:y.position.x}}var Gi={hw:25,hd:25,r:10.5,rr:4.6,H:27.8,LH:9.6,dome:.7,wall:2.6,deck:4.4};Gi.HB=Gi.H-Gi.LH;var Vh=.25,uo={x:10.4,z:-1.5,depth:9.6},Qs=Gi.HB-Gi.deck;function qM(i,e,t,n){let s=uo.x-n,r=Qs+e,o=uo.z-t;return Vi(i==="R"?s:-s,r,o)}var YM=(i,e,t)=>sp(uo.z-e,uo.x-Math.abs(i))-t,ZM=(i,e,t,n)=>(s,r,o)=>{let a=YM(s,o,i)+n,l=Math.abs(r-(e+t)/2)-(t-e)/2+n;return Math.min(Math.max(a,l),0)+Math.hypot(Math.max(a,0),Math.max(l,0))-n};function JM(){let{hw:i,hd:e,r:t,rr:n,H:s,LH:r,dome:o,wall:a,HB:l}=Gi,c=yt(i,e,t,0,s,n),h=(y,M,v)=>c(y,M,v)-o*Dc((M-l)/r)*Math.max(0,1-(y/i)**2)*Math.max(0,1-(v/e)**2)*1.6,u=yt(i-a,e-a,t-a,Qs,l+6,1.3),f=ZM(.9,Qs-uo.depth,Qs+8,3.2),d=Pt(0,l+Vh,-e+8.4,11.6,1.1,1.7,.8),p=Pt(0,6.2,-e,4.3,1.55,3,1.4),x=Pt(0,l,-e+1.6,10.8,3.6,3.2,1);return{outer:h,base:(y,M,v)=>{let T=h(y,M,v);if(T>3)return T;let b=Q(T,M-(l-Vh),.4);return b=Q(b,-u(y,M,v),.6),b=Q(b,-f(y,M,v),.8),b=Q(b,-p(y,M,v),.2),b=Q(b,-x(y,M,v),.3),b},lid:(y,M,v)=>{let T=h(y,M,v);if(T>3)return T;let b=Q(T,l+Vh-M,.4);return b=Q(b,-d(y,M,v),.3),b=Q(b,-x(y,M,v),.3),b}}}function ep(i){let{hw:e,hd:t,H:n,HB:s}=Gi,r=1.2;return Wh(`gbl-case-${i}`,()=>{let o=JM(),a=(h,u,f)=>o.outer(h,u,f)<-.5?1:0,l=.4;return(i==="base"?tt(o.base,[-e-r,-r,-t-r],[e+r,s+.8,t+r],l,{classify:a,uvScale:3*We}):tt(o.lid,[-e-r,s-.8,-t-r],[e+r,n+1.6,t+r],l,{classify:a,uvScale:3*We}).translate(0,-s,t)).scale(We,We,We)})}function $M(i,e){let{hd:t,HB:n}=Gi,s=e(new k(ep("base"),[i.case,i.inner]),"case"),r=e(new k(ep("lid"),[i.case,i.inner]),"case"),o=new ne;o.position.y=-1,o.add(s);for(let f of["L","R"])for(let[d,p]of ps.pins){let x=qM(f,-8.6,d,p),g=new k(new Ne(.6*We,.6*We,.5*We,14),i.gold);g.position.set(x.x*We,(x.y-.25)*We,x.z*We),o.add(g)}for(let[f,d]of[["L",-9.8],["R",9.8]]){let p=new k(new Ln(4.6*We,4.6*We).rotateX(-Math.PI/2),new At({map:LM(f),transparent:!0,depthWrite:!1,toneMapped:!1}));p.position.set(d*We,(Qs+.05)*We,17.6*We),p.renderOrder=1,o.add(p)}let a=new k(new Tt(.45*We,14).rotateX(-Math.PI/2),i.dark);a.position.set(0,(Qs+.06)*We,14*We),o.add(a);let l=new ne;l.position.set(0,n*We,-t*We),l.add(r);let c=new k(new pn(21*We,1.2*We,8.5*We),i.hinge);c.position.set(0,.55*We,-1.4*We),c.userData.part="case",l.add(c),l.rotation.x=-1.9,o.add(l);let h=new At({color:0,toneMapped:!1}),u=new k(new Jt(.62*We,14,10),h);return u.scale.z=.4,u.position.set(0,n*.5*We,(t+.02)*We),u.userData.part="case",o.add(u),{caseGroup:o,lidPivot:l,leds:[u],HB:n*We,D:t*2*We}}function ap(i="black"){ip[i]||(i="black");let e=NM(i),t={},n=new ne;n.name="galaxy-buds-live";let s=(A,D)=>{A.userData.part=D,A.castShadow=!0;let C=w=>{let I=w.clone();return w.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(I.onBeforeCompile=w.onBeforeCompile,I.customProgramCacheKey=w.customProgramCacheKey),I};A.material=Array.isArray(A.material)?A.material.map(C):C(A.material);for(let w of[A.material].flat())(t[D]||=new Set).add(w);return A},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=$M(e,s);n.add(r);let h=.7,u={};for(let A of["L","R"]){let D=A==="R"?1:-1,C=new ne;C.position.set(D*h,.12,.05);let w=new ne,I=XM(A,e,s,i);I.group.scale.x=D,w.add(I.group),w.rotation.y=-D*.35,C.add(w),n.add(C),u[A]={...I,sideGroup:C,mount:w}}n.position.y=.1,n.scale.setScalar(1.12);let f=new re,d={},p=0,x=0,g=1,m=1,y="off",M=new re(16777215),v=0,T=0,b=0,_=(A,D,C)=>new z(A,D,C),E=[u.L.touch,u.R.touch],R=new Set([u.L.micMat,u.R.micMat]),S={root:n,sides:u,parts:t,touchPanel:u.R.touch,touchPanels:E,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:.1,shieldScale:[.3,.5,.34],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>u.R.touch.localToWorld(_(7.4*We,0,0)),mics:()=>u.L.head.localToWorld(_(7*We,Fn.mic[0]*We,Fn.mic[1]*We)),tips:()=>u.R.group.localToWorld(_(-8.6*We,-3.7*We,-.9*We)),case:()=>r.localToWorld(_(.35,l*.5,c/2)),driver:()=>u.R.driverGroup.localToWorld(_(0,.1,0))},setExplode(A){x=A?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(A,D){y=A,D&&M.set(D)},setMicGlow(A){T=A?1:0},thump(A=1){b=Math.max(b,A)},ripple(A,D,C){(C||S.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,D)},swipe(A,D,C){S.touchPanel.material.uniforms.uSwipe.value.set(A,D,0,C)},get exploded(){return p},update(A,D,C){let w=1-Math.pow(.0015,A);p+=(x-p)*w*.9;let I=tp(p);g+=(Math.max(m,I)-g)*w*.7,o.rotation.x=-1.9*tp(g);for(let U of["L","R"]){let H=u[U],F=U==="R"?1:-1,O=Math.sin(D*1.1+(F>0?0:1.7))*.03;H.sideGroup.position.set(F*(h+.3*I),.12+.3*I+O,.05),H.tipGroup.position.x=H.tipBase-.32*I,H.driverGroup.visible=I>.02,H.driverGroup.position.x=H.drvBase-.2*I;let V=1+b*.02;H.group.scale.set(F*V,V,V)}b*=Math.pow(.02,A);for(let[U,H]of Object.entries(t)){d[U]=(d[U]||0)+((S.hover===U?1:0)-(d[U]||0))*w,f.copy(S.accent).multiplyScalar(.13*d[U]);for(let F of H)F.emissive&&!R.has(F)&&F.emissive.copy(f)}for(let U of E){let H=U.material.uniforms;H.uTime.value=D,H.uColor.value.copy(S.accent),H.uHoverAmt.value+=((S.hover==="touch"?1:0)-H.uHoverAmt.value)*w,H.uEnabled.value+=((C.touchPanel?1:.15)-H.uEnabled.value)*w}v+=(T-v)*w;let N=v*(.55+.45*Math.sin(D*5));for(let U of R)U.emissive.copy(S.accent).multiplyScalar(N*1.2+.13*(d.mics||0));a.forEach(U=>{let H=0;y==="connected"?H=.9:y==="pairing"?H=Math.sin(D*12)>0?1:0:y==="charging"&&(H=.4+.6*(.5+.5*Math.sin(D*2))),U.material.color.copy(M).multiplyScalar(H*3)})}};return n.traverse(A=>{A.isMesh&&A.userData.part&&S.pickables.push(A)}),S.pickables.push(...E.filter(A=>!S.pickables.includes(A))),S}var tp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var at=(i,e,t)=>new z(i,e,t),Fc=.0056,cp=.0105,ms=(i,e)=>(i.quaternion.setFromUnitVectors(at(0,1,0),e.clone().normalize()),i),lp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Bc(i,e,t,{srgb:n=!0}={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Mn(s);return n&&(r.colorSpace=Ht),r.anisotropy=4,r}var qh=(i,e,t,n,s,r)=>{i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()};function KM(i){return Bc(160,640,(e,t,n)=>{e.fillStyle="#42464e",e.fillRect(0,0,t,n);let s=e.createLinearGradient(0,0,t,0);if(s.addColorStop(0,"rgba(255,255,255,0.10)"),s.addColorStop(.5,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=s,e.fillRect(0,0,t,n),i==="grille"){e.fillStyle="#08090a";for(let[r,o]of[[34,96],[n-96,n-34]])for(let a=r,l=0;a<o;a+=9,l++)for(let c=40+l%2*6;c<t-36;c+=12)e.beginPath(),e.arc(c,a,2.6,0,7),e.fill();return}e.save(),i==="oval"?(e.beginPath(),e.ellipse(t/2,n*.42,t*.38,n*.34,0,0,7),e.clip()):(qh(e,14,14,t-28,n*.66,46),e.clip()),e.strokeStyle="rgba(235,240,250,0.78)",e.lineWidth=4;for(let r=-n;r<n*1.2;r+=12)e.beginPath(),e.moveTo(-10,r+60),e.lineTo(t+10,r-70),e.stroke();e.restore()})}var hp=(i,e)=>Bc(128,128,(t,n)=>{t.fillStyle=i,t.fillRect(0,0,n,n),t.fillStyle=e;for(let s=0,r=4;r<n;r+=7,s++)for(let o=s%2*4+3;o<n;o+=8)t.beginPath(),t.arc(o,r,2.3,0,7),t.fill()}),jM=()=>Bc(512,128,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.strokeStyle="#fff",i.lineWidth=3;for(let n=-t;n<e+t;n+=8)i.beginPath(),i.moveTo(n,t),i.lineTo(n+t*.7,0),i.stroke()},{srgb:!1}),up=()=>Bc(512,384,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#0c1126"),n.addColorStop(1,"#1b2347"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e*.72,t*.2,0,e*.72,t*.2,e*.55);s.addColorStop(0,"rgba(90,140,255,0.45)"),s.addColorStop(1,"rgba(90,140,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,255,255,0.55)";for(let o=0;o<4;o++)i.beginPath(),i.arc(30+o*22,28,5,0,7),i.fill();i.fillStyle="rgba(190,210,255,0.5)",qh(i,e*.22,t*.22,e*.56,t*.16,16),i.fill(),i.fillStyle="rgba(190,210,255,0.22)",qh(i,e*.3,t*.44,e*.4,t*.05,8),i.fill();let r=[[.27,"#6fe3a1",.85],[.5,"#8fb6ff",.55],[.73,"#6fe3a1",1]];for(let[o,a,l]of r)i.lineWidth=12,i.strokeStyle="rgba(255,255,255,0.14)",i.beginPath(),i.arc(e*o,t*.68,44,0,7),i.stroke(),i.strokeStyle=a,i.lineCap="round",i.beginPath(),i.arc(e*o,t*.68,44,-Math.PI/2,-Math.PI/2+Math.PI*2*l),i.stroke();i.fillStyle="rgba(255,255,255,0.3)";for(let o=0;o<5;o++)i.beginPath(),i.arc(e/2+(o-2)*16,t-24,o===2?5:3.5,0,7),i.fill()}),Yh={"jbl-tour-pro":{black:{label:"Black",body:1513499,case:1710878,inner:855311,tip:1776671},latte:{label:"Latte",body:11905433,case:12365984,inner:10129281,tip:13616824}},"jbl-live-beam":{black:{label:"Black",body:3026997,case:2961204,inner:1710878,tip:2303016},green:{label:"Green",body:2058840,case:2254166,inner:1722944,tip:1920322},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-buds":{black:{label:"Black",body:3158583,case:3092790,inner:1776672,tip:2829360},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-flex":{black:{label:"Black",body:723982,case:2961204,inner:1710878,tip:2303016},sand:{label:"Sand",body:11574404,case:12759711,inner:13681587,tip:14471876},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692}}},QM={"jbl-tour-pro":{metalness:.25,roughness:.5,clearcoat:.1,clearcoatRoughness:.5,bump:.1},"jbl-live-beam":{metalness:.5,roughness:.5,clearcoat:.2,clearcoatRoughness:.4,bump:.12},"jbl-live-buds":{metalness:.55,roughness:.4,clearcoat:.25,clearcoatRoughness:.35,bump:.12},"jbl-live-flex":{metalness:0,roughness:.12,clearcoat:1,clearcoatRoughness:.05,bump:0}};function e1(i){let e=Yh[i].black,t=QM[i],n=en(512,.7),s=(o,a)=>(o.userData.role=a,o),r=i==="jbl-tour-pro";return{body:s(new Ie({color:e.body,metalness:t.metalness,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,bumpMap:t.bump?n:null,bumpScale:t.bump}),"body"),plate:new Ie({color:16777215,map:KM(r?"grille":i==="jbl-live-buds"?"oval":"pill"),metalness:r?.3:.55,roughness:r?.4:.16,clearcoat:1,clearcoatRoughness:.05}),case:s(new Ie({color:Yh[i].black.case,metalness:r?.35:.6,roughness:r?.5:.38,clearcoat:r?.05:.2,clearcoatRoughness:.4,bumpMap:n,bumpScale:.1}),"case"),inner:s(new Ie({color:e.inner,roughness:r?.7:.55,clearcoat:.1,bumpMap:n,bumpScale:.2}),"inner"),silicone:s(new Ie({side:Ut,color:e.tip,roughness:.5,sheen:.5,sheenColor:new re(7041152),sheenRoughness:.5}),"tip"),dark:new Ve({color:328966,roughness:.9}),mic:new Ve({color:657932,roughness:.8,emissive:new re(0)}),steel:new Ie({color:12172742,metalness:1,roughness:.28}),copper:new Ie({color:12946274,metalness:1,roughness:.28}),gold:new Ie({color:14264671,metalness:1,roughness:.25}),seam:new Ie({color:13225172,metalness:1,roughness:.18}),speaker:new Ve({map:hp("#8f939b","#23252a"),metalness:.6,roughness:.45}),micMesh:new Ve({map:hp("#9ea2aa","#1a1b1e"),metalness:.6,roughness:.5}),glass:new Ie({color:329224,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03}),screen:new Ie({color:658452,map:up(),emissive:16777215,emissiveMap:up(),emissiveIntensity:.42,roughness:.08,clearcoat:1,clearcoatRoughness:.03,metalness:.1}),ribs:new Ve({color:0,alphaMap:jM(),opacity:.5,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1})}}function dp(i,e,t,n){let s=new Li;s.moveTo(-i+t,-e),s.lineTo(i-t,-e),s.absarc(i-t,-e+t,t,-Math.PI/2,0),s.lineTo(i,e-t),s.absarc(i-t,e-t,t,0,Math.PI/2),s.lineTo(-i+t,e),s.absarc(-i+t,e-t,t,Math.PI/2,Math.PI),s.lineTo(-i,-e+t),s.absarc(-i+t,-e+t,t,Math.PI,Math.PI*1.5);let r=new is(s,{depth:n,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16});return r.translate(0,0,-n/2),r}function Zh(i,e,t=1){let n=new ne,s=[new se(.03*t,0)];for(let a=0;a<=24;a++){let l=a/24;s.push(new se((.046+.062*Math.sin(Math.min(1,(1-l)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,l*5)))*t,l*.12*t))}let r=e(new k(new wt(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.scale.set(1,1,1.1);let o=new k(new Tt(.036*t,28).rotateY(-Math.PI/2),i.micMesh);return o.position.x=-.118*t,n.add(r,o),n}function Jh(i,e,t,n=.01){let s=new z().subVectors(t,e).normalize();i.position.copy(t).addScaledVector(s,n),i.quaternion.setFromUnitVectors(at(-1,0,0),s)}function Hc(i,e,t){let n=new ne,s=[];for(let o=0;o<=16;o++)s.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));n.add(e(new k(new wt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new k(new Ne(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.03,n.add(r),n.position.copy(t),n.visible=!1,n}function Oc(i,e,{hw:t,hl:n,n:s,px:r,py:o,pz:a=0,raise:l=.005}){let c=gn(t,n,s,(u,f)=>l*(1-Math.min(1,Math.pow(Math.abs(u),4)+Math.pow(Math.abs(f),4)))**.35,{rings:10,seg:72}),h=e(new k(c,i.plate),"touch");return h.rotation.y=Math.PI/2,h.position.set(r,o,a),h}function zc(i,e,t,n,s,r,o=0){let a=new k(gn(i,e,t,()=>0,{rings:10,seg:64}),un([6,24]));return a.rotation.y=Math.PI/2,a.position.set(s,r,o),a.userData.part="touch",a.userData.side=n==="R"?1:0,a.renderOrder=2,a}function $h({top:i,bottom:e,wTop:t,wBot:n,t:s,rr:r,cx:o=0,zc:a=0}){return(l,c,h)=>{let u=Math.max(e,Math.min(i,c)),f=(u-e)/(i-e),d=n+(t-n)*f,x=Math.hypot(c-u,h-a)-d+r,g=Math.abs(l-o)-s+r;return Math.min(Math.max(x,g),0)+Math.hypot(Math.max(x,0),Math.max(g,0))-r}}function go(i,e,t){let n=Ft(i,e,t.clone().normalize(),.8),s=.004,r=at(i(n.x+s,n.y,n.z)-i(n.x-s,n.y,n.z),i(n.x,n.y+s,n.z)-i(n.x,n.y-s,n.z),i(n.x,n.y,n.z+s)-i(n.x,n.y,n.z-s)).normalize();return{p:n,n:r}}var er={stem:{top:.06,bottom:-.3,wTop:.092,wBot:.078,t:.07,rr:.036},headA:{c:at(-.07,.13,0),r:.15},headB:{c:at(-.05,.17,-.015),r:.125},noz:{a:at(-.17,.15,.005),b:at(-.27,.19,.02),r:.07},plane:.072};function t1(){let{stem:i,headA:e,headB:t,noz:n,plane:s}=er,r=$h(i),o=wn(e.c.x,e.c.y,e.c.z,e.r),a=wn(t.c.x,t.c.y,t.c.z,t.r),l=Ke(n.a.x,n.a.y,n.a.z,n.b.x,n.b.y,n.b.z,n.r);return{f:(h,u,f)=>{let d=ke(ke(o(h,u,f),a(h,u,f),.07),r(h,u,f),.06);return d=Q(d,h-s,.03),ke(d,l(h,u,f),.05)}}}function n1(i,e,t,n){let s=t1(),r=st("jbll-beam-bud",()=>tt(s.f,[-.4,-.36,-.2],[.12,.32,.2],Fc)),o=new ne,a=t(new k(r,e.body),"mics"),l=Oc(e,t,{hw:.062,hl:.22,n:3.4,px:er.plane+8e-4,py:-.04}),c=zc(.062,.22,3.4,i,er.plane+.0065,-.04),h=e.mic.clone(),u=[],f=[[at(-.13,.22,.075),at(-.25,.95,.4),.014,"steel"],[at(-.15,.2,-.045),at(-.3,.95,-.12),.012,"steel"],[at(-.12,.24,0),at(-.3,.9,.12),.026,"dark"]];for(let[M,v,T,b]of f){let{p:_,n:E}=go(s.f,M,v),R=ms(new k(new Ne(T,T,.006,20),b==="dark"?h:e.steel),E);R.position.copy(_).addScaledVector(E,-6e-4),u.push(R)}let d=new k(new Jt(1,20,12),e.dark);d.scale.set(.004,.028,.02),d.position.set(-er.stem.t+5e-4,-.12,0);let p=go(s.f,at(-.01,-.22,0),at(-.15,-1,.1)),x=ms(new k(new Ne(.03,.03,.008,24),e.steel),p.n);x.position.copy(p.p).addScaledVector(p.n,-.001);let g=ms(new k(new Ne(.016,.016,.01,16),e.dark),p.n);g.position.copy(p.p).addScaledVector(p.n,5e-4);let m=Zh(e,t,1.12);Jh(m,er.noz.a,er.noz.b,0);let y=Hc(e,t,at(-.12,.15,0));return o.add(a,l,c,...u,d,x,g,m,y),o.rotation.set(.1,0,-.08),{group:o,head:a,tipGroup:m,driverGroup:y,touch:c,micMat:u[2].material,tipBase:m.position.x,drvBase:y.position.x}}var fo={head:{c:at(-.07,.085,0),r:.148,h:.115,rr:.06},stem:{top:.04,bottom:-.3,wTop:.085,wBot:.068,t:.058,rr:.03,cx:0},noz:{a:at(-.17,.09,0),b:at(-.26,.115,.025),r:.058},plane:.055};function i1(){let{head:i,stem:e,noz:t,plane:n}=fo,s=$h(e),r=Hi(i.c.x,i.c.y,i.c.z,i.r,i.h,i.rr),o=Ke(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(l,c,h)=>{let u=Math.abs(l-i.c.x)<i.h-.02?.0022*(.5+.5*Math.cos((l-i.c.x)/.022*Math.PI*2)):0,f=ke(r(l,c,h)-u,s(l,c,h),.045);return f=Q(f,l-n,.02),ke(f,o(l,c,h),.05)}}}function s1(i,e,t){let n=i1(),s=st("jbll-tourpro-bud",()=>tt(n.f,[-.36,-.36,-.2],[.1,.26,.2],Fc)),r=new ne,o=t(new k(s,e.body),"mics"),a=Oc(e,t,{hw:.052,hl:.235,n:5,px:fo.plane+8e-4,py:-.04,raise:.004}),l=zc(.052,.235,5,i,fo.plane+.0055,-.04),c=e.mic.clone(),h=go(n.f,at(-.07,.1,0),at(0,1,0)),u=t(ms(new k(new Ne(.014,.014,.006,16),c),h.n),"mics");u.position.copy(h.p);let f=t(new k(new Jt(1,18,12),e.copper),"driver");f.scale.set(.02,.012,.03),f.position.set(-.025,-.3,0),f.userData.part="case";let d=Zh(e,t);Jh(d,fo.noz.a,fo.noz.b,.012);let p=Hc(e,t,at(-.1,.085,0));return r.add(o,a,l,u,f,d,p),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:d,driverGroup:p,touch:l,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}var po={a:{p:at(-.02,-.04,0),q:at(-.02,.06,0),r:.16},b:{c:at(-.1,-.02,.03),r:.15},noz:{a:at(-.17,-.01,.035),b:at(-.23,.01,.05),r:.07},plane:.118};function r1(){let{a:i,b:e,noz:t,plane:n}=po,s=Ke(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),r=wn(e.c.x,e.c.y,e.c.z,e.r),o=Ke(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(l,c,h)=>{let u=ke(s(l,c,h),r(l,c,h),.09);return u=Q(u,l-n,.035),ke(u,o(l,c,h),.05)}}}function o1(i,e,t){let n=r1(),s=st("jbll-buds-bud",()=>tt(n.f,[-.38,-.26,-.22],[.14,.3,.22],Fc)),r=new ne,o=t(new k(s,e.body),"mics"),a=Oc(e,t,{hw:.092,hl:.14,n:2.3,px:po.plane+8e-4,py:.01,raise:.006}),l=zc(.092,.14,2.3,i,po.plane+.0075,.01),c=e.mic.clone(),h=[],u=[[at(-.12,.1,.1),at(-.3,.7,.9),.028,"micMesh"],[at(-.14,.18,-.02),at(-.3,.95,-.1),.012,"dark"],[at(-.1,-.12,.1),at(-.3,-.7,.8),.01,"steel"]];for(let[p,x,g,m]of u){let{p:y,n:M}=go(n.f,p,x),v=ms(new k(new Ne(g,g,.006,20),m==="dark"?c:e[m]),M);v.position.copy(y).addScaledVector(M,-8e-4),h.push(v)}let f=Zh(e,t,1.1);Jh(f,po.noz.a,po.noz.b,0);let d=Hc(e,t,at(-.1,0,0));return r.add(o,a,l,...h,f,d),r.rotation.set(.05,0,-.1),{group:r,head:o,tipGroup:f,driverGroup:d,touch:l,micMat:h[1].material,tipBase:f.position.x,drvBase:d.position.x}}var mo={head:{p:at(-.06,.12,.02),q:at(-.04,.2,-.01),r:.158},stem:{top:.06,bottom:-.4,wTop:.088,wBot:.064,t:.062,rr:.034,cx:0},plane:.064,dish:{dir:at(-.95,.16,.28),r:.085}};function a1(){let{head:i,stem:e,plane:t,dish:n}=mo,s=$h(e),r=Ke(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),o=(u,f,d)=>Q(ke(r(u,f,d),s(u,f,d),.07),u-t,.03),a=Ft(o,at(-.05,.15,.02),n.dir.clone().normalize(),.5),l=n.dir.clone().normalize(),c=(u,f,d)=>{let p=u-a.x,x=f-a.y,g=d-a.z,m=p*l.x+x*l.y+g*l.z,M=Math.hypot(p-l.x*m,x-l.y*m,g-l.z*m)-n.r+.006,v=Math.abs(m)-.012+.006;return Math.min(Math.max(M,v),0)+Math.hypot(Math.max(M,0),Math.max(v,0))-.006};return{f:(u,f,d)=>Q(o(u,f,d),-c(u,f,d),.006),G:a,dn:l}}function c1(i,e,t){let n=a1(),s=st("jbll-flex-bud",()=>tt(n.f,[-.3,-.46,-.22],[.1,.38,.22],Fc)),r=new ne,o=t(new k(s,e.body),"mics"),a=Oc(e,t,{hw:.05,hl:.27,n:4.2,px:mo.plane+8e-4,py:-.07,raise:.004}),l=zc(.05,.27,4.2,i,mo.plane+.0055,-.07),c=new ne,h=t(new k(new Tt(mo.dish.r-.006,36),e.speaker),"tips");h.material.side=Ut,h.quaternion.setFromUnitVectors(at(0,0,1),n.dn),c.add(h),c.position.copy(n.G).addScaledVector(n.dn,.004);let u=e.mic.clone(),f=go(n.f,at(-.005,-.3,0),at(0,-1,.25)),d=t(ms(new k(new Ne(.036,.036,.008,24),e.micMesh),f.n),"mics");d.material=u,d.position.copy(f.p).addScaledVector(f.n,-.002);let p=ms(new k(new hn(.038,.004,8,32).rotateX(Math.PI/2),e.steel),f.n);p.position.copy(f.p).addScaledVector(f.n,5e-4);let x=[-.07,-.015].map(m=>{let y=new k(new Tt(.011,14).rotateY(-Math.PI/2),e.dark);return y.position.set(-mo.stem.t-8e-4,m-.12,0),y}),g=Hc(e,t,at(-.07,.14,.02));return r.add(o,a,l,c,d,p,...x,g),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:c,driverGroup:g,touch:l,micMat:d.material,tipBase:c.position.x,drvBase:g.position.x}}var fp={"jbl-tour-pro":s1,"jbl-live-beam":n1,"jbl-live-buds":o1,"jbl-live-flex":c1},l1={"jbl-tour-pro":{hw:.51,hd:.27,r:.13,rr:.075,H:1.11,LH:.32,wells:"tour",screen:"front",pad:!1},"jbl-live-beam":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0},"jbl-live-buds":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"bean",screen:"top",pad:!0},"jbl-live-flex":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0}};function pp(i,e,t){if(i.wells==="bean")return tn(t*.24,e-.07,.02,.19,.13,.27);if(i.wells==="tour"){let r=tn(t*.21,e-.1,0,.15,.16,.17),o=Ke(t*.21,e-.16,0,t*.21,e-.5,0,.085);return(a,l,c)=>ke(r(a,l,c),o(a,l,c),.05)}let n=tn(t*.2,e-.06,-.12,.15,.12,.16),s=Ke(t*.2,e-.09,-.08,t*.32,e-.12,.26,.07);return(r,o,a)=>ke(n(r,o,a),s(r,o,a),.06)}function h1(i){let e=l1[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,l=o-a,c=.03,h=.005,u=yt(t,n,s,0,o,r),f=e.swell||0,d=(b,_,E)=>{let R=(_-l)/(o*.6),S=1+f*Math.max(0,1-R*R);return u(b/S,_,E/S)*S},p=o-c-.01,x=yt(t-c,n-c,Math.max(.04,s-c),l-.2,p,Math.max(.02,r-c));if(e.pad){let b=yt(t*.6,n*.55,.1,p-.045,p+.2,.025),_=x;x=(E,R,S)=>Q(_(E,R,S),-b(E,R,S),.012)}let g=yt(t-c,n-c,Math.max(.04,s-c),l-.03,l+.2,.012),m=pp(e,l,-1),y=pp(e,l,1),M=Pt(0,l*.36,-n,.05,.017,.03,.014);return{C:e,HB:l,outer:d,base:(b,_,E)=>{let R=Q(d(b,_,E),_-(l-h),.008);return R=Q(R,-g(b,_,E),.01),R=Q(R,-Math.min(m(b,_,E),y(b,_,E)),.02),R=Q(R,-M(b,_,E),.003),R},lid:(b,_,E)=>Q(Q(d(b,_,E),l+h-_,.008),-x(b,_,E),.012)}}function u1(i,e,t){let n=h1(i),{hw:s,hd:r,H:o,r:a,rr:l}=n.C,{HB:c}=n,h=n.C.LH,u=(R,S,A)=>n.outer(R,S,A)<-.012?1:0,f=.03,d=st(`jbll-${i}-case`,()=>tt(n.base,[-s-f,-f,-r-f],[s+f,c+.02,r+f],cp,{classify:u})),p=st(`jbll-${i}-lid`,()=>tt(n.lid,[-s-f,c-.02,-r-f],[s+f,o+.08,r+f],cp,{classify:u}).translate(0,-c,r)),x=new ne,g=i==="jbl-tour-pro";x.position.y=g?-1.2:-.95,x.add(t(new k(d,[e.case,e.inner]),"case"));let m=new ne;m.position.set(0,c,-r),m.add(t(new k(p,[e.case,e.inner]),"case")),m.rotation.x=-1.9,x.add(m);let y=new k(new so(g?.4:.34,.05,.05,3,.012),e.steel);y.position.set(0,c+.002,-r+.022),x.add(y);let M=g?{x:.21,y:c-.58,z:0}:n.C.wells==="bean"?{x:.24,y:c-.195,z:.02}:{x:.2,y:c-.172,z:-.1};for(let R of[-1,1])for(let S of[-.022,.022]){let A=new k(new Ne(.008,.008,.012,12),e.gold);A.position.set(R*M.x+S,M.y,M.z),x.add(A)}if(!g){let R=new k(new Ln(s*2-.34,.15).rotateX(-Math.PI/2),e.ribs);R.position.set(0,c-.03+.001,-r+.16),x.add(R);for(let S of[-1,1]){let A=new k(new Tt(.018,18).rotateX(-Math.PI/2),e.dark);A.position.set(S*(s-.1),c-.03+.001,.12),x.add(A)}}let v=new ne,T;if(n.C.screen==="top"){let R=s-.13,S=r-.12,A=new k(dp(R,S,.085,.012).rotateX(-Math.PI/2),e.glass);A.position.set(0,h-.004,r),T=new k(gn(R-.07,S-.07,7,()=>0,{rings:4,seg:48}),e.screen),T.rotation.x=-Math.PI/2,T.position.set(0,h+.0075,r),v.add(A,T),m.add(v)}else{let R=s-.06,S=.33,A=new k(dp(R,S,.05,.012),e.glass);A.position.set(0,.07+S,r-.003),T=new k(gn(R-.045,S-.045,7,()=>0,{rings:4,seg:48}),e.screen),T.position.set(0,.07+S,r+.0085),v.add(A,T),x.add(v);let D=new Li,C=(H,F,O,V)=>{H.moveTo(-F+V,-O),H.lineTo(F-V,-O),H.absarc(F-V,-O+V,V,-Math.PI/2,0),H.lineTo(F,O-V),H.absarc(F-V,O-V,V,0,Math.PI/2),H.lineTo(-F+V,O),H.absarc(-F+V,O-V,V,Math.PI/2,Math.PI),H.lineTo(-F,-O+V),H.absarc(-F+V,-O+V,V,Math.PI,Math.PI*1.5)};C(D,s+.001,r+.001,a);let w=new ts;C(w,s-.02,r-.02,a-.02),D.holes.push(w);let I=new is(D,{depth:.014,bevelEnabled:!1,curveSegments:12});I.rotateX(-Math.PI/2);let N=new k(I,e.seam);N.position.y=c-.007,N.scale.set(1,1,-1),x.add(N);let U=new k(new so(s*1.5,.5,.02,3,.01),e.inner);U.position.set(0,c*.5,-r-.003),x.add(U)}T.userData.part="case";let b=new At({color:0,toneMapped:!1}),_=new k(new Jt(.011,14,10),b);_.scale.z=.4,_.position.set(0,g?.03:c*.4,r+.001),_.userData.part="case",x.add(_);let E=new k(new Ct(.011,.07,4,12).rotateZ(Math.PI/2),e.dark);return E.scale.z=.3,E.position.set(0,c*.36,-r+.004),x.add(E),{caseGroup:x,lidPivot:m,leds:[_],HB:c,D:r*2,screenMesh:T}}var d1={"jbl-tour-pro":{sideX:.62,sideY:.1,sideZ:.1,rotY:.35,scale:1,rootY:.55,views:{home:{az:.5,polar:1.28,r:7.4},controls:{az:1.2,polar:1.32,r:5.4},device:{az:-.25,polar:1.12,r:6.6},explode:{az:.6,polar:1.15,r:8.2}}},"jbl-live-beam":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-buds":{sideX:.62,sideY:.12,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-flex":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}}};function xo(i="jbl-live-beam"){fp[i]||(i="jbl-live-beam");let e=e1(i),t=d1[i],n={},s=new ne;s.name=i;let r=(D,C)=>{D.userData.part=C,D.castShadow=!0;let w=I=>{let N=I.clone();return I.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(N.onBeforeCompile=I.onBeforeCompile,N.customProgramCacheKey=I.customProgramCacheKey),N};D.material=Array.isArray(D.material)?D.material.map(w):w(D.material);for(let I of[D.material].flat())(n[C]||=new Set).add(I);return D},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:h}=u1(i,e,r);s.add(o);let u={};for(let D of["L","R"]){let C=D==="R"?1:-1,w=new ne;w.position.set(C*t.sideX,t.sideY,t.sideZ);let I=new ne,N=fp[i](D,e,r);N.group.scale.x=C,I.add(N.group),I.rotation.y=-C*t.rotY,w.add(I),s.add(w),u[D]={...N,sideGroup:w,mount:I}}s.position.y=t.rootY,s.scale.setScalar(t.scale);let f=new re,d={},p=0,x=0,g=1,m=1,y="off",M=new re(16777215),v=0,T=0,b=0,_=(D,C,w)=>new z(D,C,w),E=[u.L.touch,u.R.touch],R=new Set([u.L.micMat,u.R.micMat]),S=Yh[i],A={root:s,sides:u,parts:n,touchPanel:u.R.touch,touchPanels:E,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:t.rootY,shieldScale:[.36,.4,.4],ringScale:.64,finishes:Object.keys(S),finish:"black",views:{...t.views,sound:t.views.home,minR:3.2,maxR:13},anchors:{touch:()=>u.R.touch.localToWorld(_(0,.08,0)),mics:()=>u.L.head.localToWorld(_(0,.2,0)),tips:()=>u.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>o.localToWorld(_(.42,c*.6,h/2)),driver:()=>u.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(D){x=D?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(D,C){y=D,C&&M.set(C)},setMicGlow(D){T=D?1:0},thump(D=1){b=Math.max(b,D)},ripple(D,C,w){(w||A.touchPanel).material.uniforms.uRipple.value.set(D.x,D.y,C)},swipe(D,C,w){A.touchPanel.material.uniforms.uSwipe.value.set(D,C,0,w)},get exploded(){return p},setFinish(D){let C=S[D]||S.black;A.finish=S[D]?D:"black";for(let w of Object.values(n))for(let I of w){let N=I.userData&&I.userData.role;N&&C[N]!=null&&I.color.set(C[N])}},update(D,C,w){let I=1-Math.pow(.0015,D);p+=(x-p)*I*.9;let N=lp(p);g+=(Math.max(m,N)-g)*I*.7,a.rotation.x=-1.9*lp(g);for(let H of["L","R"]){let F=u[H],O=H==="R"?1:-1,V=Math.sin(C*1.1+(O>0?0:1.7))*.03;F.sideGroup.position.set(O*(t.sideX+.3*N),t.sideY+.3*N+V,t.sideZ),F.tipGroup.position.x=F.tipBase-.3*N,F.driverGroup.visible=N>.02,F.driverGroup.position.x=F.drvBase-.16*N;let j=1+b*.02;F.group.scale.set(O*j,j,j)}b*=Math.pow(.02,D);for(let[H,F]of Object.entries(n)){d[H]=(d[H]||0)+((A.hover===H?1:0)-(d[H]||0))*I,f.copy(A.accent).multiplyScalar(.13*d[H]);for(let O of F)O.emissive&&!R.has(O)&&!O.emissiveMap&&O.emissive.copy(f)}for(let H of E){let F=H.material.uniforms;F.uTime.value=C,F.uColor.value.copy(A.accent),F.uHoverAmt.value+=((A.hover==="touch"?1:0)-F.uHoverAmt.value)*I,F.uEnabled.value+=((w.touchPanel?1:.15)-F.uEnabled.value)*I}v+=(T-v)*I;let U=v*(.55+.45*Math.sin(C*5));for(let H of R)H.emissive.copy(A.accent).multiplyScalar(U*1.4+.13*(d.mics||0));l.forEach(H=>{let F=0;y==="connected"?F=.9:y==="pairing"?F=Math.sin(C*12)>0?1:0:y==="charging"&&(F=.4+.6*(.5+.5*Math.sin(C*2))),H.material.color.copy(M).multiplyScalar(F*3)})}};return s.traverse(D=>{D.isMesh&&D.userData.part&&A.pickables.push(D)}),A.pickables.push(...E.filter(D=>!A.pickables.includes(D))),A}var eu=en(512,.7),Oe=(i,e,t)=>new z(i,e,t),mp=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Kh=(i,e,t)=>i+(e-i)*t,tu=i=>Math.max(0,Math.min(1,i)),nu={"jbl-tune-beam":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}},"jbl-tune-buds":{black:{label:"Black",body:1250326,rim:1513499,inner:526602},white:{label:"White",body:14474458,rim:15658734,inner:7105904},blue:{label:"Blue",body:4280445,rim:5596570,inner:988196}},"jbl-tune-flex":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}}},f1={"jbl-tune-beam":"beam","jbl-tune-buds":"buds","jbl-tune-flex":"flex"},tr={beam:"jbl-tune-beam",buds:"jbl-tune-buds",flex:"jbl-tune-flex"};function jh(i){return new Ie({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?eu:null,bumpScale:i.bump||0,sheen:i.sheen??.12,sheenColor:new re(5922408),sheenRoughness:.7})}function p1(i,e){let t=i.clone(),n=new re(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
varying float vMix;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),s.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uCoat2;
varying float vMix;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},t.customProgramCacheKey=()=>"twoTone-jbl",t}function m1(i,e){let t=nu[tr[i]][e],n=e==="white",s={color:t.body,roughness:n?.6:.66,bump:n?.1:.16};return{body:jh({...s,clearcoat:.08,clearcoatRoughness:.5}),shell:p1(jh({color:t.rim,roughness:.4,clearcoat:.3,clearcoatRoughness:.3,sheen:.04}),{color:t.body,roughness:.68,clearcoat:.04}),case:jh({color:t.body,roughness:n?.62:.7,bump:n?.12:.2,clearcoat:.04}),inner:new Ie({color:t.inner,roughness:.8,clearcoat:.05,clearcoatRoughness:.6,envMapIntensity:.2,bumpMap:eu,bumpScale:.08}),dark:new Ve({color:328966,roughness:.9}),silicone:new Ie({color:n?12171703:t.body,roughness:.58,sheen:.2,sheenColor:new re(4869720),side:Ut}),mesh:new Ve({color:657932,roughness:.9,bumpMap:eu,bumpScale:.5}),gold:new Ie({color:13806434,metalness:1,roughness:.28}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1})}}var gs=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s},vp=(i,e)=>(i.quaternion.setFromUnitVectors(Oe(0,1,0),e),i),iu=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return wn(s.x,s.y,s.z,t)},gp=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return Ke(o.x,o.y,o.z,a.x,a.y,a.z,n)},Mp=(i,e)=>Oe(i(e.x+.004,e.y,e.z)-i(e.x-.004,e.y,e.z),i(e.x,e.y+.004,e.z)-i(e.x,e.y-.004,e.z),i(e.x,e.y,e.z+.004)-i(e.x,e.y,e.z-.004)).normalize();function Ep(i,e,{r0:t=.06,dome:n=.09,len:s=.12,oval:r=1,mouth:o=.72}={}){let a=new ne,l=e(new k(new Ne(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");l.position.x=-.03,l.scale.z=r,a.add(l);let c=[],h=t*o;for(let p=0;p<=32;p++){let x=p/32,g=x<.6?t*.95+(n-t*.95)*Math.sin(x/.6*Math.PI*.5):h+(n-h)*Math.sqrt(Math.max(0,1-((x-.6)/.4)**2));c.push(new se(g,x*s))}let u=e(new k(new wt(c,48).rotateZ(Math.PI/2),i.silicone),"tips");u.position.x=-.05,u.scale.z=r,a.add(u);let f=new k(new Ne(t*.7,t*.7,.05,28,1,!0).rotateZ(Math.PI/2),i.mesh);f.position.x=-.05-s+.012,f.scale.z=r;let d=new k(new Tt(t*.58,24).rotateY(-Math.PI/2),i.mesh);return d.position.x=f.position.x-.014,d.scale.z=r,a.add(f,d),a}function bp(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Oe(-1,0,0),t)}function Sp(i,e,t,n=()=>0){let s=new k(gn(i,e,2.4,n,{rings:12,seg:72}),un([8,14]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=t==="R"?1:0,s.renderOrder=2,s}function Tp(i,e){let t=new ne,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new k(new wt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new k(new Ne(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}var xp=.0058,g1={beam:{cx:.03,top:.02,bottom:-.5,hx0:.066,hx1:.084,hz0:.096,hz1:.122,rr:.056},flex:{cx:.02,top:0,bottom:-.62,hx0:.05,hx1:.066,hz0:.066,hz1:.09,rr:.043}};function x1(i){let e=g1[i],t=i==="flex",n=(e.top+e.bottom)/2,s=(e.top-e.bottom)/2,r=(E,R,S)=>{let A=tu((R-e.bottom)/(e.top-e.bottom)),D=Kh(e.hx0,e.hx1,A),C=Kh(e.hz0,e.hz1,A),w=Math.abs(E-e.cx)-D+e.rr,I=Math.abs(R-n)-s+e.rr,N=Math.abs(S)-C+e.rr;return Math.hypot(Math.max(w,0),Math.max(I,0),Math.max(N,0))+Math.min(Math.max(w,I,N),0)-e.rr},o=t?gs(Oe(-.005,.035,0),.135,.16,.165):gs(Oe(0,.06,0),.158,.172,.18),a=t?gs(Oe(.008,-.07,0),.088,.18,.115):gs(Oe(.02,-.02,0),.11,.15,.14),l=t?Oe(-.09,.02,0):Oe(-.095,.035,.028),c=t?Oe(-.2,0,.012):Oe(-.2,.01,.045),h=t?(()=>{let E=Ke(l.x,l.y,l.z+.036,c.x,c.y,c.z+.036,.06),R=Ke(l.x,l.y,l.z-.036,c.x,c.y,c.z-.036,.06);return(S,A,D)=>Q(ke(E(S,A,D),R(S,A,D),.045),c.x-.025-S,.012)})():Ke(l.x,l.y,l.z,c.x,c.y,c.z,.072),u=(E,R,S)=>{let A=ke(o(E,R,S),a(E,R,S),.07);return A=ke(A,r(E,R,S),.05),A=ke(A,h(E,R,S),.05),Q(A,E-(e.cx+e.hx1+.004),.03)},f=Oe(.45,.78,-.42).normalize(),d=Ft(u,Oe(0,.05,0),f,.5),p=Oe(0,.5,.85).normalize(),x=gp(d.clone().addScaledVector(p,-.034),d.clone().addScaledVector(p,.034),f,.0115,.02),g=e.cx+Kh(e.hx0,e.hx1,.6),m=Oe(g,t?-.2:-.15,0),y=Oe(g,t?-.42:-.31,0),M=gp(m,y,Oe(1,0,0),t?.03:.034,.0065),v=Oe(.35,-1,0).normalize(),T=Ft(u,Oe(e.cx,e.bottom+.15,0),Oe(.35,-1,0).normalize(),.5),b=iu(T,v,.0105,.018);return{f:(E,R,S)=>Q(Q(Q(u(E,R,S),-x(E,R,S),.003),-M(E,R,S),.004),-b(E,R,S),.002),S:e,nA:l,nB:c,hP:d,hn:f,tangent:p,fx:g,pillA:m,pillB:y,footP:T,footN:v,base:u}}var wp={},su=i=>wp[i]||=x1(i),ru=()=>wp.buds||=M1();function ou(i){if(i==="buds"){let t=ru();return st("jblt-jbl-tune-buds-bud",()=>tt(t.f,[-.3,-.22,-.28],[.17,.22,.28],xp*.95,{mix:(n,s,r)=>t.mix(n,s,r)}))}let e=su(i);return st(`jblt-${tr[i]}-bud`,()=>tt(e.f,[-.3,e.S.bottom-.03,-.26],[.2,.3,.26],xp))}function _1(i,e){let t=new ne,n=e(new k(new Tt(.052,32).rotateY(-Math.PI/2),i.mesh),"tips");n.scale.z=1.75,n.position.x=-.0015;let s=e(new k(new hn(.052,.0055,8,48).rotateY(Math.PI/2),i.body),"tips");return s.scale.z=1.75,t.add(n,s),t}function y1(i,e,t,n){let s=su(i),r=s.S,o=ou(i),a=new ne,l=n(new k(o,t.body),"touch"),c=new ne;c.position.set(s.fx+.0012,(s.pillA.y+s.pillB.y)/2,0),c.add(Sp(.06,.11,e));let h=c.children[0],u=t.dark.clone();u.emissive=new re(0);let f=n(new k(new Ct(.0075,.058,4,12),u),"mics");f.quaternion.setFromUnitVectors(Oe(0,1,0),s.tangent),f.position.copy(s.hP).addScaledVector(s.hn,-.012);let d=n(vp(new k(new Ne(.0075,.0075,.004,18),u),s.footN),"mics");d.position.copy(s.footP).addScaledVector(s.footN,-.014);let p=s.pillA.distanceTo(s.pillB),x=new k(new Ct(v1(i)*.8,p,6,16),t.inner);x.scale.x=.12,x.position.set(s.fx-.0058,(s.pillA.y+s.pillB.y)/2,0);let g=s.nB.clone().sub(s.nA).normalize(),m;i==="flex"?(m=_1(t,n),m.position.set(s.nB.x-.025,s.nB.y,s.nB.z)):(m=Ep(t,n,{r0:.066,dome:.1,len:.11,oval:1.1}),bp(m,s.nB.clone().addScaledVector(g,.045),g));let y=Tp(t,n);y.position.set(-.08,.04,0);let M=(v,T)=>{let b=Ft(s.base,v,T.clone().normalize(),.5);return{p:b,n:Mp(s.base,b)}};for(let v of[-.04,.04]){let T=M(Oe(0,-.3,v),Oe(-1,0,0)),b=new k(new Ne(.0085,.0085,.004,16),t.gold);b.quaternion.setFromUnitVectors(Oe(0,1,0),T.n),b.position.copy(T.p).addScaledVector(T.n,6e-4),a.add(b)}return a.add(l,c,x,f,d,m,y),{group:a,head:l,tipGroup:m,driverGroup:y,stemGroup:new ne,touch:h,micMats:[u],micPos:s.hP.clone(),tipBase:m.position.x,drvBase:y.position.x,bottom:r.bottom}}var v1=i=>i==="flex"?.03:.034;function M1(){let n=Hi(0,0,0,.215,.1,.062),s=(E,R,S)=>n(E,R/.8,S)*.8,r=gs(Oe(-.1,-.015,0),.14,.15,.185),o=Oe(-.14,-.025,0),a=Oe(-.21,-.035,0),l=Ke(o.x,o.y,o.z,a.x,a.y,a.z,.08),c={a:.158,b:.118,depth:.007},h=(E,R,S)=>(Math.hypot(S/c.a,R/c.b)-1)*c.b,u=(E,R,S)=>Math.max(h(E,R,S),-(E-(.1-c.depth))),f=(E,R,S)=>ke(ke(s(E,R,S),r(E,R,S),.07),l(E,R,S),.05),d=(E,R,S)=>Q(f(E,R,S),-u(E,R,S),.007),p=Oe(.02,.17,.06),x=Oe(0,-.17,-.05),g=Oe(.12,1,.1).normalize(),m=Oe(.12,-1,-.1).normalize(),y=Ft(f,Oe(0,0,.06),g,.5),M=Ft(f,Oe(0,0,-.05),m,.5),v=iu(y,g,.0075,.016),T=iu(M,m,.0075,.016);return{f:(E,R,S)=>Q(Q(d(E,R,S),-v(E,R,S),.002),-T(E,R,S),.002),D:.1,plate:c,nA:o,nB:a,tP:y,tN:g,lP:M,lN:m,mix:(E,R,S)=>(1-mp(-.012,-.002,h(E,R,S)))*mp(.1-c.depth-.004,.1-c.depth+.0015,E),base0:f,top:p,low:x}}function E1(i,e,t){let n=ru(),s=ou("buds"),r=new ne,o=t(new k(s,e.shell),"touch"),a=new ne;a.position.set(n.D-n.plate.depth+.0012,0,0);let l=Sp(n.plate.a*.92,n.plate.b*.92,i);a.add(l);let c=e.dark.clone();c.emissive=new re(0);let h=(g,m)=>{let y=t(vp(new k(new Ne(.0055,.0055,.004,18),c),m),"mics");return y.position.copy(g).addScaledVector(m,-.012),y},u=n.nB.clone().sub(n.nA).normalize(),f=Ep(e,t,{r0:.068,dome:.105,len:.115,oval:1.12});bp(f,n.nB.clone().addScaledVector(u,.04),u);let d=Tp(e,t);d.position.set(-.07,0,0);let p=(g,m)=>{let y=Ft(n.base0,g,m.clone().normalize(),.5);return{p:y,n:Mp(n.base0,y)}},x=(g,m,y,M=6e-4)=>{let v=new k(g,m);v.quaternion.setFromUnitVectors(Oe(0,1,0),y.n),v.position.copy(y.p).addScaledVector(y.n,M),r.add(v)};for(let g of[-.055,.055])x(new Ne(.0085,.0085,.004,16),e.gold,p(Oe(-.05,-.075,g),Oe(-.4,-1,0)));return x(new Ne(.0135,.0135,.003,24),e.dark,p(Oe(-.05,.07,0),Oe(-.5,1,0))),r.add(o,a,h(n.tP,n.tN),h(n.lP,n.lN),f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new ne,touch:l,micMats:[c],micPos:n.tP.clone(),tipBase:f.position.x,drvBase:d.position.x,bottom:-.17}}var au={beam:{hw:.62,hd:.5,r:.4,rr:.26,H:.66,LH:.25,dome:.03,stem:!0},flex:{hw:.52,hd:.5,r:.36,rr:.26,H:.64,LH:.25,dome:.045,stem:!0},buds:{hw:.62,hd:.5,r:.36,rr:.25,H:.68,LH:.25,dome:.03,stem:!1}},_p=.0088,Rp=-.85,b1={beam:{tip:Oe(-.93,.3,.12),up:Oe(0,.28,-.96),yaw:-.14,wx:.31,show:.13},flex:{tip:Oe(-.92,.36,.12),up:Oe(0,.34,-.94),yaw:-.2,wx:.25,show:.13,dz:.03},buds:{out:Oe(.8,.52,-.28),wx:.31,show:.14}},Qh={};function Ap(i){if(Qh[i])return Qh[i];let e=b1[i],t=au[i],n=t.H-t.LH,s,r;i==="buds"?(s=e.out.clone().normalize(),r=Oe(0,.3,1),r.addScaledVector(s,-r.dot(s)).normalize()):(s=e.tip.clone().applyAxisAngle(Oe(0,1,0),e.yaw).negate().normalize(),r=e.up.clone().applyAxisAngle(Oe(0,1,0),e.yaw),r.addScaledVector(s,-r.dot(s)).normalize());let o=new z().crossVectors(s,r),a=new rt().makeBasis(s,r,o),l=ou(i).attributes.position.array,c=Oe(1e9,1e9,1e9),h=Oe(-1e9,-1e9,-1e9),u=Oe(0,0,0);for(let v=0;v<l.length;v+=9)u.set(l[v],l[v+1],l[v+2]).applyMatrix4(a),c.min(u),h.max(u);let f=i==="buds"?ru():su(i),d=f.nB.clone().sub(f.nA).normalize(),p=f.nB.clone().addScaledVector(d,i==="flex"?.03:.16),x=i==="flex"?[p]:[p,p.clone().add(Oe(0,.08,0)),p.clone().add(Oe(0,-.08,0)),p.clone().add(Oe(0,0,.1))],g=c.clone(),m=h.clone();for(let v of x)u.copy(v).applyMatrix4(a),g.min(u),m.max(u);let y=Oe(e.wx-(c.x+h.x)/2,n+e.show-m.y,-(c.z+h.z)/2+(e.dz??-.03)),M={R:a,T:y,minY:y.y+g.y,maxY:y.y+m.y,minX:y.x+g.x,maxX:y.x+m.x,SH:f,dir:d,bodyLo:c.clone().add(y),bodyHi:h.clone().add(y)};return Qh[i]=M,M}function S1(i){let e=Ap(i),t=e.SH,n=e.R.clone().transpose().elements,s=i==="buds"?t.base0:t.base,r=Ke(t.nB.x,t.nB.y,t.nB.z,t.nB.x+e.dir.x*.26,t.nB.y+e.dir.y*.26,t.nB.z+e.dir.z*.26,i==="flex"?.09:.11),o=e.bodyLo.clone().add(e.bodyHi).multiplyScalar(.5),a=e.bodyLo.distanceTo(e.bodyHi)/2+.3,l=.014,c=(h,u,f)=>{let d=Math.hypot(h-o.x,u-o.y,f-o.z)-a;if(d>.04)return d;let p=h-e.T.x,x=u-e.T.y,g=f-e.T.z,m=n[0]*p+n[4]*x+n[8]*g,y=n[1]*p+n[5]*x+n[9]*g,M=n[2]*p+n[6]*x+n[10]*g;return Math.min(s(m,y,M),r(m,y,M))-l};return(h,u,f)=>Math.min(c(h,u,f),c(-h,u,f))}function T1(i){let e=au[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,h=.028,u=.005,f=yt(t,n,s,0,o,r),d=(b,_,E)=>{let R=1+.04*Math.sin(Math.PI*tu(_/o)),S=l?l*tu((_-c)/a)*Math.max(0,1-(b/t)**2-(E/n)**2*.4):0;return f(b/R,_,E/R)*R-S},p=yt(t-h,n-h,s-h,c-.2,o-h-.01,Math.max(.02,r-h)),x=yt(t-h,n-h,s-h,c-.035,c+.2,.012),g=S1(i),m=gs(Oe(0,c-.02,n+.03),.27,.125,.17),y=gs(Oe(0,c-.01,n-.04),.245,.1,.075),M=Pt(0,c*.38,-n,.05,.015,.03,.013);return{C:e,HB:c,outer:d,base:(b,_,E)=>{let R=Q(d(b,_,E),_-(c-u),.008);return R=Q(R,-x(b,_,E),.008),R=Q(R,-g(b,_,E),.02),R=ke(R,Q(Q(y(b,_,E),d(b,_,E),.01),c-.03-_,.008),.012),R=Q(R,-M(b,_,E),.003),R},lid:(b,_,E)=>Q(Q(Q(d(b,_,E),c+u-_,.008),-p(b,_,E),.01),-m(b,_,E),.01),deck:x,cavity:p,well:g}}function w1(i,e,t){let n=T1(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(E,R,S)=>n.deck(E,R,S)<.006||n.well(E,R,S)<.012?1:0,c=(E,R,S)=>n.cavity(E,R,S)<.012?1:0,h=.03,u=st(`jblt-${tr[i]}-case`,()=>tt(n.base,[-s-h,-h,-r-h],[s+h,a+.16,r+h],_p,{classify:l})),f=st(`jblt-${tr[i]}-lid`,()=>tt(n.lid,[-s-h,a-.02,-r-h],[s+h,o+.08,r+h],_p,{classify:c}).translate(0,-a,r)),d=new ne;d.position.y=Rp;let p=t(new k(u,[e.case,e.inner]),"case"),x=t(new k(f,[e.case,e.inner]),"case");d.add(p);let g=new ne;g.position.set(0,a,-r),g.add(x),g.rotation.x=-1.9,d.add(g);let m=new k(new Ne(.026,.026,.26,24).rotateZ(Math.PI/2),e.inner);m.position.set(0,a-.004,-r+.012),d.add(m);let y=Ft(n.base,Oe(0,a*.38,0),Oe(0,0,-1),1).z,M=new k(new Ct(.0105,.07,4,12).rotateZ(Math.PI/2),e.dark);M.scale.z=.3,M.position.set(0,a*.38,y+.004),d.add(M);let v=[],T=a+.03,b=Ft(n.base,Oe(0,T,r-.2),Oe(0,0,1),.4).z+.001,_=()=>new At({color:0,toneMapped:!1});for(let E of[-.065,0,.065]){let R=new k(new Ct(.0062,.036,4,10),_());R.rotation.z=-.42,R.scale.z=.4,R.position.set(E,T,b),R.userData.part="case",d.add(R),v.push(R)}return{caseGroup:d,lidPivot:g,leds:v,HB:a,D:r*2,hd:r}}var yp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Gc(i="jbl-tune-beam",e="black"){let t=f1[i]||(tr[i]?i:"beam"),n=tr[t];nu[n][e]||(e="black");let s=m1(t,e),r={},o=new ne;o.name=n;let a=(F,O)=>{F.userData.part=O,F.castShadow=!0;let V=j=>{let oe=j.clone();return j.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(oe.onBeforeCompile=j.onBeforeCompile,oe.customProgramCacheKey=j.customProgramCacheKey),oe};F.material=Array.isArray(F.material)?F.material.map(V):V(F.material);for(let j of[F.material].flat())(r[O]||=new Set).add(j);return F},{caseGroup:l,lidPivot:c,leds:h,HB:u,D:f}=w1(t,s,a);o.add(l);let p=au[t].stem,x={},g=Ap(t),m=new rt().makeScale(-1,1,1),y=new qt().setFromRotationMatrix(g.R),M=new qt().setFromRotationMatrix(m.clone().multiply(g.R).multiply(m));for(let F of["L","R"]){let O=F==="R"?1:-1,V=new ne,j=new ne,oe=p?y1(t,F,s,a):E1(F,s,a);oe.group.scale.x=O,j.add(oe.group),V.add(j),V.quaternion.copy(O>0?y:M),V.userData.y0=g.T.y+Rp,V.position.set(O*g.T.x,V.userData.y0,g.T.z),o.add(V),x[F]={...oe,sideGroup:V,mount:j}}o.position.y=0,o.scale.setScalar(1.2);let v=new re,T={},b=0,_=0,E=1,R=1,S="off",A=new re(16777215),D=0,C=0,w=0,I=(F,O,V)=>new z(F,O,V),N=[x.L.touch,x.R.touch],U=new Set([...x.L.micMats,...x.R.micMats]),H={root:o,sides:x,parts:r,touchPanel:x.R.touch,touchPanels:N,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:0,shieldScale:p?[.36,.52,.34]:[.34,.36,.38],ringScale:p?.66:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(I(0,.06,0)),mics:()=>x.L.head.localToWorld(x.L.micPos.clone()),tips:()=>x.R.tipGroup.localToWorld(I(-.2,0,0)),case:()=>l.localToWorld(I(.3,u*.9,f/2)),driver:()=>x.R.driverGroup.localToWorld(I(0,.09,0))},finishes:nu[n],finish:e,setExplode(F){_=F?1:0},toggleSwivel(){R=R?0:1},setExtend(){},setLed(F,O){S=F,O&&A.set(O)},setMicGlow(F){C=F?1:0},thump(F=1){w=Math.max(w,F)},ripple(F,O,V){(V||H.touchPanel).material.uniforms.uRipple.value.set(F.x,F.y,O)},swipe(F,O,V){H.touchPanel.material.uniforms.uSwipe.value.set(F,O,0,V)},get exploded(){return b},update(F,O,V){let j=1-Math.pow(.0015,F);b+=(_-b)*j*.9;let oe=yp(b);E+=(Math.max(R,oe)-E)*j*.7;let J=yp(E);c.rotation.x=-1.9*J;for(let ce of["L","R"]){let pe=x[ce],ue=ce==="R"?1:-1,Ue=Math.sin(O*1.1+(ue>0?0:1.7))*.03;pe.sideGroup.position.set(ue*(g.T.x+.4*oe),pe.sideGroup.userData.y0+.65*oe+Ue*oe,g.T.z),pe.tipGroup.position.x=pe.tipBase-.3*oe,pe.driverGroup.visible=oe>.02,pe.driverGroup.position.x=pe.drvBase-.16*oe;let vt=1+w*.02;pe.group.scale.set(ue*vt,vt,vt)}w*=Math.pow(.02,F);for(let[ce,pe]of Object.entries(r)){T[ce]=(T[ce]||0)+((H.hover===ce?1:0)-(T[ce]||0))*j,v.copy(H.accent).multiplyScalar(.13*T[ce]);for(let ue of pe)ue.emissive&&!U.has(ue)&&ue.emissive.copy(v)}for(let ce of N){let pe=ce.material.uniforms;pe.uTime.value=O,pe.uColor.value.copy(H.accent),pe.uHoverAmt.value+=((H.hover==="touch"?1:0)-pe.uHoverAmt.value)*j,pe.uEnabled.value+=((V.touchPanel?1:.15)-pe.uEnabled.value)*j}D+=(C-D)*j;let he=D*(.55+.45*Math.sin(O*5));for(let ce of U)ce.emissive.copy(H.accent).multiplyScalar(he*1.2+.13*(T.mics||0));h.forEach((ce,pe)=>{let ue=0;S==="connected"?ue=.9:S==="pairing"?ue=Math.sin(O*12)>0?1:0:S==="charging"&&(ue=.4+.6*(.5+.5*Math.sin(O*2-pe*.6))),ce.material.color.copy(A).multiplyScalar(ue*3)})}};return o.traverse(F=>{F.isMesh&&F.userData.part&&H.pickables.push(F)}),H.pickables.push(...N.filter(F=>!H.pickables.includes(F))),H}var Dp=en(512,.7),qn=(i,e,t)=>new z(i,e,t),yo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},et=(i,e,t={})=>({color:i,roughness:e,bump:.1,...t}),Cp={"bw-pi5-s2":{shape:"nub",default:"storm",finishes:{storm:{body:et(2829617,.52,{clearcoat:.15,clearcoatRoughness:.45}),face:et(3026996,.42,{clearcoat:.3,clearcoatRoughness:.3,bump:.05}),accent:{color:7040629,metalness:.9,roughness:.34},case:et(2763824,.6,{bump:.14}),band:{color:7040629,metalness:.9,roughness:.34},tip:1842464},cloud:{body:et(12172223,.5,{clearcoat:.15}),face:et(12632774,.4,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:et(12172223,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:9343124},forest:{body:et(3099196,.52,{clearcoat:.15}),face:et(3362880,.42,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:et(3099196,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:1845794}},nubScale:1,caseBand:null},"bw-pi7-s2":{shape:"nub",default:"black",finishes:{black:{body:et(1316119,.36,{clearcoat:.3,clearcoatRoughness:.3}),face:et(1513498,.3,{clearcoat:.5,clearcoatRoughness:.2,bump:.04}),accent:{color:9146005,metalness:1,roughness:.28},case:et(1513498,.5,{bump:.12}),band:{color:9146005,metalness:1,roughness:.3},tip:1776671},white:{body:et(14276819,.38,{clearcoat:.3}),face:et(14539991,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:et(14276819,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:12171443},blue:{body:et(1911882,.36,{clearcoat:.3}),face:et(2043984,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:et(1911882,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:1449779}},nubScale:1,caseBand:{half:.04,at:0}},"bw-pi6":{shape:"slot",default:"storm",finishes:{storm:{body:et(3882306,.34,{clearcoat:.45,clearcoatRoughness:.22}),face:et(4145478,.28,{clearcoat:.55,clearcoatRoughness:.15,bump:.03}),accent:{color:3882306,metalness:.2,roughness:.34},case:et(3882306,.46,{clearcoat:.25,bump:.08}),band:et(6974835,.4,{clearcoat:.25,bump:.05}),tip:1974050},cloud:{body:et(13027532,.34,{clearcoat:.45}),face:et(13356497,.28,{clearcoat:.55,bump:.03}),accent:{color:13027532,metalness:.2,roughness:.34},case:et(13027532,.46,{clearcoat:.25,bump:.08}),band:et(5922147,.4,{clearcoat:.25,bump:.05}),tip:10198433},forest:{body:et(3099196,.34,{clearcoat:.45}),face:et(3362880,.28,{clearcoat:.55,bump:.03}),accent:{color:3099196,metalness:.2,roughness:.34},case:et(3099196,.46,{clearcoat:.25,bump:.08}),band:et(10334372,.4,{clearcoat:.25,bump:.05}),tip:1845794},glacier:{body:et(9415101,.34,{clearcoat:.45}),face:et(9809602,.28,{clearcoat:.55,bump:.03}),accent:{color:9415101,metalness:.2,roughness:.34},case:et(9415101,.46,{clearcoat:.25,bump:.08}),band:et(4016728,.4,{clearcoat:.25,bump:.05}),tip:7176852}},nubScale:1,caseBand:{half:.085,at:-.015}},"bw-pi8":{shape:"slot",ceramic:!0,default:"anthracite",finishes:{anthracite:{body:et(1710877,.62,{bump:.14}),face:et(1316119,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:5790561,metalness:1,roughness:.26},case:et(1579291,.66,{bump:.16}),band:{color:3421754,metalness:.7,roughness:.34},tip:1776671},dove:{body:et(14473940,.6,{bump:.14}),face:et(15131870,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:et(14473940,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:12236978},jade:{body:et(3495754,.6,{bump:.14}),face:et(3825746,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:et(3495754,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:2044458},midnight:{body:et(1911882,.6,{bump:.14}),face:et(2241626,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:et(1911882,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:1449779}},nubScale:1,caseBand:{half:.085,at:-.015}}};function Vc(i){return new Ie({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Dp:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new re(5922408),sheenRoughness:.7})}function Pp(i,e){let t=i.clone(),n=new re(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.uniforms.uMetal2={value:e.metalness??0},s.vertexShader=`attribute float aMix;
varying float vMix;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),s.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uCoat2;
uniform float uMetal2;
varying float vMix;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, uMetal2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},t.customProgramCacheKey=()=>"bwTwoTone",t}function R1(i){return{body:Vc(i.body),shell:Pp(Vc({...i.body,clearcoat:Math.max(i.body.clearcoat||0,.001)}),i.face),case:Pp(Vc({...i.case,clearcoat:Math.max(i.case.clearcoat||0,.001)}),i.band),accent:Vc(i.accent),inner:new Ve({color:460554,roughness:.85}),caseInner:new Ve({color:1052947,roughness:.78,bumpMap:Dp,bumpScale:.1}),vent:new Ve({color:328966,roughness:.8}),silicone:new Ie({color:i.tip,roughness:.5,sheen:.5,sheenColor:new re(7041152)}),mesh:new Ve({color:2763567,roughness:.7,metalness:.4}),pin:new Ie({color:13214826,metalness:.9,roughness:.32}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ve({color:5593183,roughness:.3,metalness:1})}}function Np(i,e,{reach:t=.1,base:n=.048,flare:s=.03}={}){let r=new ne,o=[];for(let h=0;h<=28;h++){let u=h/28,f=Math.sin(Math.min(1,u*1.12)*Math.PI*.62);o.push(new se(n+s*f*(1-.15*u),u*t))}let a=e(new k(new wt(o,56).rotateZ(Math.PI/2).scale(1,.9,1.18),i.silicone),"tips");a.position.x=-.06,r.add(a);let l=e(new k(new Ne(n*.98,n*1.04,.07,40).rotateZ(Math.PI/2).scale(1,.9,1.18),i.inner),"tips");l.position.x=-.035,r.add(l);let c=new k(new Tt(n*.7,28).rotateY(-Math.PI/2).scale(1,.9,1.18),i.mesh);return c.position.x=-.06-t-.002,r.add(c),r}function Up(i,e,t){let n=new z().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(qn(-1,0,0),n)}function Fp(i,e,t,n){let s=new k(gn(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),un([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function Bp(i,e){let t=new ne,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new k(new wt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new k(new Ne(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var Hp=(i,e,t,n,s,r,o=.003)=>(a,l,c)=>{let h=Math.hypot(l-i,c-e),u=Math.abs(h-t)-n+o,f=(s+r)/2,d=(s-r)/2,p=Math.abs(a-f)-d+o;return Math.min(Math.max(u,p),0)+Math.hypot(Math.max(u,0),Math.max(p,0))-o},Op=.0048;function A1(){let e=tn(0,0,0,.17,.29,.228),t=tn(-.07,-.05,.02,.12,.24,.19),n=qn(-.1,-.06,.08),s=qn(-.185,-.08,.118),r=Ke(n.x,n.y,n.z,s.x,s.y,s.z,.056),o=[-.045,0,.045].map(c=>Ke(-.03,.283,c,.035,.283,c,.0065)),a=.108-.052;return{f:(c,h,u)=>{let f=ke(e(c,h,u),t(c,h,u),.07);f=ke(f,r(c,h,u),.05),f=Q(f,c-.108,.032),f=Q(f,-Q(Math.abs(c-a)-.0032,-(f+.011),.002),.002);for(let d of o)f=Q(f,-d(c,h,u),.003);return f},D:.108,sA:n,sB:s,nubAt:qn(.108,.02,.005),micAt:qn(0,.285,0),tipReach:.14}}function C1(i,e){return st(`bwpi-${e}-nub`,()=>{let s=i.D+.022-.012,r=Hi(s,i.nubAt.y,i.nubAt.z,.1,.022,.014),o=Hp(i.nubAt.y,i.nubAt.z,.068,.0035,s+.022+.01,s+.022-.006,.002),a=(c,h,u)=>Math.hypot(c-(s+.022+.6),h-i.nubAt.y,u-i.nubAt.z)-(.6+.0025);return tt((c,h,u)=>Q(Q(r(c,h,u),-o(c,h,u),.002),-a(c,h,u),.003),[i.D-.03,i.nubAt.y-.13,i.nubAt.z-.13],[i.D+.07,i.nubAt.y+.13,i.nubAt.z+.13],.0032)})}function P1(i,e,t,n,s){let r=A1(),o=st(`bwpi-${n}-bud`,()=>tt(r.f,[-.26,-.33,-.27],[.16,.33,.27],Op,{mix:(g,m,y,M)=>yo(.8,.96,M)*yo(r.D-.05,r.D-.012,g)})),a=new ne,l=t(new k(o,e.shell),"mics"),c=t(new k(C1(r,n),e.accent),"touch"),h=Fp(.086,.086,0,i);h.position.set(r.D+.034-.0025,r.nubAt.y,r.nubAt.z);let u=e.vent.clone();u.emissive=new re(0);let f=new ne;for(let g of[-.045,0,.045]){let m=t(new k(new Ct(.0052,.05,4,10).rotateZ(Math.PI/2),u),"mics");m.position.set(0,.2825,g),m.scale.set(1,.45,1),f.add(m)}let d=t(new k(new Jt(.008,10,8),u),"mics");d.position.set(r.D-.035,-.248,.09),d.scale.set(.4,1,1);let p=Np(e,t);Up(p,r.sA,r.sB);let x=Bp(e,t);return x.position.set(-.07,0,0),a.add(l,c,h,f,d,p,x),{group:a,head:l,tipGroup:p,driverGroup:x,stemGroup:new ne,touch:h,micMat:u,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var _o=.75;function I1(i){let t=tn(0,0,0,.16,.25,.235),n=tn(-.07,-.03,0,.12,.215,.2),s=Ke(-.03,-.17,-.19,-.04,.1,-.205,.034),r=qn(-.09,-.04,.07),o=qn(-.19,-.06,.108),a=Ke(r.x,r.y,r.z,o.x,o.y,o.z,.056),l=(p,x,g)=>Math.hypot(p-(.122-_o),x,g)-_o,c=.16,h=.0105,u=Hp(0,0,c,h,.122+.05,.122-.05,.003);return{f:(p,x,g)=>{let m=ke(t(p,x,g),n(p,x,g),.07);return m=ke(m,s(p,x,g),.045),m=ke(m,a(p,x,g),.05),m=Q(m,l(p,x,g),.035),m=Q(m,-u(p,x,g),.004),m},D:.122,sA:r,sB:o,slotR:c,slotW:h,sag:p=>_o-Math.sqrt(_o*_o-p*p),micAt:qn(.122-.03,.155,0),ceramic:i}}function L1(i,e,t,n,s){let r=I1(s.ceramic),o=st(`bwpi-${n}-bud`,()=>tt(r.f,[-.26,-.3,-.28],[.16,.3,.28],Op,{mix:(g,m,y,M)=>{let v=Math.hypot(m,y);return yo(r.slotR-.004,r.slotR-.013,v)*yo(r.D-.06,r.D-.03,g)}})),a=new ne,l=t(new k(o,e.shell),"mics"),c=e.vent.clone();c.emissive=new re(0);let h=t(new k(new hn(r.slotR,r.slotW*.8,8,120).rotateY(Math.PI/2),c),"mics");h.position.x=r.D-.036,a.add(h);let u=r.slotR+r.slotW+.006,f=t(new k(new hn(u,s.ceramic?.0034:.0028,8,160).rotateY(Math.PI/2),e.accent),"mics");f.position.x=r.D-r.sag(u)+4e-4,a.add(f);let d=Fp(.14,.14,0,i);d.position.x=r.D+.0012;let p=Np(e,t);Up(p,r.sA,r.sB);let x=Bp(e,t);return x.position.set(-.07,0,0),a.add(l,d,p,x),{group:a,head:l,tipGroup:p,driverGroup:x,stemGroup:new ne,touch:d,micMat:c,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var D1={nub:P1,slot:L1},N1={"bw-pi5-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245]},"bw-pi7-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245],usb:!0},"bw-pi6":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0},"bw-pi8":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0}},Ip=.0085;function U1(i,e){let t=N1[i],{hw:n,hd:s,r,rr:o,H:a,LH:l}=t,c=a-l,h=.03,u=.0045,f=yt(n,s,r,0,a,o),d=yt(n-h,s-h,Math.max(.03,r-h),c-.2,a-h-.01,Math.max(.02,o-h)),p=yt(n-h,s-h,Math.max(.03,r-h),c-.03,c+.2,.01),[x,g,m,y]=t.well,M=tn(-x,c-.02,0,g,m,y),v=tn(x,c-.02,0,g,m,y),T=Pt(0,0,0,.06,.02,.026,.012),b=Pt(0,c-u,s,.075,.011,.03,.009);return{C:t,HB:c,outer:f,base:(R,S,A)=>{let D=Q(f(R,S,A),S-(c-u),.008);return D=Q(D,-p(R,S,A),.008),D=Q(D,-Math.min(M(R,S,A),v(R,S,A)),.03),t.usb&&(D=Q(D,-T(R,S,A),.003)),D=Q(D,-b(R,S,A),.004),D},lid:(R,S,A)=>Q(Q(f(R,S,A),c+u-S,.008),-d(R,S,A),.01),g:u}}function F1(i,e,t,n){let s=U1(i,e),{hw:r,hd:o,H:a}=s.C,l=s.HB,c=e.caseBand,h=l+(c?c.at:0),u=(R,S,A)=>s.outer(R,S,A)<-.012?1:0,f=(R,S,A)=>c?yo(c.half+.0015,c.half-.0015,Math.abs(S-h)):0,d=.03,p=st(`bwpi-${i}-case`,()=>tt(s.base,[-r-d,-d,-o-d],[r+d,l+.02,o+d],Ip,{classify:u,mix:f})),x=st(`bwpi-${i}-lid`,()=>tt(s.lid,[-r-d,l-.02,-o-d],[r+d,a+.08,o+d],Ip,{classify:u,mix:f}).translate(0,-l,o)),g=new ne;g.position.y=-1.08;let m=[t.case,t.caseInner],y=n(new k(p,m),"case"),M=n(new k(x,m),"case");g.add(y);let[v,,T]=s.C.well;for(let R of[-v,v])for(let S of[-.03,.03]){let A=new k(new Ne(.009,.009,.012,12),t.pin);A.position.set(R+S,l-.02-T+.016,0),g.add(A)}if(i==="bw-pi7-s2"){let R=new k(new Ne(.03,.03,.46,32).rotateZ(Math.PI/2),t.accent);R.position.set(0,l,-o+.004),g.add(R)}let b=new ne;b.position.set(0,l,-o),b.add(M),b.rotation.x=-1.9,g.add(b);let _=new At({color:0,toneMapped:!1}),E=new k(new Jt(.011,14,10),_);return E.scale.z=.4,E.position.set(0,l-.17,o+.001),E.userData.part="case",g.add(E),{caseGroup:g,lidPivot:b,leds:[E],HB:l,D:o*2}}function vo(i="bw-pi7-s2",e=null){Cp[i]||(i="bw-pi7-s2");let t=Cp[i],n=t.finishes[e]||t.finishes[t.default],s=R1(n),r={},o=new ne;o.name=i;let a=(C,w)=>{C.userData.part=w,C.castShadow=!0;let I=N=>{let U=N.clone();return N.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(U.onBeforeCompile=N.onBeforeCompile,U.customProgramCacheKey=N.customProgramCacheKey),U};C.material=Array.isArray(C.material)?C.material.map(I):I(C.material);for(let N of[C.material].flat())(r[w]||=new Set).add(N);return C},{caseGroup:l,lidPivot:c,leds:h,HB:u,D:f}=F1(i,t,s,a);o.add(l);let d=.66,p={};for(let C of["L","R"]){let w=C==="R"?1:-1,I=new ne,N=new ne,U=D1[t.shape](C,s,a,i,t);U.group.scale.x=w,N.add(U.group),N.rotation.set(.1,-w*.75,w*.4,"XYZ"),I.add(N),I.position.set(w*d,.44,.05),o.add(I),p[C]={...U,sideGroup:I,mount:N}}o.position.y=.1,o.scale.setScalar(1.05);let x=new re,g={},m=0,y=0,M=1,v=1,T="off",b=new re(16777215),_=0,E=0,R=0,S=[p.L.touch,p.R.touch],A=new Set([p.L.micMat,p.R.micMat]),D={root:o,sides:p,parts:r,touchPanel:p.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new re(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:Object.keys(t.finishes).find(C=>t.finishes[C]===n),finishes:Object.keys(t.finishes),views:{home:{az:.45,polar:1.3,r:7.4},sound:{az:.45,polar:1.3,r:7.4},controls:{az:1,polar:1,r:5.6},device:{az:-.25,polar:1.18,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>p.R.touch.localToWorld(qn(0,.06,0)),mics:()=>p.L.head.localToWorld(p.L.micAt.clone()),tips:()=>p.R.tipGroup.localToWorld(qn(-.2,0,0)),case:()=>l.localToWorld(qn(.42,u*.6,f/2)),driver:()=>p.R.driverGroup.localToWorld(qn(0,.09,0))},setExplode(C){y=C?1:0},toggleSwivel(){v=v?0:1},setExtend(){},setLed(C,w){T=C,w&&b.set(w)},setMicGlow(C){E=C?1:0},thump(C=1){R=Math.max(R,C)},ripple(C,w,I){(I||D.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,w)},swipe(C,w,I){D.touchPanel.material.uniforms.uSwipe.value.set(C,w,0,I)},get exploded(){return m},update(C,w,I){let N=1-Math.pow(.0015,C);m+=(y-m)*N*.9;let U=Lp(m);M+=(Math.max(v,U)-M)*N*.7,c.rotation.x=-1.9*Lp(M);for(let F of["L","R"]){let O=p[F],V=F==="R"?1:-1,j=Math.sin(w*1.1+(V>0?0:1.7))*.03;O.sideGroup.position.set(V*(d+.3*U),.44+.3*U+j,.05),O.tipGroup.position.x=O.tipBase-.3*U,O.driverGroup.visible=U>.02,O.driverGroup.position.x=O.drvBase-.16*U;let oe=1+R*.02;O.group.scale.set(V*oe,oe,oe)}R*=Math.pow(.02,C);for(let[F,O]of Object.entries(r)){g[F]=(g[F]||0)+((D.hover===F?1:0)-(g[F]||0))*N,x.copy(D.accent).multiplyScalar(.13*g[F]);for(let V of O)V.emissive&&!A.has(V)&&V.emissive.copy(x)}for(let F of S){let O=F.material.uniforms;O.uTime.value=w,O.uColor.value.copy(D.accent),O.uHoverAmt.value+=((D.hover==="touch"?1:0)-O.uHoverAmt.value)*N,O.uEnabled.value+=((I.touchPanel?1:.15)-O.uEnabled.value)*N}_+=(E-_)*N;let H=_*(.55+.45*Math.sin(w*5));for(let F of A)F.emissive.copy(D.accent).multiplyScalar(H*1.2+.13*(g.mics||0));h.forEach(F=>{let O=0;T==="connected"?O=.9:T==="pairing"?O=Math.sin(w*12)>0?1:0:T==="charging"&&(O=.4+.6*(.5+.5*Math.sin(w*2))),F.material.color.copy(b).multiplyScalar(O*3)})}};return o.traverse(C=>{C.isMesh&&C.userData.part&&D.pickables.push(C)}),D.pickables.push(...S.filter(C=>!D.pickables.includes(C))),D}var Lp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Vp={earbuds:Pf,"sony-wfxm5":()=>Tc("wfxm5"),"sony-wfxm4":()=>Tc("wfxm4"),"sony-linkbuds":()=>Tc("linkbuds"),"galaxy-buds":()=>Ph("buds"),"galaxy-budsplus":()=>Ph("budsplus"),"galaxy-buds-live":ap,"galaxy-buds-pro":()=>co("pro"),"galaxy-buds2":()=>co("buds2"),"galaxy-buds2-pro":()=>co("buds2pro"),"galaxy-buds-fe":()=>co("fe"),"galaxy-buds3":()=>Hh("buds3"),"galaxy-buds3-pro":()=>Hh("buds3pro"),"jbl-tour-pro":()=>xo("jbl-tour-pro"),"jbl-live-beam":()=>xo("jbl-live-beam"),"jbl-live-buds":()=>xo("jbl-live-buds"),"jbl-live-flex":()=>xo("jbl-live-flex"),"jbl-tune-beam":()=>Gc("jbl-tune-beam"),"jbl-tune-buds":()=>Gc("jbl-tune-buds"),"jbl-tune-flex":()=>Gc("jbl-tune-flex"),"bw-pi5-s2":()=>vo("bw-pi5-s2"),"bw-pi7-s2":()=>vo("bw-pi7-s2"),"bw-pi6":()=>vo("bw-pi6"),"bw-pi8":()=>vo("bw-pi8")},cu=null;function B1(i){if(!cu){let p=new OffscreenCanvas(560,400),x=new xc({canvas:p,antialias:!0,alpha:!0});x.setPixelRatio(1),x.setSize(560,400,!1),x.toneMapping=Wr,x.toneMappingExposure=1.15,x.outputColorSpace=Ht,x.setClearColor(0,0);let g=new Qi;g.environment=new Zs(x).fromScene(new vc,.04).texture,g.environmentIntensity=.6,g.add(new Hr(12175615,526346,.5));let m=new Gs(16777215,2);m.position.set(3,5,4.5);let y=new Gs(14673663,.5);y.position.set(-4,1,3);let M=new zs(5941759,60,14,.6,.8,1.6);M.position.set(-4.2,2.4,-3.6);let v=new zs(10148095,50,14,.6,.8,1.6);v.position.set(4.4,3,-3.2),g.add(m,y,M,v,M.target,v.target),cu={canvas:p,r:x,sc:g}}let{canvas:n,r:s,sc:r}=cu,o=i.root;r.add(o),o.visible=!0,o.position.set(0,0,0),o.rotation.set(0,0,0),o.updateMatrixWorld(!0);let a=new zn;o.traverseVisible(p=>{!p.isMesh||!p.geometry||(p.geometry.boundingBox||p.geometry.computeBoundingBox(),a.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld)))});let l=a.getCenter(new z),c=a.getSize(new z).length()/2,h=i.views?.home||{az:.62,polar:1.3},u=new fn(26,560/400,.05,100),f=c/Math.sin(jl.degToRad(u.fov/2)),d=f/Math.min(1,u.aspect);return u.position.copy(l).add(new z().setFromSphericalCoords(Math.max(f,d)*.92,Math.min(h.polar,1.25),h.az)),u.lookAt(l),s.render(r,u),r.remove(o),n.transferToImageBitmap()}self.postMessage({jobs:Object.keys(Vp)});var H1="headset-meshes",xs="scenes",O1=null,zp=!1;function kp(){return O1||=new Promise((i,e)=>{let t=indexedDB.open(H1,1);t.onupgradeneeded=()=>t.result.createObjectStore(xs),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})}var Gp=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});async function z1(i,e){let t=await kp();if(!zp){zp=!0;let n=t.transaction(xs,"readwrite"),s=n.objectStore(xs);for(let r of await Gp(s.getAllKeys()))String(r).startsWith(i+"|")||s.delete(r)}return Gp(t.transaction(xs).objectStore(xs).get(`${i}|${e}`))}async function G1(i,e,t){let s=(await kp()).transaction(xs,"readwrite");return s.objectStore(xs).put(t,`${i}|${e}`),s}var V1=i=>Object.values(i).flatMap(e=>[...Object.values(e.attrs).map(t=>t.array.buffer),...e.index?[e.index.buffer]:[]]);self.onmessage=async({data:i})=>{let{scene:e,thumbnail:t,cache:n}=typeof i=="string"?{scene:i,thumbnail:!1}:i;try{if(n&&!t&&"indexedDB"in self){let c=await z1(n,e).catch(()=>null);if(c&&Object.keys(c).length){self.postMessage({scene:e,data:c,image:null},V1(c));return}}let s=new Set(yh()),r=Vp[e](),o=null;if(t)try{o=B1(r)}catch(c){console.warn("thumbnail worker:",c)}let{data:a,transfer:l}=Rf(yh().filter(c=>!s.has(c)));n&&"indexedDB"in self&&await G1(n,e,a).catch(c=>console.warn("mesh cache:",c)),o&&l.push(o),self.postMessage({scene:e,data:a,image:o},l)}catch(s){self.postMessage({scene:e,error:String(s)})}};})();
