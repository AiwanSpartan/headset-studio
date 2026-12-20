"use strict";(()=>{self.document={createElement:()=>new OffscreenCanvas(1,1),createElementNS:()=>new OffscreenCanvas(1,1)};var Wd=0,ru=1,Xd=2;var no=1,qd=2,Qs=3,di=0,Sn=1,Ot=2,hs=0,er=1,io=2,ou=3,au=4,Yd=5;var ds=100,Zd=101,$d=102,Jd=103,Kd=104,jd=200,Qd=201,e0=202,t0=203,cu=204,lu=205,n0=206,i0=207,s0=208,r0=209,o0=210,a0=211,c0=212,l0=213,u0=214,da=0,fa=1,pa=2,ks=3,ma=4,ga=5,xa=6,ya=7,qa=0,h0=1,d0=2,fi=0,uu=1,hu=2,du=3,so=4,fu=5,pu=6,mu=7;var gu=300,fs=301,tr=302,Ya=303,Za=304,qn=1e3,ui=1001,Ma=1002,Mn=1003,f0=1004;var ro=1005;var Ln=1006,$a=1007;var Ti=1008;var Hn=1009,xu=1010,yu=1011,nr=1012,Ja=1013,oi=1014,Jn=1015,ai=1016,Ka=1017,ja=1018,ps=1020,Mu=35902,_u=35899,Eu=1021,vu=1022,ci=1023,Si=1026,Ri=1027,Qa=1028,ec=1029,Vi=1030,tc=1031;var nc=1033,oo=33776,ao=33777,co=33778,lo=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,cc=37492,lc=37496,uc=37488,hc=37489,uo=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,yc=37813,Mc=37814,_c=37815,Ec=37816,vc=37817,bc=37818,Sc=37819,wc=37820,Tc=37821,Rc=36492,Ac=36494,Cc=36495,Pc=36283,Ic=36284,ho=36285,Lc=36286;var Ar=2300,_a=2301,ua=2302,Yl=2303,Zl=2400,$l=2401,Jl=2402;var p0=3200;var fo=0,m0=1,Kn="",Nt="srgb",Cr="srgb-linear",Pr="linear",Gt="srgb";var ha=7680;var g0=519,x0=512,y0=513,M0=514,bu=515,_0=516,E0=517,Su=518,wu=519,v0=35044;var Tu="300 es",Xn=2e3,Ws=2001;function Bm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=Ir("canvas");return i.style.display="block",i}var dd={},Xs=null;function Ru(...i){let e="THREE."+i.shift();Xs?Xs("log",e,...i):console.log(e,...i)}function S0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=S0(i);let e="THREE."+i.shift();if(Xs)Xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=S0(i);let e="THREE."+i.shift();if(Xs)Xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function is(...i){let e=i.join(" ");e in dd||(dd[e]=!0,et(...i))}function w0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var T0={[da]:da,[pa]:xa,[ma]:ma,[ks]:ga,[fa]:fa,[xa]:pa,[ya]:ya,[ga]:ks},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,Sr=Math.PI/180,ss=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Au(i,e){return(i%e+e)%e}function Om(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gm(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function zm(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function Vm(i,e=1){return e-Math.abs(Au(i,e*2)-e)}function km(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qm(i,e){return i+Math.random()*(e-i)}function Ym(i){return i*(.5-Math.random())}function Zm(i){i!==void 0&&(fd=i);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $m(i){return i*Sr}function Jm(i){return i*ss}function Km(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function R0(i,e){if(e.constructor===Float32Array)return i;let t=Pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function A0(i,e){if(e.constructor===Float32Array)return i;let t=Pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Iu={DEG2RAD:Sr,RAD2DEG:ss,generateUUID:ms,clamp:mt,euclideanModulo:Au,mapLinear:Om,inverseLerp:Gm,lerp:wr,damp:zm,pingpong:Vm,smoothstep:km,smootherstep:Wm,randInt:Xm,randFloat:qm,randFloatSpread:Ym,seededRandom:Zm,degToRad:$m,radToDeg:Jm,isPowerOfTwo:Km,ceilPowerOfTwo:jm,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:Qm,normalize:A0,denormalize:R0},Bu=class Bu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bu.prototype.isVector2=!0;var re=Bu,Pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);g=Math.sin(g*y)/E,a=Math.sin(a*y)/E,c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fu=class Fu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fu.prototype.isVector3=!0;var V=Fu,Sl=new V,pd=new Pt,Ou=class Ou{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],E=s[4],_=s[7],b=s[2],v=s[5],M=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*m+a*E+c*v,r[6]=o*g+a*_+c*M,r[1]=l*x+u*y+h*b,r[4]=l*m+u*E+h*v,r[7]=l*g+u*_+h*M,r[2]=f*x+d*y+p*b,r[5]=f*m+d*E+p*v,r[8]=f*g+d*_+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(e,t)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;var rt=Ou,wl=new rt,md=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var At=eg();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Ir("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tl(s[o].image)):r.push(Tl(s[o]))}else r=Tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var ng=0,Rl=new V,Dn=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=Ln,o=Ti,a=ci,c=Hn,l=i.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ms(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=gu;Dn.DEFAULT_ANISOTROPY=1;var Gu=class Gu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,_=(d+1)/2,b=(g+1)/2,v=(u+f)/4,M=(h+x)/4,S=(p+m)/4;return E>_&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=M/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=M/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gu.prototype.isVector4=!0;var $t=Gu,va=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xa=class Xa{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ig,e,sg)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Pi.crossVectors(n,Un),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Pi.crossVectors(n,Un)),Pi.normalize(),zo.crossVectors(Un,Pi),s[0]=Pi.x,s[4]=zo.x,s[8]=Un.x,s[1]=Pi.y,s[5]=zo.y,s[9]=Un.y,s[2]=Pi.z,s[6]=zo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],E=n[7],_=n[11],b=n[15],v=s[0],M=s[4],S=s[8],R=s[12],T=s[1],C=s[5],I=s[9],A=s[13],w=s[2],P=s[6],H=s[10],N=s[14],F=s[3],L=s[7],B=s[11],G=s[15];return r[0]=o*v+a*T+c*w+l*F,r[4]=o*M+a*C+c*P+l*L,r[8]=o*S+a*I+c*H+l*B,r[12]=o*R+a*A+c*N+l*G,r[1]=u*v+h*T+f*w+d*F,r[5]=u*M+h*C+f*P+d*L,r[9]=u*S+h*I+f*H+d*B,r[13]=u*R+h*A+f*N+d*G,r[2]=p*v+x*T+m*w+g*F,r[6]=p*M+x*C+m*P+g*L,r[10]=p*S+x*I+m*H+g*B,r[14]=p*R+x*A+m*N+g*G,r[3]=y*v+E*T+_*w+b*F,r[7]=y*M+E*C+_*P+b*L,r[11]=y*S+E*I+_*H+b*B,r[15]=y*R+E*A+_*N+b*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=c*d-l*f,E=a*d-l*h,_=a*f-c*h,b=o*d-l*u,v=o*f-c*u,M=o*h-a*u;return t*(x*y-m*E+g*_)-n*(p*y-m*b+g*v)+s*(p*E-x*b+g*M)-r*(p*_-x*v+m*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-n*o,E=t*c-s*o,_=t*l-r*o,b=n*c-s*a,v=n*l-r*a,M=s*l-r*c,S=u*x-h*p,R=u*m-f*p,T=u*g-d*p,C=h*m-f*x,I=h*g-d*x,A=f*g-d*m,w=y*A-E*I+_*C+b*T-v*R+M*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=(a*A-c*I+l*C)*P,e[1]=(s*I-n*A-r*C)*P,e[2]=(x*M-m*v+g*b)*P,e[3]=(f*v-h*M-d*b)*P,e[4]=(c*T-o*A-l*R)*P,e[5]=(t*A-s*T+r*R)*P,e[6]=(m*_-p*M-g*E)*P,e[7]=(u*M-f*_+d*E)*P,e[8]=(o*I-a*T+l*S)*P,e[9]=(n*T-t*I-r*S)*P,e[10]=(p*v-x*_+g*y)*P,e[11]=(h*_-u*v-d*y)*P,e[12]=(a*R-o*C-c*S)*P,e[13]=(t*C-n*R+s*S)*P,e[14]=(x*E-p*b-m*y)*P,e[15]=(u*b-h*E+f*y)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,y=c*l,E=c*u,_=c*h,b=n.x,v=n.y,M=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+_)*b,s[2]=(p-E)*b,s[3]=0,s[4]=(d-_)*v,s[5]=(1-(f+g))*v,s[6]=(m+y)*v,s[7]=0,s[8]=(p+E)*M,s[9]=(m-y)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),c=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);let l=1/o,u=1/a,h=1/c;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Xn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ws)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Xn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ws)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xa.prototype.isMatrix4=!0;var je=Xa,Cs=new V,ni=new je,ig=new V(0,0,0),sg=new V(1,1,1),Pi=new V,zo=new V,Un=new V,xd=new je,yd=new Pt,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rg=0,Md=new V,Ps=new Pt,yi=new je,Vo=new V,xr=new V,og=new V,ag=new Pt,_d=new V(1,0,0),Ed=new V(0,1,0),vd=new V(0,0,1),bd={type:"added"},cg={type:"removed"},Is={type:"childadded",child:null},Al={type:"childremoved",child:null},en=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new bn,n=new Pt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new rt}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(xr,Vo,this.up):yi.lookAt(Vo,xr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(yi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bd),Is.child=e,this.dispatchEvent(Is),Is.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bd),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new V(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var q=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new q,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new q,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new q,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new q;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},C0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Cl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var j=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Au(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cl(o,r,e+1/3),this.g=Cl(o,r,e),this.b=Cl(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=C0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return At.workingToColorSpace(An.copy(this),e),Math.round(mt(An.r*255,0,255))*65536+Math.round(mt(An.g*255,0,255))*256+Math.round(mt(An.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Nt){At.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(ko);let n=wr(Ii.h,ko.h,t),s=wr(Ii.s,ko.s,t),r=wr(Ii.l,ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new j;j.NAMES=C0;var rs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new V,Mi=new V,Pl=new V,_i=new V,Ls=new V,Ds=new V,Sd=new V,Il=new V,Ll=new V,Dl=new V,Hl=new $t,Nl=new $t,Ul=new $t,Ni=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Mi.subVectors(n,t),Pl.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Mi),c=ii.dot(Pl),l=Mi.dot(Mi),u=Mi.dot(Pl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Hl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hl,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Ul,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Mi.subVectors(e,t),ii.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ii.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),Il.subVectors(e,n);let c=Ls.dot(Il),l=Ds.dot(Il);if(c<=0&&l<=0)return t.copy(n);Ll.subVectors(e,s);let u=Ls.dot(Ll),h=Ds.dot(Ll);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Ls,o);Dl.subVectors(e,r);let d=Ls.dot(Dl),p=Ds.dot(Dl);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ds,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Sd.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Sd,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),Xo.subVectors(this.max,yr),Hs.subVectors(e.a,yr),Ns.subVectors(e.b,yr),Us.subVectors(e.c,yr),Li.subVectors(Ns,Hs),Di.subVectors(Us,Ns),ji.subVectors(Hs,Us);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return!Bl(t,Hs,Ns,Us,Xo)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,Hs,Ns,Us,Xo))?!1:(qo.crossVectors(Li,Di),t=[qo.x,qo.y,qo.z],Bl(t,Hs,Ns,Us,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new V,new V,new V,new V,new V,new V,new V,new V],si=new V,Wo=new Yn,Hs=new V,Ns=new V,Us=new V,Li=new V,Di=new V,ji=new V,yr=new V,Xo=new V,qo=new V,Qi=new V;function Bl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var dn=new V,Yo=new re,ug=0,cn=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=v0,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?Pu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):R0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):A0(e,this.array)}};var Hr=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},hg=new Yn,Mr=new V,Fl=new V,Ui=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Fl)),this.expandByPoint(Mr.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dg=0,Wn=new je,Ol=new en,Bs=new V,Bn=new Yn,_r=new Yn,yn=new V,zt=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bm(e)?Nr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Bn.min,_r.min),Bn.expandByPoint(yn),yn.addVectors(Bn.max,_r.max),Bn.expandByPoint(yn)):(Bn.expandByPoint(_r.min),Bn.expandByPoint(_r.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yn.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),yn.add(Bs)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new V,c[R]=new V;let u=new V,h=new V,f=new V,d=new re,p=new re,x=new re,m=new V,g=new V;function y(R,T,C){l[R]=l[T]=l[C]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(m),a[T].add(m),a[C].add(m),c[R].add(g),c[T].add(g),c[C].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,T=E.length;R<T;++R){let C=E[R],I=C.start,A=C.count;for(let w=I,P=I+A;w<P;w+=3)y(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let _=new V,b=new V,v=new V,M=new V;function S(R){v.fromBufferAttribute(s,R),M.copy(v);let T=a[R];_.copy(T),_.sub(v.multiplyScalar(v.dot(T))).normalize(),b.crossVectors(M,T);let I=b.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,T=n.count;R<T;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new cn(f,u,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new V,fg=new V,pg=new rt,ri=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gl.subVectors(n,t).cross(fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pg.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mg=0,Ct=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=er,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=lu,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new j().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=new V,zl=new V,Zo=new V,$o=new V,Sa=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zl.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),$o.copy(this.origin).sub(zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zo),a=$o.dot(this.direction),c=-$o.dot(Zo),l=$o.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zl).addScaledVector(Zo,f),d}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,E=n.z-o.z,_=Math.abs(c),b=Math.abs(l),v=Math.abs(u),M,S,R,T,C,I,A,w,P,H,N,F;if(_>=b&&_>=v?(R=c,I=h,P=p,F=g,c>=0?(M=l,S=u,T=f,C=d,A=x,w=m,H=y,N=E):(M=u,S=l,T=d,C=f,A=m,w=x,H=E,N=y)):b>=v?(R=l,I=f,P=x,F=y,l>=0?(M=u,S=c,T=d,C=h,A=m,w=p,H=E,N=g):(M=c,S=u,T=h,C=d,A=p,w=m,H=g,N=E)):(R=u,I=d,P=m,F=E,u>=0?(M=c,S=l,T=h,C=f,A=p,w=x,H=g,N=y):(M=l,S=c,T=f,C=h,A=x,w=p,H=y,N=g)),R===0)return null;let L=M/R,B=S/R,G=1/R,Y=T-L*I,ee=C-B*I,$=A-L*P,te=w-B*P,ne=H-L*F,fe=N-B*F,de=ne*te-fe*$,Ue=Y*fe-ee*ne,xt=$*ee-te*Y;if(s){if(de<0||Ue<0||xt<0)return null}else if((de<0||Ue<0||xt<0)&&(de>0||Ue>0||xt>0))return null;let Qe=de+Ue+xt;if(Qe===0)return null;let yt=G*(de*I+Ue*P+xt*F);return(Qe>0?yt<0:yt>0)?null:this.at(yt/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends Ct{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wd=new je,es=new Sa,Jo=new Ui,Td=new V,Ko=new V,jo=new V,Qo=new V,Vl=new V,ea=new V,Rd=new V,ta=new V,O=class extends en{constructor(e=new zt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Vl.fromBufferAttribute(h,e),o?ea.addScaledVector(Vl,u):ea.addScaledVector(Vl.sub(t),u))}t.add(ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Jo.containsPoint(es.origin)===!1&&(es.intersectSphere(Jo,Td)===null||es.origin.distanceToSquared(Td)>(e.far-e.near)**2))&&(wd.copy(r).invert(),es.copy(e.ray).applyMatrix4(wd),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=E;_<b;_+=3){let v=a.getX(_),M=a.getX(_+1),S=a.getX(_+2);s=na(this,g,e,n,l,u,h,v,M,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),E=a.getX(m+1),_=a.getX(m+2);s=na(this,o,e,n,l,u,h,y,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=E;_<b;_+=3){let v=_,M=_+1,S=_+2;s=na(this,g,e,n,l,u,h,v,M,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,E=m+1,_=m+2;s=na(this,o,e,n,l,u,h,y,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gg(i,e,t,n,s,r,o,a){let c;if(e.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===di,a),c===null)return null;ta.copy(a),ta.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:i}}function na(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ko),i.getVertexPosition(c,jo),i.getVertexPosition(l,Qo);let u=gg(i,e,t,n,Ko,jo,Qo,Rd);if(u){let h=new V;Ni.getBarycoord(Rd,Ko,jo,Qo,h),s&&(u.uv=Ni.getInterpolatedAttribute(s,a,c,l,h,new re)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,a,c,l,h,new re)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};Ni.getNormal(Ko,jo,Qo,f.normal),u.face=f,u.barycoord=h}return u}var Ur=class extends Dn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Mn,u=Mn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new je,Ad=new je,ia=[],Cd=new Yn,xg=new je,Er=new O,vr=new Ui,Fr=class extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Cd.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),vr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Ad.multiplyMatrices(n,Fs),Er.matrixWorld=Ad,Er.raycast(e,ia);for(let o=0,a=ia.length;o<a;o++){let c=ia[o];c.instanceId=r,c.object=this,t.push(c)}ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Qa,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new Ui,yg=new re(.5,.5),sa=new V,Bi=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],E=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,g-p,b-y).normalize(),s[1].setComponents(l+o,d+u,g+p,b+y).normalize(),s[2].setComponents(l+a,d+h,g+x,b+E).normalize(),s[3].setComponents(l-a,d-h,g-x,b-E).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,g-m,b-_).normalize();else if(s[4].setComponents(l-c,d-f,g-m,b-_).normalize(),t===Xn)s[5].setComponents(l+c,d+f,g+m,b+_).normalize();else if(t===Ws)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=yg.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new je,wa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Or=class extends Dn{constructor(e=[],t=fs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},on=class extends Dn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends Dn{constructor(e,t,n=oi,s,r,o,a=Mn,c=Mn,l,u=Si,h=1){if(u!==Si&&u!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gr=class extends wi{constructor(e,t=oi,n=fs,s,r,o=Mn,a=Mn,c,l=Si){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qt=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function p(x,m,g,y,E,_,b,v,M,S,R){let T=_/M,C=b/S,I=_/2,A=b/2,w=v/2,P=M+1,H=S+1,N=0,F=0,L=new V;for(let B=0;B<H;B++){let G=B*C-A;for(let Y=0;Y<P;Y++){let ee=Y*T-I;L[x]=ee*y,L[m]=G*E,L[g]=w,l.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[g]=v>0?1:-1,u.push(L.x,L.y,L.z),h.push(Y/M),h.push(1-B/S),N+=1}}for(let B=0;B<S;B++)for(let G=0;G<M;G++){let Y=f+G+P*B,ee=f+G+P*(B+1),$=f+(G+1)+P*(B+1),te=f+(G+1)+P*B;c.push(Y,ee,te),c.push(ee,$,te),F+=6}a.addGroup(d,F,R),d+=F,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Dt=class i extends zt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,x=s+1,m=new V,g=new V;for(let y=0;y<=p;y++){let E=0,_=0,b=0,v=0;if(y<=n){let R=y/n,T=R*Math.PI/2;_=-u-e*Math.cos(T),b=e*Math.sin(T),v=-e*Math.cos(T),E=R*h}else if(y<=n+r){let R=(y-n)/r;_=-u+R*t,b=e,v=0,E=h+R*f}else{let R=(y-n-r)/n,T=R*Math.PI/2;_=u+e*Math.sin(T),b=e*Math.cos(T),v=e*Math.sin(T),E=h+f+R*h}let M=Math.max(0,Math.min(1,E/d)),S=0;y===0?S=.5/s:y===p&&(S=-.5/s);for(let R=0;R<=s;R++){let T=R/s,C=T*Math.PI*2,I=Math.sin(C),A=Math.cos(C);g.x=-b*A,g.y=_,g.z=b*I,a.push(g.x,g.y,g.z),m.set(-b*A,v,b*I),m.normalize(),c.push(m.x,m.y,m.z),l.push(T+S,M)}if(y>0){let R=(y-1)*x;for(let T=0;T<s;T++){let C=R+T,I=R+T+1,A=y*x+T,w=y*x+T+1;o.push(C,I,A),o.push(I,w,A)}}}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_t=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,u=new re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},he=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function y(){let _=new V,b=new V,v=0,M=(t-e)/n;for(let S=0;S<=r;S++){let R=[],T=S/r,C=T*(t-e)+e;for(let I=0;I<=s;I++){let A=I/s,w=A*c+a,P=Math.sin(w),H=Math.cos(w);b.x=C*P,b.y=-T*n+m,b.z=C*H,h.push(b.x,b.y,b.z),_.set(P,M,H).normalize(),f.push(_.x,_.y,_.z),d.push(A,1-T),R.push(p++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let T=x[R][S],C=x[R+1][S],I=x[R+1][S+1],A=x[R][S+1];(e>0||R!==0)&&(u.push(T,C,A),v+=3),(t>0||R!==r-1)&&(u.push(C,I,A),v+=3)}l.addGroup(g,v,0),g+=v}function E(_){let b=p,v=new re,M=new V,S=0,R=_===!0?e:t,T=_===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let w=I/s*c+a,P=Math.cos(w),H=Math.sin(w);M.x=R*H,M.y=m*T,M.z=R*P,h.push(M.x,M.y,M.z),f.push(0,T,0),v.x=P*.5+.5,v.y=H*.5*T+.5,d.push(v.x,v.y),p++}for(let I=0;I<s;I++){let A=b+I,w=C+I;_===!0?u.push(w,w+1,A):u.push(w+1,w,A),S+=3}l.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new re:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,c=new je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},os=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends os{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Id=new V,Ld=new V,kl=new Lu,Wl=new Lu,Xl=new Lu,Cn=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ld.subVectors(s[0],s[1]).add(s[0]),l=Ld);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Id.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),kl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,m),Wl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,m),Xl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Wl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Xl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(kl.calc(c),Wl.calc(c),Xl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Mg(i,e){let t=1-i;return t*t*e}function _g(i,e){return 2*(1-i)*i*e}function Eg(i,e){return i*i*e}function Tr(i,e,t,n){return Mg(i,e)+_g(i,t)+Eg(i,n)}function vg(i,e){let t=1-i;return t*t*t*e}function bg(i,e){let t=1-i;return 3*t*t*i*e}function Sg(i,e){return 3*(1-i)*i*i*e}function wg(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return vg(i,e)+bg(i,t)+Sg(i,n)+wg(i,s)}var Vr=class extends On{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends On{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kr=class extends On{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends On{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends On{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends On{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Dd(a,c.x,l.x,u.x,h.x),Dd(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Cn,CubicBezierCurve:Vr,CubicBezierCurve3:Ra,EllipseCurve:os,LineCurve:kr,LineCurve3:Aa,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:Xr,SplineCurve:qr}),Pa=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},as=class extends Pa{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Vr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new os(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fi=class extends as{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new as().fromJSON(s))}return this}};function Tg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=P0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ig(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Yr(r,o,t,a,c,l,0),o}function P0(i,e,t,n,s){let r;if(s===Vg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hd(o/n|0,i[o],i[o+1],r);return r&&Zs(r,r.next)&&($r(r),r=r.next),r}function cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zs(t,t.next)||sn(t.prev,t,t.next)===0)){if($r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ug(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Ag(i,n,s,r):Rg(i)){e.push(c.i,i.i,l.i),$r(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Cg(cs(i),e),Yr(i,e,t,n,s,r,2)):o===2&&Pg(i,e,t,n,s,r):Yr(cs(i),e,t,n,s,r,1);break}}}function Rg(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&br(s,a,r,c,o,l,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ag(i,e,t,n){let s=i.prev,r=i,o=i.next;if(sn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),g=Kl(d,p,e,t,n),y=Kl(x,m,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=g&&_&&_.z<=y;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&br(a,u,c,h,l,f,E.x,E.y)&&sn(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&br(a,u,c,h,l,f,_.x,_.y)&&sn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&br(a,u,c,h,l,f,E.x,E.y)&&sn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&br(a,u,c,h,l,f,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zs(n,s)&&L0(n,t,t.next,s)&&Zr(n,s)&&Zr(s,n)&&(e.push(n.i,t.i,s.i),$r(t),$r(t.next),t=i=s),t=t.next}while(t!==i);return cs(t)}function Pg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Og(o,a)){let c=D0(o,a);o=cs(o,o.next),c=cs(c,c.next),Yr(o,e,t,n,s,r,0),Yr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ig(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=P0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Fg(l))}s.sort(Lg);for(let r=0;r<s.length;r++)t=Dg(s[r],t);return t}function Lg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Dg(i,e){let t=Hg(i,e);if(!t)return e;let n=D0(t,i);return cs(n,n.next),cs(t,t.next)}function Hg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Zs(i,t))return t;do{if(Zs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&I0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Zr(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Ng(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Ng(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function Ug(i,e,t,n){let s=i;do s.z===0&&(s.z=Kl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bg(s)}function Bg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Kl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function I0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function br(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&I0(i,e,t,n,s,r,o,a)}function Og(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gg(i,e)&&(Zr(i,e)&&Zr(e,i)&&zg(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Zs(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zs(i,e){return i.x===e.x&&i.y===e.y}function L0(i,e,t,n){let s=oa(sn(i,e,t)),r=oa(sn(i,e,n)),o=oa(sn(t,n,i)),a=oa(sn(t,n,e));return!!(s!==r&&o!==a||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||o===0&&ra(t,i,n)||a===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function Gg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&L0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zr(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function zg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function D0(i,e){let t=jl(i.i,i.x,i.y),n=jl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hd(i,e,t,n){let s=jl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ql=class{static triangulate(e,t,n=2){return Tg(e,t,n)}},ns=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nd(e),Ud(n,e);let o=e.length;t.forEach(Nd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ud(n,t[c]);let a=Ql.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Nd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ls=class i extends zt{constructor(e=new Fi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:kg,E,_=!1,b,v,M,S;if(g){E=g.getSpacedPoints(u),_=!0,f=!1;let ue=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(u,ue),v=new V,M=new V,S=new V}f||(m=0,d=0,p=0,x=0);let R=a.extractPoints(l),T=R.shape,C=R.holes;if(!ns.isClockWise(T)){T=T.reverse();for(let ue=0,be=C.length;ue<be;ue++){let _e=C[ue];ns.isClockWise(_e)&&(C[ue]=_e.reverse())}}function A(ue){let _e=10000000000000001e-36,Be=ue[0];for(let Pe=1;Pe<=ue.length;Pe++){let lt=Pe%ue.length,Xe=ue[lt],bt=Xe.x-Be.x,wt=Xe.y-Be.y,Ht=bt*bt+wt*wt,X=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Be.x),Math.abs(Be.y)),un=_e*X*X;if(Ht<=un){ue.splice(lt,1),Pe--;continue}Be=Xe}}A(T),C.forEach(A);let w=C.length,P=T;for(let ue=0;ue<w;ue++){let be=C[ue];T=T.concat(be)}function H(ue,be,_e){return be||nt("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(be,_e)}let N=T.length;function F(ue,be,_e){let Be,Pe,lt,Xe=ue.x-be.x,bt=ue.y-be.y,wt=_e.x-ue.x,Ht=_e.y-ue.y,X=Xe*Xe+bt*bt,un=Xe*Ht-bt*wt;if(Math.abs(un)>Number.EPSILON){let Mt=Math.sqrt(X),qt=Math.sqrt(wt*wt+Ht*Ht),Re=be.x-bt/Mt,rn=be.y+Xe/Mt,Je=_e.x-Ht/qt,st=_e.y+wt/qt,z=((Je-Re)*Ht-(st-rn)*wt)/(Xe*Ht-bt*wt);Be=Re+Xe*z-ue.x,Pe=rn+bt*z-ue.y;let D=Be*Be+Pe*Pe;if(D<=2)return new re(Be,Pe);lt=Math.sqrt(D/2)}else{let Mt=!1;Xe>Number.EPSILON?wt>Number.EPSILON&&(Mt=!0):Xe<-Number.EPSILON?wt<-Number.EPSILON&&(Mt=!0):Math.sign(bt)===Math.sign(Ht)&&(Mt=!0),Mt?(Be=-bt,Pe=Xe,lt=Math.sqrt(X)):(Be=Xe,Pe=bt,lt=Math.sqrt(X/2))}return new re(Be/lt,Pe/lt)}let L=[];for(let ue=0,be=P.length,_e=be-1,Be=ue+1;ue<be;ue++,_e++,Be++)_e===be&&(_e=0),Be===be&&(Be=0),L[ue]=F(P[ue],P[_e],P[Be]);let B=[],G,Y=L.concat();for(let ue=0,be=w;ue<be;ue++){let _e=C[ue];G=[];for(let Be=0,Pe=_e.length,lt=Pe-1,Xe=Be+1;Be<Pe;Be++,lt++,Xe++)lt===Pe&&(lt=0),Xe===Pe&&(Xe=0),G[Be]=F(_e[Be],_e[lt],_e[Xe]);B.push(G),Y=Y.concat(G)}let ee;if(m===0)ee=ns.triangulateShape(P,C);else{let ue=[],be=[];for(let _e=0;_e<m;_e++){let Be=_e/m,Pe=d*Math.cos(Be*Math.PI/2),lt=p*Math.sin(Be*Math.PI/2)+x;for(let Xe=0,bt=P.length;Xe<bt;Xe++){let wt=H(P[Xe],L[Xe],lt);Ue(wt.x,wt.y,-Pe),Be===0&&ue.push(wt)}for(let Xe=0,bt=w;Xe<bt;Xe++){let wt=C[Xe];G=B[Xe];let Ht=[];for(let X=0,un=wt.length;X<un;X++){let Mt=H(wt[X],G[X],lt);Ue(Mt.x,Mt.y,-Pe),Be===0&&Ht.push(Mt)}Be===0&&be.push(Ht)}}ee=ns.triangulateShape(ue,be)}let $=ee.length,te=p+x;for(let ue=0;ue<N;ue++){let be=f?H(T[ue],Y[ue],te):T[ue];_?(M.copy(b.normals[0]).multiplyScalar(be.x),v.copy(b.binormals[0]).multiplyScalar(be.y),S.copy(E[0]).add(M).add(v),Ue(S.x,S.y,S.z)):Ue(be.x,be.y,0)}for(let ue=1;ue<=u;ue++)for(let be=0;be<N;be++){let _e=f?H(T[be],Y[be],te):T[be];_?(M.copy(b.normals[ue]).multiplyScalar(_e.x),v.copy(b.binormals[ue]).multiplyScalar(_e.y),S.copy(E[ue]).add(M).add(v),Ue(S.x,S.y,S.z)):Ue(_e.x,_e.y,h/u*ue)}for(let ue=m-1;ue>=0;ue--){let be=ue/m,_e=d*Math.cos(be*Math.PI/2),Be=p*Math.sin(be*Math.PI/2)+x;for(let Pe=0,lt=P.length;Pe<lt;Pe++){let Xe=H(P[Pe],L[Pe],Be);Ue(Xe.x,Xe.y,h+_e)}for(let Pe=0,lt=C.length;Pe<lt;Pe++){let Xe=C[Pe];G=B[Pe];for(let bt=0,wt=Xe.length;bt<wt;bt++){let Ht=H(Xe[bt],G[bt],Be);_?Ue(Ht.x,Ht.y+E[u-1].y,E[u-1].x+_e):Ue(Ht.x,Ht.y,h+_e)}}}ne(),fe();function ne(){let ue=s.length/3;if(f){let be=0,_e=N*be;for(let Be=0;Be<$;Be++){let Pe=ee[Be];xt(Pe[2]+_e,Pe[1]+_e,Pe[0]+_e)}be=u+m*2,_e=N*be;for(let Be=0;Be<$;Be++){let Pe=ee[Be];xt(Pe[0]+_e,Pe[1]+_e,Pe[2]+_e)}}else{for(let be=0;be<$;be++){let _e=ee[be];xt(_e[2],_e[1],_e[0])}for(let be=0;be<$;be++){let _e=ee[be];xt(_e[0]+N*u,_e[1]+N*u,_e[2]+N*u)}}n.addGroup(ue,s.length/3-ue,0)}function fe(){let ue=s.length/3,be=0;de(P,be),be+=P.length;for(let _e=0,Be=C.length;_e<Be;_e++){let Pe=C[_e];de(Pe,be),be+=Pe.length}n.addGroup(ue,s.length/3-ue,1)}function de(ue,be){let _e=ue.length;for(;--_e>=0;){let Be=_e,Pe=_e-1;Pe<0&&(Pe=ue.length-1);for(let lt=0,Xe=u+m*2;lt<Xe;lt++){let bt=N*lt,wt=N*(lt+1),Ht=be+Be+bt,X=be+Pe+bt,un=be+Pe+wt,Mt=be+Be+wt;Qe(Ht,X,un,Mt)}}}function Ue(ue,be,_e){c.push(ue),c.push(be),c.push(_e)}function xt(ue,be,_e){yt(ue),yt(be),yt(_e);let Be=s.length/3,Pe=y.generateTopUV(n,s,Be-3,Be-2,Be-1);vt(Pe[0]),vt(Pe[1]),vt(Pe[2])}function Qe(ue,be,_e,Be){yt(ue),yt(be),yt(Be),yt(be),yt(_e),yt(Be);let Pe=s.length/3,lt=y.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);vt(lt[0]),vt(lt[1]),vt(lt[3]),vt(lt[1]),vt(lt[2]),vt(lt[3])}function yt(ue){s.push(c[ue*3+0]),s.push(c[ue*3+1]),s.push(c[ue*3+2])}function vt(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,e.options)}},kg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new re(r,o),new re(a,c),new re(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new re(o,1-c),new re(l,1-h),new re(f,1-p),new re(x,1-g)]:[new re(a,1-c),new re(u,1-h),new re(d,1-p),new re(m,1-g)]}};function Wg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ut=class i extends zt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new V,f=new re,d=new V,p=new V,x=new V,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let E=n+y*u*s,_=Math.sin(E),b=Math.cos(E);for(let v=0;v<=e.length-1;v++){h.x=e[v].x*_,h.y=e[v].y,h.z=e[v].x*b,o.push(h.x,h.y,h.z),f.x=y/t,f.y=v/(e.length-1),a.push(f.x,f.y);let M=c[3*v+0]*_,S=c[3*v+1],R=c[3*v+0]*b;l.push(M,S,R)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let _=E+y*e.length,b=_,v=_+e.length,M=_+e.length+1,S=_+1;r.push(b,v,S),r.push(M,S,v)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gn=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let E=0;E<l;E++){let _=E*h-r;p.push(_,-y,0),x.push(0,0,1),m.push(E/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let E=y+l*g,_=y+l*(g+1),b=y+1+l*(g+1),v=y+1+l*g;d.push(E,_,v),d.push(_,b,v)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ft=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new V,f=new V,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],E=g/n,_=o+E*a,b=e*Math.cos(_),v=Math.sqrt(e*e-b*b),M=0;g===0&&o===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let S=0;S<=t;S++){let R=S/t,T=s+R*r;h.x=-v*Math.cos(T),h.y=b,h.z=v*Math.sin(T),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(R+M,1-E),y.push(l++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let E=u[g][y+1],_=u[g][y],b=u[g+1][y],v=u[g+1][y+1];(g!==0||o>0)&&d.push(E,_,v),(g!==n-1||c<Math.PI)&&d.push(_,b,v)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kt=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new V,d=new V,p=new V;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,_=(s+1)*x+m;c.push(g,y,_),c.push(y,E,_)}this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Zn=class i extends zt{constructor(e=new Xr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new re,u=new V,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),y(),g()}function m(E){u=e.getPointAt(E/t,u);let _=o.normals[E],b=o.binormals[E];for(let v=0;v<=s;v++){let M=v/s*Math.PI*2,S=Math.sin(M),R=-Math.cos(M);c.x=R*_.x+S*b.x,c.y=R*_.y+S*b.y,c.z=R*_.z+S*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=t;E++)for(let _=1;_<=s;_++){let b=(s+1)*(E-1)+(_-1),v=(s+1)*E+(_-1),M=(s+1)*E+_,S=(s+1)*(E-1)+_;p.push(b,v,S),p.push(v,M,S)}}function y(){for(let E=0;E<=t;E++)for(let _=0;_<=s;_++)l.x=E/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bd(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=gs(i[t]);for(let s in n)e[s]=n[s]}return e}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Du(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var H0={clone:gs,merge:Pn},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Ct{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new j().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ia=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends Ct{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xe=class extends ge{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new j(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new j(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new j(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jr=class extends Ct{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},La=class extends Ct{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends Ct{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $l:r=e,a=2*t-n;break;case Jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:o=e,c=2*n-t;break;case Jl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,E=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+y*o[l+b]+E*o[c+b]+_*o[h+b];return r}},Na=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Ua=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ba=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[l+p],m=o[c+p],g=d*f+p*2,y=h[g],E=h[g+1],_=e*f+p*2,b=u[_],v=u[_+1],M=$g(n,t,y,b,s);r[p]=N0(M,x,E,v,m)}return r}};function N0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $g(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=N0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Zg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),aa(e.settings)&&(n.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break;case Yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;aa(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;aa(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){nt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Fm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=_a;var Gi=class extends zn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ar;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var Oa=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="number";var Ga=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Pt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Kr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends zn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ar;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="vector";var Va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new Va,ka=class{constructor(e){this.manager=e!==void 0?e:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new j(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},jr=class extends us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ql=new je,Gd=new V,zd=new V,$s=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ca=new V,la=new Pt,li=new V,Qr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ca,la,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,la,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ca,la,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,la,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new V,Vd=new re,kd=new re,vn=class extends Qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,kd),t.subVectors(kd,Vd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends $s{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Js=class extends us{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tu=class extends $s{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},eo=class extends us{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},to=class extends Qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends $s{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gs=-90,zs=1,js=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Gs,zs,e,t);s.layers=this.layers,this.add(s);let r=new vn(Gs,zs,e,t);r.layers=this.layers,this.add(r);let o=new vn(Gs,zs,e,t);o.layers=this.layers,this.add(o);let a=new vn(Gs,zs,e,t);a.layers=this.layers,this.add(a);let c=new vn(Gs,zs,e,t);c.layers=this.layers,this.add(c);let l=new vn(Gs,zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wa=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",Jg=new RegExp("["+Hu+"]","g"),Nu="[^"+Hu+"]",Kg="[^"+Hu.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Qg=/(WCOD+)?/.source.replace("WCOD",Kg),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),nx=new RegExp("^"+jg+Qg+ex+tx+"$"),ix=["material","materials","bones","map"],iu=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=iu;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cw=new Float32Array(1);var zu=class zu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zu.prototype.isMatrix2=!0;var su=zu;function Uu(i,e,t,n){let s=sx(n);switch(t){case Eu:return i*e;case Qa:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case Vi:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case vu:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case cc:case uc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:case uo:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ho:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sx(i){switch(i){case Hn:case xu:return{byteLength:1,components:1};case nr:case yu:case ai:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case oi:case Ja:case Jn:return{byteLength:4,components:1};case Mu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ox(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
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
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Px=`#define PI 3.141592653589793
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
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`uniform sampler2D dfgLUT;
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
}`,r1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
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
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform float backgroundBlurriness;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,My=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Ay=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Hy=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,By=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:ax,alphahash_pars_fragment:cx,alphamap_fragment:lx,alphamap_pars_fragment:ux,alphatest_fragment:hx,alphatest_pars_fragment:dx,aomap_fragment:fx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:xx,beginnormal_vertex:yx,bsdfs:Mx,iridescence_fragment:_x,bumpmap_pars_fragment:Ex,clipping_planes_fragment:vx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:wx,color_fragment:Tx,color_pars_fragment:Rx,color_pars_vertex:Ax,color_vertex:Cx,common:Px,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Lx,displacementmap_vertex:Dx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ux,colorspace_pars_fragment:Bx,envmap_fragment:Fx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Gx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:jx,envmap_vertex:Vx,fog_vertex:kx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:qx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Zx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Jx,lights_pars_begin:Kx,lights_toon_fragment:Qx,lights_toon_pars_fragment:e1,lights_phong_fragment:t1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:o1,lights_fragment_end:a1,lightprobes_pars_fragment:c1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:d1,map_fragment:f1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:y1,morphinstance_vertex:M1,morphcolor_vertex:_1,morphnormal_vertex:E1,morphtarget_pars_vertex:v1,morphtarget_vertex:b1,normal_fragment_begin:S1,normal_fragment_maps:w1,normal_pars_fragment:T1,normal_pars_vertex:R1,normal_vertex:A1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:H1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:B1,dithering_fragment:F1,dithering_pars_fragment:O1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:z1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:k1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:$1,specularmap_fragment:J1,specularmap_pars_fragment:K1,tonemapping_fragment:j1,tonemapping_pars_fragment:Q1,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:oy,background_frag:ay,backgroundCube_vert:cy,backgroundCube_frag:ly,cube_vert:uy,cube_frag:hy,depth_vert:dy,depth_frag:fy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:yy,linedashed_frag:My,meshbasic_vert:_y,meshbasic_frag:Ey,meshlambert_vert:vy,meshlambert_frag:by,meshmatcap_vert:Sy,meshmatcap_frag:wy,meshnormal_vert:Ty,meshnormal_frag:Ry,meshphong_vert:Ay,meshphong_frag:Cy,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Hy,points_frag:Ny,shadow_vert:Uy,shadow_frag:By,sprite_vert:Fy,sprite_frag:Oy},Le={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},mi={basic:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new j(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new j(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Pn([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Pn([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Pn([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Pn([Le.common,Le.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Pn([Le.lights,Le.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};mi.physical={uniforms:Pn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Dc={r:0,b:0,g:0},Gy=new je,of=new rt;of.set(-1,0,0,0,1,0,0,0,1);function zy(i,e,t,n,s,r){let o=new j(0),a=s===!0?0:1,c,l,u=null,h=0,f=null;function d(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let _=y.backgroundBlurriness>0;E=e.get(E,_)}return E}function p(y){let E=!1,_=d(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,E){let _=d(E);_&&_.isCubeTexture?(l===void 0&&(l=new O(new Qt(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:gs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,v,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(of),l.material.toneMapped=At.getTransfer(_.colorSpace)!==Gt,(u!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new O(new Gn(2,2),new $n({name:"BackgroundMaterial",uniforms:gs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=At.getTransfer(_.colorSpace)!==Gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,E){y.getRGB(Dc,Du(i)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,E,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Vy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,I,A,w,P){let H=!1,N=h(C,w,A,I);r!==N&&(r=N,l(r.object)),H=d(C,w,A,P),H&&p(C,w,A,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(C,I,A,w),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,I,A,w){let P=w.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let N=C.isInstancedMesh===!0?C.id:0,F=H[N];F===void 0&&(F={},H[N]=F);let L=F[A.id];L===void 0&&(L={},F[A.id]=L);let B=L[P];return B===void 0&&(B=f(c()),L[P]=B),B}function f(C){let I=[],A=[],w=[];for(let P=0;P<t;P++)I[P]=0,A[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:w,object:C,attributes:{},index:null}}function d(C,I,A,w){let P=r.attributes,H=I.attributes,N=0,F=A.getAttributes();for(let L in F)if(F[L].location>=0){let G=P[L],Y=H[L];if(Y===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),G===void 0||G.attribute!==Y||Y&&G.data!==Y.data)return!0;N++}return r.attributesNum!==N||r.index!==w}function p(C,I,A,w){let P={},H=I.attributes,N=0,F=A.getAttributes();for(let L in F)if(F[L].location>=0){let G=H[L];G===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));let Y={};Y.attribute=G,G&&G.data&&(Y.data=G.data),P[L]=Y,N++}r.attributes=P,r.attributesNum=N,r.index=w}function x(){let C=r.newAttributes;for(let I=0,A=C.length;I<A;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){let A=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;A[C]=1,w[C]===0&&(i.enableVertexAttribArray(C),w[C]=1),P[C]!==I&&(i.vertexAttribDivisor(C,I),P[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let A=0,w=I.length;A<w;A++)I[A]!==C[A]&&(i.disableVertexAttribArray(A),I[A]=0)}function E(C,I,A,w,P,H,N){N===!0?i.vertexAttribIPointer(C,I,A,P,H):i.vertexAttribPointer(C,I,A,w,P,H)}function _(C,I,A,w){x();let P=w.attributes,H=A.getAttributes(),N=I.defaultAttributeValues;for(let F in H){let L=H[F];if(L.location>=0){let B=P[F];if(B===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),B!==void 0){let G=B.normalized,Y=B.itemSize,ee=e.get(B);if(ee===void 0)continue;let $=ee.buffer,te=ee.type,ne=ee.bytesPerElement,fe=te===i.INT||te===i.UNSIGNED_INT||B.gpuType===Ja;if(B.isInterleavedBufferAttribute){let de=B.data,Ue=de.isInterleavedBuffer===!0?de.stride:de.itemSize,xt=B.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Qe=0;Qe<L.locationSize;Qe++)g(L.location+Qe,de.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Qe=0;Qe<L.locationSize;Qe++)m(L.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Qe=0;Qe<L.locationSize;Qe++)E(L.location+Qe,Y/L.locationSize,te,G,Ue*ne,(xt+Y/L.locationSize*Qe)*ne,fe)}else{if(B.isInstancedBufferAttribute){for(let de=0;de<L.locationSize;de++)g(L.location+de,B.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let de=0;de<L.locationSize;de++)m(L.location+de);i.bindBuffer(i.ARRAY_BUFFER,$);for(let de=0;de<L.locationSize;de++)E(L.location+de,Y/L.locationSize,te,G,Y*ne,Y/L.locationSize*de*ne,fe)}}else if(N!==void 0){let G=N[F];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(L.location,G);break;case 3:i.vertexAttrib3fv(L.location,G);break;case 4:i.vertexAttrib4fv(L.location,G);break;default:i.vertexAttrib1fv(L.location,G)}}}}y()}function b(){R();for(let C in n){let I=n[C];for(let A in I){let w=I[A];for(let P in w){let H=w[P];for(let N in H)u(H[N].object),delete H[N];delete w[P]}}delete n[C]}}function v(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let A in I){let w=I[A];for(let P in w){let H=w[P];for(let N in H)u(H[N].object),delete H[N];delete w[P]}}delete n[C.id]}function M(C){for(let I in n){let A=n[I];for(let w in A){let P=A[w];if(P[C.id]===void 0)continue;let H=P[C.id];for(let N in H)u(H[N].object),delete H[N];delete P[C.id]}}}function S(C){for(let I in n){let A=n[I],w=C.isInstancedMesh===!0?C.id:0,P=A[w];if(P!==void 0){for(let H in P){let N=P[H];for(let F in N)u(N[F].object),delete N[F];delete P[H]}delete A[w],Object.keys(A).length===0&&delete n[I]}}}function R(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ky(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==ci&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let S=M===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Hn&&M!==Jn&&!S&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(et("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:b,samples:v}}function Xy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ri,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,E=y*4,_=g.clippingState||null;c.value=_,_=u(p,f,E,d);for(let b=0;b!==E;++b)_[b]=t[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,_=d;E!==x;++E,_+=4)o.copy(h[E]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var go=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:hs});r.uniforms.tEquirect.value=t;let o=new O(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Ln),new js(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},B0=256,qy=3,Yy=20,af=256,cf=16,Zy=3,$y=new V,Jy=new j,sr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new O(new Qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$y}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Jy));let m=new js(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(B0,Cu(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===tr?this._setSize(e.image.length===0?B0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=F0(e,!1,!1),n=Math.log2(e)-qy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=F0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=O0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ky(),this._integrationMaterial=jy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Zy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function F0(i,e,t){return new go(i,{minFilter:Ti,generateMipmaps:e,type:ai,colorSpace:Cr,depthBuffer:t})}function xo(i,e,t){return new $n({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Sn,blending:hs,depthTest:!1,depthWrite:!1})}function Ky(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function jy(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function Qy(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yy}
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
	`)}function O0(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G0(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ya||d===Za)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new go(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ya||d===Za,x=d===fs||d===tr;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new sr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new sr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Ya?f.mapping=fs:d===Za&&(f.mapping=tr),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function tM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&is("WebGLRenderer: "+n+" extension not supported."),s}}}function nM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?Nr:Hr,_=new E(Math.ceil(y/3)*6,1),b=_.array;if(x!==null){let M=x.array;g=x.version;for(let S=0,R=0;S<y;S+=3){let T=M[S+0],C=M[S+1],I=M[S+2];b[R++]=T,b[R++]=C,b[R++]=C,b[R++]=I,b[R++]=I,b[R++]=T}}else{g=m.version;for(let M=0,S=0;M<y;M+=3){let R=M+0,T=M+1,C=M+2;b[S++]=R,b[S++]=T,b[S++]=T,b[S++]=C,b[S++]=C,b[S++]=R}}_.version=g;let v=r.get(p);v&&e.remove(v),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function iM(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function sM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rM(i,e,t){let n=new WeakMap,s=new $t;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let _=a.attributes.position.count*E,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*b*4*h),M=new Lr(v,_,b,h);M.type=Jn,M.needsUpdate=!0;let S=E*4;for(let T=0;T<h;T++){let C=m[T],I=g[T],A=y[T],w=_*b*4*T;for(let P=0;P<C.count;P++){let H=P*S;d===!0&&(s.fromBufferAttribute(C,P),v[w+H+0]=s.x,v[w+H+1]=s.y,v[w+H+2]=s.z,v[w+H+3]=0),p===!0&&(s.fromBufferAttribute(I,P),v[w+H+4]=s.x,v[w+H+5]=s.y,v[w+H+6]=s.z,v[w+H+7]=0),x===!0&&(s.fromBufferAttribute(A,P),v[w+H+8]=s.x,v[w+H+9]=s.y,v[w+H+10]=s.z,v[w+H+11]=A.itemSize===4?s.w:1)}}f={count:h,texture:M,size:new re(_,b)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function oM(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var aM={[uu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function cM(i,e,t,n,s,r){let o=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new zt;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let h=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new O(u,h),d=new to(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,E=[],_=!1;this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),c!==null&&c.setSize(b,v);for(let M=0;M<E.length;M++){let S=E[M];S.setSize&&S.setSize(b,v)}},this.setEffects=function(b){E=b,_=E.length>0&&E[0].isRenderPass===!0;let v=o.width,M=o.height;E.length>0&&a===null&&(a=new Fn(v,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}),c=new Fn(v,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new wi(v,M),r===!0&&(l.format=Ri,l.type=ps)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<E.length;R++){let T=E[R];T.setSize&&T.setSize(v,M),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(b,v){if(m||b.toneMapping===fi&&E.length===0)return!1;if(y=v,v!==null){let M=v.width,S=v.height;(o.width!==M||o.height!==S)&&this.setSize(M,S)}return _===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=fi,!0},this.hasRenderPass=function(){return _},this.end=function(b,v){b.toneMapping=g,m=!0;let M=o,S=a;for(let R=0;R<E.length;R++){let T=E[R];T.enabled!==!1&&(T.render(b,S,M,v),T.needsSwap!==!1&&(M=S,S=S===a?c:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},At.getTransfer(p)===Gt&&(h.defines.SRGB_TRANSFER="");let R=aM[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var lf=new Dn,uf=new wi(1,1),hf=new Gr(1),df=new Lr,ff=new ba,pf=new Or,z0=[],V0=[],k0=new Float32Array(16),W0=new Float32Array(9),X0=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uc(i,e){let t=V0[e];t===void 0&&(t=new Int32Array(e),V0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function fM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;X0.set(n),i.uniformMatrix2fv(this.addr,!1,X0),pn(t,n)}}function pM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;W0.set(n),i.uniformMatrix3fv(this.addr,!1,W0),pn(t,n)}}function mM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;k0.set(n),i.uniformMatrix4fv(this.addr,!1,k0),pn(t,n)}}function gM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Bc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function SM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(uf):r=lf,t.setTexture2D(e||r,s)}function wM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function TM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(hf):r=pf,t.setTextureCube(e||r,s)}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function AM(i){switch(i){case 5126:return lM;case 35664:return uM;case 35665:return hM;case 35666:return dM;case 35674:return fM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return yM;case 35669:case 35673:return MM;case 5125:return _M;case 36294:return EM;case 36295:return vM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return RM}}function CM(i,e){i.uniform1fv(this.addr,e)}function PM(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function IM(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function LM(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function DM(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function HM(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function NM(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function UM(i,e){i.uniform1iv(this.addr,e)}function BM(i,e){i.uniform2iv(this.addr,e)}function FM(i,e){i.uniform3iv(this.addr,e)}function OM(i,e){i.uniform4iv(this.addr,e)}function GM(i,e){i.uniform1uiv(this.addr,e)}function zM(i,e){i.uniform2uiv(this.addr,e)}function VM(i,e){i.uniform3uiv(this.addr,e)}function kM(i,e){i.uniform4uiv(this.addr,e)}function WM(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bc(uf):o=lf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function XM(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ff,r[o])}function qM(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bc(hf):o=pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function YM(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||df,r[o])}function ZM(i){switch(i){case 5126:return CM;case 35664:return PM;case 35665:return IM;case 35666:return LM;case 35674:return DM;case 35675:return HM;case 35676:return NM;case 5124:case 35670:return UM;case 35667:case 35671:return BM;case 35668:case 35672:return FM;case 35669:case 35673:return OM;case 5125:return GM;case 36294:return zM;case 36295:return VM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return YM}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=AM(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ZM(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function q0(i,e){i.seq.push(e),i.map[e.id]=e}function $M(i,e,t){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),o=Vu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){q0(t,l===void 0?new Wu(a,i,e):new Xu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new qu(a),q0(t,h)),t=h}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);$M(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Y0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var JM=37297,KM=0;function jM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Z0=new rt;function QM(i){At._getMatrix(Z0,At.workingColorSpace,i);let e=`mat3( ${Z0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jM(i.getShaderSource(e),a)}else return r}function e_(i,e){let t=QM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t_={[uu]:"Linear",[hu]:"Reinhard",[du]:"Cineon",[so]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function n_(i,e){let t=t_[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hc=new V;function i_(){At.getLuminanceCoefficients(Hc);let i=Hc.x.toFixed(4),e=Hc.y.toFixed(4),t=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function r_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function mo(i){return i!==""}function J0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function K0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(a_,c_)}function c_(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j0(i){return i.replace(l_,u_)}function u_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Q0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var h_={[no]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function d_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f_={[tr]:"ENVMAP_MODE_REFRACTION"};function p_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m_={[qa]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[d0]:"ENVMAP_BLENDING_ADD"};function g_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m_[i.combine]||"ENVMAP_BLENDING_NONE"}function x_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=d_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=p_(t),h=g_(t),f=s_(t),d=r_(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(x=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?ht.tonemapping_pars_fragment:"",t.toneMapping!==fi?n_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,e_("linearToOutputTexel",t.outputColorSpace),i_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),o=Yu(o),o=J0(o,t),o=K0(o,t),a=Yu(a),a=J0(a,t),a=K0(a,t),o=j0(o),a=j0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,E=g+m+a,_=Y0(s,s.VERTEX_SHADER,y),b=Y0(s,s.FRAGMENT_SHADER,E);s.attachShader(p,_),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(_)||"",A=s.getShaderInfoLog(b)||"",w=C.trim(),P=I.trim(),H=A.trim(),N=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,b);else{let L=$0(s,_,"vertex"),B=$0(s,b,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+w+`
`+L+`
`+B)}else w!==""?et("WebGLProgram: Program Info Log:",w):(P===""||H==="")&&(F=!1);F&&(T.diagnostics={runnable:N,programLog:w,vertexShader:{log:P,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(_),s.deleteShader(b),M=new ir(s,p),S=o_(s,p)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,JM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=b,this}var y_=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $u(e),t.set(e,n)),n}},$u=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function M_(i){return i===Vi||i===uo||i===ho}function __(i,e,t,n,s,r){let o=new Dr,a=new Zu,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,S,R,T,C,I){let A=T.fog,w=C.geometry,P=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,N=e.get(M.envMap||P,H),F=f[M.type],L=n.precision;M.precision!==null&&(L=n.getMaxPrecision(M.precision),L!==M.precision&&et("WebGLProgram.getParameters:",M.precision,"not supported, using",L,"instead."));let B=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,G=B!==void 0?B.length:0,Y=0;w.morphAttributes.position!==void 0&&(Y=1),w.morphAttributes.normal!==void 0&&(Y=2),w.morphAttributes.color!==void 0&&(Y=3);let ee,$,te,ne;if(F){let Ie=mi[F];ee=Ie.vertexShader,$=Ie.fragmentShader}else{ee=M.vertexShader,$=M.fragmentShader;let Ie=a.getVertexShaderStage(M),Vt=a.getFragmentShaderStage(M);a.update(M,Ie,Vt),te=Ie.id,ne=Vt.id}let fe=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ue=C.isInstancedMesh===!0,xt=C.isBatchedMesh===!0,Qe=!!M.map,yt=!!M.matcap,vt=!!N,ue=vt&&N.isPMREMTexture===!0,be=!!M.aoMap,_e=!!M.lightMap,Be=!!M.bumpMap&&M.wireframe===!1,Pe=!!M.normalMap,lt=!!M.displacementMap,Xe=!!M.emissiveMap,bt=!!M.metalnessMap,wt=!!M.roughnessMap,Ht=M.anisotropy>0,X=M.clearcoat>0,un=M.diffuseRoughness>0,Mt=M.dispersion>0,qt=M.retroreflectivity>0,Re=M.iridescence>0,rn=M.sheen>0,Je=M.transmission>0,st=Ht&&!!M.anisotropyMap,z=X&&!!M.clearcoatMap,D=X&&!!M.clearcoatNormalMap,K=X&&!!M.clearcoatRoughnessMap,pe=un&&!!M.diffuseRoughnessMap,le=Re&&!!M.iridescenceMap,Ee=Re&&!!M.iridescenceThicknessMap,Ae=rn&&!!M.sheenColorMap,oe=rn&&!!M.sheenRoughnessMap,ae=!!M.specularMap,Se=!!M.specularColorMap,k=!!M.specularIntensityMap,ce=Je&&!!M.transmissionMap,se=Je&&!!M.thicknessMap,we=!!M.gradientMap,Me=!!M.alphaMap,ve=M.alphaTest>0,Ye=!!M.alphaHash,pt=!!M.extensions,me=fi;M.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(me=i.toneMapping);let $e=ue?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ft={shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:$,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:L,batching:xt,batchingColor:xt&&C._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&C.instanceColor!==null,instancingMorph:Ue&&C.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:yt,envMap:vt,envMapMode:vt&&N.mapping,envMapPMREM:ue,envMapMaxLod:ue?$e.length-1:null,envMapSize:ue?$e[0].width:null,aoMap:be,lightMap:_e,bumpMap:Be,normalMap:Pe,displacementMap:lt,emissiveMap:Xe,normalMapObjectSpace:Pe&&M.normalMapType===m0,normalMapTangentSpace:Pe&&M.normalMapType===fo,packedNormalMap:Pe&&M.normalMapType===fo&&M_(M.normalMap.format),metalnessMap:bt,roughnessMap:wt,anisotropy:Ht,anisotropyMap:st,clearcoat:X,clearcoatMap:z,clearcoatNormalMap:D,clearcoatRoughnessMap:K,diffuseRoughness:un,diffuseRoughnessMap:pe,dispersion:Mt,retroreflection:qt,iridescence:Re,iridescenceMap:le,iridescenceThicknessMap:Ee,sheen:rn,sheenColorMap:Ae,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:Se,specularIntensityMap:k,transmission:Je,transmissionMap:ce,thicknessMap:se,gradientMap:we,opaque:M.transparent===!1&&M.blending===er&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:ve,alphaHash:Ye,combine:M.combine,mapUv:Qe&&d(M.map.channel),aoMapUv:be&&d(M.aoMap.channel),lightMapUv:_e&&d(M.lightMap.channel),bumpMapUv:Be&&d(M.bumpMap.channel),normalMapUv:Pe&&d(M.normalMap.channel),displacementMapUv:lt&&d(M.displacementMap.channel),emissiveMapUv:Xe&&d(M.emissiveMap.channel),metalnessMapUv:bt&&d(M.metalnessMap.channel),roughnessMapUv:wt&&d(M.roughnessMap.channel),anisotropyMapUv:st&&d(M.anisotropyMap.channel),clearcoatMapUv:z&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:D&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(M.sheenRoughnessMap.channel),specularMapUv:ae&&d(M.specularMap.channel),specularColorMapUv:Se&&d(M.specularColorMap.channel),specularIntensityMapUv:k&&d(M.specularIntensityMap.channel),transmissionMapUv:ce&&d(M.transmissionMap.channel),thicknessMapUv:se&&d(M.thicknessMap.channel),alphaMapUv:Me&&d(M.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Pe||Ht),vertexNormals:!!w.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!w.attributes.uv&&(Qe||Me),fog:!!A,useFog:M.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||w.attributes.normal===void 0&&Pe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&At.getTransfer(M.map.colorSpace)===Gt,decodeVideoTextureEmissive:Xe&&M.emissiveMap.isVideoTexture===!0&&At.getTransfer(M.emissiveMap.colorSpace)===Gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ot,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:pt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&M.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function x(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(S,M),g(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function g(M,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let S=f[M.type],R;if(S){let T=mi[S];R=H0.clone(T.uniforms)}else R=M.uniforms;return R}function E(M,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new x_(i,S,M,s),l.push(R),u.set(S,R)),R}function _(M){if(--M.usedTimes===0){let S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:_,releaseShaderCache:b,programs:l,dispose:v}}function E_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function v_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function c(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let E=a(f,d,p,x,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function l(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||v_),n.length>1&&n.sort(d||ef),s.length>1&&s.sort(d||ef)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function b_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new j};break;case"SpotLight":t={position:new V,direction:new V,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new j,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new j,groundColor:new j};break;case"RectAreaLight":t={color:new j,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function w_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T_=0;function R_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A_(i){let e=new S_,t=w_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new je,o=new je;function a(l){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,E=0,_=0,b=0,v=0,M=0,S=0,R=0,T=0;l.sort(R_);for(let I=0,A=l.length;I<A;I++){let w=l[I],P=w.color,H=w.intensity,N=w.distance,F=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Vi?F=w.shadow.map.texture:F=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=P.r*H,h+=P.g*H,f+=P.b*H;else if(w.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(w.sh.coefficients[L],H);T++}else if(w.isSunLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=F;let Y=B.getViewportCount();for(let ee=0;ee<Y;ee++)n.sunShadowMatrix[x+ee]=B.getMatrix(ee),n.sunShadowCascade[x+ee]=B._cascadeData[ee];x+=Y,p++}n.sun[d]=L,d++}else if(w.isDirectionalLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=w.shadow.matrix,b++}n.directional[m]=L,m++}else if(w.isSpotLight){let L=e.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(P).multiplyScalar(H),L.distance=N,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,n.spot[y]=L;let B=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,B.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[y]=B.matrix,w.castShadow){let G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=F,M++}y++}else if(w.isRectAreaLight){let L=e.get(w);L.color.copy(P).multiplyScalar(H),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),n.rectArea[E]=L,E++}else if(w.isPointLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){let B=w.shadow,G=t.get(w);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=w.shadow.matrix,v++}n.point[g]=L,g++}else if(w.isHemisphereLight){let L=e.get(w);L.skyColor.copy(w.color).multiplyScalar(H),L.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[_]=L,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==E||C.hemiLength!==_||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==M||C.numSpotMaps!==S||C.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=E,C.hemiLength=_,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=M,C.numSpotMaps=S,C.numLightProbes=T,n.version=T_++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let _=l[y];if(_.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(_.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function nf(i){let e=new A_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function C_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nf(i),e.set(s,[a])):r>=o.length?(a=new nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,L_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],D_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],sf=new je,po=new V,ku=new V;function H_(i,e,t){let n=new Bi,s=new re,r=new re,o=new $t,a=new La,c=new Da,l={},u=t.maxTextureSize,h={[di]:Sn,[Sn]:di,[Ot]:Ot},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new zt;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new O(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let g=this.type;this.render=function(v,M,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===qd&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=g!==this.type;A&&M.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(P=>P.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,P=v.length;w<P;w++){let H=v[w],N=H.shadow;if(N===void 0){et("WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let F=N.getFrameExtents();s.multiply(F),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,N.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=L,N.map===null||A===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Qs){if(H.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Fn(s.x,s.y,{format:Vi,type:ai,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),N.map.texture.name=H.name+".shadowMap",N.map.depthTexture=new wi(s.x,s.y,Jn),N.map.depthTexture.name=H.name+".shadowMapDepth",N.map.depthTexture.format=Si,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Mn,N.map.depthTexture.magFilter=Mn}else H.isPointLight?(N.map=new go(s.x),N.map.depthTexture=new Gr(s.x,oi)):(N.map=new Fn(s.x,s.y),N.map.depthTexture=new wi(s.x,s.y,oi)),N.map.depthTexture.name=H.name+".shadowMap",N.map.depthTexture.format=Si,this.type===no?(N.map.depthTexture.compareFunction=L?Su:bu,N.map.depthTexture.minFilter=Ln,N.map.depthTexture.magFilter=Ln):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Mn,N.map.depthTexture.magFilter=Mn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let B=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();H.isPointLight!==!0&&N.updateMatrices(H,S);let G=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let Y=0;Y<B;Y++){let ee=N.getCamera(Y);if(H.isPointLight){let $=N.camera,te=N.matrix,ne=H.distance||$.far;ne!==$.far&&($.far=ne,$.updateProjectionMatrix()),po.setFromMatrixPosition(H.matrixWorld),$.position.copy(po),ku.copy($.position),ku.add(L_[Y]),$.up.copy(D_[Y]),$.lookAt(ku),$.updateMatrixWorld(),te.makeTranslation(-po.x,-po.y,-po.z),sf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N._frustum.setFromProjectionMatrix(sf,$.coordinateSystem,$.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(N.map),i.clear());let $=N.getViewport(Y);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(o)}n=N.getFrustum(Y),_(M,S,ee,H,G,this.type)}N.isPointLightShadow!==!0&&this.type===Qs&&y(N,S),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,C)};function y(v,M){let S=e.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Fn(s.x,s.y,{format:Vi,type:ai}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(M,null,S,f,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(M,null,S,d,x,null)}function E(v,M,S,R){let T=null,C=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?c:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let I=T.uuid,A=M.uuid,w=l[I];w===void 0&&(w={},l[I]=w);let P=w[A];P===void 0&&(P=T.clone(),w[A]=P,M.addEventListener("dispose",b)),T=P}if(T.visible=M.visible,T.wireframe=M.wireframe,R===Qs?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:h[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=S}return T}function _(v,M,S,R,T,C){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===Qs)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let w=e.update(v),P=v.material;if(Array.isArray(P)){let H=w.groups;for(let N=0,F=H.length;N<F;N++){let L=H[N],B=P[L.materialIndex];if(B&&B.visible){let G=E(v,B,R,C);v.onBeforeShadow(i,v,M,S,w,G,L),i.renderBufferDirect(S,null,w,G,v,L),v.onAfterShadow(i,v,M,S,w,G,L)}}}else if(P.visible){let H=E(v,P,R,C);v.onBeforeShadow(i,v,M,S,w,H,null),i.renderBufferDirect(S,null,w,H,v,null),v.onAfterShadow(i,v,M,S,w,H,null)}}let A=v.children;for(let w=0,P=A.length;w<P;w++)_(A[w],M,S,R,T,C)}function b(v){v.target.removeEventListener("dispose",b);for(let S in l){let R=l[S],T=v.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function N_(i,e){function t(){let k=!1,ce=new $t,se=null,we=new $t(0,0,0,0);return{setMask:function(Me){se!==Me&&!k&&(i.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){k=Me},setClear:function(Me,ve,Ye,pt,me){me===!0&&(Me*=pt,ve*=pt,Ye*=pt),ce.set(Me,ve,Ye,pt),we.equals(ce)===!1&&(i.clearColor(Me,ve,Ye,pt),we.copy(ce))},reset:function(){k=!1,se=null,we.set(-1,0,0,0)}}}function n(){let k=!1,ce=!1,se=null,we=null,Me=null;return{setReversed:function(ve){if(ce!==ve){let Ye=e.get("EXT_clip_control");ve?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ce=ve;let pt=Me;Me=null,this.setClear(pt)}},getReversed:function(){return ce},setTest:function(ve){ve?de(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!k&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(ce&&(ve=T0[ve]),we!==ve){switch(ve){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ve}},setLocked:function(ve){k=ve},setClear:function(ve){Me!==ve&&(Me=ve,ce&&(ve=1-ve),i.clearDepth(ve))},reset:function(){k=!1,se=null,we=null,Me=null,ce=!1}}}function s(){let k=!1,ce=null,se=null,we=null,Me=null,ve=null,Ye=null,pt=null,me=null;return{setTest:function($e){k||($e?de(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function($e){ce!==$e&&!k&&(i.stencilMask($e),ce=$e)},setFunc:function($e,ft,Ie){(se!==$e||we!==ft||Me!==Ie)&&(i.stencilFunc($e,ft,Ie),se=$e,we=ft,Me=Ie)},setOp:function($e,ft,Ie){(ve!==$e||Ye!==ft||pt!==Ie)&&(i.stencilOp($e,ft,Ie),ve=$e,Ye=ft,pt=Ie)},setLocked:function($e){k=$e},setClear:function($e){me!==$e&&(i.clearStencil($e),me=$e)},reset:function(){k=!1,ce=null,se=null,we=null,Me=null,ve=null,Ye=null,pt=null,me=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,E=null,_=null,b=null,v=null,M=null,S=new j(0,0,0),R=0,T=!1,C=null,I=null,A=null,w=null,P=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=F>=1):L.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=F>=2);let B=null,G={},Y=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),$=new $t().fromArray(Y),te=new $t().fromArray(ee);function ne(k,ce,se,we){let Me=new Uint8Array(4),ve=i.createTexture();i.bindTexture(k,ve),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<se;Ye++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ce+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ve}let fe={};fe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(ks),Be(!1),Pe(ru),de(i.CULL_FACE),be(hs);function de(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ue(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function xt(k,ce){return f[k]!==ce?(i.bindFramebuffer(k,ce),f[k]=ce,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ce),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Qe(k,ce){let se=p,we=!1;if(k){se=d.get(ce),se===void 0&&(se=[],d.set(ce,se));let Me=k.textures;if(se.length!==Me.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ye=Me.length;ve<Ye;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=Me.length,we=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,we=!0);we&&i.drawBuffers(se)}function yt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let vt={[ds]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};vt[Jd]=i.MIN,vt[Kd]=i.MAX;let ue={[jd]:i.ZERO,[Qd]:i.ONE,[e0]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[o0]:i.SRC_ALPHA_SATURATE,[s0]:i.DST_COLOR,[n0]:i.DST_ALPHA,[t0]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[r0]:i.ONE_MINUS_DST_COLOR,[i0]:i.ONE_MINUS_DST_ALPHA,[a0]:i.CONSTANT_COLOR,[c0]:i.ONE_MINUS_CONSTANT_COLOR,[l0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function be(k,ce,se,we,Me,ve,Ye,pt,me,$e){if(k===hs){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),k!==Yd){if(k!==g||$e!==T){if((y!==ds||b!==ds)&&(i.blendEquation(i.FUNC_ADD),y=ds,b=ds),$e)switch(k){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",k);break}else switch(k){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",k);break}E=null,_=null,v=null,M=null,S.set(0,0,0),R=0,g=k,T=$e}return}Me=Me||ce,ve=ve||se,Ye=Ye||we,(ce!==y||Me!==b)&&(i.blendEquationSeparate(vt[ce],vt[Me]),y=ce,b=Me),(se!==E||we!==_||ve!==v||Ye!==M)&&(i.blendFuncSeparate(ue[se],ue[we],ue[ve],ue[Ye]),E=se,_=we,v=ve,M=Ye),(pt.equals(S)===!1||me!==R)&&(i.blendColor(pt.r,pt.g,pt.b,me),S.copy(pt),R=me),g=k,T=!1}function _e(k,ce){k.side===Ot?Ue(i.CULL_FACE):de(i.CULL_FACE);let se=k.side===Sn;ce&&(se=!se),Be(se),k.blending===er&&k.transparent===!1?be(hs):be(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let we=k.stencilWrite;a.setTest(we),we&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(k){C!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),C=k)}function Pe(k){k!==Wd?(de(i.CULL_FACE),k!==I&&(k===ru?i.cullFace(i.BACK):k===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),I=k}function lt(k){k!==A&&(N&&i.lineWidth(k),A=k)}function Xe(k,ce,se){k?(de(i.POLYGON_OFFSET_FILL),(w!==ce||P!==se)&&(w=ce,P=se,o.getReversed()&&(ce=-ce,se=-se),i.polygonOffset(ce,se))):Ue(i.POLYGON_OFFSET_FILL)}function bt(k){k?de(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function wt(k){k===void 0&&(k=i.TEXTURE0+H-1),B!==k&&(i.activeTexture(k),B=k)}function Ht(k,ce,se){se===void 0&&(B===null?se=i.TEXTURE0+H-1:se=B);let we=G[se];we===void 0&&(we={type:void 0,texture:void 0},G[se]=we),(we.type!==k||we.texture!==ce)&&(B!==se&&(i.activeTexture(se),B=se),i.bindTexture(k,ce||fe[k]),we.type=k,we.texture=ce)}function X(){let k=G[B];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function un(){try{i.compressedTexImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function qt(){try{i.texSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function Re(){try{i.texSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function rn(){try{i.compressedTexSubImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function st(){try{i.texStorage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function z(){try{i.texStorage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function D(){try{i.texImage2D(...arguments)}catch(k){nt("WebGLState:",k)}}function K(){try{i.texImage3D(...arguments)}catch(k){nt("WebGLState:",k)}}function pe(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function le(k,ce){h[k]!==ce&&(i.pixelStorei(k,ce),h[k]=ce)}function Ee(k){$.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function Ae(k){te.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function oe(k,ce){let se=l.get(ce);se===void 0&&(se=new WeakMap,l.set(ce,se));let we=se.get(k);we===void 0&&(we=i.getUniformBlockIndex(ce,k.name),i.uniformBlockBinding(ce,we,we),se.set(k,we))}function ae(k,ce,se){let Me=l.get(ce).get(k);c[Me]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,se),c[Me]=se)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,G={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,E=null,_=null,b=null,v=null,M=null,S=new j(0,0,0),R=0,T=!1,C=null,I=null,A=null,w=null,P=null,$.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ue,bindFramebuffer:xt,drawBuffers:Qe,useProgram:yt,setBlending:be,setMaterial:_e,setFlipSided:Be,setCullFace:Pe,setLineWidth:lt,setPolygonOffset:Xe,setScissorTest:bt,activeTexture:wt,bindTexture:Ht,unbindTexture:X,compressedTexImage2D:un,compressedTexImage3D:Mt,texImage2D:D,texImage3D:K,pixelStorei:le,getParameter:pe,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:st,texStorage3D:z,texSubImage2D:qt,texSubImage3D:Re,compressedTexSubImage2D:rn,compressedTexSubImage3D:Je,scissor:Ee,viewport:Ae,reset:Se}}function U_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(z=>p.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,D){return m?new OffscreenCanvas(z,D):Ir("canvas")}function y(z,D,K){let pe=1,le=st(z);if((le.width>K||le.height>K)&&(pe=K/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Ee=Math.floor(pe*le.width),Ae=Math.floor(pe*le.height);f===void 0&&(f=g(Ee,Ae));let oe=D?g(Ee,Ae):f;return oe.width=Ee,oe.height=Ae,oe.getContext("2d").drawImage(z,0,0,Ee,Ae),et("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ee+"x"+Ae+")."),oe}else return"data"in z&&et("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),z;return z}function E(z){return z.generateMipmaps}function _(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(z,D,K,pe,le,Ee=!1){if(z!==null){if(i[z]!==void 0)return i[z];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ae;pe&&(Ae=e.get("EXT_texture_norm16"),Ae||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=D;if(D===i.RED&&(K===i.FLOAT&&(oe=i.R32F),K===i.HALF_FLOAT&&(oe=i.R16F),K===i.UNSIGNED_BYTE&&(oe=i.R8),K===i.UNSIGNED_SHORT&&Ae&&(oe=Ae.R16_EXT),K===i.SHORT&&Ae&&(oe=Ae.R16_SNORM_EXT)),D===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.R8UI),K===i.UNSIGNED_SHORT&&(oe=i.R16UI),K===i.UNSIGNED_INT&&(oe=i.R32UI),K===i.BYTE&&(oe=i.R8I),K===i.SHORT&&(oe=i.R16I),K===i.INT&&(oe=i.R32I)),D===i.RG&&(K===i.FLOAT&&(oe=i.RG32F),K===i.HALF_FLOAT&&(oe=i.RG16F),K===i.UNSIGNED_BYTE&&(oe=i.RG8),K===i.UNSIGNED_SHORT&&Ae&&(oe=Ae.RG16_EXT),K===i.SHORT&&Ae&&(oe=Ae.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RG8UI),K===i.UNSIGNED_SHORT&&(oe=i.RG16UI),K===i.UNSIGNED_INT&&(oe=i.RG32UI),K===i.BYTE&&(oe=i.RG8I),K===i.SHORT&&(oe=i.RG16I),K===i.INT&&(oe=i.RG32I)),D===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),K===i.UNSIGNED_INT&&(oe=i.RGB32UI),K===i.BYTE&&(oe=i.RGB8I),K===i.SHORT&&(oe=i.RGB16I),K===i.INT&&(oe=i.RGB32I)),D===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),K===i.UNSIGNED_INT&&(oe=i.RGBA32UI),K===i.BYTE&&(oe=i.RGBA8I),K===i.SHORT&&(oe=i.RGBA16I),K===i.INT&&(oe=i.RGBA32I)),D===i.RGB&&(K===i.UNSIGNED_SHORT&&Ae&&(oe=Ae.RGB16_EXT),K===i.SHORT&&Ae&&(oe=Ae.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),D===i.RGBA){let ae=Ee?Pr:At.getTransfer(le);K===i.FLOAT&&(oe=i.RGBA32F),K===i.HALF_FLOAT&&(oe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(oe=ae===Gt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ae&&(oe=Ae.RGBA16_EXT),K===i.SHORT&&Ae&&(oe=Ae.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(z,D){let K;return z?D===null||D===oi||D===ps?K=i.DEPTH24_STENCIL8:D===Jn?K=i.DEPTH32F_STENCIL8:D===nr&&(K=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===oi||D===ps?K=i.DEPTH_COMPONENT24:D===Jn?K=i.DEPTH_COMPONENT32F:D===nr&&(K=i.DEPTH_COMPONENT16),K}function S(z,D){return E(z)===!0||z.isFramebufferTexture&&z.minFilter!==Mn&&z.minFilter!==Ln?Math.log2(Math.max(D.width,D.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?D.mipmaps.length:1}function R(z){let D=new WeakRef(z);n.get(z).__ref=D,p.add(D),x.register(z,D,D)}function T(z){let D=n.get(z).__ref;D!==void 0&&(p.delete(D),x.unregister(D))}function C(z){A(z.target)}function I(z){w(z.target)}function A(z){z.removeEventListener("dispose",C),T(z),H(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&h.delete(z)}function w(z){z.removeEventListener("dispose",I),T(z),F(z)}function P(){for(let z of p){let D=z.deref();D!==void 0&&(D.isRenderTarget===!0?w(D):A(D))}p.clear(),h.clear()}function H(z){let D=n.get(z);if(D.__webglInit===void 0)return;let K=z.source,pe=d.get(K);if(pe){let le=pe[D.__cacheKey];le.usedTimes--,le.usedTimes===0&&N(z),Object.keys(pe).length===0&&d.delete(K)}n.remove(z)}function N(z){let D=n.get(z);i.deleteTexture(D.__webglTexture);let K=z.source,pe=d.get(K);delete pe[D.__cacheKey],o.memory.textures--}function F(z){let D=n.get(z);D.__depthDisposeCallback&&D.__depthDisposeCallback();let K=z.depthTexture;if(K&&K.renderTarget===z&&A(K),z.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(D.__webglFramebuffer[le]))for(let Ee=0;Ee<D.__webglFramebuffer[le].length;Ee++)i.deleteFramebuffer(D.__webglFramebuffer[le][Ee]);else i.deleteFramebuffer(D.__webglFramebuffer[le]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[le])}else{if(Array.isArray(D.__webglFramebuffer))for(let le=0;le<D.__webglFramebuffer.length;le++)i.deleteFramebuffer(D.__webglFramebuffer[le]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let le=0;le<D.__webglColorRenderbuffer.length;le++)D.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[le]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let pe=z.textures;for(let le=0,Ee=pe.length;le<Ee;le++){let Ae=n.get(pe[le]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(z)}let L=0;function B(){L=0}function G(){return L}function Y(z){L=z}function ee(){let z=L;return z>=s.maxTextures&&et("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,z}function $(z){let D=[];return D.push(z.wrapS),D.push(z.wrapT),D.push(z.wrapR||0),D.push(z.magFilter),D.push(z.minFilter),D.push(z.anisotropy),D.push(z.internalFormat),D.push(z.format),D.push(z.type),D.push(z.generateMipmaps),D.push(z.mipmapsAutoUpdate),D.push(z.premultiplyAlpha),D.push(z.flipY),D.push(z.unpackAlignment),D.push(z.colorSpace),D.join()}function te(z,D){let K=n.get(z);if(z.isVideoTexture&&rn(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){let pe=z.image;if(pe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(K,z,D);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+D)}function ne(z,D){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){_e(K,z,D);return}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+D)}function fe(z,D){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){_e(K,z,D);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+D)}function de(z,D){let K=n.get(z);if(z.version>0&&K.__version!==z.version){Be(K,z,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+D)}let Ue={[qn]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},xt={[Mn]:i.NEAREST,[f0]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Qe={[x0]:i.NEVER,[wu]:i.ALWAYS,[y0]:i.LESS,[bu]:i.LEQUAL,[M0]:i.EQUAL,[Su]:i.GEQUAL,[_0]:i.GREATER,[E0]:i.NOTEQUAL};function yt(z,D){if(D.type===Jn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===Ln||D.magFilter===$a||D.magFilter===ro||D.magFilter===Ti||D.minFilter===Ln||D.minFilter===$a||D.minFilter===ro||D.minFilter===Ti)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Ue[D.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Ue[D.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Ue[D.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,xt[D.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,xt[D.minFilter]),D.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Qe[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Mn||D.minFilter!==ro&&D.minFilter!==Ti||D.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function vt(z,D){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,D.addEventListener("dispose",C),R(D));let pe=D.source,le=d.get(pe);le===void 0&&(le={},d.set(pe,le));let Ee=$(D);if(Ee!==z.__cacheKey){le[Ee]===void 0&&(le[Ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[Ee].usedTimes++;let Ae=le[z.__cacheKey];Ae!==void 0&&(le[z.__cacheKey].usedTimes--,Ae.usedTimes===0&&N(D)),z.__cacheKey=Ee,z.__webglTexture=le[Ee].texture}return K}function ue(z,D,K){return Math.floor(Math.floor(z/K)/D)}function be(z,D,K,pe){let Ee=z.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,K,pe,D.data);else{Ee.sort((k,ce)=>k.start-ce.start);let Ae=0;for(let k=1;k<Ee.length;k++){let ce=Ee[Ae],se=Ee[k],we=ce.start+ce.count,Me=ue(se.start,D.width,4),ve=ue(ce.start,D.width,4);se.start<=we+1&&Me===ve&&ue(se.start+se.count-1,D.width,4)===Me?ce.count=Math.max(ce.count,se.start+se.count-ce.start):(++Ae,Ee[Ae]=se)}Ee.length=Ae+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let k=0,ce=Ee.length;k<ce;k++){let se=Ee[k],we=Math.floor(se.start/4),Me=Math.ceil(se.count/4),ve=we%D.width,Ye=Math.floor(we/D.width),pt=Me,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ye,pt,me,K,pe,D.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function _e(z,D,K){let pe=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(pe=i.TEXTURE_3D);let le=vt(z,D),Ee=D.source;t.bindTexture(pe,z.__webglTexture,i.TEXTURE0+K);let Ae=n.get(Ee);if(Ee.version!==Ae.__version||le===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let me=At.getPrimaries(At.workingColorSpace),$e=D.colorSpace===Kn?null:At.getPrimaries(D.colorSpace),ft=D.colorSpace===Kn||me===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let ae=y(D.image,!1,s.maxTextureSize);ae=Je(D,ae);let Se=r.convert(D.format,D.colorSpace),k=r.convert(D.type),ce=v(D.internalFormat,Se,k,D.normalized,D.colorSpace,D.isVideoTexture);yt(pe,D);let se,we=D.mipmaps,Me=D.isVideoTexture!==!0,ve=Ae.__version===void 0||le===!0,Ye=Ee.dataReady,pt=S(D,ae);if(D.isDepthTexture)ce=M(D.format===Ri,D.type),ve&&(Me?t.texStorage2D(i.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,k,null));else if(D.isDataTexture)if(we.length>0){Me&&ve&&t.texStorage2D(i.TEXTURE_2D,pt,ce,we[0].width,we[0].height);for(let me=0,$e=we.length;me<$e;me++)se=we[me],Me?Ye&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Se,k,se.data):t.texImage2D(i.TEXTURE_2D,me,ce,se.width,se.height,0,Se,k,se.data);D.generateMipmaps=!1}else Me?(ve&&t.texStorage2D(i.TEXTURE_2D,pt,ce,ae.width,ae.height),Ye&&be(D,ae,Se,k)):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,k,ae.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Me&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ce,we[0].width,we[0].height,ae.depth);for(let me=0,$e=we.length;me<$e;me++)if(se=we[me],D.format!==ci)if(Se!==null)if(Me){if(Ye)if(D.layerUpdates.size>0){let ft=Uu(se.width,se.height,D.format,D.type);for(let Ie of D.layerUpdates){let Vt=se.data.subarray(Ie*ft/se.data.BYTES_PER_ELEMENT,(Ie+1)*ft/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ie,se.width,se.height,1,Se,Vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,Se,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ce,se.width,se.height,ae.depth,0,se.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,Se,k,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ce,se.width,se.height,ae.depth,0,Se,k,se.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Me&&ve&&t.texStorage2D(i.TEXTURE_2D,pt,ce,we[0].width,we[0].height);for(let me=0,$e=we.length;me<$e;me++)se=we[me],D.format!==ci?Se!==null?Me?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Se,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ce,se.width,se.height,0,se.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ye&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Se,k,se.data):t.texImage2D(i.TEXTURE_2D,me,ce,se.width,se.height,0,Se,k,se.data)}else if(D.isDataArrayTexture)if(Me){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ce,ae.width,ae.height,ae.depth),Ye)if(D.layerUpdates.size>0){let me=Uu(ae.width,ae.height,D.format,D.type);for(let $e of D.layerUpdates){let ft=ae.data.subarray($e*me/ae.data.BYTES_PER_ELEMENT,($e+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,ae.width,ae.height,1,Se,k,ft)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,k,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,Se,k,ae.data);else if(D.isData3DTexture)Me?(ve&&t.texStorage3D(i.TEXTURE_3D,pt,ce,ae.width,ae.height,ae.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,k,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,Se,k,ae.data);else if(D.isFramebufferTexture){if(ve)if(Me)t.texStorage2D(i.TEXTURE_2D,pt,ce,ae.width,ae.height);else{let me=ae.width,$e=ae.height;for(let ft=0;ft<pt;ft++)t.texImage2D(i.TEXTURE_2D,ft,ce,me,$e,0,Se,k,null),me>>=1,$e>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ae.parentNode!==me){me.appendChild(ae),h.add(D),me.onpaint=$e=>{let ft=$e.changedElements;for(let Ie of h)ft.includes(Ie.image)&&(Ie.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let ft=i.RGBA,Ie=i.RGBA,Vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,Ie,Vt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(Me&&ve){let me=st(we[0]);t.texStorage2D(i.TEXTURE_2D,pt,ce,me.width,me.height)}for(let me=0,$e=we.length;me<$e;me++)se=we[me],Me?Ye&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Se,k,se):t.texImage2D(i.TEXTURE_2D,me,ce,Se,k,se);D.generateMipmaps=!1}else if(Me){if(ve){let me=st(ae);t.texStorage2D(i.TEXTURE_2D,pt,ce,me.width,me.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,k,ae)}else t.texImage2D(i.TEXTURE_2D,0,ce,Se,k,ae);E(D)&&D.mipmapsAutoUpdate===!0&&_(pe),Ae.__version=Ee.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function Be(z,D,K){if(D.image.length!==6)return;let pe=vt(z,D),le=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+K);let Ee=n.get(le);if(le.version!==Ee.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let Ae=At.getPrimaries(At.workingColorSpace),oe=D.colorSpace===Kn?null:At.getPrimaries(D.colorSpace),ae=D.colorSpace===Kn||Ae===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Se=D.isCompressedTexture||D.image[0].isCompressedTexture,k=D.image[0]&&D.image[0].isDataTexture,ce=[];for(let Ie=0;Ie<6;Ie++)!Se&&!k?ce[Ie]=y(D.image[Ie],!0,s.maxCubemapSize):ce[Ie]=k?D.image[Ie].image:D.image[Ie],ce[Ie]=Je(D,ce[Ie]);let se=ce[0],we=r.convert(D.format,D.colorSpace),Me=r.convert(D.type),ve=v(D.internalFormat,we,Me,D.normalized,D.colorSpace),Ye=D.isVideoTexture!==!0,pt=Ee.__version===void 0||pe===!0,me=le.dataReady,$e=S(D,se);yt(i.TEXTURE_CUBE_MAP,D);let ft;if(D.isDepthTexture){if(ve=M(D.format===Ri,D.type),pt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,se.width,se.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,se.width,se.height,0,we,Me,null)}else if(Se){Ye&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ve,se.width,se.height);for(let Ie=0;Ie<6;Ie++){ft=ce[Ie].mipmaps;for(let Vt=0;Vt<ft.length;Vt++){let gn=ft[Vt];D.format!==ci?we!==null?Ye?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt,0,0,gn.width,gn.height,we,gn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt,ve,gn.width,gn.height,0,gn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt,0,0,gn.width,gn.height,we,Me,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt,ve,gn.width,gn.height,0,we,Me,gn.data)}}}else{if(ft=D.mipmaps,Ye&&pt){ft.length>0&&$e++;let Ie=st(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ve,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(k){Ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ce[Ie].width,ce[Ie].height,we,Me,ce[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,ce[Ie].width,ce[Ie].height,0,we,Me,ce[Ie].data);for(let Vt=0;Vt<ft.length;Vt++){let Ai=ft[Vt].image[Ie].image;Ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt+1,0,0,Ai.width,Ai.height,we,Me,Ai.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt+1,ve,Ai.width,Ai.height,0,we,Me,Ai.data)}}else{Ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,we,Me,ce[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,we,Me,ce[Ie]);for(let Vt=0;Vt<ft.length;Vt++){let gn=ft[Vt];Ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt+1,0,0,we,Me,gn.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Vt+1,ve,we,Me,gn.image[Ie])}}}E(D)&&D.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ee.__version=le.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function Pe(z,D,K,pe,le,Ee){let Ae=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),ae=v(K.internalFormat,Ae,oe,K.normalized,K.colorSpace),Se=n.get(D),k=n.get(K);if(k.__renderTarget=D,!Se.__hasExternalTextures){let ce=Math.max(1,D.width>>Ee),se=Math.max(1,D.height>>Ee);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Ee,ae,ce,se,D.depth,0,Ae,oe,null):t.texImage2D(le,Ee,ae,ce,se,0,Ae,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Re(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,k.__webglTexture,0,qt(D)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,k.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(z,D,K){if(i.bindRenderbuffer(i.RENDERBUFFER,z),D.depthBuffer){let pe=D.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,Ee=M(D.stencilBuffer,le),Ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(D),Ee,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(D),Ee,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,z)}else{let pe=D.textures;for(let le=0;le<pe.length;le++){let Ee=pe[le],Ae=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),ae=v(Ee.internalFormat,Ae,oe,Ee.normalized,Ee.colorSpace);Re(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(D),ae,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(D),ae,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ae,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(z,D,K){let pe=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(D.depthTexture);le.__renderTarget=D;let Ee=pe?D.depthTexture.image[0]:D.depthTexture.image;(!le.__webglTexture||Ee.width!==D.width||Ee.height!==D.height)&&(Ee.width=D.width,Ee.height=D.height,D.depthTexture.needsUpdate=!0),pe?de(D.depthTexture,0):te(D.depthTexture,0);let Ae=le.__webglTexture,oe=qt(D),ae=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Se=D.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===Si)Re(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Ae,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Ae,0);else if(D.depthTexture.format===Ri)Re(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,Ae,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(z){let D=n.get(z),K=z.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==z.depthTexture){let pe=z.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),pe){let le=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),D.__depthDisposeCallback=le}D.__boundDepthTexture=pe}if(z.depthTexture&&!D.__autoAllocateDepthBuffer)if(K)for(let pe=0;pe<6;pe++)Xe(D.__webglFramebuffer[pe],z,pe);else z.texture.mipmaps.length>0?Xe(D.__webglFramebuffer[0],z,0):Xe(D.__webglFramebuffer,z,0);else if(K){D.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[pe]),D.__webglDepthbuffer[pe]===void 0)D.__webglDepthbuffer[pe]=i.createRenderbuffer(),lt(D.__webglDepthbuffer[pe],z,!1);else{let le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=D.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ee)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),lt(D.__webglDepthbuffer,z,!1);else{let le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(z,D,K){let pe=n.get(z);D!==void 0&&Pe(pe.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&bt(z)}function Ht(z){let D=z.texture,K=n.get(z),pe=n.get(D);z.addEventListener("dispose",I),R(z);let le=z.textures,Ee=z.isWebGLCubeRenderTarget===!0,Ae=le.length>1;if(Ae||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=D.version,o.memory.textures++),Ee){K.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(D.mipmaps.length>0){K.__webglFramebuffer[oe]=[];for(let ae=0;ae<D.mipmaps.length;ae++)K.__webglFramebuffer[oe][ae]=i.createFramebuffer()}else K.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(D.mipmaps.length>0){K.__webglFramebuffer=[];for(let oe=0;oe<D.mipmaps.length;oe++)K.__webglFramebuffer[oe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let oe=0,ae=le.length;oe<ae;oe++){let Se=n.get(le[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Re(z)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let oe=0;oe<le.length;oe++){let ae=le[oe];K.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[oe]);let Se=r.convert(ae.format,ae.colorSpace),k=r.convert(ae.type),ce=v(ae.internalFormat,Se,k,ae.normalized,ae.colorSpace,z.isXRRenderTarget===!0),se=qt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ce,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,K.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(K.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),yt(i.TEXTURE_CUBE_MAP,D);for(let oe=0;oe<6;oe++)if(D.mipmaps.length>0)for(let ae=0;ae<D.mipmaps.length;ae++)Pe(K.__webglFramebuffer[oe][ae],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else Pe(K.__webglFramebuffer[oe],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);E(D)?_(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let oe=0,ae=le.length;oe<ae;oe++){let Se=le[oe],k=n.get(Se),ce=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ce=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,k.__webglTexture),yt(ce,Se),Pe(K.__webglFramebuffer,z,Se,i.COLOR_ATTACHMENT0+oe,ce,0),E(Se)&&_(ce)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(oe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,pe.__webglTexture),yt(oe,D),D.mipmaps.length>0)for(let ae=0;ae<D.mipmaps.length;ae++)Pe(K.__webglFramebuffer[ae],z,D,i.COLOR_ATTACHMENT0,oe,ae);else Pe(K.__webglFramebuffer,z,D,i.COLOR_ATTACHMENT0,oe,0);E(D)?_(oe):D.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&bt(z)}function X(z){let D=z.textures;for(let K=0,pe=D.length;K<pe;K++){let le=D[K];if(E(le)&&le.mipmapsAutoUpdate===!0){let Ee=b(z),Ae=n.get(le).__webglTexture;t.bindTexture(Ee,Ae),_(Ee),t.unbindTexture()}}}let un=[];function Mt(z){if(z.samples>0){if(Re(z)===!1){let D=z.textures,K=z.width,pe=z.height,le=i.COLOR_BUFFER_BIT,Ee=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(z),oe=D.length>1;if(oe)for(let Se=0;Se<D.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<D.length;Se++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let k=n.get(D[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,K,pe,0,0,K,pe,le,i.NEAREST),c===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+Se),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&un.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<D.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let k=n.get(D[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let D=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function qt(z){return Math.min(s.maxSamples,z.samples)}function Re(z){let D=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function rn(z){let D=o.render.frame;u.get(z)!==D&&(u.set(z,D),z.update())}function Je(z,D){let K=z.colorSpace,pe=z.format,le=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==Cr&&K!==Kn&&(At.getTransfer(K)===Gt?(pe!==ci||le!==Hn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",K)),D}function st(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=B,this.getTextureUnits=G,this.setTextureUnits=Y,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=fe,this.setTextureCube=de,this.rebindTextures=wt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Re,this.dispose=P}function B_(i,e){function t(n,s=Kn){let r,o=At.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===yu)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===vu)return i.RGB;if(n===ci)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===oo||n===ao||n===co||n===lo)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===cc||n===lc||n===uc||n===hc||n===uo||n===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===cc)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uc)return r.COMPRESSED_R11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===Mc||n===_c||n===Ec||n===vc||n===bc||n===Sc||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Ac||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===ho||n===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:F_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ju,g={},y=t.getContextAttributes(),E=null,_=null,b=[],v=[],M=new re,S=null,R=null,T=new vn;T.viewport=new $t;let C=new vn;C.viewport=new $t;let I=[T,C],A=new Wa,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=b[$];return te===void 0&&(te=new Ys,b[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=b[$];return te===void 0&&(te=new Ys,b[$]=te),te.getGripSpace()},this.getHand=function($){let te=b[$];return te===void 0&&(te=new Ys,b[$]=te),te.getHandSpace()};function H($){let te=v.indexOf($.inputSource);if(te===-1)return;let ne=b[te];ne!==void 0&&(ne.update($.inputSource,$.frame,l||o),ne.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let $=0;$<b.length;$++){let te=v[$];te!==null&&(v[$]=null,b[$].disconnect(te))}w=null,P=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(E),d=null,f=null,h=null,s=null,_=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,fe=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Ri:Si,fe=y.stencil?ps:oi);let Ue={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Fn(f.textureWidth,f.textureHeight,{format:ci,type:Hn,depthTexture:new wi(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Fn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F($){for(let te=0;te<$.removed.length;te++){let ne=$.removed[te],fe=v.indexOf(ne);fe>=0&&(v[fe]=null,b[fe].disconnect(ne))}for(let te=0;te<$.added.length;te++){let ne=$.added[te],fe=v.indexOf(ne);if(fe===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=v.length){v.push(ne),fe=Ue;break}else if(v[Ue]===null){v[Ue]=ne,fe=Ue;break}if(fe===-1)break}let de=b[fe];de&&de.connect(ne)}}function L($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let te=$.near,ne=$.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),A.near=C.near=T.near=te,A.far=C.far=T.far=ne,(w!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),w=A.near,P=A.far),A.layers.mask=$.layers.mask|6,T.layers.mask=A.layers.mask&-5,C.layers.mask=A.layers.mask&-3;let fe=$.parent,de=A.cameras;L(A,fe);for(let Ue=0;Ue<de.length;Ue++)L(de[Ue],fe);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),B($,A,fe)};function B($,te,ne){ne===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(ne.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ss*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function($){return g[$]};let G=null;function Y($,te){if(u=te.getViewerPose(l||o),p=te,u!==null){let ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let fe=!1;ne.length!==A.cameras.length&&(A.cameras.length=0,fe=!0);for(let Qe=0;Qe<ne.length;Qe++){let yt=ne[Qe],vt=null;if(d!==null)vt=d.getViewport(yt);else{let be=h.getViewSubImage(f,yt);vt=be.viewport,Qe===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let ue=I[Qe];ue===void 0&&(ue=new vn,ue.layers.enable(Qe),ue.viewport=new $t,I[Qe]=ue),ue.matrix.fromArray(yt.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(yt.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(vt.x,vt.y,vt.width,vt.height),Qe===0&&(A.matrix.copy(ue.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),fe===!0&&A.cameras.push(ue)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Qe=h.getDepthInformation(ne[0]);Qe&&Qe.isValid&&Qe.texture&&m.init(Qe,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Qe=0;Qe<ne.length;Qe++){let yt=ne[Qe].camera;if(yt){let vt=g[yt];vt||(vt=new zr,g[yt]=vt);let ue=h.getCameraImage(yt);vt.sourceTexture=ue}}}}for(let ne=0;ne<b.length;ne++){let fe=v[ne],de=b[ne];fe!==null&&de!==void 0&&de.update(fe,te,l||o)}G&&G($,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let ee=new rf;ee.setAnimationLoop(Y),this.setAnimationLoop=function($){G=$},this.dispose=function(){}}},G_=new je,mf=new rt;mf.set(-1,0,0,0,1,0,0,0,1);function z_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Du(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,E,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,E):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),E=y.envMap,_=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,e,t,n){let s={},r={};function o(y,E){let _=E.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,E){let _=s[y.id];_===void 0&&(p(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",m));let b=E.program;n.updateUBOMapping(y,b);let v=e.render.frame;r[y.id]!==v&&(l(y),r[y.id]=v)}function c(y){let E=i.createBuffer(),_=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,M=_.length;v<M;v++){let S=_[v];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)u(S[R],v,R,b);else u(S,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,_,b){if(f(y,E,_,b)===!0){let v=y.__offset,M=y.value;if(Array.isArray(M)){let S=0;for(let R=0;R<M.length;R++){let T=M[R],C=x(T,!0);h(T,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function h(y,E,_){typeof y=="number"||typeof y=="boolean"?E[_]=y:y.isMatrix3?(E[_]=y.elements[0],E[_+1]=y.elements[1],E[_+2]=y.elements[2],E[_+3]=0,E[_+4]=y.elements[3],E[_+5]=y.elements[4],E[_+6]=y.elements[5],E[_+7]=0,E[_+8]=y.elements[6],E[_+9]=y.elements[7],E[_+10]=y.elements[8],E[_+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-_),_):y.toArray(E,_)}function f(y,E,_,b){let v=y.value,M=E+"_"+_;if(Array.isArray(v)){b[M]===void 0&&(b[M]=[]);let S=b[M],R=!1;for(let T=0;T<v.length;T++)d(v[T],S,T)===!0&&(R=!0);return R}return d(v,b,M)}function d(y,E,_){if(E[_]===void 0)return typeof y=="number"||typeof y=="boolean"?E[_]=y:ArrayBuffer.isView(y)?E[_]=y.slice():E[_]=y.clone(),!0;{let b=E[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return E[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let E=y.uniforms,_=0,b=16;for(let M=0,S=E.length;M<S;M++){let R=Array.isArray(E[M])?E[M]:[E[M]];for(let T=0,C=R.length;T<C;T++){let I=R[T],A=Array.isArray(I.value)?I.value:[I.value],w=Array.isArray(E[M])||Array.isArray(I.value),P=_;for(let N=0,F=A.length;N<F;N++){let L=A[N],B=x(L,w),G=_%b,Y=G%B.boundary,ee=G+Y;_+=Y,ee!==0&&b-ee<B.storage&&(_+=b-ee),N===0&&(P=_),_+=B.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((_-P)/Float32Array.BYTES_PER_ELEMENT),I.__offset=P}}let v=_%b;return v>0&&(_+=b-v),y.__size=_,y.__cache={},this}function x(y,E){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):et("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function W_(){return pi===null&&(pi=new Ur(k_,16,16,Vi,ai),pi.name="DFG_LUT",pi.minFilter=Ln,pi.magFilter=Ln,pi.wrapS=ui,pi.wrapT=ui,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Nc=class{constructor(e={}){let{canvas:t=b0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([nc,tc,ec]),g=new Set([Hn,oi,nr,ps,Ka,ja]),y=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,v=null,M=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,I=null,A=null,w=null,P=null;this._outputColorSpace=Nt;let H=0,N=0,F=null,L=-1,B=null,G=new $t,Y=new $t,ee=null,$=new j(0),te=0,ne=t.width,fe=t.height,de=1,Ue=null,xt=null,Qe=new $t(0,0,ne,fe),yt=new $t(0,0,ne,fe),vt=!1,ue=new Bi,be=new wa,_e=!1,Be=!1,Pe=new je,lt=new V,Xe=new $t,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Ht(){return F===null?de:1}let X=n;function un(U,W){return t.getContext(U,W)}let Mt,qt,Re,rn,Je,st,z,D,K,pe,le,Ee,Ae,oe,ae,Se,k,ce,se,we,Me,ve,Ye;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),X===null){let W="webgl2";if(X=un(W,U),X===null)throw un(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(U){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),nt("WebGLRenderer: "+U.message),U}function pt(){Mt=new tM(X),Mt.init(),Me=new B_(X,Mt),qt=new Wy(X,Mt,e,Me),Re=new N_(X,Mt),qt.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),A=X.createFramebuffer(),w=X.createFramebuffer(),P=X.createFramebuffer(),rn=new sM(X),Je=new E_,st=new U_(X,Mt,Re,Je,qt,Me,rn),z=new eM(T),D=new ox(X),ve=new Vy(X,D),K=new nM(X,D,rn,ve),pe=new oM(X,K,D,ve,rn),ce=new rM(X,qt,st),ae=new Xy(Je),le=new __(T,z,Mt,qt,ve,ae),Ee=new z_(T,Je),Ae=new b_,oe=new C_(Mt),k=new zy(T,z,Re,pe,p,c),Se=new H_(T,pe,qt),Ye=new V_(X,rn,qt,Re),se=new ky(X,Mt,rn),we=new iM(X,Mt,rn),rn.programs=le.programs,T.capabilities=qt,T.extensions=Mt,T.properties=Je,T.renderLists=Ae,T.shadowMap=Se,T.state=Re,T.info=rn}x!==Hn&&(R=new cM(x,t.width,t.height,a,s,r));let me=new Ku(T,X);this.xr=me,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let U=Mt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Mt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(U){U!==void 0&&(de=U,this.setSize(ne,fe,!1))},this.getSize=function(U){return U.set(ne,fe)},this.setSize=function(U,W,ie=!0){if(me.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=U,fe=W,t.width=Math.floor(U*de),t.height=Math.floor(W*de),ie===!0&&(t.style.width=U+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,U,W)},this.getDrawingBufferSize=function(U){return U.set(ne*de,fe*de).floor()},this.setDrawingBufferSize=function(U,W,ie){ne=U,fe=W,de=ie,t.width=Math.floor(U*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,U,W)},this.setEffects=function(U){if(x===Hn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let W=0;W<U.length;W++)if(U[W].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(G)},this.getViewport=function(U){return U.copy(Qe)},this.setViewport=function(U,W,ie,J){U.isVector4?Qe.set(U.x,U.y,U.z,U.w):Qe.set(U,W,ie,J),Re.viewport(G.copy(Qe).multiplyScalar(Ht()).round())},this.getScissor=function(U){return U.copy(yt)},this.setScissor=function(U,W,ie,J){U.isVector4?yt.set(U.x,U.y,U.z,U.w):yt.set(U,W,ie,J),Re.scissor(Y.copy(yt).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(U){Re.setScissorTest(vt=U)},this.setOpaqueSort=function(U){Ue=U},this.setTransparentSort=function(U){xt=U},this.getClearColor=function(U){return U.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(U=!0,W=!0,ie=!0){let J=0;if(U){let Q=!1;if(F!==null){let Ce=F.texture.format;Q=m.has(Ce)}if(Q){let Ce=F.texture.type,Oe=g.has(Ce),Te=k.getClearColor(),He=k.getClearAlpha(),Ve=Te.r,at=Te.g,Tt=Te.b;Oe?(y[0]=Ve,y[1]=at,y[2]=Tt,y[3]=He,X.clearBufferuiv(X.COLOR,0,y)):(E[0]=Ve,E[1]=at,E[2]=Tt,E[3]=He,X.clearBufferiv(X.COLOR,0,E))}else J|=X.COLOR_BUFFER_BIT}W&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),I=U},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),k.dispose(),Ae.dispose(),oe.dispose(),st.dispose(),Je.dispose(),z.dispose(),pe.dispose(),K.dispose(),ve.dispose(),Ye.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",nd),me.removeEventListener("sessionend",id),$i.stop()};function $e(U){U.preventDefault(),Ru("WebGLRenderer: Context Lost."),C=!0}function ft(){Ru("WebGLRenderer: Context Restored."),C=!1;let U=rn.autoReset,W=Se.enabled,ie=Se.autoUpdate,J=Se.needsUpdate,Q=Se.type;pt(),rn.autoReset=U,Se.enabled=W,Se.autoUpdate=ie,Se.needsUpdate=J,Se.type=Q}function Ie(U){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Vt(U){let W=U.target;W.removeEventListener("dispose",Vt),gn(W)}function gn(U){Ai(U),Je.remove(U)}function Ai(U){let W=Je.get(U).programs;W!==void 0&&(W.forEach(function(ie){le.releaseProgram(ie)}),U.isShaderMaterial&&le.releaseShaderCache(U))}this.renderBufferDirect=function(U,W,ie,J,Q,Ce){W===null&&(W=bt);let Oe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=Hm(U,W,ie,J,Q);Re.setMaterial(J,Oe);let He=ie.index,Ve=1;if(J.wireframe===!0){if(He=K.getWireframeAttribute(ie),He===void 0)return;Ve=2}let at=ie.drawRange,Tt=ie.attributes.position,Ge=at.start*Ve,Rt=(at.start+at.count)*Ve;Ce!==null&&(Ge=Math.max(Ge,Ce.start*Ve),Rt=Math.min(Rt,(Ce.start+Ce.count)*Ve)),He!==null?(Ge=Math.max(Ge,0),Rt=Math.min(Rt,He.count)):Tt!=null&&(Ge=Math.max(Ge,0),Rt=Math.min(Rt,Tt.count));let hn=Rt-Ge;if(hn<0||hn===1/0)return;ve.setup(Q,J,Te,ie,He);let Zt,Yt=se;if(He!==null&&(Zt=D.get(He),Yt=we,Yt.setIndex(Zt)),Q.isMesh)J.wireframe===!0?(Re.setLineWidth(J.wireframeLinewidth*Ht()),Yt.setMode(X.LINES)):Yt.setMode(X.TRIANGLES);else if(Q.isLine){let wn=J.linewidth;wn===void 0&&(wn=1),Re.setLineWidth(wn*Ht()),Q.isLineSegments?Yt.setMode(X.LINES):Q.isLineLoop?Yt.setMode(X.LINE_LOOP):Yt.setMode(X.LINE_STRIP)}else Q.isPoints?Yt.setMode(X.POINTS):Q.isSprite&&Yt.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let wn=Q._multiDrawStarts,ze=Q._multiDrawCounts,In=Q._multiDrawCount,Bt=He?D.get(He).bytesPerElement:1,Ji=Je.get(J).currentProgram.getUniforms();for(let Tn=0;Tn<In;Tn++)Ji.setValue(X,"_gl_DrawID",Tn),Yt.render(wn[Tn]/Bt,ze[Tn])}else if(Q.isInstancedMesh)Yt.renderInstances(Ge,hn,Q.count);else if(ie.isInstancedBufferGeometry){let wn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ze=Math.min(ie.instanceCount,wn);Yt.renderInstances(Ge,hn,ze)}else Yt.render(Ge,hn)};function td(U,W,ie,J){I!==null&&U.isNodeMaterial&&I.setObject(J,U),_e===!0&&ae.setState(U,ie,!1),U.transparent===!0&&U.side===Ot&&U.forceSinglePass===!1?(U.side=Sn,U.needsUpdate=!0,gr(U,W,J),U.side=di,U.needsUpdate=!0,gr(U,W,J),U.side=Ot):gr(U,W,J)}this.compile=function(U,W,ie=null){ie===null&&(ie=U),I!==null&&I.renderStart(U,W,ie),v=oe.get(ie),v.init(W),S.push(v),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),U!==ie&&U.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),v.setupLights(),I!==null&&I.updateLights(v.state.lightsArray),Be=this.localClippingEnabled,_e=ae.init(this.clippingPlanes,Be),_e===!0&&ae.setGlobalState(this.clippingPlanes,W),I!==null&&Se.render(v.state.shadowsArray,ie,W);let J=new Set;return U.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ce=Q.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){let Te=Ce[Oe];td(Te,ie,W,Q),J.add(Te)}else td(Ce,ie,W,Q),J.add(Ce)}),v=S.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(U,W,ie=null){let J=this.compile(U,W,ie);return new Promise(Q=>{function Ce(){if(J.forEach(function(Oe){let He=Je.get(Oe).currentProgram;(He===void 0||He.isReady())&&J.delete(Oe)}),J.size===0){Q(U);return}setTimeout(Ce,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let vl=null;function Lm(U){vl&&vl(U)}function nd(){$i.stop()}function id(){$i.start()}let $i=new rf;$i.setAnimationLoop(Lm),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(U){vl=U,me.setAnimationLoop(U),U===null?$i.stop():$i.start()},me.addEventListener("sessionstart",nd),me.addEventListener("sessionend",id),this.render=function(U,W){if(W!==void 0&&W.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(U,W);let ie=me.enabled===!0&&me.isPresenting===!0,J=R!==null&&(F===null||ie)&&R.begin(T,F);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,W,F),v=oe.get(U,S.length),v.init(W),v.state.textureUnits=st.getTextureUnits(),S.push(v),Pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?be.setFromArrayCamera(W):ue.setFromProjectionMatrix(Pe,Xn,W.reversedDepth),Be=this.localClippingEnabled,_e=ae.init(this.clippingPlanes,Be),b=Ae.get(U,M.length),b.init(),M.push(b),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Oe=T.xr.getDepthSensingMesh();Oe!==null&&bl(Oe,W,-1/0,T.sortObjects)}bl(U,W,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(v.state.lightsArray),T.sortObjects===!0&&b.sort(Ue,xt),wt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,wt&&k.addToRenderList(b,U),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ae.beginShadows();let Q=v.state.shadowsArray;if(Se.render(Q,U,W),_e===!0&&ae.endShadows(),(J&&R.hasRenderPass())===!1){let Oe=b.opaque,Te=b.transmissive;if(v.setupLights(),W.isArrayCamera){let He=W.cameras;if(Te.length>0)for(let Ve=0,at=He.length;Ve<at;Ve++){let Tt=He[Ve];rd(Oe,Te,U,Tt)}wt&&k.render(U);for(let Ve=0,at=He.length;Ve<at;Ve++){let Tt=He[Ve];sd(b,U,Tt,Tt.viewport)}}else Te.length>0&&rd(Oe,Te,U,W),wt&&k.render(U),sd(b,U,W)}F!==null&&N===0&&(st.updateMultisampleRenderTarget(F),st.updateRenderTargetMipmap(F)),J&&R.end(T),U.isScene===!0&&U.onAfterRender(T,U,W),ve.resetDefaultState(),L=-1,B=null,S.pop(),S.length>0?(v=S[S.length-1],st.setTextureUnits(v.state.textureUnits),_e===!0&&ae.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,I!==null&&I.renderEnd()};function bl(U,W,ie,J){if(U.visible===!1)return;if(U.layers.test(W.layers)){if(U.isGroup)ie=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(W);else if(U.isLight)v.pushLight(U),U.castShadow&&v.pushShadow(U);else if(U.isSprite){let Oe=W.isArrayCamera?be:ue;if(!U.frustumCulled||U.intersectsFrustum(Oe)){J&&Xe.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Pe);let Te=pe.update(U),He=U.material;He.visible&&b.push(U,Te,He,ie,Xe.z,null,W)}}else if(U.isMesh||U.isLine||U.isPoints){let Oe=W.isArrayCamera?be:ue;if(!U.frustumCulled||U.intersectsFrustum(Oe)){let Te=pe.update(U),He=U.material;if(J&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Xe.copy(U.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Xe.copy(Te.boundingSphere.center)),Xe.applyMatrix4(U.matrixWorld).applyMatrix4(Pe)),Array.isArray(He)){let Ve=Te.groups;for(let at=0,Tt=Ve.length;at<Tt;at++){let Ge=Ve[at],Rt=He[Ge.materialIndex];Rt&&Rt.visible&&b.push(U,Te,Rt,ie,Xe.z,Ge,W)}}else He.visible&&b.push(U,Te,He,ie,Xe.z,null,W)}}}let Ce=U.children;for(let Oe=0,Te=Ce.length;Oe<Te;Oe++)bl(Ce[Oe],W,ie,J)}function sd(U,W,ie,J){let{opaque:Q,transmissive:Ce,transparent:Oe}=U;v.setupLightsView(ie),_e===!0&&ae.setGlobalState(T.clippingPlanes,ie),J&&Re.viewport(G.copy(J)),Q.length>0&&Oo(Q,W,ie),Ce.length>0&&Oo(Ce,W,ie),Oe.length>0&&Oo(Oe,W,ie),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function rd(U,W,ie,J){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[J.id]===void 0){let Ge=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[J.id]=new Fn(1,1,{generateMipmaps:!0,type:Ge?ai:Hn,minFilter:Ti,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ce=v.state.transmissionRenderTarget[J.id],Oe=J.viewport||G;Ce.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let Te=T.getRenderTarget(),He=T.getActiveCubeFace(),Ve=T.getActiveMipmapLevel();T.setRenderTarget(Ce),T.getClearColor($),te=T.getClearAlpha(),te<1&&T.setClearColor(16777215,.5),T.clear(),wt&&k.render(ie);let at=T.toneMapping;T.toneMapping=fi;let Tt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),_e===!0&&ae.setGlobalState(T.clippingPlanes,J),Oo(U,ie,J),st.updateMultisampleRenderTarget(Ce),st.updateRenderTargetMipmap(Ce),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Rt=0,hn=W.length;Rt<hn;Rt++){let Zt=W[Rt],{object:Yt,geometry:wn,material:ze,group:In}=Zt;if(ze.side===Ot&&Yt.layers.test(J.layers)){let Bt=ze.side;ze.side=Sn,ze.needsUpdate=!0,od(Yt,ie,J,wn,ze,In),ze.side=Bt,ze.needsUpdate=!0,Ge=!0}}Ge===!0&&(st.updateMultisampleRenderTarget(Ce),st.updateRenderTargetMipmap(Ce))}T.setRenderTarget(Te,He,Ve),T.setClearColor($,te),Tt!==void 0&&(J.viewport=Tt),T.toneMapping=at}function Oo(U,W,ie){let J=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Ce=U.length;Q<Ce;Q++){let Oe=U[Q],{object:Te,geometry:He,group:Ve}=Oe,at=Oe.material;at.allowOverride===!0&&J!==null&&(at=J),Te.layers.test(ie.layers)&&od(Te,W,ie,He,at,Ve)}}function od(U,W,ie,J,Q,Ce){I!==null&&Q.isNodeMaterial&&I.setObject(U,Q),U.onBeforeRender(T,W,ie,J,Q,Ce),U.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Q.onBeforeRender(T,W,ie,J,U,Ce),Q.transparent===!0&&Q.side===Ot&&Q.forceSinglePass===!1?(Q.side=Sn,Q.needsUpdate=!0,T.renderBufferDirect(ie,W,J,Q,U,Ce),Q.side=di,Q.needsUpdate=!0,T.renderBufferDirect(ie,W,J,Q,U,Ce),Q.side=Ot):T.renderBufferDirect(ie,W,J,Q,U,Ce),U.onAfterRender(T,W,ie,J,Q,Ce)}function ad(U){let W=0;for(let ie of U)ie.texture!==null&&W++;return W}function gr(U,W,ie){W.isScene!==!0&&(W=bt);let J=Je.get(U),Q=v.state.lights,Ce=v.state.shadowsArray,Oe=Q.state.version,Te=le.getParameters(U,Q.state,Ce,W,ie,v.state.lightProbeGridArray),He=le.getProgramCacheKey(Te),Ve=J.programs;J.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let at=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;J.envMap=z.get(U.envMap||J.environment,at),J.envMapRotation=J.environment!==null&&U.envMap===null?W.environmentRotation:U.envMapRotation,Ve===void 0&&(U.addEventListener("dispose",Vt),Ve=new Map,J.programs=Ve,J.programVariants=new Map);let Tt=Ve.get(He);if(Tt!==void 0){if(J.currentProgram===Tt&&J.lightsStateVersion===Oe)return ld(U,Te),Tt}else Te.uniforms=le.getUniforms(U),I!==null&&U.isNodeMaterial&&I.build(U,ie,Te),U.onBeforeCompile(Te,T),Tt=le.acquireProgram(Te,He),Ve.set(He,Tt),J.uniforms=Te.uniforms;let Ge=J.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ge.clippingPlanes=ae.uniform),ld(U,Te),J.needsLights=Um(U),J.lightsStateVersion=Oe,J.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.lightProbe.value=Q.state.probe,Ge.sunLights.value=Q.state.sun,Ge.sunLightShadows.value=Q.state.sunShadow,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ge.sunShadowCascade.value=Q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=ad(v.state.lightProbeGridArray),J.currentProgram=Tt,J.uniformsList=null,Tt}function Dm(U,W,ie,J,Q){let Ce=Je.get(U),Oe=Ce.currentProgram.id+","+J+","+Q,Te=Ce.programVariants.get(Oe);return Te===void 0?(Te=gr(U,W,ie),Ce.programVariants.set(Oe,Te)):(Ce.currentProgram=Te,Ce.uniformsList=null,Ce.outputColorSpace=J,Ce.toneMapping=Q),Te}function cd(U){if(U.uniformsList===null){let W=U.currentProgram.getUniforms();U.uniformsList=ir.seqWithValue(W.seq,U.uniforms)}return U.uniformsList}function ld(U,W){let ie=Je.get(U);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function Hm(U,W,ie,J,Q){W.isScene!==!0&&(W=bt),st.resetTextureUnits();let Ce=W.fog,Oe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Te=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:At.workingColorSpace,He=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ve=z.get(J.envMap||Oe,He),at=J.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Tt=!!ie.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ge=!!ie.morphAttributes.position,Rt=!!ie.morphAttributes.normal,hn=!!ie.morphAttributes.color,Zt=fi;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Zt=T.toneMapping);let Yt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,wn=Yt!==void 0?Yt.length:0,ze=Je.get(J),In=v.state.lights;if(_e===!0&&(Be===!0||U!==B)){let nn=U===B&&J.id===L;ae.setState(J,U,nn)}let Bt=!1,Ji=!1;J.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==In.state.version||Q.isBatchedMesh&&ze.batching===!1||!Q.isBatchedMesh&&ze.batching===!0||Q.isBatchedMesh&&ze.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&ze.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&ze.instancing===!1||!Q.isInstancedMesh&&ze.instancing===!0||Q.isSkinnedMesh&&ze.skinning===!1||!Q.isSkinnedMesh&&ze.skinning===!0||Q.isInstancedMesh&&ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ze.instancingMorph===!1&&Q.morphTexture!==null||ze.envMap!==Ve||J.fog===!0&&ze.fog!==Ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ae.numPlanes||ze.numIntersection!==ae.numIntersection)||ze.vertexAlphas!==at||ze.vertexTangents!==Tt||ze.morphTargets!==Ge||ze.morphNormals!==Rt||ze.morphColors!==hn||ze.morphTargetsCount!==wn||ze.numLightProbeGrids!==ad(v.state.lightProbeGridArray)?Bt=!0:(ze.outputColorSpace!==Te||ze.toneMapping!==Zt)&&(Ji=!0):(Bt=!0,ze.__version=J.version);let Tn=ze.currentProgram;(Bt===!0||Ji===!0)&&(Tn=Ji===!0?Dm(J,W,Q,Te,Zt):gr(J,W,Q),I&&J.isNodeMaterial&&I.onUpdateProgram(J,Tn,ze));let Go=!1,Ci=!1,Ki=!1,Lt=Tn.getUniforms(),En=ze.uniforms;if(Re.useProgram(Tn.program)&&(Go=!0,Ci=!0,Ki=!0),J.id!==L&&(L=J.id,Ci=!0),Go||B!==U){Re.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Lt.setValue(X,"projectionMatrix",U.projectionMatrix),Lt.setValue(X,"viewMatrix",U.matrixWorldInverse);let xn=Lt.map.cameraPosition;xn!==void 0&&xn.setValue(X,lt.setFromMatrixPosition(U.matrixWorld)),qt.logarithmicDepthBuffer&&Lt.setValue(X,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Lt.setValue(X,"isOrthographic",U.isOrthographicCamera===!0),B!==U&&(B=U,Ci=!0,Ki=!0)}if(ze.needsLights&&(In.state.sunShadowMap.length>0&&Lt.setValue(X,"sunShadowMap",In.state.sunShadowMap,st),In.state.directionalShadowMap.length>0&&Lt.setValue(X,"directionalShadowMap",In.state.directionalShadowMap,st),In.state.spotShadowMap.length>0&&Lt.setValue(X,"spotShadowMap",In.state.spotShadowMap,st),In.state.pointShadowMap.length>0&&Lt.setValue(X,"pointShadowMap",In.state.pointShadowMap,st)),Q.isSkinnedMesh){Lt.setOptional(X,Q,"bindMatrix"),Lt.setOptional(X,Q,"bindMatrixInverse");let nn=Q.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Lt.setValue(X,"boneTexture",nn.boneTexture,st))}Q.isBatchedMesh&&(Lt.setOptional(X,Q,"batchingTexture"),Lt.setValue(X,"batchingTexture",Q._matricesTexture,st),Lt.setOptional(X,Q,"batchingIdTexture"),Lt.setValue(X,"batchingIdTexture",Q._indirectTexture,st),Lt.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Lt.setValue(X,"batchingColorTexture",Q._colorsTexture,st));let ti=ie.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ce.update(Q,ie,Tn),(Ci||ze.receiveShadow!==Q.receiveShadow)&&(ze.receiveShadow=Q.receiveShadow,Lt.setValue(X,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(En.envMapIntensity.value=W.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=W_()),Ci){if(Lt.setValue(X,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&Nm(En,Ki),Ce&&J.fog===!0&&Ee.refreshFogUniforms(En,Ce),Ee.refreshMaterialUniforms(En,J,de,fe,v.state.transmissionRenderTarget[U.id]),ze.needsLights&&ze.numLightProbeGrids>0){let nn=_,xn=0;for(let xi of v.state.lightProbeGridArray)xi.texture!==null&&(nn.textures[xn]=xi.texture,nn.min[xn]=xi.boundingBox.min,nn.max[xn]=xi.boundingBox.max,nn.resolution[xn]=xi.resolution,xn++);for(let xi in nn)nn[xi].length=xn;En.probesSH.value=nn.textures,En.probesMin.value=nn.min,En.probesMax.value=nn.max,En.probesResolution.value=nn.resolution}ir.upload(X,cd(ze),En,st)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ir.upload(X,cd(ze),En,st),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Lt.setValue(X,"center",Q.center),Lt.setValue(X,"modelViewMatrix",Q.modelViewMatrix),Lt.setValue(X,"normalMatrix",Q.normalMatrix),Lt.setValue(X,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let nn=J.uniformsGroups;for(let xn=0,xi=nn.length;xn<xi;xn++){let hd=nn[xn];Ye.update(hd,Tn),Ye.bind(hd,Tn)}}return Tn}function Nm(U,W){U.ambientLightColor.needsUpdate=W,U.lightProbe.needsUpdate=W,U.sunLights.needsUpdate=W,U.sunLightShadows.needsUpdate=W,U.directionalLights.needsUpdate=W,U.directionalLightShadows.needsUpdate=W,U.pointLights.needsUpdate=W,U.pointLightShadows.needsUpdate=W,U.spotLights.needsUpdate=W,U.spotLightShadows.needsUpdate=W,U.rectAreaLights.needsUpdate=W,U.hemisphereLights.needsUpdate=W}function Um(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(U,W,ie){let J=Je.get(U);J.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Je.get(U.texture).__webglTexture=W,Je.get(U.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ie,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,W){let ie=Je.get(U);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(U,W=0,ie=0){F=U,H=W,N=ie;let J=null,Q=!1,Ce=!1;if(U){let Te=Je.get(U);if(Te.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(X.FRAMEBUFFER,Te.__webglFramebuffer),G.copy(U.viewport),Y.copy(U.scissor),ee=U.scissorTest,Re.viewport(G),Re.scissor(Y),Re.setScissorTest(ee),L=-1;return}else if(Te.__webglFramebuffer===void 0)st.setupRenderTarget(U);else if(Te.__hasExternalTextures)st.rebindTextures(U,Je.get(U.texture).__webglTexture,Je.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let at=U.depthTexture;if(Te.__boundDepthTexture!==at){if(at!==null&&Je.has(at)&&(U.width!==at.image.width||U.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(U)}}let He=U.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ce=!0);let Ve=Je.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ve[W])?J=Ve[W][ie]:J=Ve[W],Q=!0):U.samples>0&&st.useMultisampledRTT(U)===!1?J=Je.get(U).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[ie]:J=Ve,G.copy(U.viewport),Y.copy(U.scissor),ee=U.scissorTest}else G.copy(Qe).multiplyScalar(de).floor(),Y.copy(yt).multiplyScalar(de).floor(),ee=vt;if(ie!==0&&(J=A),Re.bindFramebuffer(X.FRAMEBUFFER,J)&&Re.drawBuffers(U,J),Re.viewport(G),Re.scissor(Y),Re.setScissorTest(ee),Q){let Te=Je.get(U.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,ie)}else if(Ce){let Te=W;for(let He=0;He<U.textures.length;He++){let Ve=Je.get(U.textures[He]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+He,Ve.__webglTexture,ie,Te)}}else if(U!==null&&ie!==0){let Te=Je.get(U.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Te.__webglTexture,ie)}L=-1};function ud(U){let W=Je.get(U);return(W.__readFormat!==U.format||W.__readType!==U.type)&&(W.__readFormat=U.format,W.__readType=U.type,W.__formatReadable=qt.textureFormatReadable(U.format),W.__typeReadable=qt.textureTypeReadable(U.type)),W}this.readRenderTargetPixels=function(U,W,ie,J,Q,Ce,Oe,Te=0){if(!(U&&U.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Je.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(He=He[Oe],Array.isArray(He)&&(He=He[0])),He){Re.bindFramebuffer(X.FRAMEBUFFER,He);try{let Ve=U.textures[Te],at=Ve.format,Tt=Ve.type;U.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);let Ge=ud(Ve);if(Ge.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=U.width-J&&ie>=0&&ie<=U.height-Q&&X.readPixels(W,ie,J,Q,Me.convert(at),Me.convert(Tt),Ce)}finally{let Ve=F!==null?Je.get(F).__webglFramebuffer:null;Re.bindFramebuffer(X.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(U,W,ie,J,Q,Ce,Oe,Te=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Je.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(He=He[Oe],Array.isArray(He)&&(He=He[0])),He)if(W>=0&&W<=U.width-J&&ie>=0&&ie<=U.height-Q){Re.bindFramebuffer(X.FRAMEBUFFER,He);let Ve=U.textures[Te],at=Ve.format,Tt=Ve.type;U.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);let Ge=ud(Ve);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Rt),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(W,ie,J,Q,Me.convert(at),Me.convert(Tt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let hn=F!==null?Je.get(F).__webglFramebuffer:null;Re.bindFramebuffer(X.FRAMEBUFFER,hn);let Zt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await w0(X,Zt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Rt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Rt),X.deleteSync(Zt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,W=null,ie=0){let J=Math.pow(2,-ie),Q=Math.floor(U.image.width*J),Ce=Math.floor(U.image.height*J),Oe=W!==null?W.x:0,Te=W!==null?W.y:0;st.setTexture2D(U,0),X.copyTexSubImage2D(X.TEXTURE_2D,ie,0,0,Oe,Te,Q,Ce),Re.unbindTexture()},this.copyTextureToTexture=function(U,W,ie=null,J=null,Q=0,Ce=0){let Oe,Te,He,Ve,at,Tt,Ge,Rt,hn,Zt=U.isCompressedTexture?U.mipmaps[Ce]:U.image;if(ie!==null)Oe=ie.max.x-ie.min.x,Te=ie.max.y-ie.min.y,He=ie.isBox3?ie.max.z-ie.min.z:1,Ve=ie.min.x,at=ie.min.y,Tt=ie.isBox3?ie.min.z:0;else{let Lt=Math.pow(2,-Q);Oe=Math.floor(Zt.width*Lt),Te=Math.floor(Zt.height*Lt),U.isDataArrayTexture?He=Zt.depth:U.isData3DTexture?He=Math.floor(Zt.depth*Lt):He=1,Ve=0,at=0,Tt=0}J!==null?(Ge=J.x,Rt=J.y,hn=J.z):(Ge=0,Rt=0,hn=0);let Yt=Me.convert(W.format),wn=Me.convert(W.type),ze;W.isData3DTexture?(st.setTexture3D(W,0),ze=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(st.setTexture2DArray(W,0),ze=X.TEXTURE_2D_ARRAY):(st.setTexture2D(W,0),ze=X.TEXTURE_2D),Re.activeTexture(X.TEXTURE0),Re.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Re.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Re.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let In=Re.getParameter(X.UNPACK_ROW_LENGTH),Bt=Re.getParameter(X.UNPACK_IMAGE_HEIGHT),Ji=Re.getParameter(X.UNPACK_SKIP_PIXELS),Tn=Re.getParameter(X.UNPACK_SKIP_ROWS),Go=Re.getParameter(X.UNPACK_SKIP_IMAGES);Re.pixelStorei(X.UNPACK_ROW_LENGTH,Zt.width),Re.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Zt.height),Re.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),Re.pixelStorei(X.UNPACK_SKIP_ROWS,at),Re.pixelStorei(X.UNPACK_SKIP_IMAGES,Tt);let Ci=U.isDataArrayTexture||U.isData3DTexture,Ki=W.isDataArrayTexture||W.isData3DTexture;if(U.isDepthTexture){let Lt=Je.get(U),En=Je.get(W),ti=Je.get(Lt.__renderTarget),nn=Je.get(En.__renderTarget);Re.bindFramebuffer(X.READ_FRAMEBUFFER,ti.__webglFramebuffer),Re.bindFramebuffer(X.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let xn=0;xn<He;xn++)Ci&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(U).__webglTexture,Q,Tt+xn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(W).__webglTexture,Ce,hn+xn)),X.blitFramebuffer(Ve,at,Ve+Oe,at+Te,Ge,Rt,Ge+Oe,Rt+Te,X.DEPTH_BUFFER_BIT,X.NEAREST);Re.bindFramebuffer(X.READ_FRAMEBUFFER,null),Re.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||U.isRenderTargetTexture||Je.has(U)){let Lt=Je.get(U),En=Je.get(W);Re.bindFramebuffer(X.READ_FRAMEBUFFER,w),Re.bindFramebuffer(X.DRAW_FRAMEBUFFER,P);for(let ti=0;ti<He;ti++)Ci?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Lt.__webglTexture,Q,Tt+ti):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Lt.__webglTexture,Q),Ki?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,En.__webglTexture,Ce,hn+ti):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,En.__webglTexture,Ce),Q!==0?X.blitFramebuffer(Ve,at,Ve+Oe,at+Te,Ge,Rt,Ge+Oe,Rt+Te,X.COLOR_BUFFER_BIT,X.NEAREST):Ki?X.copyTexSubImage3D(ze,Ce,Ge,Rt,hn+ti,Ve,at,Oe,Te):X.copyTexSubImage2D(ze,Ce,Ge,Rt,Ve,at,Oe,Te);Re.bindFramebuffer(X.READ_FRAMEBUFFER,null),Re.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ki?U.isDataTexture||U.isData3DTexture?X.texSubImage3D(ze,Ce,Ge,Rt,hn,Oe,Te,He,Yt,wn,Zt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(ze,Ce,Ge,Rt,hn,Oe,Te,He,Yt,Zt.data):X.texSubImage3D(ze,Ce,Ge,Rt,hn,Oe,Te,He,Yt,wn,Zt):U.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ce,Ge,Rt,Oe,Te,Yt,wn,Zt.data):U.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ce,Ge,Rt,Zt.width,Zt.height,Yt,Zt.data):X.texSubImage2D(X.TEXTURE_2D,Ce,Ge,Rt,Oe,Te,Yt,wn,Zt);Re.pixelStorei(X.UNPACK_ROW_LENGTH,In),Re.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Bt),Re.pixelStorei(X.UNPACK_SKIP_PIXELS,Ji),Re.pixelStorei(X.UNPACK_SKIP_ROWS,Tn),Re.pixelStorei(X.UNPACK_SKIP_IMAGES,Go),Ce===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(ze),Re.unbindTexture()},this.initRenderTarget=function(U){Je.get(U).__webglFramebuffer===void 0&&st.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?st.setTextureCube(U,0):U.isData3DTexture?st.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?st.setTexture2DArray(U,0):st.setTexture2D(U,0),Re.unbindTexture()},this.resetState=function(){H=0,N=0,F=null,Re.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Fc=class extends rs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Qt;e.deleteAttribute("uv");let t=new ge({side:Sn}),n=new ge,s=new eo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new O(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Fr(e,n,6),a=new en;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new O(e,or(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new O(e,or(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new O(e,or(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new O(e,or(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new O(e,or(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new O(e,or(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function or(i){return new Jr({color:0,emissive:16777215,emissiveIntensity:i})}function gf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Wt(i=512,e=1){let[t,n]=gf(i,i),s=n.createImageData(i,i),r=1337,o=()=>(r=r*16807%2147483647)/2147483647;for(let c=0;c<i*i;c++){let l=128+(o()-.5)*90*e;s.data[c*4]=s.data[c*4+1]=s.data[c*4+2]=l,s.data[c*4+3]=255}n.putImageData(s,0,0),n.filter="blur(0.6px)",n.drawImage(t,0,0);let a=new on(t);return a.wrapS=a.wrapT=qn,a.repeat.set(3,3),a.colorSpace=Kn,a}function xf(i=512){let[e,t]=gf(i,i);t.fillStyle="#808080",t.fillRect(0,0,i,i);let n=99,s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<2600;o++){let a=s()*i,c=s()*i,l=2+s()*7,u=t.createRadialGradient(a,c,0,a,c,l),h=s()>.5?255:0;u.addColorStop(0,`rgba(${h},${h},${h},0.16)`),u.addColorStop(1,`rgba(${h},${h},${h},0)`),t.fillStyle=u,t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill()}let r=new on(e);return r.wrapS=r.wrapT=qn,r.repeat.set(4,1),r.colorSpace=Kn,r}var yo=new V;function jn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;yo.copy(e),yo[n]=0,yo.normalize();let l=.5*o/(o+a),u=1-yo.angleTo(i)/c;return Math.sign(yo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Mo=class i extends Qt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new V,m=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*r,h[g+1]=u.y*Math.sign(c.y)+l.y*r,h[g+2]=u.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=jn(x,l,"z","y",r,n),d[y+1]=1-jn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-jn(x,l,"z","y",r,n),d[y+1]=1-jn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-jn(x,l,"x","z",r,e),d[y+1]=jn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-jn(x,l,"x","z",r,e),d[y+1]=1-jn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-jn(x,l,"x","y",r,e),d[y+1]=1-jn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=jn(x,l,"x","y",r,e),d[y+1]=1-jn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var yf=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),e);function X_(i,e,t,n){return new re(i*yf(Math.cos(n),2/t),e*yf(Math.sin(n),2/t))}function Jt(i,e,t,n,{rings:s=18,seg:r=128,flipU:o=!1}={}){let a=[],c=[],l=[];a.push(0,0,n(0,0)),c.push(.5,.5);for(let h=1;h<=s;h++){let f=h/s;for(let d=0;d<r;d++){let p=X_(i,e,t,d/r*Math.PI*2).multiplyScalar(f);a.push(p.x,p.y,n(p.x/i,p.y/e)),c.push(o?.5-p.x/(2*i):.5+p.x/(2*i),.5+p.y/(2*e))}}for(let h=0;h<r;h++)l.push(0,1+h,1+(h+1)%r);for(let h=1;h<s;h++){let f=1+(h-1)*r,d=1+h*r;for(let p=0;p<r;p++){let x=(p+1)%r;l.push(f+p,d+p,d+x,f+p,d+x,f+x)}}let u=new zt;return u.setAttribute("position",new Ke(a,3)),u.setAttribute("uv",new Ke(c,2)),u.setIndex(l),u.computeVertexNormals(),u}var bR=Wt(),SR=xf();function Kt(i=[22,28]){return new $n({transparent:!0,depthWrite:!1,blending:io,uniforms:{uTime:{value:0},uColor:{value:new j(5941759)},uHover:{value:new re(-9,-9)},uHoverAmt:{value:0},uRipple:{value:new V(.5,.5,-10)},uSwipe:{value:new $t(0,0,0,-10)},uEnabled:{value:1},uGrid:{value:new re(i[0],i[1])}},vertexShader:`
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
    `})}var xs={a:.33,b:.45,n:2.25,depth:.2,bevel:.075,bevelSize:.055,taper:.075},wR=xs.a+xs.bevelSize,TR=xs.b+xs.bevelSize,RR=xs.bevel,AR=xs.depth+2*xs.bevel;var ys={},Ne=(i,e)=>ys[i]||(ys[i]=e()),ju=()=>Object.keys(ys);function Mf(i){let e={},t=[];for(let n of i){let s=ys[n],r={};for(let[o,a]of Object.entries(s.attributes))r[o]={array:a.array,itemSize:a.itemSize,normalized:a.normalized},t.push(a.array.buffer);s.index&&t.push(s.index.array.buffer),e[n]={attrs:r,index:s.index?s.index.array:null,groups:s.groups},delete ys[n]}return{data:e,transfer:t}}function _f(i){for(let[e,t]of Object.entries(i)){if(ys[e])continue;let n=new zt;for(let[s,r]of Object.entries(t.attrs))n.setAttribute(s,new cn(r.array,r.itemSize,r.normalized));t.index&&n.setIndex(new cn(t.index,1));for(let s of t.groups)n.addGroup(s.start,s.count,s.materialIndex);n.computeBoundingSphere(),n.computeBoundingBox(),ys[e]=n}}var mn=(i,e,t,n)=>(s,r,o)=>Math.hypot(s-i,r-e,o-t)-n,tt=(i,e,t,n,s,r)=>(o,a,c)=>{let l=(o-i)/n,u=(a-e)/s,h=(c-t)/r,f=Math.hypot(l,u,h),d=Math.hypot(l/n,u/s,h/r);return d<1e-9?-Math.min(n,s,r):f*(f-1)/d},qe=(i,e,t,n,s,r,o)=>(a,c,l)=>{let u=a-i,h=c-e,f=l-t,d=n-i,p=s-e,x=r-t,m=Math.max(0,Math.min(1,(u*d+h*p+f*x)/(d*d+p*p+x*x)));return Math.hypot(u-d*m,h-p*m,f-x*m)-o},Nn=(i,e,t,n,s,r)=>(o,a,c)=>{let l=Math.hypot(a-e,c-t)-n+r,u=Math.abs(o-i)-s+r;return Math.min(Math.max(l,u),0)+Math.hypot(Math.max(l,0),Math.max(u,0))-r},Et=(i,e,t,n,s,r,o)=>(a,c,l)=>{let u=Math.abs(a-i)-n+o,h=Math.abs(c-e)-s+o,f=Math.abs(l-t)-r+o;return Math.hypot(Math.max(u,0),Math.max(h,0),Math.max(f,0))+Math.min(Math.max(u,h,f),0)-o};function Qu(i,e,t,n,s){let r=Math.abs(i)-t+s,o=Math.abs(e)-n+s;return Math.hypot(Math.max(r,0),Math.max(o,0))+Math.min(Math.max(r,o),0)-s}var it=(i,e,t,n,s,r)=>(o,a,c)=>{let l=Qu(o,c,i,e,t),u=(n+s)/2,h=(s-n)/2,f=l+r,d=Math.abs(a-u)-h+r;return Math.min(Math.max(f,d),0)+Math.hypot(Math.max(f,0),Math.max(d,0))-r};var ye=(i,e,t)=>{if(t<=0)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25},Z=(i,e,t)=>-ye(-i,-e,t),ar=(i,...e)=>(t,n,s)=>e.reduce((r,o,a)=>a===0?o(t,n,s):ye(r,o(t,n,s),i),0);var q_=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function De(i,e,t,n,{classify:s=null,mix:r=null,uvScale:o=3}={}){let a=Math.ceil((t[0]-e[0])/n)+1,c=Math.ceil((t[1]-e[1])/n)+1,l=Math.ceil((t[2]-e[2])/n)+1,u=new Float32Array(a*c*l),h=(A,w,P)=>A+a*(w+c*P);for(let A=0;A<l;A++){let w=e[2]+A*n;for(let P=0;P<c;P++){let H=e[1]+P*n;for(let N=0;N<a;N++)u[h(N,P,A)]=i(e[0]+N*n,H,w)}}let f=new Int32Array((a-1)*(c-1)*(l-1)).fill(-1),d=(A,w,P)=>A+(a-1)*(w+(c-1)*P),p=[],x=new Float32Array(8);for(let A=0;A<l-1;A++)for(let w=0;w<c-1;w++)for(let P=0;P<a-1;P++){let H=0;for(let G=0;G<8;G++)x[G]=u[h(P+(G&1),w+(G>>1&1),A+(G>>2&1))],x[G]<0&&(H|=1<<G);if(H===0||H===255)continue;let N=0,F=0,L=0,B=0;for(let[G,Y]of q_){if(x[G]<0==x[Y]<0)continue;let ee=x[G]/(x[G]-x[Y]);N+=(G&1)+((Y&1)-(G&1))*ee,F+=(G>>1&1)+((Y>>1&1)-(G>>1&1))*ee,L+=(G>>2&1)+((Y>>2&1)-(G>>2&1))*ee,B++}f[d(P,w,A)]=p.length/3,p.push(e[0]+(P+N/B)*n,e[1]+(w+F/B)*n,e[2]+(A+L/B)*n)}let m=n*.25,g=(A,w,P,H)=>{H[0]=i(A+m,w,P)-i(A-m,w,P),H[1]=i(A,w+m,P)-i(A,w-m,P),H[2]=i(A,w,P+m)-i(A,w,P-m);let N=Math.hypot(H[0],H[1],H[2])||1;H[0]/=N,H[1]/=N,H[2]/=N},y=[0,0,0],E=new Float32Array(p.length);for(let A=0;A<p.length;A+=3){for(let w=0;w<2;w++){let P=i(p[A],p[A+1],p[A+2]);g(p[A],p[A+1],p[A+2],y);let H=Math.max(-n,Math.min(n,P));p[A]-=y[0]*H,p[A+1]-=y[1]*H,p[A+2]-=y[2]*H}g(p[A],p[A+1],p[A+2],y),E[A]=y[0],E[A+1]=y[1],E[A+2]=y[2]}let _=[],b=(A,w,P)=>{let H=p[A*3],N=p[A*3+1],F=p[A*3+2],L=p[w*3]-H,B=p[w*3+1]-N,G=p[w*3+2]-F,Y=p[P*3]-H,ee=p[P*3+1]-N,$=p[P*3+2]-F,te=B*$-G*ee,ne=G*Y-L*$,fe=L*ee-B*Y,de=E[A*3]+E[w*3]+E[P*3],Ue=E[A*3+1]+E[w*3+1]+E[P*3+1],xt=E[A*3+2]+E[w*3+2]+E[P*3+2];te*de+ne*Ue+fe*xt<0?_.push(A,P,w):_.push(A,w,P)},v=(A,w,P,H)=>{A<0||w<0||P<0||H<0||(b(A,w,P),b(A,P,H))};for(let A=1;A<l-1;A++)for(let w=1;w<c-1;w++)for(let P=0;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P+1,w,A)]<0&&v(f[d(P,w-1,A-1)],f[d(P,w,A-1)],f[d(P,w,A)],f[d(P,w-1,A)]);for(let A=1;A<l-1;A++)for(let w=0;w<c-1;w++)for(let P=1;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P,w+1,A)]<0&&v(f[d(P-1,w,A-1)],f[d(P,w,A-1)],f[d(P,w,A)],f[d(P-1,w,A)]);for(let A=0;A<l-1;A++)for(let w=1;w<c-1;w++)for(let P=1;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P,w,A+1)]<0&&v(f[d(P-1,w-1,A)],f[d(P,w-1,A)],f[d(P,w,A)],f[d(P-1,w,A)]);let M=new Float32Array(p.length/3*2);for(let A=0,w=0;A<p.length;A+=3,w+=2){let P=Math.abs(E[A]),H=Math.abs(E[A+1]),N=Math.abs(E[A+2]);P>=H&&P>=N?(M[w]=p[A+2]*o,M[w+1]=p[A+1]*o):H>=N?(M[w]=p[A]*o,M[w+1]=p[A+2]*o):(M[w]=p[A]*o,M[w+1]=p[A+1]*o)}let S=new zt;if(S.setAttribute("position",new Ke(p,3)),S.setAttribute("normal",new Ke(E,3)),S.setAttribute("uv",new Ke(M,2)),r){let A=new Float32Array(p.length/3);for(let w=0;w<p.length;w+=3)A[w/3]=r(p[w],p[w+1],p[w+2],E[w],E[w+1],E[w+2]);S.setAttribute("aMix",new Ke(A,1))}if(!s)return S.setIndex(new cn(Uint32Array.from(_),1)),S;let R=[];for(let A=0;A<_.length;A+=3){let w=_[A]*3,P=_[A+1]*3,H=_[A+2]*3,N=s((p[w]+p[P]+p[H])/3,(p[w+1]+p[P+1]+p[H+1])/3,(p[w+2]+p[P+2]+p[H+2])/3,(E[w]+E[P]+E[H])/3,(E[w+1]+E[P+1]+E[H+1])/3,(E[w+2]+E[P+2]+E[H+2])/3)||0;(R[N]||=[]).push(_[A],_[A+1],_[A+2])}let T=R.reduce((A,w)=>A+(w?w.length:0),0),C=new Uint32Array(T),I=0;return R.forEach((A,w)=>{!A||!A.length||(S.addGroup(I,A.length,w),C.set(A,I),I+=A.length)}),S.setIndex(new cn(C,1)),S}function gt(i,e,t,n=1){let s=e.clone(),r=0;for(let o=0;o<200&&r<n;o++){let a=i(s.x,s.y,s.z);if(a>-1e-4&&a<1e-4)break;let c=Math.max(Math.abs(a)*.7,1e-4)*Math.sign(-a);s.addScaledVector(t,c),r+=Math.abs(c)}return s}var Y_=Wt(512,.7),Vn=(i,e,t)=>new V(i,e,t),Z_=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function $_(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-liberty",t}function J_(){let i=new xe({color:2829619,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08});return{bud:$_(i,{color:1316120,roughness:.6,metalness:0,clearcoat:.1}),silicone:new xe({side:Ot,color:1908258,roughness:.48,sheen:.5,sheenColor:new j(7041152),sheenRoughness:.5}),nozzleMesh:new ge({color:328966,roughness:.9}),case:new xe({color:1447706,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,bumpMap:Y_,bumpScale:.05,sheen:.08,sheenColor:new j(5264476),sheenRoughness:.8}),inner:new xe({color:526603,roughness:.38,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.45}),dark:new ge({color:197380,roughness:1}),gold:new xe({color:14264671,metalness:1,roughness:.25}),glass:new xe({color:855568,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}var ln={top:.1,bottom:-.5,wTop:.074,wBot:.064,t:.052,rr:.03},Oc={c:Vn(-.105,.035,-.01),r:.138},gi={a:Vn(-.15,.01,.01),b:Vn(-.215,-.02,.05),r:.056};function K_(){let i=(o,a,c)=>{let l=Math.max(ln.bottom,Math.min(ln.top,a)),u=(l-ln.bottom)/(ln.top-ln.bottom),h=ln.wBot+(ln.wTop-ln.wBot)*u,d=Math.hypot(a-l,c)-h+ln.rr,p=Math.abs(o)-ln.t+ln.rr;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-ln.rr},e=mn(Oc.c.x,Oc.c.y,Oc.c.z,Oc.r),t=qe(gi.a.x,gi.a.y,gi.a.z,gi.b.x,gi.b.y,gi.b.z,gi.r),n=Et(ln.t,ln.bottom+.075,0,.012,.018,.008,.007);return{f:(o,a,c)=>{let l=ye(i(o,a,c),e(o,a,c),.07);return l=ye(l,t(o,a,c),.05),l=Z(l,-n(o,a,c),.003),l},mix:o=>Z_(-.045,-.075,o)}}function j_(i,e){let t=new q,n=[new re(.03,0)];for(let o=0;o<=24;o++){let a=o/24;n.push(new re(.044+.062*Math.sin(Math.min(1,(1-a)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,a*5)),a*.12))}let s=e(new O(new ut(n,48).rotateZ(Math.PI/2),i.silicone),"tips");s.scale.set(1,1,1.12);let r=new O(new _t(.036,28).rotateY(-Math.PI/2),i.nozzleMesh);return r.position.x=-.118,t.add(s,r),t}function Q_(i,e,t){let n=K_(),s=Ne("liberty-bud",()=>De(n.f,[-.33,-.6,-.2],[.09,.22,.2],.0056,{mix:y=>n.mix(y)})),r=new q,o=t(new O(s,e.bud),"mics"),a=new q;a.add(j_(e,t));let c=new V().subVectors(gi.b,gi.a).normalize();a.position.copy(gi.b).addScaledVector(c,.01),a.quaternion.setFromUnitVectors(Vn(-1,0,0),c);let l=a.position.x,u=new q,h=[];for(let y=0;y<=16;y++)h.push(new re(.012+y/16*.1,-.018*Math.pow(1-y/16,1.5)));u.add(t(new O(new ut(h,48).rotateZ(Math.PI/2),e.driver),"driver"));let f=t(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),e.magnet),"driver");f.position.x=.03,u.add(f),u.position.set(-.12,.03,0),u.visible=!1;let d=u.position.x,p=new O(Jt(.052,.17,4,()=>0,{rings:10,seg:64}),Kt([7,26]));p.rotation.y=Math.PI/2,p.position.set(ln.t+.0015,-.06,0),p.userData.part="touch",p.userData.side=i==="R"?1:0,p.renderOrder=2;let x=new ge({color:131586,roughness:1,emissive:new j(0)}),m=t(new O(new Dt(.006,.02,4,10),x),"mics");m.position.set(ln.t-.004,ln.bottom+.075,0);let g=t(new O(new Dt(.004,.024,4,10).rotateX(Math.PI/2),x),"mics");return g.position.set(0,ln.top+ln.wTop-.006,0),r.add(o,a,u,p,m,g),r.rotation.set(.1,0,-.08),r.position.y=.16,{group:r,head:o,tipGroup:a,driverGroup:u,touch:p,micMat:x,tipBase:l,drvBase:d}}var eh={hw:.6,hd:.47,r:.36,H:.9,LH:.34,rr:.24},Ef=.0105;function eE(){let{hw:i,hd:e,r:t,H:n,LH:s,rr:r}=eh,o=n-s,a=.03,c=.005,l=it(i,e,t,0,n,r),u=(y,E,_)=>{let b=1+.045*Math.max(0,Math.min(1,(o-E)/o))-.02*Math.max(0,(E-o)/s),v=.04*Math.max(0,Math.min(1,(E-o)/s))*Math.max(0,1-(y/i)**2-(_/e)**2*.5);return l(y/b,E,_/b)*b-v},h=it(i-a,e-a,t-a,o-.2,n-a-.01,Math.max(.03,r-a)),f=it(i-a,e-a,t-a,o-.035,o+.2,.012),d=[-.26,.26].map(y=>{let E=tt(y,o-.08,-.17,.16,.14,.17),_=qe(y,o-.12,-.08,y,o-.2,.24,.085);return(b,v,M)=>ye(E(b,v,M),_(b,v,M),.05)}),p=Et(0,o-.085,e+.02,.12,.024,.06,.022),x=Et(0,.1,e+.04,.05,.016,.06,.014);return{HB:o,outer:u,base:(y,E,_)=>{let b=Z(u(y,E,_),E-(o-c),.008);return b=Z(b,-f(y,E,_),.01),b=Z(b,-Math.min(d[0](y,E,_),d[1](y,E,_)),.025),b=Z(b,-p(y,E,_),.004),b=Z(b,-x(y,E,_),.003),b},lid:(y,E,_)=>Z(Z(u(y,E,_),o+c-E,.008),-h(y,E,_),.012)}}function tE(i,e){let t=eE(),{hw:n,hd:s,H:r}=eh,o=t.HB,a=(y,E,_)=>t.outer(y,E,_)<-.012?1:0,c=.06,l=Ne("liberty-case",()=>De(t.base,[-n-c,-c,-s-c],[n+c,o+.02,s+c],Ef,{classify:a})),u=Ne("liberty-lid",()=>De(t.lid,[-n-c,o-.02,-s-c],[n+c,r+.08,s+c],Ef,{classify:a}).translate(0,-o,s)),h=new q;h.position.y=-1.02,h.add(e(new O(l,[i.case,i.inner]),"case"));let f=new q;f.position.set(0,o,-s),f.add(e(new O(u,[i.case,i.inner]),"case")),f.rotation.x=-1.9,h.add(f);for(let y of[-.26,.26])for(let E of[-.022,.022]){let _=new O(new he(.009,.009,.012,14),i.gold);_.position.set(y+E,o-.2-.085+.012,.2),h.add(_)}let d=gt(t.base,Vn(0,o-.085,0),Vn(0,0,1),1).z,p=new O(new Dt(.018,.2,6,16).rotateZ(Math.PI/2),i.glass);p.scale.z=.4,p.position.set(0,o-.085,d+.004),p.userData.part="case",h.add(p);let x=[-.07,0,.07].map(y=>{let E=new O(new Dt(.008,.052,4,10).rotateZ(Math.PI/2),new St({color:0,toneMapped:!1}));return E.scale.z=.4,E.position.set(y,o-.085,d+.001),E.userData.part="case",h.add(E),E}),m=gt(t.base,Vn(0,.1,0),Vn(0,0,1),1).z,g=new O(new Dt(.011,.07,4,12).rotateZ(Math.PI/2),i.dark);return g.scale.z=.3,g.position.set(0,.1,m-.004),h.add(g),{caseGroup:h,lidPivot:f,leds:x,HB:o}}function bf(){let i=J_(),e={},t=new q;t.name="earbuds";let n=(M,S)=>{M.userData.part=S,M.castShadow=!0;let R=T=>{let C=T.clone();return T.onBeforeCompile!==Ct.prototype.onBeforeCompile&&(C.onBeforeCompile=T.onBeforeCompile,C.customProgramCacheKey=T.customProgramCacheKey),C};M.material=Array.isArray(M.material)?M.material.map(R):R(M.material);for(let T of[M.material].flat())(e[S]||=new Set).add(T);return M},{caseGroup:s,lidPivot:r,leds:o,HB:a}=tE(i,n);t.add(s);let c={};for(let M of["L","R"]){let S=M==="R"?1:-1,R=new q;R.position.set(S*.6,.12,.05);let T=new q,C=Q_(M,i,n);C.group.scale.x=S,T.add(C.group),T.rotation.y=-S*.4,R.add(T),t.add(R),c[M]={...C,sideGroup:R,mount:T}}t.position.y=.1,t.scale.setScalar(1.12);let l=new j,u={},h=0,f=0,d=1,p=1,x="off",m=new j(16777215),g=0,y=0,E=0,_=[c.L.touch,c.R.touch],b=new Set([c.L.micMat,c.R.micMat]),v={root:t,sides:c,parts:e,touchPanel:c.R.touch,touchPanels:_,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.36,.5,.44],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.25,polar:1.35,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.4,maxR:12},anchors:{touch:()=>c.R.touch.localToWorld(Vn(0,.06,0)),mics:()=>c.L.head.localToWorld(Vn(ln.t,ln.bottom+.075,0)),tips:()=>c.R.tipGroup.localToWorld(Vn(-.13,0,0)),case:()=>s.localToWorld(Vn(.42,a*.6,eh.hd)),driver:()=>c.R.driverGroup.localToWorld(Vn(0,.09,0))},setExplode(M){f=M?1:0},toggleSwivel(){p=p?0:1},setExtend(){},setLed(M,S){x=M,S&&m.set(S)},setMicGlow(M){y=M?1:0},thump(M=1){E=Math.max(E,M)},ripple(M,S,R){(R||v.touchPanel).material.uniforms.uRipple.value.set(M.x,M.y,S)},swipe(M,S,R){v.touchPanel.material.uniforms.uSwipe.value.set(M,S,0,R)},get exploded(){return h},update(M,S,R){let T=1-Math.pow(.0015,M);h+=(f-h)*T*.9;let C=vf(h);d+=(Math.max(p,C)-d)*T*.7,r.rotation.x=-1.9*vf(d);for(let P of["L","R"]){let H=c[P],N=P==="R"?1:-1,F=Math.sin(S*1.1+(N>0?0:1.7))*.03;H.sideGroup.position.set(N*(.6+.3*C),.12+.3*C+F,.05),H.tipGroup.position.x=H.tipBase-.28*C,H.driverGroup.visible=C>.02,H.driverGroup.position.x=H.drvBase-.16*C;let L=1+E*.02;H.group.scale.set(N*L,L,L)}E*=Math.pow(.02,M);for(let[P,H]of Object.entries(e)){u[P]=(u[P]||0)+((v.hover===P?1:0)-(u[P]||0))*T,l.copy(v.accent).multiplyScalar(.13*u[P]);for(let N of H)N.emissive&&!b.has(N)&&N.emissive.copy(l)}for(let P of _){let H=P.material.uniforms;H.uTime.value=S,H.uColor.value.copy(v.accent),H.uHoverAmt.value+=((v.hover==="touch"?1:0)-H.uHoverAmt.value)*T,H.uEnabled.value+=((R.touchPanel?1:.15)-H.uEnabled.value)*T}g+=(y-g)*T;let I=g*(.55+.45*Math.sin(S*5));for(let P of b)P.emissive.copy(v.accent).multiplyScalar(I*1.6+.13*(u.mics||0));let A=R.caseBattery,w=A==null||A>=4?3:A>=2?2:1;o.forEach((P,H)=>{let N=0;x==="connected"?N=H<w?.9:0:x==="pairing"?N=Math.sin(S*12)>0?1:0:x==="charging"&&(N=H<w?.4+.6*(.5+.5*Math.sin(S*2-H*.6)):0),P.material.color.copy(m).multiplyScalar(N*3)})}};return t.traverse(M=>{M.isMesh&&M.userData.part&&v.pickables.push(M)}),v.pickables.push(..._.filter(M=>!v.pickables.includes(M))),v}var vf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Rf=Wt(512,.7);function nE(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new on(t);return n.colorSpace=Nt,n.anisotropy=4,n}var Sf=(i,e,t=9)=>nE(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),Af={wfxm5:{body:{color:1052947,roughness:.16,clearcoat:1,clearcoatRoughness:.06},face:{color:1513499,roughness:.72,bump:.1},case:{color:1710878,roughness:.8,bump:.22},tip:"foam"},wfxm4:{body:{color:1316120,roughness:.58,clearcoat:.2,clearcoatRoughness:.5,bump:.08},face:{color:1052947,roughness:.45,clearcoat:.5},case:{color:1513499,roughness:.62,bump:.12},tip:"foam"},linkbuds:{body:{color:3421754,roughness:.82,bump:.2},face:{color:3421754,roughness:.82,bump:.2},case:{color:3619133,roughness:.82,bump:.22},tip:"silicone"}};function Gc(i){return new xe({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Rf:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new j(5922408),sheenRoughness:.7})}var Vc=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function iE(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function sE(i){let e=Af[i];return{body:Gc(e.body),face:Gc(e.face),shell:iE(Gc(e.body),e.face),case:Gc(e.case),inner:new ge({color:526346,roughness:.85}),foam:new ge({color:1842464,roughness:1,bumpMap:Rf,bumpScale:.9}),silicone:new xe({color:2303016,roughness:.5,sheen:.5,sheenColor:new j(7041152)}),sleeve:new ge({color:2002802,roughness:.45}),copper:new xe({color:13145208,metalness:.9,roughness:.32}),roseGrille:new xe({map:Sf("#d7a894","#5a3b30",8),metalness:.7,roughness:.4}),darkGrille:new ge({map:Sf("#2c2e32","#060607",7),roughness:.7}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}function th(i,e,t){let n=new q,s=t(new O(new he(.05,.06,.12,32).rotateZ(Math.PI/2),e.inner),"tips");s.position.x=-.04,n.add(s);let r=[];if(i==="foam")for(let l=0;l<=24;l++){let u=l/24,h=.072+.014*Math.sin(Math.min(1,u/.7)*Math.PI*.5),f=u<.7?1:Math.sqrt(Math.max(0,1-((u-.7)/.3)**2));r.push(new re(Math.max(.036,h*(.45+.55*f)),u*.17))}else for(let l=0;l<=24;l++){let u=l/24;r.push(new re(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=t(new O(new ut(r,48).rotateZ(Math.PI/2),i==="foam"?e.foam:e.silicone),"tips");o.position.x=-.06,n.add(o);let a=new O(new he(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),e.sleeve);a.position.x=i==="foam"?-.215:-.185;let c=new O(new _t(.03,24).rotateY(-Math.PI/2),e.inner);return c.position.x=a.position.x-.02,n.add(a,c),n}function nh(i,e,t,n){let s=new O(Jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function ih(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var an=(i,e,t)=>new V(i,e,t),sh=.0058,_o=(i,e)=>(i.quaternion.setFromUnitVectors(an(0,1,0),e),i),rE=(i,e,t,n,s=.004)=>(r,o,a)=>{let c=r-i.x,l=o-i.y,u=a-i.z,h=c*e.x+l*e.y+u*e.z,d=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s};function oE(i){let e=an(0,1,0).addScaledVector(i,-i.y).normalize(),t=new V().crossVectors(i,e).normalize();return{up:e,fwd:t}}function rh(i,e,t){let n=new V().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(an(-1,0,0),n)}function aE(){let i=an(.93,.1,.36).normalize(),e=.112,t=tt(0,0,0,.2,.214,.232),n=tt(-.09,.025,-.045,.15,.158,.158),s=an(-.1,.04,-.06),r=an(-.212,.074,-.112),o=qe(s.x,s.y,s.z,r.x,r.y,r.z,.05),{up:a,fwd:c}=oE(i),l=i.clone().multiplyScalar(e),u=l.clone().addScaledVector(a,-.072).addScaledVector(c,.072),h=an(.015,.212,-.03),f=qe(h.x-.022,h.y,h.z,h.x+.022,h.y,h.z,.007);return{f:(p,x,m)=>{let g=ye(t(p,x,m),n(p,x,m),.06);return g=ye(g,o(p,x,m),.05),g=Z(g,p*i.x+x*i.y+m*i.z-e,.024),g=Z(g,-f(p,x,m),.004),g},n:i,D:e,c0:l,up:a,fwd:c,micAt:u,topMic:h,sA:s,sB:r}}function cE(i,e,t){let n=aE(),s=Ne("xm5",()=>De(n.f,[-.3,-.24,-.29],[.17,.25,.26],sh,{mix:(x,m,g,y,E,_)=>Vc(.84,.95,y*n.n.x+E*n.n.y+_*n.n.z)*Vc(n.D-.014,n.D-.004,x*n.n.x+m*n.n.y+g*n.n.z)})),r=new q,o=t(new O(s,e.shell),"mics"),a=new q;a.quaternion.setFromUnitVectors(an(1,0,0),n.n),a.position.copy(n.c0).addScaledVector(n.n,.0015);let c=nh(.15,.158,0,i);a.add(c);let l=e.roseGrille.clone();l.emissive=new j(0);let u=t(_o(new O(new he(.031,.031,.006,48),l),n.n),"mics");u.position.copy(n.micAt).addScaledVector(n.n,.0018);let h=_o(new O(new kt(.032,.0025,8,48).rotateX(Math.PI/2),e.copper),n.n);h.position.copy(n.micAt).addScaledVector(n.n,.0018);let f=new O(new Dt(.0045,.04,4,12).rotateZ(Math.PI/2),e.inner);f.position.copy(n.topMic).add(an(0,-.004,0));let d=th("foam",e,t);rh(d,n.sA,n.sB);let p=ih(e,t);return p.position.set(-.08,.02,-.02),r.add(o,a,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new q,touch:c,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function lE(){let i=Nn(.02,0,0,.228,.095,.05),e=tt(-.09,-.03,.02,.15,.17,.17),t=an(.3,.42,.86).normalize(),n=an(0,.11,.1),s=n.clone().addScaledVector(t,.1),r=qe(n.x,n.y,n.z,s.x,s.y,s.z,.048),o=an(-.12,-.06,.03),a=an(-.232,-.08,.066),c=qe(o.x,o.y,o.z,a.x,a.y,a.z,.052),l=an(.115,-.15,.09),u=qe(l.x,l.y-.008,l.z-.02,l.x,l.y+.008,l.z+.02,.011);return{f:(f,d,p)=>{let x=ye(i(f,d,p),e(f,d,p),.07);return x=ye(x,Z(r(f,d,p),f*t.x+d*t.y+p*t.z-(s.x*t.x+s.y*t.y+s.z*t.z),.012),.04),x=ye(x,c(f,d,p),.05),x=Z(x,-u(f,d,p),.003),x},L:t,P1:s,sA:o,sB:a,pillAt:l}}function uE(i,e,t){let n=lE(),s=Ne("xm4",()=>De(n.f,[-.31,-.26,-.26],[.16,.27,.27],sh,{mix:(x,m,g,y)=>Vc(.9,.97,y)*Vc(.095,.108,x)})),r=new q,o=t(new O(s,e.shell),"mics"),a=new O(new kt(.2,.0028,8,160).rotateY(Math.PI/2),e.inner);a.position.x=.1135,r.add(a);let c=nh(.19,.19,0,i);c.position.x=.1165;let l=e.copper.clone();l.emissive=new j(0);let u=t(_o(new O(new kt(.033,.009,12,48).rotateX(Math.PI/2),l),n.L),"mics");u.position.copy(n.P1).addScaledVector(n.L,.046);let h=_o(new O(new he(.026,.026,.004,32),e.darkGrille),n.L);h.position.copy(u.position).addScaledVector(n.L,-.002);let f=t(new O(new Dt(.008,.04,4,12),l),"mics");f.material=u.material,f.position.copy(n.pillAt).add(an(-.004,0,0)),f.rotation.x=Math.atan2(.04,.016);let d=th("foam",e,t);rh(d,n.sA,n.sB);let p=ih(e,t);return p.position.set(-.08,0,0),r.add(o,c,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new q,touch:c,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function hE(){let i=an(.04,.06,-.04),e=.19,t=mn(i.x,i.y,i.z,e),n=an(-.07,-.075,.085),s=tt(n.x,n.y,n.z,.14,.125,.145),r=an(-.13,-.08,.1),o=an(-.232,-.085,.122),a=qe(r.x,r.y,r.z,o.x,o.y,o.z,.05),c=(d,p,x)=>ye(ye(t(d,p,x),s(d,p,x),.028),a(d,p,x),.045),l=an(.42,.05,.9).normalize(),u=gt(c,n.clone(),l,.3),h=rE(u,l,.046,.009);return{f:(d,p,x)=>Z(c(d,p,x),-h(d,p,x),.005),BC:i,RB:e,G:u,gDir:l,sA:r,sB:o}}function dE(i,e,t){let n=hE(),s=Ne("linkbuds",()=>De(n.f,[-.3,-.23,-.26],[.26,.28,.27],sh)),r=new q,o=t(new O(s,e.body),"touch"),a=an(1,.15,-.05).normalize(),c=nh(.14,.14,n.RB-Math.sqrt(n.RB*n.RB-.14*.14),i),l=new q;l.quaternion.setFromUnitVectors(an(1,0,0),a),l.position.copy(n.BC).addScaledVector(a,Math.sqrt(n.RB*n.RB-.14*.14)+.0015),l.add(c);let u=e.darkGrille.clone();u.emissive=new j(0);let h=t(_o(new O(new he(.044,.044,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=th("silicone",e,t);rh(f,n.sA,n.sB);let d=ih(e,t);return d.position.set(-.1,-.08,.1),r.add(o,l,h,f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new q,touch:c,micMat:h.material,tipBase:f.position.x,drvBase:d.position.x}}var fE={wfxm5:cE,wfxm4:uE,linkbuds:dE},zc={wfxm5:{hw:.61,hd:.31,r:.29,rr:.19,H:.66,LH:.25,dome:.025,well:[.26,.15,.17,.14],notch:!1},wfxm4:{hw:.67,hd:.36,r:.33,rr:.16,H:.62,LH:.22,dome:.05,well:[.29,.17,.18,.16],notch:!0},linkbuds:{hw:.62,hd:.3,r:.17,rr:.12,H:.74,LH:.27,dome:0,well:[.27,.16,.2,.15],notch:!0}},wf=.0105;function pE(i){let e=zc[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:c}=e,l=o-a,u=.028,h=.005,f=it(t,n,s,0,o,r),d=(T,C,I)=>f(T,C,I)-(c?c*Math.max(0,Math.min(1,(C-l)/a))*Math.max(0,1-(T/t)**2):0),p=it(t-u,n-u,s-u,l-.2,o-u-.01,Math.max(.02,r-u)),x=it(t-u,n-u,s-u,l-.03,l+.2,.01),[m,g,y,E]=e.well,_=tt(-m,l-.03,0,g,y,E),b=tt(m,l-.03,0,g,y,E),v=Et(0,l*.42,-n,.048,.015,.03,.013),M=Et(0,l-h,n,.075,.011,.03,.009);return{C:e,HB:l,outer:d,base:(T,C,I)=>{let A=Z(d(T,C,I),C-(l-h),.008);return A=Z(A,-x(T,C,I),.008),A=Z(A,-Math.min(_(T,C,I),b(T,C,I)),.02),A=Z(A,-v(T,C,I),.003),e.notch&&(A=Z(A,-M(T,C,I),.004)),A},lid:(T,C,I)=>Z(Z(d(T,C,I),l+h-C,.008),-p(T,C,I),.01)}}function mE(i,e,t){let n=pE(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,c=(y,E,_)=>n.outer(y,E,_)<-.012?1:0,l=.03,u=Ne(`case-${i}`,()=>De(n.base,[-s-l,-l,-r-l],[s+l,a+.02,r+l],wf,{classify:c})),h=Ne(`lid-${i}`,()=>De(n.lid,[-s-l,a-.02,-r-l],[s+l,o+.08,r+l],wf,{classify:c}).translate(0,-a,r)),f=new q;f.position.y=-1;let d=t(new O(u,[e.case,e.inner]),"case"),p=t(new O(h,[e.case,e.inner]),"case");f.add(d);for(let y of[-zc[i].well[0],zc[i].well[0]])for(let E of[-.025,.025]){let _=new O(new he(.008,.008,.01,12),e.copper);_.position.set(y,a-.03-zc[i].well[2]+.012,E),f.add(_)}let x=new q;x.position.set(0,a,-r),x.add(p),x.rotation.x=-1.9,f.add(x);let m=[],g=new St({color:0,toneMapped:!1});if(i==="wfxm4"){let y=new O(new Dt(.006,.12,4,12).rotateZ(Math.PI/2),g);y.position.set(0,a-.045,r+.001),f.add(y),m.push(y)}else{let y=new O(new Ft(.011,14,10),g);y.scale.z=.4,y.position.set(0,a*.6,r+.001),f.add(y),m.push(y)}for(let y of m)y.userData.part="case";return{caseGroup:f,lidPivot:x,leds:m,HB:a,D:r*2}}function kc(i="wfxm5"){Af[i]||(i="wfxm5");let e=sE(i),t={},n=new q;n.name="sony-buds-"+i;let s=(T,C)=>{T.userData.part=C,T.castShadow=!0;let I=A=>{let w=A.clone();return A.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(w.onBeforeCompile=A.onBeforeCompile,w.customProgramCacheKey=A.customProgramCacheKey),w};T.material=Array.isArray(T.material)?T.material.map(I):I(T.material);for(let A of[T.material].flat())(t[C]||=new Set).add(A);return T},{caseGroup:r,lidPivot:o,leds:a,HB:c,D:l}=mE(i,e,s);n.add(r);let u={};for(let T of["L","R"]){let C=T==="R"?1:-1,I=new q;I.position.set(C*.62,.12,.05);let A=new q,w=fE[i](T,e,s);w.group.scale.x=C,A.add(w.group),A.rotation.y=-C*.35,I.add(A),n.add(I),u[T]={...w,sideGroup:I,mount:A}}n.position.y=.1,n.scale.setScalar(1.15);let h=new j,f={},d=0,p=0,x=1,m=1,g="off",y=new j(16777215),E=0,_=0,b=0,v=(T,C,I)=>new V(T,C,I),M=[u.L.touch,u.R.touch],S=new Set([u.L.micMat,u.R.micMat]),R={root:n,sides:u,parts:t,touchPanel:u.R.touch,touchPanels:M,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>u.R.touch.localToWorld(v(0,.06,0)),mics:()=>u.L.head.localToWorld(v(.12,.2,0)),tips:()=>u.R.tipGroup.localToWorld(v(-.22,0,0)),case:()=>r.localToWorld(v(.42,c*.6,l/2)),driver:()=>u.R.driverGroup.localToWorld(v(0,.09,0))},setExplode(T){p=T?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(T,C){g=T,C&&y.set(C)},setMicGlow(T){_=T?1:0},thump(T=1){b=Math.max(b,T)},ripple(T,C,I){(I||R.touchPanel).material.uniforms.uRipple.value.set(T.x,T.y,C)},swipe(T,C,I){R.touchPanel.material.uniforms.uSwipe.value.set(T,C,0,I)},get exploded(){return d},update(T,C,I){let A=1-Math.pow(.0015,T);d+=(p-d)*A*.9;let w=Tf(d);x+=(Math.max(m,w)-x)*A*.7,o.rotation.x=-1.9*Tf(x);for(let H of["L","R"]){let N=u[H],F=H==="R"?1:-1,L=Math.sin(C*1.1+(F>0?0:1.7))*.03;N.sideGroup.position.set(F*(.62+.3*w),.12+.3*w+L,.05),N.tipGroup.position.x=N.tipBase-.3*w,N.driverGroup.visible=w>.02,N.driverGroup.position.x=N.drvBase-.16*w;let B=1+b*.02;N.group.scale.set(F*B,B,B)}b*=Math.pow(.02,T);for(let[H,N]of Object.entries(t)){f[H]=(f[H]||0)+((R.hover===H?1:0)-(f[H]||0))*A,h.copy(R.accent).multiplyScalar(.13*f[H]);for(let F of N)F.emissive&&!S.has(F)&&F.emissive.copy(h)}for(let H of M){let N=H.material.uniforms;N.uTime.value=C,N.uColor.value.copy(R.accent),N.uHoverAmt.value+=((R.hover==="touch"?1:0)-N.uHoverAmt.value)*A,N.uEnabled.value+=((I.touchPanel?1:.15)-N.uEnabled.value)*A}E+=(_-E)*A;let P=E*(.55+.45*Math.sin(C*5));for(let H of S)H.emissive.copy(R.accent).multiplyScalar(P*1.2+.13*(f.mics||0));a.forEach(H=>{let N=0;g==="connected"?N=.9:g==="pairing"?N=Math.sin(C*12)>0?1:0:g==="charging"&&(N=.4+.6*(.5+.5*Math.sin(C*2))),H.material.color.copy(y).multiplyScalar(N*3)})}};return n.traverse(T=>{T.isMesh&&T.userData.part&&R.pickables.push(T)}),R.pickables.push(...M.filter(T=>!R.pickables.includes(T))),R}var Tf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Lf=Wt(512,.7),tn=(i,e,t)=>new V(i,e,t),ah=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Cf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Df(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new on(n);return s.colorSpace=Nt,s.anisotropy=4,s}var gE=(i,e,t=8)=>Df(128,128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),xE=i=>Df(64,64,(t,n)=>{t.clearRect(0,0,n,n),t.fillStyle="rgba(200,204,212,0.8)",t.font="600 46px 'Segoe UI', Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,n/2,n/2+2)}),Eo={buds:{body:{color:1776670,roughness:.62,bump:.18},gloss:{color:657932,roughness:.07,clearcoat:1},case:{color:1842463,roughness:.66,bump:.1},cap:{rv:.045,rr:.07,rot:.35,D:.105,t:.009},dome:.012,mics:1},budsplus:{body:{color:1381912,roughness:.56,bump:.16},gloss:{color:526346,roughness:.06,clearcoat:1},case:{color:1513498,roughness:.56,bump:.16},cap:{rv:.058,rr:.066,rot:.55,D:.1,t:.009},dome:.03,mics:2}};function Wc(i){return new xe({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.4,bumpMap:i.bump?Lf:null,bumpScale:i.bump||0,sheen:.12,sheenColor:new j(5198684),sheenRoughness:.7})}function Pf(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbcTwoTone",t}function yE(i){let e=Eo[i];return{body:Wc(e.body),shell:Pf(Wc({...e.body,clearcoat:0}),e.gloss),case:Wc(e.case),caseShell:Pf(Wc(e.case),{color:789518,roughness:.8,clearcoat:0}),inner:new ge({color:723725,roughness:.78,bumpMap:Lf,bumpScale:.1}),silicone:new xe({color:1710878,roughness:.5,sheen:.1,sheenColor:new j(3158842),side:Ot}),hole:new ge({color:131587,roughness:.9}),gold:new xe({color:14201438,metalness:1,roughness:.28}),grille:new ge({map:gE("#34363b","#050506",6),roughness:.6,metalness:.4}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1}),metal:new ge({color:2763824,roughness:.38,metalness:.85})}}var ME=(i,e,t,n)=>{let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,c=t-n,l=a-c*c,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,E=p*a-s*g,_=x*a-r*g,b=m*a-o*g,v=E*E+_*_+b*b,M=g*g*a,S=y*y*a,R=Math.sign(c)*c*c*v;return Math.sign(y)*l*S>R?Math.sqrt(v+S)*u-n:Math.sign(g)*l*M<R?Math.sqrt(v+M)*u-t:(Math.sqrt(v*l*u)+g*c)*u-t}};function _E(i,e,t,n,s){let r=n[0]-t[0],o=n[1]-t[1],a=s[0]-n[0],c=s[1]-n[1],l=t[0]-s[0],u=t[1]-s[1],h=i-t[0],f=e-t[1],d=i-n[0],p=e-n[1],x=i-s[0],m=e-s[1],g=Math.max(0,Math.min(1,(h*r+f*o)/(r*r+o*o))),y=Math.max(0,Math.min(1,(d*a+p*c)/(a*a+c*c))),E=Math.max(0,Math.min(1,(x*l+m*u)/(l*l+u*u))),_=h-r*g,b=f-o*g,v=d-a*y,M=p-c*y,S=x-l*E,R=m-u*E,T=Math.sign(r*u-o*l),C=Math.min(_*_+b*b,v*v+M*M,S*S+R*R),I=Math.min(T*(h*o-f*r),T*(d*c-p*a),T*(x*u-m*l));return-Math.sqrt(C)*Math.sign(I)}function EE(i){let e=Math.abs(i.y)>.95?tn(0,0,1):tn(0,1,0),t=e.clone().addScaledVector(i,-e.dot(i)).normalize(),n=new V().crossVectors(i,t).normalize();return{up:t,fwd:n}}var ch=(i,e)=>(i.quaternion.setFromUnitVectors(tn(0,1,0),e),i),vE=.0058,Xc=tn(-.1,-.004,.012),qc=tn(-.165,-.01,.02),bE=tn(-.42,.66,-.62).normalize(),SE=tn(-.2,.9,-.08).normalize(),lh=(()=>{let i=bE,e=tn(0,1,0).addScaledVector(i,-i.y).normalize(),t=new V().crossVectors(i,e).normalize();return new je().makeBasis(i,e,t)})(),wE=SE.clone().applyMatrix4(new je().copy(lh).transpose()).normalize();function Hf(i){let e=Eo[i].cap,t=wE.clone(),n=e.D,{up:s,fwd:r}=EE(t),o=qe(0,0,-.012,0,0,.014,.172),a=ME(tn(-.01,0,0),Xc,.162,.115),c=qe(Xc.x,Xc.y,Xc.z,qc.x,qc.y,qc.z,.06),l=[0,1,2].map(d=>[e.rv*Math.cos(e.rot+d*2*Math.PI/3),e.rv*Math.sin(e.rot+d*2*Math.PI/3)]),u=(d,p,x)=>{let m=ye(o(d,p,x),a(d,p,x),.07);return m=ye(m,c(d,p,x),.04),Z(m,d*t.x+p*t.y+x*t.z-n,.03)};return{f:u,body:u,capMix:(d,p,x)=>{let m=d*t.x+p*t.y+x*t.z-n,g=d*s.x+p*s.y+x*s.z,y=d*r.x+p*r.y+x*r.z;return(1-ah(-.004,.0015,_E(g,y,l[0],l[1],l[2])-e.rr))*ah(-.012,-.004,m)},n:t,D:n,up:s,fwd:r,tri:l,P:e}}function TE(i,e){let t=new q,n=e(new O(new he(.062,.07,.03,32).rotateZ(Math.PI/2),i.silicone),"tips");n.position.x=-.012,t.add(n);let s=.1,r=[];for(let l=0;l<=20;l++){let u=l/20;r.push(new re(.07+.05*Math.sin(Math.min(1,u*1.12)*Math.PI*.68)*(1-.28*u*u),u*s))}for(let l=1;l<=8;l++){let u=l/8;r.push(new re(.115-u*.075,s-Math.sin(u*Math.PI)*.01-u*.012))}let o=e(new O(new ut(r,56).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.03,o.scale.z=.8,t.add(o);let a=new O(new _t(.036,28).rotateY(-Math.PI/2),i.grille);a.position.x=-.03-s+.018;let c=new O(new he(.04,.04,.05,28,1,!0).rotateZ(Math.PI/2),i.inner);return c.position.x=a.position.x+.025,t.add(a,c),t}function RE(i,e,t,n,s,r){let o=new V().crossVectors(n,s).normalize(),a=new V().crossVectors(o,n).normalize(),c=28,l=12,u=[],h=[];for(let d=0;d<=c;d++){let p=d/c,x=p*r,m=n.clone().multiplyScalar(Math.cos(x)).addScaledVector(a,Math.sin(x)),g=gt(t,tn(0,0,0),m,.4).length(),y=(.016+.05*Math.sin(Math.PI*Math.pow(p,.7)))*.5,E=.012*(.5+.5*Math.sin(Math.PI*p));for(let _=0;_<l;_++){let b=_/l*Math.PI*2,v=m.clone().multiplyScalar(g+.003+.004*Math.sin(Math.PI*p)+E*(.55+.45*Math.sin(b))).addScaledVector(o,Math.cos(b)*y);u.push(v.x,v.y,v.z)}}for(let d=0;d<c;d++)for(let p=0;p<l;p++){let x=d*l+p,m=d*l+(p+1)%l,g=(d+1)*l+p,y=(d+1)*l+(p+1)%l;h.push(x,g,m,m,g,y)}let f=new zt;return f.setAttribute("position",new Ke(u,3)),f.setIndex(h),f.computeVertexNormals(),e(new O(f,i.silicone),"tips")}function AE(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}function CE(i,e,t){let{tri:n,P:s,n:r,up:o,fwd:a}=i,c=[],l=72;for(let _=0;_<l;_++){let b=_/l*Math.PI*2,v=Math.cos(b),M=Math.sin(b),S=n[0],R=-1e9;for(let T of n){let C=T[0]*v+T[1]*M;C>R&&(R=C,S=T)}c.push([S[0]+s.rr*v,S[1]+s.rr*M])}let u=(s.rv+s.rr)*1.18,h=[0,0,0],f=[.5,.5],d=[];for(let[_,b]of c)h.push(0,_,b),f.push(.5+_/(2*u),.5+b/(2*u));for(let _=0;_<l;_++)d.push(0,1+_,1+(_+1)%l);let p=new zt;p.setAttribute("position",new Ke(h,3)),p.setAttribute("uv",new Ke(f,2)),p.setIndex(d);let x=Kt([13,13]);x.side=Ot;let m=new O(p,x);m.userData.part="touch",m.userData.side=e==="R"?1:0,m.renderOrder=2;let g=new q;g.quaternion.setFromRotationMatrix(new je().makeBasis(r,o,a)),g.position.copy(r).multiplyScalar(s.D+.0015),g.add(m);let y=c.map(([_,b])=>new V(.0012,_*1,b*1)),E=new O(new Zn(new Cn(y,!0),160,.0028,6,!0),t.hole);return E.scale.setScalar(1),g.add(E),{holder:g,touch:m}}function PE(i,e,t,n){let s=Hf(i),{n:r,D:o,up:a,fwd:c,P:l}=s,u=Ne(`gbc-bud-${i}`,()=>De(s.f,[-.3,-.26,-.26],[.26,.26,.26],vE,{mix:(N,F,L,B,G,Y)=>s.capMix(N,F,L)})),h=new q,f=n(new O(u,t.shell),"mics"),{holder:d,touch:p}=CE(s,e,t),x=t.hole.clone();x.emissive=new j(0);let m=(N,F=tn(0,0,0))=>{let L=N.clone().normalize(),B=gt(s.body,F,L,.4),G=.004,Y=tn(s.body(B.x+G,B.y,B.z)-s.body(B.x-G,B.y,B.z),s.body(B.x,B.y+G,B.z)-s.body(B.x,B.y-G,B.z),s.body(B.x,B.y,B.z+G)-s.body(B.x,B.y,B.z-G)).normalize();return{p:B,nrm:Y}},g=(N,F,L=6e-4)=>(N.position.copy(F.p).addScaledVector(F.nrm,L),ch(N,F.nrm),N),y=[],E=m(tn(-.12,-.1,1));y.push(n(g(new O(new he(.0085,.0085,.004,16),x),E),"mics"));let _=g(new O(new kt(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),E,5e-4);if(h.add(_),Eo[i].mics===2){let N=m(tn(.05,.85,.4));y.push(n(g(new O(new he(.0085,.0085,.004,16),x),N),"mics")),h.add(g(new O(new kt(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),N,5e-4))}let b=m(tn(-.4,-.55,.78)),v=g(new O(new Dt(.0075,.038,4,10).rotateZ(Math.PI/2),t.hole),b,5e-4);v.rotation.z+=0;let M=new Pt().setFromUnitVectors(tn(0,1,0),b.nrm);v.quaternion.copy(M).multiply(new Pt().setFromEuler(new bn(Math.PI/2,0,.5))),v.scale.set(1,1,.3),v.position.copy(b.p).addScaledVector(b.nrm,-.001);let S=tn(-.5,-.05,-.86).normalize(),R=m(S),T=new q,C=new V().crossVectors(R.nrm,tn(0,1,0)).normalize(),I=new V().crossVectors(C,R.nrm).normalize();for(let[N,F]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let L=new O(new he(.0078,.0078,.004,14),t.gold);L.position.copy(R.p).addScaledVector(C,N).addScaledVector(I,F).addScaledVector(R.nrm,4e-4),ch(L,R.nrm),T.add(L)}let A=TE(t,n);A.position.copy(qc).add(tn(.035,0,0));let w=RE(t,n,s.body,tn(-.74,-.2,-.64).normalize(),tn(.18,.22,-.96).normalize(),1.2),P=AE(t,n);P.position.set(-.04,0,0);let H=new en;return h.add(f,d,...y,v,T,A,w,P),{group:h,head:f,tipGroup:A,driverGroup:P,stemGroup:new q,touch:p,micMat:x,mics:y,tipBase:A.position.x,drvBase:P.position.x,shieldAnchor:H,S:s,contact:R,cu:C,cv:I}}var Nf={hw:.675,hd:.373,H:.51,LH:.205,rr:.125},If=.0105,oh=tn(.335,.3,-.02),Uf=()=>new je().makeTranslation(oh.x,oh.y,oh.z).multiply(lh);function IE(i){let{hw:e,hd:t,H:n,LH:s,rr:r}=Nf,o=n-s,a=.028,c=.005,l=Eo[i].dome,u=it(e,t,t-.002,0,n,r),h=(A,w,P)=>u(A,w,P)-l*Math.max(0,Math.min(1,(w-o)/s))*Math.max(0,1-(A/e)**2),f=it(e-a,t-a,t-a-.002,o-.2,n-.058,Math.max(.02,r-a)),d=it(e-a,t-a,t-a-.002,o-.034,o+.2,.012),p=Hf(i),x=Uf().invert().elements,m=(A,w,P,H)=>{H[0]=x[0]*A+x[4]*w+x[8]*P+x[12],H[1]=x[1]*A+x[5]*w+x[9]*P+x[13],H[2]=x[2]*A+x[6]*w+x[10]*P+x[14]},g=qe(-.2,-.01,.02,-.3,-.014,.026,.115),y=[0,0,0],E=.012,_=(A,w,P)=>{m(A,w,P,y);let H=p.f(y[0],y[1],y[2])-E,N=g(y[0],y[1],y[2])-E*.4;return ye(H,N,.04)},b=(A,w,P)=>A>=0?_(A,w,P):_(-A,w,P),v=Et(0,o-.042,t*.52,.05,.026,.012,.01),M=Et(0,o-.045,t+.01,.19,.03,.035,.03),S=(A,w,P)=>{let H=Z(h(A,w,P),w-(o-c),.008);return H=Z(H,-d(A,w,P),.008),H<.1&&w>.02&&(H=Z(H,-b(A,w,P),.022)),H=Z(H,-v(A,w,P),.004),H=Z(H,-M(A,w,P),.01),H},R=A=>{let w=tn(A,n-.058,-.03);return(P,H,N)=>{let F=(P-w.x)/.2,L=(H-w.y)/.045,B=(N-w.z)/.21;return(Math.hypot(F,L,B)-1)*.045}},T=R(-.335),C=R(.335);return{HB:o,outer:h,base:S,lid:(A,w,P)=>{let H=Z(Z(h(A,w,P),o+c-w,.008),-f(A,w,P),.01);return w>n-.1&&(H=Z(H,-Math.min(T(A,w,P),C(A,w,P)),.02)),H},S:p,T:a}}function LE(i,e,t,n){let{hw:s,hd:r,H:o}=Nf,a=IE(i),c=a.HB,l=(M,S,R)=>ah(.004,.016,-a.outer(M,S,R)),u=.03,h=Ne(`gbc-case-${i}`,()=>De(a.base,[-s-u,-u,-r-u],[s+u,c+.02,r+u],If,{mix:l})),f=Ne(`gbc-lid-${i}`,()=>De(a.lid,[-s-u,c-.02,-r-u],[s+u,o+.08,r+u],If,{mix:l}).translate(0,-c,r)),d=new q;d.position.y=-1;let p=t(new O(h,e.caseShell),"case"),x=t(new O(f,e.caseShell),"case");d.add(p);let m=t(new O(new he(.03,.03,.3,24).rotateZ(Math.PI/2),e.metal),"case");m.position.set(0,c-.004,-r+.012),d.add(m);for(let M of[-1,1]){let S=t(new O(new Qt(.07,.05,.05),e.case),"case");S.position.set(M*.19,c-.01,-r+.016),d.add(S)}for(let M of["L","R"]){let S=new q;n(S,M),d.add(S),S.userData.side=M,S.userData.pinsAt=!0}let g=[];for(let[M,S]of[["L",-.13],["R",.13]]){let R=new O(new Gn(.06,.06).rotateX(-Math.PI/2),new St({map:xE(M),transparent:!0,depthWrite:!1,opacity:.85}));R.position.set(S,c-.034+.0012,r*.52),d.add(R),g.push(R)}let y=new q;y.position.set(0,c,-r),y.add(x),y.rotation.x=-1.9,d.add(y);let E=new O(new Qt(.16,.012,.045),e.metal);E.position.set(0,.008,.012),y.add(E);let _=[],b=(M,S,R,T,C)=>{let I=new O(new Ft(M,14,10),new St({color:0,toneMapped:!1}));return I.scale.z=C,I.position.set(S,R,T),I.userData.part="case",d.add(I),_.push(I),I};return b(.0095,0,c-.034+.001,-r*.45,1).scale.set(1,.4,1),b(.011,0,c-.155,r-.004,.4).scale.set(1,1,.4),{caseGroup:d,lidPivot:y,leds:_,HB:c,D:r*2}}function uh(i="buds"){Eo[i]||(i="buds");let e=yE(i),t={},n=new q;n.name="galaxy-buds-"+i;let s=(H,N)=>{H.userData.part=N,H.castShadow=!0;let F=L=>{let B=L.clone();return L.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(B.onBeforeCompile=L.onBeforeCompile,B.customProgramCacheKey=L.customProgramCacheKey),B};H.material=Array.isArray(H.material)?H.material.map(F):F(H.material);for(let L of[H.material].flat())(t[N]||=new Set).add(L);return H},r=Uf(),o=new je().makeScale(-1,1,1),a=H=>H==="R"?r.clone():o.clone().multiply(r),c={},l=(H,N)=>{c[N]=H},{caseGroup:u,lidPivot:h,leds:f,HB:d,D:p}=LE(i,e,s,l);n.add(u);let x={},m={};for(let H of["L","R"]){let N=H==="R"?1:-1,F=PE(i,H,e,s);m[H]=F;let L=c[H];L.matrixAutoUpdate=!1,L.matrix.copy(a(H)),L.matrixWorldNeedsUpdate=!0;for(let[de,Ue]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let xt=new O(new he(.0085,.0085,.016,14),e.gold);xt.position.copy(F.contact.p).addScaledVector(F.cu,de).addScaledVector(F.cv,Ue).addScaledVector(F.contact.nrm,.0105),ch(xt,F.contact.nrm),L.add(xt)}let B=new q,G=new q,Y=a(H),ee=new V,$=new Pt,te=new V;if(Y.decompose(ee,$,te),te.x<0||te.y<0||te.z<0){let de=o.clone().multiply(lh).multiply(o);$.setFromRotationMatrix(de)}let ne=new q;B.position.copy(ee),B.position.y+=u.position.y,G.quaternion.copy($),F.group.scale.setScalar(1);let fe=new q;fe.scale.x=N,fe.add(F.group),G.add(fe),G.add(F.shieldAnchor),ne.add(G),B.add(ne),n.add(B),x[H]={...F,sideGroup:B,mount:ne,tilt:G,shieldSize:[.37,.38,.38],rest:ee.clone()}}n.position.y=.1,n.scale.setScalar(1.3);let g=new j,y={},E=0,_=0,b=1,v=1,M="off",S=new j(16777215),R=0,T=0,C=0,I=[x.L.touch,x.R.touch],A=new Set([x.L.micMat,x.R.micMat]);for(let H of Object.values(x))for(let N of H.mics)N.material.emissive=new j(0),A.add(N.material);let w=tn,P={root:n,sides:x,parts:t,touchPanel:x.R.touch,touchPanels:I,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.37,.38,.38],ringScale:.5,views:{home:{az:.45,polar:1.1,r:6},sound:{az:.45,polar:1.1,r:6},controls:{az:1.2,polar:1.2,r:4.8},device:{az:-.3,polar:1,r:5.6},explode:{az:.6,polar:1.05,r:7},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(w(0,.05,0)),mics:()=>x.L.head.localToWorld(w(.05,.12,.12)),tips:()=>x.R.tipGroup.localToWorld(w(-.15,0,0)),case:()=>u.localToWorld(w(.3,d*.5,p/2)),driver:()=>x.R.driverGroup.localToWorld(w(0,.08,0))},setExplode(H){_=H?1:0},toggleSwivel(){v=v?0:1},setExtend(){},setLed(H,N){M=H,N&&S.set(N)},setMicGlow(H){T=H?1:0},thump(H=1){C=Math.max(C,H)},ripple(H,N,F){(F||P.touchPanel).material.uniforms.uRipple.value.set(H.x,H.y,N)},swipe(H,N,F){P.touchPanel.material.uniforms.uSwipe.value.set(H,N,0,F)},get exploded(){return E},update(H,N,F){let L=1-Math.pow(.0015,H);E+=(_-E)*L*.9;let B=Cf(E);b+=(Math.max(v,B)-b)*L*.7,h.rotation.x=-1.9*Cf(b);for(let Y of["L","R"]){let ee=x[Y],$=Y==="R"?1:-1,te=B*Math.sin(N*1.1+($>0?0:1.7))*.02;ee.sideGroup.position.set(ee.rest.x+$*.34*B,ee.rest.y+u.position.y+.4*B+te,ee.rest.z+.08*B),ee.tipGroup.position.x=ee.tipBase-.3*B,ee.driverGroup.visible=B>.02,ee.driverGroup.position.x=ee.drvBase-.16*B;let ne=1+C*.02;ee.group.scale.setScalar(ne)}C*=Math.pow(.02,H);for(let[Y,ee]of Object.entries(t)){y[Y]=(y[Y]||0)+((P.hover===Y?1:0)-(y[Y]||0))*L,g.copy(P.accent).multiplyScalar(.13*y[Y]);for(let $ of ee)$.emissive&&!A.has($)&&$.emissive.copy(g)}for(let Y of I){let ee=Y.material.uniforms;ee.uTime.value=N,ee.uColor.value.copy(P.accent),ee.uHoverAmt.value+=((P.hover==="touch"?1:0)-ee.uHoverAmt.value)*L,ee.uEnabled.value+=((F.touchPanel?1:.15)-ee.uEnabled.value)*L}R+=(T-R)*L;let G=R*(.55+.45*Math.sin(N*5));for(let Y of A)Y.emissive.copy(P.accent).multiplyScalar(G*1.2+.13*(y.mics||0));f.forEach(Y=>{let ee=0;M==="connected"?ee=.9:M==="pairing"?ee=Math.sin(N*12)>0?1:0:M==="charging"&&(ee=.4+.6*(.5+.5*Math.sin(N*2))),Y.material.color.copy(S).multiplyScalar(ee*3)})}};return n.traverse(H=>{H.isMesh&&H.userData.part&&P.pickables.push(H)}),P.pickables.push(...I.filter(H=>!P.pickables.includes(H))),P}var Of=Wt(512,.7),Fe=(i,e,t)=>new V(i,e,t),Ms=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Gf={pro:{body:{color:1513500,roughness:.5,bump:.12,clearcoat:.15,clearcoatRoughness:.5},plateA:{color:328967,roughness:.07,clearcoat:1,clearcoatRoughness:.03},plateB:{color:3421758,roughness:.13,metalness:.85,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.82,bump:.16},inner:{color:2369066,roughness:.76,bump:.08},tip:1316120},buds2:{body:{color:1974051,roughness:.62,bump:.1},plateA:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04,metalness:.15},plateB:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.8,bump:.14},inner:{color:2369066,roughness:.76,bump:.07},tip:1447706},buds2pro:{body:{color:2631981,roughness:.74,bump:.16},plateA:{color:2631981,roughness:.74,bump:.16},plateB:{color:2631981,roughness:.74,bump:.16},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.1},tip:1381913},fe:{body:{color:2829360,roughness:.72,bump:.14},plateA:{color:2303015,roughness:.58,bump:.05},plateB:{color:3816257,roughness:.2,clearcoat:.8,clearcoatRoughness:.12},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.08},tip:1381913}};function Yc(i){return new xe({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Of:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new j(5592405),sheenRoughness:.7})}function DE(i,e,t){let n=Yc({...i,clearcoat:Math.max(i.clearcoat||0,.001)}),s=new j(e.color),r=new j(t.color);return n.onBeforeCompile=o=>{o.uniforms.uCA={value:s},o.uniforms.uCB={value:r},o.uniforms.uRA={value:[e.roughness,t.roughness]},o.uniforms.uMA={value:[e.metalness||0,t.metalness||0]},o.uniforms.uCC={value:[e.clearcoat||0,t.clearcoat||0]},o.uniforms.uCCR={value:[e.clearcoatRoughness??.1,t.clearcoatRoughness??.1]},o.vertexShader=`attribute float aP;
attribute float aB;
varying float vP;
varying float vB;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = aP; vB = aB;`);let a=ht.normal_fragment_maps.replace(/dHdxy_fwd\(\)/g,"dHdxy_fwd() * (1.0 - vP)");o.fragmentShader=`uniform vec3 uCA;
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
#endif`)},n.customProgramCacheKey=()=>"gbpBlend3",n}function HE(i){let e=Gf[i];return{body:Yc(e.body),shell:DE(e.body,e.plateA,e.plateB),case:Yc(e.case),inner:Yc(e.inner),dark:new ge({color:394759,roughness:.85}),silicone:new xe({color:e.tip,roughness:.5,sheen:.5,sheenColor:new j(7041152)}),sleeve:new ge({color:855568,roughness:.5}),gold:new xe({color:14266970,metalness:1,roughness:.28}),grille:new ge({color:1381914,roughness:.75,bumpMap:Of,bumpScale:.6}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1}),hinge:new ge({color:855568,roughness:.45,metalness:.4})}}var ki=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s};function NE(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,c=t-n,l=a-c*c,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,E=p*a-s*g,_=x*a-r*g,b=m*a-o*g,v=E*E+_*_+b*b,M=g*g*a,S=y*y*a,R=Math.sign(c)*c*c*v;return Math.sign(y)*l*S>R?Math.sqrt(v+S)*u-n:Math.sign(g)*l*M<R?Math.sqrt(v+M)*u-t:(Math.sqrt(v*l*u)+g*c)*u-t}}function dh(i,e,t){let n=new je().makeRotationFromQuaternion(e.clone().invert()).elements;return(s,r,o)=>{let a=s-t.x,c=r-t.y,l=o-t.z;return i(t.x+n[0]*a+n[4]*c+n[8]*l,t.y+n[1]*a+n[5]*c+n[9]*l,t.z+n[2]*a+n[6]*c+n[10]*l)}}function Zc(i,e=0){i=i.clone().normalize();let t=Fe(0,1,0).addScaledVector(i,-i.y).normalize(),n=new V().crossVectors(i,t).normalize(),s=Math.cos(e),r=Math.sin(e),o=t.clone().multiplyScalar(s).addScaledVector(n,r),a=new V().crossVectors(i,o).normalize();return{n:i,up:o,side:a}}var UE=(i,e,t,n,s)=>{let r=Math.min(n,s);return(o,a,c)=>{let l=o-i.x,u=a-i.y,h=c-i.z,f=(l*e.x+u*e.y+h*e.z)/n,d=(l*t.x+u*t.y+h*t.z)/s;return(Math.hypot(f,d)-1)*r}},BE=(i,e,t,n=.004)=>(s,r,o)=>{let a=i(s,r,o),c=Math.max(e(s,r,o),-(a+t));return Z(a,-c,n)},_s=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return mn(s.x,s.y,s.z,t)},FE=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return qe(o.x,o.y,o.z,a.x,a.y,a.z,n)};function OE(i,e){let t=i.attributes.position.array,n=i.attributes.normal.array,s=t.length/3,r=new Float32Array(s),o=new Float32Array(s);for(let a=0;a<s;a++){let c=e(t[a*3],t[a*3+1],t[a*3+2],n[a*3],n[a*3+1],n[a*3+2]);r[a]=c[0],o[a]=c[1]}return i.setAttribute("aP",new cn(r,1)),i.setAttribute("aB",new cn(o,1)),i}var fh=(i,e,t,n)=>(s,r,o)=>Z(i(s,r,o),-(s*e.x+r*e.y+o*e.z)-t,n),Qn=(i,e,t,n=.4)=>gt(i,e,t,n);function GE(i,e,{r0:t=.055,dome:n=.088,len:s=.12,oval:r=1}={}){let o=new q,a=e(new O(new he(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");a.position.x=-.03,a.scale.z=r,o.add(a);let c=[],l=t*.72;for(let d=0;d<=32;d++){let p=d/32,x=p<.6?t*.95+(n-t*.95)*Math.sin(p/.6*Math.PI*.5):l+(n-l)*Math.sqrt(Math.max(0,1-((p-.6)/.4)**2));c.push(new re(x,p*s))}let u=e(new O(new ut(c,48).rotateZ(Math.PI/2),i.silicone),"tips");u.position.x=-.05,u.scale.z=r,o.add(u);let h=new O(new he(t*.75,t*.75,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);h.position.x=-.05-s+0,h.scale.z=r;let f=new O(new _t(t*.6,24).rotateY(-Math.PI/2),i.dark);return f.position.x=h.position.x-.022,f.scale.z=r,o.add(h,f),o}function zE(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Fe(-1,0,0),t)}function hh(i,e,t,n,s){let r=s||((a,c)=>t*(1-Math.min(1,a*a+c*c))),o=new O(Jt(i,e,2.2,r,{rings:12,seg:72}),Kt([12,12]));return o.rotation.y=Math.PI/2,o.userData.part="touch",o.userData.side=n==="R"?1:0,o.renderOrder=2,o}function VE(i,e){let t=new q;return t.quaternion.setFromRotationMatrix(new je().makeBasis(i.n,i.up,i.side)),t.position.copy(e),t}function kE(i,e,t){let n=new q,s=[];for(let o=0;o<=16;o++)s.push(new re(.01+o/16*.085,-.016*Math.pow(1-o/16,1.5)));n.add(e(new O(new ut(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new O(new he(.036,.036,.03,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.026,n.add(r),n.quaternion.setFromUnitVectors(Fe(1,0,0),t),n.visible=!1,n}var WE=.007,XE=[-.3,-.27,-.27],qE=[.17,.27,.27];function $c(i,e,t,n,s,r,o=0){let a=[qe(i.x,i.y,i.z,s.x,s.y,s.z,r)];return o&&a.push(qe(i.x,i.y,i.z+o,s.x,s.y,s.z+o,r),qe(i.x,i.y,i.z-o,s.x,s.y,s.z-o,r)),(c,l,u)=>{let h=a[0](c,l,u);for(let f of a.slice(1))h=ye(h,f(c,l,u),.012);return h}}function YE(){let i=Zc(Fe(.9,.22,-.26),.5),e=new Pt().setFromUnitVectors(Fe(1,0,0),i.n),t=fh(dh(ki(Fe(0,0,0),.155,.2,.19),e,Fe(0,0,0)),i.n,.118,.03),n=Fe(-.06,-.06,.05),s=Fe(-.13,-.09,.08),r=Fe(-.16,-.105,.09),o=$c(n,s,.1,.07,r,.068,.016),a=ar(.05,t,o),c=.17,l=.108,u=i.n.clone().multiplyScalar(Math.cos(c)).addScaledVector(i.side,Math.sin(c)),h=i.n.clone().multiplyScalar(Math.cos(c)).addScaledVector(i.side,-Math.sin(c)),f=(v,M,S)=>v*u.x+M*u.y+S*u.z-l,d=(v,M,S)=>v*h.x+M*h.y+S*h.z-l,p=(v,M,S)=>Z(f(v,M,S),d(v,M,S),.004);{let v=a;a=(M,S,R)=>Z(v(M,S,R),p(M,S,R),.016)}let x=Qn(a,Fe(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,.82).normalize(),.5),m=Qn(a,Fe(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),g=_s(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,.85).normalize(),.0075,.016),y=_s(m,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.0065,.014),E=(v,M,S)=>Z(Z(a(v,M,S),-g(v,M,S),.002),-y(v,M,S),.002),_=(v,M,S)=>{let R=f(v,M,S),T=d(v,M,S);return[Ms(-.0042,-.0012,Math.max(R,T)),Ms(-.0035,.0035,T-R)]},b=i.n.clone().multiplyScalar(l/Math.cos(c));return{f:E,weights:_,F:i,tOrigin:b,A:n,B:s,E:r,topMic:x,lowMic:m,touch:{a:.115,b:.135,zFn:(v,M)=>-Math.tan(c)*Math.abs(v)*.115+Math.tan(c)*0+0},micPos:x,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1.1},drvAt:Fe(-.07,-.04,.03),drvN:i.n,pins:[],sensor:null}}function ZE(){let i=Zc(Fe(.92,.12,-.3),-.35),e=Fe(0,-.035,.03),t=Fe(.015,.05,-.04),n=NE(e,t,.165,.138),s=ki(Fe(-.06,-.03,.03),.11,.15,.15),r=Fe(-.08,-.065,.055),o=Fe(-.13,-.09,.08),a=Fe(-.16,-.105,.09),c=$c(r,o,.085,.068,a,.068),l=ar(.045,ar(.06,n,s),c),u=(y,E,_)=>y*i.n.x+E*i.n.y+_*i.n.z-.002,h=Qn(l,Fe(0,0,0),i.n.clone().addScaledVector(i.up,.62).addScaledVector(i.side,.12).normalize(),.5),f=Qn(l,Fe(0,0,0),i.n.clone().addScaledVector(i.up,-.62).addScaledVector(i.side,.05).normalize(),.5),d=_s(h,i.n.clone().addScaledVector(i.up,.62).normalize(),.0072,.015),p=_s(f,i.n.clone().addScaledVector(i.up,-.62).normalize(),.0064,.013),x=(y,E,_)=>Z(Z(l(y,E,_),-d(y,E,_),.002),-p(y,E,_),.002),m=(y,E,_)=>[Ms(-7e-4,7e-4,u(y,E,_)),0],g=Qn(l,Fe(0,0,0),i.n,.5);return{f:x,weights:m,F:i,tOrigin:g,A:e,B:o,E:a,mic1:h,mic2:f,touch:{a:.115,b:.13,dome:.03},micPos:h,tipDir:a.clone().sub(o).normalize(),tipAt:a,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Fe(-.04,-.03,.02),drvN:i.n}}function $E(){let i=Zc(Fe(.95,.14,-.27),-.55),e=new Pt().setFromUnitVectors(Fe(1,0,0),i.n),t=fh(dh(ki(Fe(.005,0,0),.155,.188,.178),e,Fe(0,0,0)),i.n,.118,.03),n=Fe(-.06,-.055,.045),s=Fe(-.13,-.09,.08),r=Fe(-.16,-.105,.09),o=$c(n,s,.095,.068,r,.068),a=ar(.045,t,o),c=Qn(a,Fe(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.55).addScaledVector(i.side,.42).normalize(),.5),l=Qn(a,Fe(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.8).addScaledVector(i.side,-.1).normalize(),.5),u=FE(c,l,i.n.clone().multiplyScalar(.8).addScaledVector(i.up,.45).normalize(),.0125,.012),h=Qn(a,Fe(0,0,0),i.n.clone().multiplyScalar(.75).addScaledVector(i.up,-.45).addScaledVector(i.side,-.4).normalize(),.5),f=_s(h,i.n.clone().multiplyScalar(.85).addScaledVector(i.up,-.3).normalize(),.0068,.014),d=(x,m,g)=>Z(Z(a(x,m,g),-u(x,m,g),.003),-f(x,m,g),.002),p=Qn(a,Fe(0,0,0),i.n,.5);return{f:d,weights:null,F:i,tOrigin:p,A:n,B:s,E:r,slotA:c,slotB:l,pinP:h,touch:{a:.115,b:.13,dome:.03},micPos:c.clone().lerp(l,.5),tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Fe(-.05,-.03,.025),drvN:i.n}}function JE(){let i=Zc(Fe(.95,.12,-.28),-.4),e=new Pt().setFromUnitVectors(Fe(1,0,0),i.n),t=fh(dh(ki(Fe(.005,0,0),.155,.188,.18),e,Fe(0,0,0)),i.n,.118,.03),n=Fe(-.06,-.055,.045),s=Fe(-.13,-.09,.08),r=Fe(-.16,-.105,.09),o=$c(n,s,.095,.07,r,.068),a=ar(.042,t,o),c=Qn(a,Fe(0,0,0),i.n,.5),l=c.clone(),u=UE(l,i.side,i.up,.098,.122),h=(b,v,M)=>Math.max(u(b,v,M),-((b-l.x)*i.n.x+(v-l.y)*i.n.y+(M-l.z)*i.n.z+.03)),f=.01,d=BE(a,h,f,.006),p=Qn(a,Fe(0,0,0),i.n.clone().multiplyScalar(.62).addScaledVector(i.up,.1).addScaledVector(i.side,.78).normalize(),.5),x=Qn(a,Fe(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),m=_s(p,i.n.clone().multiplyScalar(.6).addScaledVector(i.side,.8).normalize(),.0062,.013),g=_s(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.006,.013),y=(b,v,M)=>Z(Z(d(b,v,M),-m(b,v,M),.002),-g(b,v,M),.002),E=i.up.clone().multiplyScalar(.8).addScaledVector(i.side,.6).normalize();return{f:y,weights:(b,v,M)=>{let S=Ms(-.03,-.012,(b-l.x)*i.n.x+(v-l.y)*i.n.y+(M-l.z)*i.n.z),R=(1-Ms(-.008,-.001,h(b,v,M)))*S,T=1-Ms(-.006,-.002,a(b,v,M)),C=(b-l.x)*E.x+(v-l.y)*E.y+(M-l.z)*E.z,I=(b-l.x)*i.side.x+(v-l.y)*i.side.y+(M-l.z)*i.side.z;return[R*T,Ms(-.004,.004,C+.45*I)]},F:i,tOrigin:c.clone().addScaledVector(i.n,-f),A:n,B:s,E:r,mic1:p,mic2:x,touch:{a:.09,b:.114,dome:.016},micPos:p,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Fe(-.05,-.03,.025),drvN:i.n,panelC:l,recessDepth:f,wing:[Fe(-.035,.1,-.1),Fe(-.055,.155,-.135),Fe(-.03,.205,-.155)]}}var KE={pro:YE,buds2:ZE,buds2pro:$E,fe:JE};function jE(i,e,t,n){let s=KE[i](),r=Ne(`gbp-${i}-bud`,()=>{let _=De(s.f,XE,qE,WE);return s.weights?OE(_,s.weights):_}),o=new q,a=n(new O(r,s.weights?t.shell:t.body),"touch");if(o.add(a),s.wing){let _=new Cn(s.wing,!1,"centripetal"),b=new O(new Zn(_,28,.014,8,!1),t.silicone);b.scale.set(.72,1,.72),o.add(b)}let c=s.touch,l=VE(s.F,Fe(0,0,0)),u;i==="pro"?(u=hh(c.a,c.b,0,e,_=>-Math.tan(.17)*Math.abs(_)*c.a),l.position.copy(s.tOrigin).addScaledVector(s.F.n,.0018)):i==="fe"?(u=hh(c.a,c.b,0,e,(_,b)=>c.dome*(1-Math.min(1,_*_+b*b))-c.dome),l.position.copy(s.tOrigin).addScaledVector(s.F.n,.0016)):(u=hh(c.a,c.b,c.dome,e),l.position.copy(s.tOrigin).addScaledVector(s.F.n,-c.dome+.0016)),l.add(u),o.add(l);let h=t.dark.clone();h.emissive=new j(0);let f=[],d=(_,b,v)=>{let M=n(new O(new he(v,v,.004,20),h),"mics");return f.push(M.material),M.quaternion.setFromUnitVectors(Fe(0,1,0),b),M.position.copy(_).addScaledVector(b,-.012),o.add(M),M},p=s.F;if(i==="pro")d(s.topMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,.85).normalize(),.0062),d(s.lowMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0055);else if(i==="buds2")d(s.mic1,p.n.clone().addScaledVector(p.up,.62).normalize(),.006),d(s.mic2,p.n.clone().addScaledVector(p.up,-.62).normalize(),.0054);else if(i==="buds2pro"){let _=n(new O(new Dt(.0095,s.slotA.distanceTo(s.slotB),6,14),h),"mics");f.push(_.material);let b=s.slotB.clone().sub(s.slotA).normalize(),v=p.n.clone().multiplyScalar(.8).addScaledVector(p.up,.45).normalize();_.quaternion.setFromUnitVectors(Fe(0,1,0),b),_.scale.setScalar(1),_.position.copy(s.slotA).lerp(s.slotB,.5).addScaledVector(v,-.0125),o.add(_),d(s.pinP,p.n.clone().multiplyScalar(.85).addScaledVector(p.up,-.3).normalize(),.0055)}else d(s.mic1,p.n.clone().multiplyScalar(.6).addScaledVector(p.side,.8).normalize(),.005),d(s.mic2,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0048);let x=(_,b)=>{let v=b.clone().normalize(),M=gt(s.f,_,v,.5),S=.004,R=Fe(s.f(M.x+S,M.y,M.z)-s.f(M.x-S,M.y,M.z),s.f(M.x,M.y+S,M.z)-s.f(M.x,M.y-S,M.z),s.f(M.x,M.y,M.z+S)-s.f(M.x,M.y,M.z-S)).normalize();return{p:M,n:R}},m=(_,b,v,M=8e-4)=>{let S=new O(_,b);return S.quaternion.setFromUnitVectors(Fe(0,1,0),v.n),S.position.copy(v.p).addScaledVector(v.n,M),o.add(S),S},g=s.inner||{sensor:Fe(-.3,0,-.02),pins:[Fe(-.3,.07,-.07),Fe(-.3,.07,-.025)]};m(new he(.0125,.0125,.003,24),t.dark,x(Fe(-.02,g.sensor.y,g.sensor.z),Fe(-1,0,0)));for(let _ of g.pins)m(new he(.0085,.0085,.004,16),t.gold,x(Fe(-.02,_.y,_.z),Fe(-1,-.1,0)));let y=GE(t,n,s.tipOpts);zE(y,s.tipAt,s.tipDir);let E=kE(t,n,s.drvN);return E.position.copy(s.drvAt),o.add(y,E),{group:o,head:a,tipGroup:y,driverGroup:E,stemGroup:new q,touch:u,micMats:f,tipBase:y.position.clone(),tipDir:s.tipDir,drvBase:E.position.clone(),drvDir:s.drvN.clone().negate(),micPos:s.micPos,S:s}}var QE={pro:{hw:.5,hd:.5,r:.24,rr:.2,H:.58,LH:.23,dome:.03,well:{x:.2,rx:.17,ry:.19,rz:.28,z:.06},ledOut:!0},buds2:{hw:.5,hd:.5,r:.21,rr:.18,H:.55,LH:.21,dome:.02,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},buds2pro:{hw:.5,hd:.5,r:.2,rr:.16,H:.54,LH:.21,dome:.012,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},fe:{hw:.5,hd:.5,r:.2,rr:.15,H:.54,LH:.2,dome:0,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1}},Bf=.014;function ev(i){let e=QE[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:c}=e,l=o-a,u=.03,h=.005,f=it(t,n,s,0,o,r),d=(R,T,C)=>f(R,T,C)-(c?c*Math.max(0,Math.min(1,(T-l)/a))*Math.max(0,1-(R/t)**2):0),p=it(t-u,n-u,s-u,l-.2,o-u-.01,Math.max(.02,r-u)),x=it(t-u,n-u,s-u,l-.035,l+.2,.012),m=e.well,g=ki(Fe(-m.x,l-.035,m.z),m.rx,m.ry,m.rz),y=ki(Fe(m.x,l-.035,m.z),m.rx,m.ry,m.rz),E=Et(0,l-.035,-n+u+.1,t-u-.07,.022,.1,.015),_=Et(0,l*.42,-n,.05,.016,.03,.014),b=Et(0,l-h,n,.08,.012,.03,.009),v=(R,T,C)=>{let I=Z(d(R,T,C),T-(l-h),.008);return I=Z(I,-x(R,T,C),.008),I=ye(I,Z(E(R,T,C),d(R,T,C),.004),.012),I=Z(I,-Math.min(g(R,T,C),y(R,T,C)),.03),I=Z(I,-_(R,T,C),.003),I=Z(I,-b(R,T,C),.004),I},M=[ki(Fe(-m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8),ki(Fe(m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8)];return{C:e,HB:l,outer:d,base:v,lid:(R,T,C)=>{let I=Z(Z(d(R,T,C),l+h-T,.008),-p(R,T,C),.01);return I=Z(I,-Math.min(M[0](R,T,C),M[1](R,T,C)),.012),I},W:m}}function tv(i,e,t){let n=ev(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,c=(_,b,v)=>n.outer(_,b,v)<-.012?1:0,l=.03,u=Ne(`gbp-${i}-case`,()=>De(n.base,[-s-l,-l,-r-l],[s+l,a+.045,r+l],Bf,{classify:c})),h=Ne(`gbp-${i}-lid`,()=>De(n.lid,[-s-l,a-.02,-r-l],[s+l,o+.08,r+l],Bf,{classify:c}).translate(0,-a,r)),f=new q;f.position.y=-1;let d=t(new O(u,[e.case,e.inner]),"case"),p=t(new O(h,[e.case,e.inner]),"case");f.add(d);let x=n.W;for(let _ of[-1,1])for(let b of[-.032,.032]){let v=a-.035-x.ry*Math.sqrt(Math.max(0,1-((_*x.x+b-_*x.x)/x.rx)**2-(-.215/x.rz)**2)),M=new O(new he(.009,.009,.01,14),e.gold);M.position.set(_*x.x+b,v+.004,x.z-.215),f.add(M)}let m=new q;m.position.set(0,a,-r),m.add(p),m.rotation.x=-1.9,f.add(m);let g=new O(new he(.03,.03,.3,24).rotateZ(Math.PI/2),e.hinge);g.position.set(0,a-.002,-r+.012),f.add(g);let y=new St({color:0,toneMapped:!1}),E=new O(new Ft(.0085,14,10),y);return n.C.ledOut?(E.scale.z=.4,E.position.set(0,a*.55,r+.001)):(E.scale.y=.4,E.position.set(0,a-.033,r-.1)),f.add(E),E.userData.part="case",{caseGroup:f,lidPivot:m,leds:[E],HB:a,D:r*2,hd:r}}var Ff=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function vo(i="pro"){Gf[i]||(i="pro");let e=HE(i),t={},n=new q;n.name="galaxy-buds-"+i;let s=(C,I)=>{C.userData.part=I,C.castShadow=!0;let A=w=>{let P=w.clone();return w.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(P.onBeforeCompile=w.onBeforeCompile,P.customProgramCacheKey=w.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let w of[C.material].flat())(t[I]||=new Set).add(w);return C},{caseGroup:r,lidPivot:o,leds:a,HB:c,D:l}=tv(i,e,s);n.add(r);let u=.6,h={};for(let C of["L","R"]){let I=C==="R"?1:-1,A=new q;A.position.set(I*u,.12,.05);let w=new q,P=jE(i,C,e,s);P.group.scale.x=I,w.add(P.group),w.rotation.y=-I*.35,A.add(w),n.add(A),h[C]={...P,sideGroup:A,mount:w}}n.position.y=.1,n.scale.setScalar(1.3);let f=new j,d={},p=0,x=0,m=1,g=1,y="off",E=new j(16777215),_=0,b=0,v=0,M=(C,I,A)=>new V(C,I,A),S=[h.L.touch,h.R.touch],R=new Set([...h.L.micMats,...h.R.micMats]),T={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.32,.35,.35],ringScale:.55,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(M(0,.06,0)),mics:()=>h.L.head.localToWorld(h.L.micPos.clone()),tips:()=>h.R.tipGroup.localToWorld(M(-.2,0,0)),case:()=>r.localToWorld(M(.38,c*.6,l/2)),driver:()=>h.R.driverGroup.localToWorld(M(0,.09,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,I){y=C,I&&E.set(I)},setMicGlow(C){b=C?1:0},thump(C=1){v=Math.max(v,C)},ripple(C,I,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,I)},swipe(C,I,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,I,0,A)},get exploded(){return p},update(C,I,A){let w=1-Math.pow(.0015,C);p+=(x-p)*w*.9;let P=Ff(p);m+=(Math.max(g,P)-m)*w*.7,o.rotation.x=-1.9*Ff(m);for(let N of["L","R"]){let F=h[N],L=N==="R"?1:-1,B=Math.sin(I*1.1+(L>0?0:1.7))*.03;F.sideGroup.position.set(L*(u+.3*P),.12+.3*P+B,.05),F.tipGroup.position.copy(F.tipBase).addScaledVector(F.tipDir,.3*P),F.driverGroup.visible=P>.02,F.driverGroup.position.copy(F.drvBase).addScaledVector(F.drvDir,.16*P);let G=1+v*.02;F.group.scale.set(L*G,G,G)}v*=Math.pow(.02,C);for(let[N,F]of Object.entries(t)){d[N]=(d[N]||0)+((T.hover===N?1:0)-(d[N]||0))*w,f.copy(T.accent).multiplyScalar(.13*d[N]);for(let L of F)L.emissive&&!R.has(L)&&L.emissive.copy(f)}for(let N of S){let F=N.material.uniforms;F.uTime.value=I,F.uColor.value.copy(T.accent),F.uHoverAmt.value+=((T.hover==="touch"?1:0)-F.uHoverAmt.value)*w,F.uEnabled.value+=((A.touchPanel?1:.15)-F.uEnabled.value)*w}_+=(b-_)*w;let H=_*(.55+.45*Math.sin(I*5));for(let N of R)N.emissive.copy(T.accent).multiplyScalar(H*1.2+.13*(d.mics||0));a.forEach(N=>{let F=0;y==="connected"?F=.9:y==="pairing"?F=Math.sin(I*12)>0?1:0:y==="charging"&&(F=.4+.6*(.5+.5*Math.sin(I*2))),N.material.color.copy(E).multiplyScalar(F*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...S.filter(C=>!T.pickables.includes(C))),T}var sA=Wt(512,.7),Xt=(i,e,t)=>new V(i,e,t),bo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function nv(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new on(t);return n.colorSpace=Nt,n.anisotropy=4,n}var iv=(i,e,t=9)=>nv(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),So={buds3pro:{pro:!0,hasTip:!0,glass:{roughness:.03,transmission:1,tint:15002094,attDist:.55},tab:[2907391,16742958]},buds3:{pro:!1,hasTip:!1,glass:{roughness:.16,transmission:1,tint:14015200,attDist:.4},tab:[2907391,16742958]}};function zf(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-gb3",t}function sv(i){let e=So[i],t=new xe({color:11844033,metalness:1,roughness:.3,clearcoat:.35,clearcoatRoughness:.18,envMapIntensity:1});return{bud:e.pro?zf(t,{color:723983,roughness:.1,metalness:.2,clearcoat:1}):t,case:zf(new xe({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),{color:460552,roughness:.7,metalness:0,clearcoat:0}),metal:new xe({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),insert:new xe({color:9278363,metalness:.28,roughness:.48,clearcoat:.18,clearcoatRoughness:.32}),glass:new xe({color:10266806,metalness:0,roughness:.28,transparent:!0,opacity:.26,transmission:.46,ior:1.45,thickness:.035,attenuationColor:new j(6714246),attenuationDistance:1.2,specularIntensity:.16,envMapIntensity:.1,clearcoat:0,depthWrite:!1,side:di}),dark:new ge({color:328966,roughness:.9}),silicone:new xe({side:Ot,color:2434602,roughness:.5,sheen:.5,sheenColor:new j(7041152),sheenRoughness:.5}),grille:new ge({map:iv("#2a2c30","#050506",7),roughness:.75,metalness:.2}),copper:new xe({color:13145208,metalness:.9,roughness:.32}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}function kf(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,c=t-n,l=a-c*c,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,E=p*a-s*g,_=x*a-r*g,b=m*a-o*g,v=E*E+_*_+b*b,M=g*g*a,S=y*y*a,R=Math.sign(c)*c*c*v;return Math.sign(y)*l*S>R?Math.sqrt(v+S)*u-n:Math.sign(g)*l*M<R?Math.sqrt(v+M)*u-t:(Math.sqrt(v*l*u)+g*c)*u-t}}function rv(i,e,t,n,s,r,o,a){return(c,l,u)=>{let h=c-i.x,f=l-i.y,d=u-i.z,p=Math.abs(h*e.x+f*e.y+d*e.z)-s+a,x=Math.abs(h*t.x+f*t.y+d*t.z)-r+a,m=Math.abs(h*n.x+f*n.y+d*n.z)-o+a;return Math.hypot(Math.max(p,0),Math.max(x,0),Math.max(m,0))+Math.min(Math.max(p,x,m),0)-a}}function Vf(i,e,t,n,s,r,o,a=.004){return(c,l,u)=>{let h=c-i.x,f=l-i.y,d=u-i.z,p=(h*e.x+f*e.y+d*e.z)/s,x=(h*t.x+f*t.y+d*t.z)/r,m=Math.abs(h*n.x+f*n.y+d*n.z),y=(Math.hypot(p,x)-1)*Math.min(s,r)+a,E=m-o+a;return Math.min(Math.max(y,E),0)+Math.hypot(Math.max(y,0),Math.max(E,0))-a}}function ov(i,e,t=.002){return Xt(i(e.x+t,e.y,e.z)-i(e.x-t,e.y,e.z),i(e.x,e.y+t,e.z)-i(e.x,e.y-t,e.z),i(e.x,e.y,e.z+t)-i(e.x,e.y,e.z-t)).normalize()}function gh(i,e,t,n=Xt(1,0,0)){let s=gt(i,e,t.clone().normalize(),1),r=ov(i,s),o=n.clone().addScaledVector(r,-n.dot(r)).normalize(),a=new V().crossVectors(r,o).normalize();return{p:s,n:r,u:o,v:a}}var Jc=(i,e,t)=>new Pt().setFromRotationMatrix(new je().makeBasis(i,e,t)),av=.0052,xh={buds3pro:{tx:.095,tz:.1,top:.06,bot:-.54},buds3:{tx:.088,tz:.094,top:.06,bot:-.5}};function Wf(i){let{tx:e,tz:t,top:n,bot:s}=xh[i],r=Et(0,(n+s)/2,0,e,(n-s)/2,t,.022),o=.034,a=Math.SQRT1_2,c=Math.hypot(.11,.065),l=Math.hypot(.07,.06),u=[.11/c,-.065/c],h=[.07/l,-.06/l],f=u[0]*e+u[1]*(s+.11),d=h[0]*t+h[1]*(s+.07);return(p,x,m)=>{let g=r(p,x,m),y=Math.abs(p),E=Math.abs(m);return g=Z(g,(y+E)*a-(e+t-o)*a,.01),g=Z(g,u[0]*y+u[1]*x-f,.007),g=Z(g,h[0]*E+h[1]*x-d,.007),g}}function cv(){let{tx:i,tz:e,top:t,bot:n}=xh.buds3pro,s=Wf("buds3pro"),r=Xt(0,.05,0),o=Xt(.2,.034,.01),a=kf(r,o,.2,.092),c=qe(.2,.034,.01,.28,.028,.013,.066),l=(E,_,b)=>Z(ye(a(E,_,b),c(E,_,b),.03),-E-i,.012),u=(E,_,b)=>ye(s(E,_,b),l(E,_,b),.011),h=gh(u,Xt(.03,.05,0),Xt(.2,.78,.6),Xt(1,0,0)),f=rv(h.p,h.u,h.v,h.n,.034,.024,.011,.008),d=-.023,p=-.46,x=-.01,m=qe(d,p,e,d,x,e,.0125);return{f:(E,_,b)=>{let v=Z(u(E,_,b),-f(E,_,b),.004);return v=Z(v,-m(E,_,b),.003),v},base:u,mix:(E,_,b,v,M,S)=>bo(.8,.95,S)*bo(-.01,-.003,E)*(1-bo(.044,.056,E))*(1-bo(0,.03,_))*bo(n+.04,n+.07,_),V0:h,sx:d,sy0:p,sy1:x,tx:i,tz:e,top:t,bot:n,tipAt:Xt(.255,.03,.012)}}function lv(){let{tx:i,tz:e,top:t,bot:n}=xh.buds3,s=Wf("buds3"),r=kf(Xt(.035,.07,0),Xt(.15,.1,.004),.2,.158),o=(d,p,x)=>Z(r(d,p,x),-d-i,.014),a=(d,p,x)=>ye(s(d,p,x),o(d,p,x),.011),c=gh(a,Xt(.07,.05,0),Xt(1,-.12,.2),Xt(0,1,0)),l=Vf(c.p,c.u,c.v,c.n,.115,.082,.014),u=gh(a,Xt(0,.1,0),Xt(-.42,.5,.75),Xt(0,1,0)),h=Vf(u.p,u.u,u.v,u.n,.022,.022,.012,.003);return{f:(d,p,x)=>Z(Z(a(d,p,x),-l(d,p,x),.005),-h(d,p,x),.003),base:a,Vt:c,M0:u,tx:i,tz:e,top:t,bot:n}}function uv(i,e){let t=new q,n=[new re(.03,0)],s=.17;for(let a=0;a<=26;a++){let c=a/26;n.push(new re(.056+.068*Math.sin(Math.min(1,c*1.05)*Math.PI*.56)*(.65+.35*Math.min(1,c*4)),c*s))}for(let a=1;a<=8;a++){let c=a/8*Math.PI*.5;n.push(new re(.118-.032*Math.sin(c)-.026*(a/8),s+.012*Math.sin(c)-.004))}let r=e(new O(new ut(n,56).rotateZ(-Math.PI/2),i.silicone),"tips");r.scale.set(1,1,.9);let o=new O(new _t(.056,28).rotateY(Math.PI/2),i.grille);return o.position.x=s-.01,t.add(r,o),t}function hv(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.095,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.04,.04,.034,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.rotation.y=Math.PI,t.visible=!1,t}function dv(i,e,t,n){let s=So[i],r=s.pro?cv():lv(),{tx:o,tz:a,bot:c}=r,l=Ne(`gb3-${i}-bud`,()=>De(r.f,[-.17,c-.04,-.25],[.34,.31,.25],av,s.pro?{mix:r.mix}:{})),u=new q,h=n(new O(l,t.bud),"mics");u.add(h);let f=new ge({color:328966,roughness:.9,emissive:new j(0)});f.map=t.grille.map;let d=[],p=S=>(S.userData.part="mics",u.add(S),d.push(S),S),x=Xt(0,-.65,.76).normalize(),m=Xt(0,c+.036,a-.012),g=gt(r.f,m.clone().addScaledVector(x,-.04),x,.2),y=Jc(Xt(1,0,0),new V().crossVectors(x,Xt(1,0,0)).normalize(),x),E=new O(new Qt(.05,.026,.006),new ge({color:So[i].tab[e==="R"?1:0],roughness:.45}));E.quaternion.copy(y),E.position.copy(g).addScaledVector(x,5e-4),u.add(E);for(let S of[-.052,.052]){let R=new O(new _t(.0075,12),f);R.quaternion.copy(y),R.position.copy(g).add(Xt(S*.5,.012,.004)).addScaledVector(x,8e-4),p(R)}let _=null,b;if(s.pro){let S=new O(new Gn(.056,.04),f);S.quaternion.copy(Jc(r.V0.u,r.V0.v,r.V0.n)),S.position.copy(r.V0.p).addScaledVector(r.V0.n,-.0075),p(S);let R=r.sy1-r.sy0;_=new O(new Dt(.0085,R-.017,4,10),new St({color:16777215,toneMapped:!1})),_.scale.z=.5,_.position.set(r.sx,(r.sy0+r.sy1)/2,a-.0065),u.add(_),b=new q;let T=uv(t,n);b.add(T),b.position.copy(r.tipAt)}else{b=new q;let S=n(new O(new _t(1,40),t.grille.clone()),"tips");S.scale.set(.098,.067,1),S.quaternion.copy(Jc(r.Vt.u,r.Vt.v,r.Vt.n)),S.position.copy(r.Vt.p).addScaledVector(r.Vt.n,-.0125),b.add(S);let R=new O(new _t(.02,20),f);R.quaternion.copy(Jc(r.M0.u,r.M0.v,r.M0.n)),R.position.copy(r.M0.p).addScaledVector(r.M0.n,-.0105),p(R)}u.add(b);let v=new O(Jt(o*.62,.2,4,()=>0,{rings:10,seg:64}),Kt([4,22]));v.position.set(0,-.22,a+.0015),v.userData.part="touch",v.userData.side=e==="R"?1:0,v.renderOrder=2,u.add(v);let M=hv(t,n);return M.position.set(.12,.03,.01),u.add(M),{group:u,head:h,tipGroup:b,driverGroup:M,touch:v,micMat:f,strip:_,tipBase:b.position.x,drvBase:M.position.x}}var Xf={buds3pro:{hw:.72,hd:.6,r:.34,rr:.26,H:1.14,LH:.58,bx:.165},buds3:{hw:.72,hd:.58,r:.32,rr:.26,H:1.1,LH:.54,bx:.17}},ph=.0085,Wi=.036;function fv(i){let e=Xf[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,c=o-a,l=.005,u=it(t,n,s,0,o,r),h=(x,m,g)=>{let y=1-.03*Math.max(0,Math.min(1,(c-m)/c));return u(x/y,m,g/y)*y},f=it(t-Wi,n-Wi,s-Wi,c-.2,o-Wi-.01,Math.max(.03,r-Wi));return{C:e,HB:c,outer:h,base:(x,m,g)=>Z(h(x,m,g),m-(c-l),.008),lid:(x,m,g)=>Z(Z(h(x,m,g),c+l-m,.008),-f(x,m,g),.01)}}function pv(i){let{hw:e,hd:t,r:n}=i.C,s=i.HB-.04,r=i.HB+.075,o=it(e-Wi-.024,t-Wi-.024,n-Wi-.024,s,r,.075),a=[-1,1].map(l=>{let u=l*.245,h=Et(u,r+.002,.15,.19,.075,.19,.075),f=qe(u,r+.003,.04,l*.46,r+.003,-.28,.088);return(d,p,x)=>ye(h(d,p,x),f(d,p,x),.045)});return{f:(l,u,h)=>Z(o(l,u,h),-Math.min(a[0](l,u,h),a[1](l,u,h)),.018),y1:r}}function mv(i,e,t){let n=fv(i),{hw:s,hd:r,H:o,r:a}=n.C,c=n.HB,l=.03,u=Ne(`gb3-${i}-case`,()=>De(n.base,[-s-l,-l,-r-l],[s+l,c+.12,r+l],ph)),h=pv(n),f=Ne(`gb3-${i}-tray`,()=>De(h.f,[-s,c-.04,-r],[s,h.y1+.03,r],ph)),d=c+.07,p=Ne(`gb3-${i}-lid`,()=>De(n.lid,[-s-l,c-.02,-r-l],[s+l,o+.08,r+l],ph,{classify:(S,R,T)=>R<d?1:0}).translate(0,-c,r)),x=new q;x.position.y=-1;let m=t(new O(u,e.metal),"case"),g=t(new O(f,e.insert),"case"),y=t(new O(p,[e.glass,e.metal]),"case");x.add(m,g);let E=new q;E.position.set(0,c,-r),E.add(y),E.rotation.x=-1.9,x.add(E);for(let S of[-1,1])for(let R of[-.02,.02]){let T=new O(new he(.008,.008,.01,12),e.copper);T.position.set(S*.43,h.y1+.008,-.24+R),x.add(T)}let _=new St({color:0,toneMapped:!1}),b=c*.46,v=gt(n.base,Xt(0,b,0),Xt(0,0,1),1).z,M=new O(new Ft(.0105,16,10),_);return M.scale.z=.35,M.position.set(0,b,v+5e-4),M.userData.part="case",x.add(M),{caseGroup:x,lidPivot:E,leds:[M],HB:c,D:r*2}}function yh(i="buds3pro"){So[i]||(i="buds3pro");let e=So[i],t=sv(i),n={},s=new q;s.name="galaxy-"+i;let r=(F,L)=>{F.userData.part=L,F.castShadow=!0;let B=G=>{let Y=G.clone();return G.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(Y.onBeforeCompile=G.onBeforeCompile,Y.customProgramCacheKey=G.customProgramCacheKey),Y};F.material=Array.isArray(F.material)?F.material.map(B):B(F.material);for(let G of[F.material].flat())(n[L]||=new Set).add(G);return F},{caseGroup:o,lidPivot:a,leds:c,HB:l,D:u}=mv(i,t,r);s.add(o);let h=Xf[i].bx,f=-1+l+.13,d={};for(let F of["L","R"]){let L=F==="R"?1:-1,B=new q;B.position.set(L*.245,f,.15);let G=new q,Y=dv(i,F,t,r);Y.group.scale.x=L,G.add(Y.group);let ee=new en;ee.position.set(L*.15,-.13,0),G.add(ee),B.add(G),s.add(B),d[F]={...Y,sideGroup:B,mount:G,shieldAnchor:ee,shieldSize:[.5,.56,.4]}}s.position.y=.1,s.scale.setScalar(1);let p=new j,x={},m=0,g=0,y=0,E=0,_=1,b=1,v="off",M=new j(16777215),S=0,R=0,T=0,C=[d.L.touch,d.R.touch],I=new Set([d.L.micMat,d.R.micMat]),A=new j(15397375),w=new j,P=new j(16773336),H=new j(14412031),N={root:s,sides:d,parts:n,touchPanel:d.R.touch,touchPanels:C,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.5,.56,.4],ringScale:.8,views:{home:{az:.45,polar:1.28,r:7.4},sound:{az:.45,polar:1.28,r:7.4},controls:{az:.3,polar:1.3,r:5.2},device:{az:-.35,polar:1.12,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>d.R.touch.localToWorld(Xt(0,.05,.01)),mics:()=>d.L.head.localToWorld(Xt(0,-.46,.1)),tips:()=>d.R.tipGroup.localToWorld(Xt(.12,0,0)),case:()=>o.localToWorld(Xt(.42,l*.46,u/2)),driver:()=>d.R.driverGroup.localToWorld(Xt(0,.09,0))},setExplode(F){g=F?1:0},toggleSwivel(){b=b?0:1},setExtend(){},setShowcase(F){E=F?1:0},setLed(F,L){v=F,L&&M.set(L)},setMicGlow(F){R=F?1:0},thump(F=1){T=Math.max(T,F)},ripple(F,L,B){(B||N.touchPanel).material.uniforms.uRipple.value.set(F.x,F.y,L)},swipe(F,L,B){for(let G of C)G.material.uniforms.uSwipe.value.set(F,L,0,B)},get exploded(){return m},update(F,L,B){let G=1-Math.pow(.0015,F);m+=(g-m)*G*.9,y+=(E-y)*G*.9;let Y=mh(m),ee=Math.max(Y,mh(y)*.8);_+=(Math.max(b,ee)-_)*G*.7,a.rotation.x=-1.9*mh(_);for(let te of["L","R"]){let ne=d[te],fe=te==="R"?1:-1,de=ee*Math.sin(L*1.1+(fe>0?0:1.7))*.03;ne.sideGroup.position.set(fe*(.245+.42*ee),f+.62*ee+de,.15+.1*ee),ne.mount.rotation.set(1.08*(1-Y),-fe*.95*ee,0),ne.tipGroup.position.x=ne.tipBase+(e.pro?.3:.1)*Y,ne.driverGroup.visible=Y>.02,ne.driverGroup.position.x=ne.drvBase+.2*Y;let Ue=1+T*.02;ne.group.scale.set(fe*Ue,Ue,Ue)}T*=Math.pow(.02,F);for(let[te,ne]of Object.entries(n)){x[te]=(x[te]||0)+((N.hover===te?1:0)-(x[te]||0))*G,p.copy(N.accent).multiplyScalar(.13*x[te]);for(let fe of ne)fe.emissive&&!I.has(fe)&&fe.emissive.copy(p)}for(let te of C){let ne=te.material.uniforms;ne.uTime.value=L,ne.uColor.value.copy(N.accent),ne.uHoverAmt.value+=((N.hover==="touch"?1:0)-ne.uHoverAmt.value)*G,ne.uEnabled.value+=((B.touchPanel?1:.15)-ne.uEnabled.value)*G}S+=(R-S)*G;let $=S*(.55+.45*Math.sin(L*5));for(let te of I)te.emissive.copy(N.accent).multiplyScalar($*1.4+.13*(x.mics||0));if(c.forEach(te=>{let ne=0;v==="connected"?ne=.9:v==="pairing"?ne=Math.sin(L*12)>0?1:0:v==="charging"&&(ne=.4+.6*(.5+.5*Math.sin(L*2))),te.material.color.copy(M).multiplyScalar(ne*3)}),e.pro){let te=B.noiseMode;w.copy(A).lerp(te==="ambient"?P:H,te==="off"?0:.5);let ne=te==="off"?1.1:1.8+.2*Math.sin(L*1.4);v==="pairing"?ne=Math.sin(L*12)>0?3:.3:v==="charging"?ne=1+1.4*(.5+.5*Math.sin(L*2)):v==="connected"&&w.lerp(M,.25);for(let fe of["L","R"])d[fe].strip.material.color.copy(w).multiplyScalar(ne)}}};return s.traverse(F=>{F.isMesh&&F.userData.part&&N.pickables.push(F)}),N.pickables.push(...C.filter(F=>!N.pickables.includes(F))),N}var mh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Sh=(i,e)=>Ne(i,()=>{let t=performance.now(),n=e();return console.log(i,Math.round(performance.now()-t),"ms"),n}),Ze=1/40,gv=Wt(512,.7),qi=(i,e,t)=>new V(i,e,t),Kc=i=>Math.max(0,Math.min(1,i)),xv=(i,e,t)=>{let n=Kc((t-i)/(e-i));return n*n*(3-2*n)};function $f(i,e,t,{repeat:n=!1,aniso:s=4}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new on(r);return o.colorSpace=Nt,o.anisotropy=s,n&&(o.wrapS=o.wrapT=qn),o}var yv=()=>$f(64,64,(i,e,t)=>{i.fillStyle="#050607",i.fillRect(0,0,e,t),i.strokeStyle="#252a30",i.lineWidth=5;for(let n=-t;n<=e+t;n+=16)i.beginPath(),i.moveTo(n,0),i.lineTo(n+t,t),i.stroke(),i.beginPath(),i.moveTo(n+t,0),i.lineTo(n,t),i.stroke()},{repeat:!0,aniso:8}),Mv=i=>$f(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.arc(t/2,n/2,t*.46,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.beginPath(),e.arc(t/2,n/2,t*.45,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,0.55)",e.font="bold 70px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+4)}),Jf={black:{shell:{color:855569,metalness:.18,roughness:.2,clearcoat:1,clearcoatRoughness:.12},matte:{color:1908258,metalness:0,roughness:.5,bump:.12},caseOuter:{color:987155,metalness:.25,roughness:.16,clearcoat:1,clearcoatRoughness:.05},caseIn:{color:723982,metalness:0,roughness:.92,bump:.1},gold:13214298},bronze:{shell:{color:12944488,metalness:.9,roughness:.14,clearcoat:1,clearcoatRoughness:.05},matte:{color:8212293,metalness:0,roughness:.55,bump:.12},caseOuter:{color:10907228,metalness:.5,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},caseIn:{color:9330517,metalness:0,roughness:.6,bump:.2},gold:14726250}};function Mh(i){return new xe({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?gv:null,bumpScale:i.bump||0})}function _v(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness||0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbl-twoTone",t}function Ev(i){let e=Jf[i];return{shell:_v(Mh(e.shell),e.matte),case:Mh(e.caseOuter),inner:Mh(e.caseIn),dark:new St({color:329223,side:Ot,toneMapped:!1}),mesh:new St({color:1975080,map:yv(),side:Ot,toneMapped:!1}),mic:new ge({color:460809,roughness:.82,metalness:.1,emissive:0,side:Ot}),gold:new xe({color:e.gold,metalness:1,roughness:.25}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1}),hinge:new xe({color:e.caseOuter.color,metalness:.7,roughness:.3,clearcoat:.6})}}var _h={y:1.6,z:22,r:18.5};function Kf(i,e){let t=i+5.4,n=e-.15,s=10.9,r=-.8,o=Kc((t*s+n*r)/(s*s+r*r)),a=Math.hypot(t-s*o,n-r*o)-8.1,c=Math.hypot(i-_h.y,e-_h.z)-_h.r;return Z(a,-c,.85)}var jf=(i,e,t,n,s,r,o)=>{let a=s-t,c=r-n,l=i-t,u=e-n,h=Kc((l*a+u*c)/(a*a+c*c||1));return Math.hypot(l-a*h,u-c*h)-o},kn={grille:[-6,3.9,-1.2,3.7,1.35],mic:[8.6,.6,.8],duct:[-8.6,-4.4,.4,-6.3,.7],ductHole:[-9.4,-4,1]},Es={vent:[-6.4,-.9,-1.4,-.9,1.3],mic:[-3.4,3.4,.7],pad:[-9.4,-.9,-9.4,1.6,2.3],pins:[[-9.4,-.55],[-9.4,1.25]]},bh={dir:qi(-1,.22,-.08).normalize(),base:qi(-4.8,5.4,-1.2),len:3.6,end:3.35,r:2.15,holeR:1.4},Eh=null;function Qf(){if(Eh)return Eh;let{dir:i,base:e,len:t,end:n,r:s}=bh,r=qe(e.x,e.y-1,e.z,e.x+i.x*t,e.y-1+i.y*t,e.z+i.z*t,s),o=qe(e.x,e.y+1,e.z,e.x+i.x*t,e.y+1+i.y*t,e.z+i.z*t,s),a=e.clone().addScaledVector(i,n),c=mn(0,-5.25,.45,7.35),l=mn(0,5.45,-.5,7.25),u=qe(0,-5.25,.45,0,5.45,-.5,7.08),h=qe(-48,1.4,43,48,1.4,43,36),f=(p,x,m)=>{let g=ye(ye(u(p,x,m),c(p,x,m),1.35),l(p,x,m),1.35);g=Z(g,-h(p,x,m),.9);let y=ye(r(p,x,m),o(p,x,m),1.5);return y=Z(y,(p-e.x)*i.x+(x-e.y)*i.y+(m-e.z)*i.z-n,.75),g=ye(g,y,1.55),g};return Eh={f:(p,x,m)=>{let g=f(p,x,m);if(g>2.5||g<-3.5)return g;let y=g,E=p-a.x,_=x-a.y,b=m-a.z,v=E*i.x+_*i.y+b*i.z,M=Math.hypot(E-i.x*v,_-i.y*v,b-i.z*v);return y=Z(y,-Math.max(M-bh.holeR,-1-v),.2),y},base:f}}function vv(i,e,t,n){let s=0,r=20*n;if(i(s,e,t)>0)return null;for(let o=0;o<30;o++){let a=(s+r)/2;i(a,e,t)<0?s=a:r=a}return(s+r)/2}function bv(i,e,t,n,s=.05){let r=qi(i(e+s,t,n)-i(e-s,t,n),i(e,t+s,n)-i(e,t-s,n),i(e,t,n+s)-i(e,t,n-s));return r.length()?r.normalize():qi(1,0,0)}function jc(i,e,t,{side:n=1,depth:s=.5,rings:r=6,seg:o=40,uvFn:a,reach:c=30}){let l=[],u=[],h=[],f=(g,y)=>{let E=vv(i,g,y,n);if(E===null)return null;let _=bv(i,E,g,y);return qi(E,g,y).addScaledVector(_,-s)},d=(g,y)=>{let E=f(g,y)||qi(n*5,g,y);l.push(E.x*Ze,E.y*Ze,E.z*Ze);let _=a(g,y);u.push(_[0],_[1])};d(t[0],t[1]);for(let g=0;g<o;g++){let y=g/o*Math.PI*2,E=Math.cos(y),_=Math.sin(y),b=0;for(;b<c&&e(t[0]+E*(b+.15),t[1]+_*(b+.15))<0;)b+=.15;for(let v=1;v<=r;v++)d(t[0]+E*b*(v/r),t[1]+_*b*(v/r))}let p=(g,y)=>1+g%o*r+(y-1);for(let g=0;g<o;g++){h.push(0,p(g,1),p(g+1,1));for(let y=1;y<r;y++)h.push(p(g,y),p(g,y+1),p(g+1,y+1),p(g,y),p(g+1,y+1),p(g+1,y))}let x=new zt;if(x.setAttribute("position",new Ke(l,3)),x.setAttribute("uv",new Ke(u,2)),x.setIndex(h),x.computeVertexNormals(),x.attributes.normal.getX(0)*n<0){let g=x.index.array;for(let y=0;y<g.length;y+=3){let E=g[y+1];g[y+1]=g[y+2],g[y+2]=E}x.computeVertexNormals()}return x}var qf={min:[-14,-14.5,-9.5],max:[9.5,16,9.5]};function Sv(){return Sh("gbl-bud",()=>{let i=Qf();return De(i.f,qf.min,qf.max,.21,{uvScale:3*Ze,mix:t=>1-xv(-5.8,-2.4,t)}).scale(Ze,Ze,Ze)})}var wv=(i,e=1/.55)=>(t,n)=>[(t-i[0])*e,(n-i[1])*e],Qc=(i,e)=>Sh(i,()=>e(Qf()));var Tv=()=>Qc("gbl-grille-in",i=>jc(i.f,(e,t)=>jf(e,t,...Es.vent)+.12,[(Es.vent[0]+Es.vent[2])/2,Es.vent[1]],{side:-1,depth:.55,uvFn:wv([0,0]),rings:5,seg:36})),wh=(i,e,t)=>Qc(i,n=>jc(n.f,(s,r)=>Math.hypot(s-e[0],r-e[1])-e[2],[e[0],e[1]],{side:t,depth:1.3,uvFn:()=>[0,0],rings:2,seg:20})),Rv=()=>wh("gbl-mic-out",kn.mic,1),Av=()=>wh("gbl-duct-hole",kn.ductHole,1),Cv=()=>wh("gbl-mic-in",Es.mic,-1),Pv=()=>Qc("gbl-duct",i=>jc(i.f,(e,t)=>jf(e,t,kn.duct[0],kn.duct[1],kn.duct[2],kn.duct[3],kn.duct[4]),[(kn.duct[0]+kn.duct[2])/2,(kn.duct[1]+kn.duct[3])/2],{depth:.6,uvFn:()=>[0,0],rings:3,seg:30})),cr={y:[-11.5,11],z:[-6.5,6.6]};function Iv(){return Qc("gbl-touch",i=>jc(i.f,(e,t)=>Kf(e,t)+2.2,[-1,-.6],{depth:-.12,rings:14,seg:72,uvFn:(e,t)=>[(cr.z[1]-t)/(cr.z[1]-cr.z[0]),(e-cr.y[0])/(cr.y[1]-cr.y[0])]}))}function Lv(i,e,t,n){let s=new q,r=t(new O(Sv(),e.shell),"mics");s.add(r);let o=new O(Iv(),Kt([8,14]));o.userData.part="touch",o.userData.side=i==="R"?1:0,o.renderOrder=2,s.add(o);let a=e.mic,c=(b,v,M)=>{let S=new O(b,M);return S.userData.part=v,s.add(S),S};c(Rv(),"mics",e.mic),c(Av(),"mics",e.mic),c(Pv(),"mics",e.dark),c(Cv(),"mics",e.dark);let l=new q,u=t(new O(Tv(),e.mesh),"tips");l.add(u);let{dir:h,base:f,end:d,holeR:p}=bh,x=f.clone().addScaledVector(h,d),m=t(new O(new _t(p*Ze*.98,32),e.dark),"tips");m.quaternion.setFromUnitVectors(qi(0,0,1),h),m.position.copy(x).addScaledVector(h,-.55).multiplyScalar(Ze);let g=new O(new _t(p*Ze*.8,24),e.mesh);g.quaternion.copy(m.quaternion),g.position.copy(x).addScaledVector(h,-.45).multiplyScalar(Ze),l.add(m,g),s.add(l);for(let[b,v]of Es.pins){let M=new O(new he(.62*Ze,.62*Ze,.7*Ze,14).rotateZ(Math.PI/2),e.gold);M.position.set(-7.35*Ze,b*Ze,v*Ze),s.add(M)}let y=new q,E=[];for(let b=0;b<=16;b++)E.push(new re(.012+b/16*.138,-.02*Math.pow(1-b/16,1.5)));y.add(t(new O(new ut(E,48).rotateZ(Math.PI/2),e.driver),"driver"));let _=t(new O(new he(.095,.095,.04,32).rotateZ(Math.PI/2),e.magnet),"driver");return _.position.x=.035,y.add(_),y.position.set(-.04,-.02,.01),y.visible=!1,s.add(y),{group:s,head:r,tipGroup:l,driverGroup:y,stemGroup:new q,touch:o,micMat:a,tipBase:0,drvBase:y.position.x}}var Xi={hw:25,hd:25,r:10.5,rr:4.6,H:27.8,LH:9.6,dome:.7,wall:2.6,deck:4.4};Xi.HB=Xi.H-Xi.LH;var vh=.25,wo={x:10.4,z:-1.5,depth:9.6},lr=Xi.HB-Xi.deck;function Dv(i,e,t,n){let s=wo.x-n,r=lr+e,o=wo.z-t;return qi(i==="R"?s:-s,r,o)}var Hv=(i,e,t)=>Kf(wo.z-e,wo.x-Math.abs(i))-t,Nv=(i,e,t,n)=>(s,r,o)=>{let a=Hv(s,o,i)+n,c=Math.abs(r-(e+t)/2)-(t-e)/2+n;return Math.min(Math.max(a,c),0)+Math.hypot(Math.max(a,0),Math.max(c,0))-n};function Uv(){let{hw:i,hd:e,r:t,rr:n,H:s,LH:r,dome:o,wall:a,HB:c}=Xi,l=it(i,e,t,0,s,n),u=(y,E,_)=>l(y,E,_)-o*Kc((E-c)/r)*Math.max(0,1-(y/i)**2)*Math.max(0,1-(_/e)**2)*1.6,h=it(i-a,e-a,t-a,lr,c+6,1.3),f=Nv(.9,lr-wo.depth,lr+8,3.2),d=Et(0,c+vh,-e+8.4,11.6,1.1,1.7,.8),p=Et(0,6.2,-e,4.3,1.55,3,1.4),x=Et(0,c,-e+1.6,10.8,3.6,3.2,1);return{outer:u,base:(y,E,_)=>{let b=u(y,E,_);if(b>3)return b;let v=Z(b,E-(c-vh),.4);return v=Z(v,-h(y,E,_),.6),v=Z(v,-f(y,E,_),.8),v=Z(v,-p(y,E,_),.2),v=Z(v,-x(y,E,_),.3),v},lid:(y,E,_)=>{let b=u(y,E,_);if(b>3)return b;let v=Z(b,c+vh-E,.4);return v=Z(v,-d(y,E,_),.3),v=Z(v,-x(y,E,_),.3),v}}}function Yf(i){let{hw:e,hd:t,H:n,HB:s}=Xi,r=1.2;return Sh(`gbl-case-${i}`,()=>{let o=Uv(),a=(u,h,f)=>o.outer(u,h,f)<-.5?1:0,c=.4;return(i==="base"?De(o.base,[-e-r,-r,-t-r],[e+r,s+.8,t+r],c,{classify:a,uvScale:3*Ze}):De(o.lid,[-e-r,s-.8,-t-r],[e+r,n+1.6,t+r],c,{classify:a,uvScale:3*Ze}).translate(0,-s,t)).scale(Ze,Ze,Ze)})}function Bv(i,e){let{hd:t,HB:n}=Xi,s=e(new O(Yf("base"),[i.case,i.inner]),"case"),r=e(new O(Yf("lid"),[i.case,i.inner]),"case"),o=new q;o.position.y=-1,o.add(s);for(let f of["L","R"])for(let[d,p]of Es.pins){let x=Dv(f,-8.6,d,p),m=new O(new he(.6*Ze,.6*Ze,.5*Ze,14),i.gold);m.position.set(x.x*Ze,(x.y-.25)*Ze,x.z*Ze),o.add(m)}for(let[f,d]of[["L",-9.8],["R",9.8]]){let p=new O(new Gn(4.6*Ze,4.6*Ze).rotateX(-Math.PI/2),new St({map:Mv(f),transparent:!0,depthWrite:!1,toneMapped:!1}));p.position.set(d*Ze,(lr+.05)*Ze,17.6*Ze),p.renderOrder=1,o.add(p)}let a=new O(new _t(.45*Ze,14).rotateX(-Math.PI/2),i.dark);a.position.set(0,(lr+.06)*Ze,14*Ze),o.add(a);let c=new q;c.position.set(0,n*Ze,-t*Ze),c.add(r);let l=new O(new Qt(21*Ze,1.2*Ze,8.5*Ze),i.hinge);l.position.set(0,.55*Ze,-1.4*Ze),l.userData.part="case",c.add(l),c.rotation.x=-1.9,o.add(c);let u=new St({color:0,toneMapped:!1}),h=new O(new Ft(.62*Ze,14,10),u);return h.scale.z=.4,h.position.set(0,n*.5*Ze,(t+.02)*Ze),h.userData.part="case",o.add(h),{caseGroup:o,lidPivot:c,leds:[h],HB:n*Ze,D:t*2*Ze}}function ep(i="black"){Jf[i]||(i="black");let e=Ev(i),t={},n=new q;n.name="galaxy-buds-live";let s=(C,I)=>{C.userData.part=I,C.castShadow=!0;let A=w=>{let P=w.clone();return w.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(P.onBeforeCompile=w.onBeforeCompile,P.customProgramCacheKey=w.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let w of[C.material].flat())(t[I]||=new Set).add(w);return C},{caseGroup:r,lidPivot:o,leds:a,HB:c,D:l}=Bv(e,s);n.add(r);let u=.7,h={};for(let C of["L","R"]){let I=C==="R"?1:-1,A=new q;A.position.set(I*u,.12,.05);let w=new q,P=Lv(C,e,s,i);P.group.scale.x=I,w.add(P.group),w.rotation.y=-I*.35,A.add(w),n.add(A),h[C]={...P,sideGroup:A,mount:w}}n.position.y=.1,n.scale.setScalar(1.12);let f=new j,d={},p=0,x=0,m=1,g=1,y="off",E=new j(16777215),_=0,b=0,v=0,M=(C,I,A)=>new V(C,I,A),S=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.3,.5,.34],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(M(7.4*Ze,0,0)),mics:()=>h.L.head.localToWorld(M(7*Ze,kn.mic[0]*Ze,kn.mic[1]*Ze)),tips:()=>h.R.group.localToWorld(M(-8.6*Ze,-3.7*Ze,-.9*Ze)),case:()=>r.localToWorld(M(.35,c*.5,l/2)),driver:()=>h.R.driverGroup.localToWorld(M(0,.1,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,I){y=C,I&&E.set(I)},setMicGlow(C){b=C?1:0},thump(C=1){v=Math.max(v,C)},ripple(C,I,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,I)},swipe(C,I,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,I,0,A)},get exploded(){return p},update(C,I,A){let w=1-Math.pow(.0015,C);p+=(x-p)*w*.9;let P=Zf(p);m+=(Math.max(g,P)-m)*w*.7,o.rotation.x=-1.9*Zf(m);for(let N of["L","R"]){let F=h[N],L=N==="R"?1:-1,B=Math.sin(I*1.1+(L>0?0:1.7))*.03;F.sideGroup.position.set(L*(u+.3*P),.12+.3*P+B,.05),F.tipGroup.position.x=F.tipBase-.32*P,F.driverGroup.visible=P>.02,F.driverGroup.position.x=F.drvBase-.2*P;let G=1+v*.02;F.group.scale.set(L*G,G,G)}v*=Math.pow(.02,C);for(let[N,F]of Object.entries(t)){d[N]=(d[N]||0)+((T.hover===N?1:0)-(d[N]||0))*w,f.copy(T.accent).multiplyScalar(.13*d[N]);for(let L of F)L.emissive&&!R.has(L)&&L.emissive.copy(f)}for(let N of S){let F=N.material.uniforms;F.uTime.value=I,F.uColor.value.copy(T.accent),F.uHoverAmt.value+=((T.hover==="touch"?1:0)-F.uHoverAmt.value)*w,F.uEnabled.value+=((A.touchPanel?1:.15)-F.uEnabled.value)*w}_+=(b-_)*w;let H=_*(.55+.45*Math.sin(I*5));for(let N of R)N.emissive.copy(T.accent).multiplyScalar(H*1.2+.13*(d.mics||0));a.forEach(N=>{let F=0;y==="connected"?F=.9:y==="pairing"?F=Math.sin(I*12)>0?1:0:y==="charging"&&(F=.4+.6*(.5+.5*Math.sin(I*2))),N.material.color.copy(E).multiplyScalar(F*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...S.filter(C=>!T.pickables.includes(C))),T}var Zf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var dt=(i,e,t)=>new V(i,e,t),el=.0056,tp=.0105,vs=(i,e)=>(i.quaternion.setFromUnitVectors(dt(0,1,0),e.clone().normalize()),i),np=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function tl(i,e,t,{srgb:n=!0}={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new on(s);return n&&(r.colorSpace=Nt),r.anisotropy=4,r}var Th=(i,e,t,n,s,r)=>{i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()};function Fv(i){return tl(160,640,(e,t,n)=>{e.fillStyle="#42464e",e.fillRect(0,0,t,n);let s=e.createLinearGradient(0,0,t,0);if(s.addColorStop(0,"rgba(255,255,255,0.10)"),s.addColorStop(.5,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=s,e.fillRect(0,0,t,n),i==="grille"){e.fillStyle="#08090a";for(let[r,o]of[[34,96],[n-96,n-34]])for(let a=r,c=0;a<o;a+=9,c++)for(let l=40+c%2*6;l<t-36;l+=12)e.beginPath(),e.arc(l,a,2.6,0,7),e.fill();return}e.save(),i==="oval"?(e.beginPath(),e.ellipse(t/2,n*.42,t*.38,n*.34,0,0,7),e.clip()):(Th(e,14,14,t-28,n*.66,46),e.clip()),e.strokeStyle="rgba(235,240,250,0.78)",e.lineWidth=4;for(let r=-n;r<n*1.2;r+=12)e.beginPath(),e.moveTo(-10,r+60),e.lineTo(t+10,r-70),e.stroke();e.restore()})}var ip=(i,e)=>tl(128,128,(t,n)=>{t.fillStyle=i,t.fillRect(0,0,n,n),t.fillStyle=e;for(let s=0,r=4;r<n;r+=7,s++)for(let o=s%2*4+3;o<n;o+=8)t.beginPath(),t.arc(o,r,2.3,0,7),t.fill()}),Ov=()=>tl(512,128,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.strokeStyle="#fff",i.lineWidth=3;for(let n=-t;n<e+t;n+=8)i.beginPath(),i.moveTo(n,t),i.lineTo(n+t*.7,0),i.stroke()},{srgb:!1}),sp=()=>tl(512,384,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#0c1126"),n.addColorStop(1,"#1b2347"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e*.72,t*.2,0,e*.72,t*.2,e*.55);s.addColorStop(0,"rgba(90,140,255,0.45)"),s.addColorStop(1,"rgba(90,140,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,255,255,0.55)";for(let o=0;o<4;o++)i.beginPath(),i.arc(30+o*22,28,5,0,7),i.fill();i.fillStyle="rgba(190,210,255,0.5)",Th(i,e*.22,t*.22,e*.56,t*.16,16),i.fill(),i.fillStyle="rgba(190,210,255,0.22)",Th(i,e*.3,t*.44,e*.4,t*.05,8),i.fill();let r=[[.27,"#6fe3a1",.85],[.5,"#8fb6ff",.55],[.73,"#6fe3a1",1]];for(let[o,a,c]of r)i.lineWidth=12,i.strokeStyle="rgba(255,255,255,0.14)",i.beginPath(),i.arc(e*o,t*.68,44,0,7),i.stroke(),i.strokeStyle=a,i.lineCap="round",i.beginPath(),i.arc(e*o,t*.68,44,-Math.PI/2,-Math.PI/2+Math.PI*2*c),i.stroke();i.fillStyle="rgba(255,255,255,0.3)";for(let o=0;o<5;o++)i.beginPath(),i.arc(e/2+(o-2)*16,t-24,o===2?5:3.5,0,7),i.fill()}),Rh={"jbl-tour-pro":{black:{label:"Black",body:1513499,case:1710878,inner:855311,tip:1776671},latte:{label:"Latte",body:11905433,case:12365984,inner:10129281,tip:13616824}},"jbl-live-beam":{black:{label:"Black",body:3026997,case:2961204,inner:1710878,tip:2303016},green:{label:"Green",body:2058840,case:2254166,inner:1722944,tip:1920322},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-buds":{black:{label:"Black",body:3158583,case:3092790,inner:1776672,tip:2829360},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-flex":{black:{label:"Black",body:723982,case:2961204,inner:1710878,tip:2303016},sand:{label:"Sand",body:11574404,case:12759711,inner:13681587,tip:14471876},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692}}},Gv={"jbl-tour-pro":{metalness:.25,roughness:.5,clearcoat:.1,clearcoatRoughness:.5,bump:.1},"jbl-live-beam":{metalness:.5,roughness:.5,clearcoat:.2,clearcoatRoughness:.4,bump:.12},"jbl-live-buds":{metalness:.55,roughness:.4,clearcoat:.25,clearcoatRoughness:.35,bump:.12},"jbl-live-flex":{metalness:0,roughness:.12,clearcoat:1,clearcoatRoughness:.05,bump:0}};function zv(i){let e=Rh[i].black,t=Gv[i],n=Wt(512,.7),s=(o,a)=>(o.userData.role=a,o),r=i==="jbl-tour-pro";return{body:s(new xe({color:e.body,metalness:t.metalness,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,bumpMap:t.bump?n:null,bumpScale:t.bump}),"body"),plate:new xe({color:16777215,map:Fv(r?"grille":i==="jbl-live-buds"?"oval":"pill"),metalness:r?.3:.55,roughness:r?.4:.16,clearcoat:1,clearcoatRoughness:.05}),case:s(new xe({color:Rh[i].black.case,metalness:r?.35:.6,roughness:r?.5:.38,clearcoat:r?.05:.2,clearcoatRoughness:.4,bumpMap:n,bumpScale:.1}),"case"),inner:s(new xe({color:e.inner,roughness:r?.7:.55,clearcoat:.1,bumpMap:n,bumpScale:.2}),"inner"),silicone:s(new xe({side:Ot,color:e.tip,roughness:.5,sheen:.5,sheenColor:new j(7041152),sheenRoughness:.5}),"tip"),dark:new ge({color:328966,roughness:.9}),mic:new ge({color:657932,roughness:.8,emissive:new j(0)}),steel:new xe({color:12172742,metalness:1,roughness:.28}),copper:new xe({color:12946274,metalness:1,roughness:.28}),gold:new xe({color:14264671,metalness:1,roughness:.25}),seam:new xe({color:13225172,metalness:1,roughness:.18}),speaker:new ge({map:ip("#8f939b","#23252a"),metalness:.6,roughness:.45}),micMesh:new ge({map:ip("#9ea2aa","#1a1b1e"),metalness:.6,roughness:.5}),glass:new xe({color:329224,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03}),screen:new xe({color:658452,map:sp(),emissive:16777215,emissiveMap:sp(),emissiveIntensity:.42,roughness:.08,clearcoat:1,clearcoatRoughness:.03,metalness:.1}),ribs:new ge({color:0,alphaMap:Ov(),opacity:.5,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}function rp(i,e,t,n){let s=new Fi;s.moveTo(-i+t,-e),s.lineTo(i-t,-e),s.absarc(i-t,-e+t,t,-Math.PI/2,0),s.lineTo(i,e-t),s.absarc(i-t,e-t,t,0,Math.PI/2),s.lineTo(-i+t,e),s.absarc(-i+t,e-t,t,Math.PI/2,Math.PI),s.lineTo(-i,-e+t),s.absarc(-i+t,-e+t,t,Math.PI,Math.PI*1.5);let r=new ls(s,{depth:n,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16});return r.translate(0,0,-n/2),r}function Ah(i,e,t=1){let n=new q,s=[new re(.03*t,0)];for(let a=0;a<=24;a++){let c=a/24;s.push(new re((.046+.062*Math.sin(Math.min(1,(1-c)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,c*5)))*t,c*.12*t))}let r=e(new O(new ut(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.scale.set(1,1,1.1);let o=new O(new _t(.036*t,28).rotateY(-Math.PI/2),i.micMesh);return o.position.x=-.118*t,n.add(r,o),n}function Ch(i,e,t,n=.01){let s=new V().subVectors(t,e).normalize();i.position.copy(t).addScaledVector(s,n),i.quaternion.setFromUnitVectors(dt(-1,0,0),s)}function nl(i,e,t){let n=new q,s=[];for(let o=0;o<=16;o++)s.push(new re(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));n.add(e(new O(new ut(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.03,n.add(r),n.position.copy(t),n.visible=!1,n}function il(i,e,{hw:t,hl:n,n:s,px:r,py:o,pz:a=0,raise:c=.005}){let l=Jt(t,n,s,(h,f)=>c*(1-Math.min(1,Math.pow(Math.abs(h),4)+Math.pow(Math.abs(f),4)))**.35,{rings:10,seg:72}),u=e(new O(l,i.plate),"touch");return u.rotation.y=Math.PI/2,u.position.set(r,o,a),u}function sl(i,e,t,n,s,r,o=0){let a=new O(Jt(i,e,t,()=>0,{rings:10,seg:64}),Kt([6,24]));return a.rotation.y=Math.PI/2,a.position.set(s,r,o),a.userData.part="touch",a.userData.side=n==="R"?1:0,a.renderOrder=2,a}function Ph({top:i,bottom:e,wTop:t,wBot:n,t:s,rr:r,cx:o=0,zc:a=0}){return(c,l,u)=>{let h=Math.max(e,Math.min(i,l)),f=(h-e)/(i-e),d=n+(t-n)*f,x=Math.hypot(l-h,u-a)-d+r,m=Math.abs(c-o)-s+r;return Math.min(Math.max(x,m),0)+Math.hypot(Math.max(x,0),Math.max(m,0))-r}}function Co(i,e,t){let n=gt(i,e,t.clone().normalize(),.8),s=.004,r=dt(i(n.x+s,n.y,n.z)-i(n.x-s,n.y,n.z),i(n.x,n.y+s,n.z)-i(n.x,n.y-s,n.z),i(n.x,n.y,n.z+s)-i(n.x,n.y,n.z-s)).normalize();return{p:n,n:r}}var ur={stem:{top:.06,bottom:-.3,wTop:.092,wBot:.078,t:.07,rr:.036},headA:{c:dt(-.07,.13,0),r:.15},headB:{c:dt(-.05,.17,-.015),r:.125},noz:{a:dt(-.17,.15,.005),b:dt(-.27,.19,.02),r:.07},plane:.072};function Vv(){let{stem:i,headA:e,headB:t,noz:n,plane:s}=ur,r=Ph(i),o=mn(e.c.x,e.c.y,e.c.z,e.r),a=mn(t.c.x,t.c.y,t.c.z,t.r),c=qe(n.a.x,n.a.y,n.a.z,n.b.x,n.b.y,n.b.z,n.r);return{f:(u,h,f)=>{let d=ye(ye(o(u,h,f),a(u,h,f),.07),r(u,h,f),.06);return d=Z(d,u-s,.03),ye(d,c(u,h,f),.05)}}}function kv(i,e,t,n){let s=Vv(),r=Ne("jbll-beam-bud",()=>De(s.f,[-.4,-.36,-.2],[.12,.32,.2],el)),o=new q,a=t(new O(r,e.body),"mics"),c=il(e,t,{hw:.062,hl:.22,n:3.4,px:ur.plane+8e-4,py:-.04}),l=sl(.062,.22,3.4,i,ur.plane+.0065,-.04),u=e.mic.clone(),h=[],f=[[dt(-.13,.22,.075),dt(-.25,.95,.4),.014,"steel"],[dt(-.15,.2,-.045),dt(-.3,.95,-.12),.012,"steel"],[dt(-.12,.24,0),dt(-.3,.9,.12),.026,"dark"]];for(let[E,_,b,v]of f){let{p:M,n:S}=Co(s.f,E,_),R=vs(new O(new he(b,b,.006,20),v==="dark"?u:e.steel),S);R.position.copy(M).addScaledVector(S,-6e-4),h.push(R)}let d=new O(new Ft(1,20,12),e.dark);d.scale.set(.004,.028,.02),d.position.set(-ur.stem.t+5e-4,-.12,0);let p=Co(s.f,dt(-.01,-.22,0),dt(-.15,-1,.1)),x=vs(new O(new he(.03,.03,.008,24),e.steel),p.n);x.position.copy(p.p).addScaledVector(p.n,-.001);let m=vs(new O(new he(.016,.016,.01,16),e.dark),p.n);m.position.copy(p.p).addScaledVector(p.n,5e-4);let g=Ah(e,t,1.12);Ch(g,ur.noz.a,ur.noz.b,0);let y=nl(e,t,dt(-.12,.15,0));return o.add(a,c,l,...h,d,x,m,g,y),o.rotation.set(.1,0,-.08),{group:o,head:a,tipGroup:g,driverGroup:y,touch:l,micMat:h[2].material,tipBase:g.position.x,drvBase:y.position.x}}var To={head:{c:dt(-.07,.085,0),r:.148,h:.115,rr:.06},stem:{top:.04,bottom:-.3,wTop:.085,wBot:.068,t:.058,rr:.03,cx:0},noz:{a:dt(-.17,.09,0),b:dt(-.26,.115,.025),r:.058},plane:.055};function Wv(){let{head:i,stem:e,noz:t,plane:n}=To,s=Ph(e),r=Nn(i.c.x,i.c.y,i.c.z,i.r,i.h,i.rr),o=qe(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(c,l,u)=>{let h=Math.abs(c-i.c.x)<i.h-.02?.0022*(.5+.5*Math.cos((c-i.c.x)/.022*Math.PI*2)):0,f=ye(r(c,l,u)-h,s(c,l,u),.045);return f=Z(f,c-n,.02),ye(f,o(c,l,u),.05)}}}function Xv(i,e,t){let n=Wv(),s=Ne("jbll-tourpro-bud",()=>De(n.f,[-.36,-.36,-.2],[.1,.26,.2],el)),r=new q,o=t(new O(s,e.body),"mics"),a=il(e,t,{hw:.052,hl:.235,n:5,px:To.plane+8e-4,py:-.04,raise:.004}),c=sl(.052,.235,5,i,To.plane+.0055,-.04),l=e.mic.clone(),u=Co(n.f,dt(-.07,.1,0),dt(0,1,0)),h=t(vs(new O(new he(.014,.014,.006,16),l),u.n),"mics");h.position.copy(u.p);let f=t(new O(new Ft(1,18,12),e.copper),"driver");f.scale.set(.02,.012,.03),f.position.set(-.025,-.3,0),f.userData.part="case";let d=Ah(e,t);Ch(d,To.noz.a,To.noz.b,.012);let p=nl(e,t,dt(-.1,.085,0));return r.add(o,a,c,h,f,d,p),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:d,driverGroup:p,touch:c,micMat:h.material,tipBase:d.position.x,drvBase:p.position.x}}var Ro={a:{p:dt(-.02,-.04,0),q:dt(-.02,.06,0),r:.16},b:{c:dt(-.1,-.02,.03),r:.15},noz:{a:dt(-.17,-.01,.035),b:dt(-.23,.01,.05),r:.07},plane:.118};function qv(){let{a:i,b:e,noz:t,plane:n}=Ro,s=qe(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),r=mn(e.c.x,e.c.y,e.c.z,e.r),o=qe(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(c,l,u)=>{let h=ye(s(c,l,u),r(c,l,u),.09);return h=Z(h,c-n,.035),ye(h,o(c,l,u),.05)}}}function Yv(i,e,t){let n=qv(),s=Ne("jbll-buds-bud",()=>De(n.f,[-.38,-.26,-.22],[.14,.3,.22],el)),r=new q,o=t(new O(s,e.body),"mics"),a=il(e,t,{hw:.092,hl:.14,n:2.3,px:Ro.plane+8e-4,py:.01,raise:.006}),c=sl(.092,.14,2.3,i,Ro.plane+.0075,.01),l=e.mic.clone(),u=[],h=[[dt(-.12,.1,.1),dt(-.3,.7,.9),.028,"micMesh"],[dt(-.14,.18,-.02),dt(-.3,.95,-.1),.012,"dark"],[dt(-.1,-.12,.1),dt(-.3,-.7,.8),.01,"steel"]];for(let[p,x,m,g]of h){let{p:y,n:E}=Co(n.f,p,x),_=vs(new O(new he(m,m,.006,20),g==="dark"?l:e[g]),E);_.position.copy(y).addScaledVector(E,-8e-4),u.push(_)}let f=Ah(e,t,1.1);Ch(f,Ro.noz.a,Ro.noz.b,0);let d=nl(e,t,dt(-.1,0,0));return r.add(o,a,c,...u,f,d),r.rotation.set(.05,0,-.1),{group:r,head:o,tipGroup:f,driverGroup:d,touch:c,micMat:u[1].material,tipBase:f.position.x,drvBase:d.position.x}}var Ao={head:{p:dt(-.06,.12,.02),q:dt(-.04,.2,-.01),r:.158},stem:{top:.06,bottom:-.4,wTop:.088,wBot:.064,t:.062,rr:.034,cx:0},plane:.064,dish:{dir:dt(-.95,.16,.28),r:.085}};function Zv(){let{head:i,stem:e,plane:t,dish:n}=Ao,s=Ph(e),r=qe(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),o=(h,f,d)=>Z(ye(r(h,f,d),s(h,f,d),.07),h-t,.03),a=gt(o,dt(-.05,.15,.02),n.dir.clone().normalize(),.5),c=n.dir.clone().normalize(),l=(h,f,d)=>{let p=h-a.x,x=f-a.y,m=d-a.z,g=p*c.x+x*c.y+m*c.z,E=Math.hypot(p-c.x*g,x-c.y*g,m-c.z*g)-n.r+.006,_=Math.abs(g)-.012+.006;return Math.min(Math.max(E,_),0)+Math.hypot(Math.max(E,0),Math.max(_,0))-.006};return{f:(h,f,d)=>Z(o(h,f,d),-l(h,f,d),.006),G:a,dn:c}}function $v(i,e,t){let n=Zv(),s=Ne("jbll-flex-bud",()=>De(n.f,[-.3,-.46,-.22],[.1,.38,.22],el)),r=new q,o=t(new O(s,e.body),"mics"),a=il(e,t,{hw:.05,hl:.27,n:4.2,px:Ao.plane+8e-4,py:-.07,raise:.004}),c=sl(.05,.27,4.2,i,Ao.plane+.0055,-.07),l=new q,u=t(new O(new _t(Ao.dish.r-.006,36),e.speaker),"tips");u.material.side=Ot,u.quaternion.setFromUnitVectors(dt(0,0,1),n.dn),l.add(u),l.position.copy(n.G).addScaledVector(n.dn,.004);let h=e.mic.clone(),f=Co(n.f,dt(-.005,-.3,0),dt(0,-1,.25)),d=t(vs(new O(new he(.036,.036,.008,24),e.micMesh),f.n),"mics");d.material=h,d.position.copy(f.p).addScaledVector(f.n,-.002);let p=vs(new O(new kt(.038,.004,8,32).rotateX(Math.PI/2),e.steel),f.n);p.position.copy(f.p).addScaledVector(f.n,5e-4);let x=[-.07,-.015].map(g=>{let y=new O(new _t(.011,14).rotateY(-Math.PI/2),e.dark);return y.position.set(-Ao.stem.t-8e-4,g-.12,0),y}),m=nl(e,t,dt(-.07,.14,.02));return r.add(o,a,c,l,d,p,...x,m),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:l,driverGroup:m,touch:c,micMat:d.material,tipBase:l.position.x,drvBase:m.position.x}}var op={"jbl-tour-pro":Xv,"jbl-live-beam":kv,"jbl-live-buds":Yv,"jbl-live-flex":$v},Jv={"jbl-tour-pro":{hw:.51,hd:.27,r:.13,rr:.075,H:1.11,LH:.32,wells:"tour",screen:"front",pad:!1},"jbl-live-beam":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0},"jbl-live-buds":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"bean",screen:"top",pad:!0},"jbl-live-flex":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0}};function ap(i,e,t){if(i.wells==="bean")return tt(t*.24,e-.07,.02,.19,.13,.27);if(i.wells==="tour"){let r=tt(t*.21,e-.1,0,.15,.16,.17),o=qe(t*.21,e-.16,0,t*.21,e-.5,0,.085);return(a,c,l)=>ye(r(a,c,l),o(a,c,l),.05)}let n=tt(t*.2,e-.06,-.12,.15,.12,.16),s=qe(t*.2,e-.09,-.08,t*.32,e-.12,.26,.07);return(r,o,a)=>ye(n(r,o,a),s(r,o,a),.06)}function Kv(i){let e=Jv[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,c=o-a,l=.03,u=.005,h=it(t,n,s,0,o,r),f=e.swell||0,d=(v,M,S)=>{let R=(M-c)/(o*.6),T=1+f*Math.max(0,1-R*R);return h(v/T,M,S/T)*T},p=o-l-.01,x=it(t-l,n-l,Math.max(.04,s-l),c-.2,p,Math.max(.02,r-l));if(e.pad){let v=it(t*.6,n*.55,.1,p-.045,p+.2,.025),M=x;x=(S,R,T)=>Z(M(S,R,T),-v(S,R,T),.012)}let m=it(t-l,n-l,Math.max(.04,s-l),c-.03,c+.2,.012),g=ap(e,c,-1),y=ap(e,c,1),E=Et(0,c*.36,-n,.05,.017,.03,.014);return{C:e,HB:c,outer:d,base:(v,M,S)=>{let R=Z(d(v,M,S),M-(c-u),.008);return R=Z(R,-m(v,M,S),.01),R=Z(R,-Math.min(g(v,M,S),y(v,M,S)),.02),R=Z(R,-E(v,M,S),.003),R},lid:(v,M,S)=>Z(Z(d(v,M,S),c+u-M,.008),-x(v,M,S),.012)}}function jv(i,e,t){let n=Kv(i),{hw:s,hd:r,H:o,r:a,rr:c}=n.C,{HB:l}=n,u=n.C.LH,h=(R,T,C)=>n.outer(R,T,C)<-.012?1:0,f=.03,d=Ne(`jbll-${i}-case`,()=>De(n.base,[-s-f,-f,-r-f],[s+f,l+.02,r+f],tp,{classify:h})),p=Ne(`jbll-${i}-lid`,()=>De(n.lid,[-s-f,l-.02,-r-f],[s+f,o+.08,r+f],tp,{classify:h}).translate(0,-l,r)),x=new q,m=i==="jbl-tour-pro";x.position.y=m?-1.2:-.95,x.add(t(new O(d,[e.case,e.inner]),"case"));let g=new q;g.position.set(0,l,-r),g.add(t(new O(p,[e.case,e.inner]),"case")),g.rotation.x=-1.9,x.add(g);let y=new O(new Mo(m?.4:.34,.05,.05,3,.012),e.steel);y.position.set(0,l+.002,-r+.022),x.add(y);let E=m?{x:.21,y:l-.58,z:0}:n.C.wells==="bean"?{x:.24,y:l-.195,z:.02}:{x:.2,y:l-.172,z:-.1};for(let R of[-1,1])for(let T of[-.022,.022]){let C=new O(new he(.008,.008,.012,12),e.gold);C.position.set(R*E.x+T,E.y,E.z),x.add(C)}if(!m){let R=new O(new Gn(s*2-.34,.15).rotateX(-Math.PI/2),e.ribs);R.position.set(0,l-.03+.001,-r+.16),x.add(R);for(let T of[-1,1]){let C=new O(new _t(.018,18).rotateX(-Math.PI/2),e.dark);C.position.set(T*(s-.1),l-.03+.001,.12),x.add(C)}}let _=new q,b;if(n.C.screen==="top"){let R=s-.13,T=r-.12,C=new O(rp(R,T,.085,.012).rotateX(-Math.PI/2),e.glass);C.position.set(0,u-.004,r),b=new O(Jt(R-.07,T-.07,7,()=>0,{rings:4,seg:48}),e.screen),b.rotation.x=-Math.PI/2,b.position.set(0,u+.0075,r),_.add(C,b),g.add(_)}else{let R=s-.06,T=.33,C=new O(rp(R,T,.05,.012),e.glass);C.position.set(0,.07+T,r-.003),b=new O(Jt(R-.045,T-.045,7,()=>0,{rings:4,seg:48}),e.screen),b.position.set(0,.07+T,r+.0085),_.add(C,b),x.add(_);let I=new Fi,A=(F,L,B,G)=>{F.moveTo(-L+G,-B),F.lineTo(L-G,-B),F.absarc(L-G,-B+G,G,-Math.PI/2,0),F.lineTo(L,B-G),F.absarc(L-G,B-G,G,0,Math.PI/2),F.lineTo(-L+G,B),F.absarc(-L+G,B-G,G,Math.PI/2,Math.PI),F.lineTo(-L,-B+G),F.absarc(-L+G,-B+G,G,Math.PI,Math.PI*1.5)};A(I,s+.001,r+.001,a);let w=new as;A(w,s-.02,r-.02,a-.02),I.holes.push(w);let P=new ls(I,{depth:.014,bevelEnabled:!1,curveSegments:12});P.rotateX(-Math.PI/2);let H=new O(P,e.seam);H.position.y=l-.007,H.scale.set(1,1,-1),x.add(H);let N=new O(new Mo(s*1.5,.5,.02,3,.01),e.inner);N.position.set(0,l*.5,-r-.003),x.add(N)}b.userData.part="case";let v=new St({color:0,toneMapped:!1}),M=new O(new Ft(.011,14,10),v);M.scale.z=.4,M.position.set(0,m?.03:l*.4,r+.001),M.userData.part="case",x.add(M);let S=new O(new Dt(.011,.07,4,12).rotateZ(Math.PI/2),e.dark);return S.scale.z=.3,S.position.set(0,l*.36,-r+.004),x.add(S),{caseGroup:x,lidPivot:g,leds:[M],HB:l,D:r*2,screenMesh:b}}var Qv={"jbl-tour-pro":{sideX:.62,sideY:.1,sideZ:.1,rotY:.35,scale:1,rootY:.55,views:{home:{az:.5,polar:1.28,r:7.4},controls:{az:1.2,polar:1.32,r:5.4},device:{az:-.25,polar:1.12,r:6.6},explode:{az:.6,polar:1.15,r:8.2}}},"jbl-live-beam":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-buds":{sideX:.62,sideY:.12,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-flex":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}}};function Po(i="jbl-live-beam"){op[i]||(i="jbl-live-beam");let e=zv(i),t=Qv[i],n={},s=new q;s.name=i;let r=(I,A)=>{I.userData.part=A,I.castShadow=!0;let w=P=>{let H=P.clone();return P.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(H.onBeforeCompile=P.onBeforeCompile,H.customProgramCacheKey=P.customProgramCacheKey),H};I.material=Array.isArray(I.material)?I.material.map(w):w(I.material);for(let P of[I.material].flat())(n[A]||=new Set).add(P);return I},{caseGroup:o,lidPivot:a,leds:c,HB:l,D:u}=jv(i,e,r);s.add(o);let h={};for(let I of["L","R"]){let A=I==="R"?1:-1,w=new q;w.position.set(A*t.sideX,t.sideY,t.sideZ);let P=new q,H=op[i](I,e,r);H.group.scale.x=A,P.add(H.group),P.rotation.y=-A*t.rotY,w.add(P),s.add(w),h[I]={...H,sideGroup:w,mount:P}}s.position.y=t.rootY,s.scale.setScalar(t.scale);let f=new j,d={},p=0,x=0,m=1,g=1,y="off",E=new j(16777215),_=0,b=0,v=0,M=(I,A,w)=>new V(I,A,w),S=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T=Rh[i],C={root:s,sides:h,parts:n,touchPanel:h.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:t.rootY,shieldScale:[.36,.4,.4],ringScale:.64,finishes:Object.keys(T),finish:"black",views:{...t.views,sound:t.views.home,minR:3.2,maxR:13},anchors:{touch:()=>h.R.touch.localToWorld(M(0,.08,0)),mics:()=>h.L.head.localToWorld(M(0,.2,0)),tips:()=>h.R.tipGroup.localToWorld(M(-.2,0,0)),case:()=>o.localToWorld(M(.42,l*.6,u/2)),driver:()=>h.R.driverGroup.localToWorld(M(0,.09,0))},setExplode(I){x=I?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(I,A){y=I,A&&E.set(A)},setMicGlow(I){b=I?1:0},thump(I=1){v=Math.max(v,I)},ripple(I,A,w){(w||C.touchPanel).material.uniforms.uRipple.value.set(I.x,I.y,A)},swipe(I,A,w){C.touchPanel.material.uniforms.uSwipe.value.set(I,A,0,w)},get exploded(){return p},setFinish(I){let A=T[I]||T.black;C.finish=T[I]?I:"black";for(let w of Object.values(n))for(let P of w){let H=P.userData&&P.userData.role;H&&A[H]!=null&&P.color.set(A[H])}},update(I,A,w){let P=1-Math.pow(.0015,I);p+=(x-p)*P*.9;let H=np(p);m+=(Math.max(g,H)-m)*P*.7,a.rotation.x=-1.9*np(m);for(let F of["L","R"]){let L=h[F],B=F==="R"?1:-1,G=Math.sin(A*1.1+(B>0?0:1.7))*.03;L.sideGroup.position.set(B*(t.sideX+.3*H),t.sideY+.3*H+G,t.sideZ),L.tipGroup.position.x=L.tipBase-.3*H,L.driverGroup.visible=H>.02,L.driverGroup.position.x=L.drvBase-.16*H;let Y=1+v*.02;L.group.scale.set(B*Y,Y,Y)}v*=Math.pow(.02,I);for(let[F,L]of Object.entries(n)){d[F]=(d[F]||0)+((C.hover===F?1:0)-(d[F]||0))*P,f.copy(C.accent).multiplyScalar(.13*d[F]);for(let B of L)B.emissive&&!R.has(B)&&!B.emissiveMap&&B.emissive.copy(f)}for(let F of S){let L=F.material.uniforms;L.uTime.value=A,L.uColor.value.copy(C.accent),L.uHoverAmt.value+=((C.hover==="touch"?1:0)-L.uHoverAmt.value)*P,L.uEnabled.value+=((w.touchPanel?1:.15)-L.uEnabled.value)*P}_+=(b-_)*P;let N=_*(.55+.45*Math.sin(A*5));for(let F of R)F.emissive.copy(C.accent).multiplyScalar(N*1.4+.13*(d.mics||0));c.forEach(F=>{let L=0;y==="connected"?L=.9:y==="pairing"?L=Math.sin(A*12)>0?1:0:y==="charging"&&(L=.4+.6*(.5+.5*Math.sin(A*2))),F.material.color.copy(E).multiplyScalar(L*3)})}};return s.traverse(I=>{I.isMesh&&I.userData.part&&C.pickables.push(I)}),C.pickables.push(...S.filter(I=>!C.pickables.includes(I))),C}var Hh=Wt(512,.7),We=(i,e,t)=>new V(i,e,t),cp=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Ih=(i,e,t)=>i+(e-i)*t,Nh=i=>Math.max(0,Math.min(1,i)),Uh={"jbl-tune-beam":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}},"jbl-tune-buds":{black:{label:"Black",body:1250326,rim:1513499,inner:526602},white:{label:"White",body:14474458,rim:15658734,inner:7105904},blue:{label:"Blue",body:4280445,rim:5596570,inner:988196}},"jbl-tune-flex":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}}},eb={"jbl-tune-beam":"beam","jbl-tune-buds":"buds","jbl-tune-flex":"flex"},hr={beam:"jbl-tune-beam",buds:"jbl-tune-buds",flex:"jbl-tune-flex"};function Lh(i){return new xe({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Hh:null,bumpScale:i.bump||0,sheen:i.sheen??.12,sheenColor:new j(5922408),sheenRoughness:.7})}function tb(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-jbl",t}function nb(i,e){let t=Uh[hr[i]][e],n=e==="white",s={color:t.body,roughness:n?.6:.66,bump:n?.1:.16};return{body:Lh({...s,clearcoat:.08,clearcoatRoughness:.5}),shell:tb(Lh({color:t.rim,roughness:.4,clearcoat:.3,clearcoatRoughness:.3,sheen:.04}),{color:t.body,roughness:.68,clearcoat:.04}),case:Lh({color:t.body,roughness:n?.62:.7,bump:n?.12:.2,clearcoat:.04}),inner:new xe({color:t.inner,roughness:.8,clearcoat:.05,clearcoatRoughness:.6,envMapIntensity:.2,bumpMap:Hh,bumpScale:.08}),dark:new ge({color:328966,roughness:.9}),silicone:new xe({color:n?12171703:t.body,roughness:.58,sheen:.2,sheenColor:new j(4869720),side:Ot}),mesh:new ge({color:657932,roughness:.9,bumpMap:Hh,bumpScale:.5}),gold:new xe({color:13806434,metalness:1,roughness:.28}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}var bs=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s},fp=(i,e)=>(i.quaternion.setFromUnitVectors(We(0,1,0),e),i),Bh=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return mn(s.x,s.y,s.z,t)},lp=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return qe(o.x,o.y,o.z,a.x,a.y,a.z,n)},pp=(i,e)=>We(i(e.x+.004,e.y,e.z)-i(e.x-.004,e.y,e.z),i(e.x,e.y+.004,e.z)-i(e.x,e.y-.004,e.z),i(e.x,e.y,e.z+.004)-i(e.x,e.y,e.z-.004)).normalize();function mp(i,e,{r0:t=.06,dome:n=.09,len:s=.12,oval:r=1,mouth:o=.72}={}){let a=new q,c=e(new O(new he(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");c.position.x=-.03,c.scale.z=r,a.add(c);let l=[],u=t*o;for(let p=0;p<=32;p++){let x=p/32,m=x<.6?t*.95+(n-t*.95)*Math.sin(x/.6*Math.PI*.5):u+(n-u)*Math.sqrt(Math.max(0,1-((x-.6)/.4)**2));l.push(new re(m,x*s))}let h=e(new O(new ut(l,48).rotateZ(Math.PI/2),i.silicone),"tips");h.position.x=-.05,h.scale.z=r,a.add(h);let f=new O(new he(t*.7,t*.7,.05,28,1,!0).rotateZ(Math.PI/2),i.mesh);f.position.x=-.05-s+.012,f.scale.z=r;let d=new O(new _t(t*.58,24).rotateY(-Math.PI/2),i.mesh);return d.position.x=f.position.x-.014,d.scale.z=r,a.add(f,d),a}function gp(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(We(-1,0,0),t)}function xp(i,e,t,n=()=>0){let s=new O(Jt(i,e,2.4,n,{rings:12,seg:72}),Kt([8,14]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=t==="R"?1:0,s.renderOrder=2,s}function yp(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}var up=.0058,ib={beam:{cx:.03,top:.02,bottom:-.5,hx0:.066,hx1:.084,hz0:.096,hz1:.122,rr:.056},flex:{cx:.02,top:0,bottom:-.62,hx0:.05,hx1:.066,hz0:.066,hz1:.09,rr:.043}};function sb(i){let e=ib[i],t=i==="flex",n=(e.top+e.bottom)/2,s=(e.top-e.bottom)/2,r=(S,R,T)=>{let C=Nh((R-e.bottom)/(e.top-e.bottom)),I=Ih(e.hx0,e.hx1,C),A=Ih(e.hz0,e.hz1,C),w=Math.abs(S-e.cx)-I+e.rr,P=Math.abs(R-n)-s+e.rr,H=Math.abs(T)-A+e.rr;return Math.hypot(Math.max(w,0),Math.max(P,0),Math.max(H,0))+Math.min(Math.max(w,P,H),0)-e.rr},o=t?bs(We(-.005,.035,0),.135,.16,.165):bs(We(0,.06,0),.158,.172,.18),a=t?bs(We(.008,-.07,0),.088,.18,.115):bs(We(.02,-.02,0),.11,.15,.14),c=t?We(-.09,.02,0):We(-.095,.035,.028),l=t?We(-.2,0,.012):We(-.2,.01,.045),u=t?(()=>{let S=qe(c.x,c.y,c.z+.036,l.x,l.y,l.z+.036,.06),R=qe(c.x,c.y,c.z-.036,l.x,l.y,l.z-.036,.06);return(T,C,I)=>Z(ye(S(T,C,I),R(T,C,I),.045),l.x-.025-T,.012)})():qe(c.x,c.y,c.z,l.x,l.y,l.z,.072),h=(S,R,T)=>{let C=ye(o(S,R,T),a(S,R,T),.07);return C=ye(C,r(S,R,T),.05),C=ye(C,u(S,R,T),.05),Z(C,S-(e.cx+e.hx1+.004),.03)},f=We(.45,.78,-.42).normalize(),d=gt(h,We(0,.05,0),f,.5),p=We(0,.5,.85).normalize(),x=lp(d.clone().addScaledVector(p,-.034),d.clone().addScaledVector(p,.034),f,.0115,.02),m=e.cx+Ih(e.hx0,e.hx1,.6),g=We(m,t?-.2:-.15,0),y=We(m,t?-.42:-.31,0),E=lp(g,y,We(1,0,0),t?.03:.034,.0065),_=We(.35,-1,0).normalize(),b=gt(h,We(e.cx,e.bottom+.15,0),We(.35,-1,0).normalize(),.5),v=Bh(b,_,.0105,.018);return{f:(S,R,T)=>Z(Z(Z(h(S,R,T),-x(S,R,T),.003),-E(S,R,T),.004),-v(S,R,T),.002),S:e,nA:c,nB:l,hP:d,hn:f,tangent:p,fx:m,pillA:g,pillB:y,footP:b,footN:_,base:h}}var Mp={},Fh=i=>Mp[i]||=sb(i),Oh=()=>Mp.buds||=cb();function Gh(i){if(i==="buds"){let t=Oh();return Ne("jblt-jbl-tune-buds-bud",()=>De(t.f,[-.3,-.22,-.28],[.17,.22,.28],up*.95,{mix:(n,s,r)=>t.mix(n,s,r)}))}let e=Fh(i);return Ne(`jblt-${hr[i]}-bud`,()=>De(e.f,[-.3,e.S.bottom-.03,-.26],[.2,.3,.26],up))}function rb(i,e){let t=new q,n=e(new O(new _t(.052,32).rotateY(-Math.PI/2),i.mesh),"tips");n.scale.z=1.75,n.position.x=-.0015;let s=e(new O(new kt(.052,.0055,8,48).rotateY(Math.PI/2),i.body),"tips");return s.scale.z=1.75,t.add(n,s),t}function ob(i,e,t,n){let s=Fh(i),r=s.S,o=Gh(i),a=new q,c=n(new O(o,t.body),"touch"),l=new q;l.position.set(s.fx+.0012,(s.pillA.y+s.pillB.y)/2,0),l.add(xp(.06,.11,e));let u=l.children[0],h=t.dark.clone();h.emissive=new j(0);let f=n(new O(new Dt(.0075,.058,4,12),h),"mics");f.quaternion.setFromUnitVectors(We(0,1,0),s.tangent),f.position.copy(s.hP).addScaledVector(s.hn,-.012);let d=n(fp(new O(new he(.0075,.0075,.004,18),h),s.footN),"mics");d.position.copy(s.footP).addScaledVector(s.footN,-.014);let p=s.pillA.distanceTo(s.pillB),x=new O(new Dt(ab(i)*.8,p,6,16),t.inner);x.scale.x=.12,x.position.set(s.fx-.0058,(s.pillA.y+s.pillB.y)/2,0);let m=s.nB.clone().sub(s.nA).normalize(),g;i==="flex"?(g=rb(t,n),g.position.set(s.nB.x-.025,s.nB.y,s.nB.z)):(g=mp(t,n,{r0:.066,dome:.1,len:.11,oval:1.1}),gp(g,s.nB.clone().addScaledVector(m,.045),m));let y=yp(t,n);y.position.set(-.08,.04,0);let E=(_,b)=>{let v=gt(s.base,_,b.clone().normalize(),.5);return{p:v,n:pp(s.base,v)}};for(let _ of[-.04,.04]){let b=E(We(0,-.3,_),We(-1,0,0)),v=new O(new he(.0085,.0085,.004,16),t.gold);v.quaternion.setFromUnitVectors(We(0,1,0),b.n),v.position.copy(b.p).addScaledVector(b.n,6e-4),a.add(v)}return a.add(c,l,x,f,d,g,y),{group:a,head:c,tipGroup:g,driverGroup:y,stemGroup:new q,touch:u,micMats:[h],micPos:s.hP.clone(),tipBase:g.position.x,drvBase:y.position.x,bottom:r.bottom}}var ab=i=>i==="flex"?.03:.034;function cb(){let n=Nn(0,0,0,.215,.1,.062),s=(S,R,T)=>n(S,R/.8,T)*.8,r=bs(We(-.1,-.015,0),.14,.15,.185),o=We(-.14,-.025,0),a=We(-.21,-.035,0),c=qe(o.x,o.y,o.z,a.x,a.y,a.z,.08),l={a:.158,b:.118,depth:.007},u=(S,R,T)=>(Math.hypot(T/l.a,R/l.b)-1)*l.b,h=(S,R,T)=>Math.max(u(S,R,T),-(S-(.1-l.depth))),f=(S,R,T)=>ye(ye(s(S,R,T),r(S,R,T),.07),c(S,R,T),.05),d=(S,R,T)=>Z(f(S,R,T),-h(S,R,T),.007),p=We(.02,.17,.06),x=We(0,-.17,-.05),m=We(.12,1,.1).normalize(),g=We(.12,-1,-.1).normalize(),y=gt(f,We(0,0,.06),m,.5),E=gt(f,We(0,0,-.05),g,.5),_=Bh(y,m,.0075,.016),b=Bh(E,g,.0075,.016);return{f:(S,R,T)=>Z(Z(d(S,R,T),-_(S,R,T),.002),-b(S,R,T),.002),D:.1,plate:l,nA:o,nB:a,tP:y,tN:m,lP:E,lN:g,mix:(S,R,T)=>(1-cp(-.012,-.002,u(S,R,T)))*cp(.1-l.depth-.004,.1-l.depth+.0015,S),base0:f,top:p,low:x}}function lb(i,e,t){let n=Oh(),s=Gh("buds"),r=new q,o=t(new O(s,e.shell),"touch"),a=new q;a.position.set(n.D-n.plate.depth+.0012,0,0);let c=xp(n.plate.a*.92,n.plate.b*.92,i);a.add(c);let l=e.dark.clone();l.emissive=new j(0);let u=(m,g)=>{let y=t(fp(new O(new he(.0055,.0055,.004,18),l),g),"mics");return y.position.copy(m).addScaledVector(g,-.012),y},h=n.nB.clone().sub(n.nA).normalize(),f=mp(e,t,{r0:.068,dome:.105,len:.115,oval:1.12});gp(f,n.nB.clone().addScaledVector(h,.04),h);let d=yp(e,t);d.position.set(-.07,0,0);let p=(m,g)=>{let y=gt(n.base0,m,g.clone().normalize(),.5);return{p:y,n:pp(n.base0,y)}},x=(m,g,y,E=6e-4)=>{let _=new O(m,g);_.quaternion.setFromUnitVectors(We(0,1,0),y.n),_.position.copy(y.p).addScaledVector(y.n,E),r.add(_)};for(let m of[-.055,.055])x(new he(.0085,.0085,.004,16),e.gold,p(We(-.05,-.075,m),We(-.4,-1,0)));return x(new he(.0135,.0135,.003,24),e.dark,p(We(-.05,.07,0),We(-.5,1,0))),r.add(o,a,u(n.tP,n.tN),u(n.lP,n.lN),f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new q,touch:c,micMats:[l],micPos:n.tP.clone(),tipBase:f.position.x,drvBase:d.position.x,bottom:-.17}}var zh={beam:{hw:.62,hd:.5,r:.4,rr:.26,H:.66,LH:.25,dome:.03,stem:!0},flex:{hw:.52,hd:.5,r:.36,rr:.26,H:.64,LH:.25,dome:.045,stem:!0},buds:{hw:.62,hd:.5,r:.36,rr:.25,H:.68,LH:.25,dome:.03,stem:!1}},hp=.0088,_p=-.85,ub={beam:{tip:We(-.93,.3,.12),up:We(0,.28,-.96),yaw:-.14,wx:.31,show:.13},flex:{tip:We(-.92,.36,.12),up:We(0,.34,-.94),yaw:-.2,wx:.25,show:.13,dz:.03},buds:{out:We(.8,.52,-.28),wx:.31,show:.14}},Dh={};function Ep(i){if(Dh[i])return Dh[i];let e=ub[i],t=zh[i],n=t.H-t.LH,s,r;i==="buds"?(s=e.out.clone().normalize(),r=We(0,.3,1),r.addScaledVector(s,-r.dot(s)).normalize()):(s=e.tip.clone().applyAxisAngle(We(0,1,0),e.yaw).negate().normalize(),r=e.up.clone().applyAxisAngle(We(0,1,0),e.yaw),r.addScaledVector(s,-r.dot(s)).normalize());let o=new V().crossVectors(s,r),a=new je().makeBasis(s,r,o),c=Gh(i).attributes.position.array,l=We(1e9,1e9,1e9),u=We(-1e9,-1e9,-1e9),h=We(0,0,0);for(let _=0;_<c.length;_+=9)h.set(c[_],c[_+1],c[_+2]).applyMatrix4(a),l.min(h),u.max(h);let f=i==="buds"?Oh():Fh(i),d=f.nB.clone().sub(f.nA).normalize(),p=f.nB.clone().addScaledVector(d,i==="flex"?.03:.16),x=i==="flex"?[p]:[p,p.clone().add(We(0,.08,0)),p.clone().add(We(0,-.08,0)),p.clone().add(We(0,0,.1))],m=l.clone(),g=u.clone();for(let _ of x)h.copy(_).applyMatrix4(a),m.min(h),g.max(h);let y=We(e.wx-(l.x+u.x)/2,n+e.show-g.y,-(l.z+u.z)/2+(e.dz??-.03)),E={R:a,T:y,minY:y.y+m.y,maxY:y.y+g.y,minX:y.x+m.x,maxX:y.x+g.x,SH:f,dir:d,bodyLo:l.clone().add(y),bodyHi:u.clone().add(y)};return Dh[i]=E,E}function hb(i){let e=Ep(i),t=e.SH,n=e.R.clone().transpose().elements,s=i==="buds"?t.base0:t.base,r=qe(t.nB.x,t.nB.y,t.nB.z,t.nB.x+e.dir.x*.26,t.nB.y+e.dir.y*.26,t.nB.z+e.dir.z*.26,i==="flex"?.09:.11),o=e.bodyLo.clone().add(e.bodyHi).multiplyScalar(.5),a=e.bodyLo.distanceTo(e.bodyHi)/2+.3,c=.014,l=(u,h,f)=>{let d=Math.hypot(u-o.x,h-o.y,f-o.z)-a;if(d>.04)return d;let p=u-e.T.x,x=h-e.T.y,m=f-e.T.z,g=n[0]*p+n[4]*x+n[8]*m,y=n[1]*p+n[5]*x+n[9]*m,E=n[2]*p+n[6]*x+n[10]*m;return Math.min(s(g,y,E),r(g,y,E))-c};return(u,h,f)=>Math.min(l(u,h,f),l(-u,h,f))}function db(i){let e=zh[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:c}=e,l=o-a,u=.028,h=.005,f=it(t,n,s,0,o,r),d=(v,M,S)=>{let R=1+.04*Math.sin(Math.PI*Nh(M/o)),T=c?c*Nh((M-l)/a)*Math.max(0,1-(v/t)**2-(S/n)**2*.4):0;return f(v/R,M,S/R)*R-T},p=it(t-u,n-u,s-u,l-.2,o-u-.01,Math.max(.02,r-u)),x=it(t-u,n-u,s-u,l-.035,l+.2,.012),m=hb(i),g=bs(We(0,l-.02,n+.03),.27,.125,.17),y=bs(We(0,l-.01,n-.04),.245,.1,.075),E=Et(0,l*.38,-n,.05,.015,.03,.013);return{C:e,HB:l,outer:d,base:(v,M,S)=>{let R=Z(d(v,M,S),M-(l-h),.008);return R=Z(R,-x(v,M,S),.008),R=Z(R,-m(v,M,S),.02),R=ye(R,Z(Z(y(v,M,S),d(v,M,S),.01),l-.03-M,.008),.012),R=Z(R,-E(v,M,S),.003),R},lid:(v,M,S)=>Z(Z(Z(d(v,M,S),l+h-M,.008),-p(v,M,S),.01),-g(v,M,S),.01),deck:x,cavity:p,well:m}}function fb(i,e,t){let n=db(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,c=(S,R,T)=>n.deck(S,R,T)<.006||n.well(S,R,T)<.012?1:0,l=(S,R,T)=>n.cavity(S,R,T)<.012?1:0,u=.03,h=Ne(`jblt-${hr[i]}-case`,()=>De(n.base,[-s-u,-u,-r-u],[s+u,a+.16,r+u],hp,{classify:c})),f=Ne(`jblt-${hr[i]}-lid`,()=>De(n.lid,[-s-u,a-.02,-r-u],[s+u,o+.08,r+u],hp,{classify:l}).translate(0,-a,r)),d=new q;d.position.y=_p;let p=t(new O(h,[e.case,e.inner]),"case"),x=t(new O(f,[e.case,e.inner]),"case");d.add(p);let m=new q;m.position.set(0,a,-r),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new O(new he(.026,.026,.26,24).rotateZ(Math.PI/2),e.inner);g.position.set(0,a-.004,-r+.012),d.add(g);let y=gt(n.base,We(0,a*.38,0),We(0,0,-1),1).z,E=new O(new Dt(.0105,.07,4,12).rotateZ(Math.PI/2),e.dark);E.scale.z=.3,E.position.set(0,a*.38,y+.004),d.add(E);let _=[],b=a+.03,v=gt(n.base,We(0,b,r-.2),We(0,0,1),.4).z+.001,M=()=>new St({color:0,toneMapped:!1});for(let S of[-.065,0,.065]){let R=new O(new Dt(.0062,.036,4,10),M());R.rotation.z=-.42,R.scale.z=.4,R.position.set(S,b,v),R.userData.part="case",d.add(R),_.push(R)}return{caseGroup:d,lidPivot:m,leds:_,HB:a,D:r*2,hd:r}}var dp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function rl(i="jbl-tune-beam",e="black"){let t=eb[i]||(hr[i]?i:"beam"),n=hr[t];Uh[n][e]||(e="black");let s=nb(t,e),r={},o=new q;o.name=n;let a=(L,B)=>{L.userData.part=B,L.castShadow=!0;let G=Y=>{let ee=Y.clone();return Y.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(ee.onBeforeCompile=Y.onBeforeCompile,ee.customProgramCacheKey=Y.customProgramCacheKey),ee};L.material=Array.isArray(L.material)?L.material.map(G):G(L.material);for(let Y of[L.material].flat())(r[B]||=new Set).add(Y);return L},{caseGroup:c,lidPivot:l,leds:u,HB:h,D:f}=fb(t,s,a);o.add(c);let p=zh[t].stem,x={},m=Ep(t),g=new je().makeScale(-1,1,1),y=new Pt().setFromRotationMatrix(m.R),E=new Pt().setFromRotationMatrix(g.clone().multiply(m.R).multiply(g));for(let L of["L","R"]){let B=L==="R"?1:-1,G=new q,Y=new q,ee=p?ob(t,L,s,a):lb(L,s,a);ee.group.scale.x=B,Y.add(ee.group),G.add(Y),G.quaternion.copy(B>0?y:E),G.userData.y0=m.T.y+_p,G.position.set(B*m.T.x,G.userData.y0,m.T.z),o.add(G),x[L]={...ee,sideGroup:G,mount:Y}}o.position.y=0,o.scale.setScalar(1.2);let _=new j,b={},v=0,M=0,S=1,R=1,T="off",C=new j(16777215),I=0,A=0,w=0,P=(L,B,G)=>new V(L,B,G),H=[x.L.touch,x.R.touch],N=new Set([...x.L.micMats,...x.R.micMats]),F={root:o,sides:x,parts:r,touchPanel:x.R.touch,touchPanels:H,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:0,shieldScale:p?[.36,.52,.34]:[.34,.36,.38],ringScale:p?.66:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(P(0,.06,0)),mics:()=>x.L.head.localToWorld(x.L.micPos.clone()),tips:()=>x.R.tipGroup.localToWorld(P(-.2,0,0)),case:()=>c.localToWorld(P(.3,h*.9,f/2)),driver:()=>x.R.driverGroup.localToWorld(P(0,.09,0))},finishes:Uh[n],finish:e,setExplode(L){M=L?1:0},toggleSwivel(){R=R?0:1},setExtend(){},setLed(L,B){T=L,B&&C.set(B)},setMicGlow(L){A=L?1:0},thump(L=1){w=Math.max(w,L)},ripple(L,B,G){(G||F.touchPanel).material.uniforms.uRipple.value.set(L.x,L.y,B)},swipe(L,B,G){F.touchPanel.material.uniforms.uSwipe.value.set(L,B,0,G)},get exploded(){return v},update(L,B,G){let Y=1-Math.pow(.0015,L);v+=(M-v)*Y*.9;let ee=dp(v);S+=(Math.max(R,ee)-S)*Y*.7;let $=dp(S);l.rotation.x=-1.9*$;for(let ne of["L","R"]){let fe=x[ne],de=ne==="R"?1:-1,Ue=Math.sin(B*1.1+(de>0?0:1.7))*.03;fe.sideGroup.position.set(de*(m.T.x+.4*ee),fe.sideGroup.userData.y0+.65*ee+Ue*ee,m.T.z),fe.tipGroup.position.x=fe.tipBase-.3*ee,fe.driverGroup.visible=ee>.02,fe.driverGroup.position.x=fe.drvBase-.16*ee;let xt=1+w*.02;fe.group.scale.set(de*xt,xt,xt)}w*=Math.pow(.02,L);for(let[ne,fe]of Object.entries(r)){b[ne]=(b[ne]||0)+((F.hover===ne?1:0)-(b[ne]||0))*Y,_.copy(F.accent).multiplyScalar(.13*b[ne]);for(let de of fe)de.emissive&&!N.has(de)&&de.emissive.copy(_)}for(let ne of H){let fe=ne.material.uniforms;fe.uTime.value=B,fe.uColor.value.copy(F.accent),fe.uHoverAmt.value+=((F.hover==="touch"?1:0)-fe.uHoverAmt.value)*Y,fe.uEnabled.value+=((G.touchPanel?1:.15)-fe.uEnabled.value)*Y}I+=(A-I)*Y;let te=I*(.55+.45*Math.sin(B*5));for(let ne of N)ne.emissive.copy(F.accent).multiplyScalar(te*1.2+.13*(b.mics||0));u.forEach((ne,fe)=>{let de=0;T==="connected"?de=.9:T==="pairing"?de=Math.sin(B*12)>0?1:0:T==="charging"&&(de=.4+.6*(.5+.5*Math.sin(B*2-fe*.6))),ne.material.color.copy(C).multiplyScalar(de*3)})}};return o.traverse(L=>{L.isMesh&&L.userData.part&&F.pickables.push(L)}),F.pickables.push(...H.filter(L=>!F.pickables.includes(L))),F}var Tp=Wt(512,.7),ei=(i,e,t)=>new V(i,e,t),Lo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},ot=(i,e,t={})=>({color:i,roughness:e,bump:.1,...t}),vp={"bw-pi5-s2":{shape:"nub",default:"storm",finishes:{storm:{body:ot(2829617,.52,{clearcoat:.15,clearcoatRoughness:.45}),face:ot(3026996,.42,{clearcoat:.3,clearcoatRoughness:.3,bump:.05}),accent:{color:7040629,metalness:.9,roughness:.34},case:ot(2763824,.6,{bump:.14}),band:{color:7040629,metalness:.9,roughness:.34},tip:1842464},cloud:{body:ot(12172223,.5,{clearcoat:.15}),face:ot(12632774,.4,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:ot(12172223,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:9343124},forest:{body:ot(3099196,.52,{clearcoat:.15}),face:ot(3362880,.42,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:ot(3099196,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:1845794}},nubScale:1,caseBand:null},"bw-pi7-s2":{shape:"nub",default:"black",finishes:{black:{body:ot(1316119,.36,{clearcoat:.3,clearcoatRoughness:.3}),face:ot(1513498,.3,{clearcoat:.5,clearcoatRoughness:.2,bump:.04}),accent:{color:9146005,metalness:1,roughness:.28},case:ot(1513498,.5,{bump:.12}),band:{color:9146005,metalness:1,roughness:.3},tip:1776671},white:{body:ot(14276819,.38,{clearcoat:.3}),face:ot(14539991,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:ot(14276819,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:12171443},blue:{body:ot(1911882,.36,{clearcoat:.3}),face:ot(2043984,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:ot(1911882,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:1449779}},nubScale:1,caseBand:{half:.04,at:0}},"bw-pi6":{shape:"slot",default:"storm",finishes:{storm:{body:ot(3882306,.34,{clearcoat:.45,clearcoatRoughness:.22}),face:ot(4145478,.28,{clearcoat:.55,clearcoatRoughness:.15,bump:.03}),accent:{color:3882306,metalness:.2,roughness:.34},case:ot(3882306,.46,{clearcoat:.25,bump:.08}),band:ot(6974835,.4,{clearcoat:.25,bump:.05}),tip:1974050},cloud:{body:ot(13027532,.34,{clearcoat:.45}),face:ot(13356497,.28,{clearcoat:.55,bump:.03}),accent:{color:13027532,metalness:.2,roughness:.34},case:ot(13027532,.46,{clearcoat:.25,bump:.08}),band:ot(5922147,.4,{clearcoat:.25,bump:.05}),tip:10198433},forest:{body:ot(3099196,.34,{clearcoat:.45}),face:ot(3362880,.28,{clearcoat:.55,bump:.03}),accent:{color:3099196,metalness:.2,roughness:.34},case:ot(3099196,.46,{clearcoat:.25,bump:.08}),band:ot(10334372,.4,{clearcoat:.25,bump:.05}),tip:1845794},glacier:{body:ot(9415101,.34,{clearcoat:.45}),face:ot(9809602,.28,{clearcoat:.55,bump:.03}),accent:{color:9415101,metalness:.2,roughness:.34},case:ot(9415101,.46,{clearcoat:.25,bump:.08}),band:ot(4016728,.4,{clearcoat:.25,bump:.05}),tip:7176852}},nubScale:1,caseBand:{half:.085,at:-.015}},"bw-pi8":{shape:"slot",ceramic:!0,default:"anthracite",finishes:{anthracite:{body:ot(1710877,.62,{bump:.14}),face:ot(1316119,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:5790561,metalness:1,roughness:.26},case:ot(1579291,.66,{bump:.16}),band:{color:3421754,metalness:.7,roughness:.34},tip:1776671},dove:{body:ot(14473940,.6,{bump:.14}),face:ot(15131870,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:ot(14473940,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:12236978},jade:{body:ot(3495754,.6,{bump:.14}),face:ot(3825746,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:ot(3495754,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:2044458},midnight:{body:ot(1911882,.6,{bump:.14}),face:ot(2241626,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:ot(1911882,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:1449779}},nubScale:1,caseBand:{half:.085,at:-.015}}};function ol(i){return new xe({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Tp:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new j(5922408),sheenRoughness:.7})}function bp(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.uniforms.uMetal2={value:e.metalness??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"bwTwoTone",t}function pb(i){return{body:ol(i.body),shell:bp(ol({...i.body,clearcoat:Math.max(i.body.clearcoat||0,.001)}),i.face),case:bp(ol({...i.case,clearcoat:Math.max(i.case.clearcoat||0,.001)}),i.band),accent:ol(i.accent),inner:new ge({color:460554,roughness:.85}),caseInner:new ge({color:1052947,roughness:.78,bumpMap:Tp,bumpScale:.1}),vent:new ge({color:328966,roughness:.8}),silicone:new xe({color:i.tip,roughness:.5,sheen:.5,sheenColor:new j(7041152)}),mesh:new ge({color:2763567,roughness:.7,metalness:.4}),pin:new xe({color:13214826,metalness:.9,roughness:.32}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}function Rp(i,e,{reach:t=.1,base:n=.048,flare:s=.03}={}){let r=new q,o=[];for(let u=0;u<=28;u++){let h=u/28,f=Math.sin(Math.min(1,h*1.12)*Math.PI*.62);o.push(new re(n+s*f*(1-.15*h),h*t))}let a=e(new O(new ut(o,56).rotateZ(Math.PI/2).scale(1,.9,1.18),i.silicone),"tips");a.position.x=-.06,r.add(a);let c=e(new O(new he(n*.98,n*1.04,.07,40).rotateZ(Math.PI/2).scale(1,.9,1.18),i.inner),"tips");c.position.x=-.035,r.add(c);let l=new O(new _t(n*.7,28).rotateY(-Math.PI/2).scale(1,.9,1.18),i.mesh);return l.position.x=-.06-t-.002,r.add(l),r}function Ap(i,e,t){let n=new V().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(ei(-1,0,0),n)}function Cp(i,e,t,n){let s=new O(Jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function Pp(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var Ip=(i,e,t,n,s,r,o=.003)=>(a,c,l)=>{let u=Math.hypot(c-i,l-e),h=Math.abs(u-t)-n+o,f=(s+r)/2,d=(s-r)/2,p=Math.abs(a-f)-d+o;return Math.min(Math.max(h,p),0)+Math.hypot(Math.max(h,0),Math.max(p,0))-o},Lp=.0048;function mb(){let e=tt(0,0,0,.17,.29,.228),t=tt(-.07,-.05,.02,.12,.24,.19),n=ei(-.1,-.06,.08),s=ei(-.185,-.08,.118),r=qe(n.x,n.y,n.z,s.x,s.y,s.z,.056),o=[-.045,0,.045].map(l=>qe(-.03,.283,l,.035,.283,l,.0065)),a=.108-.052;return{f:(l,u,h)=>{let f=ye(e(l,u,h),t(l,u,h),.07);f=ye(f,r(l,u,h),.05),f=Z(f,l-.108,.032),f=Z(f,-Z(Math.abs(l-a)-.0032,-(f+.011),.002),.002);for(let d of o)f=Z(f,-d(l,u,h),.003);return f},D:.108,sA:n,sB:s,nubAt:ei(.108,.02,.005),micAt:ei(0,.285,0),tipReach:.14}}function gb(i,e){return Ne(`bwpi-${e}-nub`,()=>{let s=i.D+.022-.012,r=Nn(s,i.nubAt.y,i.nubAt.z,.1,.022,.014),o=Ip(i.nubAt.y,i.nubAt.z,.068,.0035,s+.022+.01,s+.022-.006,.002),a=(l,u,h)=>Math.hypot(l-(s+.022+.6),u-i.nubAt.y,h-i.nubAt.z)-(.6+.0025);return De((l,u,h)=>Z(Z(r(l,u,h),-o(l,u,h),.002),-a(l,u,h),.003),[i.D-.03,i.nubAt.y-.13,i.nubAt.z-.13],[i.D+.07,i.nubAt.y+.13,i.nubAt.z+.13],.0032)})}function xb(i,e,t,n,s){let r=mb(),o=Ne(`bwpi-${n}-bud`,()=>De(r.f,[-.26,-.33,-.27],[.16,.33,.27],Lp,{mix:(m,g,y,E)=>Lo(.8,.96,E)*Lo(r.D-.05,r.D-.012,m)})),a=new q,c=t(new O(o,e.shell),"mics"),l=t(new O(gb(r,n),e.accent),"touch"),u=Cp(.086,.086,0,i);u.position.set(r.D+.034-.0025,r.nubAt.y,r.nubAt.z);let h=e.vent.clone();h.emissive=new j(0);let f=new q;for(let m of[-.045,0,.045]){let g=t(new O(new Dt(.0052,.05,4,10).rotateZ(Math.PI/2),h),"mics");g.position.set(0,.2825,m),g.scale.set(1,.45,1),f.add(g)}let d=t(new O(new Ft(.008,10,8),h),"mics");d.position.set(r.D-.035,-.248,.09),d.scale.set(.4,1,1);let p=Rp(e,t);Ap(p,r.sA,r.sB);let x=Pp(e,t);return x.position.set(-.07,0,0),a.add(c,l,u,f,d,p,x),{group:a,head:c,tipGroup:p,driverGroup:x,stemGroup:new q,touch:u,micMat:h,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var Io=.75;function yb(i){let t=tt(0,0,0,.16,.25,.235),n=tt(-.07,-.03,0,.12,.215,.2),s=qe(-.03,-.17,-.19,-.04,.1,-.205,.034),r=ei(-.09,-.04,.07),o=ei(-.19,-.06,.108),a=qe(r.x,r.y,r.z,o.x,o.y,o.z,.056),c=(p,x,m)=>Math.hypot(p-(.122-Io),x,m)-Io,l=.16,u=.0105,h=Ip(0,0,l,u,.122+.05,.122-.05,.003);return{f:(p,x,m)=>{let g=ye(t(p,x,m),n(p,x,m),.07);return g=ye(g,s(p,x,m),.045),g=ye(g,a(p,x,m),.05),g=Z(g,c(p,x,m),.035),g=Z(g,-h(p,x,m),.004),g},D:.122,sA:r,sB:o,slotR:l,slotW:u,sag:p=>Io-Math.sqrt(Io*Io-p*p),micAt:ei(.122-.03,.155,0),ceramic:i}}function Mb(i,e,t,n,s){let r=yb(s.ceramic),o=Ne(`bwpi-${n}-bud`,()=>De(r.f,[-.26,-.3,-.28],[.16,.3,.28],Lp,{mix:(m,g,y,E)=>{let _=Math.hypot(g,y);return Lo(r.slotR-.004,r.slotR-.013,_)*Lo(r.D-.06,r.D-.03,m)}})),a=new q,c=t(new O(o,e.shell),"mics"),l=e.vent.clone();l.emissive=new j(0);let u=t(new O(new kt(r.slotR,r.slotW*.8,8,120).rotateY(Math.PI/2),l),"mics");u.position.x=r.D-.036,a.add(u);let h=r.slotR+r.slotW+.006,f=t(new O(new kt(h,s.ceramic?.0034:.0028,8,160).rotateY(Math.PI/2),e.accent),"mics");f.position.x=r.D-r.sag(h)+4e-4,a.add(f);let d=Cp(.14,.14,0,i);d.position.x=r.D+.0012;let p=Rp(e,t);Ap(p,r.sA,r.sB);let x=Pp(e,t);return x.position.set(-.07,0,0),a.add(c,d,p,x),{group:a,head:c,tipGroup:p,driverGroup:x,stemGroup:new q,touch:d,micMat:l,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var _b={nub:xb,slot:Mb},Eb={"bw-pi5-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245]},"bw-pi7-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245],usb:!0},"bw-pi6":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0},"bw-pi8":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0}},Sp=.0085;function vb(i,e){let t=Eb[i],{hw:n,hd:s,r,rr:o,H:a,LH:c}=t,l=a-c,u=.03,h=.0045,f=it(n,s,r,0,a,o),d=it(n-u,s-u,Math.max(.03,r-u),l-.2,a-u-.01,Math.max(.02,o-u)),p=it(n-u,s-u,Math.max(.03,r-u),l-.03,l+.2,.01),[x,m,g,y]=t.well,E=tt(-x,l-.02,0,m,g,y),_=tt(x,l-.02,0,m,g,y),b=Et(0,0,0,.06,.02,.026,.012),v=Et(0,l-h,s,.075,.011,.03,.009);return{C:t,HB:l,outer:f,base:(R,T,C)=>{let I=Z(f(R,T,C),T-(l-h),.008);return I=Z(I,-p(R,T,C),.008),I=Z(I,-Math.min(E(R,T,C),_(R,T,C)),.03),t.usb&&(I=Z(I,-b(R,T,C),.003)),I=Z(I,-v(R,T,C),.004),I},lid:(R,T,C)=>Z(Z(f(R,T,C),l+h-T,.008),-d(R,T,C),.01),g:h}}function bb(i,e,t,n){let s=vb(i,e),{hw:r,hd:o,H:a}=s.C,c=s.HB,l=e.caseBand,u=c+(l?l.at:0),h=(R,T,C)=>s.outer(R,T,C)<-.012?1:0,f=(R,T,C)=>l?Lo(l.half+.0015,l.half-.0015,Math.abs(T-u)):0,d=.03,p=Ne(`bwpi-${i}-case`,()=>De(s.base,[-r-d,-d,-o-d],[r+d,c+.02,o+d],Sp,{classify:h,mix:f})),x=Ne(`bwpi-${i}-lid`,()=>De(s.lid,[-r-d,c-.02,-o-d],[r+d,a+.08,o+d],Sp,{classify:h,mix:f}).translate(0,-c,o)),m=new q;m.position.y=-1.08;let g=[t.case,t.caseInner],y=n(new O(p,g),"case"),E=n(new O(x,g),"case");m.add(y);let[_,,b]=s.C.well;for(let R of[-_,_])for(let T of[-.03,.03]){let C=new O(new he(.009,.009,.012,12),t.pin);C.position.set(R+T,c-.02-b+.016,0),m.add(C)}if(i==="bw-pi7-s2"){let R=new O(new he(.03,.03,.46,32).rotateZ(Math.PI/2),t.accent);R.position.set(0,c,-o+.004),m.add(R)}let v=new q;v.position.set(0,c,-o),v.add(E),v.rotation.x=-1.9,m.add(v);let M=new St({color:0,toneMapped:!1}),S=new O(new Ft(.011,14,10),M);return S.scale.z=.4,S.position.set(0,c-.17,o+.001),S.userData.part="case",m.add(S),{caseGroup:m,lidPivot:v,leds:[S],HB:c,D:o*2}}function Do(i="bw-pi7-s2",e=null){vp[i]||(i="bw-pi7-s2");let t=vp[i],n=t.finishes[e]||t.finishes[t.default],s=pb(n),r={},o=new q;o.name=i;let a=(A,w)=>{A.userData.part=w,A.castShadow=!0;let P=H=>{let N=H.clone();return H.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(N.onBeforeCompile=H.onBeforeCompile,N.customProgramCacheKey=H.customProgramCacheKey),N};A.material=Array.isArray(A.material)?A.material.map(P):P(A.material);for(let H of[A.material].flat())(r[w]||=new Set).add(H);return A},{caseGroup:c,lidPivot:l,leds:u,HB:h,D:f}=bb(i,t,s,a);o.add(c);let d=.66,p={};for(let A of["L","R"]){let w=A==="R"?1:-1,P=new q,H=new q,N=_b[t.shape](A,s,a,i,t);N.group.scale.x=w,H.add(N.group),H.rotation.set(.1,-w*.75,w*.4,"XYZ"),P.add(H),P.position.set(w*d,.44,.05),o.add(P),p[A]={...N,sideGroup:P,mount:H}}o.position.y=.1,o.scale.setScalar(1.05);let x=new j,m={},g=0,y=0,E=1,_=1,b="off",v=new j(16777215),M=0,S=0,R=0,T=[p.L.touch,p.R.touch],C=new Set([p.L.micMat,p.R.micMat]),I={root:o,sides:p,parts:r,touchPanel:p.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:Object.keys(t.finishes).find(A=>t.finishes[A]===n),finishes:Object.keys(t.finishes),views:{home:{az:.45,polar:1.3,r:7.4},sound:{az:.45,polar:1.3,r:7.4},controls:{az:1,polar:1,r:5.6},device:{az:-.25,polar:1.18,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>p.R.touch.localToWorld(ei(0,.06,0)),mics:()=>p.L.head.localToWorld(p.L.micAt.clone()),tips:()=>p.R.tipGroup.localToWorld(ei(-.2,0,0)),case:()=>c.localToWorld(ei(.42,h*.6,f/2)),driver:()=>p.R.driverGroup.localToWorld(ei(0,.09,0))},setExplode(A){y=A?1:0},toggleSwivel(){_=_?0:1},setExtend(){},setLed(A,w){b=A,w&&v.set(w)},setMicGlow(A){S=A?1:0},thump(A=1){R=Math.max(R,A)},ripple(A,w,P){(P||I.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,w)},swipe(A,w,P){I.touchPanel.material.uniforms.uSwipe.value.set(A,w,0,P)},get exploded(){return g},update(A,w,P){let H=1-Math.pow(.0015,A);g+=(y-g)*H*.9;let N=wp(g);E+=(Math.max(_,N)-E)*H*.7,l.rotation.x=-1.9*wp(E);for(let L of["L","R"]){let B=p[L],G=L==="R"?1:-1,Y=Math.sin(w*1.1+(G>0?0:1.7))*.03;B.sideGroup.position.set(G*(d+.3*N),.44+.3*N+Y,.05),B.tipGroup.position.x=B.tipBase-.3*N,B.driverGroup.visible=N>.02,B.driverGroup.position.x=B.drvBase-.16*N;let ee=1+R*.02;B.group.scale.set(G*ee,ee,ee)}R*=Math.pow(.02,A);for(let[L,B]of Object.entries(r)){m[L]=(m[L]||0)+((I.hover===L?1:0)-(m[L]||0))*H,x.copy(I.accent).multiplyScalar(.13*m[L]);for(let G of B)G.emissive&&!C.has(G)&&G.emissive.copy(x)}for(let L of T){let B=L.material.uniforms;B.uTime.value=w,B.uColor.value.copy(I.accent),B.uHoverAmt.value+=((I.hover==="touch"?1:0)-B.uHoverAmt.value)*H,B.uEnabled.value+=((P.touchPanel?1:.15)-B.uEnabled.value)*H}M+=(S-M)*H;let F=M*(.55+.45*Math.sin(w*5));for(let L of C)L.emissive.copy(I.accent).multiplyScalar(F*1.2+.13*(m.mics||0));u.forEach(L=>{let B=0;b==="connected"?B=.9:b==="pairing"?B=Math.sin(w*12)>0?1:0:b==="charging"&&(B=.4+.6*(.5+.5*Math.sin(w*2))),L.material.color.copy(v).multiplyScalar(B*3)})}};return o.traverse(A=>{A.isMesh&&A.userData.part&&I.pickables.push(A)}),I.pickables.push(...T.filter(A=>!I.pickables.includes(A))),I}var wp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Sb=Wt(512,.7),Ut=(i,e,t)=>new V(i,e,t),Vh=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},kh={"google-pixel-buds-pro":{charcoal:{label:"Charcoal",body:2961203,face:3421755,case:12763064,lid:13092029,tip:2303015,inner:1316119},carbon:{label:"Carbon",body:2961203,face:3421755,case:2763567,lid:3158582,tip:2303015},fog:{label:"Fog",body:12172480,face:12896203,case:11777722,lid:12369859,tip:10132897},lemongrass:{label:"Lemongrass",body:13225836,face:13817976,case:12765286,lid:13357168,tip:10857298},coral:{label:"Coral",body:15302765,face:15633529,case:14842472,lid:15369329,tip:12869967}},"google-pixel-buds-pro2":{hazel:{label:"Hazel",body:7170655,face:7697002,case:6775898,lid:7236449,tip:5065539},porcelain:{label:"Porcelain",body:15131612,face:15657956,case:14736854,lid:15263198,tip:13223615},wintergreen:{label:"Wintergreen",body:9744543,face:10468265,case:9284504,lid:9941922,tip:7769986},peony:{label:"Peony",body:14921912,face:15382977,case:14460848,lid:14987705,tip:12552851}}};kh["google-pixel-buds-pro2"]={charcoal:{label:"Charcoal",body:2763824,face:3158582,case:12763064,lid:13092029,tip:2105636,inner:1316119},carbon:{label:"Carbon",body:2763824,face:3158582,case:2566188,lid:2960946,tip:2105636},...kh["google-pixel-buds-pro2"]};var Up={"google-pixel-buds-pro":{body:{roughness:.62,bump:.12},face:{roughness:.34,clearcoat:.45,clearcoatRoughness:.3},case:{roughness:.74,bump:.2},lid:{roughness:.74,bump:.2},fin:!1},"google-pixel-buds-pro2":{body:{roughness:.6,bump:.1},face:{roughness:.38,clearcoat:.3,clearcoatRoughness:.35},case:{roughness:.7,bump:.18},lid:{roughness:.58,bump:.12,clearcoat:.12,clearcoatRoughness:.5},fin:!0}};function al(i,e){return new xe({color:e,roughness:i.roughness,metalness:0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Sb:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new j(5922408),sheenRoughness:.7})}function wb(i,e){let t=i.clone(),n=new j(e.color);return t.userData.alt=n,t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"pixelTwoTone",t}var Wh=i=>i.inner??new j(i.case).multiplyScalar(.72).getHex();function Tb(i,e){let t=Up[i];return{body:al(t.body,e.body),shell:wb(al(t.body,e.body),{color:e.face,roughness:t.face.roughness,clearcoat:t.face.clearcoat}),case:al(t.case,e.case),caseLid:al(t.lid,e.lid),inner:new ge({color:526346,roughness:.85}),well:new ge({color:Wh(e),roughness:.85}),collar:new ge({color:e.inner??new j(e.case).multiplyScalar(.55).getHex(),roughness:.7}),silicone:new xe({color:e.tip,roughness:.5,sheen:.25,sheenColor:new j(4869720)}),fin:new xe({color:e.tip,roughness:.55,sheen:.3,sheenColor:new j(4869720),side:Ot}),sleeve:new ge({color:2829360,roughness:.5}),mesh:new ge({color:328966,roughness:.8}),pin:new ge({color:12165470,roughness:.32,metalness:.95}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}function Rb(i,e,t){let n=new q,s=e(new O(new he(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");s.position.x=-.04,n.add(s);let r=[];for(let l=0;l<=24;l++){let u=l/24;r.push(new re(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=e(new O(new ut(r,48).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.06,o.scale.set(1,1,t.tipOval),n.add(o);let a=new O(new he(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);a.position.x=-.185,a.scale.set(1,1,t.tipOval);let c=new O(new _t(.03,24).rotateY(-Math.PI/2),i.inner);return c.position.x=a.position.x-.02,n.add(a,c),n}function Ab(i,e,t){let n=new V().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(Ut(-1,0,0),n)}function Cb(i,e,t,n){let s=typeof t=="function"?t:(o,a)=>t*(1-Math.min(1,o*o+a*a)),r=new O(Jt(i,e,2.2,s,{rings:12,seg:72}),Kt([12,12]));return r.rotation.y=Math.PI/2,r.userData.part="touch",r.userData.side=n==="R"?1:0,r.renderOrder=2,r}function Pb(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var Dp=(i,e)=>(i.quaternion.setFromUnitVectors(Ut(0,1,0),e),i);var Ho=(i,e,t)=>qe(i.x,i.y,i.z,e.x,e.y,e.z,t);function Ib(i,e,t,n=40,s=16){let r=new Cn(i,!1,"centripetal"),o=r.computeFrenetFrames(n,!1),a=[],c=[];for(let m=0;m<=n;m++){let g=m/n,y=r.getPointAt(g),E=o.normals[m],_=o.binormals[m],b=e+(t-e)*g;for(let v=0;v<s;v++){let M=v/s*Math.PI*2;a.push(y.x+(E.x*Math.cos(M)+_.x*Math.sin(M))*b,y.y+(E.y*Math.cos(M)+_.y*Math.sin(M))*b,y.z+(E.z*Math.cos(M)+_.z*Math.sin(M))*b)}}for(let m=0;m<n;m++)for(let g=0;g<s;g++){let y=m*s+g,E=m*s+(g+1)%s,_=(m+1)*s+g,b=(m+1)*s+(g+1)%s;c.push(y,E,_,E,b,_)}let l=r.getPointAt(1),u=r.getTangentAt(1),h=o.normals[n],f=o.binormals[n],d=n*s;for(let m of[.5,1,1.35]){let g=t*Math.cos(m),y=t*Math.sin(m),E=a.length/3;for(let _=0;_<s;_++){let b=_/s*Math.PI*2;a.push(l.x+u.x*y+(h.x*Math.cos(b)+f.x*Math.sin(b))*g,l.y+u.y*y+(h.y*Math.cos(b)+f.y*Math.sin(b))*g,l.z+u.z*y+(h.z*Math.cos(b)+f.z*Math.sin(b))*g)}for(let _=0;_<s;_++){let b=(_+1)%s;c.push(d+_,d+b,E+_,d+b,E+b,E+_)}d=E}let p=a.length/3;a.push(l.x+u.x*t,l.y+u.y*t,l.z+u.z*t);for(let m=0;m<s;m++)c.push(d+m,d+(m+1)%s,p);let x=new zt;return x.setAttribute("position",new Ke(a,3)),x.setIndex(c),x.computeVertexNormals(),x}var Lb=.0058,ll=(i,e,t)=>i-e+Math.sqrt(Math.max(0,e*e-t*t)),Bp=(i,e,t)=>(n,s,r)=>Math.hypot(n-(i-e),s,r-t)-e;function Db(){let n=tt(0,.012,-.01,.2,.2,.21),s=tt(-.085,.02,-.045,.15,.165,.165),r=Ut(-.09,-.06,.1),o=tt(r.x,r.y,r.z,.12,.11,.125),a=Ut(-.13,-.075,.11),c=Ut(-.235,-.088,.14),l=Ho(a,c,.052),u=Bp(.13,.42,-.012),h=(v,M,S)=>{let R=ye(ye(n(v,M,S),s(v,M,S),.07),o(v,M,S),.045);return R=ye(R,l(v,M,S),.045),Z(R,u(v,M,S),.05)},f=Ut(0,.05,-.1),d=Ut(0,.1,-.03),p=v=>Ut(ll(.13,.42,Math.hypot(v.y,v.z- -.012))+.002,v.y,v.z),x=p(f),m=p(d),g=qe(x.x,x.y,x.z,m.x,m.y,m.z,.0085),y=(v,M,S)=>Z(h(v,M,S),-g(v,M,S),.003),E=c.clone().sub(a).normalize(),_=Ho(c,c.clone().addScaledVector(E,.26),.1);return{f:y,cut:(v,M,S)=>Math.min(y(v,M,S),_(v,M,S)),D:.13,CZ:-.012,Rd:.42,padR:.128,sA:a,sB:c,micAt:m.clone(),tipOval:.84,fin:null,grille:null,ventAt:Ut(-.07,-.168,.08),min:[-.34,-.3,-.34],max:[.18,.28,.34]}}function Hb(){let n=tt(0,0,-.01,.17,.185,.2),s=tt(-.07,.015,-.05,.13,.15,.15),r=Ut(-.075,-.055,.1),o=tt(r.x,r.y,r.z,.105,.1,.115),a=Ut(-.11,-.07,.11),c=Ut(-.205,-.082,.135),l=Ho(a,c,.048),u=Bp(.108,.36,-.01),h=(_,b,v)=>{let M=ye(ye(n(_,b,v),s(_,b,v),.06),o(_,b,v),.04);return M=ye(M,l(_,b,v),.04),Z(M,u(_,b,v),.05)},f=Ut(0,-.07,-.07),d=ll(.108,.36,Math.hypot(f.y,f.z- -.01)),p=h,x=[[-.1,.12,-.15],[-.09,.17,-.1],[-.08,.19,-.04],[-.07,.185,.03],[-.065,.165,.09]].map(_=>Ut(..._)),m=[];for(let _=1;_<x.length;_++)m.push(Ho(x[_-1],x[_],.04));let g=c.clone().sub(a).normalize(),y=Ho(c,c.clone().addScaledVector(g,.26),.095);return{f:p,cut:(_,b,v)=>{let M=Math.min(p(_,b,v),y(_,b,v));for(let S of m)M=Math.min(M,S(_,b,v)-.006);return M},D:.108,CZ:-.01,Rd:.36,padR:.115,sA:a,sB:c,micAt:Ut(d,f.y,f.z),tipOval:.9,fin:{pts:x},grille:{at:Ut(d,f.y,f.z),ry:.034,rz:.052,n:Ut(1,0,0)},ventAt:Ut(-.06,-.15,.085),min:[-.3,-.26,-.34],max:[.16,.42,.3]}}var Nb={"google-pixel-buds-pro":Db,"google-pixel-buds-pro2":Hb};function Ub(i,e,t,n,s){let r=Ne(`pixel-${s}-bud`,()=>De(n.f,n.min,n.max,Lb,{mix:(g,y,E,_)=>Vh(.9,.97,_)*Vh(n.D-.016,n.D-.006,g)*Vh(n.padR+.004,n.padR-.01,Math.hypot(y,E-n.CZ))})),o=new q,a=t(new O(r,e.shell),"touch"),c=Cb(n.padR,n.padR,(g,y)=>ll(n.D,n.Rd,Math.min(1,Math.hypot(g,y))*n.padR)-n.D,i);c.position.set(n.D+.0012,0,n.CZ);let l=e.inner.clone();l.emissive=new j(0);let u;if(n.grille){let g=n.grille,y=Jt(g.rz,g.ry,2,(E,_)=>ll(n.D,n.Rd,Math.hypot(g.at.y+_*g.ry,g.at.z-E*g.rz-n.CZ))-g.at.x,{rings:8,seg:96}).rotateY(Math.PI/2);u=t(new O(y,l),"mics"),u.position.copy(g.at).add(Ut(.0015,0,0))}else u=t(new O(new Dt(.0072,.05,4,10).rotateX(Math.PI/2),l),"mics"),u.position.copy(n.micAt).add(Ut(0,-.025,.033).multiplyScalar(0)),u.visible=!1;let h=t(new O(new Dt(.0065,.04,4,10).rotateX(Math.PI/2).rotateZ(Math.PI/2),e.mesh),"mics"),f=gt(n.f,Ut(n.ventAt.x,n.ventAt.y+.08,n.ventAt.z),Ut(0,-1,0),.4);h.position.copy(f).add(Ut(0,.003,0)),Dp(h,Ut(0,-1,0));let d=[];for(let g of[-.04,0]){let y=gt(n.f,Ut(-.12,-.05,g-.09),Ut(0,-.7,-.7).normalize(),.4),E=new O(new he(.011,.011,.005,16),e.pin);E.position.copy(y),Dp(E,Ut(0,-.7,-.7).normalize()),d.push(E)}let p=Rb(e,t,n);Ab(p,n.sA,n.sB);let x=Pb(e,t);x.position.set(-.08,0,0),o.add(a,c,h,...d,p,x),u.visible&&o.add(u);let m=null;return n.fin&&(m=t(new O(Ib(n.fin.pts,.045,.036),e.fin),"tips"),o.add(m)),{group:o,head:a,tipGroup:p,driverGroup:x,stemGroup:new q,touch:c,micMat:u.material,micAt:n.micAt,tipBase:p.position.clone(),tipDir:n.sB.clone().sub(n.sA).normalize(),drvBase:x.position.x,fin:m}}var Bb={"google-pixel-buds-pro":{hw:.55,egg:.09,hd:.232,r:.37,rr:.14,H:.91,LH:.3,notch:!0,margin:.012,T:.022,bs:.93,pose:{x:.285,y:.12,z:-.02,rot:[["x",.55],["z",-.16],["y",-Math.PI/2+.25],["z",Math.PI/2]]},view:7},"google-pixel-buds-pro2":{hw:.57,egg:.04,hd:.232,r:.25,rr:.1,H:.9,LH:.3,notch:!0,margin:.012,T:.022,bs:.93,pose:{x:.285,y:.12,z:0,rot:[["x",.55],["z",-.14],["y",-Math.PI/2],["z",Math.PI/2]]},view:7}},cl=.006,Fp=-1,Fb=.03;function Op(i,e,t){let n=t==="R"?1:-1,s=new Pt;for(let[o,a]of i.pose.rot)s.multiply(new Pt().setFromAxisAngle(o==="x"?Ut(1,0,0):o==="y"?Ut(0,1,0):Ut(0,0,1),o==="x"?a:n*a));let r=Ut(n*i.pose.x,e-Fb+i.pose.y,i.pose.z);return{dir:n,pos:r,quat:s,matrix:new je().compose(r,s,Ut(n*i.bs,i.bs,i.bs))}}function Ob(i,e,t,n){let s=a=>{let c=Op(t,n,a).matrix.clone().invert().elements,[l,u,h,f,d,p,x,m,g,y,E,_,b,v,M]=c,S=b,R=v,T=M;return(C,I,A)=>{let w=l*C+d*I+g*A+S,P=u*C+p*I+y*A+R,H=h*C+x*I+E*A+T,N=Math.hypot(w,P,H);return N>.7?N-.66:e.cut(w,P,H)}},r=s("L"),o=s("R");return(a,c,l)=>Math.min(r(a,c,l),o(a,c,l))-t.margin}var Hp=(i,e,t,n,s,r,o=0)=>(a,c,l)=>{let u=1+o*(r-c)/e,f=Qu(a/u,c-r,i,e,n)*Math.min(1,u)+s,d=Math.abs(l)-t+s;return Math.min(Math.max(f,d),0)+Math.hypot(Math.max(f,0),Math.max(d,0))-s};function Gb(i,e){let t=Bb[i],{hw:n,hd:s,r,rr:o,H:a,LH:c,T:l}=t,u=a-c,h=.005,f=Hp(n,a/2,s,r,o,a/2,t.egg),d=Hp(n-l,a/2-l,s-l,Math.max(.03,r-l),Math.max(.02,o-l),a/2,t.egg),p=Ob(i,e,t,u),x=Et(0,u-h,s,.07,.012,.03,.009);return{C:t,HB:u,outer:f,base:(y,E,_)=>{let b=Z(f(y,E,_),E-(u-h),.02);return b=Z(b,-Math.max(p(y,E,_),f(y,E,_)+.03),.01),t.notch&&(b=Z(b,-x(y,E,_),.004)),b},lid:(y,E,_)=>Z(Z(f(y,E,_),u+h-E,.02),-d(y,E,_),.022)}}function zb(i,e,t,n){let s=Gb(i,e),{hw:r,hd:o,H:a}=s.C,c=s.HB,l=(v,M,S)=>s.outer(v,M,S)<-.027?1:0,u=.03,h=-u+Math.round((c-.06+u)/cl)*cl+1e-5,f=(v,M,S)=>s.outer(v,M,S)<-.027?1:M>h?2:0,d=Ne(`pixel-${i}-case2`,()=>De(s.base,[-r-u,-u,-o-u],[r+u,c+.02,o+u],cl,{classify:f})),p=Ne(`pixel-${i}-lid`,()=>De(s.lid,[-r-u,c-.02,-o-u],[r+u,a+.08,o+u],cl,{classify:l}).translate(0,-c,o)),x=new q;x.position.y=Fp;let m=n(new O(d,[t.case,t.well,t.collar]),"case"),g=n(new O(p,[t.caseLid,t.well]),"case");x.add(m);let y=new q;y.position.set(0,c,-o),y.add(g),y.rotation.x=-1.9,x.add(y);let E=new O(new he(.036,.036,.012,28).rotateX(Math.PI/2),t.inner);E.position.set(0,c*.55,-o+.002),E.userData.part="case",x.add(E);let _=new St({color:0,toneMapped:!1}),b=new O(new Ft(.012,14,10),_);return b.scale.z=.4,b.position.set(0,c-.075,o+.001),b.userData.part="case",x.add(b),{caseGroup:x,lidPivot:y,leds:[b],HB:c,D:o*2,C:s.C,caseMats:[m,g]}}function Xh(i="google-pixel-buds-pro",e){Up[i]||(i="google-pixel-buds-pro");let t=kh[i],n=Object.keys(t),s=t[e]||t[n[0]],r=Tb(i,s),o=Nb[i](),a={},c=new q;c.name=i;let l=(L,B)=>{L.userData.part=B,L.castShadow=!0;let G=Y=>{let ee=Y.clone();return Y.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(ee.onBeforeCompile=Y.onBeforeCompile,ee.customProgramCacheKey=Y.customProgramCacheKey),ee.userData=Y.userData,ee};L.material=Array.isArray(L.material)?L.material.map(G):G(L.material);for(let Y of[L.material].flat())(a[B]||=new Set).add(Y);return L},{caseGroup:u,lidPivot:h,leds:f,HB:d,D:p,C:x,caseMats:m}=zb(i,o,r,l);c.add(u);let g={},y={};for(let L of["L","R"]){let B=Op(x,d,L),G=new q,Y=new q,ee=Ub(L,r,l,o,i);ee.group.scale.set(B.dir*x.bs,x.bs,x.bs),Y.add(ee.group),Y.quaternion.copy(B.quat),G.add(Y),G.position.set(B.pos.x,Fp+B.pos.y,B.pos.z),y[L]=G.position.clone(),c.add(G),g[L]={...ee,sideGroup:G,mount:Y}}c.position.y=.1,c.scale.setScalar(1.15);let E=new j,_={},b=0,v=0,M=1,S=1,R="off",T=new j(16777215),C=0,I=0,A=0,w=(L,B,G)=>new V(L,B,G),P=[g.L.touch,g.R.touch],H=new Set([g.L.micMat,g.R.micMat]);function N(L){let B=t[L]||t[n[0]];F.finish=t[L]?L:n[0];for(let ee of a.touch||[])ee.color.setHex(B.body),ee.userData.alt&&ee.userData.alt.setHex(B.face);for(let ee of a.tips||[])ee.color&&ee.color.getHex()!==526346&&ee.color.setHex(B.tip);let[G,Y]=m;G.material[0].color.setHex(B.case),Y.material[0].color.setHex(B.lid),G.material[1].color.setHex(Wh(B)),Y.material[1].color.setHex(Wh(B)),G.material[2].color.setHex(B.inner??new j(B.case).multiplyScalar(.55).getHex())}let F={root:c,sides:g,parts:a,touchPanel:g.R.touch,touchPanels:P,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finishes:n,finish:n[0],finishLabels:Object.fromEntries(n.map(L=>[L,t[L].label])),setFinish:N,views:{home:{az:.45,polar:1.28,r:x.view},sound:{az:.45,polar:1.28,r:x.view},controls:{az:1.2,polar:1.32,r:x.view-1.4},device:{az:-.25,polar:1.12,r:x.view-.4},explode:{az:.6,polar:1.15,r:x.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>g.R.touch.localToWorld(w(0,.06,0)),mics:()=>g.L.head.localToWorld(g.L.micAt.clone()),tips:()=>g.R.tipGroup.localToWorld(w(-.22,0,0)),case:()=>u.localToWorld(w(.42,d*.6,p/2)),driver:()=>g.R.driverGroup.localToWorld(w(0,.09,0))},setExplode(L){v=L?1:0},toggleSwivel(){S=S?0:1},setExtend(){},setLed(L,B){R=L,B&&T.set(B)},setMicGlow(L){I=L?1:0},thump(L=1){A=Math.max(A,L)},ripple(L,B,G){(G||F.touchPanel).material.uniforms.uRipple.value.set(L.x,L.y,B)},swipe(L,B,G){F.touchPanel.material.uniforms.uSwipe.value.set(L,B,0,G)},get exploded(){return b},update(L,B,G){let Y=1-Math.pow(.0015,L);b+=(v-b)*Y*.9;let ee=Np(b);M+=(Math.max(S,ee)-M)*Y*.7,h.rotation.x=-1.9*Np(M);for(let te of["L","R"]){let ne=g[te],fe=te==="R"?1:-1,de=Math.sin(B*1.1+(fe>0?0:1.7))*.03*ee,Ue=y[te];ne.sideGroup.position.set(Ue.x+fe*.3*ee,Ue.y+.45*ee+de,Ue.z),ne.tipGroup.position.copy(ne.tipBase).addScaledVector(ne.tipDir,.22*ee),ne.driverGroup.visible=ee>.02,ne.driverGroup.position.x=ne.drvBase-.16*ee;let xt=1+A*.02;ne.group.scale.set(fe*xt*x.bs,xt*x.bs,xt*x.bs)}A*=Math.pow(.02,L);for(let[te,ne]of Object.entries(a)){_[te]=(_[te]||0)+((F.hover===te?1:0)-(_[te]||0))*Y,E.copy(F.accent).multiplyScalar(.13*_[te]);for(let fe of ne)fe.emissive&&!H.has(fe)&&fe.emissive.copy(E)}for(let te of P){let ne=te.material.uniforms;ne.uTime.value=B,ne.uColor.value.copy(F.accent),ne.uHoverAmt.value+=((F.hover==="touch"?1:0)-ne.uHoverAmt.value)*Y,ne.uEnabled.value+=((G.touchPanel?1:.15)-ne.uEnabled.value)*Y}C+=(I-C)*Y;let $=C*(.55+.45*Math.sin(B*5));for(let te of H)te.emissive.copy(F.accent).multiplyScalar($*1.2+.13*(_.mics||0));f.forEach(te=>{let ne=0;R==="connected"?ne=.9:R==="pairing"?ne=Math.sin(B*12)>0?1:0:R==="charging"&&(ne=.4+.6*(.5+.5*Math.sin(B*2))),te.material.color.copy(T).multiplyScalar(ne*3)})}};return c.traverse(L=>{L.isMesh&&L.userData.part&&F.pickables.push(L)}),F.pickables.push(...P.filter(L=>!F.pickables.includes(L))),F}var Np=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Vb=Wt(512,.7),ke=(i,e,t)=>new V(i,e,t);function kb(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new on(t);return n.colorSpace=Nt,n.anisotropy=4,n}var Wb=(i,e,t=9)=>kb(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),Gp={roughness:.2,clearcoat:1,clearcoatRoughness:.07},kp={"huawei-freebuds-pro":{body:{color:1447706,...Gp},face:{color:921361,roughness:.14,clearcoat:1,clearcoatRoughness:.05},case:{color:1579549,roughness:.24,clearcoat:.9,clearcoatRoughness:.1},caseLid:{color:1579549,roughness:.24,clearcoat:.9,clearcoatRoughness:.1},metal:9277591,tipColor:2039844,sleeve:2829360},"huawei-freebuds5":{body:{color:1776671,roughness:.16,clearcoat:1,clearcoatRoughness:.05,metalness:.12},face:{color:1250327,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:1776671,roughness:.2,clearcoat:.9,clearcoatRoughness:.08,metalness:.1},caseLid:{color:1776671,roughness:.2,clearcoat:.9,clearcoatRoughness:.08,metalness:.1},metal:10132900,tipColor:1316122,sleeve:2829360},"huawei-freebuds-i":{body:{color:1513499,...Gp},face:{color:987154,roughness:.16,clearcoat:1,clearcoatRoughness:.06},case:{color:1711135,roughness:.74,bump:.2},caseLid:{color:1711135,roughness:.74,bump:.2},metal:8224903,tipColor:2171431,sleeve:2829360},"huawei-freeclip":{body:{color:1513499,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},face:{color:987154,roughness:.16,clearcoat:1,clearcoatRoughness:.06},bridge:{color:1908258,roughness:.62,bump:.16},case:{color:1842721,roughness:.7,bump:.2},caseLid:{color:1842721,roughness:.7,bump:.2},metal:9080211,tipColor:2039844,sleeve:2829360}};function No(i){return new xe({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Vb:null,bumpScale:i.bump||0,sheen:i.clearcoat?0:.1,sheenColor:new j(5922408),sheenRoughness:.7})}function Xb(i){let e=kp[i];return{body:No(e.body),face:No(e.face),bridge:No(e.bridge||e.body),case:No(e.case),caseLid:No(e.caseLid),inner:new ge({color:526346,roughness:.85}),silicone:new xe({color:e.tipColor,roughness:.52,sheen:.25,sheenColor:new j(4869720)}),sleeve:new ge({color:e.sleeve,roughness:.5}),metal:new xe({color:e.metal,metalness:.9,roughness:.28,clearcoat:.4}),darkGrille:new ge({map:Wb("#2c2e32","#060607",7),roughness:.7}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}function Wp(i,e){let t=new q,n=e(new O(new he(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");n.position.x=-.04,t.add(n);let s=[];for(let c=0;c<=24;c++){let l=c/24;s.push(new re(.05+.055*Math.sin(Math.min(1,l*1.15)*Math.PI*.62),l*.14))}let r=e(new O(new ut(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.position.x=-.06,t.add(r);let o=new O(new he(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);o.position.x=-.185;let a=new O(new _t(.03,24).rotateY(-Math.PI/2),i.inner);return a.position.x=o.position.x-.02,t.add(o,a),t}function Xp(i,e,t){let n=new V().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(ke(-1,0,0),n)}function hl(i,e,t,n){let s=new O(Jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function dl(i,e,t,n=0,s=0){let r=new q;return r.quaternion.setFromUnitVectors(ke(1,0,0),t),r.position.copy(e).addScaledVector(t,.0015-n),s&&(i.rotation.x=s),r.add(i),r}function fl(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var ul=(i,e)=>(i.quaternion.setFromUnitVectors(ke(0,1,0),e),i),qb=(i,e,t,n,s=.004)=>(r,o,a)=>{let c=r-i.x,l=o-i.y,u=a-i.z,h=c*e.x+l*e.y+u*e.z,d=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s},Ss=(i,e,t)=>qe(i.x,i.y,i.z,e.x,e.y,e.z,t);function Yb(i,e,t,n=.04){let s=i.length,r=i.map((o,a)=>mn(o.x,o.y,o.z,e+(t-e)*(a/(s-1))));return(o,a,c)=>{let l=r[0](o,a,c);for(let u=1;u<s;u++)l=ye(l,r[u](o,a,c),n);return l}}function Zb(i,e,t,n){return(s,r,o)=>{let a=1e9;for(let u=1;u<i.length;u++){let h=i[u-1],f=i[u],d=f.x-h.x,p=f.y-h.y,x=s-h.x,m=r-h.y,g=Math.max(0,Math.min(1,(x*d+m*p)/(d*d+p*p)));a=Math.min(a,Math.hypot(x-d*g,m-p*g))}let c=a-(e-n),l=Math.abs(o)-(t-n);return Math.min(Math.max(c,l),0)+Math.hypot(Math.max(c,0),Math.max(l,0))-n}}var $b=(i,e,t,n,s,r)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*(a/r);return ke(i+t*Math.cos(c),e+t*Math.sin(c),0)}),pl=.0056;function Jb(){let i=(d,p,x)=>Z(tt(-.02,.06,0,.155,.165,.17)(d,p,x),d-.115,.06),e=ke(.04,-.15,.03),t=Et(e.x,e.y,e.z,.075,.15,.075,.04),n=ke(-.1,.03,.04),s=ke(-.2,0,.05),r=Ss(n,s,.05),o=(d,p,x)=>ye(ye(i(d,p,x),t(d,p,x),.06),r(d,p,x),.045),a=ke(e.x+.075+.02,0,e.z),c=Ss(ke(a.x,-.25,a.z),ke(a.x,-.08,a.z),.034),l=(d,p,x)=>Z(o(d,p,x),-c(d,p,x),.012),u=s.clone().sub(n).normalize(),h=Ss(s,s.clone().addScaledVector(u,.12),.085);return{f:l,cut:(d,p,x)=>Math.min(l(d,p,x),h(d,p,x)),sA:n,sB:s,dimAt:ke(e.x+.075-.003,-.165,e.z),micAt:ke(.04,-.3,.03),dimLen:.085,ventAt:ke(.113,.12,0),min:[-.34,-.42,-.3],max:[.2,.3,.3]}}function Kb(){let i=tt(0,.1,0,.16,.19,.2),e=Yb([ke(0,.05,.02),ke(.005,-.04,.045),ke(.012,-.13,.07),ke(.02,-.21,.085),ke(.025,-.28,.09)],.12,.034,.05),t=(a,c,l)=>{let u=ye(i(a,c,l),e(a,c,l),.09);return u=Z(u,a-.125,.07),u=Z(u,-a-.1,.05),u},n=ke(-.1,.1,.03),s=ke(-1,0,0),r=qb(n,s,.075,.01),o=(a,c,l)=>Z(t(a,c,l),-r(a,c,l),.005);return{f:o,cut:o,G:n,gDir:s,micAt:ke(.03,-.27,.095),min:[-.26,-.4,-.3],max:[.2,.34,.32]}}function jb(){let i=(p,x,m)=>Z(tt(-.02,.05,0,.17,.17,.185)(p,x,m),p-.12,.08),e=ke(.02,-.03,.03),t=ke(.03,-.17,.05),n=Ss(e,t,.075),s=ke(-.1,.03,.04),r=ke(-.2,0,.05),o=Ss(s,r,.052),a=(p,x,m)=>ye(ye(i(p,x,m),n(p,x,m),.08),o(p,x,m),.05),c=ke(.1,-.09,.045),l=Ss(ke(c.x,-.13,c.z),ke(c.x,-.05,c.z),.026),u=(p,x,m)=>Z(a(p,x,m),-l(p,x,m),.01),h=r.clone().sub(s).normalize(),f=Ss(r,r.clone().addScaledVector(h,.12),.085);return{f:u,cut:(p,x,m)=>Math.min(u(p,x,m),f(p,x,m)),sA:s,sB:r,dimAt:ke(.09,-.09,.045),micAt:ke(.03,-.25,.05),ventAt:ke(.117,.14,.03),min:[-.32,-.38,-.3],max:[.2,.3,.3]}}var qp={ballC:ke(.135,0,0),ballR:.11,beanC:ke(-.135,0,0),beanRx:.13,beanRy:.14,beanRz:.138};function Qb(){let{ballC:i,ballR:e,beanC:t,beanRx:n,beanRy:s,beanRz:r}=qp,o=(x,m,g)=>Z(tt(i.x,i.y,i.z,e,e,e)(x,m,g),i.x-.092-x,.04),a=tt(t.x,t.y,t.z,n,s,r),c=i.x-.012,l=t.x+.025,u=(c+l)/2,h=(c-l)/2,f=.2,d=[ke(c,.04,0),...$b(u,f,h,0,Math.PI,32).map(x=>ke(x.x,x.y,0)),ke(l,.04,0)],p=Zb(d,.027,.032,.025);return{ballF:o,beanF:a,bridge:p,bridgePts:d,top:f+h+.027}}function eS(){let{ballF:i,beanF:e,bridge:t,bridgePts:n,top:s}=Qb(),r=(o,a,c)=>ye(ye(i(o,a,c),e(o,a,c),.03),t(o,a,c),.02);return{f:r,cut:r,ballF:i,beanF:e,bridge:t,bridgePts:n,top:s,...qp,micAt:ke(-.135,-.04,.136),min:[-.3,-.2,-.18],max:[.3,.4,.18]}}var tS={"huawei-freebuds-pro":Jb,"huawei-freebuds5":Kb,"huawei-freebuds-i":jb,"huawei-freeclip":eS};function dr(i,e=.011){let t=i.inner.clone();return t.emissive=new j(0),new O(new he(e,e,.004,18),t)}function nS(i,e,t,n,s){let r=Ne(`huawei-${s}-bud`,()=>De(n.f,n.min,n.max,pl)),o=new q,a=t(new O(r,e.body),"touch"),c=hl(.03,n.dimLen,0,i),l=dl(c,ke(n.dimAt.x-.003,n.dimAt.y,n.dimAt.z),ke(1,0,0),0),u=t(new O(new kt(.056,.006,10,40).rotateY(Math.PI/2),e.metal),"tips"),h=n.sB.clone().sub(n.sA).normalize();u.position.copy(n.sA).addScaledVector(h,.07),u.quaternion.setFromUnitVectors(ke(1,0,0),h);let f=dr(e,.012);f.position.copy(n.micAt),f.position.y+=.002,t(f,"mics");let d=dr(e,.0075);d.rotation.z=Math.PI/2,d.position.copy(n.ventAt),t(d,"mics");let p=Wp(e,t);Xp(p,n.sA,n.sB),p.scale.setScalar(.75);let x=fl(e,t);return x.position.set(-.08,.04,0),o.add(a,l,u,f,d,p,x),{group:o,head:a,tipGroup:p,driverGroup:x,stemGroup:new q,touch:c,micMat:f.material,micAt:n.micAt,tipBase:p.position.x,drvBase:x.position.x}}function iS(i,e,t,n,s){let r=Ne(`huawei-${s}-bud`,()=>De(n.f,n.min,n.max,pl)),o=new q,a=t(new O(r,e.body),"touch"),c=hl(.09,.12,0,i),l=gt(n.f,ke(0,.1,0),ke(1,0,0),.4),u=dl(c,l,ke(1,0,0),0),h=new q,f=t(ul(new O(new he(.07,.07,.006,40),e.darkGrille),n.gDir),"tips");f.position.set(0,0,0);let d=t(ul(new O(new kt(.073,.005,10,48).rotateX(Math.PI/2),e.metal),n.gDir),"tips");h.add(f,d),h.position.copy(n.G).addScaledVector(n.gDir,-.004);let p=dr(e,.01);p.rotation.z=Math.PI/2,p.position.set(n.micAt.x+0,n.micAt.y,n.micAt.z),p.quaternion.setFromUnitVectors(ke(0,1,0),ke(.2,-.95,.2).normalize()),p.position.copy(n.micAt),t(p,"mics");let x=fl(e,t);return x.position.set(-.04,.1,.03),o.add(a,u,h,p,x),{group:o,head:a,tipGroup:h,driverGroup:x,stemGroup:new q,touch:c,micMat:p.material,micAt:n.micAt,tipBase:h.position.x,drvBase:x.position.x}}function sS(i,e,t,n,s){let r=Ne(`huawei-${s}-bud`,()=>De(n.f,n.min,n.max,pl)),o=new q,a=t(new O(r,e.body),"touch"),c=hl(.026,.075,0,i),l=dl(c,ke(n.dimAt.x-.004,n.dimAt.y,n.dimAt.z),ke(1,0,0),0),u=dr(e,.011);u.position.copy(n.micAt),u.position.y+=.003,t(u,"mics");let h=dr(e,.007);h.rotation.z=Math.PI/2,h.position.copy(n.ventAt),t(h,"mics");let f=Wp(e,t);Xp(f,n.sA,n.sB),f.scale.setScalar(.75);let d=fl(e,t);return d.position.set(-.08,.04,0),o.add(a,l,u,h,f,d),{group:o,head:a,tipGroup:f,driverGroup:d,stemGroup:new q,touch:c,micMat:u.material,micAt:n.micAt,tipBase:f.position.x,drvBase:d.position.x}}function rS(i,e,t,n,s){let r=(E,_,b)=>n.bridge(E,_,b)<Math.min(n.ballF(E,_,b),n.beanF(E,_,b))-.004?1:0,o=Ne(`huawei-${s}-bud`,()=>De(n.f,n.min,n.max,pl,{classify:r})),a=new q,c=t(new O(o,[e.body,e.bridge]),"touch"),l=hl(.07,.07,0,i),u=gt(n.f,ke(n.ballC.x,n.ballC.y,n.ballC.z),ke(1,0,0),.4),h=dl(l,u,ke(1,0,0),.004),f=new q,d=gt(n.f,ke(n.ballC.x,n.ballC.y,n.ballC.z),ke(-1,0,0),.4),p=t(ul(new O(new he(.05,.05,.006,36),e.darkGrille),ke(1,0,0)),"tips"),x=t(ul(new O(new kt(.052,.005,10,40).rotateX(Math.PI/2),e.metal),ke(1,0,0)),"tips");f.add(p,x),f.position.copy(d);let m=dr(e,.008);m.position.copy(n.micAt),m.quaternion.setFromUnitVectors(ke(0,1,0),ke(0,0,1)),t(m,"mics");let g=[];for(let E of[-.03,.03]){let _=t(new O(new he(.014,.014,.006,20),e.metal),"tips"),b=-n.beanRy*Math.sqrt(Math.max(0,1-(E/n.beanRx)**2))+.002;_.position.set(n.beanC.x+E,b,0),g.push(_)}let y=fl(e,t);return y.position.set(n.ballC.x-.05,n.ballC.y,0),a.add(c,h,f,m,y,...g),{group:a,head:c,tipGroup:f,driverGroup:y,stemGroup:new q,touch:l,micMat:m.material,micAt:n.micAt,tipBase:f.position.x,drvBase:y.position.x}}var oS={"huawei-freebuds-pro":nS,"huawei-freebuds5":iS,"huawei-freebuds-i":sS,"huawei-freeclip":rS},aS={"huawei-freebuds-pro":{hw:.599,hd:.223,r:.223,rr:.17,H:.853,LH:.34,dome:.03,notch:!0,led:"dot",margin:.016,button:!0,pose:{x:.18,y:-.03,z:0,face:[-.93,-.25,.12],down:[0,-1,.1]},view:7.2},"huawei-freebuds5":{hw:.62,hd:.33,r:.33,rr:.3,H:1,LH:.36,dome:.09,notch:!0,led:"dot",margin:.016,button:!1,pose:{x:.27,y:.14,z:0,face:[.45,.3,.84],down:[0,-.9,.3]},view:7.4},"huawei-freebuds-i":{hw:.562,hd:.245,r:.245,rr:.225,H:.876,LH:.3,dome:.05,notch:!0,led:"dot",margin:.016,button:!0,pose:{x:.15,y:.02,z:0,face:[-.93,-.15,.12],down:[0,-1,.1]},view:7},"huawei-freeclip":{hw:.543,hd:.249,r:.249,rr:.235,H:.945,LH:.4,dome:.03,notch:!0,led:"dot",margin:.014,button:!1,pose:{x:.255,y:.02,z:0,face:[1,0,0],down:[0,-1,0]},view:7.2}},zp=.0078,Yp=-1,Zp=.03;function cS(i,e){let t=ke(...i.pose.face).normalize(),s=ke(...i.pose.down).clone().negate();s.addScaledVector(t,-s.dot(t)).normalize();let r=new V().crossVectors(t,s),o=new je().makeBasis(t,s,r);if(e<0){let a=new je().makeScale(-1,1,1);o.premultiply(a).multiply(a)}return new Pt().setFromRotationMatrix(o)}function $p(i,e,t){let n=t==="R"?1:-1,s=ke(n*i.pose.x,e-Zp+i.pose.y,i.pose.z),r=cS(i,n);return{dir:n,pos:s,quat:r,matrix:new je().compose(s,r,ke(n,1,1))}}function lS(i,e,t,n){let s=a=>{let c=$p(t,n,a).matrix.clone().invert().elements,[l,u,h,,f,d,p,,x,m,g,,y,E,_]=c;return(b,v,M)=>{let S=l*b+f*v+x*M+y,R=u*b+d*v+m*M+E,T=h*b+p*v+g*M+_,C=Math.hypot(S,R,T);return C>.7?C-.66:e.cut(S,R,T)}},r=s("L"),o=s("R");return(a,c,l)=>Math.min(r(a,c,l),o(a,c,l))-t.margin}function uS(i,e){let t=aS[i],{hw:n,hd:s,r,rr:o,H:a,LH:c,dome:l}=t,u=a-c,h=.036,f=.005,d=it(n,s,r,0,a,o),p=(b,v,M)=>d(b,v,M)-(l?l*Math.max(0,Math.min(1,(v-u)/c))*Math.max(0,1-(b/n)**2):0),x=it(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=it(n-h,s-h,Math.max(.03,r-h),u-Zp,u+.2,.01),g=lS(i,e,t,u),y=Et(0,u-f,s,.075,.011,.03,.009);return{C:t,HB:u,outer:p,base:(b,v,M)=>{let S=Z(p(b,v,M),v-(u-f),.022);return S=Z(S,-m(b,v,M),.022),S=Z(S,-Math.max(g(b,v,M),p(b,v,M)+.045),.012),t.notch&&(S=Z(S,-y(b,v,M),.004)),S},lid:(b,v,M)=>Z(Z(p(b,v,M),u+f-v,.024),-x(b,v,M),.026)}}function hS(i,e,t,n){let s=uS(i,e),{hw:r,hd:o,H:a}=s.C,c=s.HB,l=(E,_,b)=>s.outer(E,_,b)<-.027?1:0,u=.03,h=Ne(`huawei-${i}-case`,()=>De(s.base,[-r-u,-u,-o-u],[r+u,c+.02,o+u],zp,{classify:l})),f=Ne(`huawei-${i}-lid`,()=>De(s.lid,[-r-u,c-.02,-o-u],[r+u,a+s.C.dome+.05,o+u],zp,{classify:l}).translate(0,-c,o)),d=new q;d.position.y=Yp;let p=n(new O(h,[t.case,t.inner]),"case"),x=n(new O(f,[t.caseLid,t.inner]),"case");d.add(p);let m=new q;m.position.set(0,c,-o),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new St({color:0,toneMapped:!1}),y=new O(new Ft(.011,14,10),g);if(y.scale.z=.4,y.position.set(0,c*.62,o+.001),y.userData.part="case",d.add(y),s.C.button){let E=new O(new he(.016,.016,.01,20).rotateZ(Math.PI/2),t.metal.clone());E.position.set(r-.002,c*.4,0),E.userData.part="case",d.add(E)}return{caseGroup:d,lidPivot:m,leds:[y],HB:c,D:o*2,C:s.C}}function Uo(i="huawei-freebuds-pro"){kp[i]||(i="huawei-freebuds-pro");let e=Xb(i),t=tS[i](),n={},s=new q;s.name=i;let r=(w,P)=>{w.userData.part=P,w.castShadow=!0;let H=N=>{let F=N.clone();return N.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(F.onBeforeCompile=N.onBeforeCompile,F.customProgramCacheKey=N.customProgramCacheKey),F};w.material=Array.isArray(w.material)?w.material.map(H):H(w.material);for(let N of[w.material].flat())(n[P]||=new Set).add(N);return w},{caseGroup:o,lidPivot:a,leds:c,HB:l,D:u,C:h}=hS(i,t,e,r);s.add(o);let f={},d={};for(let w of["L","R"]){let P=$p(h,l,w),H=new q,N=new q,F=oS[i](w,e,r,t,i);F.group.scale.x=P.dir,N.add(F.group),N.quaternion.copy(P.quat),H.add(N),H.position.set(P.pos.x,Yp+P.pos.y,P.pos.z),d[w]=H.position.clone(),s.add(H),f[w]={...F,sideGroup:H,mount:N}}s.position.y=.1,s.scale.setScalar(1.15);let p=i==="huawei-freeclip"||i==="huawei-freebuds5"?.3:.12,x=new j,m={},g=0,y=0,E=1,_=1,b="off",v=new j(16777215),M=0,S=0,R=0,T=(w,P,H)=>new V(w,P,H),C=[f.L.touch,f.R.touch],I=new Set([f.L.micMat,f.R.micMat]),A={root:s,sides:f,parts:n,touchPanel:f.R.touch,touchPanels:C,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>f.R.touch.localToWorld(T(0,.06,0)),mics:()=>f.L.head.localToWorld(f.L.micAt.clone()),tips:()=>f.R.tipGroup.localToWorld(T(-.22,0,0)),case:()=>o.localToWorld(T(.42,l*.6,u/2)),driver:()=>f.R.driverGroup.localToWorld(T(0,.09,0))},setExplode(w){y=w?1:0},toggleSwivel(){_=_?0:1},setExtend(){},setLed(w,P){b=w,P&&v.set(P)},setMicGlow(w){S=w?1:0},thump(w=1){R=Math.max(R,w)},ripple(w,P,H){(H||A.touchPanel).material.uniforms.uRipple.value.set(w.x,w.y,P)},swipe(w,P,H){A.touchPanel.material.uniforms.uSwipe.value.set(w,P,0,H)},get exploded(){return g},update(w,P,H){let N=1-Math.pow(.0015,w);g+=(y-g)*N*.9;let F=Vp(g);E+=(Math.max(_,F)-E)*N*.7,a.rotation.x=-1.9*Vp(E);for(let B of["L","R"]){let G=f[B],Y=B==="R"?1:-1,ee=Math.sin(P*1.1+(Y>0?0:1.7))*.03*F,$=d[B];G.sideGroup.position.set($.x+Y*.3*F,$.y+.45*F+ee,$.z),G.tipGroup.position.x=G.tipBase-p*F,G.driverGroup.visible=F>.02,G.driverGroup.position.x=G.drvBase-.16*F;let te=1+R*.02;G.group.scale.set(Y*te,te,te)}R*=Math.pow(.02,w);for(let[B,G]of Object.entries(n)){m[B]=(m[B]||0)+((A.hover===B?1:0)-(m[B]||0))*N,x.copy(A.accent).multiplyScalar(.13*m[B]);for(let Y of G)Y.emissive&&!I.has(Y)&&Y.emissive.copy(x)}for(let B of C){let G=B.material.uniforms;G.uTime.value=P,G.uColor.value.copy(A.accent),G.uHoverAmt.value+=((A.hover==="touch"?1:0)-G.uHoverAmt.value)*N,G.uEnabled.value+=((H.touchPanel?1:.15)-G.uEnabled.value)*N}M+=(S-M)*N;let L=M*(.55+.45*Math.sin(P*5));for(let B of I)B.emissive.copy(A.accent).multiplyScalar(L*1.2+.13*(m.mics||0));c.forEach(B=>{let G=0;b==="connected"?G=.9:b==="pairing"?G=Math.sin(P*12)>0?1:0:b==="charging"&&(G=.4+.6*(.5+.5*Math.sin(P*2))),B.material.color.copy(v).multiplyScalar(G*3)})}};return s.traverse(w=>{w.isMesh&&w.userData.part&&A.pickables.push(w)}),A.pickables.push(...C.filter(w=>!A.pickables.includes(w))),A}var Vp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Qp=Wt(512,.7),It=(i,e,t)=>new V(i,e,t),qh=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function em(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new on(t);return n.colorSpace=Nt,n.anisotropy=4,n}var dS=(i,e,t=9)=>em(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),fS=()=>em(128,(i,e)=>{i.fillStyle="#26272b",i.fillRect(0,0,e,e),i.strokeStyle="#1b1c1f",i.lineWidth=1.4;for(let t=6;t<e/2;t+=7)i.beginPath(),i.arc(e/2,e/2,t,0,Math.PI*2),i.stroke()}),pS={color:12946274,metalness:.9,roughness:.3},tm={"sony-wfxm3":{body:{color:1710878,roughness:.6,bump:.12},face:{color:855568,roughness:.22,clearcoat:.9,clearcoatRoughness:.1},case:{color:1776671,roughness:.66,bump:.2},caseLid:{color:7031350,roughness:.4,metalness:.75},tip:"silicone",sleeve:2829360,tipColor:1908257},"sony-linkbuds-ring":{body:{color:2895153,roughness:.78,bump:.22},face:{color:2895153,roughness:.78,bump:.22},case:{color:3158325,roughness:.78,bump:.24},tip:"support",tipColor:2303015},"sony-linkbuds-open":{body:{color:2434602,roughness:.72,bump:.18},face:{color:2434602,roughness:.72,bump:.18},case:{color:2763567,roughness:.74,bump:.22},tip:"support",tipColor:2039843},"sony-linkbuds-fit":{body:{color:1908257,roughness:.74,bump:.16},face:{color:1908257,roughness:.74,bump:.16},case:{color:2105636,roughness:.8,bump:.2},caseLid:{color:1250327,roughness:.3,clearcoat:.7,clearcoatRoughness:.22},tip:"silicone",sleeve:2829360,tipColor:2303016},"sony-wfc700n":{body:{color:1842464,roughness:.7,bump:.18},face:{color:1842464,roughness:.7,bump:.18},case:{color:1908257,roughness:.82,bump:.34},tip:"silicone",sleeve:2829360,tipColor:2237223}};function fr(i){return new xe({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Qp:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new j(5922408),sheenRoughness:.7})}function mS(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function gS(i){let e=tm[i];return{body:fr(e.body),face:fr(e.face),shell:mS(fr(e.body),e.face),case:fr(e.case),caseLid:e.caseLid?fr(e.caseLid):fr(e.case),inner:new ge({color:526346,roughness:.85}),silicone:new xe({color:e.tipColor,roughness:.52,sheen:.25,sheenColor:new j(4869720)}),support:new ge({color:e.tipColor,roughness:.78}),sleeve:new ge({color:e.sleeve||2829360,roughness:.5}),copper:new xe({...pS}),darkGrille:new ge({map:dS("#2c2e32","#060607",7),roughness:.7}),button:new ge({map:fS(),roughness:.62,bumpMap:Qp,bumpScale:.1}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1})}}function Yh(i,e){let t=new q,n=e(new O(new he(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");n.position.x=-.04,t.add(n);let s=[];for(let c=0;c<=24;c++){let l=c/24;s.push(new re(.05+.055*Math.sin(Math.min(1,l*1.15)*Math.PI*.62),l*.14))}let r=e(new O(new ut(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.position.x=-.06,t.add(r);let o=new O(new he(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);o.position.x=-.185;let a=new O(new _t(.03,24).rotateY(-Math.PI/2),i.inner);return a.position.x=o.position.x-.02,t.add(o,a),t}function Zh(i,e,t){let n=new V().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(It(-1,0,0),n)}function gl(i,e,t,n){let s=new O(Jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function nm(i,e,t,n=0){let s=new q;return s.quaternion.setFromUnitVectors(It(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-n),s.add(i),s}function xl(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var xS=(i,e)=>(i.quaternion.setFromUnitVectors(It(0,1,0),e),i),yS=(i,e,t,n,s=.004)=>(r,o,a)=>{let c=r-i.x,l=o-i.y,u=a-i.z,h=c*e.x+l*e.y+u*e.z,d=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s},Jp=(i,e,t,n,s,r)=>(o,a,c)=>{let l=Math.hypot(a-e,c-t)-n;return(Math.hypot(l/s,(o-i)/r)-1)*Math.min(s,r)};function im(i,e,t,n=!1,s=64){let r=new Cn(i.map(o=>It(...o)),n,"centripetal");return new O(new Zn(r,s,e,14,n),t)}var Yi=(i,e,t)=>qe(i.x,i.y,i.z,e.x,e.y,e.z,t),Bo=.0058,MS=(i,e,t,n,s=0)=>(r,o,a)=>{let l=(Math.hypot(o/e,(a-s)/t)-1)*Math.min(e,t)+n,u=Math.abs(r)-i+n;return Math.min(Math.max(l,u),0)+Math.hypot(Math.max(l,0),Math.max(u,0))-n};function _S(){let t=MS(.1,.165,.25,.05,-.02),n=tt(-.11,-.02,-.04,.15,.15,.23),s=tt(-.1,-.07,.17,.11,.1,.11),r=It(-.13,-.075,.17),o=It(-.245,-.095,.2),a=Yi(r,o,.052),c=(f,d,p)=>ye(ye(ye(t(f,d,p),n(f,d,p),.07),s(f,d,p),.05),a(f,d,p),.05),l=o.clone().sub(r).normalize(),u=Yi(o,o.clone().addScaledVector(l,.15),.1);return{f:c,cut:(f,d,p)=>Math.min(c(f,d,p),u(f,d,p)),D:.1,CZ:-.02,padR:.15,sA:r,sB:o,micAt:It(.1,.03,-.2),min:[-.34,-.3,-.36],max:[.16,.26,.38]}}function sm(i){let e=Jp(i.rc.x,i.rc.y,i.rc.z,i.R,i.a,i.b),t=tt(i.bulb[0],i.bulb[1],i.bulb[2],i.bulb[3],i.bulb[4],i.bulb[5]),n=(o,a,c)=>ye(e(o,a,c),t(o,a,c),i.blend),s=Jp(i.rc.x+i.loopDx,i.rc.y,i.rc.z,i.R+i.a-.005,.04,.045);return{f:n,cut:(o,a,c)=>Math.min(n(o,a,c),s(o,a,c)),...i}}var ES={rc:It(-.03,-.06,.075),R:.118,a:.062,b:.072,bulb:[.03,.125,-.095,.135,.15,.125],blend:.05,loopDx:-.045};function vS(){return{...sm(ES),micAt:It(.15,.2,-.1),min:[-.2,-.3,-.32],max:[.22,.34,.3]}}var ml={rc:It(-.05,-.1,.1),R:.098,a:.05,b:.062,bulb:[.03,.06,-.05,.115,.2,.115],blend:.05,loopDx:-.04},rm=i=>[[i[0]-.02,i[1]+.1,i[2]-.07],[i[0]-.05,i[1]+.2,i[2]-.12],[i[0]-.09,i[1]+.3,i[2]-.05],[i[0]-.1,i[1]+.33,i[2]+.07],[i[0]-.07,i[1]+.27,i[2]+.17]];function bS(){let i=sm(ml),e=rm(ml.bulb).map(c=>It(...c)),t=e.slice(1).map((c,l)=>Yi(e[l],c,.034)),n=i.cut;i.cut=(c,l,u)=>{let h=n(c,l,u);for(let f of t)h=Math.min(h,f(c,l,u));return h};let s=tt(...ml.bulb),r=ml.bulb,o=tt(r[0],r[1],r[2],r[3]+.016,r[4]+.016,r[5]+.016);return{...i,sleeve:(c,l,u)=>Z(Z(o(c,l,u),l-(r[1]-.02),.012),-s(c,l,u),.002),micAt:It(.13,.2,-.05),min:[-.2,-.3,-.26],max:[.2,.36,.26]}}function SS(){let e=It(1,.04,0).normalize(),t=tt(0,.02,-.01,.2,.2,.21),n=tt(-.09,.03,-.04,.15,.16,.16),s=It(-.08,-.08,.1),r=tt(s.x,s.y,s.z,.13,.12,.14),o=It(-.13,-.085,.11),a=It(-.238,-.09,.132),c=Yi(o,a,.05),l=(E,_,b)=>{let v=ye(t(E,_,b),n(E,_,b),.06);return v=ye(v,r(E,_,b),.04),v=ye(v,c(E,_,b),.045),Z(v,E*e.x+_*e.y+b*e.z-.135,.03)},u=It(.35,0,.94).normalize(),h=gt(l,s.clone(),u,.3),f=yS(h,u,.042,.009),d=(E,_,b)=>Z(l(E,_,b),-f(E,_,b),.005),p=a.clone().sub(o).normalize(),x=Yi(a,a.clone().addScaledVector(p,.14),.1),m=[];for(let E=0;E<=12;E++){let _=E/12,b=-.45+_*2.75,v=.2+.06*Math.sin(Math.PI*_)**1.2;m.push([-.075,.02+v*Math.cos(b),-.015-v*Math.sin(b)])}let g=[];for(let E=1;E<m.length;E++)g.push(Yi(It(...m[E-1]),It(...m[E]),.036));return{f:d,cut:(E,_,b)=>{let v=Math.min(d(E,_,b),x(E,_,b));for(let M of g)v=Math.min(v,M(E,_,b));return v},D:.135,n:e,G:h,gDir:u,sA:o,sB:a,wingPts:m,micAt:It(.135-.01,.12,-.08),min:[-.3,-.26,-.28],max:[.2,.28,.28]}}function wS(){let e=tt(0,0,0,.19,.2,.22),t=tt(-.09,.015,-.03,.15,.16,.17),n=It(-.1,-.05,.08),s=It(-.212,-.07,.118),r=Yi(n,s,.05),o=.124,a=.014,c=It(.07,.19,-.04),l=qe(c.x-.02,c.y,c.z,c.x+.02,c.y,c.z,.0065),u=(y,E,_)=>{let b=ye(ye(e(y,E,_),t(y,E,_),.07),r(y,E,_),.05);return b=Z(b,y-.108,.03),b},h=o+.016,f=(y,E,_)=>{let b=Math.hypot(E,_),v=Math.abs(b-h)-.005,M=Math.abs(y-.108)-.012;return Math.max(v,M)},d=(y,E,_)=>{let v=Math.hypot(E,_)-o+.012,M=Math.abs(y-(.108+a/2-.004))-(a/2+.004)+.012;return Math.min(Math.max(v,M),0)+Math.hypot(Math.max(v,0),Math.max(M,0))-.012},p=(y,E,_)=>{let b=Z(u(y,E,_),-f(y,E,_),.004);return b=Z(b,-l(y,E,_),.004),ye(b,d(y,E,_),.004)},x=s.clone().sub(n).normalize(),m=Yi(s,s.clone().addScaledVector(x,.14),.1);return{f:p,cut:(y,E,_)=>Math.min(p(y,E,_),m(y,E,_)),D:.108,BR:o,BH:a,sA:n,sB:s,slotAt:c,micAt:c.clone(),min:[-.3,-.26,-.28],max:[.16,.26,.28]}}var TS={"sony-wfxm3":_S,"sony-linkbuds-ring":vS,"sony-linkbuds-open":bS,"sony-linkbuds-fit":SS,"sony-wfc700n":wS};function RS(i,e,t,n,s){let r=Ne(`sonymore-${s}-bud`,()=>De(n.f,n.min,n.max,Bo,{mix:(p,x,m,g)=>qh(.9,.97,g)*qh(n.D-.012,n.D-.004,p)*qh(n.padR+.004,n.padR-.008,Math.hypot(x,m-n.CZ))})),o=new q,a=t(new O(r,e.shell),"mics"),c=e.copper.clone();c.emissive=new j(0);let l=t(new O(new kt(.026,.0075,12,48).rotateY(Math.PI/2),c),"mics");l.position.set(n.D,n.micAt.y,n.micAt.z);let u=new O(new he(.019,.019,.004,28).rotateZ(Math.PI/2),e.inner);u.position.set(n.D,n.micAt.y,n.micAt.z);let h=gl(n.padR,n.padR,0,i);h.position.set(n.D+.0015,0,n.CZ);let f=Yh(e,t);Zh(f,n.sA,n.sB);let d=xl(e,t);return d.position.set(-.08,0,0),o.add(a,l,u,h,f,d),{group:o,head:a,tipGroup:f,driverGroup:d,stemGroup:new q,touch:h,micMat:l.material,micAt:n.micAt,tipBase:f.position.x,drvBase:d.position.x}}function om(i,e,t,n,s,r){let o=Ne(`sonymore-${s}-bud`,()=>De(n.f,n.min,n.max,Bo)),a=new q,c=t(new O(o,e.body),"touch"),l=n.bulb,u=gt(n.f,It(l[0],l[1],l[2]),It(1,.12,0).normalize(),.4),h=gl(.075,.095,0,i),f=nm(h,u,It(1,.12,0).normalize(),.012),d=e.darkGrille.clone();d.emissive=new j(0);let p=[];for(let g of[-.06,.05]){let y=t(new O(new he(.014,.014,.004,20).rotateZ(Math.PI/2),d),"mics"),E=gt(n.f,It(l[0],l[1]+.09,l[2]+g),It(.4,.9,0).normalize(),.4);y.position.copy(E),y.quaternion.setFromUnitVectors(It(1,0,0),It(.4,.9,0).normalize()),p.push(y)}let x=xl(e,t);x.position.set(n.rc.x-.03,n.rc.y,n.rc.z);let m=r.support(e,t);return a.add(c,f,...p,m,x),{group:a,head:c,tipGroup:m,driverGroup:x,stemGroup:new q,touch:h,micMat:p[0].material,micAt:n.micAt,tipBase:m.position.x,drvBase:x.position.x}}function AS(i,e,t,n,s){return om(i,e,t,n,s,{support(r,o){let a=new q,c=o(new O(new kt(n.R+n.a-.012,.03,18,96).rotateY(Math.PI/2),r.support),"tips");return c.position.set(n.rc.x+n.loopDx,n.rc.y,n.rc.z),a.add(c),a}})}function CS(i,e,t,n,s){return om(i,e,t,n,s,{support(o,a){let c=new q,l=Ne(`sonymore-${s}-sleeve`,()=>De(n.sleeve,[-.2,-.26,-.24],[.2,.14,.2],Bo));c.add(a(new O(l,o.support),"tips"));let u=n.bulb,h=a(im(rm(u),.026,o.support,!1,48),"tips");return c.add(h),c}})}function PS(i,e,t,n,s){let r=Ne(`sonymore-${s}-bud`,()=>De(n.f,n.min,n.max,Bo)),o=new q,a=t(new O(r,e.body),"touch"),c=gl(.13,.13,0,i),l=nm(c,It(n.D,0,-.01),n.n);l.position.x-=.0012;let u=e.darkGrille.clone();u.emissive=new j(0);let h=t(xS(new O(new he(.04,.04,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=t(new O(new he(.0085,.0085,.004,16).rotateZ(Math.PI/2),e.inner),"mics");f.position.set(n.D-.003,.12,-.08);let d=Yh(e,t);Zh(d,n.sA,n.sB);let p=t(im(n.wingPts,.024,e.support,!1,120),"tips"),x=xl(e,t);return x.position.set(-.08,0,0),o.add(a,l,h,f,p,d,x),{group:o,head:a,tipGroup:d,driverGroup:x,stemGroup:new q,touch:c,micMat:h.material,micAt:n.micAt,tipBase:d.position.x,drvBase:x.position.x}}function IS(i,e,t,n,s){let r=Ne(`sonymore-${s}-bud`,()=>De(n.f,n.min,n.max,Bo)),o=new q,a=t(new O(r,e.body),"touch"),c=n.D+n.BH-.002,l=t(new O(new he(n.BR-.012,n.BR-.012,.003,64).rotateZ(-Math.PI/2),e.button),"touch");l.position.x=c;let u=gl(n.BR-.012,n.BR-.012,0,i);u.position.x=c+.002;let h=e.inner.clone();h.emissive=new j(0);let f=t(new O(new Dt(.0055,.034,4,10).rotateZ(Math.PI/2),h),"mics");f.position.copy(n.slotAt).add(It(0,.004,0));let d=Yh(e,t);Zh(d,n.sA,n.sB);let p=xl(e,t);return p.position.set(-.08,0,0),o.add(a,l,u,f,d,p),{group:o,head:a,tipGroup:d,driverGroup:p,stemGroup:new q,touch:u,micMat:f.material,micAt:n.micAt,tipBase:d.position.x,drvBase:p.position.x}}var LS={"sony-wfxm3":RS,"sony-linkbuds-ring":AS,"sony-linkbuds-open":CS,"sony-linkbuds-fit":PS,"sony-wfc700n":IS},DS={"sony-wfxm3":{hw:.84,hd:.52,r:.46,rr:.3,H:.86,LH:.3,dome:.03,notch:!1,usb:!0,led:"dot",margin:.016,pose:{x:.36,y:.07,z:0,rot:[0,0,Math.PI/2+.3]},view:7.4},"sony-linkbuds-ring":{hw:.64,hd:.44,r:.42,rr:.16,H:.64,LH:.24,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.29,y:.08,z:-.02,rot:[0,0,Math.PI/2]},view:6.4},"sony-linkbuds-open":{hw:.58,hd:.4,r:.38,rr:.15,H:.6,LH:.22,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.26,y:.07,z:-.02,rot:[0,0,Math.PI/2]},view:6},"sony-linkbuds-fit":{hw:.58,hd:.46,r:.42,rr:.17,H:.68,LH:.26,dome:.03,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.28,y:.14,z:-.03,rot:[0,0,Math.PI/2]},view:6.4},"sony-wfc700n":{hw:.6,hd:.36,r:.36,rr:.2,H:.84,LH:.28,dome:0,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.3,y:.02,z:-.06,rot:[0,0,Math.PI/2-.3]},view:6.6}},Kp=.0078,am=-1,cm=.03;function lm(i,e,t){let n=t==="R"?1:-1,[s,r,o]=i.pose.rot,a=It(n*i.pose.x,e-cm+i.pose.y,i.pose.z),c=new bn(s,n*r,n*o,"XYZ");return{dir:n,pos:a,euler:c,matrix:new je().compose(a,new Pt().setFromEuler(c),It(n,1,1))}}function HS(i,e,t,n){let s=a=>{let c=lm(t,n,a).matrix.clone().invert().elements,[l,u,h,f,d,p,x,m,g,y,E,_,b,v,M]=c,S=b,R=v,T=M;return(C,I,A)=>{let w=l*C+d*I+g*A+S,P=u*C+p*I+y*A+R,H=h*C+x*I+E*A+T,N=Math.hypot(w,P,H);return N>.62?N-.58:e.cut(w,P,H)}},r=s("L"),o=s("R");return(a,c,l)=>Math.min(r(a,c,l),o(a,c,l))-t.margin}function NS(i,e){let t=DS[i],{hw:n,hd:s,r,rr:o,H:a,LH:c,dome:l}=t,u=a-c,h=.036,f=.005,d=it(n,s,r,0,a,o),p=(v,M,S)=>d(v,M,S)-(l?l*Math.max(0,Math.min(1,(M-u)/c))*Math.max(0,1-(v/n)**2):0),x=it(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=it(n-h,s-h,Math.max(.03,r-h),u-cm,u+.2,.01),g=HS(i,e,t,u),y=Et(0,u*.42,-s,.048,.015,.03,.013),E=Et(0,u-f,s,.075,.011,.03,.009);return{C:t,HB:u,outer:p,base:(v,M,S)=>{let R=Z(p(v,M,S),M-(u-f),.022);return R=Z(R,-m(v,M,S),.022),R=Z(R,-Math.max(g(v,M,S),p(v,M,S)+.045),.012),t.usb&&(R=Z(R,-y(v,M,S),.003)),t.notch&&(R=Z(R,-E(v,M,S),.004)),R},lid:(v,M,S)=>Z(Z(p(v,M,S),u+f-M,.024),-x(v,M,S),.026)}}function US(i,e,t,n){let s=NS(i,e),{hw:r,hd:o,H:a}=s.C,c=s.HB,l=(E,_,b)=>s.outer(E,_,b)<-.027?1:0,u=.03,h=Ne(`sonymore-${i}-case`,()=>De(s.base,[-r-u,-u,-o-u],[r+u,c+.02,o+u],Kp,{classify:l})),f=Ne(`sonymore-${i}-lid`,()=>De(s.lid,[-r-u,c-.02,-o-u],[r+u,a+.08,o+u],Kp,{classify:l}).translate(0,-c,o)),d=new q;d.position.y=am;let p=n(new O(h,[t.case,t.inner]),"case"),x=n(new O(f,[t.caseLid,t.inner]),"case");d.add(p);let m=new q;m.position.set(0,c,-o),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new St({color:0,toneMapped:!1}),y=new O(new Ft(.011,14,10),g);return y.scale.z=.4,y.position.set(0,c*.62,o+.001),y.userData.part="case",d.add(y),{caseGroup:d,lidPivot:m,leds:[y],HB:c,D:o*2,C:s.C}}function pr(i="sony-wfxm3"){tm[i]||(i="sony-wfxm3");let e=gS(i),t=TS[i](),n={},s=new q;s.name=i;let r=(A,w)=>{A.userData.part=w,A.castShadow=!0;let P=H=>{let N=H.clone();return H.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(N.onBeforeCompile=H.onBeforeCompile,N.customProgramCacheKey=H.customProgramCacheKey),N};A.material=Array.isArray(A.material)?A.material.map(P):P(A.material);for(let H of[A.material].flat())(n[w]||=new Set).add(H);return A},{caseGroup:o,lidPivot:a,leds:c,HB:l,D:u,C:h}=US(i,t,e,r);s.add(o);let f={},d={};for(let A of["L","R"]){let w=lm(h,l,A),P=new q,H=new q,N=LS[i](A,e,r,t,i);N.group.scale.x=w.dir,H.add(N.group),H.rotation.copy(w.euler),P.add(H),P.position.set(w.pos.x,am+w.pos.y,w.pos.z),d[A]=P.position.clone(),s.add(P),f[A]={...N,sideGroup:P,mount:H}}s.position.y=.1,s.scale.setScalar(1.15);let p=new j,x={},m=0,g=0,y=1,E=1,_="off",b=new j(16777215),v=0,M=0,S=0,R=(A,w,P)=>new V(A,w,P),T=[f.L.touch,f.R.touch],C=new Set([f.L.micMat,f.R.micMat]),I={root:s,sides:f,parts:n,touchPanel:f.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>f.R.touch.localToWorld(R(0,.06,0)),mics:()=>f.L.head.localToWorld(f.L.micAt.clone()),tips:()=>f.R.tipGroup.localToWorld(R(-.22,0,0)),case:()=>o.localToWorld(R(.42,l*.6,u/2)),driver:()=>f.R.driverGroup.localToWorld(R(0,.09,0))},setExplode(A){g=A?1:0},toggleSwivel(){E=E?0:1},setExtend(){},setLed(A,w){_=A,w&&b.set(w)},setMicGlow(A){M=A?1:0},thump(A=1){S=Math.max(S,A)},ripple(A,w,P){(P||I.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,w)},swipe(A,w,P){I.touchPanel.material.uniforms.uSwipe.value.set(A,w,0,P)},get exploded(){return m},update(A,w,P){let H=1-Math.pow(.0015,A);m+=(g-m)*H*.9;let N=jp(m);y+=(Math.max(E,N)-y)*H*.7,a.rotation.x=-1.9*jp(y);for(let L of["L","R"]){let B=f[L],G=L==="R"?1:-1,Y=Math.sin(w*1.1+(G>0?0:1.7))*.03*N,ee=d[L];B.sideGroup.position.set(ee.x+G*.3*N,ee.y+.45*N+Y,ee.z),B.tipGroup.position.x=B.tipBase-.3*N,B.driverGroup.visible=N>.02,B.driverGroup.position.x=B.drvBase-.16*N;let $=1+S*.02;B.group.scale.set(G*$,$,$)}S*=Math.pow(.02,A);for(let[L,B]of Object.entries(n)){x[L]=(x[L]||0)+((I.hover===L?1:0)-(x[L]||0))*H,p.copy(I.accent).multiplyScalar(.13*x[L]);for(let G of B)G.emissive&&!C.has(G)&&G.emissive.copy(p)}for(let L of T){let B=L.material.uniforms;B.uTime.value=w,B.uColor.value.copy(I.accent),B.uHoverAmt.value+=((I.hover==="touch"?1:0)-B.uHoverAmt.value)*H,B.uEnabled.value+=((P.touchPanel?1:.15)-B.uEnabled.value)*H}v+=(M-v)*H;let F=v*(.55+.45*Math.sin(w*5));for(let L of C)L.emissive.copy(I.accent).multiplyScalar(F*1.2+.13*(x.mics||0));c.forEach(L=>{let B=0;_==="connected"?B=.9:_==="pairing"?B=Math.sin(w*12)>0?1:0:_==="charging"&&(B=.4+.6*(.5+.5*Math.sin(w*2))),L.material.color.copy(b).multiplyScalar(B*3)})}};return s.traverse(A=>{A.isMesh&&A.userData.part&&I.pickables.push(A)}),I.pickables.push(...T.filter(A=>!I.pickables.includes(A))),I}var jp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var mm=Wt(512,.7),ct=(i,e,t)=>new V(i,e,t),BS=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},ws=(i,e,t)=>i+(e-i)*t,Ml=i=>Math.max(0,Math.min(1,i));function gm(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new on(t);return n.colorSpace=Nt,n.anisotropy=4,n}var um=(i,e,t=9)=>gm(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),FS=()=>{let i=gm(128,(e,t)=>{e.fillStyle="#9a9da2",e.fillRect(0,0,t,t),e.fillStyle="#7d8086";for(let n=0;n<t;n+=4)e.fillRect(n,0,2,t)});return i.wrapS=i.wrapT=qn,i.repeat.set(6,1),i},hm={"nothing-ear1":["white","black"],"nothing-ear":["black","white"],"nothing-ear-a":["yellow","black","white"],"nothing-ear-stick":["white"],"nothing-ear-open":["white"],"cmf-buds":["orange","black","green"],"cmf-buds-pro":["grey","orange","light grey"]},OS={black:{body:1710878,rough:.58,case:1776671,tip:1513498,stem:1710878,accent:2763567},white:{body:12171958,rough:.55,case:11777200,tip:12566716,stem:12171958,accent:10395547},yellow:{body:14397474,rough:.5,case:14200354,tip:14397474,stem:14397474,accent:12161562},orange:{body:15750431,rough:.42,case:15223832,tip:15750431,stem:15750431,accent:16742979},green:{body:10996128,rough:.42,case:10404247,tip:10996128,stem:10996128,accent:12836029},grey:{body:3882305,rough:.46,case:3816512,tip:3026995,stem:3882305,accent:5592924},"light grey":{body:10790567,rough:.46,case:10593188,tip:10264223,stem:10790567,accent:12369342}},xm=14951198,$h=(i=.3,e=15660022)=>new xe({color:e,roughness:.07,metalness:0,clearcoat:.6,clearcoatRoughness:.05,transparent:!0,opacity:i,side:Ot,depthWrite:!1,envMapIntensity:.8});function Jh(i,e=.5,t=.3){return i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      float fe = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
      diffuseColor.a = min(1.0, diffuseColor.a + fe * ${e.toFixed(2)});
      outgoingLight += vec3(fe * ${t.toFixed(2)});
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>`glassEdge${e}${t}`,i}function Ts(i){return new xe({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?mm:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new j(5922408),sheenRoughness:.7})}function GS(i,e){let t=i.clone(),n=new j(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function zS(i,e){let t=OS[e],n=i.startsWith("cmf"),s=n,r=Ts({color:t.body,roughness:t.rough,bump:n?.06:.14});return{P:t,body:r,shell:s?GS(Ts({color:t.body,roughness:.2,clearcoat:.8,clearcoatRoughness:.1}),{color:t.stem,roughness:.62,clearcoat:0}):r,case:Ts({color:t.case,roughness:i==="cmf-buds"?.62:.66,bump:n?.34:.16}),caseLidSolid:Ts({color:t.case,roughness:i==="cmf-buds"?.62:.55,bump:n?.34:.16}),clear:Jh($h(.2,14015970),.3,.12),clearLid:Jh($h(.1,13621470),.55,.3),clearDeep:Jh($h(.07,13621470),.5,.25),rim:new xe({color:16777215,roughness:.25,transparent:!0,opacity:.45,depthWrite:!1,clearcoat:.5}),inner:new ge({color:526346,roughness:.85}),tray:e==="black"?new ge({color:526346,roughness:.85}):new ge({color:new j(t.case).multiplyScalar(.82),roughness:.7}),silicone:new xe({color:t.tip,roughness:.5,sheen:.25,sheenColor:new j(4869720)}),sleeve:new ge({color:2829360,roughness:.5}),darkGrille:new ge({map:um("#2c2e32","#060607",7),roughness:.7}),headGrille:new ge({map:um(`#${t.body.toString(16).padStart(6,"0")}`,"#2a2b2e",7),roughness:.6}),driver:new xe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new ge({color:5593183,roughness:.3,metalness:1}),pcb:new ge({color:1908514,roughness:.6}),copper:new ge({color:13205839,roughness:.3,metalness:.9}),cell:new ge({color:12172740,roughness:.35,metalness:.85}),chip:new ge({color:1118740,roughness:.4}),white:new ge({color:14211284,roughness:.55}),redDot:new ge({color:xm,roughness:.45}),metal:new xe({color:10791085,roughness:.32,metalness:1,clearcoat:.3,bumpMap:mm,bumpScale:.05}),dial:new ge({map:FS(),roughness:.38,metalness:.8}),button:new xe({color:12896204,roughness:.3,metalness:.9})}}function VS(i,e,t=.055){let n=new q,s=e(new O(new he(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");s.position.x=-.04,n.add(s);let r=[];for(let l=0;l<=24;l++){let u=l/24;r.push(new re(.05+t*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=e(new O(new ut(r,48).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.06,n.add(o);let a=new O(new he(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);a.position.x=-.185;let c=new O(new _t(.03,24).rotateY(-Math.PI/2),i.inner);return c.position.x=a.position.x-.02,n.add(a,c),n}function kS(i,e,t){let n=new V().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(ct(-1,0,0),n)}function ym(i,e,t,n){let s=new O(Jt(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),Kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=4,s}function Mm(i,e,t,n=0){let s=new q;return s.quaternion.setFromUnitVectors(ct(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-n),s.add(i),s}function _m(i,e){let t=new q,n=[];for(let r=0;r<=16;r++)n.push(new re(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new ut(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new he(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var WS=(i,e,t)=>qe(i.x,i.y,i.z,e.x,e.y,e.z,t),jh=(i,e,t)=>new O(new he(i,i,e,32).rotateZ(-Math.PI/2),t),yl=(i,e,t,n,s,r,o,a,c)=>(l,u,h)=>{let f=Ml((n-u)/(n-t)),d=ws(s,o,f),p=ws(r,a,f),x=Math.abs(l-i)-d+c,m=Math.abs(h-e)-p+c,g=Math.abs(u-(t+n)/2)-(n-t)/2+c;return Math.hypot(Math.max(x,0),Math.max(g,0),Math.max(m,0))+Math.min(Math.max(x,g,m),0)-c},_l=.0058,XS={"nothing-ear1":{head:[0,.07,0,.15,.165,.175],housing:[-.1,.075,.045,.1,.1,.11],D:.14,sA:ct(-.14,.075,.05),sB:ct(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.36,hx0:.1,hz0:.082,hx1:.082,hz1:.068,rr:.04},clearTop:-.075,plug:.045,dotY:-.24,dotR:.021,touchY:-.035,touch:[.06,.07],tipBulb:.05,micHead:ct(.1,.19,-.09)},"nothing-ear":{head:[0,.075,0,.14,.15,.165],housing:[-.09,.08,.04,.095,.095,.105],D:.125,sA:ct(-.13,.08,.045),sB:ct(-.235,.085,.052),stem:{cx:.035,cz:.02,y1:0,y0:-.38,hx0:.088,hz0:.07,hx1:.062,hz1:.052,rr:.035},clearTop:-.15,plug:.05,dotY:-.29,dotR:.018,touchY:-.07,touch:[.045,.075],tipBulb:.05,micHead:ct(.1,.17,-.08),metalPlug:!0},"nothing-ear-a":{head:[0,.06,0,.15,.155,.175],housing:[-.1,.065,.045,.105,.1,.115],D:.14,sA:ct(-.14,.065,.05),sB:ct(-.245,.07,.058),stem:{cx:.03,cz:.02,y1:-.01,y0:-.285,hx0:.108,hz0:.092,hx1:.098,hz1:.085,rr:.05},clearTop:-.06,plug:.04,dotY:-.18,dotR:.022,touchY:-.03,touch:[.062,.05],tipBulb:.052,micHead:ct(.1,.18,-.09)},"nothing-ear-stick":{head:[-.02,.08,0,.118,.145,.145],housing:null,D:.14,noTip:!0,blend:.09,stem:{cx:-.01,cz:0,y1:0,y0:-.34,hx0:.08,hz0:.092,hx1:.07,hz1:.08,rr:.062},clearTop:-.1,plug:.045,dotY:-.24,dotR:.019,touchY:-.15,touch:[.04,.05],micHead:ct(.1,.2,-.08),grille:!0},"cmf-buds":{head:[0,.07,0,.15,.16,.175],housing:[-.1,.075,.045,.105,.105,.115],D:.14,sA:ct(-.14,.075,.05),sB:ct(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.285,hx0:.098,hz0:.082,hx1:.078,hz1:.066,rr:.045},dotY:-.2,touchY:-.03,touch:[.058,.058],circle:.056,matte:!0,tipBulb:.05,micHead:ct(.1,.18,-.09)},"cmf-buds-pro":{head:[0,.075,0,.145,.158,.17],housing:[-.095,.08,.045,.1,.1,.11],D:.135,sA:ct(-.135,.08,.05),sB:ct(-.24,.085,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.37,hx0:.09,hz0:.072,hx1:.062,hz1:.054,rr:.04},dotY:-.26,touchY:-.035,touch:[.05,.05],circle:.048,matte:!0,tipBulb:.05,micHead:ct(.1,.18,-.08)}};function mr(i){let e=XS[i],t=tt(...e.head),n=e.housing?tt(...e.housing):null,s=e.stem,r=yl(s.cx,s.cz,s.y0,s.y1,s.hx0,s.hz0,s.hx1,s.hz1,s.rr),o=m=>ws(s.hx0,s.hx1,Ml((s.y1-m)/(s.y1-s.y0))),a=e.clearTop!=null,c=a?yl(s.cx,s.cz,e.clearTop,s.y1+.02,s.hx0,s.hz0,o(e.clearTop),ws(s.hz0,s.hz1,Ml((s.y1-e.clearTop)/(s.y1-s.y0))),s.rr):r,l=a?yl(s.cx,s.cz,s.y0,s.y0+e.plug,o(s.y0+e.plug),ws(s.hz0,s.hz1,1-e.plug/(s.y1-s.y0)),s.hx1,s.hz1,s.rr):null,u=e.D,h=(m,g,y)=>{let E=t(m,g,y);return n&&(E=ye(E,n(m,g,y),.05)),E=ye(E,c(m,g,y),e.blend||.045),E=Z(E,m-u,.03),l&&(E=Math.min(E,l(m,g,y))),E},f=a?yl(s.cx,s.cz,s.y0+.004,e.clearTop+.01,o(e.clearTop+.01)+.004,ws(s.hz0,s.hz1,Ml((s.y1-e.clearTop)/(s.y1-s.y0)))+.004,o(s.y0)+.004,s.hz1+.004,s.rr):null,d=h,p=()=>1;if(e.sA){let m=e.sB.clone().sub(e.sA).normalize();p=WS(e.sB,e.sB.clone().addScaledVector(m,.14),.1)}return d=(m,g,y)=>Math.min(h(m,g,y),p(m,g,y),a?f(m,g,y):9),{P:e,f:h,cut:d,shell:f,clear:a,D:u,S:s,faceX:m=>s.cx+o(m),hxAt:o,min:[-.34,-.42,-.28],max:[.2,.3,.3]}}var qS=[ct(0,-.14,.1),ct(0,-.01,.07),ct(0,.12,0),ct(0,.23,-.11),ct(0,.28,-.24),ct(0,.24,-.35),ct(0,.13,-.41),ct(0,.02,-.39)];function dm(i,e,t,n,s=0){let r=ct(1e9,1e9,1e9),o=ct(-1e9,-1e9,-1e9);for(let l=t;l<=n;l++)r.min(i[l]),o.max(i[l]);let a=Math.max(...e)+s+.06,c=[];for(let l=t;l<n;l++){let u=i[l],f=i[l+1].clone().sub(u);c.push({ax:u.x,ay:u.y,az:u.z,dx:f.x,dy:f.y,dz:f.z,l2:f.lengthSq(),ra:e[l]+s,rb:e[l+1]+s})}return(l,u,h)=>{let f=Math.max(r.x-a-l,0,l-o.x-a),d=Math.max(r.y-a-u,0,u-o.y-a),p=Math.max(r.z-a-h,0,h-o.z-a);if(f>0||d>0||p>0)return Math.hypot(f,d,p)+.05;let x=1e9;for(let m of c){let g=l-m.ax,y=u-m.ay,E=h-m.az,_=Math.max(0,Math.min(1,(g*m.dx+y*m.dy+E*m.dz)/m.l2)),b=Math.hypot(g-m.dx*_,y-m.dy*_,E-m.dz*_)-(m.ra+(m.rb-m.ra)*_);b<x&&(x=b)}return x}}function YS(){let i=ct(0,-.3,.1),e=Nn(i.x,i.y,i.z,.19,.11,.065),t=tt(-.06,i.y,i.z-.01,.1,.16,.17),n=qS,s=64,r=new Cn(n,!1,"centripetal").getSpacedPoints(s),o=.05,a=.027,c=r.map((_,b)=>ws(o,a,b/s)),l=0,u=1e9;r.forEach((_,b)=>{let v=_.distanceTo(n[2]);v<u&&(u=v,l=b)});let h=dm(r,c,l,s),f=r[s],d=r[s-4],p=f.clone().sub(d).normalize(),x=f.clone().addScaledVector(p,-.005),m=tt(x.x,x.y,x.z,.043,.048,.048),g=(_,b,v)=>ye(h(_,b,v),m(_,b,v),.07),y=(_,b,v)=>ye(ye(e(_,b,v),t(_,b,v),.05),g(_,b,v),.03),E=dm(r,c,0,l+1,.006);return{body:y,f:y,neckPts:n,neckR:o,neckClear:E,cut:(_,b,v)=>Math.min(y(_,b,v),E(_,b,v)),POD:i,min:[-.2,-.52,-.58],max:[.22,.42,.34]}}var fm={"nothing-ear1":()=>mr("nothing-ear1"),"nothing-ear":()=>mr("nothing-ear"),"nothing-ear-a":()=>mr("nothing-ear-a"),"nothing-ear-stick":()=>mr("nothing-ear-stick"),"nothing-ear-open":YS,"cmf-buds":()=>mr("cmf-buds"),"cmf-buds-pro":()=>mr("cmf-buds-pro")};function ZS(i,e){let t=e.P,n=e.S,s=new q,r=t.clearTop,o=n.y0+t.plug,a=r-o,c=(r+o)/2,l=n.cx,u=n.cz,h=new O(new Qt(.012,a*.78,n.hz1*1.35),i.pcb);h.position.set(l-.012,c-a*.04,u);let f=new O(new Qt(.014,.03,.026),i.chip);f.position.set(l-0,c+a*.18,u-.014);let d=new O(new Qt(.014,.022,.034),i.chip);d.position.set(l-0,c-a*.12,u+.012);let p=new O(new he(.024,.024,Math.min(.1,a*.45),24),i.cell);p.position.set(l-.04,c+a*.16,u);let x=[];for(let E=0;E<=14;E++)x.push(ct(l+.028,o+a*.08+E/14*a*.5,u+(E%2?.026:-.026)));let m=new O(new Zn(new Cn(x),40,.0035,6),i.copper),g=new O(new he(.016,.016,.016,20).rotateZ(Math.PI/2),i.cell);g.position.set(l+.02,r-.02,u);let y=(E,_,b,v,M)=>{let S=new O(new Qt(.016,b,v),M);return S.position.set(l+.002,c+E,u+_),S};return s.add(h,f,d,p,m,g,y(a*.02,.018,.016,.012,i.cell),y(-a*.28,-.012,.012,.016,i.copper),y(a*.3,.016,.01,.01,i.copper)),s}function $S(i,e,t,n,s){let r=n.P,o=n.S,a=Ne(`nothing-${s}-bud`,()=>De(n.f,n.min,n.max,_l,r.matte?{mix:(b,v)=>BS(-.02,-.07,v)}:{})),c=new q,l=t(new O(a,r.matte?e.shell:e.body),"mics");if(c.add(l),n.clear){let b=Ne(`nothing-${s}-clear`,()=>De(n.shell,[-.2,o.y0-.04,-.2],[.24,r.clearTop+.06,.2],_l)),v=t(new O(b,e.clear),"touch");v.renderOrder=3,c.add(v,ZS(e,n))}let u=i==="R"?e.redDot:e.white,h=r.dotY;if(!r.matte){let b=jh(r.dotR,.006,u);b.position.set(n.faceX(h)+.001,h,o.cz),b.renderOrder=5,c.add(b)}let f=ym(r.touch[0],r.touch[1],0,i),d=ct(n.faceX(r.touchY)-.001,r.touchY,o.cz),p=Mm(f,d,ct(1,0,0));if(c.add(p),r.circle){let b=jh(r.circle,.004,Ts({color:e.P.accent,roughness:.5}));b.position.set(n.faceX(r.touchY)+3e-4,r.touchY,o.cz),c.add(b)}let x=e.inner.clone();x.emissive=new j(0);let m=t(new O(new he(.011,.011,.006,16).rotateZ(Math.PI/2),x),"mics"),g=gt(n.f,ct(r.micHead.x-.1,r.micHead.y,r.micHead.z),ct(1,.15,0).normalize(),.5);m.position.copy(g),m.quaternion.setFromUnitVectors(ct(1,0,0),ct(1,.15,0).normalize()),c.add(m);let y=new O(new he(.012,.012,.006,16),e.inner);if(y.position.set(o.cx,o.y0+.001,o.cz+0),c.add(y),r.metalPlug){let b=new O(new kt(o.hx1*.98,.006,8,40).rotateX(Math.PI/2),e.metal);b.position.set(o.cx,o.y0+r.plug+.002,o.cz),b.scale.set(1,1,o.hz1/o.hx1),c.add(b)}let E;if(r.sA)E=VS(e,t,r.tipBulb),kS(E,r.sA,r.sB),E.scale.setScalar(.85);else{E=new q;let[b,v,M,S,R,T]=r.head,C=new Ft(1,56,20,0,Math.PI*2,0,.62).rotateZ(Math.PI/2).scale(S+.0025,R+.0025,T+.0025),I=C.attributes.uv,A=C.attributes.position;for(let P=0;P<I.count;P++)I.setXY(P,.5+A.getZ(P)/.17,.5+A.getY(P)/.17);let w=t(new O(C,e.headGrille),"tips");w.position.set(b,v,M),e.headGrille.map.wrapS=e.headGrille.map.wrapT=qn,E.add(w)}let _=_m(e,t);return _.position.set(-.08,r.head[1],0),c.add(E,_),{group:c,head:l,tipGroup:E,driverGroup:_,stemGroup:new q,touch:f,micMat:m.material,micAt:g.clone(),tipBase:E.position.x,drvBase:_.position.x}}function JS(i,e,t,n,s){let r=Ne(`nothing-${s}-bud`,()=>De(n.body,n.min,n.max,_l)),o=new q,a=t(new O(r,e.body),"mics");o.add(a);let c=Ne(`nothing-${s}-clear`,()=>De(n.neckClear,[-.1,-.22,-.12],[.1,.18,.22],_l)),l=t(new O(c,e.clear),"touch");l.renderOrder=3,o.add(l);let[u,h,f]=n.neckPts,d=(M,S,R,T)=>{let C=S.clone().lerp(R,T);return M.position.copy(C),M.quaternion.setFromUnitVectors(ct(0,1,0),R.clone().sub(S).normalize()),M};o.add(d(new O(new Qt(.012,.2,.05),e.pcb),u,f,.5));let p=d(new O(new he(.018,.018,.07,20),e.cell),u,h,.5);p.position.x-=.02,o.add(p),o.add(d(new O(new Qt(.014,.03,.024),e.chip),h,f,.5));let x=jh(.022,.006,i==="R"?e.redDot:e.white);x.position.set(n.POD.x+.115,n.POD.y-.1,n.POD.z+.06),o.add(x);let m=t(new O(new he(.12,.12,.008,48).rotateZ(Math.PI/2),e.darkGrille),"tips");m.position.set(n.POD.x-.115,n.POD.y,n.POD.z);let g=new q;g.add(m);let y=ym(.1,.1,0,i),E=Mm(y,ct(n.POD.x+.113,n.POD.y+.02,n.POD.z),ct(1,0,0));o.add(E);let _=e.inner.clone();_.emissive=new j(0);let b=t(new O(new he(.01,.01,.006,16).rotateZ(Math.PI/2),_),"mics");b.position.set(n.POD.x+.1,n.POD.y+.16,n.POD.z-.04),o.add(b,g);let v=_m(e,t);return v.position.set(-.07,n.POD.y,n.POD.z),o.add(v),{group:o,head:a,tipGroup:g,driverGroup:v,stemGroup:new q,touch:y,micMat:b.material,micAt:b.position.clone(),tipBase:g.position.x,drvBase:v.position.x}}var Fo=[-Math.PI/2,0,0],KS={"nothing-ear1":{hw:.53,hd:.5,r:.17,rr:.15,H:.54,LH:.27,dome:0,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[Fo[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0,dimple:{x:.13,z:.2,R:.1}},"nothing-ear":{hw:.57,hd:.46,r:.3,rr:.15,H:.54,LH:.27,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.27,y:0,z:-.1,rot:[Fo[0],0,-.5]},view:6.5,button:{side:"R",y:.45},hinge:!0,dimple:{x:.14,z:.17,R:.1}},"nothing-ear-a":{hw:.63,hd:.43,r:.43,rr:.15,H:.5,LH:.25,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.3,y:0,z:-.08,rot:[Fo[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0},"nothing-ear-open":{hw:1.16,hd:.42,r:.42,rr:.12,H:.4,LH:.2,dome:.02,lid:"clear",usb:!0,led:!0,margin:.014,pose:{x:.5,y:0,z:.06,rot:[0,0,Math.PI/2]},view:8.6,button:null,hinge:!0},"cmf-buds":{hw:.53,hd:.5,r:.2,rr:.15,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[Fo[0],0,-.5]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.125,clear:!0}},"cmf-buds-pro":{hw:.53,hd:.5,r:.15,rr:.12,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,pose:{x:.31,y:0,z:-.02,rot:[Fo[0],0,.3]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.13,clear:!1}}},pm=.0078,Em=-1,El=.03;function vm(i,e,t){let n=t==="R"?1:-1,[s,r,o]=i.pose.rot,a=i.budScale||1,c=ct(n*i.pose.x,e-El+i.pose.y,i.pose.z),l=new Pt().setFromEuler(new bn(s,n*r,n*o,"XYZ")),u=ct(n*a,a,a);return i.diag&&n<0&&(c=ct(-i.pose.x,c.y,-i.pose.z),l=new Pt().setFromAxisAngle(ct(0,1,0),Math.PI).multiply(new Pt().setFromEuler(new bn(s,r,o,"XYZ"))),u=ct(a,a,-a)),{dir:n,pos:c,quat:l,scale:a,scl:u,matrix:new je().compose(c,l,u)}}function bm(i,e,t){let n=o=>{let a=vm(e,t,o).matrix.clone().invert().elements,[c,l,u,,h,f,d,,p,x,m,,g,y,E]=a;return(_,b,v)=>{let M=c*_+h*b+p*v+g,S=l*_+f*b+x*v+y,R=u*_+d*b+m*v+E,T=Math.hypot(M,S,R);return T>.9?T-.86:i.cut(M,S,R)}},s=n("L"),r=n("R");return(o,a,c)=>Math.min(s(o,a,c),r(o,a,c))-e.margin}function jS(i,e){let t=KS[i],{hw:n,hd:s,r,rr:o,H:a,LH:c,dome:l}=t,u=a-c,h=.036,f=.005,d=it(n,s,r,0,a,o),p=(S,R,T)=>d(S,R,T)-(l?l*Math.max(0,Math.min(1,(R-u)/c))*Math.max(0,1-(S/n)**2):0),x=it(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=it(n-h,s-h,Math.max(.03,r-h),u-El,u+.2,.01),g=bm(e,t,u),y=Et(0,u*.42,-s,.048,.015,.03,.013),E=(S,R,T)=>{let C=Z(p(S,R,T),R-(u-f),.022);return C=Z(C,-m(S,R,T),.022),C=Z(C,-Math.max(g(S,R,T),p(S,R,T)+.045),.012),t.usb&&(C=Z(C,-y(S,R,T),.003)),C},_=t.dimple,b=S=>a+(l?l*Math.max(0,1-(S/n)**2):0),v=_?mn(_.x,b(_.x)+.22-.024,_.z,.22):null;return{C:t,HB:u,outer:p,base:E,lid:(S,R,T)=>{let C=Z(Z(p(S,R,T),u+f-R,.024),-x(S,R,T),.026);return v&&(C=Z(C,-v(S,R,T),.012)),C},roofAt:b}}function QS(i,e,t,n){let s=jS(i,e),{hw:r,hd:o,H:a}=s.C,c=s.C,l=s.HB,u=(b,v,M)=>s.outer(b,v,M)<-.027?1:0,h=.03,f=Ne(`nothing-${i}-case`,()=>De(s.base,[-r-h,-h,-o-h],[r+h,l+.02,o+h],pm,{classify:u})),d=Ne(`nothing-${i}-lid`,()=>De(s.lid,[-r-h,l-.02,-o-h],[r+h,a+.08,o+h],pm,{classify:u}).translate(0,-l,o)),p=new q;p.position.y=Em;let x=n(new O(f,[t.case,t.tray]),"case"),m=c.lid==="clear",g=n(new O(d,m?[t.clearLid,t.clearDeep]:[t.caseLidSolid,t.tray]),"case");m&&(g.renderOrder=2),p.add(x);let y=new q;if(y.position.set(0,l,-o),y.add(g),y.rotation.x=-1.9,p.add(y),c.dimple){let b=c.dimple,v=new O(new kt(b.R,.0045,10,72).rotateX(Math.PI/2),t.rim);v.position.set(b.x,s.roofAt(b.x)-l+.001,b.z+o),v.renderOrder=3,y.add(v)}if(c.hinge){let b=new O(new he(.03,.03,r*.9,24).rotateZ(Math.PI/2),t.metal);b.position.set(0,l+.005,-o+.015),p.add(b)}if(c.button){let b=new O(new he(.03,.03,.012,24),t.button);c.button.side==="front"?(b.rotation.x=Math.PI/2,b.position.set(0,l*c.button.y+.02,o-.004)):(b.rotation.z=Math.PI/2,b.position.set(r-.004,l*c.button.y+.02,o*.3)),p.add(b)}if(c.dial){let b=c.dial,v=new q,M=.034,S=b.clear?t.clearLid.clone():t.metal;b.clear&&(S.opacity=.55,S.color.set(15331057));let R=b.clear?t.clearLid.clone():t.dial;b.clear&&(R.opacity=.35,R.color.set(14936556));let T=new O(new he(b.R*.9,b.R*.9,M,56),b.clear?R:[t.dial,t.metal,t.metal]);T.position.y=M/2-.004;let C=new O(new kt(b.R*.94,b.R*.075,14,72).rotateX(Math.PI/2),S);C.position.y=M-.004-b.R*.02;let I=new O(new Qt(b.R*.7,.004,.014),b.clear?t.cell:t.inner);I.position.set(b.R*.22,M-.0015,0),v.add(T,C,I),b.clear&&(T.renderOrder=3,C.renderOrder=3),v.position.set(b.x,a-l,b.z+o),v.userData.part="case",T.userData.part=C.userData.part="case",y.add(v)}let E=new St({color:0,toneMapped:!1}),_=new O(new Ft(.011,14,10),E);return _.scale.z=.4,_.position.set(0,l*.62,o+.001),_.userData.part="case",p.add(_),{caseGroup:p,lidPivot:y,leds:[_],HB:l,D:o*2,C:s.C}}var Sm={R:.29,L:.835,red:.116};function ew(i){let{R:e,L:t}=Sm,n=t-.12,s={hw:t,hd:e,H:e*2,LH:e,budScale:.78,margin:.012,view:7.8,pose:{x:.33,y:.15,z:-.02,rot:[0,-Math.PI/2+.3,Math.PI/2]}},r=Nn(0,0,0,.245,n,.05),o=bm(i,s,El),a=(p,x,m)=>{let g=Z(r(p,x,m),x-.07,.012);return g=Z(g,-Math.max(o(p,x,m),r(p,x,m)+.04),.01),g},c=Nn(0,0,0,e,n,.03),l=Nn(0,0,0,e-.024,n+.1,0),u=.66,h=.25,f=(p,x,m)=>Math.max(Math.hypot(Math.max(Math.abs(p)-(u-h),0),m)-h,.02-x);return{C:s,tray:a,sleeve:(p,x,m)=>Z(Z(c(p,x,m),-l(p,x,m),.006),-f(p,x,m),.012),Ls:n}}function tw(i,e,t){let{R:n,L:s}=Sm,r=ew(i),{Ls:o}=r,a=Ne("nothing-nothing-ear-stick-tray",()=>De(r.tray,[-o-.04,-.27,-.27],[o+.04,.27,.27],.0065)),c=Ne("nothing-nothing-ear-stick-sleeve",()=>De(r.sleeve,[-o-.04,-n-.03,-n-.03],[o+.04,n+.03,n+.03],.0065)),l=Ne("nothing-nothing-ear-stick-cap",()=>De(Nn(0,0,0,n,.056,.03),[-.08,-n-.03,-n-.03],[.08,n+.03,n+.03],.0065)),u=new q;u.position.y=Em+n,u.add(t(new O(a,Ts({color:e.P.accent,roughness:.6,bump:.1})),"case"));let h=t(new O(new he(n-.028,n-.028,o*2,72,1,!0).rotateZ(Math.PI/2),e.clear),"case");h.renderOrder=2,u.add(h);let f=new q;f.add(t(new O(c,e.case),"case")),u.add(f);let d=t(new O(l,e.case),"case");d.position.x=-(s-.06);let p=t(new O(l,Ts({color:xm,roughness:.4})),"case");p.position.x=s-.06,u.add(d,p);let x=new St({color:0,toneMapped:!1}),m=new O(new Ft(.011,14,10),x);return m.scale.x=.4,m.position.set(s-.004,0,0),m.userData.part="case",u.add(m),{caseGroup:u,lidPivot:f,leds:[m],HB:El,D:n*2,C:r.C}}function Zi(i="nothing-ear",e=null){fm[i]||(i="nothing-ear"),hm[i].includes(e)||(e=hm[i][0]);let t=zS(i,e),n=fm[i](),s=i==="nothing-ear-stick",r={},o=new q;o.name=i;let a=(F,L)=>{F.userData.part=L,F.castShadow=!0;let B=G=>{let Y=G.clone();return G.customProgramCacheKey!==Ct.prototype.customProgramCacheKey&&(Y.onBeforeCompile=G.onBeforeCompile,Y.customProgramCacheKey=G.customProgramCacheKey),Y};F.material=Array.isArray(F.material)?F.material.map(B):B(F.material);for(let G of[F.material].flat())(r[L]||=new Set).add(G);return F},c=s?tw(n,t,a):QS(i,n,t,a),{caseGroup:l,lidPivot:u,leds:h,HB:f,D:d,C:p}=c;o.add(l);let x=i==="nothing-ear-open"?JS:$S,m={},g={};for(let F of["L","R"]){let L=vm(p,f,F),B=new q,G=new q,Y=x(F,t,a,n,i);Y.group.scale.copy(L.scl),G.add(Y.group),G.quaternion.copy(L.quat),B.add(G),B.position.set(L.pos.x,l.position.y+L.pos.y,L.pos.z),g[F]=B.position.clone(),o.add(B),m[F]={...Y,sideGroup:B,mount:G,scl:L.scl}}o.position.y=.1,o.scale.setScalar(i==="nothing-ear-open"?.92:1.15);let y=new j,E={},_=0,b=0,v=1,M=1,S="off",R=new j(16777215),T=0,C=0,I=0,A=(F,L,B)=>new V(F,L,B),w=[m.L.touch,m.R.touch],P=new Set([m.L.micMat,m.R.micMat]),H=1.9,N={root:o,sides:m,parts:r,touchPanel:m.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new j(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:e,views:{home:{az:.45,polar:1.28,r:p.view},sound:{az:.45,polar:1.28,r:p.view},controls:{az:1.2,polar:1.32,r:p.view-1.4},device:{az:-.25,polar:1.12,r:p.view-.4},explode:{az:.6,polar:1.15,r:p.view+1.4},minR:3.2,maxR:13},anchors:{touch:()=>m.R.touch.localToWorld(A(0,.06,0)),mics:()=>m.L.head.localToWorld(m.L.micAt.clone()),tips:()=>m.R.tipGroup.localToWorld(A(-.22,0,0)),case:()=>l.localToWorld(A(.42,f*.6,d/2)),driver:()=>m.R.driverGroup.localToWorld(A(0,.09,0))},setExplode(F){b=F?1:0},toggleSwivel(){M=M?0:1},setExtend(){},setLed(F,L){S=F,L&&R.set(L)},setMicGlow(F){C=F?1:0},thump(F=1){I=Math.max(I,F)},ripple(F,L,B){(B||N.touchPanel).material.uniforms.uRipple.value.set(F.x,F.y,L)},swipe(F,L,B){N.touchPanel.material.uniforms.uSwipe.value.set(F,L,0,B)},get exploded(){return _},update(F,L,B){let G=1-Math.pow(.0015,F);_+=(b-_)*G*.9;let Y=Kh(_);v+=(Math.max(M,Y)-v)*G*.7,u.rotation.x=s?Math.PI*(1-Kh(v)):-H*Kh(v);for(let $ of["L","R"]){let te=m[$],ne=$==="R"?1:-1,fe=Math.sin(L*1.1+(ne>0?0:1.7))*.03*Y,de=g[$];te.sideGroup.position.set(de.x+ne*.3*Y,de.y+.45*Y+fe,de.z),te.tipGroup.position.x=te.tipBase-.3*Y,te.driverGroup.visible=Y>.02,te.driverGroup.position.x=te.drvBase-.16*Y;let Ue=1+I*.02;te.group.scale.set(te.scl.x*Ue,te.scl.y*Ue,te.scl.z*Ue)}I*=Math.pow(.02,F);for(let[$,te]of Object.entries(r)){E[$]=(E[$]||0)+((N.hover===$?1:0)-(E[$]||0))*G,y.copy(N.accent).multiplyScalar(.13*E[$]);for(let ne of te)ne.emissive&&!P.has(ne)&&ne.emissive.copy(y)}for(let $ of w){let te=$.material.uniforms;te.uTime.value=L,te.uColor.value.copy(N.accent),te.uHoverAmt.value+=((N.hover==="touch"?1:0)-te.uHoverAmt.value)*G,te.uEnabled.value+=((B.touchPanel?1:.15)-te.uEnabled.value)*G}T+=(C-T)*G;let ee=T*(.55+.45*Math.sin(L*5));for(let $ of P)$.emissive.copy(N.accent).multiplyScalar(ee*1.2+.13*(E.mics||0));h.forEach($=>{let te=0;S==="connected"?te=.9:S==="pairing"?te=Math.sin(L*12)>0?1:0:S==="charging"&&(te=.4+.6*(.5+.5*Math.sin(L*2))),$.material.color.copy(R).multiplyScalar(te*3)})}};return o.traverse(F=>{F.isMesh&&F.userData.part&&N.pickables.push(F)}),N.pickables.push(...w.filter(F=>!N.pickables.includes(F))),N}var Kh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Qh={earbuds:bf,"sony-wfxm5":()=>kc("wfxm5"),"sony-wfxm4":()=>kc("wfxm4"),"sony-linkbuds":()=>kc("linkbuds"),"galaxy-buds":()=>uh("buds"),"galaxy-budsplus":()=>uh("budsplus"),"galaxy-buds-live":ep,"galaxy-buds-pro":()=>vo("pro"),"galaxy-buds2":()=>vo("buds2"),"galaxy-buds2-pro":()=>vo("buds2pro"),"galaxy-buds-fe":()=>vo("fe"),"galaxy-buds3":()=>yh("buds3"),"galaxy-buds3-pro":()=>yh("buds3pro"),"jbl-tour-pro":()=>Po("jbl-tour-pro"),"jbl-live-beam":()=>Po("jbl-live-beam"),"jbl-live-buds":()=>Po("jbl-live-buds"),"jbl-live-flex":()=>Po("jbl-live-flex"),"jbl-tune-beam":()=>rl("jbl-tune-beam"),"jbl-tune-buds":()=>rl("jbl-tune-buds"),"jbl-tune-flex":()=>rl("jbl-tune-flex"),"bw-pi5-s2":()=>Do("bw-pi5-s2"),"bw-pi7-s2":()=>Do("bw-pi7-s2"),"bw-pi6":()=>Do("bw-pi6"),"bw-pi8":()=>Do("bw-pi8"),"sony-wfxm3":()=>pr("sony-wfxm3"),"sony-linkbuds-ring":()=>pr("sony-linkbuds-ring"),"sony-linkbuds-open":()=>pr("sony-linkbuds-open"),"sony-linkbuds-fit":()=>pr("sony-linkbuds-fit"),"sony-wfc700n":()=>pr("sony-wfc700n"),"google-pixel-buds-pro":()=>Xh("google-pixel-buds-pro"),"google-pixel-buds-pro2":()=>Xh("google-pixel-buds-pro2"),"huawei-freebuds-pro":()=>Uo("huawei-freebuds-pro"),"huawei-freebuds5":()=>Uo("huawei-freebuds5"),"huawei-freebuds-i":()=>Uo("huawei-freebuds-i"),"huawei-freeclip":()=>Uo("huawei-freeclip"),"nothing-ear1":()=>Zi("nothing-ear1"),"nothing-ear":()=>Zi("nothing-ear"),"nothing-ear-a":()=>Zi("nothing-ear-a"),"nothing-ear-stick":()=>Zi("nothing-ear-stick"),"nothing-ear-open":()=>Zi("nothing-ear-open"),"cmf-buds":()=>Zi("cmf-buds"),"cmf-buds-pro":()=>Zi("cmf-buds-pro")};var nw=(i,e,t)=>{let n=new Uint16Array(t),s=0;for(let r=0;r<t;r++)n[r]=s=s+i[e+r]+(i[e+t+r]<<8)&65535;return n};var wm={Float32Array,Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array};function Tm(i){let e=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),n=4+e,s=o=>{let a=nw(i,n,o);return n+=o*2,a},r={};for(let[o,a]of Object.entries(t)){let c={};for(let[u,h]of Object.entries(a.attrs)){let f;h.parts?(f=new Float32Array(h.n),h.parts.forEach(([d,p],x)=>{let m=s(h.n/h.size);for(let g=0,y=x;g<m.length;g++,y+=h.size)f[y]=d+m[g]*p})):(f=new wm[h.type](i.slice(n,n+h.raw).buffer),n+=h.raw),c[u]={array:f,itemSize:h.size,normalized:h.normalized}}let l=null;if(a.index){let u=s(a.index.n),h=a.index.wide?s(a.index.n):null;l=new wm[a.index.type](a.index.n);let f=0;for(let d=0;d<l.length;d++){let p=u[d]+(h?h[d]*65536:0);f+=p&1?-(p+1)/2:p/2,l[d]=f}}r[o]={attrs:c,index:l,groups:a.groups}}return r}async function Rm(i){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var ed=null;function iw(i){if(!ed){let p=new OffscreenCanvas(560,400),x=new Nc({canvas:p,antialias:!0,alpha:!0});x.setPixelRatio(1),x.setSize(560,400,!1),x.toneMapping=so,x.toneMappingExposure=1.15,x.outputColorSpace=Nt,x.setClearColor(0,0);let m=new rs;m.environment=new sr(x).fromScene(new Fc,.04).texture,m.environmentIntensity=.6,m.add(new jr(12175615,526346,.5));let g=new Ks(16777215,2);g.position.set(3,5,4.5);let y=new Ks(14673663,.5);y.position.set(-4,1,3);let E=new Js(5941759,60,14,.6,.8,1.6);E.position.set(-4.2,2.4,-3.6);let _=new Js(10148095,50,14,.6,.8,1.6);_.position.set(4.4,3,-3.2),m.add(g,y,E,_,E.target,_.target),ed={canvas:p,r:x,sc:m}}let{canvas:n,r:s,sc:r}=ed,o=i.root;r.add(o),o.visible=!0,o.position.set(0,0,0),o.rotation.set(0,0,0),o.updateMatrixWorld(!0);let a=new Yn;o.traverseVisible(p=>{!p.isMesh||!p.geometry||(p.geometry.boundingBox||p.geometry.computeBoundingBox(),a.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld)))});let c=a.getCenter(new V),l=a.getSize(new V).length()/2,u=i.views?.home||{az:.62,polar:1.3},h=new vn(26,560/400,.05,100),f=l/Math.sin(Iu.degToRad(h.fov/2)),d=f/Math.min(1,h.aspect);return h.position.copy(c).add(new V().setFromSphericalCoords(Math.max(f,d)*.92,Math.min(u.polar,1.25),u.az)),h.lookAt(c),s.render(r,h),r.remove(o),n.transferToImageBitmap()}self.postMessage({jobs:Object.keys(Qh)});var sw="headset-meshes",Rs="scenes",rw=null,Am=!1;function Im(){return rw||=new Promise((i,e)=>{let t=indexedDB.open(sw,1);t.onupgradeneeded=()=>t.result.createObjectStore(Rs),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})}var Cm=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});async function ow(i,e){let t=await Im();if(!Am){Am=!0;let n=t.transaction(Rs,"readwrite"),s=n.objectStore(Rs);for(let r of await Cm(s.getAllKeys()))String(r).startsWith(i+"|")||s.delete(r)}return Cm(t.transaction(Rs).objectStore(Rs).get(`${i}|${e}`))}async function aw(i,e,t){let s=(await Im()).transaction(Rs,"readwrite");return s.objectStore(Rs).put(t,`${i}|${e}`),s}var Pm=i=>Object.values(i).flatMap(e=>[...Object.values(e.attrs).map(t=>t.array.buffer),...e.index?[e.index.buffer]:[]]);self.onmessage=async({data:i})=>{let{scene:e,thumbnail:t,cache:n,packed:s}=typeof i=="string"?{scene:i,thumbnail:!1}:i;try{let r=s?await Rm(s).then(Tm).catch(h=>(console.warn("packed mesh:",e,h),null)):null;if(r&&!t){self.postMessage({scene:e,data:r,image:null},Pm(r));return}if(!r&&n&&!t&&"indexedDB"in self){let h=await ow(n,e).catch(()=>null);if(h&&Object.keys(h).length){self.postMessage({scene:e,data:h,image:null},Pm(h));return}}let o=new Set(ju());r&&_f(r);let a=Qh[e](),c=null;if(t)try{c=iw(a)}catch(h){console.warn("thumbnail worker:",h)}let{data:l,transfer:u}=Mf(ju().filter(h=>!o.has(h)));!r&&n&&"indexedDB"in self&&await aw(n,e,l).catch(h=>console.warn("mesh cache:",h)),c&&u.push(c),self.postMessage({scene:e,data:l,image:c},u)}catch(r){self.postMessage({scene:e,error:String(r)})}};})();
