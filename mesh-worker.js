"use strict";(()=>{self.document={createElement:()=>new OffscreenCanvas(1,1),createElementNS:()=>new OffscreenCanvas(1,1)};var Hd=0,$l=1,Nd=2;var Qr=1,Ud=2,Ks=3,hi=0,vn=1,Ut=2,us=0,js=1,eo=2,Jl=3,Kl=4,Bd=5;var hs=100,Fd=101,Od=102,zd=103,Gd=104,kd=200,Vd=201,Wd=202,Xd=203,jl=204,Ql=205,qd=206,Yd=207,Zd=208,$d=209,Jd=210,Kd=211,jd=212,Qd=213,e0=214,aa=0,ca=1,la=2,Gs=3,ua=4,ha=5,da=6,fa=7,Ga=0,t0=1,n0=2,di=0,eu=1,tu=2,nu=3,to=4,iu=5,su=6,ru=7;var ou=300,ds=301,Qs=302,ka=303,Va=304,Xn=1e3,li=1001,pa=1002,xn=1003,i0=1004;var no=1005;var In=1006,Wa=1007;var Ti=1008;var Dn=1009,au=1010,cu=1011,er=1012,Xa=1013,ri=1014,$n=1015,oi=1016,qa=1017,Ya=1018,fs=1020,lu=35902,uu=35899,hu=1021,du=1022,ai=1023,bi=1026,wi=1027,Za=1028,$a=1029,Gi=1030,Ja=1031;var Ka=1033,io=33776,so=33777,ro=33778,oo=33779,ja=35840,Qa=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,ao=37490,ac=37491,cc=37808,lc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,yc=37818,_c=37819,Mc=37820,vc=37821,Ec=36492,bc=36494,Sc=36495,Tc=36283,wc=36284,co=36285,Rc=36286;var Tr=2300,ma=2301,ra=2302,Bl=2303,Fl=2400,Ol=2401,zl=2402;var s0=3200;var lo=0,r0=1,Jn="",Bt="srgb",wr="srgb-linear",Rr="linear",Ft="srgb";var oa=7680;var o0=519,a0=512,c0=513,l0=514,fu=515,u0=516,h0=517,pu=518,mu=519,d0=35044;var gu="300 es",Wn=2e3,ks=2001;function xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f0(){let i=Ar("canvas");return i.style.display="block",i}var nd={},Vs=null;function xu(...i){let e="THREE."+i.shift();Vs?Vs("log",e,...i):console.log(e,...i)}function p0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=p0(i);let e="THREE."+i.shift();if(Vs)Vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=p0(i);let e="THREE."+i.shift();if(Vs)Vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ns(...i){let e=i.join(" ");e in nd||(nd[e]=!0,je(...i))}function m0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var g0={[aa]:aa,[la]:da,[ua]:ua,[Gs]:ha,[ca]:ca,[da]:la,[fa]:fa,[ha]:Gs},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,vr=Math.PI/180,is=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function yu(i,e){return(i%e+e)%e}function _m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mm(i,e,t){return i!==e?(t-i)/(e-i):0}function Er(i,e,t){return(1-t)*i+t*e}function vm(i,e,t,n){return Er(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs(yu(i,e*2)-e)}function bm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wm(i,e){return i+Math.random()*(e-i)}function Rm(i){return i*(.5-Math.random())}function Am(i){i!==void 0&&(id=i);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cm(i){return i*vr}function Pm(i){return i*is}function Im(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _u(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function x0(i,e){if(e.constructor===Float32Array)return i;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function y0(i,e){if(e.constructor===Float32Array)return i;let t=Mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vu={DEG2RAD:vr,RAD2DEG:is,generateUUID:ps,clamp:ft,euclideanModulo:yu,mapLinear:_m,inverseLerp:Mm,lerp:Er,damp:vm,pingpong:Em,smoothstep:bm,smootherstep:Sm,randInt:Tm,randFloat:wm,randFloatSpread:Rm,seededRandom:Am,degToRad:Cm,radToDeg:Pm,isPowerOfTwo:Im,ceilPowerOfTwo:Lm,floorPowerOfTwo:_u,setQuaternionFromProperEuler:Dm,normalize:y0,denormalize:x0},Ru=class Ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ru.prototype.isVector2=!0;var re=Ru,Dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Au=class Au{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Au.prototype.isVector3=!0;var k=Au,pl=new k,sd=new Dt,Cu=class Cu{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],v=s[4],M=s[7],b=s[2],E=s[5],_=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*m+a*v+c*E,r[6]=o*g+a*M+c*_,r[1]=l*x+u*y+h*b,r[4]=l*m+u*v+h*E,r[7]=l*g+u*M+h*_,r[2]=f*x+d*y+p*b,r[5]=f*m+d*v+p*E,r[8]=f*g+d*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(e,t)),this}rotate(e){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var nt=Cu,ml=new nt,rd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var bt=Hm();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ws===void 0&&(ws=Ar("canvas")),ws.width=e.width,ws.height=e.height;let s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nm=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gl(s[o].image)):r.push(gl(s[o]))}else r=gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Um=0,xl=new k,Ln=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=In,o=Ti,a=ai,c=Dn,l=i.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ps(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=ou;Ln.DEFAULT_ANISOTROPY=1;var Pu=class Pu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,M=(d+1)/2,b=(g+1)/2,E=(u+f)/4,_=(h+x)/4,S=(p+m)/4;return v>M&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=_/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;var qt=Pu,xa=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var za=class za{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new za().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bm,e,Fm)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ci.crossVectors(n,Nn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ci.crossVectors(n,Nn)),Ci.normalize(),Uo.crossVectors(Nn,Ci),s[0]=Ci.x,s[4]=Uo.x,s[8]=Nn.x,s[1]=Ci.y,s[5]=Uo.y,s[9]=Nn.y,s[2]=Ci.z,s[6]=Uo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],b=n[15],E=s[0],_=s[4],S=s[8],R=s[12],T=s[1],C=s[5],I=s[9],A=s[13],w=s[2],P=s[6],H=s[10],U=s[14],F=s[3],L=s[7],B=s[11],G=s[15];return r[0]=o*E+a*T+c*w+l*F,r[4]=o*_+a*C+c*P+l*L,r[8]=o*S+a*I+c*H+l*B,r[12]=o*R+a*A+c*U+l*G,r[1]=u*E+h*T+f*w+d*F,r[5]=u*_+h*C+f*P+d*L,r[9]=u*S+h*I+f*H+d*B,r[13]=u*R+h*A+f*U+d*G,r[2]=p*E+x*T+m*w+g*F,r[6]=p*_+x*C+m*P+g*L,r[10]=p*S+x*I+m*H+g*B,r[14]=p*R+x*A+m*U+g*G,r[3]=y*E+v*T+M*w+b*F,r[7]=y*_+v*C+M*P+b*L,r[11]=y*S+v*I+M*H+b*B,r[15]=y*R+v*A+M*U+b*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=c*d-l*f,v=a*d-l*h,M=a*f-c*h,b=o*d-l*u,E=o*f-c*u,_=o*h-a*u;return t*(x*y-m*v+g*M)-n*(p*y-m*b+g*E)+s*(p*v-x*b+g*_)-r*(p*M-x*E+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-n*o,v=t*c-s*o,M=t*l-r*o,b=n*c-s*a,E=n*l-r*a,_=s*l-r*c,S=u*x-h*p,R=u*m-f*p,T=u*g-d*p,C=h*m-f*x,I=h*g-d*x,A=f*g-d*m,w=y*A-v*I+M*C+b*T-E*R+_*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=(a*A-c*I+l*C)*P,e[1]=(s*I-n*A-r*C)*P,e[2]=(x*_-m*E+g*b)*P,e[3]=(f*E-h*_-d*b)*P,e[4]=(c*T-o*A-l*R)*P,e[5]=(t*A-s*T+r*R)*P,e[6]=(m*M-p*_-g*v)*P,e[7]=(u*_-f*M+d*v)*P,e[8]=(o*I-a*T+l*S)*P,e[9]=(n*T-t*I-r*S)*P,e[10]=(p*E-x*M+g*y)*P,e[11]=(h*M-u*E-d*y)*P,e[12]=(a*R-o*C-c*S)*P,e[13]=(t*C-n*R+s*S)*P,e[14]=(x*v-p*b-m*y)*P,e[15]=(u*b-h*v+f*y)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,y=c*l,v=c*u,M=c*h,b=n.x,E=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+M)*b,s[2]=(p-v)*b,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+v)*_,s[9]=(m-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),c=Rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let l=1/o,u=1/a,h=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Wn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Wn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ks)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Wn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ks)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};za.prototype.isMatrix4=!0;var et=za,Rs=new k,ti=new et,Bm=new k(0,0,0),Fm=new k(1,1,1),Ci=new k,Uo=new k,Nn=new k,ad=new et,cd=new Dt,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Om=0,ld=new k,As=new Dt,xi=new et,Bo=new k,pr=new k,zm=new k,Gm=new Dt,ud=new k(1,0,0),hd=new k(0,1,0),dd=new k(0,0,1),fd={type:"added"},km={type:"removed"},Cs={type:"childadded",child:null},yl={type:"childremoved",child:null},Kt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Mn,n=new Dt,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new nt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(pr,Bo,this.up):xi.lookAt(Bo,pr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(xi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new k(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Y=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Y,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Y,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Y,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Y;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=yu(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=_0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return bt.workingToColorSpace(Rn.copy(this),e),Math.round(ft(Rn.r*255,0,255))*65536+Math.round(ft(Rn.g*255,0,255))*256+Math.round(ft(Rn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Bt){bt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Fo);let n=Er(Pi.h,Fo.h,t),s=Er(Pi.s,Fo.s,t),r=Er(Pi.l,Fo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Q;Q.NAMES=_0;var ss=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new k,yi=new k,Ml=new k,_i=new k,Ps=new k,Is=new k,pd=new k,vl=new k,El=new k,bl=new k,Sl=new qt,Tl=new qt,wl=new qt,Hi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),yi.subVectors(n,t),Ml.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(yi),c=ni.dot(Ml),l=yi.dot(yi),u=yi.dot(Ml),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sl.setScalar(0),Tl.setScalar(0),wl.setScalar(0),Sl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),wl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(wl,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),yi.subVectors(e,t),ni.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),ni.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Is.subVectors(r,n),vl.subVectors(e,n);let c=Ps.dot(vl),l=Is.dot(vl);if(c<=0&&l<=0)return t.copy(n);El.subVectors(e,s);let u=Ps.dot(El),h=Is.dot(El);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Ps,o);bl.subVectors(e,r);let d=Ps.dot(bl),p=Is.dot(bl);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Is,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return pd.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(pd,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),zo.subVectors(this.max,mr),Ls.subVectors(e.a,mr),Ds.subVectors(e.b,mr),Hs.subVectors(e.c,mr),Ii.subVectors(Ds,Ls),Li.subVectors(Hs,Ds),Ki.subVectors(Ls,Hs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Ki.z,Ki.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Ki.z,0,-Ki.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Ki.y,Ki.x,0];return!Rl(t,Ls,Ds,Hs,zo)||(t=[1,0,0,0,1,0,0,0,1],!Rl(t,Ls,Ds,Hs,zo))?!1:(Go.crossVectors(Ii,Li),t=[Go.x,Go.y,Go.z],Rl(t,Ls,Ds,Hs,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new k,new k,new k,new k,new k,new k,new k,new k],ii=new k,Oo=new qn,Ls=new k,Ds=new k,Hs=new k,Ii=new k,Li=new k,Ki=new k,mr=new k,zo=new k,Go=new k,ji=new k;function Rl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ji.fromArray(i,r);let a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var un=new k,ko=new re,Wm=0,on=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=d0,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):x0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):y0(e,this.array)}};var Ir=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xm=new qn,gr=new k,Al=new k,Ni=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Al)),this.expandByPoint(gr.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qm=0,Vn=new et,Cl=new Kt,Ns=new k,Un=new qn,xr=new qn,gn=new k,Ot=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xm(e)?Lr:Ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Un.min,xr.min),Un.expandByPoint(gn),gn.addVectors(Un.max,xr.max),Un.expandByPoint(gn)):(Un.expandByPoint(xr.min),Un.expandByPoint(xr.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)gn.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(e,l),gn.add(Ns)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new k,c[R]=new k;let u=new k,h=new k,f=new k,d=new re,p=new re,x=new re,m=new k,g=new k;function y(R,T,C){l[R]=l[T]=l[C]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(m),a[T].add(m),a[C].add(m),c[R].add(g),c[T].add(g),c[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,T=v.length;R<T;++R){let C=v[R],I=C.start,A=C.count;for(let w=I,P=I+A;w<P;w+=3)y(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let M=new k,b=new k,E=new k,_=new k;function S(R){E.fromBufferAttribute(s,R),_.copy(E);let T=a[R];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),b.crossVectors(_,T);let I=b.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,T=n.count;R<T;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,h=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new on(f,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pl=new k,Ym=new k,Zm=new nt,si=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pl.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$m=0,Pt=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=js,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=new k,Il=new k,Vo=new k,Wo=new k,_a=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Il.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(Il);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=Wo.dot(this.direction),c=-Wo.dot(Vo),l=Wo.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Il).addScaledVector(Vo,f),d}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(c),b=Math.abs(l),E=Math.abs(u),_,S,R,T,C,I,A,w,P,H,U,F;if(M>=b&&M>=E?(R=c,I=h,P=p,F=g,c>=0?(_=l,S=u,T=f,C=d,A=x,w=m,H=y,U=v):(_=u,S=l,T=d,C=f,A=m,w=x,H=v,U=y)):b>=E?(R=l,I=f,P=x,F=y,l>=0?(_=u,S=c,T=d,C=h,A=m,w=p,H=v,U=g):(_=c,S=u,T=h,C=d,A=p,w=m,H=g,U=v)):(R=u,I=d,P=m,F=v,u>=0?(_=c,S=l,T=h,C=f,A=p,w=x,H=g,U=y):(_=l,S=c,T=f,C=h,A=x,w=p,H=y,U=g)),R===0)return null;let L=_/R,B=S/R,G=1/R,q=T-L*I,ee=C-B*I,Z=A-L*P,te=w-B*P,ne=H-L*F,de=U-B*F,he=ne*te-de*Z,He=q*de-ee*ne,pt=Z*ee-te*q;if(s){if(he<0||He<0||pt<0)return null}else if((he<0||He<0||pt<0)&&(he>0||He>0||pt>0))return null;let Ke=he+He+pt;if(Ke===0)return null;let mt=G*(he*I+He*P+pt*F);return(Ke>0?mt<0:mt>0)?null:this.at(mt/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class extends Pt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},md=new et,Qi=new _a,Xo=new Ni,gd=new k,qo=new k,Yo=new k,Zo=new k,Ll=new k,$o=new k,xd=new k,Jo=new k,O=class extends Kt{constructor(e=new Ot,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Ll.fromBufferAttribute(h,e),o?$o.addScaledVector(Ll,u):$o.addScaledVector(Ll.sub(t),u))}t.add($o)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Xo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Xo,gd)===null||Qi.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,b=v;M<b;M+=3){let E=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);s=Ko(this,g,e,n,l,u,h,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=Ko(this,o,e,n,l,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,b=v;M<b;M+=3){let E=M,_=M+1,S=M+2;s=Ko(this,g,e,n,l,u,h,E,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,M=m+2;s=Ko(this,o,e,n,l,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jm(i,e,t,n,s,r,o,a){let c;if(e.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===hi,a),c===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jo);return l<t.near||l>t.far?null:{distance:l,point:Jo.clone(),object:i}}function Ko(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,qo),i.getVertexPosition(c,Yo),i.getVertexPosition(l,Zo);let u=Jm(i,e,t,n,qo,Yo,Zo,xd);if(u){let h=new k;Hi.getBarycoord(xd,qo,Yo,Zo,h),s&&(u.uv=Hi.getInterpolatedAttribute(s,a,c,l,h,new re)),r&&(u.uv1=Hi.getInterpolatedAttribute(r,a,c,l,h,new re)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,c,l,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};Hi.getNormal(qo,Yo,Zo,f.normal),u.face=f,u.barycoord=h}return u}var Dr=class extends Ln{constructor(e=null,t=1,n=1,s,r,o,a,c,l=xn,u=xn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends on{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new et,yd=new et,jo=[],_d=new qn,Km=new et,yr=new O,_r=new Ni,Nr=class extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),_d.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),_r.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),e.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),yd.multiplyMatrices(n,Us),yr.matrixWorld=yd,yr.raycast(e,jo);for(let o=0,a=jo.length;o<a;o++){let c=jo[o];c.instanceId=r,c.object=this,t.push(c)}jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,Za,$n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},es=new Ni,jm=new re(.5,.5),Qo=new k,Ui=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,g-p,b-y).normalize(),s[1].setComponents(l+o,d+u,g+p,b+y).normalize(),s[2].setComponents(l+a,d+h,g+x,b+v).normalize(),s[3].setComponents(l-a,d-h,g-x,b-v).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,g-m,b-M).normalize();else if(s[4].setComponents(l-c,d-f,g-m,b-M).normalize(),t===Wn)s[5].setComponents(l+c,d+f,g+m,b+M).normalize();else if(t===ks)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=jm.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qo.x=s.normal.x>0?e.max.x:e.min.x,Qo.y=s.normal.y>0?e.max.y:e.min.y,Qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new et,Ma=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ur=class extends Ln{constructor(e=[],t=ds,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hn=class extends Ln{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends Ln{constructor(e,t,n=ri,s,r,o,a=xn,c=xn,l,u=bi,h=1){if(u!==bi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends Si{constructor(e,t=ri,n=ds,s,r,o=xn,a=xn,c,l=bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$t=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function p(x,m,g,y,v,M,b,E,_,S,R){let T=M/_,C=b/S,I=M/2,A=b/2,w=E/2,P=_+1,H=S+1,U=0,F=0,L=new k;for(let B=0;B<H;B++){let G=B*C-A;for(let q=0;q<P;q++){let ee=q*T-I;L[x]=ee*y,L[m]=G*v,L[g]=w,l.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[g]=E>0?1:-1,u.push(L.x,L.y,L.z),h.push(q/_),h.push(1-B/S),U+=1}}for(let B=0;B<S;B++)for(let G=0;G<_;G++){let q=f+G+P*B,ee=f+G+P*(B+1),Z=f+(G+1)+P*(B+1),te=f+(G+1)+P*B;c.push(q,ee,te),c.push(ee,Z,te),F+=6}a.addGroup(d,F,R),d+=F,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},It=class i extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,x=s+1,m=new k,g=new k;for(let y=0;y<=p;y++){let v=0,M=0,b=0,E=0;if(y<=n){let R=y/n,T=R*Math.PI/2;M=-u-e*Math.cos(T),b=e*Math.sin(T),E=-e*Math.cos(T),v=R*h}else if(y<=n+r){let R=(y-n)/r;M=-u+R*t,b=e,E=0,v=h+R*f}else{let R=(y-n-r)/n,T=R*Math.PI/2;M=u+e*Math.sin(T),b=e*Math.cos(T),E=e*Math.sin(T),v=h+f+R*h}let _=Math.max(0,Math.min(1,v/d)),S=0;y===0?S=.5/s:y===p&&(S=-.5/s);for(let R=0;R<=s;R++){let T=R/s,C=T*Math.PI*2,I=Math.sin(C),A=Math.cos(C);g.x=-b*A,g.y=M,g.z=b*I,a.push(g.x,g.y,g.z),m.set(-b*A,E,b*I),m.normalize(),c.push(m.x,m.y,m.z),l.push(T+S,_)}if(y>0){let R=(y-1)*x;for(let T=0;T<s;T++){let C=R+T,I=R+T+1,A=y*x+T,w=y*x+T+1;o.push(C,I,A),o.push(I,w,A)}}}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},St=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new k,u=new re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pe=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function y(){let M=new k,b=new k,E=0,_=(t-e)/n;for(let S=0;S<=r;S++){let R=[],T=S/r,C=T*(t-e)+e;for(let I=0;I<=s;I++){let A=I/s,w=A*c+a,P=Math.sin(w),H=Math.cos(w);b.x=C*P,b.y=-T*n+m,b.z=C*H,h.push(b.x,b.y,b.z),M.set(P,_,H).normalize(),f.push(M.x,M.y,M.z),d.push(A,1-T),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let T=x[R][S],C=x[R+1][S],I=x[R+1][S+1],A=x[R][S+1];(e>0||R!==0)&&(u.push(T,C,A),E+=3),(t>0||R!==r-1)&&(u.push(C,I,A),E+=3)}l.addGroup(g,E,0),g+=E}function v(M){let b=p,E=new re,_=new k,S=0,R=M===!0?e:t,T=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let w=I/s*c+a,P=Math.cos(w),H=Math.sin(w);_.x=R*H,_.y=m*T,_.z=R*P,h.push(_.x,_.y,_.z),f.push(0,T,0),E.x=P*.5+.5,E.y=H*.5*T+.5,d.push(E.x,E.y),p++}for(let I=0;I<s;I++){let A=b+I,w=C+I;M===!0?u.push(w,w+1,A):u.push(w+1,w,A),S+=3}l.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new re:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new et;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rs=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends rs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var vd=new k,Ed=new k,Dl=new Eu,Hl=new Eu,Nl=new Eu,An=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ed.subVectors(s[0],s[1]).add(s[0]),l=Ed);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Dl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,m),Hl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,m),Nl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Hl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Nl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Dl.calc(c),Hl.calc(c),Nl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Qm(i,e){let t=1-i;return t*t*e}function eg(i,e){return 2*(1-i)*i*e}function tg(i,e){return i*i*e}function br(i,e,t,n){return Qm(i,e)+eg(i,t)+tg(i,n)}function ng(i,e){let t=1-i;return t*t*t*e}function ig(i,e){let t=1-i;return 3*t*t*i*e}function sg(i,e){return 3*(1-i)*i*i*e}function rg(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return ng(i,e)+ig(i,t)+sg(i,n)+rg(i,s)}var Or=class extends Fn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends Fn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y),Sr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zr=class extends Fn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Fn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends Fn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(br(e,s.x,r.x,o.x),br(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Fn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(br(e,s.x,r.x,o.x),br(e,s.y,r.y,o.y),br(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(bd(a,c.x,l.x,u.x,h.x),bd(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:An,CubicBezierCurve:Or,CubicBezierCurve3:Ea,EllipseCurve:rs,LineCurve:zr,LineCurve3:ba,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:kr,SplineCurve:Vr}),Ta=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},os=class extends Ta{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Gr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Or(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new rs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bi=class extends os{constructor(e){super(e),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new os().fromJSON(s))}return this}};function og(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=M0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=hg(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Wr(r,o,t,a,c,l,0),o}function M0(i,e,t,n,s){let r;if(s===Eg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Sd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Sd(o/n|0,i[o],i[o+1],r);return r&&qs(r,r.next)&&(qr(r),r=r.next),r}function as(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qs(t,t.next)||nn(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&gg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?cg(i,n,s,r):ag(i)){e.push(c.i,i.i,l.i),qr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=lg(as(i),e),Wr(i,e,t,n,s,r,2)):o===2&&ug(i,e,t,n,s,r):Wr(as(i),e,t,n,s,r,1);break}}}function ag(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Mr(s,a,r,c,o,l,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(nn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),g=Gl(d,p,e,t,n),y=Gl(x,m,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Mr(a,u,c,h,l,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Mr(a,u,c,h,l,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Mr(a,u,c,h,l,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Mr(a,u,c,h,l,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qs(n,s)&&E0(n,t,t.next,s)&&Xr(n,s)&&Xr(s,n)&&(e.push(n.i,t.i,s.i),qr(t),qr(t.next),t=i=s),t=t.next}while(t!==i);return as(t)}function ug(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_g(o,a)){let c=b0(o,a);o=as(o,o.next),c=as(c,c.next),Wr(o,e,t,n,s,r,0),Wr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=M0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(yg(l))}s.sort(dg);for(let r=0;r<s.length;r++)t=fg(s[r],t);return t}function dg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fg(i,e){let t=pg(i,e);if(!t)return e;let n=b0(t,i);return as(n,n.next),as(t,t.next)}function pg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(qs(i,t))return t;do{if(qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&v0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Xr(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&mg(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function mg(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function gg(i,e,t,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xg(s)}function xg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Gl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function v0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Mr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&v0(i,e,t,n,s,r,o,a)}function _g(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mg(i,e)&&(Xr(i,e)&&Xr(e,i)&&vg(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||qs(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qs(i,e){return i.x===e.x&&i.y===e.y}function E0(i,e,t,n){let s=ta(nn(i,e,t)),r=ta(nn(i,e,n)),o=ta(nn(t,n,i)),a=ta(nn(t,n,e));return!!(s!==r&&o!==a||s===0&&ea(i,t,e)||r===0&&ea(i,n,e)||o===0&&ea(t,i,n)||a===0&&ea(t,e,n))}function ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ta(i){return i>0?1:i<0?-1:0}function Mg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xr(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function vg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function b0(i,e){let t=kl(i.i,i.x,i.y),n=kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sd(i,e,t,n){let s=kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vl=class{static triangulate(e,t,n=2){return og(e,t,n)}},ts=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Td(e),wd(n,e);let o=e.length;t.forEach(Td);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,wd(n,t[c]);let a=Vl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cs=class i extends Ot{constructor(e=new Bi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:bg,v,M=!1,b,E,_,S;if(g){v=g.getSpacedPoints(u),M=!0,f=!1;let ue=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(u,ue),E=new k,_=new k,S=new k}f||(m=0,d=0,p=0,x=0);let R=a.extractPoints(l),T=R.shape,C=R.holes;if(!ts.isClockWise(T)){T=T.reverse();for(let ue=0,Ee=C.length;ue<Ee;ue++){let ye=C[ue];ts.isClockWise(ye)&&(C[ue]=ye.reverse())}}function A(ue){let ye=10000000000000001e-36,Ne=ue[0];for(let Pe=1;Pe<=ue.length;Pe++){let at=Pe%ue.length,We=ue[at],_t=We.x-Ne.x,Mt=We.y-Ne.y,Lt=_t*_t+Mt*Mt,X=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Ne.x),Math.abs(Ne.y)),cn=ye*X*X;if(Lt<=cn){ue.splice(at,1),Pe--;continue}Ne=We}}A(T),C.forEach(A);let w=C.length,P=T;for(let ue=0;ue<w;ue++){let Ee=C[ue];T=T.concat(Ee)}function H(ue,Ee,ye){return Ee||Qe("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(Ee,ye)}let U=T.length;function F(ue,Ee,ye){let Ne,Pe,at,We=ue.x-Ee.x,_t=ue.y-Ee.y,Mt=ye.x-ue.x,Lt=ye.y-ue.y,X=We*We+_t*_t,cn=We*Lt-_t*Mt;if(Math.abs(cn)>Number.EPSILON){let xt=Math.sqrt(X),Vt=Math.sqrt(Mt*Mt+Lt*Lt),we=Ee.x-_t/xt,sn=Ee.y+We/xt,$e=ye.x-Lt/Vt,tt=ye.y+Mt/Vt,z=(($e-we)*Lt-(tt-sn)*Mt)/(We*Lt-_t*Mt);Ne=we+We*z-ue.x,Pe=sn+_t*z-ue.y;let D=Ne*Ne+Pe*Pe;if(D<=2)return new re(Ne,Pe);at=Math.sqrt(D/2)}else{let xt=!1;We>Number.EPSILON?Mt>Number.EPSILON&&(xt=!0):We<-Number.EPSILON?Mt<-Number.EPSILON&&(xt=!0):Math.sign(_t)===Math.sign(Lt)&&(xt=!0),xt?(Ne=-_t,Pe=We,at=Math.sqrt(X)):(Ne=We,Pe=_t,at=Math.sqrt(X/2))}return new re(Ne/at,Pe/at)}let L=[];for(let ue=0,Ee=P.length,ye=Ee-1,Ne=ue+1;ue<Ee;ue++,ye++,Ne++)ye===Ee&&(ye=0),Ne===Ee&&(Ne=0),L[ue]=F(P[ue],P[ye],P[Ne]);let B=[],G,q=L.concat();for(let ue=0,Ee=w;ue<Ee;ue++){let ye=C[ue];G=[];for(let Ne=0,Pe=ye.length,at=Pe-1,We=Ne+1;Ne<Pe;Ne++,at++,We++)at===Pe&&(at=0),We===Pe&&(We=0),G[Ne]=F(ye[Ne],ye[at],ye[We]);B.push(G),q=q.concat(G)}let ee;if(m===0)ee=ts.triangulateShape(P,C);else{let ue=[],Ee=[];for(let ye=0;ye<m;ye++){let Ne=ye/m,Pe=d*Math.cos(Ne*Math.PI/2),at=p*Math.sin(Ne*Math.PI/2)+x;for(let We=0,_t=P.length;We<_t;We++){let Mt=H(P[We],L[We],at);He(Mt.x,Mt.y,-Pe),Ne===0&&ue.push(Mt)}for(let We=0,_t=w;We<_t;We++){let Mt=C[We];G=B[We];let Lt=[];for(let X=0,cn=Mt.length;X<cn;X++){let xt=H(Mt[X],G[X],at);He(xt.x,xt.y,-Pe),Ne===0&&Lt.push(xt)}Ne===0&&Ee.push(Lt)}}ee=ts.triangulateShape(ue,Ee)}let Z=ee.length,te=p+x;for(let ue=0;ue<U;ue++){let Ee=f?H(T[ue],q[ue],te):T[ue];M?(_.copy(b.normals[0]).multiplyScalar(Ee.x),E.copy(b.binormals[0]).multiplyScalar(Ee.y),S.copy(v[0]).add(_).add(E),He(S.x,S.y,S.z)):He(Ee.x,Ee.y,0)}for(let ue=1;ue<=u;ue++)for(let Ee=0;Ee<U;Ee++){let ye=f?H(T[Ee],q[Ee],te):T[Ee];M?(_.copy(b.normals[ue]).multiplyScalar(ye.x),E.copy(b.binormals[ue]).multiplyScalar(ye.y),S.copy(v[ue]).add(_).add(E),He(S.x,S.y,S.z)):He(ye.x,ye.y,h/u*ue)}for(let ue=m-1;ue>=0;ue--){let Ee=ue/m,ye=d*Math.cos(Ee*Math.PI/2),Ne=p*Math.sin(Ee*Math.PI/2)+x;for(let Pe=0,at=P.length;Pe<at;Pe++){let We=H(P[Pe],L[Pe],Ne);He(We.x,We.y,h+ye)}for(let Pe=0,at=C.length;Pe<at;Pe++){let We=C[Pe];G=B[Pe];for(let _t=0,Mt=We.length;_t<Mt;_t++){let Lt=H(We[_t],G[_t],Ne);M?He(Lt.x,Lt.y+v[u-1].y,v[u-1].x+ye):He(Lt.x,Lt.y,h+ye)}}}ne(),de();function ne(){let ue=s.length/3;if(f){let Ee=0,ye=U*Ee;for(let Ne=0;Ne<Z;Ne++){let Pe=ee[Ne];pt(Pe[2]+ye,Pe[1]+ye,Pe[0]+ye)}Ee=u+m*2,ye=U*Ee;for(let Ne=0;Ne<Z;Ne++){let Pe=ee[Ne];pt(Pe[0]+ye,Pe[1]+ye,Pe[2]+ye)}}else{for(let Ee=0;Ee<Z;Ee++){let ye=ee[Ee];pt(ye[2],ye[1],ye[0])}for(let Ee=0;Ee<Z;Ee++){let ye=ee[Ee];pt(ye[0]+U*u,ye[1]+U*u,ye[2]+U*u)}}n.addGroup(ue,s.length/3-ue,0)}function de(){let ue=s.length/3,Ee=0;he(P,Ee),Ee+=P.length;for(let ye=0,Ne=C.length;ye<Ne;ye++){let Pe=C[ye];he(Pe,Ee),Ee+=Pe.length}n.addGroup(ue,s.length/3-ue,1)}function he(ue,Ee){let ye=ue.length;for(;--ye>=0;){let Ne=ye,Pe=ye-1;Pe<0&&(Pe=ue.length-1);for(let at=0,We=u+m*2;at<We;at++){let _t=U*at,Mt=U*(at+1),Lt=Ee+Ne+_t,X=Ee+Pe+_t,cn=Ee+Pe+Mt,xt=Ee+Ne+Mt;Ke(Lt,X,cn,xt)}}}function He(ue,Ee,ye){c.push(ue),c.push(Ee),c.push(ye)}function pt(ue,Ee,ye){mt(ue),mt(Ee),mt(ye);let Ne=s.length/3,Pe=y.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);yt(Pe[0]),yt(Pe[1]),yt(Pe[2])}function Ke(ue,Ee,ye,Ne){mt(ue),mt(Ee),mt(Ne),mt(Ee),mt(ye),mt(Ne);let Pe=s.length/3,at=y.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);yt(at[0]),yt(at[1]),yt(at[3]),yt(at[1]),yt(at[2]),yt(at[3])}function mt(ue){s.push(c[ue*3+0]),s.push(c[ue*3+1]),s.push(c[ue*3+2])}function yt(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sa[s.type]().fromJSON(s)),new i(n,e.options)}},bg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new re(r,o),new re(a,c),new re(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new re(o,1-c),new re(l,1-h),new re(f,1-p),new re(x,1-g)]:[new re(a,1-c),new re(u,1-h),new re(d,1-p),new re(m,1-g)]}};function Sg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gt=class i extends Ot{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new k,f=new re,d=new k,p=new k,x=new k,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let v=n+y*u*s,M=Math.sin(v),b=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*M,h.y=e[E].y,h.z=e[E].x*b,o.push(h.x,h.y,h.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let _=c[3*E+0]*M,S=c[3*E+1],R=c[3*E+0]*b;l.push(_,S,R)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let M=v+y*e.length,b=M,E=M+e.length,_=M+e.length+1,S=M+1;r.push(b,E,S),r.push(_,S,E)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var On=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let v=0;v<l;v++){let M=v*h-r;p.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let v=y+l*g,M=y+l*(g+1),b=y+1+l*(g+1),E=y+1+l*g;d.push(v,M,E),d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gt=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new k,f=new k,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,b=e*Math.cos(M),E=Math.sqrt(e*e-b*b),_=0;g===0&&o===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let R=S/t,T=s+R*r;h.x=-E*Math.cos(T),h.y=b,h.z=E*Math.sin(T),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(R+_,1-v),y.push(l++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=u[g][y+1],M=u[g][y],b=u[g+1][y],E=u[g+1][y+1];(g!==0||o>0)&&d.push(v,M,E),(g!==n-1||c<Math.PI)&&d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jt=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new k,d=new k,p=new k;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,M=(s+1)*x+m;c.push(g,y,M),c.push(y,v,M)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Yn=class i extends Ot{constructor(e=new kr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new re,u=new k,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),g()}function m(v){u=e.getPointAt(v/t,u);let M=o.normals[v],b=o.binormals[v];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,S=Math.sin(_),R=-Math.cos(_);c.x=R*M.x+S*b.x,c.y=R*M.y+S*b.y,c.z=R*M.z+S*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let b=(s+1)*(v-1)+(M-1),E=(s+1)*v+(M-1),_=(s+1)*v+M,S=(s+1)*(v-1)+M;p.push(b,E,S),p.push(E,_,S)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)l.x=v/t,l.y=M/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rd(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var S0={clone:ms,merge:Cn},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Pt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Q().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xe=class extends Pt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ve=class extends xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yr=class extends Pt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lo,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ra=class extends Pt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Pt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ol:r=e,a=2*t-n;break;case zl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ol:o=e,c=2*n-t;break;case zl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+y*o[l+b]+v*o[c+b]+M*o[h+b];return r}},Pa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Ia=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[l+p],m=o[c+p],g=d*f+p*2,y=h[g],v=h[g+1],M=e*f+p*2,b=u[M],E=u[M+1],_=Cg(n,t,y,b,s);r[p]=T0(_,x,v,E,m)}return r}};function T0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ag(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Cg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=T0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Ag(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break;case Bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ym(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ma;var Oi=class extends zn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Tr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";var Ha=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="number";var Na=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Dt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends zn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Tr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w0=new Ba,Fa=class{constructor(e){this.manager=e!==void 0?e:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$r=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ul=new et,Pd=new k,Id=new k,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ul,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ia=new k,sa=new Dt,ci=new k,Jr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ia,sa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ia,sa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new k,Ld=new re,Dd=new re,_n=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Ld,Dd),t.subVectors(Dd,Ld)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wl=class extends Ys{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=is*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Zs=class extends ls{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Xl=class extends Ys{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Kr=class extends ls{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},jr=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ql=class extends Ys{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new ql}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fs=-90,Os=1,Js=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Fs,Os,e,t);s.layers=this.layers,this.add(s);let r=new _n(Fs,Os,e,t);r.layers=this.layers,this.add(r);let o=new _n(Fs,Os,e,t);o.layers=this.layers,this.add(o);let a=new _n(Fs,Os,e,t);a.layers=this.layers,this.add(a);let c=new _n(Fs,Os,e,t);c.layers=this.layers,this.add(c);let l=new _n(Fs,Os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oa=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Su="\\[\\]\\.:\\/",Pg=new RegExp("["+Su+"]","g"),Tu="[^"+Su+"]",Ig="[^"+Su.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Dg=/(WCOD+)?/.source.replace("WCOD",Ig),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),Ug=new RegExp("^"+Lg+Dg+Hg+Ng+"$"),Bg=["material","materials","bones","map"],Yl=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(e){let t=Ug.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Yl;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yS=new Float32Array(1);var Iu=class Iu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Iu.prototype.isMatrix2=!0;var Zl=Iu;function wu(i,e,t,n){let s=Fg(n);switch(t){case hu:return i*e;case Za:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case Gi:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case du:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case Ka:return i*e*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:case tc:return Math.max(i,16)*Math.max(e,8)/4;case ja:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case ao:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case bc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case co:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fg(i){switch(i){case Dn:case au:return{byteLength:1,components:1};case er:case cu:case oi:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case ri:case Xa:case $n:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Z0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,hx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ix=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,Fx=`uniform sampler2D dfgLUT;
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
}`,Ox=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jx=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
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
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform float backgroundBlurriness;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
}`,Z1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define MATCAP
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
}`,ry=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,cy=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,uy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,dy=`#define TOON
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
}`,fy=`#define TOON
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
}`,py=`uniform float size;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,yy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Gg,alphahash_pars_fragment:kg,alphamap_fragment:Vg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:$g,batching_vertex:Jg,begin_vertex:Kg,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:cx,color_vertex:lx,common:ux,defaultnormal_vertex:hx,displacementmap_pars_vertex:dx,displacementmap_vertex:fx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:xx,envmap_fragment:yx,envmap_common_pars_fragment:_x,envmap_pars_fragment:Mx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Lx,envmap_vertex:Ex,fog_vertex:bx,fog_pars_vertex:Sx,fog_fragment:Tx,fog_pars_fragment:wx,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Px,lights_pars_begin:Ix,lights_toon_fragment:Dx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Bx,lights_physical_pars_fragment:Fx,lights_fragment_begin:Ox,lights_fragment_maps:zx,lights_fragment_end:Gx,lightprobes_pars_fragment:kx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:Zx,map_particle_fragment:$x,map_particle_pars_fragment:Jx,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:jx,morphinstance_vertex:Qx,morphcolor_vertex:e1,morphnormal_vertex:t1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:o1,normal_pars_vertex:a1,normal_vertex:c1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:f1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:y1,dithering_pars_fragment:_1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:b1,shadowmap_vertex:S1,shadowmask_pars_fragment:T1,skinbase_vertex:w1,skinning_pars_vertex:R1,skinning_vertex:A1,skinnormal_vertex:C1,specularmap_fragment:P1,specularmap_pars_fragment:I1,tonemapping_fragment:L1,tonemapping_pars_fragment:D1,transmission_fragment:H1,transmission_pars_fragment:N1,uv_pars_fragment:U1,uv_pars_vertex:B1,uv_vertex:F1,worldpos_vertex:O1,background_vert:z1,background_frag:G1,backgroundCube_vert:k1,backgroundCube_frag:V1,cube_vert:W1,cube_frag:X1,depth_vert:q1,depth_frag:Y1,distance_vert:Z1,distance_frag:$1,equirect_vert:J1,equirect_frag:K1,linedashed_vert:j1,linedashed_frag:Q1,meshbasic_vert:ey,meshbasic_frag:ty,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:sy,meshmatcap_frag:ry,meshnormal_vert:oy,meshnormal_frag:ay,meshphong_vert:cy,meshphong_frag:ly,meshphysical_vert:uy,meshphysical_frag:hy,meshtoon_vert:dy,meshtoon_frag:fy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:yy,sprite_frag:_y},Le={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},pi={basic:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Cn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Cn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Q(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Cn([Le.points,Le.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Cn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Cn([Le.common,Le.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Cn([Le.sprite,Le.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Cn([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Cn([Le.lights,Le.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};pi.physical={uniforms:Cn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Ac={r:0,b:0,g:0},My=new et,$0=new nt;$0.set(-1,0,0,0,1,0,0,0,1);function vy(i,e,t,n,s,r){let o=new Q(0),a=s===!0?0:1,c,l,u=null,h=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=e.get(v,M)}return v}function p(y){let v=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let M=d(v);M&&M.isCubeTexture?(l===void 0&&(l=new O(new $t(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ms(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(My.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($0),l.material.toneMapped=bt.getTransfer(M.colorSpace)!==Ft,(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new O(new On(2,2),new Zn({name:"BackgroundMaterial",uniforms:ms(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=bt.getTransfer(M.colorSpace)!==Ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(Ac,bu(i)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,v,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Ey(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,I,A,w,P){let H=!1,U=h(C,w,A,I);r!==U&&(r=U,l(r.object)),H=d(C,w,A,P),H&&p(C,w,A,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(C,I,A,w),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,I,A,w){let P=w.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let U=C.isInstancedMesh===!0?C.id:0,F=H[U];F===void 0&&(F={},H[U]=F);let L=F[A.id];L===void 0&&(L={},F[A.id]=L);let B=L[P];return B===void 0&&(B=f(c()),L[P]=B),B}function f(C){let I=[],A=[],w=[];for(let P=0;P<t;P++)I[P]=0,A[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:w,object:C,attributes:{},index:null}}function d(C,I,A,w){let P=r.attributes,H=I.attributes,U=0,F=A.getAttributes();for(let L in F)if(F[L].location>=0){let G=P[L],q=H[L];if(q===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),G===void 0||G.attribute!==q||q&&G.data!==q.data)return!0;U++}return r.attributesNum!==U||r.index!==w}function p(C,I,A,w){let P={},H=I.attributes,U=0,F=A.getAttributes();for(let L in F)if(F[L].location>=0){let G=H[L];G===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));let q={};q.attribute=G,G&&G.data&&(q.data=G.data),P[L]=q,U++}r.attributes=P,r.attributesNum=U,r.index=w}function x(){let C=r.newAttributes;for(let I=0,A=C.length;I<A;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){let A=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;A[C]=1,w[C]===0&&(i.enableVertexAttribArray(C),w[C]=1),P[C]!==I&&(i.vertexAttribDivisor(C,I),P[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let A=0,w=I.length;A<w;A++)I[A]!==C[A]&&(i.disableVertexAttribArray(A),I[A]=0)}function v(C,I,A,w,P,H,U){U===!0?i.vertexAttribIPointer(C,I,A,P,H):i.vertexAttribPointer(C,I,A,w,P,H)}function M(C,I,A,w){x();let P=w.attributes,H=A.getAttributes(),U=I.defaultAttributeValues;for(let F in H){let L=H[F];if(L.location>=0){let B=P[F];if(B===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),B!==void 0){let G=B.normalized,q=B.itemSize,ee=e.get(B);if(ee===void 0)continue;let Z=ee.buffer,te=ee.type,ne=ee.bytesPerElement,de=te===i.INT||te===i.UNSIGNED_INT||B.gpuType===Xa;if(B.isInterleavedBufferAttribute){let he=B.data,He=he.isInterleavedBuffer===!0?he.stride:he.itemSize,pt=B.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ke=0;Ke<L.locationSize;Ke++)g(L.location+Ke,he.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ke=0;Ke<L.locationSize;Ke++)m(L.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ke=0;Ke<L.locationSize;Ke++)v(L.location+Ke,q/L.locationSize,te,G,He*ne,(pt+q/L.locationSize*Ke)*ne,de)}else{if(B.isInstancedBufferAttribute){for(let he=0;he<L.locationSize;he++)g(L.location+he,B.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let he=0;he<L.locationSize;he++)m(L.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<L.locationSize;he++)v(L.location+he,q/L.locationSize,te,G,q*ne,q/L.locationSize*he*ne,de)}}else if(U!==void 0){let G=U[F];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(L.location,G);break;case 3:i.vertexAttrib3fv(L.location,G);break;case 4:i.vertexAttrib4fv(L.location,G);break;default:i.vertexAttrib1fv(L.location,G)}}}}y()}function b(){R();for(let C in n){let I=n[C];for(let A in I){let w=I[A];for(let P in w){let H=w[P];for(let U in H)u(H[U].object),delete H[U];delete w[P]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let A in I){let w=I[A];for(let P in w){let H=w[P];for(let U in H)u(H[U].object),delete H[U];delete w[P]}}delete n[C.id]}function _(C){for(let I in n){let A=n[I];for(let w in A){let P=A[w];if(P[C.id]===void 0)continue;let H=P[C.id];for(let U in H)u(H[U].object),delete H[U];delete P[C.id]}}}function S(C){for(let I in n){let A=n[I],w=C.isInstancedMesh===!0?C.id:0,P=A[w];if(P!==void 0){for(let H in P){let U=P[H];for(let F in U)u(U[F].object),delete U[F];delete P[H]}delete A[w],Object.keys(A).length===0&&delete n[I]}}}function R(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function by(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Sy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Dn&&_!==$n&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:b,samples:E}}function Ty(i){let e=this,t=null,n=0,s=!1,r=!1,o=new si,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,v=y*4,M=g.clippingState||null;c.value=M,M=u(p,f,v,d);for(let b=0;b!==v;++b)M[b]=t[b];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var fo=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:us});r.uniforms.tEquirect.value=t;let o=new O(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=In),new Js(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},R0=256,wy=3,Ry=20,J0=256,K0=16,Ay=3,Cy=new k,Py=new Q,nr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new O(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Py));let m=new Js(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(R0,_u(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Qs?this._setSize(e.image.length===0?R0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=A0(e,!1,!1),n=Math.log2(e)-wy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=A0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Iy(),this._integrationMaterial=Ly());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/K0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ay)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(J0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function A0(i,e,t){return new fo(i,{minFilter:Ti,generateMipmaps:e,type:oi,colorSpace:wr,depthBuffer:t})}function po(i,e,t){return new Zn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:vn,blending:us,depthTest:!1,depthWrite:!1})}function Iy(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${J0}u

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
	`)}function Ly(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:K0}},`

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
	`)}function Dy(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ry}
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
	`)}function C0(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function P0(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ka||d===Va)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new fo(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ka||d===Va,x=d===ds||d===Qs;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new nr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new nr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===ka?f.mapping=ds:d===Va&&(f.mapping=Qs),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ny(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ns("WebGLRenderer: "+n+" extension not supported."),s}}}function Uy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?Lr:Ir,M=new v(Math.ceil(y/3)*6,1),b=M.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,R=0;S<y;S+=3){let T=_[S+0],C=_[S+1],I=_[S+2];b[R++]=T,b[R++]=C,b[R++]=C,b[R++]=I,b[R++]=I,b[R++]=T}}else{g=m.version;for(let _=0,S=0;_<y;_+=3){let R=_+0,T=_+1,C=_+2;b[S++]=R,b[S++]=T,b[S++]=T,b[S++]=C,b[S++]=C,b[S++]=R}}M.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function By(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Fy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Oy(i,e,t){let n=new WeakMap,s=new qt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*b*4*h),_=new Cr(E,M,b,h);_.type=$n,_.needsUpdate=!0;let S=v*4;for(let T=0;T<h;T++){let C=m[T],I=g[T],A=y[T],w=M*b*4*T;for(let P=0;P<C.count;P++){let H=P*S;d===!0&&(s.fromBufferAttribute(C,P),E[w+H+0]=s.x,E[w+H+1]=s.y,E[w+H+2]=s.z,E[w+H+3]=0),p===!0&&(s.fromBufferAttribute(I,P),E[w+H+4]=s.x,E[w+H+5]=s.y,E[w+H+6]=s.z,E[w+H+7]=0),x===!0&&(s.fromBufferAttribute(A,P),E[w+H+8]=s.x,E[w+H+9]=s.y,E[w+H+10]=s.z,E[w+H+11]=A.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new re(M,b)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zy(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Gy={[eu]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[to]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function ky(i,e,t,n,s,r){let o=new Bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Ot;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));let h=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new O(u,h),d=new jr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,v=[],M=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),c!==null&&c.setSize(b,E);for(let _=0;_<v.length;_++){let S=v[_];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){v=b,M=v.length>0&&v[0].isRenderPass===!0;let E=o.width,_=o.height;v.length>0&&a===null&&(a=new Bn(E,_,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(E,_,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Si(E,_),r===!0&&(l.format=wi,l.type=fs)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<v.length;R++){let T=v[R];T.setSize&&T.setSize(E,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(b,E){if(m||b.toneMapping===di&&v.length===0)return!1;if(y=E,E!==null){let _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=di,!0},this.hasRenderPass=function(){return M},this.end=function(b,E){b.toneMapping=g,m=!0;let _=o,S=a;for(let R=0;R<v.length;R++){let T=v[R];T.enabled!==!1&&(T.render(b,S,_,E),T.needsSwap!==!1&&(_=S,S=S===a?c:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},bt.getTransfer(p)===Ft&&(h.defines.SRGB_TRANSFER="");let R=Gy[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var j0=new Ln,Q0=new Si(1,1),ef=new Br(1),tf=new Cr,nf=new ya,sf=new Ur,I0=[],L0=[],D0=new Float32Array(16),H0=new Float32Array(9),N0=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=I0[s];if(r===void 0&&(r=new Float32Array(s),I0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=L0[e];t===void 0&&(t=new Int32Array(e),L0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;N0.set(n),i.uniformMatrix2fv(this.addr,!1,N0),fn(t,n)}}function Zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;H0.set(n),i.uniformMatrix3fv(this.addr,!1,H0),fn(t,n)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;D0.set(n),i.uniformMatrix4fv(this.addr,!1,D0),fn(t,n)}}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function e_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Lc(i){return i.version===0&&(i.compareFunction=mu,i.needsUpdate=!0),i}function s_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lc(Q0):r=j0,t.setTexture2D(e||r,s)}function r_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nf,s)}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lc(ef):r=sf,t.setTextureCube(e||r,s)}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tf,s)}function c_(i){switch(i){case 5126:return Vy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return $y;case 5124:case 35670:return Jy;case 35667:case 35671:return Ky;case 35668:case 35672:return jy;case 35669:case 35673:return Qy;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(i,e){i.uniform1fv(this.addr,e)}function u_(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function h_(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function d_(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function f_(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p_(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m_(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g_(i,e){i.uniform1iv(this.addr,e)}function x_(i,e){i.uniform2iv(this.addr,e)}function y_(i,e){i.uniform3iv(this.addr,e)}function __(i,e){i.uniform4iv(this.addr,e)}function M_(i,e){i.uniform1uiv(this.addr,e)}function v_(i,e){i.uniform2uiv(this.addr,e)}function E_(i,e){i.uniform3uiv(this.addr,e)}function b_(i,e){i.uniform4uiv(this.addr,e)}function S_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lc(Q0):o=j0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function T_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nf,r[o])}function w_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lc(ef):o=sf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function R_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tf,r[o])}function A_(i){switch(i){case 5126:return l_;case 35664:return u_;case 35665:return h_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return M_;case 36294:return v_;case 36295:return E_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return R_}}var Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function U0(i,e){i.seq.push(e),i.map[e.id]=e}function C_(i,e,t){let n=i.name,s=n.length;for(Lu.lastIndex=0;;){let r=Lu.exec(n),o=Lu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){U0(t,l===void 0?new Hu(a,i,e):new Nu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Uu(a),U0(t,h)),t=h}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);C_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function B0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P_=37297,I_=0;function L_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var F0=new nt;function D_(i){bt._getMatrix(F0,bt.workingColorSpace,i);let e=`mat3( ${F0.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function O0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+L_(i.getShaderSource(e),a)}else return r}function H_(i,e){let t=D_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var N_={[eu]:"Linear",[tu]:"Reinhard",[nu]:"Cineon",[to]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function U_(i,e){let t=N_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new k;function B_(){bt.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function O_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function z0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function G0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(G_,k_)}function k_(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bu(t)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(i){return i.replace(V_,W_)}function W_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function V0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var X_={[Qr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function q_(i){return X_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y_={[Qs]:"ENVMAP_MODE_REFRACTION"};function Z_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[t0]:"ENVMAP_BLENDING_MIX",[n0]:"ENVMAP_BLENDING_ADD"};function J_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function K_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=q_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Z_(t),h=J_(t),f=F_(t),d=O_(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ho).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(x=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?lt.tonemapping_pars_fragment:"",t.toneMapping!==di?U_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,H_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=Bu(o),o=z0(o,t),o=G0(o,t),a=Bu(a),a=z0(a,t),a=G0(a,t),o=k0(o),a=k0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,v=g+m+a,M=B0(s,s.VERTEX_SHADER,y),b=B0(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(b)||"",w=C.trim(),P=I.trim(),H=A.trim(),U=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{let L=O0(s,M,"vertex"),B=O0(s,b,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+w+`
`+L+`
`+B)}else w!==""?je("WebGLProgram: Program Info Log:",w):(P===""||H==="")&&(F=!1);F&&(T.diagnostics={runnable:U,programLog:w,vertexShader:{log:P,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(b),_=new tr(s,p),S=z_(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,P_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var j_=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ou(e),t.set(e,n)),n}},Ou=class{constructor(e){this.id=j_++,this.code=e,this.usedTimes=0}};function Q_(i){return i===Gi||i===ao||i===co}function eM(i,e,t,n,s,r){let o=new Pr,a=new Fu,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,R,T,C,I){let A=T.fog,w=C.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||P,H),F=f[_.type],L=n.precision;_.precision!==null&&(L=n.getMaxPrecision(_.precision),L!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));let B=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,G=B!==void 0?B.length:0,q=0;w.morphAttributes.position!==void 0&&(q=1),w.morphAttributes.normal!==void 0&&(q=2),w.morphAttributes.color!==void 0&&(q=3);let ee,Z,te,ne;if(F){let Ie=pi[F];ee=Ie.vertexShader,Z=Ie.fragmentShader}else{ee=_.vertexShader,Z=_.fragmentShader;let Ie=a.getVertexShaderStage(_),zt=a.getFragmentShaderStage(_);a.update(_,Ie,zt),te=Ie.id,ne=zt.id}let de=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),He=C.isInstancedMesh===!0,pt=C.isBatchedMesh===!0,Ke=!!_.map,mt=!!_.matcap,yt=!!U,ue=yt&&U.isPMREMTexture===!0,Ee=!!_.aoMap,ye=!!_.lightMap,Ne=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,at=!!_.displacementMap,We=!!_.emissiveMap,_t=!!_.metalnessMap,Mt=!!_.roughnessMap,Lt=_.anisotropy>0,X=_.clearcoat>0,cn=_.diffuseRoughness>0,xt=_.dispersion>0,Vt=_.retroreflectivity>0,we=_.iridescence>0,sn=_.sheen>0,$e=_.transmission>0,tt=Lt&&!!_.anisotropyMap,z=X&&!!_.clearcoatMap,D=X&&!!_.clearcoatNormalMap,K=X&&!!_.clearcoatRoughnessMap,fe=cn&&!!_.diffuseRoughnessMap,le=we&&!!_.iridescenceMap,_e=we&&!!_.iridescenceThicknessMap,Re=sn&&!!_.sheenColorMap,oe=sn&&!!_.sheenRoughnessMap,ae=!!_.specularMap,be=!!_.specularColorMap,V=!!_.specularIntensityMap,ce=$e&&!!_.transmissionMap,se=$e&&!!_.thicknessMap,Se=!!_.gradientMap,ge=!!_.alphaMap,Me=_.alphaTest>0,Xe=!!_.alphaHash,dt=!!_.extensions,me=di;_.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(me=i.toneMapping);let Ze=ue?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ht={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:ee,fragmentShader:Z,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:pt,batchingColor:pt&&C._colorsTexture!==null,instancing:He,instancingColor:He&&C.instanceColor!==null,instancingMorph:He&&C.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ke,matcap:mt,envMap:yt,envMapMode:yt&&U.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ze.length-1:null,envMapSize:ue?Ze[0].width:null,aoMap:Ee,lightMap:ye,bumpMap:Ne,normalMap:Pe,displacementMap:at,emissiveMap:We,normalMapObjectSpace:Pe&&_.normalMapType===r0,normalMapTangentSpace:Pe&&_.normalMapType===lo,packedNormalMap:Pe&&_.normalMapType===lo&&Q_(_.normalMap.format),metalnessMap:_t,roughnessMap:Mt,anisotropy:Lt,anisotropyMap:tt,clearcoat:X,clearcoatMap:z,clearcoatNormalMap:D,clearcoatRoughnessMap:K,diffuseRoughness:cn,diffuseRoughnessMap:fe,dispersion:xt,retroreflection:Vt,iridescence:we,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:sn,sheenColorMap:Re,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:be,specularIntensityMap:V,transmission:$e,transmissionMap:ce,thicknessMap:se,gradientMap:Se,opaque:_.transparent===!1&&_.blending===js&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:Me,alphaHash:Xe,combine:_.combine,mapUv:Ke&&d(_.map.channel),aoMapUv:Ee&&d(_.aoMap.channel),lightMapUv:ye&&d(_.lightMap.channel),bumpMapUv:Ne&&d(_.bumpMap.channel),normalMapUv:Pe&&d(_.normalMap.channel),displacementMapUv:at&&d(_.displacementMap.channel),emissiveMapUv:We&&d(_.emissiveMap.channel),metalnessMapUv:_t&&d(_.metalnessMap.channel),roughnessMapUv:Mt&&d(_.roughnessMap.channel),anisotropyMapUv:tt&&d(_.anisotropyMap.channel),clearcoatMapUv:z&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:D&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(_.sheenRoughnessMap.channel),specularMapUv:ae&&d(_.specularMap.channel),specularColorMapUv:be&&d(_.specularColorMap.channel),specularIntensityMapUv:V&&d(_.specularIntensityMap.channel),transmissionMapUv:ce&&d(_.transmissionMap.channel),thicknessMapUv:se&&d(_.thicknessMap.channel),alphaMapUv:ge&&d(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Pe||Lt),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!w.attributes.uv&&(Ke||ge),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Ke&&_.map.isVideoTexture===!0&&bt.getTransfer(_.map.colorSpace)===Ft,decodeVideoTextureEmissive:We&&_.emissiveMap.isVideoTexture===!0&&bt.getTransfer(_.emissiveMap.colorSpace)===Ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ut,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:dt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&_.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=f[_.type],R;if(S){let T=pi[S];R=S0.clone(T.uniforms)}else R=_.uniforms;return R}function v(_,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new K_(i,S,_,s),l.push(R),u.set(S,R)),R}function M(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:E}}function tM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function W0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function X0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function c(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(f,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function l(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||nM),n.length>1&&n.sort(d||W0),s.length>1&&s.sort(d||W0)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function iM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new X0,i.set(n,[o])):s>=r.length?(o=new X0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Q};break;case"SpotLight":t={position:new k,direction:new k,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":t={color:new Q,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function rM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var oM=0;function aM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cM(i){let e=new sM,t=rM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new et,o=new et;function a(l){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,M=0,b=0,E=0,_=0,S=0,R=0,T=0;l.sort(aM);for(let I=0,A=l.length;I<A;I++){let w=l[I],P=w.color,H=w.intensity,U=w.distance,F=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Gi?F=w.shadow.map.texture:F=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=P.r*H,h+=P.g*H,f+=P.b*H;else if(w.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(w.sh.coefficients[L],H);T++}else if(w.isSunLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=F;let q=B.getViewportCount();for(let ee=0;ee<q;ee++)n.sunShadowMatrix[x+ee]=B.getMatrix(ee),n.sunShadowCascade[x+ee]=B._cascadeData[ee];x+=q,p++}n.sun[d]=L,d++}else if(w.isDirectionalLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=w.shadow.matrix,b++}n.directional[m]=L,m++}else if(w.isSpotLight){let L=e.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(P).multiplyScalar(H),L.distance=U,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,n.spot[y]=L;let B=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,B.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[y]=B.matrix,w.castShadow){let G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=F,_++}y++}else if(w.isRectAreaLight){let L=e.get(w);L.color.copy(P).multiplyScalar(H),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),n.rectArea[v]=L,v++}else if(w.isPointLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){let B=w.shadow,G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=L,g++}else if(w.isHemisphereLight){let L=e.get(w);L.skyColor.copy(w.color).multiplyScalar(H),L.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[M]=L,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==v||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=v,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=T,n.version=oM++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let M=l[y];if(M.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function q0(i){let e=new cM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function lM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new q0(i),e.set(s,[a])):r>=o.length?(a=new q0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hM=`uniform sampler2D shadow_pass;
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
}`,dM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],fM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Y0=new et,uo=new k,Du=new k;function pM(i,e,t){let n=new Ui,s=new re,r=new re,o=new qt,a=new Ra,c=new Aa,l={},u=t.maxTextureSize,h={[hi]:vn,[vn]:hi,[Ut]:Ut},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:uM,fragmentShader:hM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new O(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let g=this.type;this.render=function(E,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ud&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(us),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=g!==this.type;A&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(P=>P.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,P=E.length;w<P;w++){let H=E[w],U=H.shadow;if(U===void 0){je("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let F=U.getFrameExtents();s.multiply(F),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,U.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=L,U.map===null||A===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ks){if(H.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Bn(s.x,s.y,{format:Gi,type:oi,minFilter:In,magFilter:In,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new Si(s.x,s.y,$n),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=bi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=xn,U.map.depthTexture.magFilter=xn}else H.isPointLight?(U.map=new fo(s.x),U.map.depthTexture=new Br(s.x,ri)):(U.map=new Bn(s.x,s.y),U.map.depthTexture=new Si(s.x,s.y,ri)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=bi,this.type===Qr?(U.map.depthTexture.compareFunction=L?pu:fu,U.map.depthTexture.minFilter=In,U.map.depthTexture.magFilter=In):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=xn,U.map.depthTexture.magFilter=xn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let B=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,S);let G=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let q=0;q<B;q++){let ee=U.getCamera(q);if(H.isPointLight){let Z=U.camera,te=U.matrix,ne=H.distance||Z.far;ne!==Z.far&&(Z.far=ne,Z.updateProjectionMatrix()),uo.setFromMatrixPosition(H.matrixWorld),Z.position.copy(uo),Du.copy(Z.position),Du.add(dM[q]),Z.up.copy(fM[q]),Z.lookAt(Du),Z.updateMatrixWorld(),te.makeTranslation(-uo.x,-uo.y,-uo.z),Y0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Y0,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,q),i.clear();else{q===0&&(i.setRenderTarget(U.map),i.clear());let Z=U.getViewport(q);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}n=U.getFrustum(q),M(_,S,ee,H,G,this.type)}U.isPointLightShadow!==!0&&this.type===Ks&&y(U,S),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,C)};function y(E,_){let S=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Bn(s.x,s.y,{format:Gi,type:oi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,S,d,x,null)}function v(E,_,S,R){let T=null,C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=T.uuid,A=_.uuid,w=l[I];w===void 0&&(w={},l[I]=w);let P=w[A];P===void 0&&(P=T.clone(),w[A]=P,_.addEventListener("dispose",b)),T=P}if(T.visible=_.visible,T.wireframe=_.wireframe,R===Ks?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:h[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=S}return T}function M(E,_,S,R,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let w=e.update(E),P=E.material;if(Array.isArray(P)){let H=w.groups;for(let U=0,F=H.length;U<F;U++){let L=H[U],B=P[L.materialIndex];if(B&&B.visible){let G=v(E,B,R,C);E.onBeforeShadow(i,E,_,S,w,G,L),i.renderBufferDirect(S,null,w,G,E,L),E.onAfterShadow(i,E,_,S,w,G,L)}}}else if(P.visible){let H=v(E,P,R,C);E.onBeforeShadow(i,E,_,S,w,H,null),i.renderBufferDirect(S,null,w,H,E,null),E.onAfterShadow(i,E,_,S,w,H,null)}}let A=E.children;for(let w=0,P=A.length;w<P;w++)M(A[w],_,S,R,T,C)}function b(E){E.target.removeEventListener("dispose",b);for(let S in l){let R=l[S],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function mM(i,e){function t(){let V=!1,ce=new qt,se=null,Se=new qt(0,0,0,0);return{setMask:function(ge){se!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),se=ge)},setLocked:function(ge){V=ge},setClear:function(ge,Me,Xe,dt,me){me===!0&&(ge*=dt,Me*=dt,Xe*=dt),ce.set(ge,Me,Xe,dt),Se.equals(ce)===!1&&(i.clearColor(ge,Me,Xe,dt),Se.copy(ce))},reset:function(){V=!1,se=null,Se.set(-1,0,0,0)}}}function n(){let V=!1,ce=!1,se=null,Se=null,ge=null;return{setReversed:function(Me){if(ce!==Me){let Xe=e.get("EXT_clip_control");Me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ce=Me;let dt=ge;ge=null,this.setClear(dt)}},getReversed:function(){return ce},setTest:function(Me){Me?he(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Me){se!==Me&&!V&&(i.depthMask(Me),se=Me)},setFunc:function(Me){if(ce&&(Me=g0[Me]),Se!==Me){switch(Me){case aa:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Me}},setLocked:function(Me){V=Me},setClear:function(Me){ge!==Me&&(ge=Me,ce&&(Me=1-Me),i.clearDepth(Me))},reset:function(){V=!1,se=null,Se=null,ge=null,ce=!1}}}function s(){let V=!1,ce=null,se=null,Se=null,ge=null,Me=null,Xe=null,dt=null,me=null;return{setTest:function(Ze){V||(Ze?he(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Ze){ce!==Ze&&!V&&(i.stencilMask(Ze),ce=Ze)},setFunc:function(Ze,ht,Ie){(se!==Ze||Se!==ht||ge!==Ie)&&(i.stencilFunc(Ze,ht,Ie),se=Ze,Se=ht,ge=Ie)},setOp:function(Ze,ht,Ie){(Me!==Ze||Xe!==ht||dt!==Ie)&&(i.stencilOp(Ze,ht,Ie),Me=Ze,Xe=ht,dt=Ie)},setLocked:function(Ze){V=Ze},setClear:function(Ze){me!==Ze&&(i.clearStencil(Ze),me=Ze)},reset:function(){V=!1,ce=null,se=null,Se=null,ge=null,Me=null,Xe=null,dt=null,me=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,b=null,E=null,_=null,S=new Q(0,0,0),R=0,T=!1,C=null,I=null,A=null,w=null,P=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,F=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=F>=1):L.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=F>=2);let B=null,G={},q=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Z=new qt().fromArray(q),te=new qt().fromArray(ee);function ne(V,ce,se,Se){let ge=new Uint8Array(4),Me=i.createTexture();i.bindTexture(V,Me),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<se;Xe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ce+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return Me}let de={};de[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Gs),Ne(!1),Pe($l),he(i.CULL_FACE),Ee(us);function he(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function He(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function pt(V,ce){return f[V]!==ce?(i.bindFramebuffer(V,ce),f[V]=ce,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ce),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ke(V,ce){let se=p,Se=!1;if(V){se=d.get(ce),se===void 0&&(se=[],d.set(ce,se));let ge=V.textures;if(se.length!==ge.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Xe=ge.length;Me<Xe;Me++)se[Me]=i.COLOR_ATTACHMENT0+Me;se.length=ge.length,Se=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Se=!0);Se&&i.drawBuffers(se)}function mt(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let yt={[hs]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};yt[zd]=i.MIN,yt[Gd]=i.MAX;let ue={[kd]:i.ZERO,[Vd]:i.ONE,[Wd]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[e0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(V,ce,se,Se,ge,Me,Xe,dt,me,Ze){if(V===us){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),V!==Bd){if(V!==g||Ze!==T){if((y!==hs||b!==hs)&&(i.blendEquation(i.FUNC_ADD),y=hs,b=hs),Ze)switch(V){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",V);break}else switch(V){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",V);break}v=null,M=null,E=null,_=null,S.set(0,0,0),R=0,g=V,T=Ze}return}ge=ge||ce,Me=Me||se,Xe=Xe||Se,(ce!==y||ge!==b)&&(i.blendEquationSeparate(yt[ce],yt[ge]),y=ce,b=ge),(se!==v||Se!==M||Me!==E||Xe!==_)&&(i.blendFuncSeparate(ue[se],ue[Se],ue[Me],ue[Xe]),v=se,M=Se,E=Me,_=Xe),(dt.equals(S)===!1||me!==R)&&(i.blendColor(dt.r,dt.g,dt.b,me),S.copy(dt),R=me),g=V,T=!1}function ye(V,ce){V.side===Ut?He(i.CULL_FACE):he(i.CULL_FACE);let se=V.side===vn;ce&&(se=!se),Ne(se),V.blending===js&&V.transparent===!1?Ee(us):Ee(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Se=V.stencilWrite;a.setTest(Se),Se&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),We(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(V){C!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),C=V)}function Pe(V){V!==Hd?(he(i.CULL_FACE),V!==I&&(V===$l?i.cullFace(i.BACK):V===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),I=V}function at(V){V!==A&&(U&&i.lineWidth(V),A=V)}function We(V,ce,se){V?(he(i.POLYGON_OFFSET_FILL),(w!==ce||P!==se)&&(w=ce,P=se,o.getReversed()&&(ce=-ce,se=-se),i.polygonOffset(ce,se))):He(i.POLYGON_OFFSET_FILL)}function _t(V){V?he(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function Mt(V){V===void 0&&(V=i.TEXTURE0+H-1),B!==V&&(i.activeTexture(V),B=V)}function Lt(V,ce,se){se===void 0&&(B===null?se=i.TEXTURE0+H-1:se=B);let Se=G[se];Se===void 0&&(Se={type:void 0,texture:void 0},G[se]=Se),(Se.type!==V||Se.texture!==ce)&&(B!==se&&(i.activeTexture(se),B=se),i.bindTexture(V,ce||de[V]),Se.type=V,Se.texture=ce)}function X(){let V=G[B];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function we(){try{i.texSubImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function sn(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function tt(){try{i.texStorage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function z(){try{i.texStorage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function D(){try{i.texImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function K(){try{i.texImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function fe(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function le(V,ce){h[V]!==ce&&(i.pixelStorei(V,ce),h[V]=ce)}function _e(V){Z.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Z.copy(V))}function Re(V){te.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),te.copy(V))}function oe(V,ce){let se=l.get(ce);se===void 0&&(se=new WeakMap,l.set(ce,se));let Se=se.get(V);Se===void 0&&(Se=i.getUniformBlockIndex(ce,V.name),i.uniformBlockBinding(ce,Se,Se),se.set(V,Se))}function ae(V,ce,se){let ge=l.get(ce).get(V);c[ge]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,se),c[ge]=se)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,G={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,b=null,E=null,_=null,S=new Q(0,0,0),R=0,T=!1,C=null,I=null,A=null,w=null,P=null,Z.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:He,bindFramebuffer:pt,drawBuffers:Ke,useProgram:mt,setBlending:Ee,setMaterial:ye,setFlipSided:Ne,setCullFace:Pe,setLineWidth:at,setPolygonOffset:We,setScissorTest:_t,activeTexture:Mt,bindTexture:Lt,unbindTexture:X,compressedTexImage2D:cn,compressedTexImage3D:xt,texImage2D:D,texImage3D:K,pixelStorei:le,getParameter:fe,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:tt,texStorage3D:z,texSubImage2D:Vt,texSubImage3D:we,compressedTexSubImage2D:sn,compressedTexSubImage3D:$e,scissor:_e,viewport:Re,reset:be}}function gM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(z=>p.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,D){return m?new OffscreenCanvas(z,D):Ar("canvas")}function y(z,D,K){let fe=1,le=tt(z);if((le.width>K||le.height>K)&&(fe=K/Math.max(le.width,le.height)),fe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let _e=Math.floor(fe*le.width),Re=Math.floor(fe*le.height);f===void 0&&(f=g(_e,Re));let oe=D?g(_e,Re):f;return oe.width=_e,oe.height=Re,oe.getContext("2d").drawImage(z,0,0,_e,Re),je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+Re+")."),oe}else return"data"in z&&je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),z;return z}function v(z){return z.generateMipmaps}function M(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(z,D,K,fe,le,_e=!1){if(z!==null){if(i[z]!==void 0)return i[z];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Re;fe&&(Re=e.get("EXT_texture_norm16"),Re||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=D;if(D===i.RED&&(K===i.FLOAT&&(oe=i.R32F),K===i.HALF_FLOAT&&(oe=i.R16F),K===i.UNSIGNED_BYTE&&(oe=i.R8),K===i.UNSIGNED_SHORT&&Re&&(oe=Re.R16_EXT),K===i.SHORT&&Re&&(oe=Re.R16_SNORM_EXT)),D===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.R8UI),K===i.UNSIGNED_SHORT&&(oe=i.R16UI),K===i.UNSIGNED_INT&&(oe=i.R32UI),K===i.BYTE&&(oe=i.R8I),K===i.SHORT&&(oe=i.R16I),K===i.INT&&(oe=i.R32I)),D===i.RG&&(K===i.FLOAT&&(oe=i.RG32F),K===i.HALF_FLOAT&&(oe=i.RG16F),K===i.UNSIGNED_BYTE&&(oe=i.RG8),K===i.UNSIGNED_SHORT&&Re&&(oe=Re.RG16_EXT),K===i.SHORT&&Re&&(oe=Re.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RG8UI),K===i.UNSIGNED_SHORT&&(oe=i.RG16UI),K===i.UNSIGNED_INT&&(oe=i.RG32UI),K===i.BYTE&&(oe=i.RG8I),K===i.SHORT&&(oe=i.RG16I),K===i.INT&&(oe=i.RG32I)),D===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),K===i.UNSIGNED_INT&&(oe=i.RGB32UI),K===i.BYTE&&(oe=i.RGB8I),K===i.SHORT&&(oe=i.RGB16I),K===i.INT&&(oe=i.RGB32I)),D===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),K===i.UNSIGNED_INT&&(oe=i.RGBA32UI),K===i.BYTE&&(oe=i.RGBA8I),K===i.SHORT&&(oe=i.RGBA16I),K===i.INT&&(oe=i.RGBA32I)),D===i.RGB&&(K===i.UNSIGNED_SHORT&&Re&&(oe=Re.RGB16_EXT),K===i.SHORT&&Re&&(oe=Re.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),D===i.RGBA){let ae=_e?Rr:bt.getTransfer(le);K===i.FLOAT&&(oe=i.RGBA32F),K===i.HALF_FLOAT&&(oe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(oe=ae===Ft?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Re&&(oe=Re.RGBA16_EXT),K===i.SHORT&&Re&&(oe=Re.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(z,D){let K;return z?D===null||D===ri||D===fs?K=i.DEPTH24_STENCIL8:D===$n?K=i.DEPTH32F_STENCIL8:D===er&&(K=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ri||D===fs?K=i.DEPTH_COMPONENT24:D===$n?K=i.DEPTH_COMPONENT32F:D===er&&(K=i.DEPTH_COMPONENT16),K}function S(z,D){return v(z)===!0||z.isFramebufferTexture&&z.minFilter!==xn&&z.minFilter!==In?Math.log2(Math.max(D.width,D.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?D.mipmaps.length:1}function R(z){let D=new WeakRef(z);n.get(z).__ref=D,p.add(D),x.register(z,D,D)}function T(z){let D=n.get(z).__ref;D!==void 0&&(p.delete(D),x.unregister(D))}function C(z){A(z.target)}function I(z){w(z.target)}function A(z){z.removeEventListener("dispose",C),T(z),H(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&h.delete(z)}function w(z){z.removeEventListener("dispose",I),T(z),F(z)}function P(){for(let z of p){let D=z.deref();D!==void 0&&(D.isRenderTarget===!0?w(D):A(D))}p.clear(),h.clear()}function H(z){let D=n.get(z);if(D.__webglInit===void 0)return;let K=z.source,fe=d.get(K);if(fe){let le=fe[D.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(z),Object.keys(fe).length===0&&d.delete(K)}n.remove(z)}function U(z){let D=n.get(z);i.deleteTexture(D.__webglTexture);let K=z.source,fe=d.get(K);delete fe[D.__cacheKey],o.memory.textures--}function F(z){let D=n.get(z);D.__depthDisposeCallback&&D.__depthDisposeCallback();let K=z.depthTexture;if(K&&K.renderTarget===z&&A(K),z.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(D.__webglFramebuffer[le]))for(let _e=0;_e<D.__webglFramebuffer[le].length;_e++)i.deleteFramebuffer(D.__webglFramebuffer[le][_e]);else i.deleteFramebuffer(D.__webglFramebuffer[le]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[le])}else{if(Array.isArray(D.__webglFramebuffer))for(let le=0;le<D.__webglFramebuffer.length;le++)i.deleteFramebuffer(D.__webglFramebuffer[le]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let le=0;le<D.__webglColorRenderbuffer.length;le++)D.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[le]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let fe=z.textures;for(let le=0,_e=fe.length;le<_e;le++){let Re=n.get(fe[le]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(fe[le])}n.remove(z)}let L=0;function B(){L=0}function G(){return L}function q(z){L=z}function ee(){let z=L;return z>=s.maxTextures&&je("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,z}function Z(z){let D=[];return D.push(z.wrapS),D.push(z.wrapT),D.push(z.wrapR||0),D.push(z.magFilter),D.push(z.minFilter),D.push(z.anisotropy),D.push(z.internalFormat),D.push(z.format),D.push(z.type),D.push(z.generateMipmaps),D.push(z.mipmapsAutoUpdate),D.push(z.premultiplyAlpha),D.push(z.flipY),D.push(z.unpackAlignment),D.push(z.colorSpace),D.join()}function te(z,D){let K=n.get(z);if(z.isVideoTexture&&sn(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){let fe=z.image;if(fe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(K,z,D);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+D)}function ne(z,D){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){ye(K,z,D);return}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+D)}function de(z,D){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){ye(K,z,D);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+D)}function he(z,D){let K=n.get(z);if(z.version>0&&K.__version!==z.version){Ne(K,z,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+D)}let He={[Xn]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},pt={[xn]:i.NEAREST,[i0]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Ke={[a0]:i.NEVER,[mu]:i.ALWAYS,[c0]:i.LESS,[fu]:i.LEQUAL,[l0]:i.EQUAL,[pu]:i.GEQUAL,[u0]:i.GREATER,[h0]:i.NOTEQUAL};function mt(z,D){if(D.type===$n&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===In||D.magFilter===Wa||D.magFilter===no||D.magFilter===Ti||D.minFilter===In||D.minFilter===Wa||D.minFilter===no||D.minFilter===Ti)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,He[D.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,He[D.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,He[D.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,pt[D.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,pt[D.minFilter]),D.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Ke[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===xn||D.minFilter!==no&&D.minFilter!==Ti||D.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function yt(z,D){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,D.addEventListener("dispose",C),R(D));let fe=D.source,le=d.get(fe);le===void 0&&(le={},d.set(fe,le));let _e=Z(D);if(_e!==z.__cacheKey){le[_e]===void 0&&(le[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[_e].usedTimes++;let Re=le[z.__cacheKey];Re!==void 0&&(le[z.__cacheKey].usedTimes--,Re.usedTimes===0&&U(D)),z.__cacheKey=_e,z.__webglTexture=le[_e].texture}return K}function ue(z,D,K){return Math.floor(Math.floor(z/K)/D)}function Ee(z,D,K,fe){let _e=z.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,K,fe,D.data);else{_e.sort((V,ce)=>V.start-ce.start);let Re=0;for(let V=1;V<_e.length;V++){let ce=_e[Re],se=_e[V],Se=ce.start+ce.count,ge=ue(se.start,D.width,4),Me=ue(ce.start,D.width,4);se.start<=Se+1&&ge===Me&&ue(se.start+se.count-1,D.width,4)===ge?ce.count=Math.max(ce.count,se.start+se.count-ce.start):(++Re,_e[Re]=se)}_e.length=Re+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let V=0,ce=_e.length;V<ce;V++){let se=_e[V],Se=Math.floor(se.start/4),ge=Math.ceil(se.count/4),Me=Se%D.width,Xe=Math.floor(Se/D.width),dt=ge,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Me,Xe,dt,me,K,fe,D.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function ye(z,D,K){let fe=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(fe=i.TEXTURE_3D);let le=yt(z,D),_e=D.source;t.bindTexture(fe,z.__webglTexture,i.TEXTURE0+K);let Re=n.get(_e);if(_e.version!==Re.__version||le===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let me=bt.getPrimaries(bt.workingColorSpace),Ze=D.colorSpace===Jn?null:bt.getPrimaries(D.colorSpace),ht=D.colorSpace===Jn||me===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let ae=y(D.image,!1,s.maxTextureSize);ae=$e(D,ae);let be=r.convert(D.format,D.colorSpace),V=r.convert(D.type),ce=E(D.internalFormat,be,V,D.normalized,D.colorSpace,D.isVideoTexture);mt(fe,D);let se,Se=D.mipmaps,ge=D.isVideoTexture!==!0,Me=Re.__version===void 0||le===!0,Xe=_e.dataReady,dt=S(D,ae);if(D.isDepthTexture)ce=_(D.format===wi,D.type),Me&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,be,V,null));else if(D.isDataTexture)if(Se.length>0){ge&&Me&&t.texStorage2D(i.TEXTURE_2D,dt,ce,Se[0].width,Se[0].height);for(let me=0,Ze=Se.length;me<Ze;me++)se=Se[me],ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,be,V,se.data):t.texImage2D(i.TEXTURE_2D,me,ce,se.width,se.height,0,be,V,se.data);D.generateMipmaps=!1}else ge?(Me&&t.texStorage2D(i.TEXTURE_2D,dt,ce,ae.width,ae.height),Xe&&Ee(D,ae,be,V)):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,be,V,ae.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){ge&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,ce,Se[0].width,Se[0].height,ae.depth);for(let me=0,Ze=Se.length;me<Ze;me++)if(se=Se[me],D.format!==ai)if(be!==null)if(ge){if(Xe)if(D.layerUpdates.size>0){let ht=wu(se.width,se.height,D.format,D.type);for(let Ie of D.layerUpdates){let zt=se.data.subarray(Ie*ht/se.data.BYTES_PER_ELEMENT,(Ie+1)*ht/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ie,se.width,se.height,1,be,zt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,be,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ce,se.width,se.height,ae.depth,0,se.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,be,V,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ce,se.width,se.height,ae.depth,0,be,V,se.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{ge&&Me&&t.texStorage2D(i.TEXTURE_2D,dt,ce,Se[0].width,Se[0].height);for(let me=0,Ze=Se.length;me<Ze;me++)se=Se[me],D.format!==ai?be!==null?ge?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,be,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ce,se.width,se.height,0,se.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,be,V,se.data):t.texImage2D(i.TEXTURE_2D,me,ce,se.width,se.height,0,be,V,se.data)}else if(D.isDataArrayTexture)if(ge){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,ce,ae.width,ae.height,ae.depth),Xe)if(D.layerUpdates.size>0){let me=wu(ae.width,ae.height,D.format,D.type);for(let Ze of D.layerUpdates){let ht=ae.data.subarray(Ze*me/ae.data.BYTES_PER_ELEMENT,(Ze+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ae.width,ae.height,1,be,V,ht)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,V,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,be,V,ae.data);else if(D.isData3DTexture)ge?(Me&&t.texStorage3D(i.TEXTURE_3D,dt,ce,ae.width,ae.height,ae.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,V,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,be,V,ae.data);else if(D.isFramebufferTexture){if(Me)if(ge)t.texStorage2D(i.TEXTURE_2D,dt,ce,ae.width,ae.height);else{let me=ae.width,Ze=ae.height;for(let ht=0;ht<dt;ht++)t.texImage2D(i.TEXTURE_2D,ht,ce,me,Ze,0,be,V,null),me>>=1,Ze>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ae.parentNode!==me){me.appendChild(ae),h.add(D),me.onpaint=Ze=>{let ht=Ze.changedElements;for(let Ie of h)ht.includes(Ie.image)&&(Ie.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let ht=i.RGBA,Ie=i.RGBA,zt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ht,Ie,zt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ge&&Me){let me=tt(Se[0]);t.texStorage2D(i.TEXTURE_2D,dt,ce,me.width,me.height)}for(let me=0,Ze=Se.length;me<Ze;me++)se=Se[me],ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be,V,se):t.texImage2D(i.TEXTURE_2D,me,ce,be,V,se);D.generateMipmaps=!1}else if(ge){if(Me){let me=tt(ae);t.texStorage2D(i.TEXTURE_2D,dt,ce,me.width,me.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,V,ae)}else t.texImage2D(i.TEXTURE_2D,0,ce,be,V,ae);v(D)&&D.mipmapsAutoUpdate===!0&&M(fe),Re.__version=_e.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function Ne(z,D,K){if(D.image.length!==6)return;let fe=yt(z,D),le=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+K);let _e=n.get(le);if(le.version!==_e.__version||fe===!0){t.activeTexture(i.TEXTURE0+K);let Re=bt.getPrimaries(bt.workingColorSpace),oe=D.colorSpace===Jn?null:bt.getPrimaries(D.colorSpace),ae=D.colorSpace===Jn||Re===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let be=D.isCompressedTexture||D.image[0].isCompressedTexture,V=D.image[0]&&D.image[0].isDataTexture,ce=[];for(let Ie=0;Ie<6;Ie++)!be&&!V?ce[Ie]=y(D.image[Ie],!0,s.maxCubemapSize):ce[Ie]=V?D.image[Ie].image:D.image[Ie],ce[Ie]=$e(D,ce[Ie]);let se=ce[0],Se=r.convert(D.format,D.colorSpace),ge=r.convert(D.type),Me=E(D.internalFormat,Se,ge,D.normalized,D.colorSpace),Xe=D.isVideoTexture!==!0,dt=_e.__version===void 0||fe===!0,me=le.dataReady,Ze=S(D,se);mt(i.TEXTURE_CUBE_MAP,D);let ht;if(D.isDepthTexture){if(Me=_(D.format===wi,D.type),dt)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,se.width,se.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Me,se.width,se.height,0,Se,ge,null)}else if(be){Xe&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Me,se.width,se.height);for(let Ie=0;Ie<6;Ie++){ht=ce[Ie].mipmaps;for(let zt=0;zt<ht.length;zt++){let pn=ht[zt];D.format!==ai?Se!==null?Xe?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,0,0,pn.width,pn.height,Se,pn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,Me,pn.width,pn.height,0,pn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,0,0,pn.width,pn.height,Se,ge,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt,Me,pn.width,pn.height,0,Se,ge,pn.data)}}}else{if(ht=D.mipmaps,Xe&&dt){ht.length>0&&Ze++;let Ie=tt(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Me,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(V){Xe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ce[Ie].width,ce[Ie].height,Se,ge,ce[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Me,ce[Ie].width,ce[Ie].height,0,Se,ge,ce[Ie].data);for(let zt=0;zt<ht.length;zt++){let Ri=ht[zt].image[Ie].image;Xe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,0,0,Ri.width,Ri.height,Se,ge,Ri.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,Me,Ri.width,Ri.height,0,Se,ge,Ri.data)}}else{Xe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Se,ge,ce[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Me,Se,ge,ce[Ie]);for(let zt=0;zt<ht.length;zt++){let pn=ht[zt];Xe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,0,0,Se,ge,pn.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,zt+1,Me,Se,ge,pn.image[Ie])}}}v(D)&&D.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=le.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function Pe(z,D,K,fe,le,_e){let Re=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),ae=E(K.internalFormat,Re,oe,K.normalized,K.colorSpace),be=n.get(D),V=n.get(K);if(V.__renderTarget=D,!be.__hasExternalTextures){let ce=Math.max(1,D.width>>_e),se=Math.max(1,D.height>>_e);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,ae,ce,se,D.depth,0,Re,oe,null):t.texImage2D(le,_e,ae,ce,se,0,Re,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),we(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,le,V.__webglTexture,0,Vt(D)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,le,V.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(z,D,K){if(i.bindRenderbuffer(i.RENDERBUFFER,z),D.depthBuffer){let fe=D.depthTexture,le=fe&&fe.isDepthTexture?fe.type:null,_e=_(D.stencilBuffer,le),Re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(D),_e,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(D),_e,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,_e,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,z)}else{let fe=D.textures;for(let le=0;le<fe.length;le++){let _e=fe[le],Re=r.convert(_e.format,_e.colorSpace),oe=r.convert(_e.type),ae=E(_e.internalFormat,Re,oe,_e.normalized,_e.colorSpace);we(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(D),ae,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(D),ae,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ae,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(z,D,K){let fe=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(D.depthTexture);le.__renderTarget=D;let _e=fe?D.depthTexture.image[0]:D.depthTexture.image;(!le.__webglTexture||_e.width!==D.width||_e.height!==D.height)&&(_e.width=D.width,_e.height=D.height,D.depthTexture.needsUpdate=!0),fe?he(D.depthTexture,0):te(D.depthTexture,0);let Re=le.__webglTexture,oe=Vt(D),ae=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,be=D.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===bi)we(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ae,Re,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,be,ae,Re,0);else if(D.depthTexture.format===wi)we(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ae,Re,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,be,ae,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(z){let D=n.get(z),K=z.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==z.depthTexture){let fe=z.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),fe){let le=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,fe.removeEventListener("dispose",le)};fe.addEventListener("dispose",le),D.__depthDisposeCallback=le}D.__boundDepthTexture=fe}if(z.depthTexture&&!D.__autoAllocateDepthBuffer)if(K)for(let fe=0;fe<6;fe++)We(D.__webglFramebuffer[fe],z,fe);else z.texture.mipmaps.length>0?We(D.__webglFramebuffer[0],z,0):We(D.__webglFramebuffer,z,0);else if(K){D.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[fe]),D.__webglDepthbuffer[fe]===void 0)D.__webglDepthbuffer[fe]=i.createRenderbuffer(),at(D.__webglDepthbuffer[fe],z,!1);else{let le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=D.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),at(D.__webglDepthbuffer,z,!1);else{let le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(z,D,K){let fe=n.get(z);D!==void 0&&Pe(fe.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&_t(z)}function Lt(z){let D=z.texture,K=n.get(z),fe=n.get(D);z.addEventListener("dispose",I),R(z);let le=z.textures,_e=z.isWebGLCubeRenderTarget===!0,Re=le.length>1;if(Re||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=D.version,o.memory.textures++),_e){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(D.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let ae=0;ae<D.mipmaps.length;ae++)K.__webglFramebuffer[oe][ae]=i.createFramebuffer()}else K.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(D.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<D.mipmaps.length;oe++)K.__webglFramebuffer[oe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Re)for(let oe=0,ae=le.length;oe<ae;oe++){let be=n.get(le[oe]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&we(z)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<le.length;oe++){let ae=le[oe];K.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let be=r.convert(ae.format,ae.colorSpace),V=r.convert(ae.type),ce=E(ae.internalFormat,be,V,ae.normalized,ae.colorSpace,z.isXRRenderTarget===!0),se=Vt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ce,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),at(K.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),mt(i.TEXTURE_CUBE_MAP,D);for(let oe=0;oe<6;oe++)if(D.mipmaps.length>0)for(let ae=0;ae<D.mipmaps.length;ae++)Pe(K.__webglFramebuffer[oe][ae],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Pe(K.__webglFramebuffer[oe],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);v(D)?M(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let oe=0,ae=le.length;oe<ae;oe++){let be=le[oe],V=n.get(be),ce=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ce=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,V.__webglTexture),mt(ce,be),Pe(K.__webglFramebuffer,z,be,i.COLOR_ATTACHMENT0+oe,ce,0),v(be)&&M(ce)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(oe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,fe.__webglTexture),mt(oe,D),D.mipmaps.length>0)for(let ae=0;ae<D.mipmaps.length;ae++)Pe(K.__webglFramebuffer[ae],z,D,i.COLOR_ATTACHMENT0,oe,ae);else Pe(K.__webglFramebuffer,z,D,i.COLOR_ATTACHMENT0,oe,0);v(D)?M(oe):D.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&_t(z)}function X(z){let D=z.textures;for(let K=0,fe=D.length;K<fe;K++){let le=D[K];if(v(le)&&le.mipmapsAutoUpdate===!0){let _e=b(z),Re=n.get(le).__webglTexture;t.bindTexture(_e,Re),M(_e),t.unbindTexture()}}}let cn=[];function xt(z){if(z.samples>0){if(we(z)===!1){let D=z.textures,K=z.width,fe=z.height,le=i.COLOR_BUFFER_BIT,_e=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(z),oe=D.length>1;if(oe)for(let be=0;be<D.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<D.length;be++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let V=n.get(D[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,K,fe,0,0,K,fe,le,i.NEAREST),c===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+be),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&cn.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<D.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);let V=n.get(D[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let D=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Vt(z){return Math.min(s.maxSamples,z.samples)}function we(z){let D=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function sn(z){let D=o.render.frame;u.get(z)!==D&&(u.set(z,D),z.update())}function $e(z,D){let K=z.colorSpace,fe=z.format,le=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==wr&&K!==Jn&&(bt.getTransfer(K)===Ft?(fe!==ai||le!==Dn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",K)),D}function tt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=B,this.getTextureUnits=G,this.setTextureUnits=q,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=de,this.setTextureCube=he,this.rebindTextures=Mt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=we,this.dispose=P}function xM(i,e){function t(n,s=Jn){let r,o=bt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===cu)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===du)return i.RGB;if(n===ai)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ao||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===_c||n===Mc||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===bc||n===Sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===wc||n===co||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zn({vertexShader:yM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new zu,g={},y=t.getContextAttributes(),v=null,M=null,b=[],E=[],_=new re,S=null,R=null,T=new _n;T.viewport=new qt;let C=new _n;C.viewport=new qt;let I=[T,C],A=new Oa,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=b[Z];return te===void 0&&(te=new Xs,b[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=b[Z];return te===void 0&&(te=new Xs,b[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=b[Z];return te===void 0&&(te=new Xs,b[Z]=te),te.getHandSpace()};function H(Z){let te=E.indexOf(Z.inputSource);if(te===-1)return;let ne=b[te];ne!==void 0&&(ne.update(Z.inputSource,Z.frame,l||o),ne.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<b.length;Z++){let te=E[Z];te!==null&&(E[Z]=null,b[Z].disconnect(te))}w=null,P=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,M=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,de=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?wi:bi,de=y.stencil?fs:ri);let He={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Bn(f.textureWidth,f.textureHeight,{format:ai,type:Dn,depthTexture:new Si(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Z){for(let te=0;te<Z.removed.length;te++){let ne=Z.removed[te],de=E.indexOf(ne);de>=0&&(E[de]=null,b[de].disconnect(ne))}for(let te=0;te<Z.added.length;te++){let ne=Z.added[te],de=E.indexOf(ne);if(de===-1){for(let He=0;He<b.length;He++)if(He>=E.length){E.push(ne),de=He;break}else if(E[He]===null){E[He]=ne,de=He;break}if(de===-1)break}let he=b[de];he&&he.connect(ne)}}function L(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let te=Z.near,ne=Z.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),A.near=C.near=T.near=te,A.far=C.far=T.far=ne,(w!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),w=A.near,P=A.far),A.layers.mask=Z.layers.mask|6,T.layers.mask=A.layers.mask&-5,C.layers.mask=A.layers.mask&-3;let de=Z.parent,he=A.cameras;L(A,de);for(let He=0;He<he.length;He++)L(he[He],de);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),B(Z,A,de)};function B(Z,te,ne){ne===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ne.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=is*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(Z){return g[Z]};let G=null;function q(Z,te){if(u=te.getViewerPose(l||o),p=te,u!==null){let ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let de=!1;ne.length!==A.cameras.length&&(A.cameras.length=0,de=!0);for(let Ke=0;Ke<ne.length;Ke++){let mt=ne[Ke],yt=null;if(d!==null)yt=d.getViewport(mt);else{let Ee=h.getViewSubImage(f,mt);yt=Ee.viewport,Ke===0&&(e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M))}let ue=I[Ke];ue===void 0&&(ue=new _n,ue.layers.enable(Ke),ue.viewport=new qt,I[Ke]=ue),ue.matrix.fromArray(mt.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(mt.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(yt.x,yt.y,yt.width,yt.height),Ke===0&&(A.matrix.copy(ue.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),de===!0&&A.cameras.push(ue)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ke=h.getDepthInformation(ne[0]);Ke&&Ke.isValid&&Ke.texture&&m.init(Ke,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ke=0;Ke<ne.length;Ke++){let mt=ne[Ke].camera;if(mt){let yt=g[mt];yt||(yt=new Fr,g[mt]=yt);let ue=h.getCameraImage(mt);yt.sourceTexture=ue}}}}for(let ne=0;ne<b.length;ne++){let de=E[ne],he=b[ne];de!==null&&he!==void 0&&he.update(de,te,l||o)}G&&G(Z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let ee=new Z0;ee.setAnimationLoop(q),this.setAnimationLoop=function(Z){G=Z},this.dispose=function(){}}},MM=new et,rf=new nt;rf.set(-1,0,0,0,1,0,0,0,1);function vM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function EM(i,e,t,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(y,b);let E=e.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let v=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,_=M.length;E<_;E++){let S=M[E];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)u(S[R],E,R,b);else u(S,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,M,b){if(f(y,v,M,b)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){let T=_[R],C=x(T,!0);h(T,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function h(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function f(y,v,M,b){let E=y.value,_=v+"_"+M;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);let S=b[_],R=!1;for(let T=0;T<E.length;T++)d(E[T],S,T)===!0&&(R=!0);return R}return d(E,b,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let b=v[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,b=16;for(let _=0,S=v.length;_<S;_++){let R=Array.isArray(v[_])?v[_]:[v[_]];for(let T=0,C=R.length;T<C;T++){let I=R[T],A=Array.isArray(I.value)?I.value:[I.value],w=Array.isArray(v[_])||Array.isArray(I.value),P=M;for(let U=0,F=A.length;U<F;U++){let L=A[U],B=x(L,w),G=M%b,q=G%B.boundary,ee=G+q;M+=q,ee!==0&&b-ee<B.storage&&(M+=b-ee),U===0&&(P=M),M+=B.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((M-P)/Float32Array.BYTES_PER_ELEMENT),I.__offset=P}}let E=M%b;return E>0&&(M+=b-E),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var bM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function SM(){return fi===null&&(fi=new Dr(bM,16,16,Gi,oi),fi.name="DFG_LUT",fi.minFilter=In,fi.magFilter=In,fi.wrapS=li,fi.wrapT=li,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Pc=class{constructor(e={}){let{canvas:t=f0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Ka,Ja,$a]),g=new Set([Dn,ri,er,fs,qa,Ya]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,E=null,_=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,I=null,A=null,w=null,P=null;this._outputColorSpace=Bt;let H=0,U=0,F=null,L=-1,B=null,G=new qt,q=new qt,ee=null,Z=new Q(0),te=0,ne=t.width,de=t.height,he=1,He=null,pt=null,Ke=new qt(0,0,ne,de),mt=new qt(0,0,ne,de),yt=!1,ue=new Ui,Ee=new Ma,ye=!1,Ne=!1,Pe=new et,at=new k,We=new qt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Lt(){return F===null?he:1}let X=n;function cn(N,W){return t.getContext(N,W)}let xt,Vt,we,sn,$e,tt,z,D,K,fe,le,_e,Re,oe,ae,be,V,ce,se,Se,ge,Me,Xe;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),X===null){let W="webgl2";if(X=cn(W,N),X===null)throw cn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(N){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Qe("WebGLRenderer: "+N.message),N}function dt(){xt=new Ny(X),xt.init(),ge=new xM(X,xt),Vt=new Sy(X,xt,e,ge),we=new mM(X,xt),Vt.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),A=X.createFramebuffer(),w=X.createFramebuffer(),P=X.createFramebuffer(),sn=new Fy(X),$e=new tM,tt=new gM(X,xt,we,$e,Vt,ge,sn),z=new Hy(T),D=new zg(X),Me=new Ey(X,D),K=new Uy(X,D,sn,Me),fe=new zy(X,K,D,Me,sn),ce=new Oy(X,Vt,tt),ae=new Ty($e),le=new eM(T,z,xt,Vt,Me,ae),_e=new vM(T,$e),Re=new iM,oe=new lM(xt),V=new vy(T,z,we,fe,p,c),be=new pM(T,fe,Vt),Xe=new EM(X,sn,Vt,we),se=new by(X,xt,sn),Se=new By(X,xt,sn),sn.programs=le.programs,T.capabilities=Vt,T.extensions=xt,T.properties=$e,T.renderLists=Re,T.shadowMap=be,T.state=we,T.info=sn}x!==Dn&&(R=new ky(x,t.width,t.height,a,s,r));let me=new Gu(T,X);this.xr=me,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let N=xt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=xt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(N){N!==void 0&&(he=N,this.setSize(ne,de,!1))},this.getSize=function(N){return N.set(ne,de)},this.setSize=function(N,W,ie=!0){if(me.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=N,de=W,t.width=Math.floor(N*he),t.height=Math.floor(W*he),ie===!0&&(t.style.width=N+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,N,W)},this.getDrawingBufferSize=function(N){return N.set(ne*he,de*he).floor()},this.setDrawingBufferSize=function(N,W,ie){ne=N,de=W,he=ie,t.width=Math.floor(N*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,N,W)},this.setEffects=function(N){if(x===Dn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let W=0;W<N.length;W++)if(N[W].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(G)},this.getViewport=function(N){return N.copy(Ke)},this.setViewport=function(N,W,ie,J){N.isVector4?Ke.set(N.x,N.y,N.z,N.w):Ke.set(N,W,ie,J),we.viewport(G.copy(Ke).multiplyScalar(Lt()).round())},this.getScissor=function(N){return N.copy(mt)},this.setScissor=function(N,W,ie,J){N.isVector4?mt.set(N.x,N.y,N.z,N.w):mt.set(N,W,ie,J),we.scissor(q.copy(mt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(N){we.setScissorTest(yt=N)},this.setOpaqueSort=function(N){He=N},this.setTransparentSort=function(N){pt=N},this.getClearColor=function(N){return N.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(N=!0,W=!0,ie=!0){let J=0;if(N){let j=!1;if(F!==null){let Ae=F.texture.format;j=m.has(Ae)}if(j){let Ae=F.texture.type,Oe=g.has(Ae),Te=V.getClearColor(),De=V.getClearAlpha(),ke=Te.r,st=Te.g,vt=Te.b;Oe?(y[0]=ke,y[1]=st,y[2]=vt,y[3]=De,X.clearBufferuiv(X.COLOR,0,y)):(v[0]=ke,v[1]=st,v[2]=vt,v[3]=De,X.clearBufferiv(X.COLOR,0,v))}else J|=X.COLOR_BUFFER_BIT}W&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),I=N},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),V.dispose(),Re.dispose(),oe.dispose(),tt.dispose(),$e.dispose(),z.dispose(),fe.dispose(),K.dispose(),Me.dispose(),Xe.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",qh),me.removeEventListener("sessionend",Yh),Zi.stop()};function Ze(N){N.preventDefault(),xu("WebGLRenderer: Context Lost."),C=!0}function ht(){xu("WebGLRenderer: Context Restored."),C=!1;let N=sn.autoReset,W=be.enabled,ie=be.autoUpdate,J=be.needsUpdate,j=be.type;dt(),sn.autoReset=N,be.enabled=W,be.autoUpdate=ie,be.needsUpdate=J,be.type=j}function Ie(N){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function zt(N){let W=N.target;W.removeEventListener("dispose",zt),pn(W)}function pn(N){Ri(N),$e.remove(N)}function Ri(N){let W=$e.get(N).programs;W!==void 0&&(W.forEach(function(ie){le.releaseProgram(ie)}),N.isShaderMaterial&&le.releaseShaderCache(N))}this.renderBufferDirect=function(N,W,ie,J,j,Ae){W===null&&(W=_t);let Oe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Te=pm(N,W,ie,J,j);we.setMaterial(J,Oe);let De=ie.index,ke=1;if(J.wireframe===!0){if(De=K.getWireframeAttribute(ie),De===void 0)return;ke=2}let st=ie.drawRange,vt=ie.attributes.position,ze=st.start*ke,Et=(st.start+st.count)*ke;Ae!==null&&(ze=Math.max(ze,Ae.start*ke),Et=Math.min(Et,(Ae.start+Ae.count)*ke)),De!==null?(ze=Math.max(ze,0),Et=Math.min(Et,De.count)):vt!=null&&(ze=Math.max(ze,0),Et=Math.min(Et,vt.count));let ln=Et-ze;if(ln<0||ln===1/0)return;Me.setup(j,J,Te,ie,De);let Xt,Wt=se;if(De!==null&&(Xt=D.get(De),Wt=Se,Wt.setIndex(Xt)),j.isMesh)J.wireframe===!0?(we.setLineWidth(J.wireframeLinewidth*Lt()),Wt.setMode(X.LINES)):Wt.setMode(X.TRIANGLES);else if(j.isLine){let Sn=J.linewidth;Sn===void 0&&(Sn=1),we.setLineWidth(Sn*Lt()),j.isLineSegments?Wt.setMode(X.LINES):j.isLineLoop?Wt.setMode(X.LINE_LOOP):Wt.setMode(X.LINE_STRIP)}else j.isPoints?Wt.setMode(X.POINTS):j.isSprite&&Wt.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Sn=j._multiDrawStarts,Ge=j._multiDrawCounts,Pn=j._multiDrawCount,Nt=De?D.get(De).bytesPerElement:1,$i=$e.get(J).currentProgram.getUniforms();for(let Tn=0;Tn<Pn;Tn++)$i.setValue(X,"_gl_DrawID",Tn),Wt.render(Sn[Tn]/Nt,Ge[Tn])}else if(j.isInstancedMesh)Wt.renderInstances(ze,ln,j.count);else if(ie.isInstancedBufferGeometry){let Sn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ge=Math.min(ie.instanceCount,Sn);Wt.renderInstances(ze,ln,Ge)}else Wt.render(ze,ln)};function Xh(N,W,ie,J){I!==null&&N.isNodeMaterial&&I.setObject(J,N),ye===!0&&ae.setState(N,ie,!1),N.transparent===!0&&N.side===Ut&&N.forceSinglePass===!1?(N.side=vn,N.needsUpdate=!0,fr(N,W,J),N.side=hi,N.needsUpdate=!0,fr(N,W,J),N.side=Ut):fr(N,W,J)}this.compile=function(N,W,ie=null){ie===null&&(ie=N),I!==null&&I.renderStart(N,W,ie),E=oe.get(ie),E.init(W),S.push(E),ie.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),N!==ie&&N.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Ne=this.localClippingEnabled,ye=ae.init(this.clippingPlanes,Ne),ye===!0&&ae.setGlobalState(this.clippingPlanes,W),I!==null&&be.render(E.state.shadowsArray,ie,W);let J=new Set;return N.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let Te=Ae[Oe];Xh(Te,ie,W,j),J.add(Te)}else Xh(Ae,ie,W,j),J.add(Ae)}),E=S.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(N,W,ie=null){let J=this.compile(N,W,ie);return new Promise(j=>{function Ae(){if(J.forEach(function(Oe){let De=$e.get(Oe).currentProgram;(De===void 0||De.isReady())&&J.delete(Oe)}),J.size===0){j(N);return}setTimeout(Ae,10)}xt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let dl=null;function dm(N){dl&&dl(N)}function qh(){Zi.stop()}function Yh(){Zi.start()}let Zi=new Z0;Zi.setAnimationLoop(dm),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(N){dl=N,me.setAnimationLoop(N),N===null?Zi.stop():Zi.start()},me.addEventListener("sessionstart",qh),me.addEventListener("sessionend",Yh),this.render=function(N,W){if(W!==void 0&&W.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(N,W);let ie=me.enabled===!0&&me.isPresenting===!0,J=R!==null&&(F===null||ie)&&R.begin(T,F);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,W,F),E=oe.get(N,S.length),E.init(W),E.state.textureUnits=tt.getTextureUnits(),S.push(E),Pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ee.setFromArrayCamera(W):ue.setFromProjectionMatrix(Pe,Wn,W.reversedDepth),Ne=this.localClippingEnabled,ye=ae.init(this.clippingPlanes,Ne),b=Re.get(N,_.length),b.init(),_.push(b),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Oe=T.xr.getDepthSensingMesh();Oe!==null&&fl(Oe,W,-1/0,T.sortObjects)}fl(N,W,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(He,pt),Mt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Mt&&V.addToRenderList(b,N),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ae.beginShadows();let j=E.state.shadowsArray;if(be.render(j,N,W),ye===!0&&ae.endShadows(),(J&&R.hasRenderPass())===!1){let Oe=b.opaque,Te=b.transmissive;if(E.setupLights(),W.isArrayCamera){let De=W.cameras;if(Te.length>0)for(let ke=0,st=De.length;ke<st;ke++){let vt=De[ke];$h(Oe,Te,N,vt)}Mt&&V.render(N);for(let ke=0,st=De.length;ke<st;ke++){let vt=De[ke];Zh(b,N,vt,vt.viewport)}}else Te.length>0&&$h(Oe,Te,N,W),Mt&&V.render(N),Zh(b,N,W)}F!==null&&U===0&&(tt.updateMultisampleRenderTarget(F),tt.updateRenderTargetMipmap(F)),J&&R.end(T),N.isScene===!0&&N.onAfterRender(T,N,W),Me.resetDefaultState(),L=-1,B=null,S.pop(),S.length>0?(E=S[S.length-1],tt.setTextureUnits(E.state.textureUnits),ye===!0&&ae.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,I!==null&&I.renderEnd()};function fl(N,W,ie,J){if(N.visible===!1)return;if(N.layers.test(W.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(W);else if(N.isLight)E.pushLight(N),N.castShadow&&E.pushShadow(N);else if(N.isSprite){let Oe=W.isArrayCamera?Ee:ue;if(!N.frustumCulled||N.intersectsFrustum(Oe)){J&&We.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Pe);let Te=fe.update(N),De=N.material;De.visible&&b.push(N,Te,De,ie,We.z,null,W)}}else if(N.isMesh||N.isLine||N.isPoints){let Oe=W.isArrayCamera?Ee:ue;if(!N.frustumCulled||N.intersectsFrustum(Oe)){let Te=fe.update(N),De=N.material;if(J&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),We.copy(N.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),We.copy(Te.boundingSphere.center)),We.applyMatrix4(N.matrixWorld).applyMatrix4(Pe)),Array.isArray(De)){let ke=Te.groups;for(let st=0,vt=ke.length;st<vt;st++){let ze=ke[st],Et=De[ze.materialIndex];Et&&Et.visible&&b.push(N,Te,Et,ie,We.z,ze,W)}}else De.visible&&b.push(N,Te,De,ie,We.z,null,W)}}}let Ae=N.children;for(let Oe=0,Te=Ae.length;Oe<Te;Oe++)fl(Ae[Oe],W,ie,J)}function Zh(N,W,ie,J){let{opaque:j,transmissive:Ae,transparent:Oe}=N;E.setupLightsView(ie),ye===!0&&ae.setGlobalState(T.clippingPlanes,ie),J&&we.viewport(G.copy(J)),j.length>0&&Ho(j,W,ie),Ae.length>0&&Ho(Ae,W,ie),Oe.length>0&&Ho(Oe,W,ie),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function $h(N,W,ie,J){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let ze=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new Bn(1,1,{generateMipmaps:!0,type:ze?oi:Dn,minFilter:Ti,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ae=E.state.transmissionRenderTarget[J.id],Oe=J.viewport||G;Ae.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let Te=T.getRenderTarget(),De=T.getActiveCubeFace(),ke=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(Z),te=T.getClearAlpha(),te<1&&T.setClearColor(16777215,.5),T.clear(),Mt&&V.render(ie);let st=T.toneMapping;T.toneMapping=di;let vt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),ye===!0&&ae.setGlobalState(T.clippingPlanes,J),Ho(N,ie,J),tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Et=0,ln=W.length;Et<ln;Et++){let Xt=W[Et],{object:Wt,geometry:Sn,material:Ge,group:Pn}=Xt;if(Ge.side===Ut&&Wt.layers.test(J.layers)){let Nt=Ge.side;Ge.side=vn,Ge.needsUpdate=!0,Jh(Wt,ie,J,Sn,Ge,Pn),Ge.side=Nt,Ge.needsUpdate=!0,ze=!0}}ze===!0&&(tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Te,De,ke),T.setClearColor(Z,te),vt!==void 0&&(J.viewport=vt),T.toneMapping=st}function Ho(N,W,ie){let J=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Ae=N.length;j<Ae;j++){let Oe=N[j],{object:Te,geometry:De,group:ke}=Oe,st=Oe.material;st.allowOverride===!0&&J!==null&&(st=J),Te.layers.test(ie.layers)&&Jh(Te,W,ie,De,st,ke)}}function Jh(N,W,ie,J,j,Ae){I!==null&&j.isNodeMaterial&&I.setObject(N,j),N.onBeforeRender(T,W,ie,J,j,Ae),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),j.onBeforeRender(T,W,ie,J,N,Ae),j.transparent===!0&&j.side===Ut&&j.forceSinglePass===!1?(j.side=vn,j.needsUpdate=!0,T.renderBufferDirect(ie,W,J,j,N,Ae),j.side=hi,j.needsUpdate=!0,T.renderBufferDirect(ie,W,J,j,N,Ae),j.side=Ut):T.renderBufferDirect(ie,W,J,j,N,Ae),N.onAfterRender(T,W,ie,J,j,Ae)}function Kh(N){let W=0;for(let ie of N)ie.texture!==null&&W++;return W}function fr(N,W,ie){W.isScene!==!0&&(W=_t);let J=$e.get(N),j=E.state.lights,Ae=E.state.shadowsArray,Oe=j.state.version,Te=le.getParameters(N,j.state,Ae,W,ie,E.state.lightProbeGridArray),De=le.getProgramCacheKey(Te),ke=J.programs;J.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let st=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;J.envMap=z.get(N.envMap||J.environment,st),J.envMapRotation=J.environment!==null&&N.envMap===null?W.environmentRotation:N.envMapRotation,ke===void 0&&(N.addEventListener("dispose",zt),ke=new Map,J.programs=ke,J.programVariants=new Map);let vt=ke.get(De);if(vt!==void 0){if(J.currentProgram===vt&&J.lightsStateVersion===Oe)return Qh(N,Te),vt}else Te.uniforms=le.getUniforms(N),I!==null&&N.isNodeMaterial&&I.build(N,ie,Te),N.onBeforeCompile(Te,T),vt=le.acquireProgram(Te,De),ke.set(De,vt),J.uniforms=Te.uniforms;let ze=J.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ze.clippingPlanes=ae.uniform),Qh(N,Te),J.needsLights=gm(N),J.lightsStateVersion=Oe,J.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.lightProbe.value=j.state.probe,ze.sunLights.value=j.state.sun,ze.sunLightShadows.value=j.state.sunShadow,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.sunShadowMatrix.value=j.state.sunShadowMatrix,ze.sunShadowCascade.value=j.state.sunShadowCascade,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Kh(E.state.lightProbeGridArray),J.currentProgram=vt,J.uniformsList=null,vt}function fm(N,W,ie,J,j){let Ae=$e.get(N),Oe=Ae.currentProgram.id+","+J+","+j,Te=Ae.programVariants.get(Oe);return Te===void 0?(Te=fr(N,W,ie),Ae.programVariants.set(Oe,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=J,Ae.toneMapping=j),Te}function jh(N){if(N.uniformsList===null){let W=N.currentProgram.getUniforms();N.uniformsList=tr.seqWithValue(W.seq,N.uniforms)}return N.uniformsList}function Qh(N,W){let ie=$e.get(N);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function pm(N,W,ie,J,j){W.isScene!==!0&&(W=_t),tt.resetTextureUnits();let Ae=W.fog,Oe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Te=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bt.workingColorSpace,De=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ke=z.get(J.envMap||Oe,De),st=J.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,vt=!!ie.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!ie.morphAttributes.position,Et=!!ie.morphAttributes.normal,ln=!!ie.morphAttributes.color,Xt=di;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Xt=T.toneMapping);let Wt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Sn=Wt!==void 0?Wt.length:0,Ge=$e.get(J),Pn=E.state.lights;if(ye===!0&&(Ne===!0||N!==B)){let tn=N===B&&J.id===L;ae.setState(J,N,tn)}let Nt=!1,$i=!1;J.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Pn.state.version||j.isBatchedMesh&&Ge.batching===!1||!j.isBatchedMesh&&Ge.batching===!0||j.isBatchedMesh&&Ge.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ge.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ge.instancing===!1||!j.isInstancedMesh&&Ge.instancing===!0||j.isSkinnedMesh&&Ge.skinning===!1||!j.isSkinnedMesh&&Ge.skinning===!0||j.isInstancedMesh&&Ge.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ge.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ge.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ge.instancingMorph===!1&&j.morphTexture!==null||Ge.envMap!==ke||J.fog===!0&&Ge.fog!==Ae||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ae.numPlanes||Ge.numIntersection!==ae.numIntersection)||Ge.vertexAlphas!==st||Ge.vertexTangents!==vt||Ge.morphTargets!==ze||Ge.morphNormals!==Et||Ge.morphColors!==ln||Ge.morphTargetsCount!==Sn||Ge.numLightProbeGrids!==Kh(E.state.lightProbeGridArray)?Nt=!0:(Ge.outputColorSpace!==Te||Ge.toneMapping!==Xt)&&($i=!0):(Nt=!0,Ge.__version=J.version);let Tn=Ge.currentProgram;(Nt===!0||$i===!0)&&(Tn=$i===!0?fm(J,W,j,Te,Xt):fr(J,W,j),I&&J.isNodeMaterial&&I.onUpdateProgram(J,Tn,Ge));let No=!1,Ai=!1,Ji=!1,Ct=Tn.getUniforms(),yn=Ge.uniforms;if(we.useProgram(Tn.program)&&(No=!0,Ai=!0,Ji=!0),J.id!==L&&(L=J.id,Ai=!0),No||B!==N){we.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ct.setValue(X,"projectionMatrix",N.projectionMatrix),Ct.setValue(X,"viewMatrix",N.matrixWorldInverse);let mn=Ct.map.cameraPosition;mn!==void 0&&mn.setValue(X,at.setFromMatrixPosition(N.matrixWorld)),Vt.logarithmicDepthBuffer&&Ct.setValue(X,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ct.setValue(X,"isOrthographic",N.isOrthographicCamera===!0),B!==N&&(B=N,Ai=!0,Ji=!0)}if(Ge.needsLights&&(Pn.state.sunShadowMap.length>0&&Ct.setValue(X,"sunShadowMap",Pn.state.sunShadowMap,tt),Pn.state.directionalShadowMap.length>0&&Ct.setValue(X,"directionalShadowMap",Pn.state.directionalShadowMap,tt),Pn.state.spotShadowMap.length>0&&Ct.setValue(X,"spotShadowMap",Pn.state.spotShadowMap,tt),Pn.state.pointShadowMap.length>0&&Ct.setValue(X,"pointShadowMap",Pn.state.pointShadowMap,tt)),j.isSkinnedMesh){Ct.setOptional(X,j,"bindMatrix"),Ct.setOptional(X,j,"bindMatrixInverse");let tn=j.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ct.setValue(X,"boneTexture",tn.boneTexture,tt))}j.isBatchedMesh&&(Ct.setOptional(X,j,"batchingTexture"),Ct.setValue(X,"batchingTexture",j._matricesTexture,tt),Ct.setOptional(X,j,"batchingIdTexture"),Ct.setValue(X,"batchingIdTexture",j._indirectTexture,tt),Ct.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&Ct.setValue(X,"batchingColorTexture",j._colorsTexture,tt));let ei=ie.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&ce.update(j,ie,Tn),(Ai||Ge.receiveShadow!==j.receiveShadow)&&(Ge.receiveShadow=j.receiveShadow,Ct.setValue(X,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(yn.envMapIntensity.value=W.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=SM()),Ai){if(Ct.setValue(X,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&mm(yn,Ji),Ae&&J.fog===!0&&_e.refreshFogUniforms(yn,Ae),_e.refreshMaterialUniforms(yn,J,he,de,E.state.transmissionRenderTarget[N.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let tn=M,mn=0;for(let gi of E.state.lightProbeGridArray)gi.texture!==null&&(tn.textures[mn]=gi.texture,tn.min[mn]=gi.boundingBox.min,tn.max[mn]=gi.boundingBox.max,tn.resolution[mn]=gi.resolution,mn++);for(let gi in tn)tn[gi].length=mn;yn.probesSH.value=tn.textures,yn.probesMin.value=tn.min,yn.probesMax.value=tn.max,yn.probesResolution.value=tn.resolution}tr.upload(X,jh(Ge),yn,tt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(tr.upload(X,jh(Ge),yn,tt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ct.setValue(X,"center",j.center),Ct.setValue(X,"modelViewMatrix",j.modelViewMatrix),Ct.setValue(X,"normalMatrix",j.normalMatrix),Ct.setValue(X,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let tn=J.uniformsGroups;for(let mn=0,gi=tn.length;mn<gi;mn++){let td=tn[mn];Xe.update(td,Tn),Xe.bind(td,Tn)}}return Tn}function mm(N,W){N.ambientLightColor.needsUpdate=W,N.lightProbe.needsUpdate=W,N.sunLights.needsUpdate=W,N.sunLightShadows.needsUpdate=W,N.directionalLights.needsUpdate=W,N.directionalLightShadows.needsUpdate=W,N.pointLights.needsUpdate=W,N.pointLightShadows.needsUpdate=W,N.spotLights.needsUpdate=W,N.spotLightShadows.needsUpdate=W,N.rectAreaLights.needsUpdate=W,N.hemisphereLights.needsUpdate=W}function gm(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(N,W,ie){let J=$e.get(N);J.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),$e.get(N.texture).__webglTexture=W,$e.get(N.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ie,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,W){let ie=$e.get(N);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(N,W=0,ie=0){F=N,H=W,U=ie;let J=null,j=!1,Ae=!1;if(N){let Te=$e.get(N);if(Te.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(X.FRAMEBUFFER,Te.__webglFramebuffer),G.copy(N.viewport),q.copy(N.scissor),ee=N.scissorTest,we.viewport(G),we.scissor(q),we.setScissorTest(ee),L=-1;return}else if(Te.__webglFramebuffer===void 0)tt.setupRenderTarget(N);else if(Te.__hasExternalTextures)tt.rebindTextures(N,$e.get(N.texture).__webglTexture,$e.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let st=N.depthTexture;if(Te.__boundDepthTexture!==st){if(st!==null&&$e.has(st)&&(N.width!==st.image.width||N.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(N)}}let De=N.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ae=!0);let ke=$e.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ke[W])?J=ke[W][ie]:J=ke[W],j=!0):N.samples>0&&tt.useMultisampledRTT(N)===!1?J=$e.get(N).__webglMultisampledFramebuffer:Array.isArray(ke)?J=ke[ie]:J=ke,G.copy(N.viewport),q.copy(N.scissor),ee=N.scissorTest}else G.copy(Ke).multiplyScalar(he).floor(),q.copy(mt).multiplyScalar(he).floor(),ee=yt;if(ie!==0&&(J=A),we.bindFramebuffer(X.FRAMEBUFFER,J)&&we.drawBuffers(N,J),we.viewport(G),we.scissor(q),we.setScissorTest(ee),j){let Te=$e.get(N.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,ie)}else if(Ae){let Te=W;for(let De=0;De<N.textures.length;De++){let ke=$e.get(N.textures[De]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+De,ke.__webglTexture,ie,Te)}}else if(N!==null&&ie!==0){let Te=$e.get(N.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Te.__webglTexture,ie)}L=-1};function ed(N){let W=$e.get(N);return(W.__readFormat!==N.format||W.__readType!==N.type)&&(W.__readFormat=N.format,W.__readType=N.type,W.__formatReadable=Vt.textureFormatReadable(N.format),W.__typeReadable=Vt.textureTypeReadable(N.type)),W}this.readRenderTargetPixels=function(N,W,ie,J,j,Ae,Oe,Te=0){if(!(N&&N.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=$e.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De){we.bindFramebuffer(X.FRAMEBUFFER,De);try{let ke=N.textures[Te],st=ke.format,vt=ke.type;N.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);let ze=ed(ke);if(ze.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=N.width-J&&ie>=0&&ie<=N.height-j&&X.readPixels(W,ie,J,j,ge.convert(st),ge.convert(vt),Ae)}finally{let ke=F!==null?$e.get(F).__webglFramebuffer:null;we.bindFramebuffer(X.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(N,W,ie,J,j,Ae,Oe,Te=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=$e.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De)if(W>=0&&W<=N.width-J&&ie>=0&&ie<=N.height-j){we.bindFramebuffer(X.FRAMEBUFFER,De);let ke=N.textures[Te],st=ke.format,vt=ke.type;N.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);let ze=ed(ke);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Et),X.bufferData(X.PIXEL_PACK_BUFFER,Ae.byteLength,X.STREAM_READ),X.readPixels(W,ie,J,j,ge.convert(st),ge.convert(vt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let ln=F!==null?$e.get(F).__webglFramebuffer:null;we.bindFramebuffer(X.FRAMEBUFFER,ln);let Xt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await m0(X,Xt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Et),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ae),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Et),X.deleteSync(Xt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,W=null,ie=0){let J=Math.pow(2,-ie),j=Math.floor(N.image.width*J),Ae=Math.floor(N.image.height*J),Oe=W!==null?W.x:0,Te=W!==null?W.y:0;tt.setTexture2D(N,0),X.copyTexSubImage2D(X.TEXTURE_2D,ie,0,0,Oe,Te,j,Ae),we.unbindTexture()},this.copyTextureToTexture=function(N,W,ie=null,J=null,j=0,Ae=0){let Oe,Te,De,ke,st,vt,ze,Et,ln,Xt=N.isCompressedTexture?N.mipmaps[Ae]:N.image;if(ie!==null)Oe=ie.max.x-ie.min.x,Te=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,ke=ie.min.x,st=ie.min.y,vt=ie.isBox3?ie.min.z:0;else{let Ct=Math.pow(2,-j);Oe=Math.floor(Xt.width*Ct),Te=Math.floor(Xt.height*Ct),N.isDataArrayTexture?De=Xt.depth:N.isData3DTexture?De=Math.floor(Xt.depth*Ct):De=1,ke=0,st=0,vt=0}J!==null?(ze=J.x,Et=J.y,ln=J.z):(ze=0,Et=0,ln=0);let Wt=ge.convert(W.format),Sn=ge.convert(W.type),Ge;W.isData3DTexture?(tt.setTexture3D(W,0),Ge=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(tt.setTexture2DArray(W,0),Ge=X.TEXTURE_2D_ARRAY):(tt.setTexture2D(W,0),Ge=X.TEXTURE_2D),we.activeTexture(X.TEXTURE0),we.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),we.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),we.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Pn=we.getParameter(X.UNPACK_ROW_LENGTH),Nt=we.getParameter(X.UNPACK_IMAGE_HEIGHT),$i=we.getParameter(X.UNPACK_SKIP_PIXELS),Tn=we.getParameter(X.UNPACK_SKIP_ROWS),No=we.getParameter(X.UNPACK_SKIP_IMAGES);we.pixelStorei(X.UNPACK_ROW_LENGTH,Xt.width),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Xt.height),we.pixelStorei(X.UNPACK_SKIP_PIXELS,ke),we.pixelStorei(X.UNPACK_SKIP_ROWS,st),we.pixelStorei(X.UNPACK_SKIP_IMAGES,vt);let Ai=N.isDataArrayTexture||N.isData3DTexture,Ji=W.isDataArrayTexture||W.isData3DTexture;if(N.isDepthTexture){let Ct=$e.get(N),yn=$e.get(W),ei=$e.get(Ct.__renderTarget),tn=$e.get(yn.__renderTarget);we.bindFramebuffer(X.READ_FRAMEBUFFER,ei.__webglFramebuffer),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let mn=0;mn<De;mn++)Ai&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$e.get(N).__webglTexture,j,vt+mn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$e.get(W).__webglTexture,Ae,ln+mn)),X.blitFramebuffer(ke,st,ke+Oe,st+Te,ze,Et,ze+Oe,Et+Te,X.DEPTH_BUFFER_BIT,X.NEAREST);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||N.isRenderTargetTexture||$e.has(N)){let Ct=$e.get(N),yn=$e.get(W);we.bindFramebuffer(X.READ_FRAMEBUFFER,w),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,P);for(let ei=0;ei<De;ei++)Ai?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ct.__webglTexture,j,vt+ei):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ct.__webglTexture,j),Ji?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,yn.__webglTexture,Ae,ln+ei):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,yn.__webglTexture,Ae),j!==0?X.blitFramebuffer(ke,st,ke+Oe,st+Te,ze,Et,ze+Oe,Et+Te,X.COLOR_BUFFER_BIT,X.NEAREST):Ji?X.copyTexSubImage3D(Ge,Ae,ze,Et,ln+ei,ke,st,Oe,Te):X.copyTexSubImage2D(Ge,Ae,ze,Et,ke,st,Oe,Te);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ji?N.isDataTexture||N.isData3DTexture?X.texSubImage3D(Ge,Ae,ze,Et,ln,Oe,Te,De,Wt,Sn,Xt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Ge,Ae,ze,Et,ln,Oe,Te,De,Wt,Xt.data):X.texSubImage3D(Ge,Ae,ze,Et,ln,Oe,Te,De,Wt,Sn,Xt):N.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ae,ze,Et,Oe,Te,Wt,Sn,Xt.data):N.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ae,ze,Et,Xt.width,Xt.height,Wt,Xt.data):X.texSubImage2D(X.TEXTURE_2D,Ae,ze,Et,Oe,Te,Wt,Sn,Xt);we.pixelStorei(X.UNPACK_ROW_LENGTH,Pn),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Nt),we.pixelStorei(X.UNPACK_SKIP_PIXELS,$i),we.pixelStorei(X.UNPACK_SKIP_ROWS,Tn),we.pixelStorei(X.UNPACK_SKIP_IMAGES,No),Ae===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Ge),we.unbindTexture()},this.initRenderTarget=function(N){$e.get(N).__webglFramebuffer===void 0&&tt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?tt.setTextureCube(N,0):N.isData3DTexture?tt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?tt.setTexture2DArray(N,0):tt.setTexture2D(N,0),we.unbindTexture()},this.resetState=function(){H=0,U=0,F=null,we.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Dc=class extends ss{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new $t;e.deleteAttribute("uv");let t=new xe({side:vn}),n=new xe,s=new Kr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new O(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Nr(e,n,6),a=new Kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new O(e,sr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new O(e,sr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new O(e,sr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new O(e,sr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new O(e,sr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new O(e,sr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function sr(i){return new Yr({color:0,emissive:16777215,emissiveIntensity:i})}function of(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Yt(i=512,e=1){let[t,n]=of(i,i),s=n.createImageData(i,i),r=1337,o=()=>(r=r*16807%2147483647)/2147483647;for(let c=0;c<i*i;c++){let l=128+(o()-.5)*90*e;s.data[c*4]=s.data[c*4+1]=s.data[c*4+2]=l,s.data[c*4+3]=255}n.putImageData(s,0,0),n.filter="blur(0.6px)",n.drawImage(t,0,0);let a=new hn(t);return a.wrapS=a.wrapT=Xn,a.repeat.set(3,3),a.colorSpace=Jn,a}function af(i=512){let[e,t]=of(i,i);t.fillStyle="#808080",t.fillRect(0,0,i,i);let n=99,s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<2600;o++){let a=s()*i,c=s()*i,l=2+s()*7,u=t.createRadialGradient(a,c,0,a,c,l),h=s()>.5?255:0;u.addColorStop(0,`rgba(${h},${h},${h},0.16)`),u.addColorStop(1,`rgba(${h},${h},${h},0)`),t.fillStyle=u,t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill()}let r=new hn(e);return r.wrapS=r.wrapT=Xn,r.repeat.set(4,1),r.colorSpace=Jn,r}var mo=new k;function Kn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mo.copy(e),mo[n]=0,mo.normalize();let l=.5*o/(o+a),u=1-mo.angleTo(i)/c;return Math.sign(mo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var go=class i extends $t{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new k,m=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*r,h[g+1]=u.y*Math.sign(c.y)+l.y*r,h[g+2]=u.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=Kn(x,l,"z","y",r,n),d[y+1]=1-Kn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Kn(x,l,"z","y",r,n),d[y+1]=1-Kn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-Kn(x,l,"x","z",r,e),d[y+1]=Kn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Kn(x,l,"x","z",r,e),d[y+1]=1-Kn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Kn(x,l,"x","y",r,e),d[y+1]=1-Kn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=Kn(x,l,"x","y",r,e),d[y+1]=1-Kn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var cf=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),e);function TM(i,e,t,n){return new re(i*cf(Math.cos(n),2/t),e*cf(Math.sin(n),2/t))}function jt(i,e,t,n,{rings:s=18,seg:r=128,flipU:o=!1}={}){let a=[],c=[],l=[];a.push(0,0,n(0,0)),c.push(.5,.5);for(let h=1;h<=s;h++){let f=h/s;for(let d=0;d<r;d++){let p=TM(i,e,t,d/r*Math.PI*2).multiplyScalar(f);a.push(p.x,p.y,n(p.x/i,p.y/e)),c.push(o?.5-p.x/(2*i):.5+p.x/(2*i),.5+p.y/(2*e))}}for(let h=0;h<r;h++)l.push(0,1+h,1+(h+1)%r);for(let h=1;h<s;h++){let f=1+(h-1)*r,d=1+h*r;for(let p=0;p<r;p++){let x=(p+1)%r;l.push(f+p,d+p,d+x,f+p,d+x,f+x)}}let u=new Ot;return u.setAttribute("position",new Je(a,3)),u.setAttribute("uv",new Je(c,2)),u.setIndex(l),u.computeVertexNormals(),u}var D2=Yt(),H2=af();function Qt(i=[22,28]){return new Zn({transparent:!0,depthWrite:!1,blending:eo,uniforms:{uTime:{value:0},uColor:{value:new Q(5941759)},uHover:{value:new re(-9,-9)},uHoverAmt:{value:0},uRipple:{value:new k(.5,.5,-10)},uSwipe:{value:new qt(0,0,0,-10)},uEnabled:{value:1},uGrid:{value:new re(i[0],i[1])}},vertexShader:`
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
    `})}var gs={a:.33,b:.45,n:2.25,depth:.2,bevel:.075,bevelSize:.055,taper:.075},N2=gs.a+gs.bevelSize,U2=gs.b+gs.bevelSize,B2=gs.bevel,F2=gs.depth+2*gs.bevel;var xs={},Fe=(i,e)=>xs[i]||(xs[i]=e()),ku=()=>Object.keys(xs);function lf(i){let e={},t=[];for(let n of i){let s=xs[n],r={};for(let[o,a]of Object.entries(s.attributes))r[o]={array:a.array,itemSize:a.itemSize,normalized:a.normalized},t.push(a.array.buffer);s.index&&t.push(s.index.array.buffer),e[n]={attrs:r,index:s.index?s.index.array:null,groups:s.groups},delete xs[n]}return{data:e,transfer:t}}function uf(i){for(let[e,t]of Object.entries(i)){if(xs[e])continue;let n=new Ot;for(let[s,r]of Object.entries(t.attrs))n.setAttribute(s,new on(r.array,r.itemSize,r.normalized));t.index&&n.setIndex(new on(t.index,1));for(let s of t.groups)n.addGroup(s.start,s.count,s.materialIndex);n.computeBoundingSphere(),n.computeBoundingBox(),xs[e]=n}}var bn=(i,e,t,n)=>(s,r,o)=>Math.hypot(s-i,r-e,o-t)-n,ct=(i,e,t,n,s,r)=>(o,a,c)=>{let l=(o-i)/n,u=(a-e)/s,h=(c-t)/r,f=Math.hypot(l,u,h),d=Math.hypot(l/n,u/s,h/r);return d<1e-9?-Math.min(n,s,r):f*(f-1)/d},qe=(i,e,t,n,s,r,o)=>(a,c,l)=>{let u=a-i,h=c-e,f=l-t,d=n-i,p=s-e,x=r-t,m=Math.max(0,Math.min(1,(u*d+h*p+f*x)/(d*d+p*p+x*x)));return Math.hypot(u-d*m,h-p*m,f-x*m)-o},Hn=(i,e,t,n,s,r)=>(o,a,c)=>{let l=Math.hypot(a-e,c-t)-n+r,u=Math.abs(o-i)-s+r;return Math.min(Math.max(l,u),0)+Math.hypot(Math.max(l,0),Math.max(u,0))-r},Rt=(i,e,t,n,s,r,o)=>(a,c,l)=>{let u=Math.abs(a-i)-n+o,h=Math.abs(c-e)-s+o,f=Math.abs(l-t)-r+o;return Math.hypot(Math.max(u,0),Math.max(h,0),Math.max(f,0))+Math.min(Math.max(u,h,f),0)-o};function Vu(i,e,t,n,s){let r=Math.abs(i)-t+s,o=Math.abs(e)-n+s;return Math.hypot(Math.max(r,0),Math.max(o,0))+Math.min(Math.max(r,o),0)-s}var rt=(i,e,t,n,s,r)=>(o,a,c)=>{let l=Vu(o,c,i,e,t),u=(n+s)/2,h=(s-n)/2,f=l+r,d=Math.abs(a-u)-h+r;return Math.min(Math.max(f,d),0)+Math.hypot(Math.max(f,0),Math.max(d,0))-r};var Ce=(i,e,t)=>{if(t<=0)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25},$=(i,e,t)=>-Ce(-i,-e,t),rr=(i,...e)=>(t,n,s)=>e.reduce((r,o,a)=>a===0?o(t,n,s):Ce(r,o(t,n,s),i),0);var wM=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function Ue(i,e,t,n,{classify:s=null,mix:r=null,uvScale:o=3}={}){let a=Math.ceil((t[0]-e[0])/n)+1,c=Math.ceil((t[1]-e[1])/n)+1,l=Math.ceil((t[2]-e[2])/n)+1,u=new Float32Array(a*c*l),h=(A,w,P)=>A+a*(w+c*P);for(let A=0;A<l;A++){let w=e[2]+A*n;for(let P=0;P<c;P++){let H=e[1]+P*n;for(let U=0;U<a;U++)u[h(U,P,A)]=i(e[0]+U*n,H,w)}}let f=new Int32Array((a-1)*(c-1)*(l-1)).fill(-1),d=(A,w,P)=>A+(a-1)*(w+(c-1)*P),p=[],x=new Float32Array(8);for(let A=0;A<l-1;A++)for(let w=0;w<c-1;w++)for(let P=0;P<a-1;P++){let H=0;for(let G=0;G<8;G++)x[G]=u[h(P+(G&1),w+(G>>1&1),A+(G>>2&1))],x[G]<0&&(H|=1<<G);if(H===0||H===255)continue;let U=0,F=0,L=0,B=0;for(let[G,q]of wM){if(x[G]<0==x[q]<0)continue;let ee=x[G]/(x[G]-x[q]);U+=(G&1)+((q&1)-(G&1))*ee,F+=(G>>1&1)+((q>>1&1)-(G>>1&1))*ee,L+=(G>>2&1)+((q>>2&1)-(G>>2&1))*ee,B++}f[d(P,w,A)]=p.length/3,p.push(e[0]+(P+U/B)*n,e[1]+(w+F/B)*n,e[2]+(A+L/B)*n)}let m=n*.25,g=(A,w,P,H)=>{H[0]=i(A+m,w,P)-i(A-m,w,P),H[1]=i(A,w+m,P)-i(A,w-m,P),H[2]=i(A,w,P+m)-i(A,w,P-m);let U=Math.hypot(H[0],H[1],H[2])||1;H[0]/=U,H[1]/=U,H[2]/=U},y=[0,0,0],v=new Float32Array(p.length);for(let A=0;A<p.length;A+=3){for(let w=0;w<2;w++){let P=i(p[A],p[A+1],p[A+2]);g(p[A],p[A+1],p[A+2],y);let H=Math.max(-n,Math.min(n,P));p[A]-=y[0]*H,p[A+1]-=y[1]*H,p[A+2]-=y[2]*H}g(p[A],p[A+1],p[A+2],y),v[A]=y[0],v[A+1]=y[1],v[A+2]=y[2]}let M=[],b=(A,w,P)=>{let H=p[A*3],U=p[A*3+1],F=p[A*3+2],L=p[w*3]-H,B=p[w*3+1]-U,G=p[w*3+2]-F,q=p[P*3]-H,ee=p[P*3+1]-U,Z=p[P*3+2]-F,te=B*Z-G*ee,ne=G*q-L*Z,de=L*ee-B*q,he=v[A*3]+v[w*3]+v[P*3],He=v[A*3+1]+v[w*3+1]+v[P*3+1],pt=v[A*3+2]+v[w*3+2]+v[P*3+2];te*he+ne*He+de*pt<0?M.push(A,P,w):M.push(A,w,P)},E=(A,w,P,H)=>{A<0||w<0||P<0||H<0||(b(A,w,P),b(A,P,H))};for(let A=1;A<l-1;A++)for(let w=1;w<c-1;w++)for(let P=0;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P+1,w,A)]<0&&E(f[d(P,w-1,A-1)],f[d(P,w,A-1)],f[d(P,w,A)],f[d(P,w-1,A)]);for(let A=1;A<l-1;A++)for(let w=0;w<c-1;w++)for(let P=1;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P,w+1,A)]<0&&E(f[d(P-1,w,A-1)],f[d(P,w,A-1)],f[d(P,w,A)],f[d(P-1,w,A)]);for(let A=0;A<l-1;A++)for(let w=1;w<c-1;w++)for(let P=1;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P,w,A+1)]<0&&E(f[d(P-1,w-1,A)],f[d(P,w-1,A)],f[d(P,w,A)],f[d(P-1,w,A)]);let _=new Float32Array(p.length/3*2);for(let A=0,w=0;A<p.length;A+=3,w+=2){let P=Math.abs(v[A]),H=Math.abs(v[A+1]),U=Math.abs(v[A+2]);P>=H&&P>=U?(_[w]=p[A+2]*o,_[w+1]=p[A+1]*o):H>=U?(_[w]=p[A]*o,_[w+1]=p[A+2]*o):(_[w]=p[A]*o,_[w+1]=p[A+1]*o)}let S=new Ot;if(S.setAttribute("position",new Je(p,3)),S.setAttribute("normal",new Je(v,3)),S.setAttribute("uv",new Je(_,2)),r){let A=new Float32Array(p.length/3);for(let w=0;w<p.length;w+=3)A[w/3]=r(p[w],p[w+1],p[w+2],v[w],v[w+1],v[w+2]);S.setAttribute("aMix",new Je(A,1))}if(!s)return S.setIndex(new on(Uint32Array.from(M),1)),S;let R=[];for(let A=0;A<M.length;A+=3){let w=M[A]*3,P=M[A+1]*3,H=M[A+2]*3,U=s((p[w]+p[P]+p[H])/3,(p[w+1]+p[P+1]+p[H+1])/3,(p[w+2]+p[P+2]+p[H+2])/3,(v[w]+v[P]+v[H])/3,(v[w+1]+v[P+1]+v[H+1])/3,(v[w+2]+v[P+2]+v[H+2])/3)||0;(R[U]||=[]).push(M[A],M[A+1],M[A+2])}let T=R.reduce((A,w)=>A+(w?w.length:0),0),C=new Uint32Array(T),I=0;return R.forEach((A,w)=>{!A||!A.length||(S.addGroup(I,A.length,w),C.set(A,I),I+=A.length)}),S.setIndex(new on(C,1)),S}function Tt(i,e,t,n=1){let s=e.clone(),r=0;for(let o=0;o<200&&r<n;o++){let a=i(s.x,s.y,s.z);if(a>-1e-4&&a<1e-4)break;let c=Math.max(Math.abs(a)*.7,1e-4)*Math.sign(-a);s.addScaledVector(t,c),r+=Math.abs(c)}return s}var RM=Yt(512,.7),Gn=(i,e,t)=>new k(i,e,t),AM=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function CM(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-liberty",t}function PM(){let i=new ve({color:2829619,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08});return{bud:CM(i,{color:1316120,roughness:.6,metalness:0,clearcoat:.1}),silicone:new ve({side:Ut,color:1908258,roughness:.48,sheen:.5,sheenColor:new Q(7041152),sheenRoughness:.5}),nozzleMesh:new xe({color:328966,roughness:.9}),case:new ve({color:1447706,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,bumpMap:RM,bumpScale:.05,sheen:.08,sheenColor:new Q(5264476),sheenRoughness:.8}),inner:new ve({color:526603,roughness:.38,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.45}),dark:new xe({color:197380,roughness:1}),gold:new ve({color:14264671,metalness:1,roughness:.25}),glass:new ve({color:855568,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}var an={top:.1,bottom:-.5,wTop:.074,wBot:.064,t:.052,rr:.03},Hc={c:Gn(-.105,.035,-.01),r:.138},mi={a:Gn(-.15,.01,.01),b:Gn(-.215,-.02,.05),r:.056};function IM(){let i=(o,a,c)=>{let l=Math.max(an.bottom,Math.min(an.top,a)),u=(l-an.bottom)/(an.top-an.bottom),h=an.wBot+(an.wTop-an.wBot)*u,d=Math.hypot(a-l,c)-h+an.rr,p=Math.abs(o)-an.t+an.rr;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-an.rr},e=bn(Hc.c.x,Hc.c.y,Hc.c.z,Hc.r),t=qe(mi.a.x,mi.a.y,mi.a.z,mi.b.x,mi.b.y,mi.b.z,mi.r),n=Rt(an.t,an.bottom+.075,0,.012,.018,.008,.007);return{f:(o,a,c)=>{let l=Ce(i(o,a,c),e(o,a,c),.07);return l=Ce(l,t(o,a,c),.05),l=$(l,-n(o,a,c),.003),l},mix:o=>AM(-.045,-.075,o)}}function LM(i,e){let t=new Y,n=[new re(.03,0)];for(let o=0;o<=24;o++){let a=o/24;n.push(new re(.044+.062*Math.sin(Math.min(1,(1-a)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,a*5)),a*.12))}let s=e(new O(new gt(n,48).rotateZ(Math.PI/2),i.silicone),"tips");s.scale.set(1,1,1.12);let r=new O(new St(.036,28).rotateY(-Math.PI/2),i.nozzleMesh);return r.position.x=-.118,t.add(s,r),t}function DM(i,e,t){let n=IM(),s=Fe("liberty-bud",()=>Ue(n.f,[-.33,-.6,-.2],[.09,.22,.2],.0056,{mix:y=>n.mix(y)})),r=new Y,o=t(new O(s,e.bud),"mics"),a=new Y;a.add(LM(e,t));let c=new k().subVectors(mi.b,mi.a).normalize();a.position.copy(mi.b).addScaledVector(c,.01),a.quaternion.setFromUnitVectors(Gn(-1,0,0),c);let l=a.position.x,u=new Y,h=[];for(let y=0;y<=16;y++)h.push(new re(.012+y/16*.1,-.018*Math.pow(1-y/16,1.5)));u.add(t(new O(new gt(h,48).rotateZ(Math.PI/2),e.driver),"driver"));let f=t(new O(new pe(.042,.042,.035,32).rotateZ(Math.PI/2),e.magnet),"driver");f.position.x=.03,u.add(f),u.position.set(-.12,.03,0),u.visible=!1;let d=u.position.x,p=new O(jt(.052,.17,4,()=>0,{rings:10,seg:64}),Qt([7,26]));p.rotation.y=Math.PI/2,p.position.set(an.t+.0015,-.06,0),p.userData.part="touch",p.userData.side=i==="R"?1:0,p.renderOrder=2;let x=new xe({color:131586,roughness:1,emissive:new Q(0)}),m=t(new O(new It(.006,.02,4,10),x),"mics");m.position.set(an.t-.004,an.bottom+.075,0);let g=t(new O(new It(.004,.024,4,10).rotateX(Math.PI/2),x),"mics");return g.position.set(0,an.top+an.wTop-.006,0),r.add(o,a,u,p,m,g),r.rotation.set(.1,0,-.08),r.position.y=.16,{group:r,head:o,tipGroup:a,driverGroup:u,touch:p,micMat:x,tipBase:l,drvBase:d}}var Wu={hw:.6,hd:.47,r:.36,H:.9,LH:.34,rr:.24},hf=.0105;function HM(){let{hw:i,hd:e,r:t,H:n,LH:s,rr:r}=Wu,o=n-s,a=.03,c=.005,l=rt(i,e,t,0,n,r),u=(y,v,M)=>{let b=1+.045*Math.max(0,Math.min(1,(o-v)/o))-.02*Math.max(0,(v-o)/s),E=.04*Math.max(0,Math.min(1,(v-o)/s))*Math.max(0,1-(y/i)**2-(M/e)**2*.5);return l(y/b,v,M/b)*b-E},h=rt(i-a,e-a,t-a,o-.2,n-a-.01,Math.max(.03,r-a)),f=rt(i-a,e-a,t-a,o-.035,o+.2,.012),d=[-.26,.26].map(y=>{let v=ct(y,o-.08,-.17,.16,.14,.17),M=qe(y,o-.12,-.08,y,o-.2,.24,.085);return(b,E,_)=>Ce(v(b,E,_),M(b,E,_),.05)}),p=Rt(0,o-.085,e+.02,.12,.024,.06,.022),x=Rt(0,.1,e+.04,.05,.016,.06,.014);return{HB:o,outer:u,base:(y,v,M)=>{let b=$(u(y,v,M),v-(o-c),.008);return b=$(b,-f(y,v,M),.01),b=$(b,-Math.min(d[0](y,v,M),d[1](y,v,M)),.025),b=$(b,-p(y,v,M),.004),b=$(b,-x(y,v,M),.003),b},lid:(y,v,M)=>$($(u(y,v,M),o+c-v,.008),-h(y,v,M),.012)}}function NM(i,e){let t=HM(),{hw:n,hd:s,H:r}=Wu,o=t.HB,a=(y,v,M)=>t.outer(y,v,M)<-.012?1:0,c=.06,l=Fe("liberty-case",()=>Ue(t.base,[-n-c,-c,-s-c],[n+c,o+.02,s+c],hf,{classify:a})),u=Fe("liberty-lid",()=>Ue(t.lid,[-n-c,o-.02,-s-c],[n+c,r+.08,s+c],hf,{classify:a}).translate(0,-o,s)),h=new Y;h.position.y=-1.02,h.add(e(new O(l,[i.case,i.inner]),"case"));let f=new Y;f.position.set(0,o,-s),f.add(e(new O(u,[i.case,i.inner]),"case")),f.rotation.x=-1.9,h.add(f);for(let y of[-.26,.26])for(let v of[-.022,.022]){let M=new O(new pe(.009,.009,.012,14),i.gold);M.position.set(y+v,o-.2-.085+.012,.2),h.add(M)}let d=Tt(t.base,Gn(0,o-.085,0),Gn(0,0,1),1).z,p=new O(new It(.018,.2,6,16).rotateZ(Math.PI/2),i.glass);p.scale.z=.4,p.position.set(0,o-.085,d+.004),p.userData.part="case",h.add(p);let x=[-.07,0,.07].map(y=>{let v=new O(new It(.008,.052,4,10).rotateZ(Math.PI/2),new wt({color:0,toneMapped:!1}));return v.scale.z=.4,v.position.set(y,o-.085,d+.001),v.userData.part="case",h.add(v),v}),m=Tt(t.base,Gn(0,.1,0),Gn(0,0,1),1).z,g=new O(new It(.011,.07,4,12).rotateZ(Math.PI/2),i.dark);return g.scale.z=.3,g.position.set(0,.1,m-.004),h.add(g),{caseGroup:h,lidPivot:f,leds:x,HB:o}}function ff(){let i=PM(),e={},t=new Y;t.name="earbuds";let n=(_,S)=>{_.userData.part=S,_.castShadow=!0;let R=T=>{let C=T.clone();return T.onBeforeCompile!==Pt.prototype.onBeforeCompile&&(C.onBeforeCompile=T.onBeforeCompile,C.customProgramCacheKey=T.customProgramCacheKey),C};_.material=Array.isArray(_.material)?_.material.map(R):R(_.material);for(let T of[_.material].flat())(e[S]||=new Set).add(T);return _},{caseGroup:s,lidPivot:r,leds:o,HB:a}=NM(i,n);t.add(s);let c={};for(let _ of["L","R"]){let S=_==="R"?1:-1,R=new Y;R.position.set(S*.6,.12,.05);let T=new Y,C=DM(_,i,n);C.group.scale.x=S,T.add(C.group),T.rotation.y=-S*.4,R.add(T),t.add(R),c[_]={...C,sideGroup:R,mount:T}}t.position.y=.1,t.scale.setScalar(1.12);let l=new Q,u={},h=0,f=0,d=1,p=1,x="off",m=new Q(16777215),g=0,y=0,v=0,M=[c.L.touch,c.R.touch],b=new Set([c.L.micMat,c.R.micMat]),E={root:t,sides:c,parts:e,touchPanel:c.R.touch,touchPanels:M,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.36,.5,.44],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.25,polar:1.35,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.4,maxR:12},anchors:{touch:()=>c.R.touch.localToWorld(Gn(0,.06,0)),mics:()=>c.L.head.localToWorld(Gn(an.t,an.bottom+.075,0)),tips:()=>c.R.tipGroup.localToWorld(Gn(-.13,0,0)),case:()=>s.localToWorld(Gn(.42,a*.6,Wu.hd)),driver:()=>c.R.driverGroup.localToWorld(Gn(0,.09,0))},setExplode(_){f=_?1:0},toggleSwivel(){p=p?0:1},setExtend(){},setLed(_,S){x=_,S&&m.set(S)},setMicGlow(_){y=_?1:0},thump(_=1){v=Math.max(v,_)},ripple(_,S,R){(R||E.touchPanel).material.uniforms.uRipple.value.set(_.x,_.y,S)},swipe(_,S,R){E.touchPanel.material.uniforms.uSwipe.value.set(_,S,0,R)},get exploded(){return h},update(_,S,R){let T=1-Math.pow(.0015,_);h+=(f-h)*T*.9;let C=df(h);d+=(Math.max(p,C)-d)*T*.7,r.rotation.x=-1.9*df(d);for(let P of["L","R"]){let H=c[P],U=P==="R"?1:-1,F=Math.sin(S*1.1+(U>0?0:1.7))*.03;H.sideGroup.position.set(U*(.6+.3*C),.12+.3*C+F,.05),H.tipGroup.position.x=H.tipBase-.28*C,H.driverGroup.visible=C>.02,H.driverGroup.position.x=H.drvBase-.16*C;let L=1+v*.02;H.group.scale.set(U*L,L,L)}v*=Math.pow(.02,_);for(let[P,H]of Object.entries(e)){u[P]=(u[P]||0)+((E.hover===P?1:0)-(u[P]||0))*T,l.copy(E.accent).multiplyScalar(.13*u[P]);for(let U of H)U.emissive&&!b.has(U)&&U.emissive.copy(l)}for(let P of M){let H=P.material.uniforms;H.uTime.value=S,H.uColor.value.copy(E.accent),H.uHoverAmt.value+=((E.hover==="touch"?1:0)-H.uHoverAmt.value)*T,H.uEnabled.value+=((R.touchPanel?1:.15)-H.uEnabled.value)*T}g+=(y-g)*T;let I=g*(.55+.45*Math.sin(S*5));for(let P of b)P.emissive.copy(E.accent).multiplyScalar(I*1.6+.13*(u.mics||0));let A=R.caseBattery,w=A==null||A>=4?3:A>=2?2:1;o.forEach((P,H)=>{let U=0;x==="connected"?U=H<w?.9:0:x==="pairing"?U=Math.sin(S*12)>0?1:0:x==="charging"&&(U=H<w?.4+.6*(.5+.5*Math.sin(S*2-H*.6)):0),P.material.color.copy(m).multiplyScalar(U*3)})}};return t.traverse(_=>{_.isMesh&&_.userData.part&&E.pickables.push(_)}),E.pickables.push(...M.filter(_=>!E.pickables.includes(_))),E}var df=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var xf=Yt(512,.7);function UM(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new hn(t);return n.colorSpace=Bt,n.anisotropy=4,n}var pf=(i,e,t=9)=>UM(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),yf={wfxm5:{body:{color:1052947,roughness:.16,clearcoat:1,clearcoatRoughness:.06},face:{color:1513499,roughness:.72,bump:.1},case:{color:1710878,roughness:.8,bump:.22},tip:"foam"},wfxm4:{body:{color:1316120,roughness:.58,clearcoat:.2,clearcoatRoughness:.5,bump:.08},face:{color:1052947,roughness:.45,clearcoat:.5},case:{color:1513499,roughness:.62,bump:.12},tip:"foam"},linkbuds:{body:{color:3421754,roughness:.82,bump:.2},face:{color:3421754,roughness:.82,bump:.2},case:{color:3619133,roughness:.82,bump:.22},tip:"silicone"}};function Nc(i){return new ve({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?xf:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new Q(5922408),sheenRoughness:.7})}var Bc=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function BM(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function FM(i){let e=yf[i];return{body:Nc(e.body),face:Nc(e.face),shell:BM(Nc(e.body),e.face),case:Nc(e.case),inner:new xe({color:526346,roughness:.85}),foam:new xe({color:1842464,roughness:1,bumpMap:xf,bumpScale:.9}),silicone:new ve({color:2303016,roughness:.5,sheen:.5,sheenColor:new Q(7041152)}),sleeve:new xe({color:2002802,roughness:.45}),copper:new ve({color:13145208,metalness:.9,roughness:.32}),roseGrille:new ve({map:pf("#d7a894","#5a3b30",8),metalness:.7,roughness:.4}),darkGrille:new xe({map:pf("#2c2e32","#060607",7),roughness:.7}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}function Xu(i,e,t){let n=new Y,s=t(new O(new pe(.05,.06,.12,32).rotateZ(Math.PI/2),e.inner),"tips");s.position.x=-.04,n.add(s);let r=[];if(i==="foam")for(let l=0;l<=24;l++){let u=l/24,h=.072+.014*Math.sin(Math.min(1,u/.7)*Math.PI*.5),f=u<.7?1:Math.sqrt(Math.max(0,1-((u-.7)/.3)**2));r.push(new re(Math.max(.036,h*(.45+.55*f)),u*.17))}else for(let l=0;l<=24;l++){let u=l/24;r.push(new re(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=t(new O(new gt(r,48).rotateZ(Math.PI/2),i==="foam"?e.foam:e.silicone),"tips");o.position.x=-.06,n.add(o);let a=new O(new pe(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),e.sleeve);a.position.x=i==="foam"?-.215:-.185;let c=new O(new St(.03,24).rotateY(-Math.PI/2),e.inner);return c.position.x=a.position.x-.02,n.add(a,c),n}function qu(i,e,t,n){let s=new O(jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Qt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function Yu(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var rn=(i,e,t)=>new k(i,e,t),Zu=.0058,xo=(i,e)=>(i.quaternion.setFromUnitVectors(rn(0,1,0),e),i),OM=(i,e,t,n,s=.004)=>(r,o,a)=>{let c=r-i.x,l=o-i.y,u=a-i.z,h=c*e.x+l*e.y+u*e.z,d=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s};function zM(i){let e=rn(0,1,0).addScaledVector(i,-i.y).normalize(),t=new k().crossVectors(i,e).normalize();return{up:e,fwd:t}}function $u(i,e,t){let n=new k().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(rn(-1,0,0),n)}function GM(){let i=rn(.93,.1,.36).normalize(),e=.112,t=ct(0,0,0,.2,.214,.232),n=ct(-.09,.025,-.045,.15,.158,.158),s=rn(-.1,.04,-.06),r=rn(-.212,.074,-.112),o=qe(s.x,s.y,s.z,r.x,r.y,r.z,.05),{up:a,fwd:c}=zM(i),l=i.clone().multiplyScalar(e),u=l.clone().addScaledVector(a,-.072).addScaledVector(c,.072),h=rn(.015,.212,-.03),f=qe(h.x-.022,h.y,h.z,h.x+.022,h.y,h.z,.007);return{f:(p,x,m)=>{let g=Ce(t(p,x,m),n(p,x,m),.06);return g=Ce(g,o(p,x,m),.05),g=$(g,p*i.x+x*i.y+m*i.z-e,.024),g=$(g,-f(p,x,m),.004),g},n:i,D:e,c0:l,up:a,fwd:c,micAt:u,topMic:h,sA:s,sB:r}}function kM(i,e,t){let n=GM(),s=Fe("xm5",()=>Ue(n.f,[-.3,-.24,-.29],[.17,.25,.26],Zu,{mix:(x,m,g,y,v,M)=>Bc(.84,.95,y*n.n.x+v*n.n.y+M*n.n.z)*Bc(n.D-.014,n.D-.004,x*n.n.x+m*n.n.y+g*n.n.z)})),r=new Y,o=t(new O(s,e.shell),"mics"),a=new Y;a.quaternion.setFromUnitVectors(rn(1,0,0),n.n),a.position.copy(n.c0).addScaledVector(n.n,.0015);let c=qu(.15,.158,0,i);a.add(c);let l=e.roseGrille.clone();l.emissive=new Q(0);let u=t(xo(new O(new pe(.031,.031,.006,48),l),n.n),"mics");u.position.copy(n.micAt).addScaledVector(n.n,.0018);let h=xo(new O(new Jt(.032,.0025,8,48).rotateX(Math.PI/2),e.copper),n.n);h.position.copy(n.micAt).addScaledVector(n.n,.0018);let f=new O(new It(.0045,.04,4,12).rotateZ(Math.PI/2),e.inner);f.position.copy(n.topMic).add(rn(0,-.004,0));let d=Xu("foam",e,t);$u(d,n.sA,n.sB);let p=Yu(e,t);return p.position.set(-.08,.02,-.02),r.add(o,a,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new Y,touch:c,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function VM(){let i=Hn(.02,0,0,.228,.095,.05),e=ct(-.09,-.03,.02,.15,.17,.17),t=rn(.3,.42,.86).normalize(),n=rn(0,.11,.1),s=n.clone().addScaledVector(t,.1),r=qe(n.x,n.y,n.z,s.x,s.y,s.z,.048),o=rn(-.12,-.06,.03),a=rn(-.232,-.08,.066),c=qe(o.x,o.y,o.z,a.x,a.y,a.z,.052),l=rn(.115,-.15,.09),u=qe(l.x,l.y-.008,l.z-.02,l.x,l.y+.008,l.z+.02,.011);return{f:(f,d,p)=>{let x=Ce(i(f,d,p),e(f,d,p),.07);return x=Ce(x,$(r(f,d,p),f*t.x+d*t.y+p*t.z-(s.x*t.x+s.y*t.y+s.z*t.z),.012),.04),x=Ce(x,c(f,d,p),.05),x=$(x,-u(f,d,p),.003),x},L:t,P1:s,sA:o,sB:a,pillAt:l}}function WM(i,e,t){let n=VM(),s=Fe("xm4",()=>Ue(n.f,[-.31,-.26,-.26],[.16,.27,.27],Zu,{mix:(x,m,g,y)=>Bc(.9,.97,y)*Bc(.095,.108,x)})),r=new Y,o=t(new O(s,e.shell),"mics"),a=new O(new Jt(.2,.0028,8,160).rotateY(Math.PI/2),e.inner);a.position.x=.1135,r.add(a);let c=qu(.19,.19,0,i);c.position.x=.1165;let l=e.copper.clone();l.emissive=new Q(0);let u=t(xo(new O(new Jt(.033,.009,12,48).rotateX(Math.PI/2),l),n.L),"mics");u.position.copy(n.P1).addScaledVector(n.L,.046);let h=xo(new O(new pe(.026,.026,.004,32),e.darkGrille),n.L);h.position.copy(u.position).addScaledVector(n.L,-.002);let f=t(new O(new It(.008,.04,4,12),l),"mics");f.material=u.material,f.position.copy(n.pillAt).add(rn(-.004,0,0)),f.rotation.x=Math.atan2(.04,.016);let d=Xu("foam",e,t);$u(d,n.sA,n.sB);let p=Yu(e,t);return p.position.set(-.08,0,0),r.add(o,c,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new Y,touch:c,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function XM(){let i=rn(.04,.06,-.04),e=.19,t=bn(i.x,i.y,i.z,e),n=rn(-.07,-.075,.085),s=ct(n.x,n.y,n.z,.14,.125,.145),r=rn(-.13,-.08,.1),o=rn(-.232,-.085,.122),a=qe(r.x,r.y,r.z,o.x,o.y,o.z,.05),c=(d,p,x)=>Ce(Ce(t(d,p,x),s(d,p,x),.028),a(d,p,x),.045),l=rn(.42,.05,.9).normalize(),u=Tt(c,n.clone(),l,.3),h=OM(u,l,.046,.009);return{f:(d,p,x)=>$(c(d,p,x),-h(d,p,x),.005),BC:i,RB:e,G:u,gDir:l,sA:r,sB:o}}function qM(i,e,t){let n=XM(),s=Fe("linkbuds",()=>Ue(n.f,[-.3,-.23,-.26],[.26,.28,.27],Zu)),r=new Y,o=t(new O(s,e.body),"touch"),a=rn(1,.15,-.05).normalize(),c=qu(.14,.14,n.RB-Math.sqrt(n.RB*n.RB-.14*.14),i),l=new Y;l.quaternion.setFromUnitVectors(rn(1,0,0),a),l.position.copy(n.BC).addScaledVector(a,Math.sqrt(n.RB*n.RB-.14*.14)+.0015),l.add(c);let u=e.darkGrille.clone();u.emissive=new Q(0);let h=t(xo(new O(new pe(.044,.044,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=Xu("silicone",e,t);$u(f,n.sA,n.sB);let d=Yu(e,t);return d.position.set(-.1,-.08,.1),r.add(o,l,h,f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new Y,touch:c,micMat:h.material,tipBase:f.position.x,drvBase:d.position.x}}var YM={wfxm5:kM,wfxm4:WM,linkbuds:qM},Uc={wfxm5:{hw:.61,hd:.31,r:.29,rr:.19,H:.66,LH:.25,dome:.025,well:[.26,.15,.17,.14],notch:!1},wfxm4:{hw:.67,hd:.36,r:.33,rr:.16,H:.62,LH:.22,dome:.05,well:[.29,.17,.18,.16],notch:!0},linkbuds:{hw:.62,hd:.3,r:.17,rr:.12,H:.74,LH:.27,dome:0,well:[.27,.16,.2,.15],notch:!0}},mf=.0105;function ZM(i){let e=Uc[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:c}=e,l=o-a,u=.028,h=.005,f=rt(t,n,s,0,o,r),d=(T,C,I)=>f(T,C,I)-(c?c*Math.max(0,Math.min(1,(C-l)/a))*Math.max(0,1-(T/t)**2):0),p=rt(t-u,n-u,s-u,l-.2,o-u-.01,Math.max(.02,r-u)),x=rt(t-u,n-u,s-u,l-.03,l+.2,.01),[m,g,y,v]=e.well,M=ct(-m,l-.03,0,g,y,v),b=ct(m,l-.03,0,g,y,v),E=Rt(0,l*.42,-n,.048,.015,.03,.013),_=Rt(0,l-h,n,.075,.011,.03,.009);return{C:e,HB:l,outer:d,base:(T,C,I)=>{let A=$(d(T,C,I),C-(l-h),.008);return A=$(A,-x(T,C,I),.008),A=$(A,-Math.min(M(T,C,I),b(T,C,I)),.02),A=$(A,-E(T,C,I),.003),e.notch&&(A=$(A,-_(T,C,I),.004)),A},lid:(T,C,I)=>$($(d(T,C,I),l+h-C,.008),-p(T,C,I),.01)}}function $M(i,e,t){let n=ZM(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,c=(y,v,M)=>n.outer(y,v,M)<-.012?1:0,l=.03,u=Fe(`case-${i}`,()=>Ue(n.base,[-s-l,-l,-r-l],[s+l,a+.02,r+l],mf,{classify:c})),h=Fe(`lid-${i}`,()=>Ue(n.lid,[-s-l,a-.02,-r-l],[s+l,o+.08,r+l],mf,{classify:c}).translate(0,-a,r)),f=new Y;f.position.y=-1;let d=t(new O(u,[e.case,e.inner]),"case"),p=t(new O(h,[e.case,e.inner]),"case");f.add(d);for(let y of[-Uc[i].well[0],Uc[i].well[0]])for(let v of[-.025,.025]){let M=new O(new pe(.008,.008,.01,12),e.copper);M.position.set(y,a-.03-Uc[i].well[2]+.012,v),f.add(M)}let x=new Y;x.position.set(0,a,-r),x.add(p),x.rotation.x=-1.9,f.add(x);let m=[],g=new wt({color:0,toneMapped:!1});if(i==="wfxm4"){let y=new O(new It(.006,.12,4,12).rotateZ(Math.PI/2),g);y.position.set(0,a-.045,r+.001),f.add(y),m.push(y)}else{let y=new O(new Gt(.011,14,10),g);y.scale.z=.4,y.position.set(0,a*.6,r+.001),f.add(y),m.push(y)}for(let y of m)y.userData.part="case";return{caseGroup:f,lidPivot:x,leds:m,HB:a,D:r*2}}function Fc(i="wfxm5"){yf[i]||(i="wfxm5");let e=FM(i),t={},n=new Y;n.name="sony-buds-"+i;let s=(T,C)=>{T.userData.part=C,T.castShadow=!0;let I=A=>{let w=A.clone();return A.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(w.onBeforeCompile=A.onBeforeCompile,w.customProgramCacheKey=A.customProgramCacheKey),w};T.material=Array.isArray(T.material)?T.material.map(I):I(T.material);for(let A of[T.material].flat())(t[C]||=new Set).add(A);return T},{caseGroup:r,lidPivot:o,leds:a,HB:c,D:l}=$M(i,e,s);n.add(r);let u={};for(let T of["L","R"]){let C=T==="R"?1:-1,I=new Y;I.position.set(C*.62,.12,.05);let A=new Y,w=YM[i](T,e,s);w.group.scale.x=C,A.add(w.group),A.rotation.y=-C*.35,I.add(A),n.add(I),u[T]={...w,sideGroup:I,mount:A}}n.position.y=.1,n.scale.setScalar(1.15);let h=new Q,f={},d=0,p=0,x=1,m=1,g="off",y=new Q(16777215),v=0,M=0,b=0,E=(T,C,I)=>new k(T,C,I),_=[u.L.touch,u.R.touch],S=new Set([u.L.micMat,u.R.micMat]),R={root:n,sides:u,parts:t,touchPanel:u.R.touch,touchPanels:_,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>u.R.touch.localToWorld(E(0,.06,0)),mics:()=>u.L.head.localToWorld(E(.12,.2,0)),tips:()=>u.R.tipGroup.localToWorld(E(-.22,0,0)),case:()=>r.localToWorld(E(.42,c*.6,l/2)),driver:()=>u.R.driverGroup.localToWorld(E(0,.09,0))},setExplode(T){p=T?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(T,C){g=T,C&&y.set(C)},setMicGlow(T){M=T?1:0},thump(T=1){b=Math.max(b,T)},ripple(T,C,I){(I||R.touchPanel).material.uniforms.uRipple.value.set(T.x,T.y,C)},swipe(T,C,I){R.touchPanel.material.uniforms.uSwipe.value.set(T,C,0,I)},get exploded(){return d},update(T,C,I){let A=1-Math.pow(.0015,T);d+=(p-d)*A*.9;let w=gf(d);x+=(Math.max(m,w)-x)*A*.7,o.rotation.x=-1.9*gf(x);for(let H of["L","R"]){let U=u[H],F=H==="R"?1:-1,L=Math.sin(C*1.1+(F>0?0:1.7))*.03;U.sideGroup.position.set(F*(.62+.3*w),.12+.3*w+L,.05),U.tipGroup.position.x=U.tipBase-.3*w,U.driverGroup.visible=w>.02,U.driverGroup.position.x=U.drvBase-.16*w;let B=1+b*.02;U.group.scale.set(F*B,B,B)}b*=Math.pow(.02,T);for(let[H,U]of Object.entries(t)){f[H]=(f[H]||0)+((R.hover===H?1:0)-(f[H]||0))*A,h.copy(R.accent).multiplyScalar(.13*f[H]);for(let F of U)F.emissive&&!S.has(F)&&F.emissive.copy(h)}for(let H of _){let U=H.material.uniforms;U.uTime.value=C,U.uColor.value.copy(R.accent),U.uHoverAmt.value+=((R.hover==="touch"?1:0)-U.uHoverAmt.value)*A,U.uEnabled.value+=((I.touchPanel?1:.15)-U.uEnabled.value)*A}v+=(M-v)*A;let P=v*(.55+.45*Math.sin(C*5));for(let H of S)H.emissive.copy(R.accent).multiplyScalar(P*1.2+.13*(f.mics||0));a.forEach(H=>{let U=0;g==="connected"?U=.9:g==="pairing"?U=Math.sin(C*12)>0?1:0:g==="charging"&&(U=.4+.6*(.5+.5*Math.sin(C*2))),H.material.color.copy(y).multiplyScalar(U*3)})}};return n.traverse(T=>{T.isMesh&&T.userData.part&&R.pickables.push(T)}),R.pickables.push(..._.filter(T=>!R.pickables.includes(T))),R}var gf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Ef=Yt(512,.7),en=(i,e,t)=>new k(i,e,t),Ku=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},_f=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function bf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new hn(n);return s.colorSpace=Bt,s.anisotropy=4,s}var JM=(i,e,t=8)=>bf(128,128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),KM=i=>bf(64,64,(t,n)=>{t.clearRect(0,0,n,n),t.fillStyle="rgba(200,204,212,0.8)",t.font="600 46px 'Segoe UI', Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,n/2,n/2+2)}),yo={buds:{body:{color:1776670,roughness:.62,bump:.18},gloss:{color:657932,roughness:.07,clearcoat:1},case:{color:1842463,roughness:.66,bump:.1},cap:{rv:.045,rr:.07,rot:.35,D:.105,t:.009},dome:.012,mics:1},budsplus:{body:{color:1381912,roughness:.56,bump:.16},gloss:{color:526346,roughness:.06,clearcoat:1},case:{color:1513498,roughness:.56,bump:.16},cap:{rv:.058,rr:.066,rot:.55,D:.1,t:.009},dome:.03,mics:2}};function Oc(i){return new ve({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.4,bumpMap:i.bump?Ef:null,bumpScale:i.bump||0,sheen:.12,sheenColor:new Q(5198684),sheenRoughness:.7})}function Mf(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbcTwoTone",t}function jM(i){let e=yo[i];return{body:Oc(e.body),shell:Mf(Oc({...e.body,clearcoat:0}),e.gloss),case:Oc(e.case),caseShell:Mf(Oc(e.case),{color:789518,roughness:.8,clearcoat:0}),inner:new xe({color:723725,roughness:.78,bumpMap:Ef,bumpScale:.1}),silicone:new ve({color:1710878,roughness:.5,sheen:.1,sheenColor:new Q(3158842),side:Ut}),hole:new xe({color:131587,roughness:.9}),gold:new ve({color:14201438,metalness:1,roughness:.28}),grille:new xe({map:JM("#34363b","#050506",6),roughness:.6,metalness:.4}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1}),metal:new xe({color:2763824,roughness:.38,metalness:.85})}}var QM=(i,e,t,n)=>{let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,c=t-n,l=a-c*c,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,b=m*a-o*g,E=v*v+M*M+b*b,_=g*g*a,S=y*y*a,R=Math.sign(c)*c*c*E;return Math.sign(y)*l*S>R?Math.sqrt(E+S)*u-n:Math.sign(g)*l*_<R?Math.sqrt(E+_)*u-t:(Math.sqrt(E*l*u)+g*c)*u-t}};function ev(i,e,t,n,s){let r=n[0]-t[0],o=n[1]-t[1],a=s[0]-n[0],c=s[1]-n[1],l=t[0]-s[0],u=t[1]-s[1],h=i-t[0],f=e-t[1],d=i-n[0],p=e-n[1],x=i-s[0],m=e-s[1],g=Math.max(0,Math.min(1,(h*r+f*o)/(r*r+o*o))),y=Math.max(0,Math.min(1,(d*a+p*c)/(a*a+c*c))),v=Math.max(0,Math.min(1,(x*l+m*u)/(l*l+u*u))),M=h-r*g,b=f-o*g,E=d-a*y,_=p-c*y,S=x-l*v,R=m-u*v,T=Math.sign(r*u-o*l),C=Math.min(M*M+b*b,E*E+_*_,S*S+R*R),I=Math.min(T*(h*o-f*r),T*(d*c-p*a),T*(x*u-m*l));return-Math.sqrt(C)*Math.sign(I)}function tv(i){let e=Math.abs(i.y)>.95?en(0,0,1):en(0,1,0),t=e.clone().addScaledVector(i,-e.dot(i)).normalize(),n=new k().crossVectors(i,t).normalize();return{up:t,fwd:n}}var ju=(i,e)=>(i.quaternion.setFromUnitVectors(en(0,1,0),e),i),nv=.0058,zc=en(-.1,-.004,.012),Gc=en(-.165,-.01,.02),iv=en(-.42,.66,-.62).normalize(),sv=en(-.2,.9,-.08).normalize(),Qu=(()=>{let i=iv,e=en(0,1,0).addScaledVector(i,-i.y).normalize(),t=new k().crossVectors(i,e).normalize();return new et().makeBasis(i,e,t)})(),rv=sv.clone().applyMatrix4(new et().copy(Qu).transpose()).normalize();function Sf(i){let e=yo[i].cap,t=rv.clone(),n=e.D,{up:s,fwd:r}=tv(t),o=qe(0,0,-.012,0,0,.014,.172),a=QM(en(-.01,0,0),zc,.162,.115),c=qe(zc.x,zc.y,zc.z,Gc.x,Gc.y,Gc.z,.06),l=[0,1,2].map(d=>[e.rv*Math.cos(e.rot+d*2*Math.PI/3),e.rv*Math.sin(e.rot+d*2*Math.PI/3)]),u=(d,p,x)=>{let m=Ce(o(d,p,x),a(d,p,x),.07);return m=Ce(m,c(d,p,x),.04),$(m,d*t.x+p*t.y+x*t.z-n,.03)};return{f:u,body:u,capMix:(d,p,x)=>{let m=d*t.x+p*t.y+x*t.z-n,g=d*s.x+p*s.y+x*s.z,y=d*r.x+p*r.y+x*r.z;return(1-Ku(-.004,.0015,ev(g,y,l[0],l[1],l[2])-e.rr))*Ku(-.012,-.004,m)},n:t,D:n,up:s,fwd:r,tri:l,P:e}}function ov(i,e){let t=new Y,n=e(new O(new pe(.062,.07,.03,32).rotateZ(Math.PI/2),i.silicone),"tips");n.position.x=-.012,t.add(n);let s=.1,r=[];for(let l=0;l<=20;l++){let u=l/20;r.push(new re(.07+.05*Math.sin(Math.min(1,u*1.12)*Math.PI*.68)*(1-.28*u*u),u*s))}for(let l=1;l<=8;l++){let u=l/8;r.push(new re(.115-u*.075,s-Math.sin(u*Math.PI)*.01-u*.012))}let o=e(new O(new gt(r,56).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.03,o.scale.z=.8,t.add(o);let a=new O(new St(.036,28).rotateY(-Math.PI/2),i.grille);a.position.x=-.03-s+.018;let c=new O(new pe(.04,.04,.05,28,1,!0).rotateZ(Math.PI/2),i.inner);return c.position.x=a.position.x+.025,t.add(a,c),t}function av(i,e,t,n,s,r){let o=new k().crossVectors(n,s).normalize(),a=new k().crossVectors(o,n).normalize(),c=28,l=12,u=[],h=[];for(let d=0;d<=c;d++){let p=d/c,x=p*r,m=n.clone().multiplyScalar(Math.cos(x)).addScaledVector(a,Math.sin(x)),g=Tt(t,en(0,0,0),m,.4).length(),y=(.016+.05*Math.sin(Math.PI*Math.pow(p,.7)))*.5,v=.012*(.5+.5*Math.sin(Math.PI*p));for(let M=0;M<l;M++){let b=M/l*Math.PI*2,E=m.clone().multiplyScalar(g+.003+.004*Math.sin(Math.PI*p)+v*(.55+.45*Math.sin(b))).addScaledVector(o,Math.cos(b)*y);u.push(E.x,E.y,E.z)}}for(let d=0;d<c;d++)for(let p=0;p<l;p++){let x=d*l+p,m=d*l+(p+1)%l,g=(d+1)*l+p,y=(d+1)*l+(p+1)%l;h.push(x,g,m,m,g,y)}let f=new Ot;return f.setAttribute("position",new Je(u,3)),f.setIndex(h),f.computeVertexNormals(),e(new O(f,i.silicone),"tips")}function cv(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}function lv(i,e,t){let{tri:n,P:s,n:r,up:o,fwd:a}=i,c=[],l=72;for(let M=0;M<l;M++){let b=M/l*Math.PI*2,E=Math.cos(b),_=Math.sin(b),S=n[0],R=-1e9;for(let T of n){let C=T[0]*E+T[1]*_;C>R&&(R=C,S=T)}c.push([S[0]+s.rr*E,S[1]+s.rr*_])}let u=(s.rv+s.rr)*1.18,h=[0,0,0],f=[.5,.5],d=[];for(let[M,b]of c)h.push(0,M,b),f.push(.5+M/(2*u),.5+b/(2*u));for(let M=0;M<l;M++)d.push(0,1+M,1+(M+1)%l);let p=new Ot;p.setAttribute("position",new Je(h,3)),p.setAttribute("uv",new Je(f,2)),p.setIndex(d);let x=Qt([13,13]);x.side=Ut;let m=new O(p,x);m.userData.part="touch",m.userData.side=e==="R"?1:0,m.renderOrder=2;let g=new Y;g.quaternion.setFromRotationMatrix(new et().makeBasis(r,o,a)),g.position.copy(r).multiplyScalar(s.D+.0015),g.add(m);let y=c.map(([M,b])=>new k(.0012,M*1,b*1)),v=new O(new Yn(new An(y,!0),160,.0028,6,!0),t.hole);return v.scale.setScalar(1),g.add(v),{holder:g,touch:m}}function uv(i,e,t,n){let s=Sf(i),{n:r,D:o,up:a,fwd:c,P:l}=s,u=Fe(`gbc-bud-${i}`,()=>Ue(s.f,[-.3,-.26,-.26],[.26,.26,.26],nv,{mix:(U,F,L,B,G,q)=>s.capMix(U,F,L)})),h=new Y,f=n(new O(u,t.shell),"mics"),{holder:d,touch:p}=lv(s,e,t),x=t.hole.clone();x.emissive=new Q(0);let m=(U,F=en(0,0,0))=>{let L=U.clone().normalize(),B=Tt(s.body,F,L,.4),G=.004,q=en(s.body(B.x+G,B.y,B.z)-s.body(B.x-G,B.y,B.z),s.body(B.x,B.y+G,B.z)-s.body(B.x,B.y-G,B.z),s.body(B.x,B.y,B.z+G)-s.body(B.x,B.y,B.z-G)).normalize();return{p:B,nrm:q}},g=(U,F,L=6e-4)=>(U.position.copy(F.p).addScaledVector(F.nrm,L),ju(U,F.nrm),U),y=[],v=m(en(-.12,-.1,1));y.push(n(g(new O(new pe(.0085,.0085,.004,16),x),v),"mics"));let M=g(new O(new Jt(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),v,5e-4);if(h.add(M),yo[i].mics===2){let U=m(en(.05,.85,.4));y.push(n(g(new O(new pe(.0085,.0085,.004,16),x),U),"mics")),h.add(g(new O(new Jt(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),U,5e-4))}let b=m(en(-.4,-.55,.78)),E=g(new O(new It(.0075,.038,4,10).rotateZ(Math.PI/2),t.hole),b,5e-4);E.rotation.z+=0;let _=new Dt().setFromUnitVectors(en(0,1,0),b.nrm);E.quaternion.copy(_).multiply(new Dt().setFromEuler(new Mn(Math.PI/2,0,.5))),E.scale.set(1,1,.3),E.position.copy(b.p).addScaledVector(b.nrm,-.001);let S=en(-.5,-.05,-.86).normalize(),R=m(S),T=new Y,C=new k().crossVectors(R.nrm,en(0,1,0)).normalize(),I=new k().crossVectors(C,R.nrm).normalize();for(let[U,F]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let L=new O(new pe(.0078,.0078,.004,14),t.gold);L.position.copy(R.p).addScaledVector(C,U).addScaledVector(I,F).addScaledVector(R.nrm,4e-4),ju(L,R.nrm),T.add(L)}let A=ov(t,n);A.position.copy(Gc).add(en(.035,0,0));let w=av(t,n,s.body,en(-.74,-.2,-.64).normalize(),en(.18,.22,-.96).normalize(),1.2),P=cv(t,n);P.position.set(-.04,0,0);let H=new Kt;return h.add(f,d,...y,E,T,A,w,P),{group:h,head:f,tipGroup:A,driverGroup:P,stemGroup:new Y,touch:p,micMat:x,mics:y,tipBase:A.position.x,drvBase:P.position.x,shieldAnchor:H,S:s,contact:R,cu:C,cv:I}}var Tf={hw:.675,hd:.373,H:.51,LH:.205,rr:.125},vf=.0105,Ju=en(.335,.3,-.02),wf=()=>new et().makeTranslation(Ju.x,Ju.y,Ju.z).multiply(Qu);function hv(i){let{hw:e,hd:t,H:n,LH:s,rr:r}=Tf,o=n-s,a=.028,c=.005,l=yo[i].dome,u=rt(e,t,t-.002,0,n,r),h=(A,w,P)=>u(A,w,P)-l*Math.max(0,Math.min(1,(w-o)/s))*Math.max(0,1-(A/e)**2),f=rt(e-a,t-a,t-a-.002,o-.2,n-.058,Math.max(.02,r-a)),d=rt(e-a,t-a,t-a-.002,o-.034,o+.2,.012),p=Sf(i),x=wf().invert().elements,m=(A,w,P,H)=>{H[0]=x[0]*A+x[4]*w+x[8]*P+x[12],H[1]=x[1]*A+x[5]*w+x[9]*P+x[13],H[2]=x[2]*A+x[6]*w+x[10]*P+x[14]},g=qe(-.2,-.01,.02,-.3,-.014,.026,.115),y=[0,0,0],v=.012,M=(A,w,P)=>{m(A,w,P,y);let H=p.f(y[0],y[1],y[2])-v,U=g(y[0],y[1],y[2])-v*.4;return Ce(H,U,.04)},b=(A,w,P)=>A>=0?M(A,w,P):M(-A,w,P),E=Rt(0,o-.042,t*.52,.05,.026,.012,.01),_=Rt(0,o-.045,t+.01,.19,.03,.035,.03),S=(A,w,P)=>{let H=$(h(A,w,P),w-(o-c),.008);return H=$(H,-d(A,w,P),.008),H<.1&&w>.02&&(H=$(H,-b(A,w,P),.022)),H=$(H,-E(A,w,P),.004),H=$(H,-_(A,w,P),.01),H},R=A=>{let w=en(A,n-.058,-.03);return(P,H,U)=>{let F=(P-w.x)/.2,L=(H-w.y)/.045,B=(U-w.z)/.21;return(Math.hypot(F,L,B)-1)*.045}},T=R(-.335),C=R(.335);return{HB:o,outer:h,base:S,lid:(A,w,P)=>{let H=$($(h(A,w,P),o+c-w,.008),-f(A,w,P),.01);return w>n-.1&&(H=$(H,-Math.min(T(A,w,P),C(A,w,P)),.02)),H},S:p,T:a}}function dv(i,e,t,n){let{hw:s,hd:r,H:o}=Tf,a=hv(i),c=a.HB,l=(_,S,R)=>Ku(.004,.016,-a.outer(_,S,R)),u=.03,h=Fe(`gbc-case-${i}`,()=>Ue(a.base,[-s-u,-u,-r-u],[s+u,c+.02,r+u],vf,{mix:l})),f=Fe(`gbc-lid-${i}`,()=>Ue(a.lid,[-s-u,c-.02,-r-u],[s+u,o+.08,r+u],vf,{mix:l}).translate(0,-c,r)),d=new Y;d.position.y=-1;let p=t(new O(h,e.caseShell),"case"),x=t(new O(f,e.caseShell),"case");d.add(p);let m=t(new O(new pe(.03,.03,.3,24).rotateZ(Math.PI/2),e.metal),"case");m.position.set(0,c-.004,-r+.012),d.add(m);for(let _ of[-1,1]){let S=t(new O(new $t(.07,.05,.05),e.case),"case");S.position.set(_*.19,c-.01,-r+.016),d.add(S)}for(let _ of["L","R"]){let S=new Y;n(S,_),d.add(S),S.userData.side=_,S.userData.pinsAt=!0}let g=[];for(let[_,S]of[["L",-.13],["R",.13]]){let R=new O(new On(.06,.06).rotateX(-Math.PI/2),new wt({map:KM(_),transparent:!0,depthWrite:!1,opacity:.85}));R.position.set(S,c-.034+.0012,r*.52),d.add(R),g.push(R)}let y=new Y;y.position.set(0,c,-r),y.add(x),y.rotation.x=-1.9,d.add(y);let v=new O(new $t(.16,.012,.045),e.metal);v.position.set(0,.008,.012),y.add(v);let M=[],b=(_,S,R,T,C)=>{let I=new O(new Gt(_,14,10),new wt({color:0,toneMapped:!1}));return I.scale.z=C,I.position.set(S,R,T),I.userData.part="case",d.add(I),M.push(I),I};return b(.0095,0,c-.034+.001,-r*.45,1).scale.set(1,.4,1),b(.011,0,c-.155,r-.004,.4).scale.set(1,1,.4),{caseGroup:d,lidPivot:y,leds:M,HB:c,D:r*2}}function eh(i="buds"){yo[i]||(i="buds");let e=jM(i),t={},n=new Y;n.name="galaxy-buds-"+i;let s=(H,U)=>{H.userData.part=U,H.castShadow=!0;let F=L=>{let B=L.clone();return L.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(B.onBeforeCompile=L.onBeforeCompile,B.customProgramCacheKey=L.customProgramCacheKey),B};H.material=Array.isArray(H.material)?H.material.map(F):F(H.material);for(let L of[H.material].flat())(t[U]||=new Set).add(L);return H},r=wf(),o=new et().makeScale(-1,1,1),a=H=>H==="R"?r.clone():o.clone().multiply(r),c={},l=(H,U)=>{c[U]=H},{caseGroup:u,lidPivot:h,leds:f,HB:d,D:p}=dv(i,e,s,l);n.add(u);let x={},m={};for(let H of["L","R"]){let U=H==="R"?1:-1,F=uv(i,H,e,s);m[H]=F;let L=c[H];L.matrixAutoUpdate=!1,L.matrix.copy(a(H)),L.matrixWorldNeedsUpdate=!0;for(let[he,He]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let pt=new O(new pe(.0085,.0085,.016,14),e.gold);pt.position.copy(F.contact.p).addScaledVector(F.cu,he).addScaledVector(F.cv,He).addScaledVector(F.contact.nrm,.0105),ju(pt,F.contact.nrm),L.add(pt)}let B=new Y,G=new Y,q=a(H),ee=new k,Z=new Dt,te=new k;if(q.decompose(ee,Z,te),te.x<0||te.y<0||te.z<0){let he=o.clone().multiply(Qu).multiply(o);Z.setFromRotationMatrix(he)}let ne=new Y;B.position.copy(ee),B.position.y+=u.position.y,G.quaternion.copy(Z),F.group.scale.setScalar(1);let de=new Y;de.scale.x=U,de.add(F.group),G.add(de),G.add(F.shieldAnchor),ne.add(G),B.add(ne),n.add(B),x[H]={...F,sideGroup:B,mount:ne,tilt:G,shieldSize:[.37,.38,.38],rest:ee.clone()}}n.position.y=.1,n.scale.setScalar(1.3);let g=new Q,y={},v=0,M=0,b=1,E=1,_="off",S=new Q(16777215),R=0,T=0,C=0,I=[x.L.touch,x.R.touch],A=new Set([x.L.micMat,x.R.micMat]);for(let H of Object.values(x))for(let U of H.mics)U.material.emissive=new Q(0),A.add(U.material);let w=en,P={root:n,sides:x,parts:t,touchPanel:x.R.touch,touchPanels:I,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.37,.38,.38],ringScale:.5,views:{home:{az:.45,polar:1.1,r:6},sound:{az:.45,polar:1.1,r:6},controls:{az:1.2,polar:1.2,r:4.8},device:{az:-.3,polar:1,r:5.6},explode:{az:.6,polar:1.05,r:7},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(w(0,.05,0)),mics:()=>x.L.head.localToWorld(w(.05,.12,.12)),tips:()=>x.R.tipGroup.localToWorld(w(-.15,0,0)),case:()=>u.localToWorld(w(.3,d*.5,p/2)),driver:()=>x.R.driverGroup.localToWorld(w(0,.08,0))},setExplode(H){M=H?1:0},toggleSwivel(){E=E?0:1},setExtend(){},setLed(H,U){_=H,U&&S.set(U)},setMicGlow(H){T=H?1:0},thump(H=1){C=Math.max(C,H)},ripple(H,U,F){(F||P.touchPanel).material.uniforms.uRipple.value.set(H.x,H.y,U)},swipe(H,U,F){P.touchPanel.material.uniforms.uSwipe.value.set(H,U,0,F)},get exploded(){return v},update(H,U,F){let L=1-Math.pow(.0015,H);v+=(M-v)*L*.9;let B=_f(v);b+=(Math.max(E,B)-b)*L*.7,h.rotation.x=-1.9*_f(b);for(let q of["L","R"]){let ee=x[q],Z=q==="R"?1:-1,te=B*Math.sin(U*1.1+(Z>0?0:1.7))*.02;ee.sideGroup.position.set(ee.rest.x+Z*.34*B,ee.rest.y+u.position.y+.4*B+te,ee.rest.z+.08*B),ee.tipGroup.position.x=ee.tipBase-.3*B,ee.driverGroup.visible=B>.02,ee.driverGroup.position.x=ee.drvBase-.16*B;let ne=1+C*.02;ee.group.scale.setScalar(ne)}C*=Math.pow(.02,H);for(let[q,ee]of Object.entries(t)){y[q]=(y[q]||0)+((P.hover===q?1:0)-(y[q]||0))*L,g.copy(P.accent).multiplyScalar(.13*y[q]);for(let Z of ee)Z.emissive&&!A.has(Z)&&Z.emissive.copy(g)}for(let q of I){let ee=q.material.uniforms;ee.uTime.value=U,ee.uColor.value.copy(P.accent),ee.uHoverAmt.value+=((P.hover==="touch"?1:0)-ee.uHoverAmt.value)*L,ee.uEnabled.value+=((F.touchPanel?1:.15)-ee.uEnabled.value)*L}R+=(T-R)*L;let G=R*(.55+.45*Math.sin(U*5));for(let q of A)q.emissive.copy(P.accent).multiplyScalar(G*1.2+.13*(y.mics||0));f.forEach(q=>{let ee=0;_==="connected"?ee=.9:_==="pairing"?ee=Math.sin(U*12)>0?1:0:_==="charging"&&(ee=.4+.6*(.5+.5*Math.sin(U*2))),q.material.color.copy(S).multiplyScalar(ee*3)})}};return n.traverse(H=>{H.isMesh&&H.userData.part&&P.pickables.push(H)}),P.pickables.push(...I.filter(H=>!P.pickables.includes(H))),P}var Cf=Yt(512,.7),Be=(i,e,t)=>new k(i,e,t),ys=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Pf={pro:{body:{color:1513500,roughness:.5,bump:.12,clearcoat:.15,clearcoatRoughness:.5},plateA:{color:328967,roughness:.07,clearcoat:1,clearcoatRoughness:.03},plateB:{color:3421758,roughness:.13,metalness:.85,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.82,bump:.16},inner:{color:2369066,roughness:.76,bump:.08},tip:1316120},buds2:{body:{color:1974051,roughness:.62,bump:.1},plateA:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04,metalness:.15},plateB:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.8,bump:.14},inner:{color:2369066,roughness:.76,bump:.07},tip:1447706},buds2pro:{body:{color:2631981,roughness:.74,bump:.16},plateA:{color:2631981,roughness:.74,bump:.16},plateB:{color:2631981,roughness:.74,bump:.16},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.1},tip:1381913},fe:{body:{color:2829360,roughness:.72,bump:.14},plateA:{color:2303015,roughness:.58,bump:.05},plateB:{color:3816257,roughness:.2,clearcoat:.8,clearcoatRoughness:.12},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.08},tip:1381913}};function kc(i){return new ve({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Cf:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new Q(5592405),sheenRoughness:.7})}function fv(i,e,t){let n=kc({...i,clearcoat:Math.max(i.clearcoat||0,.001)}),s=new Q(e.color),r=new Q(t.color);return n.onBeforeCompile=o=>{o.uniforms.uCA={value:s},o.uniforms.uCB={value:r},o.uniforms.uRA={value:[e.roughness,t.roughness]},o.uniforms.uMA={value:[e.metalness||0,t.metalness||0]},o.uniforms.uCC={value:[e.clearcoat||0,t.clearcoat||0]},o.uniforms.uCCR={value:[e.clearcoatRoughness??.1,t.clearcoatRoughness??.1]},o.vertexShader=`attribute float aP;
attribute float aB;
varying float vP;
varying float vB;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = aP; vB = aB;`);let a=lt.normal_fragment_maps.replace(/dHdxy_fwd\(\)/g,"dHdxy_fwd() * (1.0 - vP)");o.fragmentShader=`uniform vec3 uCA;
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
#endif`)},n.customProgramCacheKey=()=>"gbpBlend3",n}function pv(i){let e=Pf[i];return{body:kc(e.body),shell:fv(e.body,e.plateA,e.plateB),case:kc(e.case),inner:kc(e.inner),dark:new xe({color:394759,roughness:.85}),silicone:new ve({color:e.tip,roughness:.5,sheen:.5,sheenColor:new Q(7041152)}),sleeve:new xe({color:855568,roughness:.5}),gold:new ve({color:14266970,metalness:1,roughness:.28}),grille:new xe({color:1381914,roughness:.75,bumpMap:Cf,bumpScale:.6}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1}),hinge:new xe({color:855568,roughness:.45,metalness:.4})}}var ki=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s};function mv(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,c=t-n,l=a-c*c,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,b=m*a-o*g,E=v*v+M*M+b*b,_=g*g*a,S=y*y*a,R=Math.sign(c)*c*c*E;return Math.sign(y)*l*S>R?Math.sqrt(E+S)*u-n:Math.sign(g)*l*_<R?Math.sqrt(E+_)*u-t:(Math.sqrt(E*l*u)+g*c)*u-t}}function nh(i,e,t){let n=new et().makeRotationFromQuaternion(e.clone().invert()).elements;return(s,r,o)=>{let a=s-t.x,c=r-t.y,l=o-t.z;return i(t.x+n[0]*a+n[4]*c+n[8]*l,t.y+n[1]*a+n[5]*c+n[9]*l,t.z+n[2]*a+n[6]*c+n[10]*l)}}function Vc(i,e=0){i=i.clone().normalize();let t=Be(0,1,0).addScaledVector(i,-i.y).normalize(),n=new k().crossVectors(i,t).normalize(),s=Math.cos(e),r=Math.sin(e),o=t.clone().multiplyScalar(s).addScaledVector(n,r),a=new k().crossVectors(i,o).normalize();return{n:i,up:o,side:a}}var gv=(i,e,t,n,s)=>{let r=Math.min(n,s);return(o,a,c)=>{let l=o-i.x,u=a-i.y,h=c-i.z,f=(l*e.x+u*e.y+h*e.z)/n,d=(l*t.x+u*t.y+h*t.z)/s;return(Math.hypot(f,d)-1)*r}},xv=(i,e,t,n=.004)=>(s,r,o)=>{let a=i(s,r,o),c=Math.max(e(s,r,o),-(a+t));return $(a,-c,n)},_s=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return bn(s.x,s.y,s.z,t)},yv=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return qe(o.x,o.y,o.z,a.x,a.y,a.z,n)};function _v(i,e){let t=i.attributes.position.array,n=i.attributes.normal.array,s=t.length/3,r=new Float32Array(s),o=new Float32Array(s);for(let a=0;a<s;a++){let c=e(t[a*3],t[a*3+1],t[a*3+2],n[a*3],n[a*3+1],n[a*3+2]);r[a]=c[0],o[a]=c[1]}return i.setAttribute("aP",new on(r,1)),i.setAttribute("aB",new on(o,1)),i}var ih=(i,e,t,n)=>(s,r,o)=>$(i(s,r,o),-(s*e.x+r*e.y+o*e.z)-t,n),jn=(i,e,t,n=.4)=>Tt(i,e,t,n);function Mv(i,e,{r0:t=.055,dome:n=.088,len:s=.12,oval:r=1}={}){let o=new Y,a=e(new O(new pe(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");a.position.x=-.03,a.scale.z=r,o.add(a);let c=[],l=t*.72;for(let d=0;d<=32;d++){let p=d/32,x=p<.6?t*.95+(n-t*.95)*Math.sin(p/.6*Math.PI*.5):l+(n-l)*Math.sqrt(Math.max(0,1-((p-.6)/.4)**2));c.push(new re(x,p*s))}let u=e(new O(new gt(c,48).rotateZ(Math.PI/2),i.silicone),"tips");u.position.x=-.05,u.scale.z=r,o.add(u);let h=new O(new pe(t*.75,t*.75,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);h.position.x=-.05-s+0,h.scale.z=r;let f=new O(new St(t*.6,24).rotateY(-Math.PI/2),i.dark);return f.position.x=h.position.x-.022,f.scale.z=r,o.add(h,f),o}function vv(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Be(-1,0,0),t)}function th(i,e,t,n,s){let r=s||((a,c)=>t*(1-Math.min(1,a*a+c*c))),o=new O(jt(i,e,2.2,r,{rings:12,seg:72}),Qt([12,12]));return o.rotation.y=Math.PI/2,o.userData.part="touch",o.userData.side=n==="R"?1:0,o.renderOrder=2,o}function Ev(i,e){let t=new Y;return t.quaternion.setFromRotationMatrix(new et().makeBasis(i.n,i.up,i.side)),t.position.copy(e),t}function bv(i,e,t){let n=new Y,s=[];for(let o=0;o<=16;o++)s.push(new re(.01+o/16*.085,-.016*Math.pow(1-o/16,1.5)));n.add(e(new O(new gt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new O(new pe(.036,.036,.03,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.026,n.add(r),n.quaternion.setFromUnitVectors(Be(1,0,0),t),n.visible=!1,n}var Sv=.007,Tv=[-.3,-.27,-.27],wv=[.17,.27,.27];function Wc(i,e,t,n,s,r,o=0){let a=[qe(i.x,i.y,i.z,s.x,s.y,s.z,r)];return o&&a.push(qe(i.x,i.y,i.z+o,s.x,s.y,s.z+o,r),qe(i.x,i.y,i.z-o,s.x,s.y,s.z-o,r)),(c,l,u)=>{let h=a[0](c,l,u);for(let f of a.slice(1))h=Ce(h,f(c,l,u),.012);return h}}function Rv(){let i=Vc(Be(.9,.22,-.26),.5),e=new Dt().setFromUnitVectors(Be(1,0,0),i.n),t=ih(nh(ki(Be(0,0,0),.155,.2,.19),e,Be(0,0,0)),i.n,.118,.03),n=Be(-.06,-.06,.05),s=Be(-.13,-.09,.08),r=Be(-.16,-.105,.09),o=Wc(n,s,.1,.07,r,.068,.016),a=rr(.05,t,o),c=.17,l=.108,u=i.n.clone().multiplyScalar(Math.cos(c)).addScaledVector(i.side,Math.sin(c)),h=i.n.clone().multiplyScalar(Math.cos(c)).addScaledVector(i.side,-Math.sin(c)),f=(E,_,S)=>E*u.x+_*u.y+S*u.z-l,d=(E,_,S)=>E*h.x+_*h.y+S*h.z-l,p=(E,_,S)=>$(f(E,_,S),d(E,_,S),.004);{let E=a;a=(_,S,R)=>$(E(_,S,R),p(_,S,R),.016)}let x=jn(a,Be(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,.82).normalize(),.5),m=jn(a,Be(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),g=_s(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,.85).normalize(),.0075,.016),y=_s(m,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.0065,.014),v=(E,_,S)=>$($(a(E,_,S),-g(E,_,S),.002),-y(E,_,S),.002),M=(E,_,S)=>{let R=f(E,_,S),T=d(E,_,S);return[ys(-.0042,-.0012,Math.max(R,T)),ys(-.0035,.0035,T-R)]},b=i.n.clone().multiplyScalar(l/Math.cos(c));return{f:v,weights:M,F:i,tOrigin:b,A:n,B:s,E:r,topMic:x,lowMic:m,touch:{a:.115,b:.135,zFn:(E,_)=>-Math.tan(c)*Math.abs(E)*.115+Math.tan(c)*0+0},micPos:x,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1.1},drvAt:Be(-.07,-.04,.03),drvN:i.n,pins:[],sensor:null}}function Av(){let i=Vc(Be(.92,.12,-.3),-.35),e=Be(0,-.035,.03),t=Be(.015,.05,-.04),n=mv(e,t,.165,.138),s=ki(Be(-.06,-.03,.03),.11,.15,.15),r=Be(-.08,-.065,.055),o=Be(-.13,-.09,.08),a=Be(-.16,-.105,.09),c=Wc(r,o,.085,.068,a,.068),l=rr(.045,rr(.06,n,s),c),u=(y,v,M)=>y*i.n.x+v*i.n.y+M*i.n.z-.002,h=jn(l,Be(0,0,0),i.n.clone().addScaledVector(i.up,.62).addScaledVector(i.side,.12).normalize(),.5),f=jn(l,Be(0,0,0),i.n.clone().addScaledVector(i.up,-.62).addScaledVector(i.side,.05).normalize(),.5),d=_s(h,i.n.clone().addScaledVector(i.up,.62).normalize(),.0072,.015),p=_s(f,i.n.clone().addScaledVector(i.up,-.62).normalize(),.0064,.013),x=(y,v,M)=>$($(l(y,v,M),-d(y,v,M),.002),-p(y,v,M),.002),m=(y,v,M)=>[ys(-7e-4,7e-4,u(y,v,M)),0],g=jn(l,Be(0,0,0),i.n,.5);return{f:x,weights:m,F:i,tOrigin:g,A:e,B:o,E:a,mic1:h,mic2:f,touch:{a:.115,b:.13,dome:.03},micPos:h,tipDir:a.clone().sub(o).normalize(),tipAt:a,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Be(-.04,-.03,.02),drvN:i.n}}function Cv(){let i=Vc(Be(.95,.14,-.27),-.55),e=new Dt().setFromUnitVectors(Be(1,0,0),i.n),t=ih(nh(ki(Be(.005,0,0),.155,.188,.178),e,Be(0,0,0)),i.n,.118,.03),n=Be(-.06,-.055,.045),s=Be(-.13,-.09,.08),r=Be(-.16,-.105,.09),o=Wc(n,s,.095,.068,r,.068),a=rr(.045,t,o),c=jn(a,Be(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.55).addScaledVector(i.side,.42).normalize(),.5),l=jn(a,Be(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.8).addScaledVector(i.side,-.1).normalize(),.5),u=yv(c,l,i.n.clone().multiplyScalar(.8).addScaledVector(i.up,.45).normalize(),.0125,.012),h=jn(a,Be(0,0,0),i.n.clone().multiplyScalar(.75).addScaledVector(i.up,-.45).addScaledVector(i.side,-.4).normalize(),.5),f=_s(h,i.n.clone().multiplyScalar(.85).addScaledVector(i.up,-.3).normalize(),.0068,.014),d=(x,m,g)=>$($(a(x,m,g),-u(x,m,g),.003),-f(x,m,g),.002),p=jn(a,Be(0,0,0),i.n,.5);return{f:d,weights:null,F:i,tOrigin:p,A:n,B:s,E:r,slotA:c,slotB:l,pinP:h,touch:{a:.115,b:.13,dome:.03},micPos:c.clone().lerp(l,.5),tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Be(-.05,-.03,.025),drvN:i.n}}function Pv(){let i=Vc(Be(.95,.12,-.28),-.4),e=new Dt().setFromUnitVectors(Be(1,0,0),i.n),t=ih(nh(ki(Be(.005,0,0),.155,.188,.18),e,Be(0,0,0)),i.n,.118,.03),n=Be(-.06,-.055,.045),s=Be(-.13,-.09,.08),r=Be(-.16,-.105,.09),o=Wc(n,s,.095,.07,r,.068),a=rr(.042,t,o),c=jn(a,Be(0,0,0),i.n,.5),l=c.clone(),u=gv(l,i.side,i.up,.098,.122),h=(b,E,_)=>Math.max(u(b,E,_),-((b-l.x)*i.n.x+(E-l.y)*i.n.y+(_-l.z)*i.n.z+.03)),f=.01,d=xv(a,h,f,.006),p=jn(a,Be(0,0,0),i.n.clone().multiplyScalar(.62).addScaledVector(i.up,.1).addScaledVector(i.side,.78).normalize(),.5),x=jn(a,Be(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),m=_s(p,i.n.clone().multiplyScalar(.6).addScaledVector(i.side,.8).normalize(),.0062,.013),g=_s(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.006,.013),y=(b,E,_)=>$($(d(b,E,_),-m(b,E,_),.002),-g(b,E,_),.002),v=i.up.clone().multiplyScalar(.8).addScaledVector(i.side,.6).normalize();return{f:y,weights:(b,E,_)=>{let S=ys(-.03,-.012,(b-l.x)*i.n.x+(E-l.y)*i.n.y+(_-l.z)*i.n.z),R=(1-ys(-.008,-.001,h(b,E,_)))*S,T=1-ys(-.006,-.002,a(b,E,_)),C=(b-l.x)*v.x+(E-l.y)*v.y+(_-l.z)*v.z,I=(b-l.x)*i.side.x+(E-l.y)*i.side.y+(_-l.z)*i.side.z;return[R*T,ys(-.004,.004,C+.45*I)]},F:i,tOrigin:c.clone().addScaledVector(i.n,-f),A:n,B:s,E:r,mic1:p,mic2:x,touch:{a:.09,b:.114,dome:.016},micPos:p,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Be(-.05,-.03,.025),drvN:i.n,panelC:l,recessDepth:f,wing:[Be(-.035,.1,-.1),Be(-.055,.155,-.135),Be(-.03,.205,-.155)]}}var Iv={pro:Rv,buds2:Av,buds2pro:Cv,fe:Pv};function Lv(i,e,t,n){let s=Iv[i](),r=Fe(`gbp-${i}-bud`,()=>{let M=Ue(s.f,Tv,wv,Sv);return s.weights?_v(M,s.weights):M}),o=new Y,a=n(new O(r,s.weights?t.shell:t.body),"touch");if(o.add(a),s.wing){let M=new An(s.wing,!1,"centripetal"),b=new O(new Yn(M,28,.014,8,!1),t.silicone);b.scale.set(.72,1,.72),o.add(b)}let c=s.touch,l=Ev(s.F,Be(0,0,0)),u;i==="pro"?(u=th(c.a,c.b,0,e,M=>-Math.tan(.17)*Math.abs(M)*c.a),l.position.copy(s.tOrigin).addScaledVector(s.F.n,.0018)):i==="fe"?(u=th(c.a,c.b,0,e,(M,b)=>c.dome*(1-Math.min(1,M*M+b*b))-c.dome),l.position.copy(s.tOrigin).addScaledVector(s.F.n,.0016)):(u=th(c.a,c.b,c.dome,e),l.position.copy(s.tOrigin).addScaledVector(s.F.n,-c.dome+.0016)),l.add(u),o.add(l);let h=t.dark.clone();h.emissive=new Q(0);let f=[],d=(M,b,E)=>{let _=n(new O(new pe(E,E,.004,20),h),"mics");return f.push(_.material),_.quaternion.setFromUnitVectors(Be(0,1,0),b),_.position.copy(M).addScaledVector(b,-.012),o.add(_),_},p=s.F;if(i==="pro")d(s.topMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,.85).normalize(),.0062),d(s.lowMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0055);else if(i==="buds2")d(s.mic1,p.n.clone().addScaledVector(p.up,.62).normalize(),.006),d(s.mic2,p.n.clone().addScaledVector(p.up,-.62).normalize(),.0054);else if(i==="buds2pro"){let M=n(new O(new It(.0095,s.slotA.distanceTo(s.slotB),6,14),h),"mics");f.push(M.material);let b=s.slotB.clone().sub(s.slotA).normalize(),E=p.n.clone().multiplyScalar(.8).addScaledVector(p.up,.45).normalize();M.quaternion.setFromUnitVectors(Be(0,1,0),b),M.scale.setScalar(1),M.position.copy(s.slotA).lerp(s.slotB,.5).addScaledVector(E,-.0125),o.add(M),d(s.pinP,p.n.clone().multiplyScalar(.85).addScaledVector(p.up,-.3).normalize(),.0055)}else d(s.mic1,p.n.clone().multiplyScalar(.6).addScaledVector(p.side,.8).normalize(),.005),d(s.mic2,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0048);let x=(M,b)=>{let E=b.clone().normalize(),_=Tt(s.f,M,E,.5),S=.004,R=Be(s.f(_.x+S,_.y,_.z)-s.f(_.x-S,_.y,_.z),s.f(_.x,_.y+S,_.z)-s.f(_.x,_.y-S,_.z),s.f(_.x,_.y,_.z+S)-s.f(_.x,_.y,_.z-S)).normalize();return{p:_,n:R}},m=(M,b,E,_=8e-4)=>{let S=new O(M,b);return S.quaternion.setFromUnitVectors(Be(0,1,0),E.n),S.position.copy(E.p).addScaledVector(E.n,_),o.add(S),S},g=s.inner||{sensor:Be(-.3,0,-.02),pins:[Be(-.3,.07,-.07),Be(-.3,.07,-.025)]};m(new pe(.0125,.0125,.003,24),t.dark,x(Be(-.02,g.sensor.y,g.sensor.z),Be(-1,0,0)));for(let M of g.pins)m(new pe(.0085,.0085,.004,16),t.gold,x(Be(-.02,M.y,M.z),Be(-1,-.1,0)));let y=Mv(t,n,s.tipOpts);vv(y,s.tipAt,s.tipDir);let v=bv(t,n,s.drvN);return v.position.copy(s.drvAt),o.add(y,v),{group:o,head:a,tipGroup:y,driverGroup:v,stemGroup:new Y,touch:u,micMats:f,tipBase:y.position.clone(),tipDir:s.tipDir,drvBase:v.position.clone(),drvDir:s.drvN.clone().negate(),micPos:s.micPos,S:s}}var Dv={pro:{hw:.5,hd:.5,r:.24,rr:.2,H:.58,LH:.23,dome:.03,well:{x:.2,rx:.17,ry:.19,rz:.28,z:.06},ledOut:!0},buds2:{hw:.5,hd:.5,r:.21,rr:.18,H:.55,LH:.21,dome:.02,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},buds2pro:{hw:.5,hd:.5,r:.2,rr:.16,H:.54,LH:.21,dome:.012,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},fe:{hw:.5,hd:.5,r:.2,rr:.15,H:.54,LH:.2,dome:0,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1}},Rf=.014;function Hv(i){let e=Dv[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:c}=e,l=o-a,u=.03,h=.005,f=rt(t,n,s,0,o,r),d=(R,T,C)=>f(R,T,C)-(c?c*Math.max(0,Math.min(1,(T-l)/a))*Math.max(0,1-(R/t)**2):0),p=rt(t-u,n-u,s-u,l-.2,o-u-.01,Math.max(.02,r-u)),x=rt(t-u,n-u,s-u,l-.035,l+.2,.012),m=e.well,g=ki(Be(-m.x,l-.035,m.z),m.rx,m.ry,m.rz),y=ki(Be(m.x,l-.035,m.z),m.rx,m.ry,m.rz),v=Rt(0,l-.035,-n+u+.1,t-u-.07,.022,.1,.015),M=Rt(0,l*.42,-n,.05,.016,.03,.014),b=Rt(0,l-h,n,.08,.012,.03,.009),E=(R,T,C)=>{let I=$(d(R,T,C),T-(l-h),.008);return I=$(I,-x(R,T,C),.008),I=Ce(I,$(v(R,T,C),d(R,T,C),.004),.012),I=$(I,-Math.min(g(R,T,C),y(R,T,C)),.03),I=$(I,-M(R,T,C),.003),I=$(I,-b(R,T,C),.004),I},_=[ki(Be(-m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8),ki(Be(m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8)];return{C:e,HB:l,outer:d,base:E,lid:(R,T,C)=>{let I=$($(d(R,T,C),l+h-T,.008),-p(R,T,C),.01);return I=$(I,-Math.min(_[0](R,T,C),_[1](R,T,C)),.012),I},W:m}}function Nv(i,e,t){let n=Hv(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,c=(M,b,E)=>n.outer(M,b,E)<-.012?1:0,l=.03,u=Fe(`gbp-${i}-case`,()=>Ue(n.base,[-s-l,-l,-r-l],[s+l,a+.045,r+l],Rf,{classify:c})),h=Fe(`gbp-${i}-lid`,()=>Ue(n.lid,[-s-l,a-.02,-r-l],[s+l,o+.08,r+l],Rf,{classify:c}).translate(0,-a,r)),f=new Y;f.position.y=-1;let d=t(new O(u,[e.case,e.inner]),"case"),p=t(new O(h,[e.case,e.inner]),"case");f.add(d);let x=n.W;for(let M of[-1,1])for(let b of[-.032,.032]){let E=a-.035-x.ry*Math.sqrt(Math.max(0,1-((M*x.x+b-M*x.x)/x.rx)**2-(-.215/x.rz)**2)),_=new O(new pe(.009,.009,.01,14),e.gold);_.position.set(M*x.x+b,E+.004,x.z-.215),f.add(_)}let m=new Y;m.position.set(0,a,-r),m.add(p),m.rotation.x=-1.9,f.add(m);let g=new O(new pe(.03,.03,.3,24).rotateZ(Math.PI/2),e.hinge);g.position.set(0,a-.002,-r+.012),f.add(g);let y=new wt({color:0,toneMapped:!1}),v=new O(new Gt(.0085,14,10),y);return n.C.ledOut?(v.scale.z=.4,v.position.set(0,a*.55,r+.001)):(v.scale.y=.4,v.position.set(0,a-.033,r-.1)),f.add(v),v.userData.part="case",{caseGroup:f,lidPivot:m,leds:[v],HB:a,D:r*2,hd:r}}var Af=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function _o(i="pro"){Pf[i]||(i="pro");let e=pv(i),t={},n=new Y;n.name="galaxy-buds-"+i;let s=(C,I)=>{C.userData.part=I,C.castShadow=!0;let A=w=>{let P=w.clone();return w.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(P.onBeforeCompile=w.onBeforeCompile,P.customProgramCacheKey=w.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let w of[C.material].flat())(t[I]||=new Set).add(w);return C},{caseGroup:r,lidPivot:o,leds:a,HB:c,D:l}=Nv(i,e,s);n.add(r);let u=.6,h={};for(let C of["L","R"]){let I=C==="R"?1:-1,A=new Y;A.position.set(I*u,.12,.05);let w=new Y,P=Lv(i,C,e,s);P.group.scale.x=I,w.add(P.group),w.rotation.y=-I*.35,A.add(w),n.add(A),h[C]={...P,sideGroup:A,mount:w}}n.position.y=.1,n.scale.setScalar(1.3);let f=new Q,d={},p=0,x=0,m=1,g=1,y="off",v=new Q(16777215),M=0,b=0,E=0,_=(C,I,A)=>new k(C,I,A),S=[h.L.touch,h.R.touch],R=new Set([...h.L.micMats,...h.R.micMats]),T={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.32,.35,.35],ringScale:.55,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(_(0,.06,0)),mics:()=>h.L.head.localToWorld(h.L.micPos.clone()),tips:()=>h.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>r.localToWorld(_(.38,c*.6,l/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,I){y=C,I&&v.set(I)},setMicGlow(C){b=C?1:0},thump(C=1){E=Math.max(E,C)},ripple(C,I,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,I)},swipe(C,I,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,I,0,A)},get exploded(){return p},update(C,I,A){let w=1-Math.pow(.0015,C);p+=(x-p)*w*.9;let P=Af(p);m+=(Math.max(g,P)-m)*w*.7,o.rotation.x=-1.9*Af(m);for(let U of["L","R"]){let F=h[U],L=U==="R"?1:-1,B=Math.sin(I*1.1+(L>0?0:1.7))*.03;F.sideGroup.position.set(L*(u+.3*P),.12+.3*P+B,.05),F.tipGroup.position.copy(F.tipBase).addScaledVector(F.tipDir,.3*P),F.driverGroup.visible=P>.02,F.driverGroup.position.copy(F.drvBase).addScaledVector(F.drvDir,.16*P);let G=1+E*.02;F.group.scale.set(L*G,G,G)}E*=Math.pow(.02,C);for(let[U,F]of Object.entries(t)){d[U]=(d[U]||0)+((T.hover===U?1:0)-(d[U]||0))*w,f.copy(T.accent).multiplyScalar(.13*d[U]);for(let L of F)L.emissive&&!R.has(L)&&L.emissive.copy(f)}for(let U of S){let F=U.material.uniforms;F.uTime.value=I,F.uColor.value.copy(T.accent),F.uHoverAmt.value+=((T.hover==="touch"?1:0)-F.uHoverAmt.value)*w,F.uEnabled.value+=((A.touchPanel?1:.15)-F.uEnabled.value)*w}M+=(b-M)*w;let H=M*(.55+.45*Math.sin(I*5));for(let U of R)U.emissive.copy(T.accent).multiplyScalar(H*1.2+.13*(d.mics||0));a.forEach(U=>{let F=0;y==="connected"?F=.9:y==="pairing"?F=Math.sin(I*12)>0?1:0:y==="charging"&&(F=.4+.6*(.5+.5*Math.sin(I*2))),U.material.color.copy(v).multiplyScalar(F*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...S.filter(C=>!T.pickables.includes(C))),T}var pR=Yt(512,.7),kt=(i,e,t)=>new k(i,e,t),Mo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Uv(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new hn(t);return n.colorSpace=Bt,n.anisotropy=4,n}var Bv=(i,e,t=9)=>Uv(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),vo={buds3pro:{pro:!0,hasTip:!0,glass:{roughness:.03,transmission:1,tint:15002094,attDist:.55},tab:[2907391,16742958]},buds3:{pro:!1,hasTip:!1,glass:{roughness:.16,transmission:1,tint:14015200,attDist:.4},tab:[2907391,16742958]}};function If(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-gb3",t}function Fv(i){let e=vo[i],t=new ve({color:11844033,metalness:1,roughness:.3,clearcoat:.35,clearcoatRoughness:.18,envMapIntensity:1});return{bud:e.pro?If(t,{color:723983,roughness:.1,metalness:.2,clearcoat:1}):t,case:If(new ve({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),{color:460552,roughness:.7,metalness:0,clearcoat:0}),metal:new ve({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),insert:new ve({color:9278363,metalness:.28,roughness:.48,clearcoat:.18,clearcoatRoughness:.32}),glass:new ve({color:10266806,metalness:0,roughness:.28,transparent:!0,opacity:.26,transmission:.46,ior:1.45,thickness:.035,attenuationColor:new Q(6714246),attenuationDistance:1.2,specularIntensity:.16,envMapIntensity:.1,clearcoat:0,depthWrite:!1,side:hi}),dark:new xe({color:328966,roughness:.9}),silicone:new ve({side:Ut,color:2434602,roughness:.5,sheen:.5,sheenColor:new Q(7041152),sheenRoughness:.5}),grille:new xe({map:Bv("#2a2c30","#050506",7),roughness:.75,metalness:.2}),copper:new ve({color:13145208,metalness:.9,roughness:.32}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}function Df(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,c=t-n,l=a-c*c,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,b=m*a-o*g,E=v*v+M*M+b*b,_=g*g*a,S=y*y*a,R=Math.sign(c)*c*c*E;return Math.sign(y)*l*S>R?Math.sqrt(E+S)*u-n:Math.sign(g)*l*_<R?Math.sqrt(E+_)*u-t:(Math.sqrt(E*l*u)+g*c)*u-t}}function Ov(i,e,t,n,s,r,o,a){return(c,l,u)=>{let h=c-i.x,f=l-i.y,d=u-i.z,p=Math.abs(h*e.x+f*e.y+d*e.z)-s+a,x=Math.abs(h*t.x+f*t.y+d*t.z)-r+a,m=Math.abs(h*n.x+f*n.y+d*n.z)-o+a;return Math.hypot(Math.max(p,0),Math.max(x,0),Math.max(m,0))+Math.min(Math.max(p,x,m),0)-a}}function Lf(i,e,t,n,s,r,o,a=.004){return(c,l,u)=>{let h=c-i.x,f=l-i.y,d=u-i.z,p=(h*e.x+f*e.y+d*e.z)/s,x=(h*t.x+f*t.y+d*t.z)/r,m=Math.abs(h*n.x+f*n.y+d*n.z),y=(Math.hypot(p,x)-1)*Math.min(s,r)+a,v=m-o+a;return Math.min(Math.max(y,v),0)+Math.hypot(Math.max(y,0),Math.max(v,0))-a}}function zv(i,e,t=.002){return kt(i(e.x+t,e.y,e.z)-i(e.x-t,e.y,e.z),i(e.x,e.y+t,e.z)-i(e.x,e.y-t,e.z),i(e.x,e.y,e.z+t)-i(e.x,e.y,e.z-t)).normalize()}function oh(i,e,t,n=kt(1,0,0)){let s=Tt(i,e,t.clone().normalize(),1),r=zv(i,s),o=n.clone().addScaledVector(r,-n.dot(r)).normalize(),a=new k().crossVectors(r,o).normalize();return{p:s,n:r,u:o,v:a}}var Xc=(i,e,t)=>new Dt().setFromRotationMatrix(new et().makeBasis(i,e,t)),Gv=.0052,ah={buds3pro:{tx:.095,tz:.1,top:.06,bot:-.54},buds3:{tx:.088,tz:.094,top:.06,bot:-.5}};function Hf(i){let{tx:e,tz:t,top:n,bot:s}=ah[i],r=Rt(0,(n+s)/2,0,e,(n-s)/2,t,.022),o=.034,a=Math.SQRT1_2,c=Math.hypot(.11,.065),l=Math.hypot(.07,.06),u=[.11/c,-.065/c],h=[.07/l,-.06/l],f=u[0]*e+u[1]*(s+.11),d=h[0]*t+h[1]*(s+.07);return(p,x,m)=>{let g=r(p,x,m),y=Math.abs(p),v=Math.abs(m);return g=$(g,(y+v)*a-(e+t-o)*a,.01),g=$(g,u[0]*y+u[1]*x-f,.007),g=$(g,h[0]*v+h[1]*x-d,.007),g}}function kv(){let{tx:i,tz:e,top:t,bot:n}=ah.buds3pro,s=Hf("buds3pro"),r=kt(0,.05,0),o=kt(.2,.034,.01),a=Df(r,o,.2,.092),c=qe(.2,.034,.01,.28,.028,.013,.066),l=(v,M,b)=>$(Ce(a(v,M,b),c(v,M,b),.03),-v-i,.012),u=(v,M,b)=>Ce(s(v,M,b),l(v,M,b),.011),h=oh(u,kt(.03,.05,0),kt(.2,.78,.6),kt(1,0,0)),f=Ov(h.p,h.u,h.v,h.n,.034,.024,.011,.008),d=-.023,p=-.46,x=-.01,m=qe(d,p,e,d,x,e,.0125);return{f:(v,M,b)=>{let E=$(u(v,M,b),-f(v,M,b),.004);return E=$(E,-m(v,M,b),.003),E},base:u,mix:(v,M,b,E,_,S)=>Mo(.8,.95,S)*Mo(-.01,-.003,v)*(1-Mo(.044,.056,v))*(1-Mo(0,.03,M))*Mo(n+.04,n+.07,M),V0:h,sx:d,sy0:p,sy1:x,tx:i,tz:e,top:t,bot:n,tipAt:kt(.255,.03,.012)}}function Vv(){let{tx:i,tz:e,top:t,bot:n}=ah.buds3,s=Hf("buds3"),r=Df(kt(.035,.07,0),kt(.15,.1,.004),.2,.158),o=(d,p,x)=>$(r(d,p,x),-d-i,.014),a=(d,p,x)=>Ce(s(d,p,x),o(d,p,x),.011),c=oh(a,kt(.07,.05,0),kt(1,-.12,.2),kt(0,1,0)),l=Lf(c.p,c.u,c.v,c.n,.115,.082,.014),u=oh(a,kt(0,.1,0),kt(-.42,.5,.75),kt(0,1,0)),h=Lf(u.p,u.u,u.v,u.n,.022,.022,.012,.003);return{f:(d,p,x)=>$($(a(d,p,x),-l(d,p,x),.005),-h(d,p,x),.003),base:a,Vt:c,M0:u,tx:i,tz:e,top:t,bot:n}}function Wv(i,e){let t=new Y,n=[new re(.03,0)],s=.17;for(let a=0;a<=26;a++){let c=a/26;n.push(new re(.056+.068*Math.sin(Math.min(1,c*1.05)*Math.PI*.56)*(.65+.35*Math.min(1,c*4)),c*s))}for(let a=1;a<=8;a++){let c=a/8*Math.PI*.5;n.push(new re(.118-.032*Math.sin(c)-.026*(a/8),s+.012*Math.sin(c)-.004))}let r=e(new O(new gt(n,56).rotateZ(-Math.PI/2),i.silicone),"tips");r.scale.set(1,1,.9);let o=new O(new St(.056,28).rotateY(Math.PI/2),i.grille);return o.position.x=s-.01,t.add(r,o),t}function Xv(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.095,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.04,.04,.034,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.rotation.y=Math.PI,t.visible=!1,t}function qv(i,e,t,n){let s=vo[i],r=s.pro?kv():Vv(),{tx:o,tz:a,bot:c}=r,l=Fe(`gb3-${i}-bud`,()=>Ue(r.f,[-.17,c-.04,-.25],[.34,.31,.25],Gv,s.pro?{mix:r.mix}:{})),u=new Y,h=n(new O(l,t.bud),"mics");u.add(h);let f=new xe({color:328966,roughness:.9,emissive:new Q(0)});f.map=t.grille.map;let d=[],p=S=>(S.userData.part="mics",u.add(S),d.push(S),S),x=kt(0,-.65,.76).normalize(),m=kt(0,c+.036,a-.012),g=Tt(r.f,m.clone().addScaledVector(x,-.04),x,.2),y=Xc(kt(1,0,0),new k().crossVectors(x,kt(1,0,0)).normalize(),x),v=new O(new $t(.05,.026,.006),new xe({color:vo[i].tab[e==="R"?1:0],roughness:.45}));v.quaternion.copy(y),v.position.copy(g).addScaledVector(x,5e-4),u.add(v);for(let S of[-.052,.052]){let R=new O(new St(.0075,12),f);R.quaternion.copy(y),R.position.copy(g).add(kt(S*.5,.012,.004)).addScaledVector(x,8e-4),p(R)}let M=null,b;if(s.pro){let S=new O(new On(.056,.04),f);S.quaternion.copy(Xc(r.V0.u,r.V0.v,r.V0.n)),S.position.copy(r.V0.p).addScaledVector(r.V0.n,-.0075),p(S);let R=r.sy1-r.sy0;M=new O(new It(.0085,R-.017,4,10),new wt({color:16777215,toneMapped:!1})),M.scale.z=.5,M.position.set(r.sx,(r.sy0+r.sy1)/2,a-.0065),u.add(M),b=new Y;let T=Wv(t,n);b.add(T),b.position.copy(r.tipAt)}else{b=new Y;let S=n(new O(new St(1,40),t.grille.clone()),"tips");S.scale.set(.098,.067,1),S.quaternion.copy(Xc(r.Vt.u,r.Vt.v,r.Vt.n)),S.position.copy(r.Vt.p).addScaledVector(r.Vt.n,-.0125),b.add(S);let R=new O(new St(.02,20),f);R.quaternion.copy(Xc(r.M0.u,r.M0.v,r.M0.n)),R.position.copy(r.M0.p).addScaledVector(r.M0.n,-.0105),p(R)}u.add(b);let E=new O(jt(o*.62,.2,4,()=>0,{rings:10,seg:64}),Qt([4,22]));E.position.set(0,-.22,a+.0015),E.userData.part="touch",E.userData.side=e==="R"?1:0,E.renderOrder=2,u.add(E);let _=Xv(t,n);return _.position.set(.12,.03,.01),u.add(_),{group:u,head:h,tipGroup:b,driverGroup:_,touch:E,micMat:f,strip:M,tipBase:b.position.x,drvBase:_.position.x}}var Nf={buds3pro:{hw:.72,hd:.6,r:.34,rr:.26,H:1.14,LH:.58,bx:.165},buds3:{hw:.72,hd:.58,r:.32,rr:.26,H:1.1,LH:.54,bx:.17}},sh=.0085,Vi=.036;function Yv(i){let e=Nf[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,c=o-a,l=.005,u=rt(t,n,s,0,o,r),h=(x,m,g)=>{let y=1-.03*Math.max(0,Math.min(1,(c-m)/c));return u(x/y,m,g/y)*y},f=rt(t-Vi,n-Vi,s-Vi,c-.2,o-Vi-.01,Math.max(.03,r-Vi));return{C:e,HB:c,outer:h,base:(x,m,g)=>$(h(x,m,g),m-(c-l),.008),lid:(x,m,g)=>$($(h(x,m,g),c+l-m,.008),-f(x,m,g),.01)}}function Zv(i){let{hw:e,hd:t,r:n}=i.C,s=i.HB-.04,r=i.HB+.075,o=rt(e-Vi-.024,t-Vi-.024,n-Vi-.024,s,r,.075),a=[-1,1].map(l=>{let u=l*.245,h=Rt(u,r+.002,.15,.19,.075,.19,.075),f=qe(u,r+.003,.04,l*.46,r+.003,-.28,.088);return(d,p,x)=>Ce(h(d,p,x),f(d,p,x),.045)});return{f:(l,u,h)=>$(o(l,u,h),-Math.min(a[0](l,u,h),a[1](l,u,h)),.018),y1:r}}function $v(i,e,t){let n=Yv(i),{hw:s,hd:r,H:o,r:a}=n.C,c=n.HB,l=.03,u=Fe(`gb3-${i}-case`,()=>Ue(n.base,[-s-l,-l,-r-l],[s+l,c+.12,r+l],sh)),h=Zv(n),f=Fe(`gb3-${i}-tray`,()=>Ue(h.f,[-s,c-.04,-r],[s,h.y1+.03,r],sh)),d=c+.07,p=Fe(`gb3-${i}-lid`,()=>Ue(n.lid,[-s-l,c-.02,-r-l],[s+l,o+.08,r+l],sh,{classify:(S,R,T)=>R<d?1:0}).translate(0,-c,r)),x=new Y;x.position.y=-1;let m=t(new O(u,e.metal),"case"),g=t(new O(f,e.insert),"case"),y=t(new O(p,[e.glass,e.metal]),"case");x.add(m,g);let v=new Y;v.position.set(0,c,-r),v.add(y),v.rotation.x=-1.9,x.add(v);for(let S of[-1,1])for(let R of[-.02,.02]){let T=new O(new pe(.008,.008,.01,12),e.copper);T.position.set(S*.43,h.y1+.008,-.24+R),x.add(T)}let M=new wt({color:0,toneMapped:!1}),b=c*.46,E=Tt(n.base,kt(0,b,0),kt(0,0,1),1).z,_=new O(new Gt(.0105,16,10),M);return _.scale.z=.35,_.position.set(0,b,E+5e-4),_.userData.part="case",x.add(_),{caseGroup:x,lidPivot:v,leds:[_],HB:c,D:r*2}}function ch(i="buds3pro"){vo[i]||(i="buds3pro");let e=vo[i],t=Fv(i),n={},s=new Y;s.name="galaxy-"+i;let r=(F,L)=>{F.userData.part=L,F.castShadow=!0;let B=G=>{let q=G.clone();return G.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(q.onBeforeCompile=G.onBeforeCompile,q.customProgramCacheKey=G.customProgramCacheKey),q};F.material=Array.isArray(F.material)?F.material.map(B):B(F.material);for(let G of[F.material].flat())(n[L]||=new Set).add(G);return F},{caseGroup:o,lidPivot:a,leds:c,HB:l,D:u}=$v(i,t,r);s.add(o);let h=Nf[i].bx,f=-1+l+.13,d={};for(let F of["L","R"]){let L=F==="R"?1:-1,B=new Y;B.position.set(L*.245,f,.15);let G=new Y,q=qv(i,F,t,r);q.group.scale.x=L,G.add(q.group);let ee=new Kt;ee.position.set(L*.15,-.13,0),G.add(ee),B.add(G),s.add(B),d[F]={...q,sideGroup:B,mount:G,shieldAnchor:ee,shieldSize:[.5,.56,.4]}}s.position.y=.1,s.scale.setScalar(1);let p=new Q,x={},m=0,g=0,y=0,v=0,M=1,b=1,E="off",_=new Q(16777215),S=0,R=0,T=0,C=[d.L.touch,d.R.touch],I=new Set([d.L.micMat,d.R.micMat]),A=new Q(15397375),w=new Q,P=new Q(16773336),H=new Q(14412031),U={root:s,sides:d,parts:n,touchPanel:d.R.touch,touchPanels:C,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.5,.56,.4],ringScale:.8,views:{home:{az:.45,polar:1.28,r:7.4},sound:{az:.45,polar:1.28,r:7.4},controls:{az:.3,polar:1.3,r:5.2},device:{az:-.35,polar:1.12,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>d.R.touch.localToWorld(kt(0,.05,.01)),mics:()=>d.L.head.localToWorld(kt(0,-.46,.1)),tips:()=>d.R.tipGroup.localToWorld(kt(.12,0,0)),case:()=>o.localToWorld(kt(.42,l*.46,u/2)),driver:()=>d.R.driverGroup.localToWorld(kt(0,.09,0))},setExplode(F){g=F?1:0},toggleSwivel(){b=b?0:1},setExtend(){},setShowcase(F){v=F?1:0},setLed(F,L){E=F,L&&_.set(L)},setMicGlow(F){R=F?1:0},thump(F=1){T=Math.max(T,F)},ripple(F,L,B){(B||U.touchPanel).material.uniforms.uRipple.value.set(F.x,F.y,L)},swipe(F,L,B){for(let G of C)G.material.uniforms.uSwipe.value.set(F,L,0,B)},get exploded(){return m},update(F,L,B){let G=1-Math.pow(.0015,F);m+=(g-m)*G*.9,y+=(v-y)*G*.9;let q=rh(m),ee=Math.max(q,rh(y)*.8);M+=(Math.max(b,ee)-M)*G*.7,a.rotation.x=-1.9*rh(M);for(let te of["L","R"]){let ne=d[te],de=te==="R"?1:-1,he=ee*Math.sin(L*1.1+(de>0?0:1.7))*.03;ne.sideGroup.position.set(de*(.245+.42*ee),f+.62*ee+he,.15+.1*ee),ne.mount.rotation.set(1.08*(1-q),-de*.95*ee,0),ne.tipGroup.position.x=ne.tipBase+(e.pro?.3:.1)*q,ne.driverGroup.visible=q>.02,ne.driverGroup.position.x=ne.drvBase+.2*q;let He=1+T*.02;ne.group.scale.set(de*He,He,He)}T*=Math.pow(.02,F);for(let[te,ne]of Object.entries(n)){x[te]=(x[te]||0)+((U.hover===te?1:0)-(x[te]||0))*G,p.copy(U.accent).multiplyScalar(.13*x[te]);for(let de of ne)de.emissive&&!I.has(de)&&de.emissive.copy(p)}for(let te of C){let ne=te.material.uniforms;ne.uTime.value=L,ne.uColor.value.copy(U.accent),ne.uHoverAmt.value+=((U.hover==="touch"?1:0)-ne.uHoverAmt.value)*G,ne.uEnabled.value+=((B.touchPanel?1:.15)-ne.uEnabled.value)*G}S+=(R-S)*G;let Z=S*(.55+.45*Math.sin(L*5));for(let te of I)te.emissive.copy(U.accent).multiplyScalar(Z*1.4+.13*(x.mics||0));if(c.forEach(te=>{let ne=0;E==="connected"?ne=.9:E==="pairing"?ne=Math.sin(L*12)>0?1:0:E==="charging"&&(ne=.4+.6*(.5+.5*Math.sin(L*2))),te.material.color.copy(_).multiplyScalar(ne*3)}),e.pro){let te=B.noiseMode;w.copy(A).lerp(te==="ambient"?P:H,te==="off"?0:.5);let ne=te==="off"?1.1:1.8+.2*Math.sin(L*1.4);E==="pairing"?ne=Math.sin(L*12)>0?3:.3:E==="charging"?ne=1+1.4*(.5+.5*Math.sin(L*2)):E==="connected"&&w.lerp(_,.25);for(let de of["L","R"])d[de].strip.material.color.copy(w).multiplyScalar(ne)}}};return s.traverse(F=>{F.isMesh&&F.userData.part&&U.pickables.push(F)}),U.pickables.push(...C.filter(F=>!U.pickables.includes(F))),U}var rh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var ph=(i,e)=>Fe(i,()=>{let t=performance.now(),n=e();return console.log(i,Math.round(performance.now()-t),"ms"),n}),Ye=1/40,Jv=Yt(512,.7),Xi=(i,e,t)=>new k(i,e,t),qc=i=>Math.max(0,Math.min(1,i)),Kv=(i,e,t)=>{let n=qc((t-i)/(e-i));return n*n*(3-2*n)};function Of(i,e,t,{repeat:n=!1,aniso:s=4}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new hn(r);return o.colorSpace=Bt,o.anisotropy=s,n&&(o.wrapS=o.wrapT=Xn),o}var jv=()=>Of(64,64,(i,e,t)=>{i.fillStyle="#050607",i.fillRect(0,0,e,t),i.strokeStyle="#252a30",i.lineWidth=5;for(let n=-t;n<=e+t;n+=16)i.beginPath(),i.moveTo(n,0),i.lineTo(n+t,t),i.stroke(),i.beginPath(),i.moveTo(n+t,0),i.lineTo(n,t),i.stroke()},{repeat:!0,aniso:8}),Qv=i=>Of(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.arc(t/2,n/2,t*.46,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.beginPath(),e.arc(t/2,n/2,t*.45,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,0.55)",e.font="bold 70px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+4)}),zf={black:{shell:{color:855569,metalness:.18,roughness:.2,clearcoat:1,clearcoatRoughness:.12},matte:{color:1908258,metalness:0,roughness:.5,bump:.12},caseOuter:{color:987155,metalness:.25,roughness:.16,clearcoat:1,clearcoatRoughness:.05},caseIn:{color:723982,metalness:0,roughness:.92,bump:.1},gold:13214298},bronze:{shell:{color:12944488,metalness:.9,roughness:.14,clearcoat:1,clearcoatRoughness:.05},matte:{color:8212293,metalness:0,roughness:.55,bump:.12},caseOuter:{color:10907228,metalness:.5,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},caseIn:{color:9330517,metalness:0,roughness:.6,bump:.2},gold:14726250}};function lh(i){return new ve({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Jv:null,bumpScale:i.bump||0})}function eE(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness||0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbl-twoTone",t}function tE(i){let e=zf[i];return{shell:eE(lh(e.shell),e.matte),case:lh(e.caseOuter),inner:lh(e.caseIn),dark:new wt({color:329223,side:Ut,toneMapped:!1}),mesh:new wt({color:1975080,map:jv(),side:Ut,toneMapped:!1}),mic:new xe({color:460809,roughness:.82,metalness:.1,emissive:0,side:Ut}),gold:new ve({color:e.gold,metalness:1,roughness:.25}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1}),hinge:new ve({color:e.caseOuter.color,metalness:.7,roughness:.3,clearcoat:.6})}}var uh={y:1.6,z:22,r:18.5};function Gf(i,e){let t=i+5.4,n=e-.15,s=10.9,r=-.8,o=qc((t*s+n*r)/(s*s+r*r)),a=Math.hypot(t-s*o,n-r*o)-8.1,c=Math.hypot(i-uh.y,e-uh.z)-uh.r;return $(a,-c,.85)}var kf=(i,e,t,n,s,r,o)=>{let a=s-t,c=r-n,l=i-t,u=e-n,h=qc((l*a+u*c)/(a*a+c*c||1));return Math.hypot(l-a*h,u-c*h)-o},kn={grille:[-6,3.9,-1.2,3.7,1.35],mic:[8.6,.6,.8],duct:[-8.6,-4.4,.4,-6.3,.7],ductHole:[-9.4,-4,1]},Ms={vent:[-6.4,-.9,-1.4,-.9,1.3],mic:[-3.4,3.4,.7],pad:[-9.4,-.9,-9.4,1.6,2.3],pins:[[-9.4,-.55],[-9.4,1.25]]},fh={dir:Xi(-1,.22,-.08).normalize(),base:Xi(-4.8,5.4,-1.2),len:3.6,end:3.35,r:2.15,holeR:1.4},hh=null;function Vf(){if(hh)return hh;let{dir:i,base:e,len:t,end:n,r:s}=fh,r=qe(e.x,e.y-1,e.z,e.x+i.x*t,e.y-1+i.y*t,e.z+i.z*t,s),o=qe(e.x,e.y+1,e.z,e.x+i.x*t,e.y+1+i.y*t,e.z+i.z*t,s),a=e.clone().addScaledVector(i,n),c=bn(0,-5.25,.45,7.35),l=bn(0,5.45,-.5,7.25),u=qe(0,-5.25,.45,0,5.45,-.5,7.08),h=qe(-48,1.4,43,48,1.4,43,36),f=(p,x,m)=>{let g=Ce(Ce(u(p,x,m),c(p,x,m),1.35),l(p,x,m),1.35);g=$(g,-h(p,x,m),.9);let y=Ce(r(p,x,m),o(p,x,m),1.5);return y=$(y,(p-e.x)*i.x+(x-e.y)*i.y+(m-e.z)*i.z-n,.75),g=Ce(g,y,1.55),g};return hh={f:(p,x,m)=>{let g=f(p,x,m);if(g>2.5||g<-3.5)return g;let y=g,v=p-a.x,M=x-a.y,b=m-a.z,E=v*i.x+M*i.y+b*i.z,_=Math.hypot(v-i.x*E,M-i.y*E,b-i.z*E);return y=$(y,-Math.max(_-fh.holeR,-1-E),.2),y},base:f}}function nE(i,e,t,n){let s=0,r=20*n;if(i(s,e,t)>0)return null;for(let o=0;o<30;o++){let a=(s+r)/2;i(a,e,t)<0?s=a:r=a}return(s+r)/2}function iE(i,e,t,n,s=.05){let r=Xi(i(e+s,t,n)-i(e-s,t,n),i(e,t+s,n)-i(e,t-s,n),i(e,t,n+s)-i(e,t,n-s));return r.length()?r.normalize():Xi(1,0,0)}function Yc(i,e,t,{side:n=1,depth:s=.5,rings:r=6,seg:o=40,uvFn:a,reach:c=30}){let l=[],u=[],h=[],f=(g,y)=>{let v=nE(i,g,y,n);if(v===null)return null;let M=iE(i,v,g,y);return Xi(v,g,y).addScaledVector(M,-s)},d=(g,y)=>{let v=f(g,y)||Xi(n*5,g,y);l.push(v.x*Ye,v.y*Ye,v.z*Ye);let M=a(g,y);u.push(M[0],M[1])};d(t[0],t[1]);for(let g=0;g<o;g++){let y=g/o*Math.PI*2,v=Math.cos(y),M=Math.sin(y),b=0;for(;b<c&&e(t[0]+v*(b+.15),t[1]+M*(b+.15))<0;)b+=.15;for(let E=1;E<=r;E++)d(t[0]+v*b*(E/r),t[1]+M*b*(E/r))}let p=(g,y)=>1+g%o*r+(y-1);for(let g=0;g<o;g++){h.push(0,p(g,1),p(g+1,1));for(let y=1;y<r;y++)h.push(p(g,y),p(g,y+1),p(g+1,y+1),p(g,y),p(g+1,y+1),p(g+1,y))}let x=new Ot;if(x.setAttribute("position",new Je(l,3)),x.setAttribute("uv",new Je(u,2)),x.setIndex(h),x.computeVertexNormals(),x.attributes.normal.getX(0)*n<0){let g=x.index.array;for(let y=0;y<g.length;y+=3){let v=g[y+1];g[y+1]=g[y+2],g[y+2]=v}x.computeVertexNormals()}return x}var Uf={min:[-14,-14.5,-9.5],max:[9.5,16,9.5]};function sE(){return ph("gbl-bud",()=>{let i=Vf();return Ue(i.f,Uf.min,Uf.max,.21,{uvScale:3*Ye,mix:t=>1-Kv(-5.8,-2.4,t)}).scale(Ye,Ye,Ye)})}var rE=(i,e=1/.55)=>(t,n)=>[(t-i[0])*e,(n-i[1])*e],Zc=(i,e)=>ph(i,()=>e(Vf()));var oE=()=>Zc("gbl-grille-in",i=>Yc(i.f,(e,t)=>kf(e,t,...Ms.vent)+.12,[(Ms.vent[0]+Ms.vent[2])/2,Ms.vent[1]],{side:-1,depth:.55,uvFn:rE([0,0]),rings:5,seg:36})),mh=(i,e,t)=>Zc(i,n=>Yc(n.f,(s,r)=>Math.hypot(s-e[0],r-e[1])-e[2],[e[0],e[1]],{side:t,depth:1.3,uvFn:()=>[0,0],rings:2,seg:20})),aE=()=>mh("gbl-mic-out",kn.mic,1),cE=()=>mh("gbl-duct-hole",kn.ductHole,1),lE=()=>mh("gbl-mic-in",Ms.mic,-1),uE=()=>Zc("gbl-duct",i=>Yc(i.f,(e,t)=>kf(e,t,kn.duct[0],kn.duct[1],kn.duct[2],kn.duct[3],kn.duct[4]),[(kn.duct[0]+kn.duct[2])/2,(kn.duct[1]+kn.duct[3])/2],{depth:.6,uvFn:()=>[0,0],rings:3,seg:30})),or={y:[-11.5,11],z:[-6.5,6.6]};function hE(){return Zc("gbl-touch",i=>Yc(i.f,(e,t)=>Gf(e,t)+2.2,[-1,-.6],{depth:-.12,rings:14,seg:72,uvFn:(e,t)=>[(or.z[1]-t)/(or.z[1]-or.z[0]),(e-or.y[0])/(or.y[1]-or.y[0])]}))}function dE(i,e,t,n){let s=new Y,r=t(new O(sE(),e.shell),"mics");s.add(r);let o=new O(hE(),Qt([8,14]));o.userData.part="touch",o.userData.side=i==="R"?1:0,o.renderOrder=2,s.add(o);let a=e.mic,c=(b,E,_)=>{let S=new O(b,_);return S.userData.part=E,s.add(S),S};c(aE(),"mics",e.mic),c(cE(),"mics",e.mic),c(uE(),"mics",e.dark),c(lE(),"mics",e.dark);let l=new Y,u=t(new O(oE(),e.mesh),"tips");l.add(u);let{dir:h,base:f,end:d,holeR:p}=fh,x=f.clone().addScaledVector(h,d),m=t(new O(new St(p*Ye*.98,32),e.dark),"tips");m.quaternion.setFromUnitVectors(Xi(0,0,1),h),m.position.copy(x).addScaledVector(h,-.55).multiplyScalar(Ye);let g=new O(new St(p*Ye*.8,24),e.mesh);g.quaternion.copy(m.quaternion),g.position.copy(x).addScaledVector(h,-.45).multiplyScalar(Ye),l.add(m,g),s.add(l);for(let[b,E]of Ms.pins){let _=new O(new pe(.62*Ye,.62*Ye,.7*Ye,14).rotateZ(Math.PI/2),e.gold);_.position.set(-7.35*Ye,b*Ye,E*Ye),s.add(_)}let y=new Y,v=[];for(let b=0;b<=16;b++)v.push(new re(.012+b/16*.138,-.02*Math.pow(1-b/16,1.5)));y.add(t(new O(new gt(v,48).rotateZ(Math.PI/2),e.driver),"driver"));let M=t(new O(new pe(.095,.095,.04,32).rotateZ(Math.PI/2),e.magnet),"driver");return M.position.x=.035,y.add(M),y.position.set(-.04,-.02,.01),y.visible=!1,s.add(y),{group:s,head:r,tipGroup:l,driverGroup:y,stemGroup:new Y,touch:o,micMat:a,tipBase:0,drvBase:y.position.x}}var Wi={hw:25,hd:25,r:10.5,rr:4.6,H:27.8,LH:9.6,dome:.7,wall:2.6,deck:4.4};Wi.HB=Wi.H-Wi.LH;var dh=.25,Eo={x:10.4,z:-1.5,depth:9.6},ar=Wi.HB-Wi.deck;function fE(i,e,t,n){let s=Eo.x-n,r=ar+e,o=Eo.z-t;return Xi(i==="R"?s:-s,r,o)}var pE=(i,e,t)=>Gf(Eo.z-e,Eo.x-Math.abs(i))-t,mE=(i,e,t,n)=>(s,r,o)=>{let a=pE(s,o,i)+n,c=Math.abs(r-(e+t)/2)-(t-e)/2+n;return Math.min(Math.max(a,c),0)+Math.hypot(Math.max(a,0),Math.max(c,0))-n};function gE(){let{hw:i,hd:e,r:t,rr:n,H:s,LH:r,dome:o,wall:a,HB:c}=Wi,l=rt(i,e,t,0,s,n),u=(y,v,M)=>l(y,v,M)-o*qc((v-c)/r)*Math.max(0,1-(y/i)**2)*Math.max(0,1-(M/e)**2)*1.6,h=rt(i-a,e-a,t-a,ar,c+6,1.3),f=mE(.9,ar-Eo.depth,ar+8,3.2),d=Rt(0,c+dh,-e+8.4,11.6,1.1,1.7,.8),p=Rt(0,6.2,-e,4.3,1.55,3,1.4),x=Rt(0,c,-e+1.6,10.8,3.6,3.2,1);return{outer:u,base:(y,v,M)=>{let b=u(y,v,M);if(b>3)return b;let E=$(b,v-(c-dh),.4);return E=$(E,-h(y,v,M),.6),E=$(E,-f(y,v,M),.8),E=$(E,-p(y,v,M),.2),E=$(E,-x(y,v,M),.3),E},lid:(y,v,M)=>{let b=u(y,v,M);if(b>3)return b;let E=$(b,c+dh-v,.4);return E=$(E,-d(y,v,M),.3),E=$(E,-x(y,v,M),.3),E}}}function Bf(i){let{hw:e,hd:t,H:n,HB:s}=Wi,r=1.2;return ph(`gbl-case-${i}`,()=>{let o=gE(),a=(u,h,f)=>o.outer(u,h,f)<-.5?1:0,c=.4;return(i==="base"?Ue(o.base,[-e-r,-r,-t-r],[e+r,s+.8,t+r],c,{classify:a,uvScale:3*Ye}):Ue(o.lid,[-e-r,s-.8,-t-r],[e+r,n+1.6,t+r],c,{classify:a,uvScale:3*Ye}).translate(0,-s,t)).scale(Ye,Ye,Ye)})}function xE(i,e){let{hd:t,HB:n}=Wi,s=e(new O(Bf("base"),[i.case,i.inner]),"case"),r=e(new O(Bf("lid"),[i.case,i.inner]),"case"),o=new Y;o.position.y=-1,o.add(s);for(let f of["L","R"])for(let[d,p]of Ms.pins){let x=fE(f,-8.6,d,p),m=new O(new pe(.6*Ye,.6*Ye,.5*Ye,14),i.gold);m.position.set(x.x*Ye,(x.y-.25)*Ye,x.z*Ye),o.add(m)}for(let[f,d]of[["L",-9.8],["R",9.8]]){let p=new O(new On(4.6*Ye,4.6*Ye).rotateX(-Math.PI/2),new wt({map:Qv(f),transparent:!0,depthWrite:!1,toneMapped:!1}));p.position.set(d*Ye,(ar+.05)*Ye,17.6*Ye),p.renderOrder=1,o.add(p)}let a=new O(new St(.45*Ye,14).rotateX(-Math.PI/2),i.dark);a.position.set(0,(ar+.06)*Ye,14*Ye),o.add(a);let c=new Y;c.position.set(0,n*Ye,-t*Ye),c.add(r);let l=new O(new $t(21*Ye,1.2*Ye,8.5*Ye),i.hinge);l.position.set(0,.55*Ye,-1.4*Ye),l.userData.part="case",c.add(l),c.rotation.x=-1.9,o.add(c);let u=new wt({color:0,toneMapped:!1}),h=new O(new Gt(.62*Ye,14,10),u);return h.scale.z=.4,h.position.set(0,n*.5*Ye,(t+.02)*Ye),h.userData.part="case",o.add(h),{caseGroup:o,lidPivot:c,leds:[h],HB:n*Ye,D:t*2*Ye}}function Wf(i="black"){zf[i]||(i="black");let e=tE(i),t={},n=new Y;n.name="galaxy-buds-live";let s=(C,I)=>{C.userData.part=I,C.castShadow=!0;let A=w=>{let P=w.clone();return w.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(P.onBeforeCompile=w.onBeforeCompile,P.customProgramCacheKey=w.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let w of[C.material].flat())(t[I]||=new Set).add(w);return C},{caseGroup:r,lidPivot:o,leds:a,HB:c,D:l}=xE(e,s);n.add(r);let u=.7,h={};for(let C of["L","R"]){let I=C==="R"?1:-1,A=new Y;A.position.set(I*u,.12,.05);let w=new Y,P=dE(C,e,s,i);P.group.scale.x=I,w.add(P.group),w.rotation.y=-I*.35,A.add(w),n.add(A),h[C]={...P,sideGroup:A,mount:w}}n.position.y=.1,n.scale.setScalar(1.12);let f=new Q,d={},p=0,x=0,m=1,g=1,y="off",v=new Q(16777215),M=0,b=0,E=0,_=(C,I,A)=>new k(C,I,A),S=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.3,.5,.34],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(_(7.4*Ye,0,0)),mics:()=>h.L.head.localToWorld(_(7*Ye,kn.mic[0]*Ye,kn.mic[1]*Ye)),tips:()=>h.R.group.localToWorld(_(-8.6*Ye,-3.7*Ye,-.9*Ye)),case:()=>r.localToWorld(_(.35,c*.5,l/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.1,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,I){y=C,I&&v.set(I)},setMicGlow(C){b=C?1:0},thump(C=1){E=Math.max(E,C)},ripple(C,I,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,I)},swipe(C,I,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,I,0,A)},get exploded(){return p},update(C,I,A){let w=1-Math.pow(.0015,C);p+=(x-p)*w*.9;let P=Ff(p);m+=(Math.max(g,P)-m)*w*.7,o.rotation.x=-1.9*Ff(m);for(let U of["L","R"]){let F=h[U],L=U==="R"?1:-1,B=Math.sin(I*1.1+(L>0?0:1.7))*.03;F.sideGroup.position.set(L*(u+.3*P),.12+.3*P+B,.05),F.tipGroup.position.x=F.tipBase-.32*P,F.driverGroup.visible=P>.02,F.driverGroup.position.x=F.drvBase-.2*P;let G=1+E*.02;F.group.scale.set(L*G,G,G)}E*=Math.pow(.02,C);for(let[U,F]of Object.entries(t)){d[U]=(d[U]||0)+((T.hover===U?1:0)-(d[U]||0))*w,f.copy(T.accent).multiplyScalar(.13*d[U]);for(let L of F)L.emissive&&!R.has(L)&&L.emissive.copy(f)}for(let U of S){let F=U.material.uniforms;F.uTime.value=I,F.uColor.value.copy(T.accent),F.uHoverAmt.value+=((T.hover==="touch"?1:0)-F.uHoverAmt.value)*w,F.uEnabled.value+=((A.touchPanel?1:.15)-F.uEnabled.value)*w}M+=(b-M)*w;let H=M*(.55+.45*Math.sin(I*5));for(let U of R)U.emissive.copy(T.accent).multiplyScalar(H*1.2+.13*(d.mics||0));a.forEach(U=>{let F=0;y==="connected"?F=.9:y==="pairing"?F=Math.sin(I*12)>0?1:0:y==="charging"&&(F=.4+.6*(.5+.5*Math.sin(I*2))),U.material.color.copy(v).multiplyScalar(F*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...S.filter(C=>!T.pickables.includes(C))),T}var Ff=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var ut=(i,e,t)=>new k(i,e,t),$c=.0056,Xf=.0105,vs=(i,e)=>(i.quaternion.setFromUnitVectors(ut(0,1,0),e.clone().normalize()),i),qf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Jc(i,e,t,{srgb:n=!0}={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new hn(s);return n&&(r.colorSpace=Bt),r.anisotropy=4,r}var gh=(i,e,t,n,s,r)=>{i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()};function yE(i){return Jc(160,640,(e,t,n)=>{e.fillStyle="#42464e",e.fillRect(0,0,t,n);let s=e.createLinearGradient(0,0,t,0);if(s.addColorStop(0,"rgba(255,255,255,0.10)"),s.addColorStop(.5,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=s,e.fillRect(0,0,t,n),i==="grille"){e.fillStyle="#08090a";for(let[r,o]of[[34,96],[n-96,n-34]])for(let a=r,c=0;a<o;a+=9,c++)for(let l=40+c%2*6;l<t-36;l+=12)e.beginPath(),e.arc(l,a,2.6,0,7),e.fill();return}e.save(),i==="oval"?(e.beginPath(),e.ellipse(t/2,n*.42,t*.38,n*.34,0,0,7),e.clip()):(gh(e,14,14,t-28,n*.66,46),e.clip()),e.strokeStyle="rgba(235,240,250,0.78)",e.lineWidth=4;for(let r=-n;r<n*1.2;r+=12)e.beginPath(),e.moveTo(-10,r+60),e.lineTo(t+10,r-70),e.stroke();e.restore()})}var Yf=(i,e)=>Jc(128,128,(t,n)=>{t.fillStyle=i,t.fillRect(0,0,n,n),t.fillStyle=e;for(let s=0,r=4;r<n;r+=7,s++)for(let o=s%2*4+3;o<n;o+=8)t.beginPath(),t.arc(o,r,2.3,0,7),t.fill()}),_E=()=>Jc(512,128,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.strokeStyle="#fff",i.lineWidth=3;for(let n=-t;n<e+t;n+=8)i.beginPath(),i.moveTo(n,t),i.lineTo(n+t*.7,0),i.stroke()},{srgb:!1}),Zf=()=>Jc(512,384,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#0c1126"),n.addColorStop(1,"#1b2347"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e*.72,t*.2,0,e*.72,t*.2,e*.55);s.addColorStop(0,"rgba(90,140,255,0.45)"),s.addColorStop(1,"rgba(90,140,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,255,255,0.55)";for(let o=0;o<4;o++)i.beginPath(),i.arc(30+o*22,28,5,0,7),i.fill();i.fillStyle="rgba(190,210,255,0.5)",gh(i,e*.22,t*.22,e*.56,t*.16,16),i.fill(),i.fillStyle="rgba(190,210,255,0.22)",gh(i,e*.3,t*.44,e*.4,t*.05,8),i.fill();let r=[[.27,"#6fe3a1",.85],[.5,"#8fb6ff",.55],[.73,"#6fe3a1",1]];for(let[o,a,c]of r)i.lineWidth=12,i.strokeStyle="rgba(255,255,255,0.14)",i.beginPath(),i.arc(e*o,t*.68,44,0,7),i.stroke(),i.strokeStyle=a,i.lineCap="round",i.beginPath(),i.arc(e*o,t*.68,44,-Math.PI/2,-Math.PI/2+Math.PI*2*c),i.stroke();i.fillStyle="rgba(255,255,255,0.3)";for(let o=0;o<5;o++)i.beginPath(),i.arc(e/2+(o-2)*16,t-24,o===2?5:3.5,0,7),i.fill()}),xh={"jbl-tour-pro":{black:{label:"Black",body:1513499,case:1710878,inner:855311,tip:1776671},latte:{label:"Latte",body:11905433,case:12365984,inner:10129281,tip:13616824}},"jbl-live-beam":{black:{label:"Black",body:3026997,case:2961204,inner:1710878,tip:2303016},green:{label:"Green",body:2058840,case:2254166,inner:1722944,tip:1920322},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-buds":{black:{label:"Black",body:3158583,case:3092790,inner:1776672,tip:2829360},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-flex":{black:{label:"Black",body:723982,case:2961204,inner:1710878,tip:2303016},sand:{label:"Sand",body:11574404,case:12759711,inner:13681587,tip:14471876},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692}}},ME={"jbl-tour-pro":{metalness:.25,roughness:.5,clearcoat:.1,clearcoatRoughness:.5,bump:.1},"jbl-live-beam":{metalness:.5,roughness:.5,clearcoat:.2,clearcoatRoughness:.4,bump:.12},"jbl-live-buds":{metalness:.55,roughness:.4,clearcoat:.25,clearcoatRoughness:.35,bump:.12},"jbl-live-flex":{metalness:0,roughness:.12,clearcoat:1,clearcoatRoughness:.05,bump:0}};function vE(i){let e=xh[i].black,t=ME[i],n=Yt(512,.7),s=(o,a)=>(o.userData.role=a,o),r=i==="jbl-tour-pro";return{body:s(new ve({color:e.body,metalness:t.metalness,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,bumpMap:t.bump?n:null,bumpScale:t.bump}),"body"),plate:new ve({color:16777215,map:yE(r?"grille":i==="jbl-live-buds"?"oval":"pill"),metalness:r?.3:.55,roughness:r?.4:.16,clearcoat:1,clearcoatRoughness:.05}),case:s(new ve({color:xh[i].black.case,metalness:r?.35:.6,roughness:r?.5:.38,clearcoat:r?.05:.2,clearcoatRoughness:.4,bumpMap:n,bumpScale:.1}),"case"),inner:s(new ve({color:e.inner,roughness:r?.7:.55,clearcoat:.1,bumpMap:n,bumpScale:.2}),"inner"),silicone:s(new ve({side:Ut,color:e.tip,roughness:.5,sheen:.5,sheenColor:new Q(7041152),sheenRoughness:.5}),"tip"),dark:new xe({color:328966,roughness:.9}),mic:new xe({color:657932,roughness:.8,emissive:new Q(0)}),steel:new ve({color:12172742,metalness:1,roughness:.28}),copper:new ve({color:12946274,metalness:1,roughness:.28}),gold:new ve({color:14264671,metalness:1,roughness:.25}),seam:new ve({color:13225172,metalness:1,roughness:.18}),speaker:new xe({map:Yf("#8f939b","#23252a"),metalness:.6,roughness:.45}),micMesh:new xe({map:Yf("#9ea2aa","#1a1b1e"),metalness:.6,roughness:.5}),glass:new ve({color:329224,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03}),screen:new ve({color:658452,map:Zf(),emissive:16777215,emissiveMap:Zf(),emissiveIntensity:.42,roughness:.08,clearcoat:1,clearcoatRoughness:.03,metalness:.1}),ribs:new xe({color:0,alphaMap:_E(),opacity:.5,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}function $f(i,e,t,n){let s=new Bi;s.moveTo(-i+t,-e),s.lineTo(i-t,-e),s.absarc(i-t,-e+t,t,-Math.PI/2,0),s.lineTo(i,e-t),s.absarc(i-t,e-t,t,0,Math.PI/2),s.lineTo(-i+t,e),s.absarc(-i+t,e-t,t,Math.PI/2,Math.PI),s.lineTo(-i,-e+t),s.absarc(-i+t,-e+t,t,Math.PI,Math.PI*1.5);let r=new cs(s,{depth:n,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16});return r.translate(0,0,-n/2),r}function yh(i,e,t=1){let n=new Y,s=[new re(.03*t,0)];for(let a=0;a<=24;a++){let c=a/24;s.push(new re((.046+.062*Math.sin(Math.min(1,(1-c)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,c*5)))*t,c*.12*t))}let r=e(new O(new gt(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.scale.set(1,1,1.1);let o=new O(new St(.036*t,28).rotateY(-Math.PI/2),i.micMesh);return o.position.x=-.118*t,n.add(r,o),n}function _h(i,e,t,n=.01){let s=new k().subVectors(t,e).normalize();i.position.copy(t).addScaledVector(s,n),i.quaternion.setFromUnitVectors(ut(-1,0,0),s)}function Kc(i,e,t){let n=new Y,s=[];for(let o=0;o<=16;o++)s.push(new re(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));n.add(e(new O(new gt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new O(new pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.03,n.add(r),n.position.copy(t),n.visible=!1,n}function jc(i,e,{hw:t,hl:n,n:s,px:r,py:o,pz:a=0,raise:c=.005}){let l=jt(t,n,s,(h,f)=>c*(1-Math.min(1,Math.pow(Math.abs(h),4)+Math.pow(Math.abs(f),4)))**.35,{rings:10,seg:72}),u=e(new O(l,i.plate),"touch");return u.rotation.y=Math.PI/2,u.position.set(r,o,a),u}function Qc(i,e,t,n,s,r,o=0){let a=new O(jt(i,e,t,()=>0,{rings:10,seg:64}),Qt([6,24]));return a.rotation.y=Math.PI/2,a.position.set(s,r,o),a.userData.part="touch",a.userData.side=n==="R"?1:0,a.renderOrder=2,a}function Mh({top:i,bottom:e,wTop:t,wBot:n,t:s,rr:r,cx:o=0,zc:a=0}){return(c,l,u)=>{let h=Math.max(e,Math.min(i,l)),f=(h-e)/(i-e),d=n+(t-n)*f,x=Math.hypot(l-h,u-a)-d+r,m=Math.abs(c-o)-s+r;return Math.min(Math.max(x,m),0)+Math.hypot(Math.max(x,0),Math.max(m,0))-r}}function wo(i,e,t){let n=Tt(i,e,t.clone().normalize(),.8),s=.004,r=ut(i(n.x+s,n.y,n.z)-i(n.x-s,n.y,n.z),i(n.x,n.y+s,n.z)-i(n.x,n.y-s,n.z),i(n.x,n.y,n.z+s)-i(n.x,n.y,n.z-s)).normalize();return{p:n,n:r}}var cr={stem:{top:.06,bottom:-.3,wTop:.092,wBot:.078,t:.07,rr:.036},headA:{c:ut(-.07,.13,0),r:.15},headB:{c:ut(-.05,.17,-.015),r:.125},noz:{a:ut(-.17,.15,.005),b:ut(-.27,.19,.02),r:.07},plane:.072};function EE(){let{stem:i,headA:e,headB:t,noz:n,plane:s}=cr,r=Mh(i),o=bn(e.c.x,e.c.y,e.c.z,e.r),a=bn(t.c.x,t.c.y,t.c.z,t.r),c=qe(n.a.x,n.a.y,n.a.z,n.b.x,n.b.y,n.b.z,n.r);return{f:(u,h,f)=>{let d=Ce(Ce(o(u,h,f),a(u,h,f),.07),r(u,h,f),.06);return d=$(d,u-s,.03),Ce(d,c(u,h,f),.05)}}}function bE(i,e,t,n){let s=EE(),r=Fe("jbll-beam-bud",()=>Ue(s.f,[-.4,-.36,-.2],[.12,.32,.2],$c)),o=new Y,a=t(new O(r,e.body),"mics"),c=jc(e,t,{hw:.062,hl:.22,n:3.4,px:cr.plane+8e-4,py:-.04}),l=Qc(.062,.22,3.4,i,cr.plane+.0065,-.04),u=e.mic.clone(),h=[],f=[[ut(-.13,.22,.075),ut(-.25,.95,.4),.014,"steel"],[ut(-.15,.2,-.045),ut(-.3,.95,-.12),.012,"steel"],[ut(-.12,.24,0),ut(-.3,.9,.12),.026,"dark"]];for(let[v,M,b,E]of f){let{p:_,n:S}=wo(s.f,v,M),R=vs(new O(new pe(b,b,.006,20),E==="dark"?u:e.steel),S);R.position.copy(_).addScaledVector(S,-6e-4),h.push(R)}let d=new O(new Gt(1,20,12),e.dark);d.scale.set(.004,.028,.02),d.position.set(-cr.stem.t+5e-4,-.12,0);let p=wo(s.f,ut(-.01,-.22,0),ut(-.15,-1,.1)),x=vs(new O(new pe(.03,.03,.008,24),e.steel),p.n);x.position.copy(p.p).addScaledVector(p.n,-.001);let m=vs(new O(new pe(.016,.016,.01,16),e.dark),p.n);m.position.copy(p.p).addScaledVector(p.n,5e-4);let g=yh(e,t,1.12);_h(g,cr.noz.a,cr.noz.b,0);let y=Kc(e,t,ut(-.12,.15,0));return o.add(a,c,l,...h,d,x,m,g,y),o.rotation.set(.1,0,-.08),{group:o,head:a,tipGroup:g,driverGroup:y,touch:l,micMat:h[2].material,tipBase:g.position.x,drvBase:y.position.x}}var bo={head:{c:ut(-.07,.085,0),r:.148,h:.115,rr:.06},stem:{top:.04,bottom:-.3,wTop:.085,wBot:.068,t:.058,rr:.03,cx:0},noz:{a:ut(-.17,.09,0),b:ut(-.26,.115,.025),r:.058},plane:.055};function SE(){let{head:i,stem:e,noz:t,plane:n}=bo,s=Mh(e),r=Hn(i.c.x,i.c.y,i.c.z,i.r,i.h,i.rr),o=qe(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(c,l,u)=>{let h=Math.abs(c-i.c.x)<i.h-.02?.0022*(.5+.5*Math.cos((c-i.c.x)/.022*Math.PI*2)):0,f=Ce(r(c,l,u)-h,s(c,l,u),.045);return f=$(f,c-n,.02),Ce(f,o(c,l,u),.05)}}}function TE(i,e,t){let n=SE(),s=Fe("jbll-tourpro-bud",()=>Ue(n.f,[-.36,-.36,-.2],[.1,.26,.2],$c)),r=new Y,o=t(new O(s,e.body),"mics"),a=jc(e,t,{hw:.052,hl:.235,n:5,px:bo.plane+8e-4,py:-.04,raise:.004}),c=Qc(.052,.235,5,i,bo.plane+.0055,-.04),l=e.mic.clone(),u=wo(n.f,ut(-.07,.1,0),ut(0,1,0)),h=t(vs(new O(new pe(.014,.014,.006,16),l),u.n),"mics");h.position.copy(u.p);let f=t(new O(new Gt(1,18,12),e.copper),"driver");f.scale.set(.02,.012,.03),f.position.set(-.025,-.3,0),f.userData.part="case";let d=yh(e,t);_h(d,bo.noz.a,bo.noz.b,.012);let p=Kc(e,t,ut(-.1,.085,0));return r.add(o,a,c,h,f,d,p),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:d,driverGroup:p,touch:c,micMat:h.material,tipBase:d.position.x,drvBase:p.position.x}}var So={a:{p:ut(-.02,-.04,0),q:ut(-.02,.06,0),r:.16},b:{c:ut(-.1,-.02,.03),r:.15},noz:{a:ut(-.17,-.01,.035),b:ut(-.23,.01,.05),r:.07},plane:.118};function wE(){let{a:i,b:e,noz:t,plane:n}=So,s=qe(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),r=bn(e.c.x,e.c.y,e.c.z,e.r),o=qe(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(c,l,u)=>{let h=Ce(s(c,l,u),r(c,l,u),.09);return h=$(h,c-n,.035),Ce(h,o(c,l,u),.05)}}}function RE(i,e,t){let n=wE(),s=Fe("jbll-buds-bud",()=>Ue(n.f,[-.38,-.26,-.22],[.14,.3,.22],$c)),r=new Y,o=t(new O(s,e.body),"mics"),a=jc(e,t,{hw:.092,hl:.14,n:2.3,px:So.plane+8e-4,py:.01,raise:.006}),c=Qc(.092,.14,2.3,i,So.plane+.0075,.01),l=e.mic.clone(),u=[],h=[[ut(-.12,.1,.1),ut(-.3,.7,.9),.028,"micMesh"],[ut(-.14,.18,-.02),ut(-.3,.95,-.1),.012,"dark"],[ut(-.1,-.12,.1),ut(-.3,-.7,.8),.01,"steel"]];for(let[p,x,m,g]of h){let{p:y,n:v}=wo(n.f,p,x),M=vs(new O(new pe(m,m,.006,20),g==="dark"?l:e[g]),v);M.position.copy(y).addScaledVector(v,-8e-4),u.push(M)}let f=yh(e,t,1.1);_h(f,So.noz.a,So.noz.b,0);let d=Kc(e,t,ut(-.1,0,0));return r.add(o,a,c,...u,f,d),r.rotation.set(.05,0,-.1),{group:r,head:o,tipGroup:f,driverGroup:d,touch:c,micMat:u[1].material,tipBase:f.position.x,drvBase:d.position.x}}var To={head:{p:ut(-.06,.12,.02),q:ut(-.04,.2,-.01),r:.158},stem:{top:.06,bottom:-.4,wTop:.088,wBot:.064,t:.062,rr:.034,cx:0},plane:.064,dish:{dir:ut(-.95,.16,.28),r:.085}};function AE(){let{head:i,stem:e,plane:t,dish:n}=To,s=Mh(e),r=qe(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),o=(h,f,d)=>$(Ce(r(h,f,d),s(h,f,d),.07),h-t,.03),a=Tt(o,ut(-.05,.15,.02),n.dir.clone().normalize(),.5),c=n.dir.clone().normalize(),l=(h,f,d)=>{let p=h-a.x,x=f-a.y,m=d-a.z,g=p*c.x+x*c.y+m*c.z,v=Math.hypot(p-c.x*g,x-c.y*g,m-c.z*g)-n.r+.006,M=Math.abs(g)-.012+.006;return Math.min(Math.max(v,M),0)+Math.hypot(Math.max(v,0),Math.max(M,0))-.006};return{f:(h,f,d)=>$(o(h,f,d),-l(h,f,d),.006),G:a,dn:c}}function CE(i,e,t){let n=AE(),s=Fe("jbll-flex-bud",()=>Ue(n.f,[-.3,-.46,-.22],[.1,.38,.22],$c)),r=new Y,o=t(new O(s,e.body),"mics"),a=jc(e,t,{hw:.05,hl:.27,n:4.2,px:To.plane+8e-4,py:-.07,raise:.004}),c=Qc(.05,.27,4.2,i,To.plane+.0055,-.07),l=new Y,u=t(new O(new St(To.dish.r-.006,36),e.speaker),"tips");u.material.side=Ut,u.quaternion.setFromUnitVectors(ut(0,0,1),n.dn),l.add(u),l.position.copy(n.G).addScaledVector(n.dn,.004);let h=e.mic.clone(),f=wo(n.f,ut(-.005,-.3,0),ut(0,-1,.25)),d=t(vs(new O(new pe(.036,.036,.008,24),e.micMesh),f.n),"mics");d.material=h,d.position.copy(f.p).addScaledVector(f.n,-.002);let p=vs(new O(new Jt(.038,.004,8,32).rotateX(Math.PI/2),e.steel),f.n);p.position.copy(f.p).addScaledVector(f.n,5e-4);let x=[-.07,-.015].map(g=>{let y=new O(new St(.011,14).rotateY(-Math.PI/2),e.dark);return y.position.set(-To.stem.t-8e-4,g-.12,0),y}),m=Kc(e,t,ut(-.07,.14,.02));return r.add(o,a,c,l,d,p,...x,m),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:l,driverGroup:m,touch:c,micMat:d.material,tipBase:l.position.x,drvBase:m.position.x}}var Jf={"jbl-tour-pro":TE,"jbl-live-beam":bE,"jbl-live-buds":RE,"jbl-live-flex":CE},PE={"jbl-tour-pro":{hw:.51,hd:.27,r:.13,rr:.075,H:1.11,LH:.32,wells:"tour",screen:"front",pad:!1},"jbl-live-beam":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0},"jbl-live-buds":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"bean",screen:"top",pad:!0},"jbl-live-flex":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0}};function Kf(i,e,t){if(i.wells==="bean")return ct(t*.24,e-.07,.02,.19,.13,.27);if(i.wells==="tour"){let r=ct(t*.21,e-.1,0,.15,.16,.17),o=qe(t*.21,e-.16,0,t*.21,e-.5,0,.085);return(a,c,l)=>Ce(r(a,c,l),o(a,c,l),.05)}let n=ct(t*.2,e-.06,-.12,.15,.12,.16),s=qe(t*.2,e-.09,-.08,t*.32,e-.12,.26,.07);return(r,o,a)=>Ce(n(r,o,a),s(r,o,a),.06)}function IE(i){let e=PE[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,c=o-a,l=.03,u=.005,h=rt(t,n,s,0,o,r),f=e.swell||0,d=(E,_,S)=>{let R=(_-c)/(o*.6),T=1+f*Math.max(0,1-R*R);return h(E/T,_,S/T)*T},p=o-l-.01,x=rt(t-l,n-l,Math.max(.04,s-l),c-.2,p,Math.max(.02,r-l));if(e.pad){let E=rt(t*.6,n*.55,.1,p-.045,p+.2,.025),_=x;x=(S,R,T)=>$(_(S,R,T),-E(S,R,T),.012)}let m=rt(t-l,n-l,Math.max(.04,s-l),c-.03,c+.2,.012),g=Kf(e,c,-1),y=Kf(e,c,1),v=Rt(0,c*.36,-n,.05,.017,.03,.014);return{C:e,HB:c,outer:d,base:(E,_,S)=>{let R=$(d(E,_,S),_-(c-u),.008);return R=$(R,-m(E,_,S),.01),R=$(R,-Math.min(g(E,_,S),y(E,_,S)),.02),R=$(R,-v(E,_,S),.003),R},lid:(E,_,S)=>$($(d(E,_,S),c+u-_,.008),-x(E,_,S),.012)}}function LE(i,e,t){let n=IE(i),{hw:s,hd:r,H:o,r:a,rr:c}=n.C,{HB:l}=n,u=n.C.LH,h=(R,T,C)=>n.outer(R,T,C)<-.012?1:0,f=.03,d=Fe(`jbll-${i}-case`,()=>Ue(n.base,[-s-f,-f,-r-f],[s+f,l+.02,r+f],Xf,{classify:h})),p=Fe(`jbll-${i}-lid`,()=>Ue(n.lid,[-s-f,l-.02,-r-f],[s+f,o+.08,r+f],Xf,{classify:h}).translate(0,-l,r)),x=new Y,m=i==="jbl-tour-pro";x.position.y=m?-1.2:-.95,x.add(t(new O(d,[e.case,e.inner]),"case"));let g=new Y;g.position.set(0,l,-r),g.add(t(new O(p,[e.case,e.inner]),"case")),g.rotation.x=-1.9,x.add(g);let y=new O(new go(m?.4:.34,.05,.05,3,.012),e.steel);y.position.set(0,l+.002,-r+.022),x.add(y);let v=m?{x:.21,y:l-.58,z:0}:n.C.wells==="bean"?{x:.24,y:l-.195,z:.02}:{x:.2,y:l-.172,z:-.1};for(let R of[-1,1])for(let T of[-.022,.022]){let C=new O(new pe(.008,.008,.012,12),e.gold);C.position.set(R*v.x+T,v.y,v.z),x.add(C)}if(!m){let R=new O(new On(s*2-.34,.15).rotateX(-Math.PI/2),e.ribs);R.position.set(0,l-.03+.001,-r+.16),x.add(R);for(let T of[-1,1]){let C=new O(new St(.018,18).rotateX(-Math.PI/2),e.dark);C.position.set(T*(s-.1),l-.03+.001,.12),x.add(C)}}let M=new Y,b;if(n.C.screen==="top"){let R=s-.13,T=r-.12,C=new O($f(R,T,.085,.012).rotateX(-Math.PI/2),e.glass);C.position.set(0,u-.004,r),b=new O(jt(R-.07,T-.07,7,()=>0,{rings:4,seg:48}),e.screen),b.rotation.x=-Math.PI/2,b.position.set(0,u+.0075,r),M.add(C,b),g.add(M)}else{let R=s-.06,T=.33,C=new O($f(R,T,.05,.012),e.glass);C.position.set(0,.07+T,r-.003),b=new O(jt(R-.045,T-.045,7,()=>0,{rings:4,seg:48}),e.screen),b.position.set(0,.07+T,r+.0085),M.add(C,b),x.add(M);let I=new Bi,A=(F,L,B,G)=>{F.moveTo(-L+G,-B),F.lineTo(L-G,-B),F.absarc(L-G,-B+G,G,-Math.PI/2,0),F.lineTo(L,B-G),F.absarc(L-G,B-G,G,0,Math.PI/2),F.lineTo(-L+G,B),F.absarc(-L+G,B-G,G,Math.PI/2,Math.PI),F.lineTo(-L,-B+G),F.absarc(-L+G,-B+G,G,Math.PI,Math.PI*1.5)};A(I,s+.001,r+.001,a);let w=new os;A(w,s-.02,r-.02,a-.02),I.holes.push(w);let P=new cs(I,{depth:.014,bevelEnabled:!1,curveSegments:12});P.rotateX(-Math.PI/2);let H=new O(P,e.seam);H.position.y=l-.007,H.scale.set(1,1,-1),x.add(H);let U=new O(new go(s*1.5,.5,.02,3,.01),e.inner);U.position.set(0,l*.5,-r-.003),x.add(U)}b.userData.part="case";let E=new wt({color:0,toneMapped:!1}),_=new O(new Gt(.011,14,10),E);_.scale.z=.4,_.position.set(0,m?.03:l*.4,r+.001),_.userData.part="case",x.add(_);let S=new O(new It(.011,.07,4,12).rotateZ(Math.PI/2),e.dark);return S.scale.z=.3,S.position.set(0,l*.36,-r+.004),x.add(S),{caseGroup:x,lidPivot:g,leds:[_],HB:l,D:r*2,screenMesh:b}}var DE={"jbl-tour-pro":{sideX:.62,sideY:.1,sideZ:.1,rotY:.35,scale:1,rootY:.55,views:{home:{az:.5,polar:1.28,r:7.4},controls:{az:1.2,polar:1.32,r:5.4},device:{az:-.25,polar:1.12,r:6.6},explode:{az:.6,polar:1.15,r:8.2}}},"jbl-live-beam":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-buds":{sideX:.62,sideY:.12,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-flex":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}}};function Ro(i="jbl-live-beam"){Jf[i]||(i="jbl-live-beam");let e=vE(i),t=DE[i],n={},s=new Y;s.name=i;let r=(I,A)=>{I.userData.part=A,I.castShadow=!0;let w=P=>{let H=P.clone();return P.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(H.onBeforeCompile=P.onBeforeCompile,H.customProgramCacheKey=P.customProgramCacheKey),H};I.material=Array.isArray(I.material)?I.material.map(w):w(I.material);for(let P of[I.material].flat())(n[A]||=new Set).add(P);return I},{caseGroup:o,lidPivot:a,leds:c,HB:l,D:u}=LE(i,e,r);s.add(o);let h={};for(let I of["L","R"]){let A=I==="R"?1:-1,w=new Y;w.position.set(A*t.sideX,t.sideY,t.sideZ);let P=new Y,H=Jf[i](I,e,r);H.group.scale.x=A,P.add(H.group),P.rotation.y=-A*t.rotY,w.add(P),s.add(w),h[I]={...H,sideGroup:w,mount:P}}s.position.y=t.rootY,s.scale.setScalar(t.scale);let f=new Q,d={},p=0,x=0,m=1,g=1,y="off",v=new Q(16777215),M=0,b=0,E=0,_=(I,A,w)=>new k(I,A,w),S=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T=xh[i],C={root:s,sides:h,parts:n,touchPanel:h.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:t.rootY,shieldScale:[.36,.4,.4],ringScale:.64,finishes:Object.keys(T),finish:"black",views:{...t.views,sound:t.views.home,minR:3.2,maxR:13},anchors:{touch:()=>h.R.touch.localToWorld(_(0,.08,0)),mics:()=>h.L.head.localToWorld(_(0,.2,0)),tips:()=>h.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>o.localToWorld(_(.42,l*.6,u/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(I){x=I?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(I,A){y=I,A&&v.set(A)},setMicGlow(I){b=I?1:0},thump(I=1){E=Math.max(E,I)},ripple(I,A,w){(w||C.touchPanel).material.uniforms.uRipple.value.set(I.x,I.y,A)},swipe(I,A,w){C.touchPanel.material.uniforms.uSwipe.value.set(I,A,0,w)},get exploded(){return p},setFinish(I){let A=T[I]||T.black;C.finish=T[I]?I:"black";for(let w of Object.values(n))for(let P of w){let H=P.userData&&P.userData.role;H&&A[H]!=null&&P.color.set(A[H])}},update(I,A,w){let P=1-Math.pow(.0015,I);p+=(x-p)*P*.9;let H=qf(p);m+=(Math.max(g,H)-m)*P*.7,a.rotation.x=-1.9*qf(m);for(let F of["L","R"]){let L=h[F],B=F==="R"?1:-1,G=Math.sin(A*1.1+(B>0?0:1.7))*.03;L.sideGroup.position.set(B*(t.sideX+.3*H),t.sideY+.3*H+G,t.sideZ),L.tipGroup.position.x=L.tipBase-.3*H,L.driverGroup.visible=H>.02,L.driverGroup.position.x=L.drvBase-.16*H;let q=1+E*.02;L.group.scale.set(B*q,q,q)}E*=Math.pow(.02,I);for(let[F,L]of Object.entries(n)){d[F]=(d[F]||0)+((C.hover===F?1:0)-(d[F]||0))*P,f.copy(C.accent).multiplyScalar(.13*d[F]);for(let B of L)B.emissive&&!R.has(B)&&!B.emissiveMap&&B.emissive.copy(f)}for(let F of S){let L=F.material.uniforms;L.uTime.value=A,L.uColor.value.copy(C.accent),L.uHoverAmt.value+=((C.hover==="touch"?1:0)-L.uHoverAmt.value)*P,L.uEnabled.value+=((w.touchPanel?1:.15)-L.uEnabled.value)*P}M+=(b-M)*P;let U=M*(.55+.45*Math.sin(A*5));for(let F of R)F.emissive.copy(C.accent).multiplyScalar(U*1.4+.13*(d.mics||0));c.forEach(F=>{let L=0;y==="connected"?L=.9:y==="pairing"?L=Math.sin(A*12)>0?1:0:y==="charging"&&(L=.4+.6*(.5+.5*Math.sin(A*2))),F.material.color.copy(v).multiplyScalar(L*3)})}};return s.traverse(I=>{I.isMesh&&I.userData.part&&C.pickables.push(I)}),C.pickables.push(...S.filter(I=>!C.pickables.includes(I))),C}var Sh=Yt(512,.7),Ve=(i,e,t)=>new k(i,e,t),jf=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},vh=(i,e,t)=>i+(e-i)*t,Th=i=>Math.max(0,Math.min(1,i)),wh={"jbl-tune-beam":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}},"jbl-tune-buds":{black:{label:"Black",body:1250326,rim:1513499,inner:526602},white:{label:"White",body:14474458,rim:15658734,inner:7105904},blue:{label:"Blue",body:4280445,rim:5596570,inner:988196}},"jbl-tune-flex":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}}},HE={"jbl-tune-beam":"beam","jbl-tune-buds":"buds","jbl-tune-flex":"flex"},lr={beam:"jbl-tune-beam",buds:"jbl-tune-buds",flex:"jbl-tune-flex"};function Eh(i){return new ve({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Sh:null,bumpScale:i.bump||0,sheen:i.sheen??.12,sheenColor:new Q(5922408),sheenRoughness:.7})}function NE(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-jbl",t}function UE(i,e){let t=wh[lr[i]][e],n=e==="white",s={color:t.body,roughness:n?.6:.66,bump:n?.1:.16};return{body:Eh({...s,clearcoat:.08,clearcoatRoughness:.5}),shell:NE(Eh({color:t.rim,roughness:.4,clearcoat:.3,clearcoatRoughness:.3,sheen:.04}),{color:t.body,roughness:.68,clearcoat:.04}),case:Eh({color:t.body,roughness:n?.62:.7,bump:n?.12:.2,clearcoat:.04}),inner:new ve({color:t.inner,roughness:.8,clearcoat:.05,clearcoatRoughness:.6,envMapIntensity:.2,bumpMap:Sh,bumpScale:.08}),dark:new xe({color:328966,roughness:.9}),silicone:new ve({color:n?12171703:t.body,roughness:.58,sheen:.2,sheenColor:new Q(4869720),side:Ut}),mesh:new xe({color:657932,roughness:.9,bumpMap:Sh,bumpScale:.5}),gold:new ve({color:13806434,metalness:1,roughness:.28}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}var Es=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s},ip=(i,e)=>(i.quaternion.setFromUnitVectors(Ve(0,1,0),e),i),Rh=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return bn(s.x,s.y,s.z,t)},Qf=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return qe(o.x,o.y,o.z,a.x,a.y,a.z,n)},sp=(i,e)=>Ve(i(e.x+.004,e.y,e.z)-i(e.x-.004,e.y,e.z),i(e.x,e.y+.004,e.z)-i(e.x,e.y-.004,e.z),i(e.x,e.y,e.z+.004)-i(e.x,e.y,e.z-.004)).normalize();function rp(i,e,{r0:t=.06,dome:n=.09,len:s=.12,oval:r=1,mouth:o=.72}={}){let a=new Y,c=e(new O(new pe(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");c.position.x=-.03,c.scale.z=r,a.add(c);let l=[],u=t*o;for(let p=0;p<=32;p++){let x=p/32,m=x<.6?t*.95+(n-t*.95)*Math.sin(x/.6*Math.PI*.5):u+(n-u)*Math.sqrt(Math.max(0,1-((x-.6)/.4)**2));l.push(new re(m,x*s))}let h=e(new O(new gt(l,48).rotateZ(Math.PI/2),i.silicone),"tips");h.position.x=-.05,h.scale.z=r,a.add(h);let f=new O(new pe(t*.7,t*.7,.05,28,1,!0).rotateZ(Math.PI/2),i.mesh);f.position.x=-.05-s+.012,f.scale.z=r;let d=new O(new St(t*.58,24).rotateY(-Math.PI/2),i.mesh);return d.position.x=f.position.x-.014,d.scale.z=r,a.add(f,d),a}function op(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Ve(-1,0,0),t)}function ap(i,e,t,n=()=>0){let s=new O(jt(i,e,2.4,n,{rings:12,seg:72}),Qt([8,14]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=t==="R"?1:0,s.renderOrder=2,s}function cp(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}var ep=.0058,BE={beam:{cx:.03,top:.02,bottom:-.5,hx0:.066,hx1:.084,hz0:.096,hz1:.122,rr:.056},flex:{cx:.02,top:0,bottom:-.62,hx0:.05,hx1:.066,hz0:.066,hz1:.09,rr:.043}};function FE(i){let e=BE[i],t=i==="flex",n=(e.top+e.bottom)/2,s=(e.top-e.bottom)/2,r=(S,R,T)=>{let C=Th((R-e.bottom)/(e.top-e.bottom)),I=vh(e.hx0,e.hx1,C),A=vh(e.hz0,e.hz1,C),w=Math.abs(S-e.cx)-I+e.rr,P=Math.abs(R-n)-s+e.rr,H=Math.abs(T)-A+e.rr;return Math.hypot(Math.max(w,0),Math.max(P,0),Math.max(H,0))+Math.min(Math.max(w,P,H),0)-e.rr},o=t?Es(Ve(-.005,.035,0),.135,.16,.165):Es(Ve(0,.06,0),.158,.172,.18),a=t?Es(Ve(.008,-.07,0),.088,.18,.115):Es(Ve(.02,-.02,0),.11,.15,.14),c=t?Ve(-.09,.02,0):Ve(-.095,.035,.028),l=t?Ve(-.2,0,.012):Ve(-.2,.01,.045),u=t?(()=>{let S=qe(c.x,c.y,c.z+.036,l.x,l.y,l.z+.036,.06),R=qe(c.x,c.y,c.z-.036,l.x,l.y,l.z-.036,.06);return(T,C,I)=>$(Ce(S(T,C,I),R(T,C,I),.045),l.x-.025-T,.012)})():qe(c.x,c.y,c.z,l.x,l.y,l.z,.072),h=(S,R,T)=>{let C=Ce(o(S,R,T),a(S,R,T),.07);return C=Ce(C,r(S,R,T),.05),C=Ce(C,u(S,R,T),.05),$(C,S-(e.cx+e.hx1+.004),.03)},f=Ve(.45,.78,-.42).normalize(),d=Tt(h,Ve(0,.05,0),f,.5),p=Ve(0,.5,.85).normalize(),x=Qf(d.clone().addScaledVector(p,-.034),d.clone().addScaledVector(p,.034),f,.0115,.02),m=e.cx+vh(e.hx0,e.hx1,.6),g=Ve(m,t?-.2:-.15,0),y=Ve(m,t?-.42:-.31,0),v=Qf(g,y,Ve(1,0,0),t?.03:.034,.0065),M=Ve(.35,-1,0).normalize(),b=Tt(h,Ve(e.cx,e.bottom+.15,0),Ve(.35,-1,0).normalize(),.5),E=Rh(b,M,.0105,.018);return{f:(S,R,T)=>$($($(h(S,R,T),-x(S,R,T),.003),-v(S,R,T),.004),-E(S,R,T),.002),S:e,nA:c,nB:l,hP:d,hn:f,tangent:p,fx:m,pillA:g,pillB:y,footP:b,footN:M,base:h}}var lp={},Ah=i=>lp[i]||=FE(i),Ch=()=>lp.buds||=kE();function Ph(i){if(i==="buds"){let t=Ch();return Fe("jblt-jbl-tune-buds-bud",()=>Ue(t.f,[-.3,-.22,-.28],[.17,.22,.28],ep*.95,{mix:(n,s,r)=>t.mix(n,s,r)}))}let e=Ah(i);return Fe(`jblt-${lr[i]}-bud`,()=>Ue(e.f,[-.3,e.S.bottom-.03,-.26],[.2,.3,.26],ep))}function OE(i,e){let t=new Y,n=e(new O(new St(.052,32).rotateY(-Math.PI/2),i.mesh),"tips");n.scale.z=1.75,n.position.x=-.0015;let s=e(new O(new Jt(.052,.0055,8,48).rotateY(Math.PI/2),i.body),"tips");return s.scale.z=1.75,t.add(n,s),t}function zE(i,e,t,n){let s=Ah(i),r=s.S,o=Ph(i),a=new Y,c=n(new O(o,t.body),"touch"),l=new Y;l.position.set(s.fx+.0012,(s.pillA.y+s.pillB.y)/2,0),l.add(ap(.06,.11,e));let u=l.children[0],h=t.dark.clone();h.emissive=new Q(0);let f=n(new O(new It(.0075,.058,4,12),h),"mics");f.quaternion.setFromUnitVectors(Ve(0,1,0),s.tangent),f.position.copy(s.hP).addScaledVector(s.hn,-.012);let d=n(ip(new O(new pe(.0075,.0075,.004,18),h),s.footN),"mics");d.position.copy(s.footP).addScaledVector(s.footN,-.014);let p=s.pillA.distanceTo(s.pillB),x=new O(new It(GE(i)*.8,p,6,16),t.inner);x.scale.x=.12,x.position.set(s.fx-.0058,(s.pillA.y+s.pillB.y)/2,0);let m=s.nB.clone().sub(s.nA).normalize(),g;i==="flex"?(g=OE(t,n),g.position.set(s.nB.x-.025,s.nB.y,s.nB.z)):(g=rp(t,n,{r0:.066,dome:.1,len:.11,oval:1.1}),op(g,s.nB.clone().addScaledVector(m,.045),m));let y=cp(t,n);y.position.set(-.08,.04,0);let v=(M,b)=>{let E=Tt(s.base,M,b.clone().normalize(),.5);return{p:E,n:sp(s.base,E)}};for(let M of[-.04,.04]){let b=v(Ve(0,-.3,M),Ve(-1,0,0)),E=new O(new pe(.0085,.0085,.004,16),t.gold);E.quaternion.setFromUnitVectors(Ve(0,1,0),b.n),E.position.copy(b.p).addScaledVector(b.n,6e-4),a.add(E)}return a.add(c,l,x,f,d,g,y),{group:a,head:c,tipGroup:g,driverGroup:y,stemGroup:new Y,touch:u,micMats:[h],micPos:s.hP.clone(),tipBase:g.position.x,drvBase:y.position.x,bottom:r.bottom}}var GE=i=>i==="flex"?.03:.034;function kE(){let n=Hn(0,0,0,.215,.1,.062),s=(S,R,T)=>n(S,R/.8,T)*.8,r=Es(Ve(-.1,-.015,0),.14,.15,.185),o=Ve(-.14,-.025,0),a=Ve(-.21,-.035,0),c=qe(o.x,o.y,o.z,a.x,a.y,a.z,.08),l={a:.158,b:.118,depth:.007},u=(S,R,T)=>(Math.hypot(T/l.a,R/l.b)-1)*l.b,h=(S,R,T)=>Math.max(u(S,R,T),-(S-(.1-l.depth))),f=(S,R,T)=>Ce(Ce(s(S,R,T),r(S,R,T),.07),c(S,R,T),.05),d=(S,R,T)=>$(f(S,R,T),-h(S,R,T),.007),p=Ve(.02,.17,.06),x=Ve(0,-.17,-.05),m=Ve(.12,1,.1).normalize(),g=Ve(.12,-1,-.1).normalize(),y=Tt(f,Ve(0,0,.06),m,.5),v=Tt(f,Ve(0,0,-.05),g,.5),M=Rh(y,m,.0075,.016),b=Rh(v,g,.0075,.016);return{f:(S,R,T)=>$($(d(S,R,T),-M(S,R,T),.002),-b(S,R,T),.002),D:.1,plate:l,nA:o,nB:a,tP:y,tN:m,lP:v,lN:g,mix:(S,R,T)=>(1-jf(-.012,-.002,u(S,R,T)))*jf(.1-l.depth-.004,.1-l.depth+.0015,S),base0:f,top:p,low:x}}function VE(i,e,t){let n=Ch(),s=Ph("buds"),r=new Y,o=t(new O(s,e.shell),"touch"),a=new Y;a.position.set(n.D-n.plate.depth+.0012,0,0);let c=ap(n.plate.a*.92,n.plate.b*.92,i);a.add(c);let l=e.dark.clone();l.emissive=new Q(0);let u=(m,g)=>{let y=t(ip(new O(new pe(.0055,.0055,.004,18),l),g),"mics");return y.position.copy(m).addScaledVector(g,-.012),y},h=n.nB.clone().sub(n.nA).normalize(),f=rp(e,t,{r0:.068,dome:.105,len:.115,oval:1.12});op(f,n.nB.clone().addScaledVector(h,.04),h);let d=cp(e,t);d.position.set(-.07,0,0);let p=(m,g)=>{let y=Tt(n.base0,m,g.clone().normalize(),.5);return{p:y,n:sp(n.base0,y)}},x=(m,g,y,v=6e-4)=>{let M=new O(m,g);M.quaternion.setFromUnitVectors(Ve(0,1,0),y.n),M.position.copy(y.p).addScaledVector(y.n,v),r.add(M)};for(let m of[-.055,.055])x(new pe(.0085,.0085,.004,16),e.gold,p(Ve(-.05,-.075,m),Ve(-.4,-1,0)));return x(new pe(.0135,.0135,.003,24),e.dark,p(Ve(-.05,.07,0),Ve(-.5,1,0))),r.add(o,a,u(n.tP,n.tN),u(n.lP,n.lN),f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new Y,touch:c,micMats:[l],micPos:n.tP.clone(),tipBase:f.position.x,drvBase:d.position.x,bottom:-.17}}var Ih={beam:{hw:.62,hd:.5,r:.4,rr:.26,H:.66,LH:.25,dome:.03,stem:!0},flex:{hw:.52,hd:.5,r:.36,rr:.26,H:.64,LH:.25,dome:.045,stem:!0},buds:{hw:.62,hd:.5,r:.36,rr:.25,H:.68,LH:.25,dome:.03,stem:!1}},tp=.0088,up=-.85,WE={beam:{tip:Ve(-.93,.3,.12),up:Ve(0,.28,-.96),yaw:-.14,wx:.31,show:.13},flex:{tip:Ve(-.92,.36,.12),up:Ve(0,.34,-.94),yaw:-.2,wx:.25,show:.13,dz:.03},buds:{out:Ve(.8,.52,-.28),wx:.31,show:.14}},bh={};function hp(i){if(bh[i])return bh[i];let e=WE[i],t=Ih[i],n=t.H-t.LH,s,r;i==="buds"?(s=e.out.clone().normalize(),r=Ve(0,.3,1),r.addScaledVector(s,-r.dot(s)).normalize()):(s=e.tip.clone().applyAxisAngle(Ve(0,1,0),e.yaw).negate().normalize(),r=e.up.clone().applyAxisAngle(Ve(0,1,0),e.yaw),r.addScaledVector(s,-r.dot(s)).normalize());let o=new k().crossVectors(s,r),a=new et().makeBasis(s,r,o),c=Ph(i).attributes.position.array,l=Ve(1e9,1e9,1e9),u=Ve(-1e9,-1e9,-1e9),h=Ve(0,0,0);for(let M=0;M<c.length;M+=9)h.set(c[M],c[M+1],c[M+2]).applyMatrix4(a),l.min(h),u.max(h);let f=i==="buds"?Ch():Ah(i),d=f.nB.clone().sub(f.nA).normalize(),p=f.nB.clone().addScaledVector(d,i==="flex"?.03:.16),x=i==="flex"?[p]:[p,p.clone().add(Ve(0,.08,0)),p.clone().add(Ve(0,-.08,0)),p.clone().add(Ve(0,0,.1))],m=l.clone(),g=u.clone();for(let M of x)h.copy(M).applyMatrix4(a),m.min(h),g.max(h);let y=Ve(e.wx-(l.x+u.x)/2,n+e.show-g.y,-(l.z+u.z)/2+(e.dz??-.03)),v={R:a,T:y,minY:y.y+m.y,maxY:y.y+g.y,minX:y.x+m.x,maxX:y.x+g.x,SH:f,dir:d,bodyLo:l.clone().add(y),bodyHi:u.clone().add(y)};return bh[i]=v,v}function XE(i){let e=hp(i),t=e.SH,n=e.R.clone().transpose().elements,s=i==="buds"?t.base0:t.base,r=qe(t.nB.x,t.nB.y,t.nB.z,t.nB.x+e.dir.x*.26,t.nB.y+e.dir.y*.26,t.nB.z+e.dir.z*.26,i==="flex"?.09:.11),o=e.bodyLo.clone().add(e.bodyHi).multiplyScalar(.5),a=e.bodyLo.distanceTo(e.bodyHi)/2+.3,c=.014,l=(u,h,f)=>{let d=Math.hypot(u-o.x,h-o.y,f-o.z)-a;if(d>.04)return d;let p=u-e.T.x,x=h-e.T.y,m=f-e.T.z,g=n[0]*p+n[4]*x+n[8]*m,y=n[1]*p+n[5]*x+n[9]*m,v=n[2]*p+n[6]*x+n[10]*m;return Math.min(s(g,y,v),r(g,y,v))-c};return(u,h,f)=>Math.min(l(u,h,f),l(-u,h,f))}function qE(i){let e=Ih[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:c}=e,l=o-a,u=.028,h=.005,f=rt(t,n,s,0,o,r),d=(E,_,S)=>{let R=1+.04*Math.sin(Math.PI*Th(_/o)),T=c?c*Th((_-l)/a)*Math.max(0,1-(E/t)**2-(S/n)**2*.4):0;return f(E/R,_,S/R)*R-T},p=rt(t-u,n-u,s-u,l-.2,o-u-.01,Math.max(.02,r-u)),x=rt(t-u,n-u,s-u,l-.035,l+.2,.012),m=XE(i),g=Es(Ve(0,l-.02,n+.03),.27,.125,.17),y=Es(Ve(0,l-.01,n-.04),.245,.1,.075),v=Rt(0,l*.38,-n,.05,.015,.03,.013);return{C:e,HB:l,outer:d,base:(E,_,S)=>{let R=$(d(E,_,S),_-(l-h),.008);return R=$(R,-x(E,_,S),.008),R=$(R,-m(E,_,S),.02),R=Ce(R,$($(y(E,_,S),d(E,_,S),.01),l-.03-_,.008),.012),R=$(R,-v(E,_,S),.003),R},lid:(E,_,S)=>$($($(d(E,_,S),l+h-_,.008),-p(E,_,S),.01),-g(E,_,S),.01),deck:x,cavity:p,well:m}}function YE(i,e,t){let n=qE(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,c=(S,R,T)=>n.deck(S,R,T)<.006||n.well(S,R,T)<.012?1:0,l=(S,R,T)=>n.cavity(S,R,T)<.012?1:0,u=.03,h=Fe(`jblt-${lr[i]}-case`,()=>Ue(n.base,[-s-u,-u,-r-u],[s+u,a+.16,r+u],tp,{classify:c})),f=Fe(`jblt-${lr[i]}-lid`,()=>Ue(n.lid,[-s-u,a-.02,-r-u],[s+u,o+.08,r+u],tp,{classify:l}).translate(0,-a,r)),d=new Y;d.position.y=up;let p=t(new O(h,[e.case,e.inner]),"case"),x=t(new O(f,[e.case,e.inner]),"case");d.add(p);let m=new Y;m.position.set(0,a,-r),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new O(new pe(.026,.026,.26,24).rotateZ(Math.PI/2),e.inner);g.position.set(0,a-.004,-r+.012),d.add(g);let y=Tt(n.base,Ve(0,a*.38,0),Ve(0,0,-1),1).z,v=new O(new It(.0105,.07,4,12).rotateZ(Math.PI/2),e.dark);v.scale.z=.3,v.position.set(0,a*.38,y+.004),d.add(v);let M=[],b=a+.03,E=Tt(n.base,Ve(0,b,r-.2),Ve(0,0,1),.4).z+.001,_=()=>new wt({color:0,toneMapped:!1});for(let S of[-.065,0,.065]){let R=new O(new It(.0062,.036,4,10),_());R.rotation.z=-.42,R.scale.z=.4,R.position.set(S,b,E),R.userData.part="case",d.add(R),M.push(R)}return{caseGroup:d,lidPivot:m,leds:M,HB:a,D:r*2,hd:r}}var np=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function el(i="jbl-tune-beam",e="black"){let t=HE[i]||(lr[i]?i:"beam"),n=lr[t];wh[n][e]||(e="black");let s=UE(t,e),r={},o=new Y;o.name=n;let a=(L,B)=>{L.userData.part=B,L.castShadow=!0;let G=q=>{let ee=q.clone();return q.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(ee.onBeforeCompile=q.onBeforeCompile,ee.customProgramCacheKey=q.customProgramCacheKey),ee};L.material=Array.isArray(L.material)?L.material.map(G):G(L.material);for(let q of[L.material].flat())(r[B]||=new Set).add(q);return L},{caseGroup:c,lidPivot:l,leds:u,HB:h,D:f}=YE(t,s,a);o.add(c);let p=Ih[t].stem,x={},m=hp(t),g=new et().makeScale(-1,1,1),y=new Dt().setFromRotationMatrix(m.R),v=new Dt().setFromRotationMatrix(g.clone().multiply(m.R).multiply(g));for(let L of["L","R"]){let B=L==="R"?1:-1,G=new Y,q=new Y,ee=p?zE(t,L,s,a):VE(L,s,a);ee.group.scale.x=B,q.add(ee.group),G.add(q),G.quaternion.copy(B>0?y:v),G.userData.y0=m.T.y+up,G.position.set(B*m.T.x,G.userData.y0,m.T.z),o.add(G),x[L]={...ee,sideGroup:G,mount:q}}o.position.y=0,o.scale.setScalar(1.2);let M=new Q,b={},E=0,_=0,S=1,R=1,T="off",C=new Q(16777215),I=0,A=0,w=0,P=(L,B,G)=>new k(L,B,G),H=[x.L.touch,x.R.touch],U=new Set([...x.L.micMats,...x.R.micMats]),F={root:o,sides:x,parts:r,touchPanel:x.R.touch,touchPanels:H,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:0,shieldScale:p?[.36,.52,.34]:[.34,.36,.38],ringScale:p?.66:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(P(0,.06,0)),mics:()=>x.L.head.localToWorld(x.L.micPos.clone()),tips:()=>x.R.tipGroup.localToWorld(P(-.2,0,0)),case:()=>c.localToWorld(P(.3,h*.9,f/2)),driver:()=>x.R.driverGroup.localToWorld(P(0,.09,0))},finishes:wh[n],finish:e,setExplode(L){_=L?1:0},toggleSwivel(){R=R?0:1},setExtend(){},setLed(L,B){T=L,B&&C.set(B)},setMicGlow(L){A=L?1:0},thump(L=1){w=Math.max(w,L)},ripple(L,B,G){(G||F.touchPanel).material.uniforms.uRipple.value.set(L.x,L.y,B)},swipe(L,B,G){F.touchPanel.material.uniforms.uSwipe.value.set(L,B,0,G)},get exploded(){return E},update(L,B,G){let q=1-Math.pow(.0015,L);E+=(_-E)*q*.9;let ee=np(E);S+=(Math.max(R,ee)-S)*q*.7;let Z=np(S);l.rotation.x=-1.9*Z;for(let ne of["L","R"]){let de=x[ne],he=ne==="R"?1:-1,He=Math.sin(B*1.1+(he>0?0:1.7))*.03;de.sideGroup.position.set(he*(m.T.x+.4*ee),de.sideGroup.userData.y0+.65*ee+He*ee,m.T.z),de.tipGroup.position.x=de.tipBase-.3*ee,de.driverGroup.visible=ee>.02,de.driverGroup.position.x=de.drvBase-.16*ee;let pt=1+w*.02;de.group.scale.set(he*pt,pt,pt)}w*=Math.pow(.02,L);for(let[ne,de]of Object.entries(r)){b[ne]=(b[ne]||0)+((F.hover===ne?1:0)-(b[ne]||0))*q,M.copy(F.accent).multiplyScalar(.13*b[ne]);for(let he of de)he.emissive&&!U.has(he)&&he.emissive.copy(M)}for(let ne of H){let de=ne.material.uniforms;de.uTime.value=B,de.uColor.value.copy(F.accent),de.uHoverAmt.value+=((F.hover==="touch"?1:0)-de.uHoverAmt.value)*q,de.uEnabled.value+=((G.touchPanel?1:.15)-de.uEnabled.value)*q}I+=(A-I)*q;let te=I*(.55+.45*Math.sin(B*5));for(let ne of U)ne.emissive.copy(F.accent).multiplyScalar(te*1.2+.13*(b.mics||0));u.forEach((ne,de)=>{let he=0;T==="connected"?he=.9:T==="pairing"?he=Math.sin(B*12)>0?1:0:T==="charging"&&(he=.4+.6*(.5+.5*Math.sin(B*2-de*.6))),ne.material.color.copy(C).multiplyScalar(he*3)})}};return o.traverse(L=>{L.isMesh&&L.userData.part&&F.pickables.push(L)}),F.pickables.push(...H.filter(L=>!F.pickables.includes(L))),F}var gp=Yt(512,.7),Qn=(i,e,t)=>new k(i,e,t),Co=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},it=(i,e,t={})=>({color:i,roughness:e,bump:.1,...t}),dp={"bw-pi5-s2":{shape:"nub",default:"storm",finishes:{storm:{body:it(2829617,.52,{clearcoat:.15,clearcoatRoughness:.45}),face:it(3026996,.42,{clearcoat:.3,clearcoatRoughness:.3,bump:.05}),accent:{color:7040629,metalness:.9,roughness:.34},case:it(2763824,.6,{bump:.14}),band:{color:7040629,metalness:.9,roughness:.34},tip:1842464},cloud:{body:it(12172223,.5,{clearcoat:.15}),face:it(12632774,.4,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:it(12172223,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:9343124},forest:{body:it(3099196,.52,{clearcoat:.15}),face:it(3362880,.42,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:it(3099196,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:1845794}},nubScale:1,caseBand:null},"bw-pi7-s2":{shape:"nub",default:"black",finishes:{black:{body:it(1316119,.36,{clearcoat:.3,clearcoatRoughness:.3}),face:it(1513498,.3,{clearcoat:.5,clearcoatRoughness:.2,bump:.04}),accent:{color:9146005,metalness:1,roughness:.28},case:it(1513498,.5,{bump:.12}),band:{color:9146005,metalness:1,roughness:.3},tip:1776671},white:{body:it(14276819,.38,{clearcoat:.3}),face:it(14539991,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:it(14276819,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:12171443},blue:{body:it(1911882,.36,{clearcoat:.3}),face:it(2043984,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:it(1911882,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:1449779}},nubScale:1,caseBand:{half:.04,at:0}},"bw-pi6":{shape:"slot",default:"storm",finishes:{storm:{body:it(3882306,.34,{clearcoat:.45,clearcoatRoughness:.22}),face:it(4145478,.28,{clearcoat:.55,clearcoatRoughness:.15,bump:.03}),accent:{color:3882306,metalness:.2,roughness:.34},case:it(3882306,.46,{clearcoat:.25,bump:.08}),band:it(6974835,.4,{clearcoat:.25,bump:.05}),tip:1974050},cloud:{body:it(13027532,.34,{clearcoat:.45}),face:it(13356497,.28,{clearcoat:.55,bump:.03}),accent:{color:13027532,metalness:.2,roughness:.34},case:it(13027532,.46,{clearcoat:.25,bump:.08}),band:it(5922147,.4,{clearcoat:.25,bump:.05}),tip:10198433},forest:{body:it(3099196,.34,{clearcoat:.45}),face:it(3362880,.28,{clearcoat:.55,bump:.03}),accent:{color:3099196,metalness:.2,roughness:.34},case:it(3099196,.46,{clearcoat:.25,bump:.08}),band:it(10334372,.4,{clearcoat:.25,bump:.05}),tip:1845794},glacier:{body:it(9415101,.34,{clearcoat:.45}),face:it(9809602,.28,{clearcoat:.55,bump:.03}),accent:{color:9415101,metalness:.2,roughness:.34},case:it(9415101,.46,{clearcoat:.25,bump:.08}),band:it(4016728,.4,{clearcoat:.25,bump:.05}),tip:7176852}},nubScale:1,caseBand:{half:.085,at:-.015}},"bw-pi8":{shape:"slot",ceramic:!0,default:"anthracite",finishes:{anthracite:{body:it(1710877,.62,{bump:.14}),face:it(1316119,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:5790561,metalness:1,roughness:.26},case:it(1579291,.66,{bump:.16}),band:{color:3421754,metalness:.7,roughness:.34},tip:1776671},dove:{body:it(14473940,.6,{bump:.14}),face:it(15131870,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:it(14473940,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:12236978},jade:{body:it(3495754,.6,{bump:.14}),face:it(3825746,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:it(3495754,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:2044458},midnight:{body:it(1911882,.6,{bump:.14}),face:it(2241626,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:it(1911882,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:1449779}},nubScale:1,caseBand:{half:.085,at:-.015}}};function tl(i){return new ve({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?gp:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new Q(5922408),sheenRoughness:.7})}function fp(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.uniforms.uMetal2={value:e.metalness??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"bwTwoTone",t}function ZE(i){return{body:tl(i.body),shell:fp(tl({...i.body,clearcoat:Math.max(i.body.clearcoat||0,.001)}),i.face),case:fp(tl({...i.case,clearcoat:Math.max(i.case.clearcoat||0,.001)}),i.band),accent:tl(i.accent),inner:new xe({color:460554,roughness:.85}),caseInner:new xe({color:1052947,roughness:.78,bumpMap:gp,bumpScale:.1}),vent:new xe({color:328966,roughness:.8}),silicone:new ve({color:i.tip,roughness:.5,sheen:.5,sheenColor:new Q(7041152)}),mesh:new xe({color:2763567,roughness:.7,metalness:.4}),pin:new ve({color:13214826,metalness:.9,roughness:.32}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}function xp(i,e,{reach:t=.1,base:n=.048,flare:s=.03}={}){let r=new Y,o=[];for(let u=0;u<=28;u++){let h=u/28,f=Math.sin(Math.min(1,h*1.12)*Math.PI*.62);o.push(new re(n+s*f*(1-.15*h),h*t))}let a=e(new O(new gt(o,56).rotateZ(Math.PI/2).scale(1,.9,1.18),i.silicone),"tips");a.position.x=-.06,r.add(a);let c=e(new O(new pe(n*.98,n*1.04,.07,40).rotateZ(Math.PI/2).scale(1,.9,1.18),i.inner),"tips");c.position.x=-.035,r.add(c);let l=new O(new St(n*.7,28).rotateY(-Math.PI/2).scale(1,.9,1.18),i.mesh);return l.position.x=-.06-t-.002,r.add(l),r}function yp(i,e,t){let n=new k().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(Qn(-1,0,0),n)}function _p(i,e,t,n){let s=new O(jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Qt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function Mp(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var vp=(i,e,t,n,s,r,o=.003)=>(a,c,l)=>{let u=Math.hypot(c-i,l-e),h=Math.abs(u-t)-n+o,f=(s+r)/2,d=(s-r)/2,p=Math.abs(a-f)-d+o;return Math.min(Math.max(h,p),0)+Math.hypot(Math.max(h,0),Math.max(p,0))-o},Ep=.0048;function $E(){let e=ct(0,0,0,.17,.29,.228),t=ct(-.07,-.05,.02,.12,.24,.19),n=Qn(-.1,-.06,.08),s=Qn(-.185,-.08,.118),r=qe(n.x,n.y,n.z,s.x,s.y,s.z,.056),o=[-.045,0,.045].map(l=>qe(-.03,.283,l,.035,.283,l,.0065)),a=.108-.052;return{f:(l,u,h)=>{let f=Ce(e(l,u,h),t(l,u,h),.07);f=Ce(f,r(l,u,h),.05),f=$(f,l-.108,.032),f=$(f,-$(Math.abs(l-a)-.0032,-(f+.011),.002),.002);for(let d of o)f=$(f,-d(l,u,h),.003);return f},D:.108,sA:n,sB:s,nubAt:Qn(.108,.02,.005),micAt:Qn(0,.285,0),tipReach:.14}}function JE(i,e){return Fe(`bwpi-${e}-nub`,()=>{let s=i.D+.022-.012,r=Hn(s,i.nubAt.y,i.nubAt.z,.1,.022,.014),o=vp(i.nubAt.y,i.nubAt.z,.068,.0035,s+.022+.01,s+.022-.006,.002),a=(l,u,h)=>Math.hypot(l-(s+.022+.6),u-i.nubAt.y,h-i.nubAt.z)-(.6+.0025);return Ue((l,u,h)=>$($(r(l,u,h),-o(l,u,h),.002),-a(l,u,h),.003),[i.D-.03,i.nubAt.y-.13,i.nubAt.z-.13],[i.D+.07,i.nubAt.y+.13,i.nubAt.z+.13],.0032)})}function KE(i,e,t,n,s){let r=$E(),o=Fe(`bwpi-${n}-bud`,()=>Ue(r.f,[-.26,-.33,-.27],[.16,.33,.27],Ep,{mix:(m,g,y,v)=>Co(.8,.96,v)*Co(r.D-.05,r.D-.012,m)})),a=new Y,c=t(new O(o,e.shell),"mics"),l=t(new O(JE(r,n),e.accent),"touch"),u=_p(.086,.086,0,i);u.position.set(r.D+.034-.0025,r.nubAt.y,r.nubAt.z);let h=e.vent.clone();h.emissive=new Q(0);let f=new Y;for(let m of[-.045,0,.045]){let g=t(new O(new It(.0052,.05,4,10).rotateZ(Math.PI/2),h),"mics");g.position.set(0,.2825,m),g.scale.set(1,.45,1),f.add(g)}let d=t(new O(new Gt(.008,10,8),h),"mics");d.position.set(r.D-.035,-.248,.09),d.scale.set(.4,1,1);let p=xp(e,t);yp(p,r.sA,r.sB);let x=Mp(e,t);return x.position.set(-.07,0,0),a.add(c,l,u,f,d,p,x),{group:a,head:c,tipGroup:p,driverGroup:x,stemGroup:new Y,touch:u,micMat:h,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var Ao=.75;function jE(i){let t=ct(0,0,0,.16,.25,.235),n=ct(-.07,-.03,0,.12,.215,.2),s=qe(-.03,-.17,-.19,-.04,.1,-.205,.034),r=Qn(-.09,-.04,.07),o=Qn(-.19,-.06,.108),a=qe(r.x,r.y,r.z,o.x,o.y,o.z,.056),c=(p,x,m)=>Math.hypot(p-(.122-Ao),x,m)-Ao,l=.16,u=.0105,h=vp(0,0,l,u,.122+.05,.122-.05,.003);return{f:(p,x,m)=>{let g=Ce(t(p,x,m),n(p,x,m),.07);return g=Ce(g,s(p,x,m),.045),g=Ce(g,a(p,x,m),.05),g=$(g,c(p,x,m),.035),g=$(g,-h(p,x,m),.004),g},D:.122,sA:r,sB:o,slotR:l,slotW:u,sag:p=>Ao-Math.sqrt(Ao*Ao-p*p),micAt:Qn(.122-.03,.155,0),ceramic:i}}function QE(i,e,t,n,s){let r=jE(s.ceramic),o=Fe(`bwpi-${n}-bud`,()=>Ue(r.f,[-.26,-.3,-.28],[.16,.3,.28],Ep,{mix:(m,g,y,v)=>{let M=Math.hypot(g,y);return Co(r.slotR-.004,r.slotR-.013,M)*Co(r.D-.06,r.D-.03,m)}})),a=new Y,c=t(new O(o,e.shell),"mics"),l=e.vent.clone();l.emissive=new Q(0);let u=t(new O(new Jt(r.slotR,r.slotW*.8,8,120).rotateY(Math.PI/2),l),"mics");u.position.x=r.D-.036,a.add(u);let h=r.slotR+r.slotW+.006,f=t(new O(new Jt(h,s.ceramic?.0034:.0028,8,160).rotateY(Math.PI/2),e.accent),"mics");f.position.x=r.D-r.sag(h)+4e-4,a.add(f);let d=_p(.14,.14,0,i);d.position.x=r.D+.0012;let p=xp(e,t);yp(p,r.sA,r.sB);let x=Mp(e,t);return x.position.set(-.07,0,0),a.add(c,d,p,x),{group:a,head:c,tipGroup:p,driverGroup:x,stemGroup:new Y,touch:d,micMat:l,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var eb={nub:KE,slot:QE},tb={"bw-pi5-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245]},"bw-pi7-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245],usb:!0},"bw-pi6":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0},"bw-pi8":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0}},pp=.0085;function nb(i,e){let t=tb[i],{hw:n,hd:s,r,rr:o,H:a,LH:c}=t,l=a-c,u=.03,h=.0045,f=rt(n,s,r,0,a,o),d=rt(n-u,s-u,Math.max(.03,r-u),l-.2,a-u-.01,Math.max(.02,o-u)),p=rt(n-u,s-u,Math.max(.03,r-u),l-.03,l+.2,.01),[x,m,g,y]=t.well,v=ct(-x,l-.02,0,m,g,y),M=ct(x,l-.02,0,m,g,y),b=Rt(0,0,0,.06,.02,.026,.012),E=Rt(0,l-h,s,.075,.011,.03,.009);return{C:t,HB:l,outer:f,base:(R,T,C)=>{let I=$(f(R,T,C),T-(l-h),.008);return I=$(I,-p(R,T,C),.008),I=$(I,-Math.min(v(R,T,C),M(R,T,C)),.03),t.usb&&(I=$(I,-b(R,T,C),.003)),I=$(I,-E(R,T,C),.004),I},lid:(R,T,C)=>$($(f(R,T,C),l+h-T,.008),-d(R,T,C),.01),g:h}}function ib(i,e,t,n){let s=nb(i,e),{hw:r,hd:o,H:a}=s.C,c=s.HB,l=e.caseBand,u=c+(l?l.at:0),h=(R,T,C)=>s.outer(R,T,C)<-.012?1:0,f=(R,T,C)=>l?Co(l.half+.0015,l.half-.0015,Math.abs(T-u)):0,d=.03,p=Fe(`bwpi-${i}-case`,()=>Ue(s.base,[-r-d,-d,-o-d],[r+d,c+.02,o+d],pp,{classify:h,mix:f})),x=Fe(`bwpi-${i}-lid`,()=>Ue(s.lid,[-r-d,c-.02,-o-d],[r+d,a+.08,o+d],pp,{classify:h,mix:f}).translate(0,-c,o)),m=new Y;m.position.y=-1.08;let g=[t.case,t.caseInner],y=n(new O(p,g),"case"),v=n(new O(x,g),"case");m.add(y);let[M,,b]=s.C.well;for(let R of[-M,M])for(let T of[-.03,.03]){let C=new O(new pe(.009,.009,.012,12),t.pin);C.position.set(R+T,c-.02-b+.016,0),m.add(C)}if(i==="bw-pi7-s2"){let R=new O(new pe(.03,.03,.46,32).rotateZ(Math.PI/2),t.accent);R.position.set(0,c,-o+.004),m.add(R)}let E=new Y;E.position.set(0,c,-o),E.add(v),E.rotation.x=-1.9,m.add(E);let _=new wt({color:0,toneMapped:!1}),S=new O(new Gt(.011,14,10),_);return S.scale.z=.4,S.position.set(0,c-.17,o+.001),S.userData.part="case",m.add(S),{caseGroup:m,lidPivot:E,leds:[S],HB:c,D:o*2}}function Po(i="bw-pi7-s2",e=null){dp[i]||(i="bw-pi7-s2");let t=dp[i],n=t.finishes[e]||t.finishes[t.default],s=ZE(n),r={},o=new Y;o.name=i;let a=(A,w)=>{A.userData.part=w,A.castShadow=!0;let P=H=>{let U=H.clone();return H.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(U.onBeforeCompile=H.onBeforeCompile,U.customProgramCacheKey=H.customProgramCacheKey),U};A.material=Array.isArray(A.material)?A.material.map(P):P(A.material);for(let H of[A.material].flat())(r[w]||=new Set).add(H);return A},{caseGroup:c,lidPivot:l,leds:u,HB:h,D:f}=ib(i,t,s,a);o.add(c);let d=.66,p={};for(let A of["L","R"]){let w=A==="R"?1:-1,P=new Y,H=new Y,U=eb[t.shape](A,s,a,i,t);U.group.scale.x=w,H.add(U.group),H.rotation.set(.1,-w*.75,w*.4,"XYZ"),P.add(H),P.position.set(w*d,.44,.05),o.add(P),p[A]={...U,sideGroup:P,mount:H}}o.position.y=.1,o.scale.setScalar(1.05);let x=new Q,m={},g=0,y=0,v=1,M=1,b="off",E=new Q(16777215),_=0,S=0,R=0,T=[p.L.touch,p.R.touch],C=new Set([p.L.micMat,p.R.micMat]),I={root:o,sides:p,parts:r,touchPanel:p.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:Object.keys(t.finishes).find(A=>t.finishes[A]===n),finishes:Object.keys(t.finishes),views:{home:{az:.45,polar:1.3,r:7.4},sound:{az:.45,polar:1.3,r:7.4},controls:{az:1,polar:1,r:5.6},device:{az:-.25,polar:1.18,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>p.R.touch.localToWorld(Qn(0,.06,0)),mics:()=>p.L.head.localToWorld(p.L.micAt.clone()),tips:()=>p.R.tipGroup.localToWorld(Qn(-.2,0,0)),case:()=>c.localToWorld(Qn(.42,h*.6,f/2)),driver:()=>p.R.driverGroup.localToWorld(Qn(0,.09,0))},setExplode(A){y=A?1:0},toggleSwivel(){M=M?0:1},setExtend(){},setLed(A,w){b=A,w&&E.set(w)},setMicGlow(A){S=A?1:0},thump(A=1){R=Math.max(R,A)},ripple(A,w,P){(P||I.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,w)},swipe(A,w,P){I.touchPanel.material.uniforms.uSwipe.value.set(A,w,0,P)},get exploded(){return g},update(A,w,P){let H=1-Math.pow(.0015,A);g+=(y-g)*H*.9;let U=mp(g);v+=(Math.max(M,U)-v)*H*.7,l.rotation.x=-1.9*mp(v);for(let L of["L","R"]){let B=p[L],G=L==="R"?1:-1,q=Math.sin(w*1.1+(G>0?0:1.7))*.03;B.sideGroup.position.set(G*(d+.3*U),.44+.3*U+q,.05),B.tipGroup.position.x=B.tipBase-.3*U,B.driverGroup.visible=U>.02,B.driverGroup.position.x=B.drvBase-.16*U;let ee=1+R*.02;B.group.scale.set(G*ee,ee,ee)}R*=Math.pow(.02,A);for(let[L,B]of Object.entries(r)){m[L]=(m[L]||0)+((I.hover===L?1:0)-(m[L]||0))*H,x.copy(I.accent).multiplyScalar(.13*m[L]);for(let G of B)G.emissive&&!C.has(G)&&G.emissive.copy(x)}for(let L of T){let B=L.material.uniforms;B.uTime.value=w,B.uColor.value.copy(I.accent),B.uHoverAmt.value+=((I.hover==="touch"?1:0)-B.uHoverAmt.value)*H,B.uEnabled.value+=((P.touchPanel?1:.15)-B.uEnabled.value)*H}_+=(S-_)*H;let F=_*(.55+.45*Math.sin(w*5));for(let L of C)L.emissive.copy(I.accent).multiplyScalar(F*1.2+.13*(m.mics||0));u.forEach(L=>{let B=0;b==="connected"?B=.9:b==="pairing"?B=Math.sin(w*12)>0?1:0:b==="charging"&&(B=.4+.6*(.5+.5*Math.sin(w*2))),L.material.color.copy(E).multiplyScalar(B*3)})}};return o.traverse(A=>{A.isMesh&&A.userData.part&&I.pickables.push(A)}),I.pickables.push(...T.filter(A=>!I.pickables.includes(A))),I}var mp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var sb=Yt(512,.7),Ht=(i,e,t)=>new k(i,e,t),Lh=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Dh={"google-pixel-buds-pro":{charcoal:{label:"Charcoal",body:2961203,face:3421755,case:12763064,lid:13092029,tip:2303015,inner:1316119},carbon:{label:"Carbon",body:2961203,face:3421755,case:2763567,lid:3158582,tip:2303015},fog:{label:"Fog",body:12172480,face:12896203,case:11777722,lid:12369859,tip:10132897},lemongrass:{label:"Lemongrass",body:13225836,face:13817976,case:12765286,lid:13357168,tip:10857298},coral:{label:"Coral",body:15302765,face:15633529,case:14842472,lid:15369329,tip:12869967}},"google-pixel-buds-pro2":{hazel:{label:"Hazel",body:7170655,face:7697002,case:6775898,lid:7236449,tip:5065539},porcelain:{label:"Porcelain",body:15131612,face:15657956,case:14736854,lid:15263198,tip:13223615},wintergreen:{label:"Wintergreen",body:9744543,face:10468265,case:9284504,lid:9941922,tip:7769986},peony:{label:"Peony",body:14921912,face:15382977,case:14460848,lid:14987705,tip:12552851}}};Dh["google-pixel-buds-pro2"]={charcoal:{label:"Charcoal",body:2763824,face:3158582,case:12763064,lid:13092029,tip:2105636,inner:1316119},carbon:{label:"Carbon",body:2763824,face:3158582,case:2566188,lid:2960946,tip:2105636},...Dh["google-pixel-buds-pro2"]};var wp={"google-pixel-buds-pro":{body:{roughness:.62,bump:.12},face:{roughness:.34,clearcoat:.45,clearcoatRoughness:.3},case:{roughness:.74,bump:.2},lid:{roughness:.74,bump:.2},fin:!1},"google-pixel-buds-pro2":{body:{roughness:.6,bump:.1},face:{roughness:.38,clearcoat:.3,clearcoatRoughness:.35},case:{roughness:.7,bump:.18},lid:{roughness:.58,bump:.12,clearcoat:.12,clearcoatRoughness:.5},fin:!0}};function nl(i,e){return new ve({color:e,roughness:i.roughness,metalness:0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?sb:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new Q(5922408),sheenRoughness:.7})}function rb(i,e){let t=i.clone(),n=new Q(e.color);return t.userData.alt=n,t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"pixelTwoTone",t}var Hh=i=>i.inner??new Q(i.case).multiplyScalar(.72).getHex();function ob(i,e){let t=wp[i];return{body:nl(t.body,e.body),shell:rb(nl(t.body,e.body),{color:e.face,roughness:t.face.roughness,clearcoat:t.face.clearcoat}),case:nl(t.case,e.case),caseLid:nl(t.lid,e.lid),inner:new xe({color:526346,roughness:.85}),well:new xe({color:Hh(e),roughness:.85}),collar:new xe({color:e.inner??new Q(e.case).multiplyScalar(.55).getHex(),roughness:.7}),silicone:new ve({color:e.tip,roughness:.5,sheen:.25,sheenColor:new Q(4869720)}),fin:new ve({color:e.tip,roughness:.55,sheen:.3,sheenColor:new Q(4869720),side:Ut}),sleeve:new xe({color:2829360,roughness:.5}),mesh:new xe({color:328966,roughness:.8}),pin:new xe({color:12165470,roughness:.32,metalness:.95}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}function ab(i,e,t){let n=new Y,s=e(new O(new pe(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");s.position.x=-.04,n.add(s);let r=[];for(let l=0;l<=24;l++){let u=l/24;r.push(new re(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=e(new O(new gt(r,48).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.06,o.scale.set(1,1,t.tipOval),n.add(o);let a=new O(new pe(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);a.position.x=-.185,a.scale.set(1,1,t.tipOval);let c=new O(new St(.03,24).rotateY(-Math.PI/2),i.inner);return c.position.x=a.position.x-.02,n.add(a,c),n}function cb(i,e,t){let n=new k().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(Ht(-1,0,0),n)}function lb(i,e,t,n){let s=typeof t=="function"?t:(o,a)=>t*(1-Math.min(1,o*o+a*a)),r=new O(jt(i,e,2.2,s,{rings:12,seg:72}),Qt([12,12]));return r.rotation.y=Math.PI/2,r.userData.part="touch",r.userData.side=n==="R"?1:0,r.renderOrder=2,r}function ub(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var bp=(i,e)=>(i.quaternion.setFromUnitVectors(Ht(0,1,0),e),i);var Io=(i,e,t)=>qe(i.x,i.y,i.z,e.x,e.y,e.z,t);function hb(i,e,t,n=40,s=16){let r=new An(i,!1,"centripetal"),o=r.computeFrenetFrames(n,!1),a=[],c=[];for(let m=0;m<=n;m++){let g=m/n,y=r.getPointAt(g),v=o.normals[m],M=o.binormals[m],b=e+(t-e)*g;for(let E=0;E<s;E++){let _=E/s*Math.PI*2;a.push(y.x+(v.x*Math.cos(_)+M.x*Math.sin(_))*b,y.y+(v.y*Math.cos(_)+M.y*Math.sin(_))*b,y.z+(v.z*Math.cos(_)+M.z*Math.sin(_))*b)}}for(let m=0;m<n;m++)for(let g=0;g<s;g++){let y=m*s+g,v=m*s+(g+1)%s,M=(m+1)*s+g,b=(m+1)*s+(g+1)%s;c.push(y,v,M,v,b,M)}let l=r.getPointAt(1),u=r.getTangentAt(1),h=o.normals[n],f=o.binormals[n],d=n*s;for(let m of[.5,1,1.35]){let g=t*Math.cos(m),y=t*Math.sin(m),v=a.length/3;for(let M=0;M<s;M++){let b=M/s*Math.PI*2;a.push(l.x+u.x*y+(h.x*Math.cos(b)+f.x*Math.sin(b))*g,l.y+u.y*y+(h.y*Math.cos(b)+f.y*Math.sin(b))*g,l.z+u.z*y+(h.z*Math.cos(b)+f.z*Math.sin(b))*g)}for(let M=0;M<s;M++){let b=(M+1)%s;c.push(d+M,d+b,v+M,d+b,v+b,v+M)}d=v}let p=a.length/3;a.push(l.x+u.x*t,l.y+u.y*t,l.z+u.z*t);for(let m=0;m<s;m++)c.push(d+m,d+(m+1)%s,p);let x=new Ot;return x.setAttribute("position",new Je(a,3)),x.setIndex(c),x.computeVertexNormals(),x}var db=.0058,sl=(i,e,t)=>i-e+Math.sqrt(Math.max(0,e*e-t*t)),Rp=(i,e,t)=>(n,s,r)=>Math.hypot(n-(i-e),s,r-t)-e;function fb(){let n=ct(0,.012,-.01,.2,.2,.21),s=ct(-.085,.02,-.045,.15,.165,.165),r=Ht(-.09,-.06,.1),o=ct(r.x,r.y,r.z,.12,.11,.125),a=Ht(-.13,-.075,.11),c=Ht(-.235,-.088,.14),l=Io(a,c,.052),u=Rp(.13,.42,-.012),h=(E,_,S)=>{let R=Ce(Ce(n(E,_,S),s(E,_,S),.07),o(E,_,S),.045);return R=Ce(R,l(E,_,S),.045),$(R,u(E,_,S),.05)},f=Ht(0,.05,-.1),d=Ht(0,.1,-.03),p=E=>Ht(sl(.13,.42,Math.hypot(E.y,E.z- -.012))+.002,E.y,E.z),x=p(f),m=p(d),g=qe(x.x,x.y,x.z,m.x,m.y,m.z,.0085),y=(E,_,S)=>$(h(E,_,S),-g(E,_,S),.003),v=c.clone().sub(a).normalize(),M=Io(c,c.clone().addScaledVector(v,.26),.1);return{f:y,cut:(E,_,S)=>Math.min(y(E,_,S),M(E,_,S)),D:.13,CZ:-.012,Rd:.42,padR:.128,sA:a,sB:c,micAt:m.clone(),tipOval:.84,fin:null,grille:null,ventAt:Ht(-.07,-.168,.08),min:[-.34,-.3,-.34],max:[.18,.28,.34]}}function pb(){let n=ct(0,0,-.01,.17,.185,.2),s=ct(-.07,.015,-.05,.13,.15,.15),r=Ht(-.075,-.055,.1),o=ct(r.x,r.y,r.z,.105,.1,.115),a=Ht(-.11,-.07,.11),c=Ht(-.205,-.082,.135),l=Io(a,c,.048),u=Rp(.108,.36,-.01),h=(M,b,E)=>{let _=Ce(Ce(n(M,b,E),s(M,b,E),.06),o(M,b,E),.04);return _=Ce(_,l(M,b,E),.04),$(_,u(M,b,E),.05)},f=Ht(0,-.07,-.07),d=sl(.108,.36,Math.hypot(f.y,f.z- -.01)),p=h,x=[[-.1,.12,-.15],[-.09,.17,-.1],[-.08,.19,-.04],[-.07,.185,.03],[-.065,.165,.09]].map(M=>Ht(...M)),m=[];for(let M=1;M<x.length;M++)m.push(Io(x[M-1],x[M],.04));let g=c.clone().sub(a).normalize(),y=Io(c,c.clone().addScaledVector(g,.26),.095);return{f:p,cut:(M,b,E)=>{let _=Math.min(p(M,b,E),y(M,b,E));for(let S of m)_=Math.min(_,S(M,b,E)-.006);return _},D:.108,CZ:-.01,Rd:.36,padR:.115,sA:a,sB:c,micAt:Ht(d,f.y,f.z),tipOval:.9,fin:{pts:x},grille:{at:Ht(d,f.y,f.z),ry:.034,rz:.052,n:Ht(1,0,0)},ventAt:Ht(-.06,-.15,.085),min:[-.3,-.26,-.34],max:[.16,.42,.3]}}var mb={"google-pixel-buds-pro":fb,"google-pixel-buds-pro2":pb};function gb(i,e,t,n,s){let r=Fe(`pixel-${s}-bud`,()=>Ue(n.f,n.min,n.max,db,{mix:(g,y,v,M)=>Lh(.9,.97,M)*Lh(n.D-.016,n.D-.006,g)*Lh(n.padR+.004,n.padR-.01,Math.hypot(y,v-n.CZ))})),o=new Y,a=t(new O(r,e.shell),"touch"),c=lb(n.padR,n.padR,(g,y)=>sl(n.D,n.Rd,Math.min(1,Math.hypot(g,y))*n.padR)-n.D,i);c.position.set(n.D+.0012,0,n.CZ);let l=e.inner.clone();l.emissive=new Q(0);let u;if(n.grille){let g=n.grille,y=jt(g.rz,g.ry,2,(v,M)=>sl(n.D,n.Rd,Math.hypot(g.at.y+M*g.ry,g.at.z-v*g.rz-n.CZ))-g.at.x,{rings:8,seg:96}).rotateY(Math.PI/2);u=t(new O(y,l),"mics"),u.position.copy(g.at).add(Ht(.0015,0,0))}else u=t(new O(new It(.0072,.05,4,10).rotateX(Math.PI/2),l),"mics"),u.position.copy(n.micAt).add(Ht(0,-.025,.033).multiplyScalar(0)),u.visible=!1;let h=t(new O(new It(.0065,.04,4,10).rotateX(Math.PI/2).rotateZ(Math.PI/2),e.mesh),"mics"),f=Tt(n.f,Ht(n.ventAt.x,n.ventAt.y+.08,n.ventAt.z),Ht(0,-1,0),.4);h.position.copy(f).add(Ht(0,.003,0)),bp(h,Ht(0,-1,0));let d=[];for(let g of[-.04,0]){let y=Tt(n.f,Ht(-.12,-.05,g-.09),Ht(0,-.7,-.7).normalize(),.4),v=new O(new pe(.011,.011,.005,16),e.pin);v.position.copy(y),bp(v,Ht(0,-.7,-.7).normalize()),d.push(v)}let p=ab(e,t,n);cb(p,n.sA,n.sB);let x=ub(e,t);x.position.set(-.08,0,0),o.add(a,c,h,...d,p,x),u.visible&&o.add(u);let m=null;return n.fin&&(m=t(new O(hb(n.fin.pts,.045,.036),e.fin),"tips"),o.add(m)),{group:o,head:a,tipGroup:p,driverGroup:x,stemGroup:new Y,touch:c,micMat:u.material,micAt:n.micAt,tipBase:p.position.clone(),tipDir:n.sB.clone().sub(n.sA).normalize(),drvBase:x.position.x,fin:m}}var xb={"google-pixel-buds-pro":{hw:.55,egg:.09,hd:.232,r:.37,rr:.14,H:.91,LH:.3,notch:!0,margin:.012,T:.022,bs:.93,pose:{x:.285,y:.12,z:-.02,rot:[["x",.55],["z",-.16],["y",-Math.PI/2+.25],["z",Math.PI/2]]},view:7},"google-pixel-buds-pro2":{hw:.57,egg:.04,hd:.232,r:.25,rr:.1,H:.9,LH:.3,notch:!0,margin:.012,T:.022,bs:.93,pose:{x:.285,y:.12,z:0,rot:[["x",.55],["z",-.14],["y",-Math.PI/2],["z",Math.PI/2]]},view:7}},il=.006,Ap=-1,yb=.03;function Cp(i,e,t){let n=t==="R"?1:-1,s=new Dt;for(let[o,a]of i.pose.rot)s.multiply(new Dt().setFromAxisAngle(o==="x"?Ht(1,0,0):o==="y"?Ht(0,1,0):Ht(0,0,1),o==="x"?a:n*a));let r=Ht(n*i.pose.x,e-yb+i.pose.y,i.pose.z);return{dir:n,pos:r,quat:s,matrix:new et().compose(r,s,Ht(n*i.bs,i.bs,i.bs))}}function _b(i,e,t,n){let s=a=>{let c=Cp(t,n,a).matrix.clone().invert().elements,[l,u,h,f,d,p,x,m,g,y,v,M,b,E,_]=c,S=b,R=E,T=_;return(C,I,A)=>{let w=l*C+d*I+g*A+S,P=u*C+p*I+y*A+R,H=h*C+x*I+v*A+T,U=Math.hypot(w,P,H);return U>.7?U-.66:e.cut(w,P,H)}},r=s("L"),o=s("R");return(a,c,l)=>Math.min(r(a,c,l),o(a,c,l))-t.margin}var Sp=(i,e,t,n,s,r,o=0)=>(a,c,l)=>{let u=1+o*(r-c)/e,f=Vu(a/u,c-r,i,e,n)*Math.min(1,u)+s,d=Math.abs(l)-t+s;return Math.min(Math.max(f,d),0)+Math.hypot(Math.max(f,0),Math.max(d,0))-s};function Mb(i,e){let t=xb[i],{hw:n,hd:s,r,rr:o,H:a,LH:c,T:l}=t,u=a-c,h=.005,f=Sp(n,a/2,s,r,o,a/2,t.egg),d=Sp(n-l,a/2-l,s-l,Math.max(.03,r-l),Math.max(.02,o-l),a/2,t.egg),p=_b(i,e,t,u),x=Rt(0,u-h,s,.07,.012,.03,.009);return{C:t,HB:u,outer:f,base:(y,v,M)=>{let b=$(f(y,v,M),v-(u-h),.02);return b=$(b,-Math.max(p(y,v,M),f(y,v,M)+.03),.01),t.notch&&(b=$(b,-x(y,v,M),.004)),b},lid:(y,v,M)=>$($(f(y,v,M),u+h-v,.02),-d(y,v,M),.022)}}function vb(i,e,t,n){let s=Mb(i,e),{hw:r,hd:o,H:a}=s.C,c=s.HB,l=(E,_,S)=>s.outer(E,_,S)<-.027?1:0,u=.03,h=-u+Math.round((c-.06+u)/il)*il+1e-5,f=(E,_,S)=>s.outer(E,_,S)<-.027?1:_>h?2:0,d=Fe(`pixel-${i}-case2`,()=>Ue(s.base,[-r-u,-u,-o-u],[r+u,c+.02,o+u],il,{classify:f})),p=Fe(`pixel-${i}-lid`,()=>Ue(s.lid,[-r-u,c-.02,-o-u],[r+u,a+.08,o+u],il,{classify:l}).translate(0,-c,o)),x=new Y;x.position.y=Ap;let m=n(new O(d,[t.case,t.well,t.collar]),"case"),g=n(new O(p,[t.caseLid,t.well]),"case");x.add(m);let y=new Y;y.position.set(0,c,-o),y.add(g),y.rotation.x=-1.9,x.add(y);let v=new O(new pe(.036,.036,.012,28).rotateX(Math.PI/2),t.inner);v.position.set(0,c*.55,-o+.002),v.userData.part="case",x.add(v);let M=new wt({color:0,toneMapped:!1}),b=new O(new Gt(.012,14,10),M);return b.scale.z=.4,b.position.set(0,c-.075,o+.001),b.userData.part="case",x.add(b),{caseGroup:x,lidPivot:y,leds:[b],HB:c,D:o*2,C:s.C,caseMats:[m,g]}}function Nh(i="google-pixel-buds-pro",e){wp[i]||(i="google-pixel-buds-pro");let t=Dh[i],n=Object.keys(t),s=t[e]||t[n[0]],r=ob(i,s),o=mb[i](),a={},c=new Y;c.name=i;let l=(L,B)=>{L.userData.part=B,L.castShadow=!0;let G=q=>{let ee=q.clone();return q.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(ee.onBeforeCompile=q.onBeforeCompile,ee.customProgramCacheKey=q.customProgramCacheKey),ee.userData=q.userData,ee};L.material=Array.isArray(L.material)?L.material.map(G):G(L.material);for(let q of[L.material].flat())(a[B]||=new Set).add(q);return L},{caseGroup:u,lidPivot:h,leds:f,HB:d,D:p,C:x,caseMats:m}=vb(i,o,r,l);c.add(u);let g={},y={};for(let L of["L","R"]){let B=Cp(x,d,L),G=new Y,q=new Y,ee=gb(L,r,l,o,i);ee.group.scale.set(B.dir*x.bs,x.bs,x.bs),q.add(ee.group),q.quaternion.copy(B.quat),G.add(q),G.position.set(B.pos.x,Ap+B.pos.y,B.pos.z),y[L]=G.position.clone(),c.add(G),g[L]={...ee,sideGroup:G,mount:q}}c.position.y=.1,c.scale.setScalar(1.15);let v=new Q,M={},b=0,E=0,_=1,S=1,R="off",T=new Q(16777215),C=0,I=0,A=0,w=(L,B,G)=>new k(L,B,G),P=[g.L.touch,g.R.touch],H=new Set([g.L.micMat,g.R.micMat]);function U(L){let B=t[L]||t[n[0]];F.finish=t[L]?L:n[0];for(let ee of a.touch||[])ee.color.setHex(B.body),ee.userData.alt&&ee.userData.alt.setHex(B.face);for(let ee of a.tips||[])ee.color&&ee.color.getHex()!==526346&&ee.color.setHex(B.tip);let[G,q]=m;G.material[0].color.setHex(B.case),q.material[0].color.setHex(B.lid),G.material[1].color.setHex(Hh(B)),q.material[1].color.setHex(Hh(B)),G.material[2].color.setHex(B.inner??new Q(B.case).multiplyScalar(.55).getHex())}let F={root:c,sides:g,parts:a,touchPanel:g.R.touch,touchPanels:P,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finishes:n,finish:n[0],finishLabels:Object.fromEntries(n.map(L=>[L,t[L].label])),setFinish:U,views:{home:{az:.45,polar:1.28,r:x.view},sound:{az:.45,polar:1.28,r:x.view},controls:{az:1.2,polar:1.32,r:x.view-1.4},device:{az:-.25,polar:1.12,r:x.view-.4},explode:{az:.6,polar:1.15,r:x.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>g.R.touch.localToWorld(w(0,.06,0)),mics:()=>g.L.head.localToWorld(g.L.micAt.clone()),tips:()=>g.R.tipGroup.localToWorld(w(-.22,0,0)),case:()=>u.localToWorld(w(.42,d*.6,p/2)),driver:()=>g.R.driverGroup.localToWorld(w(0,.09,0))},setExplode(L){E=L?1:0},toggleSwivel(){S=S?0:1},setExtend(){},setLed(L,B){R=L,B&&T.set(B)},setMicGlow(L){I=L?1:0},thump(L=1){A=Math.max(A,L)},ripple(L,B,G){(G||F.touchPanel).material.uniforms.uRipple.value.set(L.x,L.y,B)},swipe(L,B,G){F.touchPanel.material.uniforms.uSwipe.value.set(L,B,0,G)},get exploded(){return b},update(L,B,G){let q=1-Math.pow(.0015,L);b+=(E-b)*q*.9;let ee=Tp(b);_+=(Math.max(S,ee)-_)*q*.7,h.rotation.x=-1.9*Tp(_);for(let te of["L","R"]){let ne=g[te],de=te==="R"?1:-1,he=Math.sin(B*1.1+(de>0?0:1.7))*.03*ee,He=y[te];ne.sideGroup.position.set(He.x+de*.3*ee,He.y+.45*ee+he,He.z),ne.tipGroup.position.copy(ne.tipBase).addScaledVector(ne.tipDir,.22*ee),ne.driverGroup.visible=ee>.02,ne.driverGroup.position.x=ne.drvBase-.16*ee;let pt=1+A*.02;ne.group.scale.set(de*pt*x.bs,pt*x.bs,pt*x.bs)}A*=Math.pow(.02,L);for(let[te,ne]of Object.entries(a)){M[te]=(M[te]||0)+((F.hover===te?1:0)-(M[te]||0))*q,v.copy(F.accent).multiplyScalar(.13*M[te]);for(let de of ne)de.emissive&&!H.has(de)&&de.emissive.copy(v)}for(let te of P){let ne=te.material.uniforms;ne.uTime.value=B,ne.uColor.value.copy(F.accent),ne.uHoverAmt.value+=((F.hover==="touch"?1:0)-ne.uHoverAmt.value)*q,ne.uEnabled.value+=((G.touchPanel?1:.15)-ne.uEnabled.value)*q}C+=(I-C)*q;let Z=C*(.55+.45*Math.sin(B*5));for(let te of H)te.emissive.copy(F.accent).multiplyScalar(Z*1.2+.13*(M.mics||0));f.forEach(te=>{let ne=0;R==="connected"?ne=.9:R==="pairing"?ne=Math.sin(B*12)>0?1:0:R==="charging"&&(ne=.4+.6*(.5+.5*Math.sin(B*2))),te.material.color.copy(T).multiplyScalar(ne*3)})}};return c.traverse(L=>{L.isMesh&&L.userData.part&&F.pickables.push(L)}),F.pickables.push(...P.filter(L=>!F.pickables.includes(L))),F}var Tp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Dp=Yt(512,.7),At=(i,e,t)=>new k(i,e,t),Uh=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Hp(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new hn(t);return n.colorSpace=Bt,n.anisotropy=4,n}var Eb=(i,e,t=9)=>Hp(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),bb=()=>Hp(128,(i,e)=>{i.fillStyle="#26272b",i.fillRect(0,0,e,e),i.strokeStyle="#1b1c1f",i.lineWidth=1.4;for(let t=6;t<e/2;t+=7)i.beginPath(),i.arc(e/2,e/2,t,0,Math.PI*2),i.stroke()}),Sb={color:12946274,metalness:.9,roughness:.3},Np={"sony-wfxm3":{body:{color:1710878,roughness:.6,bump:.12},face:{color:855568,roughness:.22,clearcoat:.9,clearcoatRoughness:.1},case:{color:1776671,roughness:.66,bump:.2},caseLid:{color:7031350,roughness:.4,metalness:.75},tip:"silicone",sleeve:2829360,tipColor:1908257},"sony-linkbuds-ring":{body:{color:2895153,roughness:.78,bump:.22},face:{color:2895153,roughness:.78,bump:.22},case:{color:3158325,roughness:.78,bump:.24},tip:"support",tipColor:2303015},"sony-linkbuds-open":{body:{color:2434602,roughness:.72,bump:.18},face:{color:2434602,roughness:.72,bump:.18},case:{color:2763567,roughness:.74,bump:.22},tip:"support",tipColor:2039843},"sony-linkbuds-fit":{body:{color:1908257,roughness:.74,bump:.16},face:{color:1908257,roughness:.74,bump:.16},case:{color:2105636,roughness:.8,bump:.2},caseLid:{color:1250327,roughness:.3,clearcoat:.7,clearcoatRoughness:.22},tip:"silicone",sleeve:2829360,tipColor:2303016},"sony-wfc700n":{body:{color:1842464,roughness:.7,bump:.18},face:{color:1842464,roughness:.7,bump:.18},case:{color:1908257,roughness:.82,bump:.34},tip:"silicone",sleeve:2829360,tipColor:2237223}};function ur(i){return new ve({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Dp:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new Q(5922408),sheenRoughness:.7})}function Tb(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function wb(i){let e=Np[i];return{body:ur(e.body),face:ur(e.face),shell:Tb(ur(e.body),e.face),case:ur(e.case),caseLid:e.caseLid?ur(e.caseLid):ur(e.case),inner:new xe({color:526346,roughness:.85}),silicone:new ve({color:e.tipColor,roughness:.52,sheen:.25,sheenColor:new Q(4869720)}),support:new xe({color:e.tipColor,roughness:.78}),sleeve:new xe({color:e.sleeve||2829360,roughness:.5}),copper:new ve({...Sb}),darkGrille:new xe({map:Eb("#2c2e32","#060607",7),roughness:.7}),button:new xe({map:bb(),roughness:.62,bumpMap:Dp,bumpScale:.1}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1})}}function Bh(i,e){let t=new Y,n=e(new O(new pe(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");n.position.x=-.04,t.add(n);let s=[];for(let c=0;c<=24;c++){let l=c/24;s.push(new re(.05+.055*Math.sin(Math.min(1,l*1.15)*Math.PI*.62),l*.14))}let r=e(new O(new gt(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.position.x=-.06,t.add(r);let o=new O(new pe(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);o.position.x=-.185;let a=new O(new St(.03,24).rotateY(-Math.PI/2),i.inner);return a.position.x=o.position.x-.02,t.add(o,a),t}function Fh(i,e,t){let n=new k().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(At(-1,0,0),n)}function ol(i,e,t,n){let s=new O(jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Qt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function Up(i,e,t,n=0){let s=new Y;return s.quaternion.setFromUnitVectors(At(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-n),s.add(i),s}function al(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var Rb=(i,e)=>(i.quaternion.setFromUnitVectors(At(0,1,0),e),i),Ab=(i,e,t,n,s=.004)=>(r,o,a)=>{let c=r-i.x,l=o-i.y,u=a-i.z,h=c*e.x+l*e.y+u*e.z,d=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s},Pp=(i,e,t,n,s,r)=>(o,a,c)=>{let l=Math.hypot(a-e,c-t)-n;return(Math.hypot(l/s,(o-i)/r)-1)*Math.min(s,r)};function Bp(i,e,t,n=!1,s=64){let r=new An(i.map(o=>At(...o)),n,"centripetal");return new O(new Yn(r,s,e,14,n),t)}var qi=(i,e,t)=>qe(i.x,i.y,i.z,e.x,e.y,e.z,t),Lo=.0058,Cb=(i,e,t,n,s=0)=>(r,o,a)=>{let l=(Math.hypot(o/e,(a-s)/t)-1)*Math.min(e,t)+n,u=Math.abs(r)-i+n;return Math.min(Math.max(l,u),0)+Math.hypot(Math.max(l,0),Math.max(u,0))-n};function Pb(){let t=Cb(.1,.165,.25,.05,-.02),n=ct(-.11,-.02,-.04,.15,.15,.23),s=ct(-.1,-.07,.17,.11,.1,.11),r=At(-.13,-.075,.17),o=At(-.245,-.095,.2),a=qi(r,o,.052),c=(f,d,p)=>Ce(Ce(Ce(t(f,d,p),n(f,d,p),.07),s(f,d,p),.05),a(f,d,p),.05),l=o.clone().sub(r).normalize(),u=qi(o,o.clone().addScaledVector(l,.15),.1);return{f:c,cut:(f,d,p)=>Math.min(c(f,d,p),u(f,d,p)),D:.1,CZ:-.02,padR:.15,sA:r,sB:o,micAt:At(.1,.03,-.2),min:[-.34,-.3,-.36],max:[.16,.26,.38]}}function Fp(i){let e=Pp(i.rc.x,i.rc.y,i.rc.z,i.R,i.a,i.b),t=ct(i.bulb[0],i.bulb[1],i.bulb[2],i.bulb[3],i.bulb[4],i.bulb[5]),n=(o,a,c)=>Ce(e(o,a,c),t(o,a,c),i.blend),s=Pp(i.rc.x+i.loopDx,i.rc.y,i.rc.z,i.R+i.a-.005,.04,.045);return{f:n,cut:(o,a,c)=>Math.min(n(o,a,c),s(o,a,c)),...i}}var Ib={rc:At(-.03,-.06,.075),R:.118,a:.062,b:.072,bulb:[.03,.125,-.095,.135,.15,.125],blend:.05,loopDx:-.045};function Lb(){return{...Fp(Ib),micAt:At(.15,.2,-.1),min:[-.2,-.3,-.32],max:[.22,.34,.3]}}var rl={rc:At(-.05,-.1,.1),R:.098,a:.05,b:.062,bulb:[.03,.06,-.05,.115,.2,.115],blend:.05,loopDx:-.04},Op=i=>[[i[0]-.02,i[1]+.1,i[2]-.07],[i[0]-.05,i[1]+.2,i[2]-.12],[i[0]-.09,i[1]+.3,i[2]-.05],[i[0]-.1,i[1]+.33,i[2]+.07],[i[0]-.07,i[1]+.27,i[2]+.17]];function Db(){let i=Fp(rl),e=Op(rl.bulb).map(c=>At(...c)),t=e.slice(1).map((c,l)=>qi(e[l],c,.034)),n=i.cut;i.cut=(c,l,u)=>{let h=n(c,l,u);for(let f of t)h=Math.min(h,f(c,l,u));return h};let s=ct(...rl.bulb),r=rl.bulb,o=ct(r[0],r[1],r[2],r[3]+.016,r[4]+.016,r[5]+.016);return{...i,sleeve:(c,l,u)=>$($(o(c,l,u),l-(r[1]-.02),.012),-s(c,l,u),.002),micAt:At(.13,.2,-.05),min:[-.2,-.3,-.26],max:[.2,.36,.26]}}function Hb(){let e=At(1,.04,0).normalize(),t=ct(0,.02,-.01,.2,.2,.21),n=ct(-.09,.03,-.04,.15,.16,.16),s=At(-.08,-.08,.1),r=ct(s.x,s.y,s.z,.13,.12,.14),o=At(-.13,-.085,.11),a=At(-.238,-.09,.132),c=qi(o,a,.05),l=(v,M,b)=>{let E=Ce(t(v,M,b),n(v,M,b),.06);return E=Ce(E,r(v,M,b),.04),E=Ce(E,c(v,M,b),.045),$(E,v*e.x+M*e.y+b*e.z-.135,.03)},u=At(.35,0,.94).normalize(),h=Tt(l,s.clone(),u,.3),f=Ab(h,u,.042,.009),d=(v,M,b)=>$(l(v,M,b),-f(v,M,b),.005),p=a.clone().sub(o).normalize(),x=qi(a,a.clone().addScaledVector(p,.14),.1),m=[];for(let v=0;v<=12;v++){let M=v/12,b=-.45+M*2.75,E=.2+.06*Math.sin(Math.PI*M)**1.2;m.push([-.075,.02+E*Math.cos(b),-.015-E*Math.sin(b)])}let g=[];for(let v=1;v<m.length;v++)g.push(qi(At(...m[v-1]),At(...m[v]),.036));return{f:d,cut:(v,M,b)=>{let E=Math.min(d(v,M,b),x(v,M,b));for(let _ of g)E=Math.min(E,_(v,M,b));return E},D:.135,n:e,G:h,gDir:u,sA:o,sB:a,wingPts:m,micAt:At(.135-.01,.12,-.08),min:[-.3,-.26,-.28],max:[.2,.28,.28]}}function Nb(){let e=ct(0,0,0,.19,.2,.22),t=ct(-.09,.015,-.03,.15,.16,.17),n=At(-.1,-.05,.08),s=At(-.212,-.07,.118),r=qi(n,s,.05),o=.124,a=.014,c=At(.07,.19,-.04),l=qe(c.x-.02,c.y,c.z,c.x+.02,c.y,c.z,.0065),u=(y,v,M)=>{let b=Ce(Ce(e(y,v,M),t(y,v,M),.07),r(y,v,M),.05);return b=$(b,y-.108,.03),b},h=o+.016,f=(y,v,M)=>{let b=Math.hypot(v,M),E=Math.abs(b-h)-.005,_=Math.abs(y-.108)-.012;return Math.max(E,_)},d=(y,v,M)=>{let E=Math.hypot(v,M)-o+.012,_=Math.abs(y-(.108+a/2-.004))-(a/2+.004)+.012;return Math.min(Math.max(E,_),0)+Math.hypot(Math.max(E,0),Math.max(_,0))-.012},p=(y,v,M)=>{let b=$(u(y,v,M),-f(y,v,M),.004);return b=$(b,-l(y,v,M),.004),Ce(b,d(y,v,M),.004)},x=s.clone().sub(n).normalize(),m=qi(s,s.clone().addScaledVector(x,.14),.1);return{f:p,cut:(y,v,M)=>Math.min(p(y,v,M),m(y,v,M)),D:.108,BR:o,BH:a,sA:n,sB:s,slotAt:c,micAt:c.clone(),min:[-.3,-.26,-.28],max:[.16,.26,.28]}}var Ub={"sony-wfxm3":Pb,"sony-linkbuds-ring":Lb,"sony-linkbuds-open":Db,"sony-linkbuds-fit":Hb,"sony-wfc700n":Nb};function Bb(i,e,t,n,s){let r=Fe(`sonymore-${s}-bud`,()=>Ue(n.f,n.min,n.max,Lo,{mix:(p,x,m,g)=>Uh(.9,.97,g)*Uh(n.D-.012,n.D-.004,p)*Uh(n.padR+.004,n.padR-.008,Math.hypot(x,m-n.CZ))})),o=new Y,a=t(new O(r,e.shell),"mics"),c=e.copper.clone();c.emissive=new Q(0);let l=t(new O(new Jt(.026,.0075,12,48).rotateY(Math.PI/2),c),"mics");l.position.set(n.D,n.micAt.y,n.micAt.z);let u=new O(new pe(.019,.019,.004,28).rotateZ(Math.PI/2),e.inner);u.position.set(n.D,n.micAt.y,n.micAt.z);let h=ol(n.padR,n.padR,0,i);h.position.set(n.D+.0015,0,n.CZ);let f=Bh(e,t);Fh(f,n.sA,n.sB);let d=al(e,t);return d.position.set(-.08,0,0),o.add(a,l,u,h,f,d),{group:o,head:a,tipGroup:f,driverGroup:d,stemGroup:new Y,touch:h,micMat:l.material,micAt:n.micAt,tipBase:f.position.x,drvBase:d.position.x}}function zp(i,e,t,n,s,r){let o=Fe(`sonymore-${s}-bud`,()=>Ue(n.f,n.min,n.max,Lo)),a=new Y,c=t(new O(o,e.body),"touch"),l=n.bulb,u=Tt(n.f,At(l[0],l[1],l[2]),At(1,.12,0).normalize(),.4),h=ol(.075,.095,0,i),f=Up(h,u,At(1,.12,0).normalize(),.012),d=e.darkGrille.clone();d.emissive=new Q(0);let p=[];for(let g of[-.06,.05]){let y=t(new O(new pe(.014,.014,.004,20).rotateZ(Math.PI/2),d),"mics"),v=Tt(n.f,At(l[0],l[1]+.09,l[2]+g),At(.4,.9,0).normalize(),.4);y.position.copy(v),y.quaternion.setFromUnitVectors(At(1,0,0),At(.4,.9,0).normalize()),p.push(y)}let x=al(e,t);x.position.set(n.rc.x-.03,n.rc.y,n.rc.z);let m=r.support(e,t);return a.add(c,f,...p,m,x),{group:a,head:c,tipGroup:m,driverGroup:x,stemGroup:new Y,touch:h,micMat:p[0].material,micAt:n.micAt,tipBase:m.position.x,drvBase:x.position.x}}function Fb(i,e,t,n,s){return zp(i,e,t,n,s,{support(r,o){let a=new Y,c=o(new O(new Jt(n.R+n.a-.012,.03,18,96).rotateY(Math.PI/2),r.support),"tips");return c.position.set(n.rc.x+n.loopDx,n.rc.y,n.rc.z),a.add(c),a}})}function Ob(i,e,t,n,s){return zp(i,e,t,n,s,{support(o,a){let c=new Y,l=Fe(`sonymore-${s}-sleeve`,()=>Ue(n.sleeve,[-.2,-.26,-.24],[.2,.14,.2],Lo));c.add(a(new O(l,o.support),"tips"));let u=n.bulb,h=a(Bp(Op(u),.026,o.support,!1,48),"tips");return c.add(h),c}})}function zb(i,e,t,n,s){let r=Fe(`sonymore-${s}-bud`,()=>Ue(n.f,n.min,n.max,Lo)),o=new Y,a=t(new O(r,e.body),"touch"),c=ol(.13,.13,0,i),l=Up(c,At(n.D,0,-.01),n.n);l.position.x-=.0012;let u=e.darkGrille.clone();u.emissive=new Q(0);let h=t(Rb(new O(new pe(.04,.04,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=t(new O(new pe(.0085,.0085,.004,16).rotateZ(Math.PI/2),e.inner),"mics");f.position.set(n.D-.003,.12,-.08);let d=Bh(e,t);Fh(d,n.sA,n.sB);let p=t(Bp(n.wingPts,.024,e.support,!1,120),"tips"),x=al(e,t);return x.position.set(-.08,0,0),o.add(a,l,h,f,p,d,x),{group:o,head:a,tipGroup:d,driverGroup:x,stemGroup:new Y,touch:c,micMat:h.material,micAt:n.micAt,tipBase:d.position.x,drvBase:x.position.x}}function Gb(i,e,t,n,s){let r=Fe(`sonymore-${s}-bud`,()=>Ue(n.f,n.min,n.max,Lo)),o=new Y,a=t(new O(r,e.body),"touch"),c=n.D+n.BH-.002,l=t(new O(new pe(n.BR-.012,n.BR-.012,.003,64).rotateZ(-Math.PI/2),e.button),"touch");l.position.x=c;let u=ol(n.BR-.012,n.BR-.012,0,i);u.position.x=c+.002;let h=e.inner.clone();h.emissive=new Q(0);let f=t(new O(new It(.0055,.034,4,10).rotateZ(Math.PI/2),h),"mics");f.position.copy(n.slotAt).add(At(0,.004,0));let d=Bh(e,t);Fh(d,n.sA,n.sB);let p=al(e,t);return p.position.set(-.08,0,0),o.add(a,l,u,f,d,p),{group:o,head:a,tipGroup:d,driverGroup:p,stemGroup:new Y,touch:u,micMat:f.material,micAt:n.micAt,tipBase:d.position.x,drvBase:p.position.x}}var kb={"sony-wfxm3":Bb,"sony-linkbuds-ring":Fb,"sony-linkbuds-open":Ob,"sony-linkbuds-fit":zb,"sony-wfc700n":Gb},Vb={"sony-wfxm3":{hw:.84,hd:.52,r:.46,rr:.3,H:.86,LH:.3,dome:.03,notch:!1,usb:!0,led:"dot",margin:.016,pose:{x:.36,y:.07,z:0,rot:[0,0,Math.PI/2+.3]},view:7.4},"sony-linkbuds-ring":{hw:.64,hd:.44,r:.42,rr:.16,H:.64,LH:.24,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.29,y:.08,z:-.02,rot:[0,0,Math.PI/2]},view:6.4},"sony-linkbuds-open":{hw:.58,hd:.4,r:.38,rr:.15,H:.6,LH:.22,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.26,y:.07,z:-.02,rot:[0,0,Math.PI/2]},view:6},"sony-linkbuds-fit":{hw:.58,hd:.46,r:.42,rr:.17,H:.68,LH:.26,dome:.03,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.28,y:.14,z:-.03,rot:[0,0,Math.PI/2]},view:6.4},"sony-wfc700n":{hw:.6,hd:.36,r:.36,rr:.2,H:.84,LH:.28,dome:0,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.3,y:.02,z:-.06,rot:[0,0,Math.PI/2-.3]},view:6.6}},Ip=.0078,Gp=-1,kp=.03;function Vp(i,e,t){let n=t==="R"?1:-1,[s,r,o]=i.pose.rot,a=At(n*i.pose.x,e-kp+i.pose.y,i.pose.z),c=new Mn(s,n*r,n*o,"XYZ");return{dir:n,pos:a,euler:c,matrix:new et().compose(a,new Dt().setFromEuler(c),At(n,1,1))}}function Wb(i,e,t,n){let s=a=>{let c=Vp(t,n,a).matrix.clone().invert().elements,[l,u,h,f,d,p,x,m,g,y,v,M,b,E,_]=c,S=b,R=E,T=_;return(C,I,A)=>{let w=l*C+d*I+g*A+S,P=u*C+p*I+y*A+R,H=h*C+x*I+v*A+T,U=Math.hypot(w,P,H);return U>.62?U-.58:e.cut(w,P,H)}},r=s("L"),o=s("R");return(a,c,l)=>Math.min(r(a,c,l),o(a,c,l))-t.margin}function Xb(i,e){let t=Vb[i],{hw:n,hd:s,r,rr:o,H:a,LH:c,dome:l}=t,u=a-c,h=.036,f=.005,d=rt(n,s,r,0,a,o),p=(E,_,S)=>d(E,_,S)-(l?l*Math.max(0,Math.min(1,(_-u)/c))*Math.max(0,1-(E/n)**2):0),x=rt(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=rt(n-h,s-h,Math.max(.03,r-h),u-kp,u+.2,.01),g=Wb(i,e,t,u),y=Rt(0,u*.42,-s,.048,.015,.03,.013),v=Rt(0,u-f,s,.075,.011,.03,.009);return{C:t,HB:u,outer:p,base:(E,_,S)=>{let R=$(p(E,_,S),_-(u-f),.022);return R=$(R,-m(E,_,S),.022),R=$(R,-Math.max(g(E,_,S),p(E,_,S)+.045),.012),t.usb&&(R=$(R,-y(E,_,S),.003)),t.notch&&(R=$(R,-v(E,_,S),.004)),R},lid:(E,_,S)=>$($(p(E,_,S),u+f-_,.024),-x(E,_,S),.026)}}function qb(i,e,t,n){let s=Xb(i,e),{hw:r,hd:o,H:a}=s.C,c=s.HB,l=(v,M,b)=>s.outer(v,M,b)<-.027?1:0,u=.03,h=Fe(`sonymore-${i}-case`,()=>Ue(s.base,[-r-u,-u,-o-u],[r+u,c+.02,o+u],Ip,{classify:l})),f=Fe(`sonymore-${i}-lid`,()=>Ue(s.lid,[-r-u,c-.02,-o-u],[r+u,a+.08,o+u],Ip,{classify:l}).translate(0,-c,o)),d=new Y;d.position.y=Gp;let p=n(new O(h,[t.case,t.inner]),"case"),x=n(new O(f,[t.caseLid,t.inner]),"case");d.add(p);let m=new Y;m.position.set(0,c,-o),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new wt({color:0,toneMapped:!1}),y=new O(new Gt(.011,14,10),g);return y.scale.z=.4,y.position.set(0,c*.62,o+.001),y.userData.part="case",d.add(y),{caseGroup:d,lidPivot:m,leds:[y],HB:c,D:o*2,C:s.C}}function hr(i="sony-wfxm3"){Np[i]||(i="sony-wfxm3");let e=wb(i),t=Ub[i](),n={},s=new Y;s.name=i;let r=(A,w)=>{A.userData.part=w,A.castShadow=!0;let P=H=>{let U=H.clone();return H.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(U.onBeforeCompile=H.onBeforeCompile,U.customProgramCacheKey=H.customProgramCacheKey),U};A.material=Array.isArray(A.material)?A.material.map(P):P(A.material);for(let H of[A.material].flat())(n[w]||=new Set).add(H);return A},{caseGroup:o,lidPivot:a,leds:c,HB:l,D:u,C:h}=qb(i,t,e,r);s.add(o);let f={},d={};for(let A of["L","R"]){let w=Vp(h,l,A),P=new Y,H=new Y,U=kb[i](A,e,r,t,i);U.group.scale.x=w.dir,H.add(U.group),H.rotation.copy(w.euler),P.add(H),P.position.set(w.pos.x,Gp+w.pos.y,w.pos.z),d[A]=P.position.clone(),s.add(P),f[A]={...U,sideGroup:P,mount:H}}s.position.y=.1,s.scale.setScalar(1.15);let p=new Q,x={},m=0,g=0,y=1,v=1,M="off",b=new Q(16777215),E=0,_=0,S=0,R=(A,w,P)=>new k(A,w,P),T=[f.L.touch,f.R.touch],C=new Set([f.L.micMat,f.R.micMat]),I={root:s,sides:f,parts:n,touchPanel:f.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>f.R.touch.localToWorld(R(0,.06,0)),mics:()=>f.L.head.localToWorld(f.L.micAt.clone()),tips:()=>f.R.tipGroup.localToWorld(R(-.22,0,0)),case:()=>o.localToWorld(R(.42,l*.6,u/2)),driver:()=>f.R.driverGroup.localToWorld(R(0,.09,0))},setExplode(A){g=A?1:0},toggleSwivel(){v=v?0:1},setExtend(){},setLed(A,w){M=A,w&&b.set(w)},setMicGlow(A){_=A?1:0},thump(A=1){S=Math.max(S,A)},ripple(A,w,P){(P||I.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,w)},swipe(A,w,P){I.touchPanel.material.uniforms.uSwipe.value.set(A,w,0,P)},get exploded(){return m},update(A,w,P){let H=1-Math.pow(.0015,A);m+=(g-m)*H*.9;let U=Lp(m);y+=(Math.max(v,U)-y)*H*.7,a.rotation.x=-1.9*Lp(y);for(let L of["L","R"]){let B=f[L],G=L==="R"?1:-1,q=Math.sin(w*1.1+(G>0?0:1.7))*.03*U,ee=d[L];B.sideGroup.position.set(ee.x+G*.3*U,ee.y+.45*U+q,ee.z),B.tipGroup.position.x=B.tipBase-.3*U,B.driverGroup.visible=U>.02,B.driverGroup.position.x=B.drvBase-.16*U;let Z=1+S*.02;B.group.scale.set(G*Z,Z,Z)}S*=Math.pow(.02,A);for(let[L,B]of Object.entries(n)){x[L]=(x[L]||0)+((I.hover===L?1:0)-(x[L]||0))*H,p.copy(I.accent).multiplyScalar(.13*x[L]);for(let G of B)G.emissive&&!C.has(G)&&G.emissive.copy(p)}for(let L of T){let B=L.material.uniforms;B.uTime.value=w,B.uColor.value.copy(I.accent),B.uHoverAmt.value+=((I.hover==="touch"?1:0)-B.uHoverAmt.value)*H,B.uEnabled.value+=((P.touchPanel?1:.15)-B.uEnabled.value)*H}E+=(_-E)*H;let F=E*(.55+.45*Math.sin(w*5));for(let L of C)L.emissive.copy(I.accent).multiplyScalar(F*1.2+.13*(x.mics||0));c.forEach(L=>{let B=0;M==="connected"?B=.9:M==="pairing"?B=Math.sin(w*12)>0?1:0:M==="charging"&&(B=.4+.6*(.5+.5*Math.sin(w*2))),L.material.color.copy(b).multiplyScalar(B*3)})}};return s.traverse(A=>{A.isMesh&&A.userData.part&&I.pickables.push(A)}),I.pickables.push(...T.filter(A=>!I.pickables.includes(A))),I}var Lp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var $p=Yt(512,.7),ot=(i,e,t)=>new k(i,e,t),Yb=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},bs=(i,e,t)=>i+(e-i)*t,ll=i=>Math.max(0,Math.min(1,i));function Jp(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new hn(t);return n.colorSpace=Bt,n.anisotropy=4,n}var Wp=(i,e,t=9)=>Jp(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),Zb=()=>{let i=Jp(128,(e,t)=>{e.fillStyle="#9a9da2",e.fillRect(0,0,t,t),e.fillStyle="#7d8086";for(let n=0;n<t;n+=4)e.fillRect(n,0,2,t)});return i.wrapS=i.wrapT=Xn,i.repeat.set(6,1),i},Xp={"nothing-ear1":["white","black"],"nothing-ear":["black","white"],"nothing-ear-a":["yellow","black","white"],"nothing-ear-stick":["white"],"nothing-ear-open":["white"],"cmf-buds":["orange","black","green"],"cmf-buds-pro":["grey","orange","light grey"]},$b={black:{body:1710878,rough:.58,case:1776671,tip:1513498,stem:1710878,accent:2763567},white:{body:12171958,rough:.55,case:11777200,tip:12566716,stem:12171958,accent:10395547},yellow:{body:14397474,rough:.5,case:14200354,tip:14397474,stem:14397474,accent:12161562},orange:{body:15750431,rough:.42,case:15223832,tip:15750431,stem:15750431,accent:16742979},green:{body:10996128,rough:.42,case:10404247,tip:10996128,stem:10996128,accent:12836029},grey:{body:3882305,rough:.46,case:3816512,tip:3026995,stem:3882305,accent:5592924},"light grey":{body:10790567,rough:.46,case:10593188,tip:10264223,stem:10790567,accent:12369342}},Kp=14951198,Oh=(i=.3,e=15660022)=>new ve({color:e,roughness:.07,metalness:0,clearcoat:.6,clearcoatRoughness:.05,transparent:!0,opacity:i,side:Ut,depthWrite:!1,envMapIntensity:.8});function zh(i,e=.5,t=.3){return i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      float fe = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
      diffuseColor.a = min(1.0, diffuseColor.a + fe * ${e.toFixed(2)});
      outgoingLight += vec3(fe * ${t.toFixed(2)});
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>`glassEdge${e}${t}`,i}function Ss(i){return new ve({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?$p:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new Q(5922408),sheenRoughness:.7})}function Jb(i,e){let t=i.clone(),n=new Q(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function Kb(i,e){let t=$b[e],n=i.startsWith("cmf"),s=n,r=Ss({color:t.body,roughness:t.rough,bump:n?.06:.14});return{P:t,body:r,shell:s?Jb(Ss({color:t.body,roughness:.2,clearcoat:.8,clearcoatRoughness:.1}),{color:t.stem,roughness:.62,clearcoat:0}):r,case:Ss({color:t.case,roughness:i==="cmf-buds"?.62:.66,bump:n?.34:.16}),caseLidSolid:Ss({color:t.case,roughness:i==="cmf-buds"?.62:.55,bump:n?.34:.16}),clear:zh(Oh(.2,14015970),.3,.12),clearLid:zh(Oh(.1,13621470),.55,.3),clearDeep:zh(Oh(.07,13621470),.5,.25),rim:new ve({color:16777215,roughness:.25,transparent:!0,opacity:.45,depthWrite:!1,clearcoat:.5}),inner:new xe({color:526346,roughness:.85}),tray:e==="black"?new xe({color:526346,roughness:.85}):new xe({color:new Q(t.case).multiplyScalar(.82),roughness:.7}),silicone:new ve({color:t.tip,roughness:.5,sheen:.25,sheenColor:new Q(4869720)}),sleeve:new xe({color:2829360,roughness:.5}),darkGrille:new xe({map:Wp("#2c2e32","#060607",7),roughness:.7}),headGrille:new xe({map:Wp(`#${t.body.toString(16).padStart(6,"0")}`,"#2a2b2e",7),roughness:.6}),driver:new ve({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new xe({color:5593183,roughness:.3,metalness:1}),pcb:new xe({color:1908514,roughness:.6}),copper:new xe({color:13205839,roughness:.3,metalness:.9}),cell:new xe({color:12172740,roughness:.35,metalness:.85}),chip:new xe({color:1118740,roughness:.4}),white:new xe({color:14211284,roughness:.55}),redDot:new xe({color:Kp,roughness:.45}),metal:new ve({color:10791085,roughness:.32,metalness:1,clearcoat:.3,bumpMap:$p,bumpScale:.05}),dial:new xe({map:Zb(),roughness:.38,metalness:.8}),button:new ve({color:12896204,roughness:.3,metalness:.9})}}function jb(i,e,t=.055){let n=new Y,s=e(new O(new pe(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");s.position.x=-.04,n.add(s);let r=[];for(let l=0;l<=24;l++){let u=l/24;r.push(new re(.05+t*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=e(new O(new gt(r,48).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.06,n.add(o);let a=new O(new pe(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);a.position.x=-.185;let c=new O(new St(.03,24).rotateY(-Math.PI/2),i.inner);return c.position.x=a.position.x-.02,n.add(a,c),n}function Qb(i,e,t){let n=new k().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(ot(-1,0,0),n)}function jp(i,e,t,n){let s=new O(jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Qt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=4,s}function Qp(i,e,t,n=0){let s=new Y;return s.quaternion.setFromUnitVectors(ot(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-n),s.add(i),s}function em(i,e){let t=new Y,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new gt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var eS=(i,e,t)=>qe(i.x,i.y,i.z,e.x,e.y,e.z,t),kh=(i,e,t)=>new O(new pe(i,i,e,32).rotateZ(-Math.PI/2),t),cl=(i,e,t,n,s,r,o,a,c)=>(l,u,h)=>{let f=ll((n-u)/(n-t)),d=bs(s,o,f),p=bs(r,a,f),x=Math.abs(l-i)-d+c,m=Math.abs(h-e)-p+c,g=Math.abs(u-(t+n)/2)-(n-t)/2+c;return Math.hypot(Math.max(x,0),Math.max(g,0),Math.max(m,0))+Math.min(Math.max(x,g,m),0)-c},ul=.0058,tS={"nothing-ear1":{head:[0,.07,0,.15,.165,.175],housing:[-.1,.075,.045,.1,.1,.11],D:.14,sA:ot(-.14,.075,.05),sB:ot(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.36,hx0:.1,hz0:.082,hx1:.082,hz1:.068,rr:.04},clearTop:-.075,plug:.045,dotY:-.24,dotR:.021,touchY:-.035,touch:[.06,.07],tipBulb:.05,micHead:ot(.1,.19,-.09)},"nothing-ear":{head:[0,.075,0,.14,.15,.165],housing:[-.09,.08,.04,.095,.095,.105],D:.125,sA:ot(-.13,.08,.045),sB:ot(-.235,.085,.052),stem:{cx:.035,cz:.02,y1:0,y0:-.38,hx0:.088,hz0:.07,hx1:.062,hz1:.052,rr:.035},clearTop:-.15,plug:.05,dotY:-.29,dotR:.018,touchY:-.07,touch:[.045,.075],tipBulb:.05,micHead:ot(.1,.17,-.08),metalPlug:!0},"nothing-ear-a":{head:[0,.06,0,.15,.155,.175],housing:[-.1,.065,.045,.105,.1,.115],D:.14,sA:ot(-.14,.065,.05),sB:ot(-.245,.07,.058),stem:{cx:.03,cz:.02,y1:-.01,y0:-.285,hx0:.108,hz0:.092,hx1:.098,hz1:.085,rr:.05},clearTop:-.06,plug:.04,dotY:-.18,dotR:.022,touchY:-.03,touch:[.062,.05],tipBulb:.052,micHead:ot(.1,.18,-.09)},"nothing-ear-stick":{head:[-.02,.08,0,.118,.145,.145],housing:null,D:.14,noTip:!0,blend:.09,stem:{cx:-.01,cz:0,y1:0,y0:-.34,hx0:.08,hz0:.092,hx1:.07,hz1:.08,rr:.062},clearTop:-.1,plug:.045,dotY:-.24,dotR:.019,touchY:-.15,touch:[.04,.05],micHead:ot(.1,.2,-.08),grille:!0},"cmf-buds":{head:[0,.07,0,.15,.16,.175],housing:[-.1,.075,.045,.105,.105,.115],D:.14,sA:ot(-.14,.075,.05),sB:ot(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.285,hx0:.098,hz0:.082,hx1:.078,hz1:.066,rr:.045},dotY:-.2,touchY:-.03,touch:[.058,.058],circle:.056,matte:!0,tipBulb:.05,micHead:ot(.1,.18,-.09)},"cmf-buds-pro":{head:[0,.075,0,.145,.158,.17],housing:[-.095,.08,.045,.1,.1,.11],D:.135,sA:ot(-.135,.08,.05),sB:ot(-.24,.085,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.37,hx0:.09,hz0:.072,hx1:.062,hz1:.054,rr:.04},dotY:-.26,touchY:-.035,touch:[.05,.05],circle:.048,matte:!0,tipBulb:.05,micHead:ot(.1,.18,-.08)}};function dr(i){let e=tS[i],t=ct(...e.head),n=e.housing?ct(...e.housing):null,s=e.stem,r=cl(s.cx,s.cz,s.y0,s.y1,s.hx0,s.hz0,s.hx1,s.hz1,s.rr),o=m=>bs(s.hx0,s.hx1,ll((s.y1-m)/(s.y1-s.y0))),a=e.clearTop!=null,c=a?cl(s.cx,s.cz,e.clearTop,s.y1+.02,s.hx0,s.hz0,o(e.clearTop),bs(s.hz0,s.hz1,ll((s.y1-e.clearTop)/(s.y1-s.y0))),s.rr):r,l=a?cl(s.cx,s.cz,s.y0,s.y0+e.plug,o(s.y0+e.plug),bs(s.hz0,s.hz1,1-e.plug/(s.y1-s.y0)),s.hx1,s.hz1,s.rr):null,u=e.D,h=(m,g,y)=>{let v=t(m,g,y);return n&&(v=Ce(v,n(m,g,y),.05)),v=Ce(v,c(m,g,y),e.blend||.045),v=$(v,m-u,.03),l&&(v=Math.min(v,l(m,g,y))),v},f=a?cl(s.cx,s.cz,s.y0+.004,e.clearTop+.01,o(e.clearTop+.01)+.004,bs(s.hz0,s.hz1,ll((s.y1-e.clearTop)/(s.y1-s.y0)))+.004,o(s.y0)+.004,s.hz1+.004,s.rr):null,d=h,p=()=>1;if(e.sA){let m=e.sB.clone().sub(e.sA).normalize();p=eS(e.sB,e.sB.clone().addScaledVector(m,.14),.1)}return d=(m,g,y)=>Math.min(h(m,g,y),p(m,g,y),a?f(m,g,y):9),{P:e,f:h,cut:d,shell:f,clear:a,D:u,S:s,faceX:m=>s.cx+o(m),hxAt:o,min:[-.34,-.42,-.28],max:[.2,.3,.3]}}var nS=[ot(0,-.14,.1),ot(0,-.01,.07),ot(0,.12,0),ot(0,.23,-.11),ot(0,.28,-.24),ot(0,.24,-.35),ot(0,.13,-.41),ot(0,.02,-.39)];function qp(i,e,t,n,s=0){let r=ot(1e9,1e9,1e9),o=ot(-1e9,-1e9,-1e9);for(let l=t;l<=n;l++)r.min(i[l]),o.max(i[l]);let a=Math.max(...e)+s+.06,c=[];for(let l=t;l<n;l++){let u=i[l],f=i[l+1].clone().sub(u);c.push({ax:u.x,ay:u.y,az:u.z,dx:f.x,dy:f.y,dz:f.z,l2:f.lengthSq(),ra:e[l]+s,rb:e[l+1]+s})}return(l,u,h)=>{let f=Math.max(r.x-a-l,0,l-o.x-a),d=Math.max(r.y-a-u,0,u-o.y-a),p=Math.max(r.z-a-h,0,h-o.z-a);if(f>0||d>0||p>0)return Math.hypot(f,d,p)+.05;let x=1e9;for(let m of c){let g=l-m.ax,y=u-m.ay,v=h-m.az,M=Math.max(0,Math.min(1,(g*m.dx+y*m.dy+v*m.dz)/m.l2)),b=Math.hypot(g-m.dx*M,y-m.dy*M,v-m.dz*M)-(m.ra+(m.rb-m.ra)*M);b<x&&(x=b)}return x}}function iS(){let i=ot(0,-.3,.1),e=Hn(i.x,i.y,i.z,.19,.11,.065),t=ct(-.06,i.y,i.z-.01,.1,.16,.17),n=nS,s=64,r=new An(n,!1,"centripetal").getSpacedPoints(s),o=.05,a=.027,c=r.map((M,b)=>bs(o,a,b/s)),l=0,u=1e9;r.forEach((M,b)=>{let E=M.distanceTo(n[2]);E<u&&(u=E,l=b)});let h=qp(r,c,l,s),f=r[s],d=r[s-4],p=f.clone().sub(d).normalize(),x=f.clone().addScaledVector(p,-.005),m=ct(x.x,x.y,x.z,.043,.048,.048),g=(M,b,E)=>Ce(h(M,b,E),m(M,b,E),.07),y=(M,b,E)=>Ce(Ce(e(M,b,E),t(M,b,E),.05),g(M,b,E),.03),v=qp(r,c,0,l+1,.006);return{body:y,f:y,neckPts:n,neckR:o,neckClear:v,cut:(M,b,E)=>Math.min(y(M,b,E),v(M,b,E)),POD:i,min:[-.2,-.52,-.58],max:[.22,.42,.34]}}var Yp={"nothing-ear1":()=>dr("nothing-ear1"),"nothing-ear":()=>dr("nothing-ear"),"nothing-ear-a":()=>dr("nothing-ear-a"),"nothing-ear-stick":()=>dr("nothing-ear-stick"),"nothing-ear-open":iS,"cmf-buds":()=>dr("cmf-buds"),"cmf-buds-pro":()=>dr("cmf-buds-pro")};function sS(i,e){let t=e.P,n=e.S,s=new Y,r=t.clearTop,o=n.y0+t.plug,a=r-o,c=(r+o)/2,l=n.cx,u=n.cz,h=new O(new $t(.012,a*.78,n.hz1*1.35),i.pcb);h.position.set(l-.012,c-a*.04,u);let f=new O(new $t(.014,.03,.026),i.chip);f.position.set(l-0,c+a*.18,u-.014);let d=new O(new $t(.014,.022,.034),i.chip);d.position.set(l-0,c-a*.12,u+.012);let p=new O(new pe(.024,.024,Math.min(.1,a*.45),24),i.cell);p.position.set(l-.04,c+a*.16,u);let x=[];for(let v=0;v<=14;v++)x.push(ot(l+.028,o+a*.08+v/14*a*.5,u+(v%2?.026:-.026)));let m=new O(new Yn(new An(x),40,.0035,6),i.copper),g=new O(new pe(.016,.016,.016,20).rotateZ(Math.PI/2),i.cell);g.position.set(l+.02,r-.02,u);let y=(v,M,b,E,_)=>{let S=new O(new $t(.016,b,E),_);return S.position.set(l+.002,c+v,u+M),S};return s.add(h,f,d,p,m,g,y(a*.02,.018,.016,.012,i.cell),y(-a*.28,-.012,.012,.016,i.copper),y(a*.3,.016,.01,.01,i.copper)),s}function rS(i,e,t,n,s){let r=n.P,o=n.S,a=Fe(`nothing-${s}-bud`,()=>Ue(n.f,n.min,n.max,ul,r.matte?{mix:(b,E)=>Yb(-.02,-.07,E)}:{})),c=new Y,l=t(new O(a,r.matte?e.shell:e.body),"mics");if(c.add(l),n.clear){let b=Fe(`nothing-${s}-clear`,()=>Ue(n.shell,[-.2,o.y0-.04,-.2],[.24,r.clearTop+.06,.2],ul)),E=t(new O(b,e.clear),"touch");E.renderOrder=3,c.add(E,sS(e,n))}let u=i==="R"?e.redDot:e.white,h=r.dotY;if(!r.matte){let b=kh(r.dotR,.006,u);b.position.set(n.faceX(h)+.001,h,o.cz),b.renderOrder=5,c.add(b)}let f=jp(r.touch[0],r.touch[1],0,i),d=ot(n.faceX(r.touchY)-.001,r.touchY,o.cz),p=Qp(f,d,ot(1,0,0));if(c.add(p),r.circle){let b=kh(r.circle,.004,Ss({color:e.P.accent,roughness:.5}));b.position.set(n.faceX(r.touchY)+3e-4,r.touchY,o.cz),c.add(b)}let x=e.inner.clone();x.emissive=new Q(0);let m=t(new O(new pe(.011,.011,.006,16).rotateZ(Math.PI/2),x),"mics"),g=Tt(n.f,ot(r.micHead.x-.1,r.micHead.y,r.micHead.z),ot(1,.15,0).normalize(),.5);m.position.copy(g),m.quaternion.setFromUnitVectors(ot(1,0,0),ot(1,.15,0).normalize()),c.add(m);let y=new O(new pe(.012,.012,.006,16),e.inner);if(y.position.set(o.cx,o.y0+.001,o.cz+0),c.add(y),r.metalPlug){let b=new O(new Jt(o.hx1*.98,.006,8,40).rotateX(Math.PI/2),e.metal);b.position.set(o.cx,o.y0+r.plug+.002,o.cz),b.scale.set(1,1,o.hz1/o.hx1),c.add(b)}let v;if(r.sA)v=jb(e,t,r.tipBulb),Qb(v,r.sA,r.sB),v.scale.setScalar(.85);else{v=new Y;let[b,E,_,S,R,T]=r.head,C=new Gt(1,56,20,0,Math.PI*2,0,.62).rotateZ(Math.PI/2).scale(S+.0025,R+.0025,T+.0025),I=C.attributes.uv,A=C.attributes.position;for(let P=0;P<I.count;P++)I.setXY(P,.5+A.getZ(P)/.17,.5+A.getY(P)/.17);let w=t(new O(C,e.headGrille),"tips");w.position.set(b,E,_),e.headGrille.map.wrapS=e.headGrille.map.wrapT=Xn,v.add(w)}let M=em(e,t);return M.position.set(-.08,r.head[1],0),c.add(v,M),{group:c,head:l,tipGroup:v,driverGroup:M,stemGroup:new Y,touch:f,micMat:m.material,micAt:g.clone(),tipBase:v.position.x,drvBase:M.position.x}}function oS(i,e,t,n,s){let r=Fe(`nothing-${s}-bud`,()=>Ue(n.body,n.min,n.max,ul)),o=new Y,a=t(new O(r,e.body),"mics");o.add(a);let c=Fe(`nothing-${s}-clear`,()=>Ue(n.neckClear,[-.1,-.22,-.12],[.1,.18,.22],ul)),l=t(new O(c,e.clear),"touch");l.renderOrder=3,o.add(l);let[u,h,f]=n.neckPts,d=(_,S,R,T)=>{let C=S.clone().lerp(R,T);return _.position.copy(C),_.quaternion.setFromUnitVectors(ot(0,1,0),R.clone().sub(S).normalize()),_};o.add(d(new O(new $t(.012,.2,.05),e.pcb),u,f,.5));let p=d(new O(new pe(.018,.018,.07,20),e.cell),u,h,.5);p.position.x-=.02,o.add(p),o.add(d(new O(new $t(.014,.03,.024),e.chip),h,f,.5));let x=kh(.022,.006,i==="R"?e.redDot:e.white);x.position.set(n.POD.x+.115,n.POD.y-.1,n.POD.z+.06),o.add(x);let m=t(new O(new pe(.12,.12,.008,48).rotateZ(Math.PI/2),e.darkGrille),"tips");m.position.set(n.POD.x-.115,n.POD.y,n.POD.z);let g=new Y;g.add(m);let y=jp(.1,.1,0,i),v=Qp(y,ot(n.POD.x+.113,n.POD.y+.02,n.POD.z),ot(1,0,0));o.add(v);let M=e.inner.clone();M.emissive=new Q(0);let b=t(new O(new pe(.01,.01,.006,16).rotateZ(Math.PI/2),M),"mics");b.position.set(n.POD.x+.1,n.POD.y+.16,n.POD.z-.04),o.add(b,g);let E=em(e,t);return E.position.set(-.07,n.POD.y,n.POD.z),o.add(E),{group:o,head:a,tipGroup:g,driverGroup:E,stemGroup:new Y,touch:y,micMat:b.material,micAt:b.position.clone(),tipBase:g.position.x,drvBase:E.position.x}}var Do=[-Math.PI/2,0,0],aS={"nothing-ear1":{hw:.53,hd:.5,r:.17,rr:.15,H:.54,LH:.27,dome:0,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[Do[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0,dimple:{x:.13,z:.2,R:.1}},"nothing-ear":{hw:.57,hd:.46,r:.3,rr:.15,H:.54,LH:.27,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.27,y:0,z:-.1,rot:[Do[0],0,-.5]},view:6.5,button:{side:"R",y:.45},hinge:!0,dimple:{x:.14,z:.17,R:.1}},"nothing-ear-a":{hw:.63,hd:.43,r:.43,rr:.15,H:.5,LH:.25,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.3,y:0,z:-.08,rot:[Do[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0},"nothing-ear-open":{hw:1.16,hd:.42,r:.42,rr:.12,H:.4,LH:.2,dome:.02,lid:"clear",usb:!0,led:!0,margin:.014,pose:{x:.5,y:0,z:.06,rot:[0,0,Math.PI/2]},view:8.6,button:null,hinge:!0},"cmf-buds":{hw:.53,hd:.5,r:.2,rr:.15,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[Do[0],0,-.5]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.125,clear:!0}},"cmf-buds-pro":{hw:.53,hd:.5,r:.15,rr:.12,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,pose:{x:.31,y:0,z:-.02,rot:[Do[0],0,.3]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.13,clear:!1}}},Zp=.0078,tm=-1,hl=.03;function nm(i,e,t){let n=t==="R"?1:-1,[s,r,o]=i.pose.rot,a=i.budScale||1,c=ot(n*i.pose.x,e-hl+i.pose.y,i.pose.z),l=new Dt().setFromEuler(new Mn(s,n*r,n*o,"XYZ")),u=ot(n*a,a,a);return i.diag&&n<0&&(c=ot(-i.pose.x,c.y,-i.pose.z),l=new Dt().setFromAxisAngle(ot(0,1,0),Math.PI).multiply(new Dt().setFromEuler(new Mn(s,r,o,"XYZ"))),u=ot(a,a,-a)),{dir:n,pos:c,quat:l,scale:a,scl:u,matrix:new et().compose(c,l,u)}}function im(i,e,t){let n=o=>{let a=nm(e,t,o).matrix.clone().invert().elements,[c,l,u,,h,f,d,,p,x,m,,g,y,v]=a;return(M,b,E)=>{let _=c*M+h*b+p*E+g,S=l*M+f*b+x*E+y,R=u*M+d*b+m*E+v,T=Math.hypot(_,S,R);return T>.9?T-.86:i.cut(_,S,R)}},s=n("L"),r=n("R");return(o,a,c)=>Math.min(s(o,a,c),r(o,a,c))-e.margin}function cS(i,e){let t=aS[i],{hw:n,hd:s,r,rr:o,H:a,LH:c,dome:l}=t,u=a-c,h=.036,f=.005,d=rt(n,s,r,0,a,o),p=(S,R,T)=>d(S,R,T)-(l?l*Math.max(0,Math.min(1,(R-u)/c))*Math.max(0,1-(S/n)**2):0),x=rt(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=rt(n-h,s-h,Math.max(.03,r-h),u-hl,u+.2,.01),g=im(e,t,u),y=Rt(0,u*.42,-s,.048,.015,.03,.013),v=(S,R,T)=>{let C=$(p(S,R,T),R-(u-f),.022);return C=$(C,-m(S,R,T),.022),C=$(C,-Math.max(g(S,R,T),p(S,R,T)+.045),.012),t.usb&&(C=$(C,-y(S,R,T),.003)),C},M=t.dimple,b=S=>a+(l?l*Math.max(0,1-(S/n)**2):0),E=M?bn(M.x,b(M.x)+.22-.024,M.z,.22):null;return{C:t,HB:u,outer:p,base:v,lid:(S,R,T)=>{let C=$($(p(S,R,T),u+f-R,.024),-x(S,R,T),.026);return E&&(C=$(C,-E(S,R,T),.012)),C},roofAt:b}}function lS(i,e,t,n){let s=cS(i,e),{hw:r,hd:o,H:a}=s.C,c=s.C,l=s.HB,u=(b,E,_)=>s.outer(b,E,_)<-.027?1:0,h=.03,f=Fe(`nothing-${i}-case`,()=>Ue(s.base,[-r-h,-h,-o-h],[r+h,l+.02,o+h],Zp,{classify:u})),d=Fe(`nothing-${i}-lid`,()=>Ue(s.lid,[-r-h,l-.02,-o-h],[r+h,a+.08,o+h],Zp,{classify:u}).translate(0,-l,o)),p=new Y;p.position.y=tm;let x=n(new O(f,[t.case,t.tray]),"case"),m=c.lid==="clear",g=n(new O(d,m?[t.clearLid,t.clearDeep]:[t.caseLidSolid,t.tray]),"case");m&&(g.renderOrder=2),p.add(x);let y=new Y;if(y.position.set(0,l,-o),y.add(g),y.rotation.x=-1.9,p.add(y),c.dimple){let b=c.dimple,E=new O(new Jt(b.R,.0045,10,72).rotateX(Math.PI/2),t.rim);E.position.set(b.x,s.roofAt(b.x)-l+.001,b.z+o),E.renderOrder=3,y.add(E)}if(c.hinge){let b=new O(new pe(.03,.03,r*.9,24).rotateZ(Math.PI/2),t.metal);b.position.set(0,l+.005,-o+.015),p.add(b)}if(c.button){let b=new O(new pe(.03,.03,.012,24),t.button);c.button.side==="front"?(b.rotation.x=Math.PI/2,b.position.set(0,l*c.button.y+.02,o-.004)):(b.rotation.z=Math.PI/2,b.position.set(r-.004,l*c.button.y+.02,o*.3)),p.add(b)}if(c.dial){let b=c.dial,E=new Y,_=.034,S=b.clear?t.clearLid.clone():t.metal;b.clear&&(S.opacity=.55,S.color.set(15331057));let R=b.clear?t.clearLid.clone():t.dial;b.clear&&(R.opacity=.35,R.color.set(14936556));let T=new O(new pe(b.R*.9,b.R*.9,_,56),b.clear?R:[t.dial,t.metal,t.metal]);T.position.y=_/2-.004;let C=new O(new Jt(b.R*.94,b.R*.075,14,72).rotateX(Math.PI/2),S);C.position.y=_-.004-b.R*.02;let I=new O(new $t(b.R*.7,.004,.014),b.clear?t.cell:t.inner);I.position.set(b.R*.22,_-.0015,0),E.add(T,C,I),b.clear&&(T.renderOrder=3,C.renderOrder=3),E.position.set(b.x,a-l,b.z+o),E.userData.part="case",T.userData.part=C.userData.part="case",y.add(E)}let v=new wt({color:0,toneMapped:!1}),M=new O(new Gt(.011,14,10),v);return M.scale.z=.4,M.position.set(0,l*.62,o+.001),M.userData.part="case",p.add(M),{caseGroup:p,lidPivot:y,leds:[M],HB:l,D:o*2,C:s.C}}var sm={R:.29,L:.835,red:.116};function uS(i){let{R:e,L:t}=sm,n=t-.12,s={hw:t,hd:e,H:e*2,LH:e,budScale:.78,margin:.012,view:7.8,pose:{x:.33,y:.15,z:-.02,rot:[0,-Math.PI/2+.3,Math.PI/2]}},r=Hn(0,0,0,.245,n,.05),o=im(i,s,hl),a=(p,x,m)=>{let g=$(r(p,x,m),x-.07,.012);return g=$(g,-Math.max(o(p,x,m),r(p,x,m)+.04),.01),g},c=Hn(0,0,0,e,n,.03),l=Hn(0,0,0,e-.024,n+.1,0),u=.66,h=.25,f=(p,x,m)=>Math.max(Math.hypot(Math.max(Math.abs(p)-(u-h),0),m)-h,.02-x);return{C:s,tray:a,sleeve:(p,x,m)=>$($(c(p,x,m),-l(p,x,m),.006),-f(p,x,m),.012),Ls:n}}function hS(i,e,t){let{R:n,L:s}=sm,r=uS(i),{Ls:o}=r,a=Fe("nothing-nothing-ear-stick-tray",()=>Ue(r.tray,[-o-.04,-.27,-.27],[o+.04,.27,.27],.0065)),c=Fe("nothing-nothing-ear-stick-sleeve",()=>Ue(r.sleeve,[-o-.04,-n-.03,-n-.03],[o+.04,n+.03,n+.03],.0065)),l=Fe("nothing-nothing-ear-stick-cap",()=>Ue(Hn(0,0,0,n,.056,.03),[-.08,-n-.03,-n-.03],[.08,n+.03,n+.03],.0065)),u=new Y;u.position.y=tm+n,u.add(t(new O(a,Ss({color:e.P.accent,roughness:.6,bump:.1})),"case"));let h=t(new O(new pe(n-.028,n-.028,o*2,72,1,!0).rotateZ(Math.PI/2),e.clear),"case");h.renderOrder=2,u.add(h);let f=new Y;f.add(t(new O(c,e.case),"case")),u.add(f);let d=t(new O(l,e.case),"case");d.position.x=-(s-.06);let p=t(new O(l,Ss({color:Kp,roughness:.4})),"case");p.position.x=s-.06,u.add(d,p);let x=new wt({color:0,toneMapped:!1}),m=new O(new Gt(.011,14,10),x);return m.scale.x=.4,m.position.set(s-.004,0,0),m.userData.part="case",u.add(m),{caseGroup:u,lidPivot:f,leds:[m],HB:hl,D:n*2,C:r.C}}function Yi(i="nothing-ear",e=null){Yp[i]||(i="nothing-ear"),Xp[i].includes(e)||(e=Xp[i][0]);let t=Kb(i,e),n=Yp[i](),s=i==="nothing-ear-stick",r={},o=new Y;o.name=i;let a=(F,L)=>{F.userData.part=L,F.castShadow=!0;let B=G=>{let q=G.clone();return G.customProgramCacheKey!==Pt.prototype.customProgramCacheKey&&(q.onBeforeCompile=G.onBeforeCompile,q.customProgramCacheKey=G.customProgramCacheKey),q};F.material=Array.isArray(F.material)?F.material.map(B):B(F.material);for(let G of[F.material].flat())(r[L]||=new Set).add(G);return F},c=s?hS(n,t,a):lS(i,n,t,a),{caseGroup:l,lidPivot:u,leds:h,HB:f,D:d,C:p}=c;o.add(l);let x=i==="nothing-ear-open"?oS:rS,m={},g={};for(let F of["L","R"]){let L=nm(p,f,F),B=new Y,G=new Y,q=x(F,t,a,n,i);q.group.scale.copy(L.scl),G.add(q.group),G.quaternion.copy(L.quat),B.add(G),B.position.set(L.pos.x,l.position.y+L.pos.y,L.pos.z),g[F]=B.position.clone(),o.add(B),m[F]={...q,sideGroup:B,mount:G,scl:L.scl}}o.position.y=.1,o.scale.setScalar(i==="nothing-ear-open"?.92:1.15);let y=new Q,v={},M=0,b=0,E=1,_=1,S="off",R=new Q(16777215),T=0,C=0,I=0,A=(F,L,B)=>new k(F,L,B),w=[m.L.touch,m.R.touch],P=new Set([m.L.micMat,m.R.micMat]),H=1.9,U={root:o,sides:m,parts:r,touchPanel:m.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new Q(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:e,views:{home:{az:.45,polar:1.28,r:p.view},sound:{az:.45,polar:1.28,r:p.view},controls:{az:1.2,polar:1.32,r:p.view-1.4},device:{az:-.25,polar:1.12,r:p.view-.4},explode:{az:.6,polar:1.15,r:p.view+1.4},minR:3.2,maxR:13},anchors:{touch:()=>m.R.touch.localToWorld(A(0,.06,0)),mics:()=>m.L.head.localToWorld(m.L.micAt.clone()),tips:()=>m.R.tipGroup.localToWorld(A(-.22,0,0)),case:()=>l.localToWorld(A(.42,f*.6,d/2)),driver:()=>m.R.driverGroup.localToWorld(A(0,.09,0))},setExplode(F){b=F?1:0},toggleSwivel(){_=_?0:1},setExtend(){},setLed(F,L){S=F,L&&R.set(L)},setMicGlow(F){C=F?1:0},thump(F=1){I=Math.max(I,F)},ripple(F,L,B){(B||U.touchPanel).material.uniforms.uRipple.value.set(F.x,F.y,L)},swipe(F,L,B){U.touchPanel.material.uniforms.uSwipe.value.set(F,L,0,B)},get exploded(){return M},update(F,L,B){let G=1-Math.pow(.0015,F);M+=(b-M)*G*.9;let q=Gh(M);E+=(Math.max(_,q)-E)*G*.7,u.rotation.x=s?Math.PI*(1-Gh(E)):-H*Gh(E);for(let Z of["L","R"]){let te=m[Z],ne=Z==="R"?1:-1,de=Math.sin(L*1.1+(ne>0?0:1.7))*.03*q,he=g[Z];te.sideGroup.position.set(he.x+ne*.3*q,he.y+.45*q+de,he.z),te.tipGroup.position.x=te.tipBase-.3*q,te.driverGroup.visible=q>.02,te.driverGroup.position.x=te.drvBase-.16*q;let He=1+I*.02;te.group.scale.set(te.scl.x*He,te.scl.y*He,te.scl.z*He)}I*=Math.pow(.02,F);for(let[Z,te]of Object.entries(r)){v[Z]=(v[Z]||0)+((U.hover===Z?1:0)-(v[Z]||0))*G,y.copy(U.accent).multiplyScalar(.13*v[Z]);for(let ne of te)ne.emissive&&!P.has(ne)&&ne.emissive.copy(y)}for(let Z of w){let te=Z.material.uniforms;te.uTime.value=L,te.uColor.value.copy(U.accent),te.uHoverAmt.value+=((U.hover==="touch"?1:0)-te.uHoverAmt.value)*G,te.uEnabled.value+=((B.touchPanel?1:.15)-te.uEnabled.value)*G}T+=(C-T)*G;let ee=T*(.55+.45*Math.sin(L*5));for(let Z of P)Z.emissive.copy(U.accent).multiplyScalar(ee*1.2+.13*(v.mics||0));h.forEach(Z=>{let te=0;S==="connected"?te=.9:S==="pairing"?te=Math.sin(L*12)>0?1:0:S==="charging"&&(te=.4+.6*(.5+.5*Math.sin(L*2))),Z.material.color.copy(R).multiplyScalar(te*3)})}};return o.traverse(F=>{F.isMesh&&F.userData.part&&U.pickables.push(F)}),U.pickables.push(...w.filter(F=>!U.pickables.includes(F))),U}var Gh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Vh={earbuds:ff,"sony-wfxm5":()=>Fc("wfxm5"),"sony-wfxm4":()=>Fc("wfxm4"),"sony-linkbuds":()=>Fc("linkbuds"),"galaxy-buds":()=>eh("buds"),"galaxy-budsplus":()=>eh("budsplus"),"galaxy-buds-live":Wf,"galaxy-buds-pro":()=>_o("pro"),"galaxy-buds2":()=>_o("buds2"),"galaxy-buds2-pro":()=>_o("buds2pro"),"galaxy-buds-fe":()=>_o("fe"),"galaxy-buds3":()=>ch("buds3"),"galaxy-buds3-pro":()=>ch("buds3pro"),"jbl-tour-pro":()=>Ro("jbl-tour-pro"),"jbl-live-beam":()=>Ro("jbl-live-beam"),"jbl-live-buds":()=>Ro("jbl-live-buds"),"jbl-live-flex":()=>Ro("jbl-live-flex"),"jbl-tune-beam":()=>el("jbl-tune-beam"),"jbl-tune-buds":()=>el("jbl-tune-buds"),"jbl-tune-flex":()=>el("jbl-tune-flex"),"bw-pi5-s2":()=>Po("bw-pi5-s2"),"bw-pi7-s2":()=>Po("bw-pi7-s2"),"bw-pi6":()=>Po("bw-pi6"),"bw-pi8":()=>Po("bw-pi8"),"sony-wfxm3":()=>hr("sony-wfxm3"),"sony-linkbuds-ring":()=>hr("sony-linkbuds-ring"),"sony-linkbuds-open":()=>hr("sony-linkbuds-open"),"sony-linkbuds-fit":()=>hr("sony-linkbuds-fit"),"sony-wfc700n":()=>hr("sony-wfc700n"),"google-pixel-buds-pro":()=>Nh("google-pixel-buds-pro"),"google-pixel-buds-pro2":()=>Nh("google-pixel-buds-pro2"),"nothing-ear1":()=>Yi("nothing-ear1"),"nothing-ear":()=>Yi("nothing-ear"),"nothing-ear-a":()=>Yi("nothing-ear-a"),"nothing-ear-stick":()=>Yi("nothing-ear-stick"),"nothing-ear-open":()=>Yi("nothing-ear-open"),"cmf-buds":()=>Yi("cmf-buds"),"cmf-buds-pro":()=>Yi("cmf-buds-pro")};var dS=(i,e,t)=>{let n=new Uint16Array(t),s=0;for(let r=0;r<t;r++)n[r]=s=s+i[e+r]+(i[e+t+r]<<8)&65535;return n};var rm={Float32Array,Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array};function om(i){let e=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),n=4+e,s=o=>{let a=dS(i,n,o);return n+=o*2,a},r={};for(let[o,a]of Object.entries(t)){let c={};for(let[u,h]of Object.entries(a.attrs)){let f;h.parts?(f=new Float32Array(h.n),h.parts.forEach(([d,p],x)=>{let m=s(h.n/h.size);for(let g=0,y=x;g<m.length;g++,y+=h.size)f[y]=d+m[g]*p})):(f=new rm[h.type](i.slice(n,n+h.raw).buffer),n+=h.raw),c[u]={array:f,itemSize:h.size,normalized:h.normalized}}let l=null;if(a.index){let u=s(a.index.n),h=a.index.wide?s(a.index.n):null;l=new rm[a.index.type](a.index.n);let f=0;for(let d=0;d<l.length;d++){let p=u[d]+(h?h[d]*65536:0);f+=p&1?-(p+1)/2:p/2,l[d]=f}}r[o]={attrs:c,index:l,groups:a.groups}}return r}async function am(i){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var Wh=null;function fS(i){if(!Wh){let p=new OffscreenCanvas(560,400),x=new Pc({canvas:p,antialias:!0,alpha:!0});x.setPixelRatio(1),x.setSize(560,400,!1),x.toneMapping=to,x.toneMappingExposure=1.15,x.outputColorSpace=Bt,x.setClearColor(0,0);let m=new ss;m.environment=new nr(x).fromScene(new Dc,.04).texture,m.environmentIntensity=.6,m.add(new $r(12175615,526346,.5));let g=new $s(16777215,2);g.position.set(3,5,4.5);let y=new $s(14673663,.5);y.position.set(-4,1,3);let v=new Zs(5941759,60,14,.6,.8,1.6);v.position.set(-4.2,2.4,-3.6);let M=new Zs(10148095,50,14,.6,.8,1.6);M.position.set(4.4,3,-3.2),m.add(g,y,v,M,v.target,M.target),Wh={canvas:p,r:x,sc:m}}let{canvas:n,r:s,sc:r}=Wh,o=i.root;r.add(o),o.visible=!0,o.position.set(0,0,0),o.rotation.set(0,0,0),o.updateMatrixWorld(!0);let a=new qn;o.traverseVisible(p=>{!p.isMesh||!p.geometry||(p.geometry.boundingBox||p.geometry.computeBoundingBox(),a.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld)))});let c=a.getCenter(new k),l=a.getSize(new k).length()/2,u=i.views?.home||{az:.62,polar:1.3},h=new _n(26,560/400,.05,100),f=l/Math.sin(vu.degToRad(h.fov/2)),d=f/Math.min(1,h.aspect);return h.position.copy(c).add(new k().setFromSphericalCoords(Math.max(f,d)*.92,Math.min(u.polar,1.25),u.az)),h.lookAt(c),s.render(r,h),r.remove(o),n.transferToImageBitmap()}self.postMessage({jobs:Object.keys(Vh)});var pS="headset-meshes",Ts="scenes",mS=null,cm=!1;function hm(){return mS||=new Promise((i,e)=>{let t=indexedDB.open(pS,1);t.onupgradeneeded=()=>t.result.createObjectStore(Ts),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})}var lm=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});async function gS(i,e){let t=await hm();if(!cm){cm=!0;let n=t.transaction(Ts,"readwrite"),s=n.objectStore(Ts);for(let r of await lm(s.getAllKeys()))String(r).startsWith(i+"|")||s.delete(r)}return lm(t.transaction(Ts).objectStore(Ts).get(`${i}|${e}`))}async function xS(i,e,t){let s=(await hm()).transaction(Ts,"readwrite");return s.objectStore(Ts).put(t,`${i}|${e}`),s}var um=i=>Object.values(i).flatMap(e=>[...Object.values(e.attrs).map(t=>t.array.buffer),...e.index?[e.index.buffer]:[]]);self.onmessage=async({data:i})=>{let{scene:e,thumbnail:t,cache:n,packed:s}=typeof i=="string"?{scene:i,thumbnail:!1}:i;try{let r=s?await am(s).then(om).catch(h=>(console.warn("packed mesh:",e,h),null)):null;if(r&&!t){self.postMessage({scene:e,data:r,image:null},um(r));return}if(!r&&n&&!t&&"indexedDB"in self){let h=await gS(n,e).catch(()=>null);if(h&&Object.keys(h).length){self.postMessage({scene:e,data:h,image:null},um(h));return}}let o=new Set(ku());r&&uf(r);let a=Vh[e](),c=null;if(t)try{c=fS(a)}catch(h){console.warn("thumbnail worker:",h)}let{data:l,transfer:u}=lf(ku().filter(h=>!o.has(h)));!r&&n&&"indexedDB"in self&&await xS(n,e,l).catch(h=>console.warn("mesh cache:",h)),c&&u.push(c),self.postMessage({scene:e,data:l,image:c},u)}catch(r){self.postMessage({scene:e,error:String(r)})}};})();
