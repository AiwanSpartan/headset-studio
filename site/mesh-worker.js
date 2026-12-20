"use strict";(()=>{self.document={createElement:()=>new OffscreenCanvas(1,1),createElementNS:()=>new OffscreenCanvas(1,1)};var ud=0,Nl=1,hd=2;var Yr=1,dd=2,qs=3,ai=0,_n=1,zt=2,as=0,Ys=1,Zr=2,Ul=3,Hl=4,fd=5;var cs=100,pd=101,md=102,gd=103,xd=104,_d=200,yd=201,Md=202,vd=203,Fl=204,Bl=205,Ed=206,bd=207,Sd=208,Td=209,wd=210,Rd=211,Ad=212,Cd=213,Pd=214,Qo=0,ea=1,ta=2,Hs=3,na=4,ia=5,sa=6,ra=7,Da=0,Id=1,Ld=2,ci=0,Ol=1,zl=2,Gl=3,Jr=4,Vl=5,kl=6,Wl=7;var Xl=300,ls=301,Zs=302,Na=303,Ua=304,yi=1e3,si=1001,oa=1002,fn=1003,Dd=1004;var $r=1005;var Tn=1006,Ha=1007;var Ei=1008;var Pn=1009,ql=1010,Yl=1011,Js=1012,Fa=1013,ei=1014,kn=1015,ti=1016,Ba=1017,Oa=1018,us=1020,Zl=35902,Jl=35899,$l=1021,Kl=1022,ni=1023,Mi=1026,bi=1027,za=1028,Ga=1029,Bi=1030,Va=1031;var ka=1033,Kr=33776,jr=33777,Qr=33778,eo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,$a=37496,Ka=37488,ja=37489,to=37490,Qa=37491,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,cc=37816,lc=37817,uc=37818,hc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,xc=36283,_c=36284,no=36285,yc=36286;var yr=2300,aa=2301,Ko=2302,El=2303,bl=2400,Sl=2401,Tl=2402;var Nd=3200;var io=0,Ud=1,Wn="",Ut="srgb",Mr="srgb-linear",vr="linear",Pt="srgb";var jo=7680;var Hd=519,Fd=512,Bd=513,Od=514,jl=515,zd=516,Gd=517,Ql=518,eu=519,Vd=35044;var tu="300 es",zn=2e3,Fs=2001;function Tp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=Er("canvas");return i.style.display="block",i}var Lh={},Bs=null;function nu(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function Wd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Wd(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Wd(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qi(...i){let e=i.join(" ");e in Lh||(Lh[e]=!0,Je(...i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qd={[Qo]:Qo,[ta]:sa,[na]:na,[Hs]:ia,[ea]:ea,[sa]:ta,[ra]:ra,[ia]:Hs},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,mr=Math.PI/180,es=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function iu(i,e){return(i%e+e)%e}function Rp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ap(i,e,t){return i!==e?(t-i)/(e-i):0}function gr(i,e,t){return(1-t)*i+t*e}function Cp(i,e,t,n){return gr(i,e,1-Math.exp(-t*n))}function Pp(i,e=1){return e-Math.abs(iu(i,e*2)-e)}function Ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Np(i,e){return i+Math.random()*(e-i)}function Up(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(Dh=i);let e=Dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fp(i){return i*mr}function Bp(i){return i*es}function Op(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,e){if(e.constructor===Float32Array)return i;let t=ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zd(i,e){if(e.constructor===Float32Array)return i;let t=ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ou={DEG2RAD:mr,RAD2DEG:es,generateUUID:hs,clamp:ut,euclideanModulo:iu,mapLinear:Rp,inverseLerp:Ap,lerp:gr,damp:Cp,pingpong:Pp,smoothstep:Ip,smootherstep:Lp,randInt:Dp,randFloat:Np,randFloatSpread:Up,seededRandom:Hp,degToRad:Fp,radToDeg:Bp,isPowerOfTwo:Op,ceilPowerOfTwo:zp,floorPowerOfTwo:su,setQuaternionFromProperEuler:Gp,normalize:Zd,denormalize:Yd},du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var se=du,Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var z=fu,Qc=new z,Nh=new Wt,pu=class pu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],v=s[4],M=s[7],S=s[2],b=s[5],_=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*m+a*v+l*b,r[6]=o*g+a*M+l*_,r[1]=c*x+u*y+h*S,r[4]=c*m+u*v+h*b,r[7]=c*g+u*M+h*_,r[2]=f*x+d*y+p*S,r[5]=f*m+d*v+p*b,r[8]=f*g+d*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var tt=pu,el=new tt,Uh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Uh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Uh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var yt=Vp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Er("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,Os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tl(s[o].image)):r.push(tl(s[o]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Wp=0,nl=new z,wn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=Tn,o=Ei,a=ni,l=Pn,c=i.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=hs(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Xl;wn.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,S=(g+1)/2,b=(u+f)/4,_=(h+x)/4,E=(p+m)/4;return v>M&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=_/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var Vt=mu,la=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends la{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var La=class La{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new La().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),o=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,qp)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),wi.crossVectors(n,In),wi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),wi.crossVectors(n,In)),wi.normalize(),Ao.crossVectors(In,wi),s[0]=wi.x,s[4]=Ao.x,s[8]=In.x,s[1]=wi.y,s[5]=Ao.y,s[9]=In.y,s[2]=wi.z,s[6]=Ao.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],S=n[15],b=s[0],_=s[4],E=s[8],A=s[12],w=s[1],C=s[5],L=s[9],R=s[13],T=s[2],P=s[6],N=s[10],U=s[14],O=s[3],H=s[7],B=s[11],V=s[15];return r[0]=o*b+a*w+l*T+c*O,r[4]=o*_+a*C+l*P+c*H,r[8]=o*E+a*L+l*N+c*B,r[12]=o*A+a*R+l*U+c*V,r[1]=u*b+h*w+f*T+d*O,r[5]=u*_+h*C+f*P+d*H,r[9]=u*E+h*L+f*N+d*B,r[13]=u*A+h*R+f*U+d*V,r[2]=p*b+x*w+m*T+g*O,r[6]=p*_+x*C+m*P+g*H,r[10]=p*E+x*L+m*N+g*B,r[14]=p*A+x*R+m*U+g*V,r[3]=y*b+v*w+M*T+S*O,r[7]=y*_+v*C+M*P+S*H,r[11]=y*E+v*L+M*N+S*B,r[15]=y*A+v*R+M*U+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*f,v=a*d-c*h,M=a*f-l*h,S=o*d-c*u,b=o*f-l*u,_=o*h-a*u;return t*(x*y-m*v+g*M)-n*(p*y-m*S+g*b)+s*(p*v-x*S+g*_)-r*(p*M-x*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-n*o,v=t*l-s*o,M=t*c-r*o,S=n*l-s*a,b=n*c-r*a,_=s*c-r*l,E=u*x-h*p,A=u*m-f*p,w=u*g-d*p,C=h*m-f*x,L=h*g-d*x,R=f*g-d*m,T=y*R-v*L+M*C+S*w-b*A+_*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=(a*R-l*L+c*C)*P,e[1]=(s*L-n*R-r*C)*P,e[2]=(x*_-m*b+g*S)*P,e[3]=(f*b-h*_-d*S)*P,e[4]=(l*w-o*R-c*A)*P,e[5]=(t*R-s*w+r*A)*P,e[6]=(m*M-p*_-g*v)*P,e[7]=(u*_-f*M+d*v)*P,e[8]=(o*L-a*w+c*E)*P,e[9]=(n*w-t*L-r*E)*P,e[10]=(p*b-x*M+g*y)*P,e[11]=(h*M-u*b-d*y)*P,e[12]=(a*A-o*C-l*E)*P,e[13]=(t*C-n*A+s*E)*P,e[14]=(x*v-p*S-m*y)*P,e[15]=(u*S-h*v+f*y)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,y=l*c,v=l*u,M=l*h,S=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*S,s[1]=(d+M)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+v)*_,s[9]=(m-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let c=1/o,u=1/a,h=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Fs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};La.prototype.isMatrix4=!0;var st=La,Es=new z,Jn=new st,Xp=new z(0,0,0),qp=new z(1,1,1),wi=new z,Ao=new z,In=new z,Fh=new st,Bh=new Wt,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yp=0,Oh=new z,bs=new Wt,fi=new st,Co=new z,cr=new z,Zp=new z,Jp=new Wt,zh=new z(1,0,0),Gh=new z(0,1,0),Vh=new z(0,0,1),kh={type:"added"},$p={type:"removed"},Ss={type:"childadded",child:null},il={type:"childremoved",child:null},Xt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Cn,n=new Wt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new tt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(cr,Co,this.up):fi.lookAt(Co,cr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(fi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new z(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var j=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new j,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new j,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new j,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new j;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Po={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=iu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=sl(o,r,e+1/3),this.g=sl(o,r,e),this.b=sl(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return yt.workingToColorSpace(En.copy(this),e),Math.round(ut(En.r*255,0,255))*65536+Math.round(ut(En.g*255,0,255))*256+Math.round(ut(En.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Ut){yt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Po);let n=gr(Ri.h,Po.h,t),s=gr(Ri.s,Po.s,t),r=gr(Ri.l,Po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new te;te.NAMES=Jd;var ts=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new z,pi=new z,rl=new z,mi=new z,Ts=new z,ws=new z,Wh=new z,ol=new z,al=new z,cl=new z,ll=new Vt,ul=new Vt,hl=new Vt,Ii=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),pi.subVectors(n,t),rl.subVectors(e,t);let o=$n.dot($n),a=$n.dot(pi),l=$n.dot(rl),c=pi.dot(pi),u=pi.dot(rl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ll.setScalar(0),ul.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(ul,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),pi.subVectors(e,t),$n.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),$n.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),ws.subVectors(r,n),ol.subVectors(e,n);let l=Ts.dot(ol),c=ws.dot(ol);if(l<=0&&c<=0)return t.copy(n);al.subVectors(e,s);let u=Ts.dot(al),h=ws.dot(al);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ts,o);cl.subVectors(e,r);let d=Ts.dot(cl),p=ws.dot(cl);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ws,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Wh.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Wh,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Ts,o).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),Lo.subVectors(this.max,lr),Rs.subVectors(e.a,lr),As.subVectors(e.b,lr),Cs.subVectors(e.c,lr),Ai.subVectors(As,Rs),Ci.subVectors(Cs,As),Zi.subVectors(Rs,Cs);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Zi.y,Zi.x,0];return!dl(t,Rs,As,Cs,Lo)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Rs,As,Cs,Lo))?!1:(Do.crossVectors(Ai,Ci),t=[Do.x,Do.y,Do.z],dl(t,Rs,As,Cs,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new z,new z,new z,new z,new z,new z,new z,new z],Kn=new z,Io=new Gn,Rs=new z,As=new z,Cs=new z,Ai=new z,Ci=new z,Zi=new z,lr=new z,Lo=new z,Do=new z,Ji=new z;function dl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ji.fromArray(i,r);let a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rn=new z,No=new se,jp=0,Qt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.array)}};var Tr=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qp=new Gn,ur=new z,fl=new z,Li=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(fl)),this.expandByPoint(ur.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},em=0,On=new st,pl=new Xt,Ps=new z,Ln=new Gn,hr=new Gn,dn=new z,Ht=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tp(e)?wr:Tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Ln.min,hr.min),Ln.expandByPoint(dn),dn.addVectors(Ln.max,hr.max),Ln.expandByPoint(dn)):(Ln.expandByPoint(hr.min),Ln.expandByPoint(hr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)dn.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(e,c),dn.add(Ps)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new z,l[A]=new z;let u=new z,h=new z,f=new z,d=new se,p=new se,x=new se,m=new z,g=new z;function y(A,w,C){c[A]=c[w]=c[C]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,C),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),a[A].add(m),a[w].add(m),a[C].add(m),l[A].add(g),l[w].add(g),l[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,w=v.length;A<w;++A){let C=v[A],L=C.start,R=C.count;for(let T=L,P=L+R;T<P;T+=3)y(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let M=new z,S=new z,b=new z,_=new z;function E(A){b.fromBufferAttribute(s,A),_.copy(b);let w=a[A];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),S.crossVectors(_,w);let L=S.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,L)}for(let A=0,w=n.count;A<w;++A)c[A]&&E(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Qt(f,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new z,tm=new z,nm=new tt,jn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ml.subVectors(n,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nm.getNormalMatrix(e),s=this.coplanarPoint(ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},im=0,Nt=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Ys,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Bl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new z,gl=new z,Uo=new z,Ho=new z,ha=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Ho.dot(this.direction),l=-Ho.dot(Uo),c=Ho.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gl).addScaledVector(Uo,f),d}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(u),_,E,A,w,C,L,R,T,P,N,U,O;if(M>=S&&M>=b?(A=l,L=h,P=p,O=g,l>=0?(_=c,E=u,w=f,C=d,R=x,T=m,N=y,U=v):(_=u,E=c,w=d,C=f,R=m,T=x,N=v,U=y)):S>=b?(A=c,L=f,P=x,O=y,c>=0?(_=u,E=l,w=d,C=h,R=m,T=p,N=v,U=g):(_=l,E=u,w=h,C=d,R=p,T=m,N=g,U=v)):(A=u,L=d,P=m,O=v,u>=0?(_=l,E=c,w=h,C=f,R=p,T=x,N=g,U=y):(_=c,E=l,w=f,C=h,R=x,T=p,N=y,U=g)),A===0)return null;let H=_/A,B=E/A,V=1/A,Q=w-H*L,re=C-B*L,J=R-H*P,ue=T-B*P,ce=N-H*O,pe=U-B*O,he=ce*ue-pe*J,Fe=Q*pe-re*ce,Mt=J*re-ue*Q;if(s){if(he<0||Fe<0||Mt<0)return null}else if((he<0||Fe<0||Mt<0)&&(he>0||Fe>0||Mt>0))return null;let Ze=he+Fe+Mt;if(Ze===0)return null;let dt=V*(he*L+Fe*P+Mt*O);return(Ze>0?dt<0:dt>0)?null:this.at(dt/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class extends Nt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xh=new st,$i=new ha,Fo=new Li,qh=new z,Bo=new z,Oo=new z,zo=new z,xl=new z,Go=new z,Yh=new z,Vo=new z,G=class extends Xt{constructor(e=new Ht,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(xl.fromBufferAttribute(h,e),o?Go.addScaledVector(xl,u):Go.addScaledVector(xl.sub(t),u))}t.add(Go)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Fo.containsPoint($i.origin)===!1&&($i.intersectSphere(Fo,qh)===null||$i.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,S=v;M<S;M+=3){let b=a.getX(M),_=a.getX(M+1),E=a.getX(M+2);s=ko(this,g,e,n,c,u,h,b,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=ko(this,o,e,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,S=v;M<S;M+=3){let b=M,_=M+1,E=M+2;s=ko(this,g,e,n,c,u,h,b,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,M=m+2;s=ko(this,o,e,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sm(i,e,t,n,s,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function ko(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Bo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,zo);let u=sm(i,e,t,n,Bo,Oo,zo,Yh);if(u){let h=new z;Ii.getBarycoord(Yh,Bo,Oo,zo,h),s&&(u.uv=Ii.getInterpolatedAttribute(s,a,l,c,h,new se)),r&&(u.uv1=Ii.getInterpolatedAttribute(r,a,l,c,h,new se)),o&&(u.normal=Ii.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Ii.getNormal(Bo,Oo,zo,f.normal),u.face=f,u.barycoord=h}return u}var Rr=class extends wn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=fn,u=fn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new st,Zh=new st,Wo=[],Jh=new Gn,rm=new st,dr=new G,fr=new Li,Cr=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Jh.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),fr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Zh.multiplyMatrices(n,Is),dr.matrixWorld=Zh,dr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let l=Wo[o];l.instanceId=r,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,za,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ki=new Li,om=new se(.5,.5),Xo=new z,Di=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,g-p,S-y).normalize(),s[1].setComponents(c+o,d+u,g+p,S+y).normalize(),s[2].setComponents(c+a,d+h,g+x,S+v).normalize(),s[3].setComponents(c-a,d-h,g-x,S-v).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,S-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,S-M).normalize(),t===zn)s[5].setComponents(c+l,d+f,g+m,S+M).normalize();else if(t===Fs)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=om.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new st,da=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Pr=class extends wn{constructor(e=[],t=ls,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pn=class extends wn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends wn{constructor(e,t,n=ei,s,r,o,a=fn,l=fn,c,u=Mi,h=1){if(u!==Mi&&u!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ir=class extends vi{constructor(e,t=ei,n=ls,s,r,o=fn,a=fn,l,c=Mi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lr=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function p(x,m,g,y,v,M,S,b,_,E,A){let w=M/_,C=S/E,L=M/2,R=S/2,T=b/2,P=_+1,N=E+1,U=0,O=0,H=new z;for(let B=0;B<N;B++){let V=B*C-R;for(let Q=0;Q<P;Q++){let re=Q*w-L;H[x]=re*y,H[m]=V*v,H[g]=T,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=b>0?1:-1,u.push(H.x,H.y,H.z),h.push(Q/_),h.push(1-B/E),U+=1}}for(let B=0;B<E;B++)for(let V=0;V<_;V++){let Q=f+V+P*B,re=f+V+P*(B+1),J=f+(V+1)+P*(B+1),ue=f+(V+1)+P*B;l.push(Q,re,ue),l.push(re,J,ue),O+=6}a.addGroup(d,O,A),d+=O,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lt=class i extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,x=s+1,m=new z,g=new z;for(let y=0;y<=p;y++){let v=0,M=0,S=0,b=0;if(y<=n){let A=y/n,w=A*Math.PI/2;M=-u-e*Math.cos(w),S=e*Math.sin(w),b=-e*Math.cos(w),v=A*h}else if(y<=n+r){let A=(y-n)/r;M=-u+A*t,S=e,b=0,v=h+A*f}else{let A=(y-n-r)/n,w=A*Math.PI/2;M=u+e*Math.sin(w),S=e*Math.cos(w),b=e*Math.sin(w),v=h+f+A*h}let _=Math.max(0,Math.min(1,v/d)),E=0;y===0?E=.5/s:y===p&&(E=-.5/s);for(let A=0;A<=s;A++){let w=A/s,C=w*Math.PI*2,L=Math.sin(C),R=Math.cos(C);g.x=-S*R,g.y=M,g.z=S*L,a.push(g.x,g.y,g.z),m.set(-S*R,b,S*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+E,_)}if(y>0){let A=(y-1)*x;for(let w=0;w<s;w++){let C=A+w,L=A+w+1,R=y*x+w,T=y*x+w+1;o.push(C,L,R),o.push(L,T,R)}}}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tt=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pe=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function y(){let M=new z,S=new z,b=0,_=(t-e)/n;for(let E=0;E<=r;E++){let A=[],w=E/r,C=w*(t-e)+e;for(let L=0;L<=s;L++){let R=L/s,T=R*l+a,P=Math.sin(T),N=Math.cos(T);S.x=C*P,S.y=-w*n+m,S.z=C*N,h.push(S.x,S.y,S.z),M.set(P,_,N).normalize(),f.push(M.x,M.y,M.z),d.push(R,1-w),A.push(p++)}x.push(A)}for(let E=0;E<s;E++)for(let A=0;A<r;A++){let w=x[A][E],C=x[A+1][E],L=x[A+1][E+1],R=x[A][E+1];(e>0||A!==0)&&(u.push(w,C,R),b+=3),(t>0||A!==r-1)&&(u.push(C,L,R),b+=3)}c.addGroup(g,b,0),g+=b}function v(M){let S=p,b=new se,_=new z,E=0,A=M===!0?e:t,w=M===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let T=L/s*l+a,P=Math.cos(T),N=Math.sin(T);_.x=A*N,_.y=m*w,_.z=A*P,h.push(_.x,_.y,_.z),f.push(0,w,0),b.x=P*.5+.5,b.y=N*.5*w+.5,d.push(b.x,b.y),p++}for(let L=0;L<s;L++){let R=S+L,T=C+L;M===!0?u.push(T,T+1,R):u.push(T+1,T,R),E+=3}c.addGroup(g,E,M===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new st;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ns=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fa=class extends ns{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Kh=new z,jh=new z,_l=new au,yl=new au,Ml=new au,Qn=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(jh.subVectors(s[0],s[1]).add(s[0]),c=jh);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),_l.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,m),yl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,m),Ml.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),yl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ml.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(_l.calc(l),yl.calc(l),Ml.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function am(i,e){let t=1-i;return t*t*e}function cm(i,e){return 2*(1-i)*i*e}function lm(i,e){return i*i*e}function xr(i,e,t,n){return am(i,e)+cm(i,t)+lm(i,n)}function um(i,e){let t=1-i;return t*t*t*e}function hm(i,e){let t=1-i;return 3*t*t*i*e}function dm(i,e){return 3*(1-i)*i*i*e}function fm(i,e){return i*i*i*e}function _r(i,e,t,n,s){return um(i,e)+hm(i,t)+dm(i,n)+fm(i,s)}var Dr=class extends Nn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(e,s.x,r.x,o.x,a.x),_r(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends Nn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(e,s.x,r.x,o.x,a.x),_r(e,s.y,r.y,o.y,a.y),_r(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends Nn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Nn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends Nn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends Nn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y),xr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Qh(a,l.x,c.x,u.x,h.x),Qh(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:Qn,CubicBezierCurve:Dr,CubicBezierCurve3:pa,EllipseCurve:ns,LineCurve:Nr,LineCurve3:ma,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:Hr,SplineCurve:Fr}),xa=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},is=class extends xa{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ur(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Dr(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ns(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ni=class extends is{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new is().fromJSON(s))}return this}};function pm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$d(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ym(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Br(r,o,t,a,l,c,0),o}function $d(i,e,t,n,s){let r;if(s===Pm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ed(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ed(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(zr(r),r=r.next),r}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||Zt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Br(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Sm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gm(i,n,s,r):mm(i)){e.push(l.i,i.i,c.i),zr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xm(ss(i),e),Br(i,e,t,n,s,r,2)):o===2&&_m(i,e,t,n,s,r):Br(ss(i),e,t,n,s,r,1);break}}}function mm(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&pr(s,a,r,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),g=wl(d,p,e,t,n),y=wl(x,m,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&pr(a,u,l,h,c,f,v.x,v.y)&&Zt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&pr(a,u,l,h,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&pr(a,u,l,h,c,f,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&pr(a,u,l,h,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gs(n,s)&&jd(n,t,t.next,s)&&Or(n,s)&&Or(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return ss(t)}function _m(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rm(o,a)){let l=Qd(o,a);o=ss(o,o.next),l=ss(l,l.next),Br(o,e,t,n,s,r,0),Br(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ym(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=$d(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(Mm);for(let r=0;r<s.length;r++)t=vm(s[r],t);return t}function Mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function vm(i,e){let t=Em(i,e);if(!t)return e;let n=Qd(t,i);return ss(n,n.next),ss(t,t.next)}function Em(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,t))return t;do{if(Gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Kd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Or(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&bm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function bm(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function Sm(i,e,t,n){let s=i;do s.z===0&&(s.z=wl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function wl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Kd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function pr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Kd(i,e,t,n,s,r,o,a)}function Rm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Am(i,e)&&(Or(i,e)&&Or(e,i)&&Cm(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||Gs(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gs(i,e){return i.x===e.x&&i.y===e.y}function jd(i,e,t,n){let s=Yo(Zt(i,e,t)),r=Yo(Zt(i,e,n)),o=Yo(Zt(t,n,i)),a=Yo(Zt(t,n,e));return!!(s!==r&&o!==a||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||o===0&&qo(t,i,n)||a===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function Am(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Or(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function Cm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qd(i,e){let t=Rl(i.i,i.x,i.y),n=Rl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ed(i,e,t,n){let s=Rl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Al=class{static triangulate(e,t,n=2){return pm(e,t,n)}},ji=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];td(e),nd(n,e);let o=e.length;t.forEach(td);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,nd(n,t[l]);let a=Al.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rs=class i extends Ht{constructor(e=new Ni([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Im,v,M=!1,S,b,_,E;if(g){v=g.getSpacedPoints(u),M=!0,f=!1;let le=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,le),b=new z,_=new z,E=new z}f||(m=0,d=0,p=0,x=0);let A=a.extractPoints(c),w=A.shape,C=A.holes;if(!ji.isClockWise(w)){w=w.reverse();for(let le=0,ye=C.length;le<ye;le++){let ge=C[le];ji.isClockWise(ge)&&(C[le]=ge.reverse())}}function R(le){let ge=10000000000000001e-36,Le=le[0];for(let we=1;we<=le.length;we++){let rt=we%le.length,Ve=le[rt],mt=Ve.x-Le.x,gt=Ve.y-Le.y,St=mt*mt+gt*gt,X=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Le.x),Math.abs(Le.y)),nn=ge*X*X;if(St<=nn){le.splice(rt,1),we--;continue}Le=Ve}}R(w),C.forEach(R);let T=C.length,P=w;for(let le=0;le<T;le++){let ye=C[le];w=w.concat(ye)}function N(le,ye,ge){return ye||Qe("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ye,ge)}let U=w.length;function O(le,ye,ge){let Le,we,rt,Ve=le.x-ye.x,mt=le.y-ye.y,gt=ge.x-le.x,St=ge.y-le.y,X=Ve*Ve+mt*mt,nn=Ve*St-mt*gt;if(Math.abs(nn)>Number.EPSILON){let ft=Math.sqrt(X),Bt=Math.sqrt(gt*gt+St*St),be=ye.x-mt/ft,$t=ye.y+Ve/ft,qe=ge.x-St/Bt,et=ge.y+gt/Bt,F=((qe-be)*St-(et-$t)*gt)/(Ve*St-mt*gt);Le=be+Ve*F-le.x,we=$t+mt*F-le.y;let I=Le*Le+we*we;if(I<=2)return new se(Le,we);rt=Math.sqrt(I/2)}else{let ft=!1;Ve>Number.EPSILON?gt>Number.EPSILON&&(ft=!0):Ve<-Number.EPSILON?gt<-Number.EPSILON&&(ft=!0):Math.sign(mt)===Math.sign(St)&&(ft=!0),ft?(Le=-mt,we=Ve,rt=Math.sqrt(X)):(Le=Ve,we=mt,rt=Math.sqrt(X/2))}return new se(Le/rt,we/rt)}let H=[];for(let le=0,ye=P.length,ge=ye-1,Le=le+1;le<ye;le++,ge++,Le++)ge===ye&&(ge=0),Le===ye&&(Le=0),H[le]=O(P[le],P[ge],P[Le]);let B=[],V,Q=H.concat();for(let le=0,ye=T;le<ye;le++){let ge=C[le];V=[];for(let Le=0,we=ge.length,rt=we-1,Ve=Le+1;Le<we;Le++,rt++,Ve++)rt===we&&(rt=0),Ve===we&&(Ve=0),V[Le]=O(ge[Le],ge[rt],ge[Ve]);B.push(V),Q=Q.concat(V)}let re;if(m===0)re=ji.triangulateShape(P,C);else{let le=[],ye=[];for(let ge=0;ge<m;ge++){let Le=ge/m,we=d*Math.cos(Le*Math.PI/2),rt=p*Math.sin(Le*Math.PI/2)+x;for(let Ve=0,mt=P.length;Ve<mt;Ve++){let gt=N(P[Ve],H[Ve],rt);Fe(gt.x,gt.y,-we),Le===0&&le.push(gt)}for(let Ve=0,mt=T;Ve<mt;Ve++){let gt=C[Ve];V=B[Ve];let St=[];for(let X=0,nn=gt.length;X<nn;X++){let ft=N(gt[X],V[X],rt);Fe(ft.x,ft.y,-we),Le===0&&St.push(ft)}Le===0&&ye.push(St)}}re=ji.triangulateShape(le,ye)}let J=re.length,ue=p+x;for(let le=0;le<U;le++){let ye=f?N(w[le],Q[le],ue):w[le];M?(_.copy(S.normals[0]).multiplyScalar(ye.x),b.copy(S.binormals[0]).multiplyScalar(ye.y),E.copy(v[0]).add(_).add(b),Fe(E.x,E.y,E.z)):Fe(ye.x,ye.y,0)}for(let le=1;le<=u;le++)for(let ye=0;ye<U;ye++){let ge=f?N(w[ye],Q[ye],ue):w[ye];M?(_.copy(S.normals[le]).multiplyScalar(ge.x),b.copy(S.binormals[le]).multiplyScalar(ge.y),E.copy(v[le]).add(_).add(b),Fe(E.x,E.y,E.z)):Fe(ge.x,ge.y,h/u*le)}for(let le=m-1;le>=0;le--){let ye=le/m,ge=d*Math.cos(ye*Math.PI/2),Le=p*Math.sin(ye*Math.PI/2)+x;for(let we=0,rt=P.length;we<rt;we++){let Ve=N(P[we],H[we],Le);Fe(Ve.x,Ve.y,h+ge)}for(let we=0,rt=C.length;we<rt;we++){let Ve=C[we];V=B[we];for(let mt=0,gt=Ve.length;mt<gt;mt++){let St=N(Ve[mt],V[mt],Le);M?Fe(St.x,St.y+v[u-1].y,v[u-1].x+ge):Fe(St.x,St.y,h+ge)}}}ce(),pe();function ce(){let le=s.length/3;if(f){let ye=0,ge=U*ye;for(let Le=0;Le<J;Le++){let we=re[Le];Mt(we[2]+ge,we[1]+ge,we[0]+ge)}ye=u+m*2,ge=U*ye;for(let Le=0;Le<J;Le++){let we=re[Le];Mt(we[0]+ge,we[1]+ge,we[2]+ge)}}else{for(let ye=0;ye<J;ye++){let ge=re[ye];Mt(ge[2],ge[1],ge[0])}for(let ye=0;ye<J;ye++){let ge=re[ye];Mt(ge[0]+U*u,ge[1]+U*u,ge[2]+U*u)}}n.addGroup(le,s.length/3-le,0)}function pe(){let le=s.length/3,ye=0;he(P,ye),ye+=P.length;for(let ge=0,Le=C.length;ge<Le;ge++){let we=C[ge];he(we,ye),ye+=we.length}n.addGroup(le,s.length/3-le,1)}function he(le,ye){let ge=le.length;for(;--ge>=0;){let Le=ge,we=ge-1;we<0&&(we=le.length-1);for(let rt=0,Ve=u+m*2;rt<Ve;rt++){let mt=U*rt,gt=U*(rt+1),St=ye+Le+mt,X=ye+we+mt,nn=ye+we+gt,ft=ye+Le+gt;Ze(St,X,nn,ft)}}}function Fe(le,ye,ge){l.push(le),l.push(ye),l.push(ge)}function Mt(le,ye,ge){dt(le),dt(ye),dt(ge);let Le=s.length/3,we=y.generateTopUV(n,s,Le-3,Le-2,Le-1);pt(we[0]),pt(we[1]),pt(we[2])}function Ze(le,ye,ge,Le){dt(le),dt(ye),dt(Le),dt(ye),dt(ge),dt(Le);let we=s.length/3,rt=y.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);pt(rt[0]),pt(rt[1]),pt(rt[3]),pt(rt[1]),pt(rt[2]),pt(rt[3])}function dt(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function pt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ga[s.type]().fromJSON(s)),new i(n,e.options)}},Im={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(f,1-p),new se(x,1-g)]:[new se(a,1-l),new se(u,1-h),new se(d,1-p),new se(m,1-g)]}};function Lm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bt=class i extends Ht{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new z,f=new se,d=new z,p=new z,x=new z,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let v=n+y*u*s,M=Math.sin(v),S=Math.cos(v);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*M,h.y=e[b].y,h.z=e[b].x*S,o.push(h.x,h.y,h.z),f.x=y/t,f.y=b/(e.length-1),a.push(f.x,f.y);let _=l[3*b+0]*M,E=l[3*b+1],A=l[3*b+0]*S;c.push(_,E,A)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let M=v+y*e.length,S=M,b=M+e.length,_=M+e.length+1,E=M+1;r.push(S,b,E),r.push(_,E,b)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Un=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let v=0;v<c;v++){let M=v*h-r;p.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,M=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;d.push(v,M,b),d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jt=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,f=new z,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,S=e*Math.cos(M),b=Math.sqrt(e*e-S*S),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let A=E/t,w=s+A*r;h.x=-b*Math.cos(w),h.y=S,h.z=b*Math.sin(w),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(A+_,1-v),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=u[g][y+1],M=u[g][y],S=u[g+1][y],b=u[g+1][y+1];(g!==0||o>0)&&d.push(v,M,b),(g!==n-1||l<Math.PI)&&d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new z,d=new z,p=new z;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var oi=class i extends Ht{constructor(e=new Hr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new se,u=new z,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),g()}function m(v){u=e.getPointAt(v/t,u);let M=o.normals[v],S=o.binormals[v];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,E=Math.sin(_),A=-Math.cos(_);l.x=A*M.x+E*S.x,l.y=A*M.y+E*S.y,l.z=A*M.z+E*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let S=(s+1)*(v-1)+(M-1),b=(s+1)*v+(M-1),_=(s+1)*v+M,E=(s+1)*(v-1)+M;p.push(S,b,E),p.push(b,_,E)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(id(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var ef={clone:ds,merge:bn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Nt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_a=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends Nt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ie=class extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Gr=class extends Nt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Da,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends Nt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends Nt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},va=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:r=e,a=2*t-n;break;case Tl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sl:o=e,l=2*n-t;break;case Tl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+y*o[c+S]+v*o[l+S]+M*o[h+S];return r}},Ea=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},ba=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sa=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=h[g],v=h[g+1],M=e*f+p*2,S=u[M],b=u[M+1],_=Fm(n,t,y,S,s);r[p]=tf(_,x,v,b,m)}return r}};function tf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Hm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=tf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Hm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zo(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case aa:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break;case El:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zo(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zo(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&wp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=aa;var Hi=class extends Hn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=yr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ta.prototype.ValueTypeName="color";var wa=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};wa.prototype.ValueTypeName="number";var Ra=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Hn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=yr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="vector";var Ca=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Ca,Pa=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kr=class extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vl=new st,od=new z,ad=new z,Vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jo=new z,$o=new Wt,ii=new z,Wr=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jo,$o,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,$o,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Jo,$o,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,$o,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new z,cd=new se,ld=new se,gn=class extends Wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ld),t.subVectors(ld,cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cl=class extends Vs{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ks=class extends os{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Pl=class extends Vs{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Xr=class extends os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qr=class extends Wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Il=class extends Vs{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ds=-90,Ns=1,Xs=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new gn(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let o=new gn(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let a=new gn(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let l=new gn(Ds,Ns,e,t);l.layers=this.layers,this.add(l);let c=new gn(Ds,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ia=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",Bm=new RegExp("["+lu+"]","g"),uu="[^"+lu+"]",Om="[^"+lu.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",uu),Gm=/(WCOD+)?/.source.replace("WCOD",Om),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Wm=new RegExp("^"+zm+Gm+Vm+km+"$"),Xm=["material","materials","bones","map"],Ll=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){let t=Wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Ll;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WE=new Float32Array(1);var gu=class gu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gu.prototype.isMatrix2=!0;var Dl=gu;function hu(i,e,t,n){let s=qm(n);switch(t){case $l:return i*e;case za:return i*e/s.components*s.byteLength;case Ga:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case Va:return i*e*2/s.components*s.byteLength;case Kl:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case ka:return i*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ja:case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case to:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qm(i){switch(i){case Pn:case ql:return{byteLength:1,components:1};case Js:case Yl:case ti:return{byteLength:2,components:1};case Ba:case Oa:return{byteLength:2,components:4};case ei:case Fa:case kn:return{byteLength:4,components:1};case Zl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sx=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform float backgroundBlurriness;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,l_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,h_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,v_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,w_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Jm,alphahash_pars_fragment:$m,alphamap_fragment:Km,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:eg,aomap_fragment:tg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:cg,bumpmap_pars_fragment:lg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:fg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:xg,common:_g,defaultnormal_vertex:yg,displacementmap_pars_vertex:Mg,displacementmap_vertex:vg,emissivemap_fragment:Eg,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Tg,envmap_fragment:wg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Ag,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:zg,envmap_vertex:Pg,fog_vertex:Ig,fog_pars_vertex:Lg,fog_fragment:Dg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Hg,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Bg,lights_pars_begin:Og,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:kg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:$g,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:ex,map_fragment:tx,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ox,morphinstance_vertex:ax,morphcolor_vertex:cx,morphnormal_vertex:lx,morphtarget_pars_vertex:ux,morphtarget_vertex:hx,normal_fragment_begin:dx,normal_fragment_maps:fx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:vx,opaque_fragment:Ex,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:Tx,dithering_fragment:wx,dithering_pars_fragment:Rx,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Ix,shadowmap_vertex:Lx,shadowmask_pars_fragment:Dx,skinbase_vertex:Nx,skinning_pars_vertex:Ux,skinning_vertex:Hx,skinnormal_vertex:Fx,specularmap_fragment:Bx,specularmap_pars_fragment:Ox,tonemapping_fragment:zx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:kx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Yx,background_vert:Zx,background_frag:Jx,backgroundCube_vert:$x,backgroundCube_frag:Kx,cube_vert:jx,cube_frag:Qx,depth_vert:e_,depth_frag:t_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:o_,linedashed_frag:a_,meshbasic_vert:c_,meshbasic_frag:l_,meshlambert_vert:u_,meshlambert_frag:h_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:__,meshphysical_frag:y_,meshtoon_vert:M_,meshtoon_frag:v_,points_vert:E_,points_frag:b_,shadow_vert:S_,shadow_frag:T_,sprite_vert:w_,sprite_frag:R_},Ae={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ui={basic:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:bn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:bn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:bn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new te(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:bn([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:bn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:bn([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:bn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:bn([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:bn([Ae.common,Ae.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:bn([Ae.lights,Ae.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ui.physical={uniforms:bn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Mc={r:0,b:0,g:0},A_=new st,wf=new tt;wf.set(-1,0,0,0,1,0,0,0,1);function C_(i,e,t,n,s,r){let o=new te(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=e.get(v,M)}return v}function p(y){let v=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let M=d(v);M&&M.isCubeTexture?(c===void 0&&(c=new G(new xn(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:ds(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wf),c.material.toneMapped=yt.getTransfer(M.colorSpace)!==Pt,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new G(new Un(2,2),new Vn({name:"BackgroundMaterial",uniforms:ds(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=yt.getTransfer(M.colorSpace)!==Pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(Mc,cu(i)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function P_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,L,R,T,P){let N=!1,U=h(C,T,R,L);r!==U&&(r=U,c(r.object)),N=d(C,T,R,P),N&&p(C,T,R,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(C,L,R,T),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,L,R,T){let P=T.wireframe===!0,N=n[L.id];N===void 0&&(N={},n[L.id]=N);let U=C.isInstancedMesh===!0?C.id:0,O=N[U];O===void 0&&(O={},N[U]=O);let H=O[R.id];H===void 0&&(H={},O[R.id]=H);let B=H[P];return B===void 0&&(B=f(l()),H[P]=B),B}function f(C){let L=[],R=[],T=[];for(let P=0;P<t;P++)L[P]=0,R[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:T,object:C,attributes:{},index:null}}function d(C,L,R,T){let P=r.attributes,N=L.attributes,U=0,O=R.getAttributes();for(let H in O)if(O[H].location>=0){let V=P[H],Q=N[H];if(Q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),V===void 0||V.attribute!==Q||Q&&V.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==T}function p(C,L,R,T){let P={},N=L.attributes,U=0,O=R.getAttributes();for(let H in O)if(O[H].location>=0){let V=N[H];V===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));let Q={};Q.attribute=V,V&&V.data&&(Q.data=V.data),P[H]=Q,U++}r.attributes=P,r.attributesNum=U,r.index=T}function x(){let C=r.newAttributes;for(let L=0,R=C.length;L<R;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let R=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;R[C]=1,T[C]===0&&(i.enableVertexAttribArray(C),T[C]=1),P[C]!==L&&(i.vertexAttribDivisor(C,L),P[C]=L)}function y(){let C=r.newAttributes,L=r.enabledAttributes;for(let R=0,T=L.length;R<T;R++)L[R]!==C[R]&&(i.disableVertexAttribArray(R),L[R]=0)}function v(C,L,R,T,P,N,U){U===!0?i.vertexAttribIPointer(C,L,R,P,N):i.vertexAttribPointer(C,L,R,T,P,N)}function M(C,L,R,T){x();let P=T.attributes,N=R.getAttributes(),U=L.defaultAttributeValues;for(let O in N){let H=N[O];if(H.location>=0){let B=P[O];if(B===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),B!==void 0){let V=B.normalized,Q=B.itemSize,re=e.get(B);if(re===void 0)continue;let J=re.buffer,ue=re.type,ce=re.bytesPerElement,pe=ue===i.INT||ue===i.UNSIGNED_INT||B.gpuType===Fa;if(B.isInterleavedBufferAttribute){let he=B.data,Fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Mt=B.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ze=0;Ze<H.locationSize;Ze++)g(H.location+Ze,he.meshPerAttribute);C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ze=0;Ze<H.locationSize;Ze++)m(H.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ze=0;Ze<H.locationSize;Ze++)v(H.location+Ze,Q/H.locationSize,ue,V,Fe*ce,(Mt+Q/H.locationSize*Ze)*ce,pe)}else{if(B.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)g(H.location+he,B.meshPerAttribute);C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let he=0;he<H.locationSize;he++)m(H.location+he);i.bindBuffer(i.ARRAY_BUFFER,J);for(let he=0;he<H.locationSize;he++)v(H.location+he,Q/H.locationSize,ue,V,Q*ce,Q/H.locationSize*he*ce,pe)}}else if(U!==void 0){let V=U[O];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(H.location,V);break;case 3:i.vertexAttrib3fv(H.location,V);break;case 4:i.vertexAttrib4fv(H.location,V);break;default:i.vertexAttrib1fv(H.location,V)}}}}y()}function S(){A();for(let C in n){let L=n[C];for(let R in L){let T=L[R];for(let P in T){let N=T[P];for(let U in N)u(N[U].object),delete N[U];delete T[P]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let R in L){let T=L[R];for(let P in T){let N=T[P];for(let U in N)u(N[U].object),delete N[U];delete T[P]}}delete n[C.id]}function _(C){for(let L in n){let R=n[L];for(let T in R){let P=R[T];if(P[C.id]===void 0)continue;let N=P[C.id];for(let U in N)u(N[U].object),delete N[U];delete P[C.id]}}}function E(C){for(let L in n){let R=n[L],T=C.isInstancedMesh===!0?C.id:0,P=R[T];if(P!==void 0){for(let N in P){let U=P[N];for(let O in U)u(U[O].object),delete U[O];delete P[N]}delete R[T],Object.keys(R).length===0&&delete n[L]}}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function I_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function L_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ni&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==kn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:b}}function D_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,M=g.clippingState||null;l.value=M,M=u(p,f,v,d);for(let S=0;S!==v;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var oo=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:as});r.uniforms.tEquirect.value=t;let o=new G(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Tn),new Xs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sf=256,N_=3,U_=20,Rf=256,Af=16,H_=3,F_=new z,B_=new te,Ks=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new G(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=F_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(B_));let m=new Xs(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,su(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===Zs?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rf(e,!1,!1),n=Math.log2(e)-N_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ls||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O_(),this._integrationMaterial=z_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-H_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function rf(i,e,t){return new oo(i,{minFilter:Ei,generateMipmaps:e,type:ti,colorSpace:Mr,depthBuffer:t})}function ao(i,e,t){return new Vn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:_n,blending:as,depthTest:!1,depthWrite:!1})}function O_(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function z_(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function G_(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function of(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function af(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Na||d===Ua)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new oo(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Na||d===Ua,x=d===ls||d===Zs;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ks(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Ks(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Na?f.mapping=ls:d===Ua&&(f.mapping=Zs),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function k_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qi("WebGLRenderer: "+n+" extension not supported."),s}}}function W_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?wr:Tr,M=new v(Math.ceil(y/3)*6,1),S=M.array;if(x!==null){let _=x.array;g=x.version;for(let E=0,A=0;E<y;E+=3){let w=_[E+0],C=_[E+1],L=_[E+2];S[A++]=w,S[A++]=C,S[A++]=C,S[A++]=L,S[A++]=L,S[A++]=w}}else{g=m.version;for(let _=0,E=0;_<y;_+=3){let A=_+0,w=_+1,C=_+2;S[E++]=A,S[E++]=w,S[E++]=w,S[E++]=C,S[E++]=C,S[E++]=A}}M.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function X_(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function q_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y_(i,e,t){let n=new WeakMap,s=new Vt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*S*4*h),_=new br(b,M,S,h);_.type=kn,_.needsUpdate=!0;let E=v*4;for(let w=0;w<h;w++){let C=m[w],L=g[w],R=y[w],T=M*S*4*w;for(let P=0;P<C.count;P++){let N=P*E;d===!0&&(s.fromBufferAttribute(C,P),b[T+N+0]=s.x,b[T+N+1]=s.y,b[T+N+2]=s.z,b[T+N+3]=0),p===!0&&(s.fromBufferAttribute(L,P),b[T+N+4]=s.x,b[T+N+5]=s.y,b[T+N+6]=s.z,b[T+N+7]=0),x===!0&&(s.fromBufferAttribute(R,P),b[T+N+8]=s.x,b[T+N+9]=s.y,b[T+N+10]=s.z,b[T+N+11]=R.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new se(M,S)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Z_(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var J_={[Ol]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Jr]:"ACES_FILMIC_TONE_MAPPING",[kl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function $_(i,e,t,n,s,r){let o=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ht;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let h=new _a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,h),d=new qr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,v=[],M=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let _=0;_<v.length;_++){let E=v[_];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let b=o.width,_=o.height;v.length>0&&a===null&&(a=new Dn(b,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(b,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(A=>A.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new vi(b,_),r===!0&&(c.format=bi,c.type=us)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let A=0;A<v.length;A++){let w=v[A];w.setSize&&w.setSize(b,_),E&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===ci&&v.length===0)return!1;if(y=b,b!==null){let _=b.width,E=b.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=g,m=!0;let _=o,E=a;for(let A=0;A<v.length;A++){let w=v[A];w.enabled!==!1&&(w.render(S,E,_,b),w.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,h.defines={},yt.getTransfer(p)===Pt&&(h.defines.SRGB_TRANSFER="");let A=J_[x];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(y),S.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Cf=new wn,Pf=new vi(1,1),If=new Ir(1),Lf=new br,Df=new ua,Nf=new Pr,cf=[],lf=[],uf=new Float32Array(16),hf=new Float32Array(9),df=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),cn(t,n)}}function ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),cn(t,n)}}function iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;uf.set(n),i.uniformMatrix4fv(this.addr,!1,uf),cn(t,n)}}function sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Sc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sc(Pf):r=Cf,t.setTexture2D(e||r,s)}function fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Df,s)}function py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sc(If):r=Nf,t.setTextureCube(e||r,s)}function my(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lf,s)}function gy(i){switch(i){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return cy;case 36294:return ly;case 36295:return uy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function xy(i,e){i.uniform1fv(this.addr,e)}function _y(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function yy(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function My(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function vy(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ey(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function by(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sy(i,e){i.uniform1iv(this.addr,e)}function Ty(i,e){i.uniform2iv(this.addr,e)}function wy(i,e){i.uniform3iv(this.addr,e)}function Ry(i,e){i.uniform4iv(this.addr,e)}function Ay(i,e){i.uniform1uiv(this.addr,e)}function Cy(i,e){i.uniform2uiv(this.addr,e)}function Py(i,e){i.uniform3uiv(this.addr,e)}function Iy(i,e){i.uniform4uiv(this.addr,e)}function Ly(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sc(Pf):o=Cf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Dy(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Df,r[o])}function Ny(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sc(If):o=Nf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Uy(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lf,r[o])}function Hy(i){switch(i){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return My;case 35674:return vy;case 35675:return Ey;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return Ty;case 35668:case 35672:return wy;case 35669:case 35673:return Ry;case 5125:return Ay;case 36294:return Cy;case 36295:return Py;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}var yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gy(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hy(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function ff(i,e){i.seq.push(e),i.map[e.id]=e}function Fy(i,e,t){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ff(t,c===void 0?new yu(a,i,e):new Mu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new vu(a),ff(t,h)),t=h}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Fy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var By=37297,Oy=0;function zy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mf=new tt;function Gy(i){yt._getMatrix(mf,yt.workingColorSpace,i);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case vr:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zy(i.getShaderSource(e),a)}else return r}function Vy(i,e){let t=Gy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ky={[Ol]:"Linear",[zl]:"Reinhard",[Gl]:"Cineon",[Jr]:"ACESFilmic",[kl]:"AgX",[Wl]:"Neutral",[Vl]:"Custom"};function Wy(i,e){let t=ky[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new z;function Xy(){yt.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Yy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(i){return i.replace(Jy,$y)}function $y(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eu(t)}var Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(Ky,jy)}function jy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Qy={[Yr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function e1(i){return Qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t1={[Zs]:"ENVMAP_MODE_REFRACTION"};function n1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i1={[Da]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Ld]:"ENVMAP_BLENDING_ADD"};function s1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i1[i.combine]||"ENVMAP_BLENDING_NONE"}function r1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=e1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n1(t),h=s1(t),f=qy(t),d=Yy(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ro).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(x=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?ot.tonemapping_pars_fragment:"",t.toneMapping!==ci?Wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Vy("linearToOutputTexel",t.outputColorSpace),Xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=Eu(o),o=xf(o,t),o=_f(o,t),a=Eu(a),a=xf(a,t),a=_f(a,t),o=yf(o),a=yf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,v=g+m+a,M=pf(s,s.VERTEX_SHADER,y),S=pf(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(S)||"",T=C.trim(),P=L.trim(),N=R.trim(),U=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,S);else{let H=gf(s,M,"vertex"),B=gf(s,S,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+T+`
`+H+`
`+B)}else T!==""?Je("WebGLProgram: Program Info Log:",T):(P===""||N==="")&&(O=!1);O&&(w.diagnostics={runnable:U,programLog:T,vertexShader:{log:P,prefix:x},fragmentShader:{log:N,prefix:m}})}s.deleteShader(M),s.deleteShader(S),_=new $s(s,p),E=Zy(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,By)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var o1=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};function a1(i){return i===Bi||i===to||i===no}function c1(i,e,t,n,s,r){let o=new Sr,a=new bu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,A,w,C,L){let R=w.fog,T=C.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||P,N),O=f[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let B=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,V=B!==void 0?B.length:0,Q=0;T.morphAttributes.position!==void 0&&(Q=1),T.morphAttributes.normal!==void 0&&(Q=2),T.morphAttributes.color!==void 0&&(Q=3);let re,J,ue,ce;if(O){let Re=ui[O];re=Re.vertexShader,J=Re.fragmentShader}else{re=_.vertexShader,J=_.fragmentShader;let Re=a.getVertexShaderStage(_),Dt=a.getFragmentShaderStage(_);a.update(_,Re,Dt),ue=Re.id,ce=Dt.id}let pe=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Fe=C.isInstancedMesh===!0,Mt=C.isBatchedMesh===!0,Ze=!!_.map,dt=!!_.matcap,pt=!!U,le=pt&&U.isPMREMTexture===!0,ye=!!_.aoMap,ge=!!_.lightMap,Le=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,rt=!!_.displacementMap,Ve=!!_.emissiveMap,mt=!!_.metalnessMap,gt=!!_.roughnessMap,St=_.anisotropy>0,X=_.clearcoat>0,nn=_.diffuseRoughness>0,ft=_.dispersion>0,Bt=_.retroreflectivity>0,be=_.iridescence>0,$t=_.sheen>0,qe=_.transmission>0,et=St&&!!_.anisotropyMap,F=X&&!!_.clearcoatMap,I=X&&!!_.clearcoatNormalMap,Y=X&&!!_.clearcoatRoughnessMap,de=nn&&!!_.diffuseRoughnessMap,ae=be&&!!_.iridescenceMap,xe=be&&!!_.iridescenceThicknessMap,Se=$t&&!!_.sheenColorMap,ne=$t&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Me=!!_.specularColorMap,k=!!_.specularIntensityMap,oe=qe&&!!_.transmissionMap,ee=qe&&!!_.thicknessMap,ve=!!_.gradientMap,me=!!_.alphaMap,_e=_.alphaTest>0,ke=!!_.alphaHash,lt=!!_.extensions,fe=ci;_.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Xe=le?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ct={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:J,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Mt,batchingColor:Mt&&C._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&C.instanceColor!==null,instancingMorph:Fe&&C.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ze,matcap:dt,envMap:pt,envMapMode:pt&&U.mapping,envMapPMREM:le,envMapMaxLod:le?Xe.length-1:null,envMapSize:le?Xe[0].width:null,aoMap:ye,lightMap:ge,bumpMap:Le,normalMap:we,displacementMap:rt,emissiveMap:Ve,normalMapObjectSpace:we&&_.normalMapType===Ud,normalMapTangentSpace:we&&_.normalMapType===io,packedNormalMap:we&&_.normalMapType===io&&a1(_.normalMap.format),metalnessMap:mt,roughnessMap:gt,anisotropy:St,anisotropyMap:et,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:I,clearcoatRoughnessMap:Y,diffuseRoughness:nn,diffuseRoughnessMap:de,dispersion:ft,retroreflection:Bt,iridescence:be,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:$t,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:Me,specularIntensityMap:k,transmission:qe,transmissionMap:oe,thicknessMap:ee,gradientMap:ve,opaque:_.transparent===!1&&_.blending===Ys&&_.alphaToCoverage===!1,alphaMap:me,alphaTest:_e,alphaHash:ke,combine:_.combine,mapUv:Ze&&d(_.map.channel),aoMapUv:ye&&d(_.aoMap.channel),lightMapUv:ge&&d(_.lightMap.channel),bumpMapUv:Le&&d(_.bumpMap.channel),normalMapUv:we&&d(_.normalMap.channel),displacementMapUv:rt&&d(_.displacementMap.channel),emissiveMapUv:Ve&&d(_.emissiveMap.channel),metalnessMapUv:mt&&d(_.metalnessMap.channel),roughnessMapUv:gt&&d(_.roughnessMap.channel),anisotropyMapUv:et&&d(_.anisotropyMap.channel),clearcoatMapUv:F&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(_.sheenRoughnessMap.channel),specularMapUv:ie&&d(_.specularMap.channel),specularColorMapUv:Me&&d(_.specularColorMap.channel),specularIntensityMapUv:k&&d(_.specularIntensityMap.channel),transmissionMapUv:oe&&d(_.transmissionMap.channel),thicknessMapUv:ee&&d(_.thicknessMap.channel),alphaMapUv:me&&d(_.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(we||St),vertexNormals:!!T.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!T.attributes.uv&&(Ze||me),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||T.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ze&&_.map.isVideoTexture===!0&&yt.getTransfer(_.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&yt.getTransfer(_.emissiveMap.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zt,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:lt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&_.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)E.push(A),E.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let E=f[_.type],A;if(E){let w=ui[E];A=ef.clone(w.uniforms)}else A=_.uniforms;return A}function v(_,E){let A=u.get(E);return A!==void 0?++A.usedTimes:(A=new r1(i,E,_,s),c.push(A),u.set(E,A)),A}function M(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function l1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ef(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(f,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||u1),n.length>1&&n.sort(d||vf),s.length>1&&s.sort(d||vf)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function h1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ef,i.set(n,[o])):s>=r.length?(o=new Ef,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function d1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new te};break;case"SpotLight":t={position:new z,direction:new z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":t={color:new te,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function f1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p1=0;function m1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g1(i){let e=new d1,t=f1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new st,o=new st;function a(c){let u=0,h=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,M=0,S=0,b=0,_=0,E=0,A=0,w=0;c.sort(m1);for(let L=0,R=c.length;L<R;L++){let T=c[L],P=T.color,N=T.intensity,U=T.distance,O=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Bi?O=T.shadow.map.texture:O=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=P.r*N,h+=P.g*N,f+=P.b*N;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],N);w++}else if(T.isSunLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let B=T.shadow,V=t.get(T);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=O;let Q=B.getViewportCount();for(let re=0;re<Q;re++)n.sunShadowMatrix[x+re]=B.getMatrix(re),n.sunShadowCascade[x+re]=B._cascadeData[re];x+=Q,p++}n.sun[d]=H,d++}else if(T.isDirectionalLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let B=T.shadow,V=t.get(T);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=T.shadow.matrix,S++}n.directional[m]=H,m++}else if(T.isSpotLight){let H=e.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(P).multiplyScalar(N),H.distance=U,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[y]=H;let B=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,B.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[y]=B.matrix,T.castShadow){let V=t.get(T);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=O,_++}y++}else if(T.isRectAreaLight){let H=e.get(T);H.color.copy(P).multiplyScalar(N),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[v]=H,v++}else if(T.isPointLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let B=T.shadow,V=t.get(T);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=T.shadow.matrix,b++}n.point[g]=H,g++}else if(T.isHemisphereLight){let H=e.get(T);H.skyColor.copy(T.color).multiplyScalar(N),H.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[M]=H,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==v||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==E||C.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=v,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=E,C.numLightProbes=w,n.version=p1++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function bf(i){let e=new g1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function x1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bf(i),e.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`,M1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],v1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Sf=new st,so=new z,_u=new z;function E1(i,e,t){let n=new Di,s=new se,r=new se,o=new Vt,a=new ya,l=new Ma,c={},u=t.maxTextureSize,h={[ai]:_n,[_n]:ai,[zt]:zt},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:_1,fragmentShader:y1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ht;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new G(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let g=this.type;this.render=function(b,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===dd&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(as),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=g!==this.type;R&&_.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(P=>P.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,P=b.length;T<P;T++){let N=b[T],U=N.shadow;if(U===void 0){Je("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let O=U.getFrameExtents();s.multiply(O),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,U.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||R===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qs){if(N.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Dn(s.x,s.y,{format:Bi,type:ti,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new vi(s.x,s.y,kn),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=fn,U.map.depthTexture.magFilter=fn}else N.isPointLight?(U.map=new oo(s.x),U.map.depthTexture=new Ir(s.x,ei)):(U.map=new Dn(s.x,s.y),U.map.depthTexture=new vi(s.x,s.y,ei)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Mi,this.type===Yr?(U.map.depthTexture.compareFunction=H?Ql:jl,U.map.depthTexture.minFilter=Tn,U.map.depthTexture.magFilter=Tn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=fn,U.map.depthTexture.magFilter=fn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let B=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,E);let V=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let Q=0;Q<B;Q++){let re=U.getCamera(Q);if(N.isPointLight){let J=U.camera,ue=U.matrix,ce=N.distance||J.far;ce!==J.far&&(J.far=ce,J.updateProjectionMatrix()),so.setFromMatrixPosition(N.matrixWorld),J.position.copy(so),_u.copy(J.position),_u.add(M1[Q]),J.up.copy(v1[Q]),J.lookAt(_u),J.updateMatrixWorld(),ue.makeTranslation(-so.x,-so.y,-so.z),Sf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Sf,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(Q);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(o)}n=U.getFrustum(Q),M(_,E,re,N,V,this.type)}U.isPointLightShadow!==!0&&this.type===qs&&y(U,E),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,w,C)};function y(b,_){let E=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Dn(s.x,s.y,{format:Bi,type:ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,E,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,E,d,x,null)}function v(b,_,E,A){let w=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=w.uuid,R=_.uuid,T=c[L];T===void 0&&(T={},c[L]=T);let P=T[R];P===void 0&&(P=w.clone(),T[R]=P,_.addEventListener("dispose",S)),w=P}if(w.visible=_.visible,w.wireframe=_.wireframe,A===qs?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:h[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=E}return w}function M(b,_,E,A,w,C){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===qs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let T=e.update(b),P=b.material;if(Array.isArray(P)){let N=T.groups;for(let U=0,O=N.length;U<O;U++){let H=N[U],B=P[H.materialIndex];if(B&&B.visible){let V=v(b,B,A,C);b.onBeforeShadow(i,b,_,E,T,V,H),i.renderBufferDirect(E,null,T,V,b,H),b.onAfterShadow(i,b,_,E,T,V,H)}}}else if(P.visible){let N=v(b,P,A,C);b.onBeforeShadow(i,b,_,E,T,N,null),i.renderBufferDirect(E,null,T,N,b,null),b.onAfterShadow(i,b,_,E,T,N,null)}}let R=b.children;for(let T=0,P=R.length;T<P;T++)M(R[T],_,E,A,w,C)}function S(b){b.target.removeEventListener("dispose",S);for(let E in c){let A=c[E],w=b.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function b1(i,e){function t(){let k=!1,oe=new Vt,ee=null,ve=new Vt(0,0,0,0);return{setMask:function(me){ee!==me&&!k&&(i.colorMask(me,me,me,me),ee=me)},setLocked:function(me){k=me},setClear:function(me,_e,ke,lt,fe){fe===!0&&(me*=lt,_e*=lt,ke*=lt),oe.set(me,_e,ke,lt),ve.equals(oe)===!1&&(i.clearColor(me,_e,ke,lt),ve.copy(oe))},reset:function(){k=!1,ee=null,ve.set(-1,0,0,0)}}}function n(){let k=!1,oe=!1,ee=null,ve=null,me=null;return{setReversed:function(_e){if(oe!==_e){let ke=e.get("EXT_clip_control");_e?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),oe=_e;let lt=me;me=null,this.setClear(lt)}},getReversed:function(){return oe},setTest:function(_e){_e?he(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(_e){ee!==_e&&!k&&(i.depthMask(_e),ee=_e)},setFunc:function(_e){if(oe&&(_e=qd[_e]),ve!==_e){switch(_e){case Qo:i.depthFunc(i.NEVER);break;case ea:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case na:i.depthFunc(i.EQUAL);break;case ia:i.depthFunc(i.GEQUAL);break;case sa:i.depthFunc(i.GREATER);break;case ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=_e}},setLocked:function(_e){k=_e},setClear:function(_e){me!==_e&&(me=_e,oe&&(_e=1-_e),i.clearDepth(_e))},reset:function(){k=!1,ee=null,ve=null,me=null,oe=!1}}}function s(){let k=!1,oe=null,ee=null,ve=null,me=null,_e=null,ke=null,lt=null,fe=null;return{setTest:function(Xe){k||(Xe?he(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Xe){oe!==Xe&&!k&&(i.stencilMask(Xe),oe=Xe)},setFunc:function(Xe,ct,Re){(ee!==Xe||ve!==ct||me!==Re)&&(i.stencilFunc(Xe,ct,Re),ee=Xe,ve=ct,me=Re)},setOp:function(Xe,ct,Re){(_e!==Xe||ke!==ct||lt!==Re)&&(i.stencilOp(Xe,ct,Re),_e=Xe,ke=ct,lt=Re)},setLocked:function(Xe){k=Xe},setClear:function(Xe){fe!==Xe&&(i.clearStencil(Xe),fe=Xe)},reset:function(){k=!1,oe=null,ee=null,ve=null,me=null,_e=null,ke=null,lt=null,fe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,S=null,b=null,_=null,E=new te(0,0,0),A=0,w=!1,C=null,L=null,R=null,T=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=O>=1):H.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=O>=2);let B=null,V={},Q=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),J=new Vt().fromArray(Q),ue=new Vt().fromArray(re);function ce(k,oe,ee,ve){let me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(k,_e),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ee;ke++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(oe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return _e}let pe={};pe[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Hs),Le(!1),we(Nl),he(i.CULL_FACE),ye(as);function he(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Fe(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Mt(k,oe){return f[k]!==oe?(i.bindFramebuffer(k,oe),f[k]=oe,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=oe),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ze(k,oe){let ee=p,ve=!1;if(k){ee=d.get(oe),ee===void 0&&(ee=[],d.set(oe,ee));let me=k.textures;if(ee.length!==me.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,ke=me.length;_e<ke;_e++)ee[_e]=i.COLOR_ATTACHMENT0+_e;ee.length=me.length,ve=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ee)}function dt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let pt={[cs]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};pt[gd]=i.MIN,pt[xd]=i.MAX;let le={[_d]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Ed]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(k,oe,ee,ve,me,_e,ke,lt,fe,Xe){if(k===as){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),k!==fd){if(k!==g||Xe!==w){if((y!==cs||S!==cs)&&(i.blendEquation(i.FUNC_ADD),y=cs,S=cs),Xe)switch(k){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",k);break}else switch(k){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",k);break}v=null,M=null,b=null,_=null,E.set(0,0,0),A=0,g=k,w=Xe}return}me=me||oe,_e=_e||ee,ke=ke||ve,(oe!==y||me!==S)&&(i.blendEquationSeparate(pt[oe],pt[me]),y=oe,S=me),(ee!==v||ve!==M||_e!==b||ke!==_)&&(i.blendFuncSeparate(le[ee],le[ve],le[_e],le[ke]),v=ee,M=ve,b=_e,_=ke),(lt.equals(E)===!1||fe!==A)&&(i.blendColor(lt.r,lt.g,lt.b,fe),E.copy(lt),A=fe),g=k,w=!1}function ge(k,oe){k.side===zt?Fe(i.CULL_FACE):he(i.CULL_FACE);let ee=k.side===_n;oe&&(ee=!ee),Le(ee),k.blending===Ys&&k.transparent===!1?ye(as):ye(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ve=k.stencilWrite;a.setTest(ve),ve&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(k){C!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),C=k)}function we(k){k!==ud?(he(i.CULL_FACE),k!==L&&(k===Nl?i.cullFace(i.BACK):k===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),L=k}function rt(k){k!==R&&(U&&i.lineWidth(k),R=k)}function Ve(k,oe,ee){k?(he(i.POLYGON_OFFSET_FILL),(T!==oe||P!==ee)&&(T=oe,P=ee,o.getReversed()&&(oe=-oe,ee=-ee),i.polygonOffset(oe,ee))):Fe(i.POLYGON_OFFSET_FILL)}function mt(k){k?he(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function gt(k){k===void 0&&(k=i.TEXTURE0+N-1),B!==k&&(i.activeTexture(k),B=k)}function St(k,oe,ee){ee===void 0&&(B===null?ee=i.TEXTURE0+N-1:ee=B);let ve=V[ee];ve===void 0&&(ve={type:void 0,texture:void 0},V[ee]=ve),(ve.type!==k||ve.texture!==oe)&&(B!==ee&&(i.activeTexture(ee),B=ee),i.bindTexture(k,oe||pe[k]),ve.type=k,ve.texture=oe)}function X(){let k=V[B];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Bt(){try{i.texSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function be(){try{i.texSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function et(){try{i.texStorage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function F(){try{i.texStorage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function I(){try{i.texImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Y(){try{i.texImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function de(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function ae(k,oe){h[k]!==oe&&(i.pixelStorei(k,oe),h[k]=oe)}function xe(k){J.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function Se(k){ue.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function ne(k,oe){let ee=c.get(oe);ee===void 0&&(ee=new WeakMap,c.set(oe,ee));let ve=ee.get(k);ve===void 0&&(ve=i.getUniformBlockIndex(oe,k.name),i.uniformBlockBinding(oe,ve,ve),ee.set(k,ve))}function ie(k,oe,ee){let me=c.get(oe).get(k);l[me]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ee),l[me]=ee)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,V={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,S=null,b=null,_=null,E=new te(0,0,0),A=0,w=!1,C=null,L=null,R=null,T=null,P=null,J.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Fe,bindFramebuffer:Mt,drawBuffers:Ze,useProgram:dt,setBlending:ye,setMaterial:ge,setFlipSided:Le,setCullFace:we,setLineWidth:rt,setPolygonOffset:Ve,setScissorTest:mt,activeTexture:gt,bindTexture:St,unbindTexture:X,compressedTexImage2D:nn,compressedTexImage3D:ft,texImage2D:I,texImage3D:Y,pixelStorei:ae,getParameter:de,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:et,texStorage3D:F,texSubImage2D:Bt,texSubImage3D:be,compressedTexSubImage2D:$t,compressedTexSubImage3D:qe,scissor:xe,viewport:Se,reset:Me}}function S1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(F=>p.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,I){return m?new OffscreenCanvas(F,I):Er("canvas")}function y(F,I,Y){let de=1,ae=et(F);if((ae.width>Y||ae.height>Y)&&(de=Y/Math.max(ae.width,ae.height)),de<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let xe=Math.floor(de*ae.width),Se=Math.floor(de*ae.height);f===void 0&&(f=g(xe,Se));let ne=I?g(xe,Se):f;return ne.width=xe,ne.height=Se,ne.getContext("2d").drawImage(F,0,0,xe,Se),Je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+Se+")."),ne}else return"data"in F&&Je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),F;return F}function v(F){return F.generateMipmaps}function M(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(F,I,Y,de,ae,xe=!1){if(F!==null){if(i[F]!==void 0)return i[F];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Se;de&&(Se=e.get("EXT_texture_norm16"),Se||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=I;if(I===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8),Y===i.UNSIGNED_SHORT&&Se&&(ne=Se.R16_EXT),Y===i.SHORT&&Se&&(ne=Se.R16_SNORM_EXT)),I===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),I===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8),Y===i.UNSIGNED_SHORT&&Se&&(ne=Se.RG16_EXT),Y===i.SHORT&&Se&&(ne=Se.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),I===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),I===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),I===i.RGB&&(Y===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGB16_EXT),Y===i.SHORT&&Se&&(ne=Se.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),I===i.RGBA){let ie=xe?vr:yt.getTransfer(ae);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=ie===Pt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGBA16_EXT),Y===i.SHORT&&Se&&(ne=Se.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(F,I){let Y;return F?I===null||I===ei||I===us?Y=i.DEPTH24_STENCIL8:I===kn?Y=i.DEPTH32F_STENCIL8:I===Js&&(Y=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ei||I===us?Y=i.DEPTH_COMPONENT24:I===kn?Y=i.DEPTH_COMPONENT32F:I===Js&&(Y=i.DEPTH_COMPONENT16),Y}function E(F,I){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==fn&&F.minFilter!==Tn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function A(F){let I=new WeakRef(F);n.get(F).__ref=I,p.add(I),x.register(F,I,I)}function w(F){let I=n.get(F).__ref;I!==void 0&&(p.delete(I),x.unregister(I))}function C(F){R(F.target)}function L(F){T(F.target)}function R(F){F.removeEventListener("dispose",C),w(F),N(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function T(F){F.removeEventListener("dispose",L),w(F),O(F)}function P(){for(let F of p){let I=F.deref();I!==void 0&&(I.isRenderTarget===!0?T(I):R(I))}p.clear(),h.clear()}function N(F){let I=n.get(F);if(I.__webglInit===void 0)return;let Y=F.source,de=d.get(Y);if(de){let ae=de[I.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&U(F),Object.keys(de).length===0&&d.delete(Y)}n.remove(F)}function U(F){let I=n.get(F);i.deleteTexture(I.__webglTexture);let Y=F.source,de=d.get(Y);delete de[I.__cacheKey],o.memory.textures--}function O(F){let I=n.get(F);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Y=F.depthTexture;if(Y&&Y.renderTarget===F&&R(Y),F.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(I.__webglFramebuffer[ae]))for(let xe=0;xe<I.__webglFramebuffer[ae].length;xe++)i.deleteFramebuffer(I.__webglFramebuffer[ae][xe]);else i.deleteFramebuffer(I.__webglFramebuffer[ae]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ae])}else{if(Array.isArray(I.__webglFramebuffer))for(let ae=0;ae<I.__webglFramebuffer.length;ae++)i.deleteFramebuffer(I.__webglFramebuffer[ae]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ae=0;ae<I.__webglColorRenderbuffer.length;ae++)I.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ae]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let de=F.textures;for(let ae=0,xe=de.length;ae<xe;ae++){let Se=n.get(de[ae]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(de[ae])}n.remove(F)}let H=0;function B(){H=0}function V(){return H}function Q(F){H=F}function re(){let F=H;return F>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,F}function J(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.mipmapsAutoUpdate),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function ue(F,I){let Y=n.get(F);if(F.isVideoTexture&&$t(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Y.__version!==F.version){let de=F.image;if(de===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Y,F,I);return}}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+I)}function ce(F,I){let Y=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){ge(Y,F,I);return}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+I)}function pe(F,I){let Y=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){ge(Y,F,I);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+I)}function he(F,I){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){Le(Y,F,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+I)}let Fe={[yi]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},Mt={[fn]:i.NEAREST,[Dd]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Ze={[Fd]:i.NEVER,[eu]:i.ALWAYS,[Bd]:i.LESS,[jl]:i.LEQUAL,[Od]:i.EQUAL,[Ql]:i.GEQUAL,[zd]:i.GREATER,[Gd]:i.NOTEQUAL};function dt(F,I){if(I.type===kn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Tn||I.magFilter===Ha||I.magFilter===$r||I.magFilter===Ei||I.minFilter===Tn||I.minFilter===Ha||I.minFilter===$r||I.minFilter===Ei)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Fe[I.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Fe[I.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Fe[I.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Mt[I.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Mt[I.minFilter]),I.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ze[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===fn||I.minFilter!==$r&&I.minFilter!==Ei||I.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function pt(F,I){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",C),A(I));let de=I.source,ae=d.get(de);ae===void 0&&(ae={},d.set(de,ae));let xe=J(I);if(xe!==F.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ae[xe].usedTimes++;let Se=ae[F.__cacheKey];Se!==void 0&&(ae[F.__cacheKey].usedTimes--,Se.usedTimes===0&&U(I)),F.__cacheKey=xe,F.__webglTexture=ae[xe].texture}return Y}function le(F,I,Y){return Math.floor(Math.floor(F/Y)/I)}function ye(F,I,Y,de){let xe=F.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,Y,de,I.data);else{xe.sort((k,oe)=>k.start-oe.start);let Se=0;for(let k=1;k<xe.length;k++){let oe=xe[Se],ee=xe[k],ve=oe.start+oe.count,me=le(ee.start,I.width,4),_e=le(oe.start,I.width,4);ee.start<=ve+1&&me===_e&&le(ee.start+ee.count-1,I.width,4)===me?oe.count=Math.max(oe.count,ee.start+ee.count-oe.start):(++Se,xe[Se]=ee)}xe.length=Se+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let k=0,oe=xe.length;k<oe;k++){let ee=xe[k],ve=Math.floor(ee.start/4),me=Math.ceil(ee.count/4),_e=ve%I.width,ke=Math.floor(ve/I.width),lt=me,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,_e,ke,lt,fe,Y,de,I.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ge(F,I,Y){let de=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(de=i.TEXTURE_3D);let ae=pt(F,I),xe=I.source;t.bindTexture(de,F.__webglTexture,i.TEXTURE0+Y);let Se=n.get(xe);if(xe.version!==Se.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let fe=yt.getPrimaries(yt.workingColorSpace),Xe=I.colorSpace===Wn?null:yt.getPrimaries(I.colorSpace),ct=I.colorSpace===Wn||fe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let ie=y(I.image,!1,s.maxTextureSize);ie=qe(I,ie);let Me=r.convert(I.format,I.colorSpace),k=r.convert(I.type),oe=b(I.internalFormat,Me,k,I.normalized,I.colorSpace,I.isVideoTexture);dt(de,I);let ee,ve=I.mipmaps,me=I.isVideoTexture!==!0,_e=Se.__version===void 0||ae===!0,ke=xe.dataReady,lt=E(I,ie);if(I.isDepthTexture)oe=_(I.format===bi,I.type),_e&&(me?t.texStorage2D(i.TEXTURE_2D,1,oe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,oe,ie.width,ie.height,0,Me,k,null));else if(I.isDataTexture)if(ve.length>0){me&&_e&&t.texStorage2D(i.TEXTURE_2D,lt,oe,ve[0].width,ve[0].height);for(let fe=0,Xe=ve.length;fe<Xe;fe++)ee=ve[fe],me?ke&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Me,k,ee.data):t.texImage2D(i.TEXTURE_2D,fe,oe,ee.width,ee.height,0,Me,k,ee.data);I.generateMipmaps=!1}else me?(_e&&t.texStorage2D(i.TEXTURE_2D,lt,oe,ie.width,ie.height),ke&&ye(I,ie,Me,k)):t.texImage2D(i.TEXTURE_2D,0,oe,ie.width,ie.height,0,Me,k,ie.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){me&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,oe,ve[0].width,ve[0].height,ie.depth);for(let fe=0,Xe=ve.length;fe<Xe;fe++)if(ee=ve[fe],I.format!==ni)if(Me!==null)if(me){if(ke)if(I.layerUpdates.size>0){let ct=hu(ee.width,ee.height,I.format,I.type);for(let Re of I.layerUpdates){let Dt=ee.data.subarray(Re*ct/ee.data.BYTES_PER_ELEMENT,(Re+1)*ct/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Re,ee.width,ee.height,1,Me,Dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ie.depth,Me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,oe,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ie.depth,Me,k,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,oe,ee.width,ee.height,ie.depth,0,Me,k,ee.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{me&&_e&&t.texStorage2D(i.TEXTURE_2D,lt,oe,ve[0].width,ve[0].height);for(let fe=0,Xe=ve.length;fe<Xe;fe++)ee=ve[fe],I.format!==ni?Me!==null?me?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,oe,ee.width,ee.height,0,ee.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ke&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,Me,k,ee.data):t.texImage2D(i.TEXTURE_2D,fe,oe,ee.width,ee.height,0,Me,k,ee.data)}else if(I.isDataArrayTexture)if(me){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,oe,ie.width,ie.height,ie.depth),ke)if(I.layerUpdates.size>0){let fe=hu(ie.width,ie.height,I.format,I.type);for(let Xe of I.layerUpdates){let ct=ie.data.subarray(Xe*fe/ie.data.BYTES_PER_ELEMENT,(Xe+1)*fe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ie.width,ie.height,1,Me,k,ct)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,k,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ie.width,ie.height,ie.depth,0,Me,k,ie.data);else if(I.isData3DTexture)me?(_e&&t.texStorage3D(i.TEXTURE_3D,lt,oe,ie.width,ie.height,ie.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,k,ie.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ie.width,ie.height,ie.depth,0,Me,k,ie.data);else if(I.isFramebufferTexture){if(_e)if(me)t.texStorage2D(i.TEXTURE_2D,lt,oe,ie.width,ie.height);else{let fe=ie.width,Xe=ie.height;for(let ct=0;ct<lt;ct++)t.texImage2D(i.TEXTURE_2D,ct,oe,fe,Xe,0,Me,k,null),fe>>=1,Xe>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ie.parentNode!==fe){fe.appendChild(ie),h.add(I),fe.onpaint=Xe=>{let ct=Xe.changedElements;for(let Re of h)ct.includes(Re.image)&&(Re.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let ct=i.RGBA,Re=i.RGBA,Dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Re,Dt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(me&&_e){let fe=et(ve[0]);t.texStorage2D(i.TEXTURE_2D,lt,oe,fe.width,fe.height)}for(let fe=0,Xe=ve.length;fe<Xe;fe++)ee=ve[fe],me?ke&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Me,k,ee):t.texImage2D(i.TEXTURE_2D,fe,oe,Me,k,ee);I.generateMipmaps=!1}else if(me){if(_e){let fe=et(ie);t.texStorage2D(i.TEXTURE_2D,lt,oe,fe.width,fe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,k,ie)}else t.texImage2D(i.TEXTURE_2D,0,oe,Me,k,ie);v(I)&&I.mipmapsAutoUpdate===!0&&M(de),Se.__version=xe.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function Le(F,I,Y){if(I.image.length!==6)return;let de=pt(F,I),ae=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Y);let xe=n.get(ae);if(ae.version!==xe.__version||de===!0){t.activeTexture(i.TEXTURE0+Y);let Se=yt.getPrimaries(yt.workingColorSpace),ne=I.colorSpace===Wn?null:yt.getPrimaries(I.colorSpace),ie=I.colorSpace===Wn||Se===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Me=I.isCompressedTexture||I.image[0].isCompressedTexture,k=I.image[0]&&I.image[0].isDataTexture,oe=[];for(let Re=0;Re<6;Re++)!Me&&!k?oe[Re]=y(I.image[Re],!0,s.maxCubemapSize):oe[Re]=k?I.image[Re].image:I.image[Re],oe[Re]=qe(I,oe[Re]);let ee=oe[0],ve=r.convert(I.format,I.colorSpace),me=r.convert(I.type),_e=b(I.internalFormat,ve,me,I.normalized,I.colorSpace),ke=I.isVideoTexture!==!0,lt=xe.__version===void 0||de===!0,fe=ae.dataReady,Xe=E(I,ee);dt(i.TEXTURE_CUBE_MAP,I);let ct;if(I.isDepthTexture){if(_e=_(I.format===bi,I.type),lt)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,ee.width,ee.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,ee.width,ee.height,0,ve,me,null)}else if(Me){ke&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,_e,ee.width,ee.height);for(let Re=0;Re<6;Re++){ct=oe[Re].mipmaps;for(let Dt=0;Dt<ct.length;Dt++){let un=ct[Dt];I.format!==ni?ve!==null?ke?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt,0,0,un.width,un.height,ve,un.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt,_e,un.width,un.height,0,un.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt,0,0,un.width,un.height,ve,me,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt,_e,un.width,un.height,0,ve,me,un.data)}}}else{if(ct=I.mipmaps,ke&&lt){ct.length>0&&Xe++;let Re=et(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,_e,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(k){ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,oe[Re].width,oe[Re].height,ve,me,oe[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,oe[Re].width,oe[Re].height,0,ve,me,oe[Re].data);for(let Dt=0;Dt<ct.length;Dt++){let Si=ct[Dt].image[Re].image;ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt+1,0,0,Si.width,Si.height,ve,me,Si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt+1,_e,Si.width,Si.height,0,ve,me,Si.data)}}else{ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ve,me,oe[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,ve,me,oe[Re]);for(let Dt=0;Dt<ct.length;Dt++){let un=ct[Dt];ke?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt+1,0,0,ve,me,un.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Dt+1,_e,ve,me,un.image[Re])}}}v(I)&&I.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xe.__version=ae.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function we(F,I,Y,de,ae,xe){let Se=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),ie=b(Y.internalFormat,Se,ne,Y.normalized,Y.colorSpace),Me=n.get(I),k=n.get(Y);if(k.__renderTarget=I,!Me.__hasExternalTextures){let oe=Math.max(1,I.width>>xe),ee=Math.max(1,I.height>>xe);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,ie,oe,ee,I.depth,0,Se,ne,null):t.texImage2D(ae,xe,ie,oe,ee,0,Se,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),be(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ae,k.__webglTexture,0,Bt(I)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ae,k.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(F,I,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,F),I.depthBuffer){let de=I.depthTexture,ae=de&&de.isDepthTexture?de.type:null,xe=_(I.stencilBuffer,ae),Se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(I),xe,I.width,I.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(I),xe,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,xe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,F)}else{let de=I.textures;for(let ae=0;ae<de.length;ae++){let xe=de[ae],Se=r.convert(xe.format,xe.colorSpace),ne=r.convert(xe.type),ie=b(xe.internalFormat,Se,ne,xe.normalized,xe.colorSpace);be(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(I),ie,I.width,I.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(I),ie,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ie,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(F,I,Y){let de=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(I.depthTexture);ae.__renderTarget=I;let xe=de?I.depthTexture.image[0]:I.depthTexture.image;(!ae.__webglTexture||xe.width!==I.width||xe.height!==I.height)&&(xe.width=I.width,xe.height=I.height,I.depthTexture.needsUpdate=!0),de?he(I.depthTexture,0):ue(I.depthTexture,0);let Se=ae.__webglTexture,ne=Bt(I),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Me=I.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===Mi)be(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Se,0);else if(I.depthTexture.format===bi)be(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(F){let I=n.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let de=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),de){let ae=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,de.removeEventListener("dispose",ae)};de.addEventListener("dispose",ae),I.__depthDisposeCallback=ae}I.__boundDepthTexture=de}if(F.depthTexture&&!I.__autoAllocateDepthBuffer)if(Y)for(let de=0;de<6;de++)Ve(I.__webglFramebuffer[de],F,de);else F.texture.mipmaps.length>0?Ve(I.__webglFramebuffer[0],F,0):Ve(I.__webglFramebuffer,F,0);else if(Y){I.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[de]),I.__webglDepthbuffer[de]===void 0)I.__webglDepthbuffer[de]=i.createRenderbuffer(),rt(I.__webglDepthbuffer[de],F,!1);else{let ae=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=I.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),rt(I.__webglDepthbuffer,F,!1);else{let ae=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(F,I,Y){let de=n.get(F);I!==void 0&&we(de.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&mt(F)}function St(F){let I=F.texture,Y=n.get(F),de=n.get(I);F.addEventListener("dispose",L),A(F);let ae=F.textures,xe=F.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=I.version,o.memory.textures++),xe){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(I.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let ie=0;ie<I.mipmaps.length;ie++)Y.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else Y.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(I.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<I.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ne=0,ie=ae.length;ne<ie;ne++){let Me=n.get(ae[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&be(F)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let ie=ae[ne];Y.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let Me=r.convert(ie.format,ie.colorSpace),k=r.convert(ie.type),oe=b(ie.internalFormat,Me,k,ie.normalized,ie.colorSpace,F.isXRRenderTarget===!0),ee=Bt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,oe,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(Y.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),dt(i.TEXTURE_CUBE_MAP,I);for(let ne=0;ne<6;ne++)if(I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)we(Y.__webglFramebuffer[ne][ie],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else we(Y.__webglFramebuffer[ne],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);v(I)?M(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ne=0,ie=ae.length;ne<ie;ne++){let Me=ae[ne],k=n.get(Me),oe=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(oe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,k.__webglTexture),dt(oe,Me),we(Y.__webglFramebuffer,F,Me,i.COLOR_ATTACHMENT0+ne,oe,0),v(Me)&&M(oe)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ne=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,de.__webglTexture),dt(ne,I),I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)we(Y.__webglFramebuffer[ie],F,I,i.COLOR_ATTACHMENT0,ne,ie);else we(Y.__webglFramebuffer,F,I,i.COLOR_ATTACHMENT0,ne,0);v(I)?M(ne):I.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&mt(F)}function X(F){let I=F.textures;for(let Y=0,de=I.length;Y<de;Y++){let ae=I[Y];if(v(ae)&&ae.mipmapsAutoUpdate===!0){let xe=S(F),Se=n.get(ae).__webglTexture;t.bindTexture(xe,Se),M(xe),t.unbindTexture()}}}let nn=[];function ft(F){if(F.samples>0){if(be(F)===!1){let I=F.textures,Y=F.width,de=F.height,ae=i.COLOR_BUFFER_BIT,xe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(F),ne=I.length>1;if(ne)for(let Me=0;Me<I.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<I.length;Me++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let k=n.get(I[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Y,de,0,0,Y,de,ae,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+Me),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&nn.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<I.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let k=n.get(I[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let I=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function Bt(F){return Math.min(s.maxSamples,F.samples)}function be(F){let I=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function $t(F){let I=o.render.frame;u.get(F)!==I&&(u.set(F,I),F.update())}function qe(F,I){let Y=F.colorSpace,de=F.format,ae=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==Mr&&Y!==Wn&&(yt.getTransfer(Y)===Pt?(de!==ni||ae!==Pn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",Y)),I}function et(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=B,this.getTextureUnits=V,this.setTextureUnits=Q,this.setTexture2D=ue,this.setTexture2DArray=ce,this.setTexture3D=pe,this.setTextureCube=he,this.rebindTextures=gt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=be,this.dispose=P}function T1(i,e){function t(n,s=Wn){let r,o=yt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ql)return i.BYTE;if(n===Yl)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Kl)return i.RGB;if(n===ni)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===za)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===eo)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===$a||n===Ka||n===ja||n===to||n===Qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ja)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===_c||n===no||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:w1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Tu,g={},y=t.getContextAttributes(),v=null,M=null,S=[],b=[],_=new se,E=null,A=null,w=new gn;w.viewport=new Vt;let C=new gn;C.viewport=new Vt;let L=[w,C],R=new Ia,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=S[J];return ue===void 0&&(ue=new zs,S[J]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=S[J];return ue===void 0&&(ue=new zs,S[J]=ue),ue.getGripSpace()},this.getHand=function(J){let ue=S[J];return ue===void 0&&(ue=new zs,S[J]=ue),ue.getHandSpace()};function N(J){let ue=b.indexOf(J.inputSource);if(ue===-1)return;let ce=S[ue];ce!==void 0&&(ce.update(J.inputSource,J.frame,c||o),ce.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let J=0;J<S.length;J++){let ue=b[J];ue!==null&&(b[J]=null,S[J].disconnect(ue))}T=null,P=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,M=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,pe=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=y.stencil?bi:Mi,pe=y.stencil?us:ei);let Fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Dn(f.textureWidth,f.textureHeight,{format:ni,type:Pn,depthTexture:new vi(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Dn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(J){for(let ue=0;ue<J.removed.length;ue++){let ce=J.removed[ue],pe=b.indexOf(ce);pe>=0&&(b[pe]=null,S[pe].disconnect(ce))}for(let ue=0;ue<J.added.length;ue++){let ce=J.added[ue],pe=b.indexOf(ce);if(pe===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=b.length){b.push(ce),pe=Fe;break}else if(b[Fe]===null){b[Fe]=ce,pe=Fe;break}if(pe===-1)break}let he=S[pe];he&&he.connect(ce)}}function H(J,ue){ue===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ue=J.near,ce=J.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),R.near=C.near=w.near=ue,R.far=C.far=w.far=ce,(T!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),T=R.near,P=R.far),R.layers.mask=J.layers.mask|6,w.layers.mask=R.layers.mask&-5,C.layers.mask=R.layers.mask&-3;let pe=J.parent,he=R.cameras;H(R,pe);for(let Fe=0;Fe<he.length;Fe++)H(he[Fe],pe);R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),B(J,R,pe)};function B(J,ue,ce){ce===null?J.matrix.copy(ue.matrixWorld):(J.matrix.copy(ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(ue.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ue.projectionMatrix),J.projectionMatrixInverse.copy(ue.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=es*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return g[J]};let V=null;function Q(J,ue){if(u=ue.getViewerPose(c||o),p=ue,u!==null){let ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let pe=!1;ce.length!==R.cameras.length&&(R.cameras.length=0,pe=!0);for(let Ze=0;Ze<ce.length;Ze++){let dt=ce[Ze],pt=null;if(d!==null)pt=d.getViewport(dt);else{let ye=h.getViewSubImage(f,dt);pt=ye.viewport,Ze===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let le=L[Ze];le===void 0&&(le=new gn,le.layers.enable(Ze),le.viewport=new Vt,L[Ze]=le),le.matrix.fromArray(dt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(dt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(pt.x,pt.y,pt.width,pt.height),Ze===0&&(R.matrix.copy(le.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pe===!0&&R.cameras.push(le)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ze=h.getDepthInformation(ce[0]);Ze&&Ze.isValid&&Ze.texture&&m.init(Ze,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ze=0;Ze<ce.length;Ze++){let dt=ce[Ze].camera;if(dt){let pt=g[dt];pt||(pt=new Lr,g[dt]=pt);let le=h.getCameraImage(dt);pt.sourceTexture=le}}}}for(let ce=0;ce<S.length;ce++){let pe=b[ce],he=S[ce];pe!==null&&he!==void 0&&he.update(pe,ue,c||o)}V&&V(J,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let re=new Tf;re.setAnimationLoop(Q),this.setAnimationLoop=function(J){V=J},this.dispose=function(){}}},A1=new st,Uf=new tt;Uf.set(-1,0,0,0,1,0,0,0,1);function C1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P1(i,e,t,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(y,S);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let v=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,_=M.length;b<_;b++){let E=M[b];if(Array.isArray(E))for(let A=0,w=E.length;A<w;A++)u(E[A],b,A,S);else u(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,M,S){if(f(y,v,M,S)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let A=0;A<_.length;A++){let w=_[A],C=x(w,!0);h(w,y.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function h(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function f(y,v,M,S){let b=y.value,_=v+"_"+M;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let E=S[_],A=!1;for(let w=0;w<b.length;w++)d(b[w],E,w)===!0&&(A=!0);return A}return d(b,S,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let S=v[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,S=16;for(let _=0,E=v.length;_<E;_++){let A=Array.isArray(v[_])?v[_]:[v[_]];for(let w=0,C=A.length;w<C;w++){let L=A[w],R=Array.isArray(L.value)?L.value:[L.value],T=Array.isArray(v[_])||Array.isArray(L.value),P=M;for(let U=0,O=R.length;U<O;U++){let H=R[U],B=x(H,T),V=M%S,Q=V%B.boundary,re=V+Q;M+=Q,re!==0&&S-re<B.storage&&(M+=S-re),U===0&&(P=M),M+=B.storage}let N=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new N((M-P)/Float32Array.BYTES_PER_ELEMENT),L.__offset=P}}let b=M%S;return b>0&&(M+=S-b),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function L1(){return li===null&&(li=new Rr(I1,16,16,Bi,ti),li.name="DFG_LUT",li.minFilter=Tn,li.magFilter=Tn,li.wrapS=si,li.wrapT=si,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Ec=class{constructor(e={}){let{canvas:t=kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([ka,Va,Ga]),g=new Set([Pn,ei,Js,us,Ba,Oa]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,_=[],E=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,L=null,R=null,T=null,P=null;this._outputColorSpace=Ut;let N=0,U=0,O=null,H=-1,B=null,V=new Vt,Q=new Vt,re=null,J=new te(0),ue=0,ce=t.width,pe=t.height,he=1,Fe=null,Mt=null,Ze=new Vt(0,0,ce,pe),dt=new Vt(0,0,ce,pe),pt=!1,le=new Di,ye=new da,ge=!1,Le=!1,we=new st,rt=new z,Ve=new Vt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function St(){return O===null?he:1}let X=n;function nn(D,W){return t.getContext(D,W)}let ft,Bt,be,$t,qe,et,F,I,Y,de,ae,xe,Se,ne,ie,Me,k,oe,ee,ve,me,_e,ke;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Re,!1),X===null){let W="webgl2";if(X=nn(W,D),X===null)throw nn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(D){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Qe("WebGLRenderer: "+D.message),D}function lt(){ft=new k_(X),ft.init(),me=new T1(X,ft),Bt=new L_(X,ft,e,me),be=new b1(X,ft),Bt.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),R=X.createFramebuffer(),T=X.createFramebuffer(),P=X.createFramebuffer(),$t=new q_(X),qe=new l1,et=new S1(X,ft,be,qe,Bt,me,$t),F=new V_(w),I=new Zm(X),_e=new P_(X,I),Y=new W_(X,I,$t,_e),de=new Z_(X,Y,I,_e,$t),oe=new Y_(X,Bt,et),ie=new D_(qe),ae=new c1(w,F,ft,Bt,_e,ie),xe=new C1(w,qe),Se=new h1,ne=new x1(ft),k=new C_(w,F,be,de,p,l),Me=new E1(w,de,Bt),ke=new P1(X,$t,Bt,be),ee=new I_(X,ft,$t),ve=new X_(X,ft,$t),$t.programs=ae.programs,w.capabilities=Bt,w.extensions=ft,w.properties=qe,w.renderLists=Se,w.shadowMap=Me,w.state=be,w.info=$t}x!==Pn&&(A=new $_(x,t.width,t.height,a,s,r));let fe=new wu(w,X);this.xr=fe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let D=ft.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ft.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(D){D!==void 0&&(he=D,this.setSize(ce,pe,!1))},this.getSize=function(D){return D.set(ce,pe)},this.setSize=function(D,W,$=!0){if(fe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=D,pe=W,t.width=Math.floor(D*he),t.height=Math.floor(W*he),$===!0&&(t.style.width=D+"px",t.style.height=W+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(ce*he,pe*he).floor()},this.setDrawingBufferSize=function(D,W,$){ce=D,pe=W,he=$,t.width=Math.floor(D*$),t.height=Math.floor(W*$),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(x===Pn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(V)},this.getViewport=function(D){return D.copy(Ze)},this.setViewport=function(D,W,$,q){D.isVector4?Ze.set(D.x,D.y,D.z,D.w):Ze.set(D,W,$,q),be.viewport(V.copy(Ze).multiplyScalar(St()).round())},this.getScissor=function(D){return D.copy(dt)},this.setScissor=function(D,W,$,q){D.isVector4?dt.set(D.x,D.y,D.z,D.w):dt.set(D,W,$,q),be.scissor(Q.copy(dt).multiplyScalar(St()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(D){be.setScissorTest(pt=D)},this.setOpaqueSort=function(D){Fe=D},this.setTransparentSort=function(D){Mt=D},this.getClearColor=function(D){return D.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,$=!0){let q=0;if(D){let Z=!1;if(O!==null){let Te=O.texture.format;Z=m.has(Te)}if(Z){let Te=O.texture.type,Ue=g.has(Te),Ee=k.getClearColor(),Ce=k.getClearAlpha(),ze=Ee.r,it=Ee.g,xt=Ee.b;Ue?(y[0]=ze,y[1]=it,y[2]=xt,y[3]=Ce,X.clearBufferuiv(X.COLOR,0,y)):(v[0]=ze,v[1]=it,v[2]=xt,v[3]=Ce,X.clearBufferiv(X.COLOR,0,v))}else q|=X.COLOR_BUFFER_BIT}W&&(q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&X.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),L=D},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),k.dispose(),Se.dispose(),ne.dispose(),et.dispose(),qe.dispose(),F.dispose(),de.dispose(),Y.dispose(),_e.dispose(),ke.dispose(),ae.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Eh),fe.removeEventListener("sessionend",bh),Xi.stop()};function Xe(D){D.preventDefault(),nu("WebGLRenderer: Context Lost."),C=!0}function ct(){nu("WebGLRenderer: Context Restored."),C=!1;let D=$t.autoReset,W=Me.enabled,$=Me.autoUpdate,q=Me.needsUpdate,Z=Me.type;lt(),$t.autoReset=D,Me.enabled=W,Me.autoUpdate=$,Me.needsUpdate=q,Me.type=Z}function Re(D){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Dt(D){let W=D.target;W.removeEventListener("dispose",Dt),un(W)}function un(D){Si(D),qe.remove(D)}function Si(D){let W=qe.get(D).programs;W!==void 0&&(W.forEach(function($){ae.releaseProgram($)}),D.isShaderMaterial&&ae.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,$,q,Z,Te){W===null&&(W=mt);let Ue=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=Ep(D,W,$,q,Z);be.setMaterial(q,Ue);let Ce=$.index,ze=1;if(q.wireframe===!0){if(Ce=Y.getWireframeAttribute($),Ce===void 0)return;ze=2}let it=$.drawRange,xt=$.attributes.position,Be=it.start*ze,_t=(it.start+it.count)*ze;Te!==null&&(Be=Math.max(Be,Te.start*ze),_t=Math.min(_t,(Te.start+Te.count)*ze)),Ce!==null?(Be=Math.max(Be,0),_t=Math.min(_t,Ce.count)):xt!=null&&(Be=Math.max(Be,0),_t=Math.min(_t,xt.count));let sn=_t-Be;if(sn<0||sn===1/0)return;_e.setup(Z,q,Ee,$,Ce);let Gt,Ot=ee;if(Ce!==null&&(Gt=I.get(Ce),Ot=ve,Ot.setIndex(Gt)),Z.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*St()),Ot.setMode(X.LINES)):Ot.setMode(X.TRIANGLES);else if(Z.isLine){let yn=q.linewidth;yn===void 0&&(yn=1),be.setLineWidth(yn*St()),Z.isLineSegments?Ot.setMode(X.LINES):Z.isLineLoop?Ot.setMode(X.LINE_LOOP):Ot.setMode(X.LINE_STRIP)}else Z.isPoints?Ot.setMode(X.POINTS):Z.isSprite&&Ot.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Ot.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let yn=Z._multiDrawStarts,Oe=Z._multiDrawCounts,Sn=Z._multiDrawCount,wt=Ce?I.get(Ce).bytesPerElement:1,qi=qe.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<Sn;Mn++)qi.setValue(X,"_gl_DrawID",Mn),Ot.render(yn[Mn]/wt,Oe[Mn])}else if(Z.isInstancedMesh)Ot.renderInstances(Be,sn,Z.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oe=Math.min($.instanceCount,yn);Ot.renderInstances(Be,sn,Oe)}else Ot.render(Be,sn)};function vh(D,W,$,q){L!==null&&D.isNodeMaterial&&L.setObject(q,D),ge===!0&&ie.setState(D,$,!1),D.transparent===!0&&D.side===zt&&D.forceSinglePass===!1?(D.side=_n,D.needsUpdate=!0,ar(D,W,q),D.side=ai,D.needsUpdate=!0,ar(D,W,q),D.side=zt):ar(D,W,q)}this.compile=function(D,W,$=null){$===null&&($=D),L!==null&&L.renderStart(D,W,$),b=ne.get($),b.init(W),E.push(b),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),D!==$&&D.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Le=this.localClippingEnabled,ge=ie.init(this.clippingPlanes,Le),ge===!0&&ie.setGlobalState(this.clippingPlanes,W),L!==null&&Me.render(b.state.shadowsArray,$,W);let q=new Set;return D.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){let Ee=Te[Ue];vh(Ee,$,W,Z),q.add(Ee)}else vh(Te,$,W,Z),q.add(Te)}),b=E.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(D,W,$=null){let q=this.compile(D,W,$);return new Promise(Z=>{function Te(){if(q.forEach(function(Ue){let Ce=qe.get(Ue).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(Ue)}),q.size===0){Z(D);return}setTimeout(Te,10)}ft.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Kc=null;function Mp(D){Kc&&Kc(D)}function Eh(){Xi.stop()}function bh(){Xi.start()}let Xi=new Tf;Xi.setAnimationLoop(Mp),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(D){Kc=D,fe.setAnimationLoop(D),D===null?Xi.stop():Xi.start()},fe.addEventListener("sessionstart",Eh),fe.addEventListener("sessionend",bh),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(D,W);let $=fe.enabled===!0&&fe.isPresenting===!0,q=A!==null&&(O===null||$)&&A.begin(w,O);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(W),W=fe.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,W,O),b=ne.get(D,E.length),b.init(W),b.state.textureUnits=et.getTextureUnits(),E.push(b),we.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ye.setFromArrayCamera(W):le.setFromProjectionMatrix(we,zn,W.reversedDepth),Le=this.localClippingEnabled,ge=ie.init(this.clippingPlanes,Le),S=Se.get(D,_.length),S.init(),_.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ue=w.xr.getDepthSensingMesh();Ue!==null&&jc(Ue,W,-1/0,w.sortObjects)}jc(D,W,0,w.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),w.sortObjects===!0&&S.sort(Fe,Mt),gt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,gt&&k.addToRenderList(S,D),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ie.beginShadows();let Z=b.state.shadowsArray;if(Me.render(Z,D,W),ge===!0&&ie.endShadows(),(q&&A.hasRenderPass())===!1){let Ue=S.opaque,Ee=S.transmissive;if(b.setupLights(),W.isArrayCamera){let Ce=W.cameras;if(Ee.length>0)for(let ze=0,it=Ce.length;ze<it;ze++){let xt=Ce[ze];Th(Ue,Ee,D,xt)}gt&&k.render(D);for(let ze=0,it=Ce.length;ze<it;ze++){let xt=Ce[ze];Sh(S,D,xt,xt.viewport)}}else Ee.length>0&&Th(Ue,Ee,D,W),gt&&k.render(D),Sh(S,D,W)}O!==null&&U===0&&(et.updateMultisampleRenderTarget(O),et.updateRenderTargetMipmap(O)),q&&A.end(w),D.isScene===!0&&D.onAfterRender(w,D,W),_e.resetDefaultState(),H=-1,B=null,E.pop(),E.length>0?(b=E[E.length-1],et.setTextureUnits(b.state.textureUnits),ge===!0&&ie.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,L!==null&&L.renderEnd()};function jc(D,W,$,q){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)$=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)b.pushLight(D),D.castShadow&&b.pushShadow(D);else if(D.isSprite){let Ue=W.isArrayCamera?ye:le;if(!D.frustumCulled||D.intersectsFrustum(Ue)){q&&Ve.setFromMatrixPosition(D.matrixWorld).applyMatrix4(we);let Ee=de.update(D),Ce=D.material;Ce.visible&&S.push(D,Ee,Ce,$,Ve.z,null,W)}}else if(D.isMesh||D.isLine||D.isPoints){let Ue=W.isArrayCamera?ye:le;if(!D.frustumCulled||D.intersectsFrustum(Ue)){let Ee=de.update(D),Ce=D.material;if(q&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ve.copy(D.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ve.copy(Ee.boundingSphere.center)),Ve.applyMatrix4(D.matrixWorld).applyMatrix4(we)),Array.isArray(Ce)){let ze=Ee.groups;for(let it=0,xt=ze.length;it<xt;it++){let Be=ze[it],_t=Ce[Be.materialIndex];_t&&_t.visible&&S.push(D,Ee,_t,$,Ve.z,Be,W)}}else Ce.visible&&S.push(D,Ee,Ce,$,Ve.z,null,W)}}}let Te=D.children;for(let Ue=0,Ee=Te.length;Ue<Ee;Ue++)jc(Te[Ue],W,$,q)}function Sh(D,W,$,q){let{opaque:Z,transmissive:Te,transparent:Ue}=D;b.setupLightsView($),ge===!0&&ie.setGlobalState(w.clippingPlanes,$),q&&be.viewport(V.copy(q)),Z.length>0&&wo(Z,W,$),Te.length>0&&wo(Te,W,$),Ue.length>0&&wo(Ue,W,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Th(D,W,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Be=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Dn(1,1,{generateMipmaps:!0,type:Be?ti:Pn,minFilter:Ei,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Te=b.state.transmissionRenderTarget[q.id],Ue=q.viewport||V;Te.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);let Ee=w.getRenderTarget(),Ce=w.getActiveCubeFace(),ze=w.getActiveMipmapLevel();w.setRenderTarget(Te),w.getClearColor(J),ue=w.getClearAlpha(),ue<1&&w.setClearColor(16777215,.5),w.clear(),gt&&k.render($);let it=w.toneMapping;w.toneMapping=ci;let xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),ge===!0&&ie.setGlobalState(w.clippingPlanes,q),wo(D,$,q),et.updateMultisampleRenderTarget(Te),et.updateRenderTargetMipmap(Te),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let _t=0,sn=W.length;_t<sn;_t++){let Gt=W[_t],{object:Ot,geometry:yn,material:Oe,group:Sn}=Gt;if(Oe.side===zt&&Ot.layers.test(q.layers)){let wt=Oe.side;Oe.side=_n,Oe.needsUpdate=!0,wh(Ot,$,q,yn,Oe,Sn),Oe.side=wt,Oe.needsUpdate=!0,Be=!0}}Be===!0&&(et.updateMultisampleRenderTarget(Te),et.updateRenderTargetMipmap(Te))}w.setRenderTarget(Ee,Ce,ze),w.setClearColor(J,ue),xt!==void 0&&(q.viewport=xt),w.toneMapping=it}function wo(D,W,$){let q=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,Te=D.length;Z<Te;Z++){let Ue=D[Z],{object:Ee,geometry:Ce,group:ze}=Ue,it=Ue.material;it.allowOverride===!0&&q!==null&&(it=q),Ee.layers.test($.layers)&&wh(Ee,W,$,Ce,it,ze)}}function wh(D,W,$,q,Z,Te){L!==null&&Z.isNodeMaterial&&L.setObject(D,Z),D.onBeforeRender(w,W,$,q,Z,Te),D.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Z.onBeforeRender(w,W,$,q,D,Te),Z.transparent===!0&&Z.side===zt&&Z.forceSinglePass===!1?(Z.side=_n,Z.needsUpdate=!0,w.renderBufferDirect($,W,q,Z,D,Te),Z.side=ai,Z.needsUpdate=!0,w.renderBufferDirect($,W,q,Z,D,Te),Z.side=zt):w.renderBufferDirect($,W,q,Z,D,Te),D.onAfterRender(w,W,$,q,Z,Te)}function Rh(D){let W=0;for(let $ of D)$.texture!==null&&W++;return W}function ar(D,W,$){W.isScene!==!0&&(W=mt);let q=qe.get(D),Z=b.state.lights,Te=b.state.shadowsArray,Ue=Z.state.version,Ee=ae.getParameters(D,Z.state,Te,W,$,b.state.lightProbeGridArray),Ce=ae.getProgramCacheKey(Ee),ze=q.programs;q.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,q.fog=W.fog;let it=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;q.envMap=F.get(D.envMap||q.environment,it),q.envMapRotation=q.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,ze===void 0&&(D.addEventListener("dispose",Dt),ze=new Map,q.programs=ze,q.programVariants=new Map);let xt=ze.get(Ce);if(xt!==void 0){if(q.currentProgram===xt&&q.lightsStateVersion===Ue)return Ch(D,Ee),xt}else Ee.uniforms=ae.getUniforms(D),L!==null&&D.isNodeMaterial&&L.build(D,$,Ee),D.onBeforeCompile(Ee,w),xt=ae.acquireProgram(Ee,Ce),ze.set(Ce,xt),q.uniforms=Ee.uniforms;let Be=q.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Be.clippingPlanes=ie.uniform),Ch(D,Ee),q.needsLights=Sp(D),q.lightsStateVersion=Ue,q.needsLights&&(Be.ambientLightColor.value=Z.state.ambient,Be.lightProbe.value=Z.state.probe,Be.sunLights.value=Z.state.sun,Be.sunLightShadows.value=Z.state.sunShadow,Be.directionalLights.value=Z.state.directional,Be.directionalLightShadows.value=Z.state.directionalShadow,Be.spotLights.value=Z.state.spot,Be.spotLightShadows.value=Z.state.spotShadow,Be.rectAreaLights.value=Z.state.rectArea,Be.ltc_1.value=Z.state.rectAreaLTC1,Be.ltc_2.value=Z.state.rectAreaLTC2,Be.pointLights.value=Z.state.point,Be.pointLightShadows.value=Z.state.pointShadow,Be.hemisphereLights.value=Z.state.hemi,Be.sunShadowMatrix.value=Z.state.sunShadowMatrix,Be.sunShadowCascade.value=Z.state.sunShadowCascade,Be.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Be.spotLightMatrix.value=Z.state.spotLightMatrix,Be.spotLightMap.value=Z.state.spotLightMap,Be.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Rh(b.state.lightProbeGridArray),q.currentProgram=xt,q.uniformsList=null,xt}function vp(D,W,$,q,Z){let Te=qe.get(D),Ue=Te.currentProgram.id+","+q+","+Z,Ee=Te.programVariants.get(Ue);return Ee===void 0?(Ee=ar(D,W,$),Te.programVariants.set(Ue,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=q,Te.toneMapping=Z),Ee}function Ah(D){if(D.uniformsList===null){let W=D.currentProgram.getUniforms();D.uniformsList=$s.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function Ch(D,W){let $=qe.get(D);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function Ep(D,W,$,q,Z){W.isScene!==!0&&(W=mt),et.resetTextureUnits();let Te=W.fog,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?W.environment:null,Ee=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:yt.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,ze=F.get(q.envMap||Ue,Ce),it=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!$.morphAttributes.position,_t=!!$.morphAttributes.normal,sn=!!$.morphAttributes.color,Gt=ci;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Gt=w.toneMapping);let Ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=Ot!==void 0?Ot.length:0,Oe=qe.get(q),Sn=b.state.lights;if(ge===!0&&(Le===!0||D!==B)){let Yt=D===B&&q.id===H;ie.setState(q,D,Yt)}let wt=!1,qi=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Sn.state.version||Z.isBatchedMesh&&Oe.batching===!1||!Z.isBatchedMesh&&Oe.batching===!0||Z.isBatchedMesh&&Oe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Oe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Oe.instancing===!1||!Z.isInstancedMesh&&Oe.instancing===!0||Z.isSkinnedMesh&&Oe.skinning===!1||!Z.isSkinnedMesh&&Oe.skinning===!0||Z.isInstancedMesh&&Oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Oe.instancingMorph===!1&&Z.morphTexture!==null||Oe.envMap!==ze||q.fog===!0&&Oe.fog!==Te||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ie.numPlanes||Oe.numIntersection!==ie.numIntersection)||Oe.vertexAlphas!==it||Oe.vertexTangents!==xt||Oe.morphTargets!==Be||Oe.morphNormals!==_t||Oe.morphColors!==sn||Oe.morphTargetsCount!==yn||Oe.numLightProbeGrids!==Rh(b.state.lightProbeGridArray)?wt=!0:(Oe.outputColorSpace!==Ee||Oe.toneMapping!==Gt)&&(qi=!0):(wt=!0,Oe.__version=q.version);let Mn=Oe.currentProgram;(wt===!0||qi===!0)&&(Mn=qi===!0?vp(q,W,Z,Ee,Gt):ar(q,W,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,Mn,Oe));let Ro=!1,Ti=!1,Yi=!1,Et=Mn.getUniforms(),mn=Oe.uniforms;if(be.useProgram(Mn.program)&&(Ro=!0,Ti=!0,Yi=!0),q.id!==H&&(H=q.id,Ti=!0),Ro||B!==D){be.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Et.setValue(X,"projectionMatrix",D.projectionMatrix),Et.setValue(X,"viewMatrix",D.matrixWorldInverse);let hn=Et.map.cameraPosition;hn!==void 0&&hn.setValue(X,rt.setFromMatrixPosition(D.matrixWorld)),Bt.logarithmicDepthBuffer&&Et.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),B!==D&&(B=D,Ti=!0,Yi=!0)}if(Oe.needsLights&&(Sn.state.sunShadowMap.length>0&&Et.setValue(X,"sunShadowMap",Sn.state.sunShadowMap,et),Sn.state.directionalShadowMap.length>0&&Et.setValue(X,"directionalShadowMap",Sn.state.directionalShadowMap,et),Sn.state.spotShadowMap.length>0&&Et.setValue(X,"spotShadowMap",Sn.state.spotShadowMap,et),Sn.state.pointShadowMap.length>0&&Et.setValue(X,"pointShadowMap",Sn.state.pointShadowMap,et)),Z.isSkinnedMesh){Et.setOptional(X,Z,"bindMatrix"),Et.setOptional(X,Z,"bindMatrixInverse");let Yt=Z.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Et.setValue(X,"boneTexture",Yt.boneTexture,et))}Z.isBatchedMesh&&(Et.setOptional(X,Z,"batchingTexture"),Et.setValue(X,"batchingTexture",Z._matricesTexture,et),Et.setOptional(X,Z,"batchingIdTexture"),Et.setValue(X,"batchingIdTexture",Z._indirectTexture,et),Et.setOptional(X,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Et.setValue(X,"batchingColorTexture",Z._colorsTexture,et));let Zn=$.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&oe.update(Z,$,Mn),(Ti||Oe.receiveShadow!==Z.receiveShadow)&&(Oe.receiveShadow=Z.receiveShadow,Et.setValue(X,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&W.environment!==null&&(mn.envMapIntensity.value=W.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=L1()),Ti){if(Et.setValue(X,"toneMappingExposure",w.toneMappingExposure),Oe.needsLights&&bp(mn,Yi),Te&&q.fog===!0&&xe.refreshFogUniforms(mn,Te),xe.refreshMaterialUniforms(mn,q,he,pe,b.state.transmissionRenderTarget[D.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Yt=M,hn=0;for(let di of b.state.lightProbeGridArray)di.texture!==null&&(Yt.textures[hn]=di.texture,Yt.min[hn]=di.boundingBox.min,Yt.max[hn]=di.boundingBox.max,Yt.resolution[hn]=di.resolution,hn++);for(let di in Yt)Yt[di].length=hn;mn.probesSH.value=Yt.textures,mn.probesMin.value=Yt.min,mn.probesMax.value=Yt.max,mn.probesResolution.value=Yt.resolution}$s.upload(X,Ah(Oe),mn,et)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($s.upload(X,Ah(Oe),mn,et),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(X,"center",Z.center),Et.setValue(X,"modelViewMatrix",Z.modelViewMatrix),Et.setValue(X,"normalMatrix",Z.normalMatrix),Et.setValue(X,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Yt=q.uniformsGroups;for(let hn=0,di=Yt.length;hn<di;hn++){let Ih=Yt[hn];ke.update(Ih,Mn),ke.bind(Ih,Mn)}}return Mn}function bp(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.sunLights.needsUpdate=W,D.sunLightShadows.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Sp(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(D,W,$){let q=qe.get(D);q.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qe.get(D.texture).__webglTexture=W,qe.get(D.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){let $=qe.get(D);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,$=0){O=D,N=W,U=$;let q=null,Z=!1,Te=!1;if(D){let Ee=qe.get(D);if(Ee.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(X.FRAMEBUFFER,Ee.__webglFramebuffer),V.copy(D.viewport),Q.copy(D.scissor),re=D.scissorTest,be.viewport(V),be.scissor(Q),be.setScissorTest(re),H=-1;return}else if(Ee.__webglFramebuffer===void 0)et.setupRenderTarget(D);else if(Ee.__hasExternalTextures)et.rebindTextures(D,qe.get(D.texture).__webglTexture,qe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let it=D.depthTexture;if(Ee.__boundDepthTexture!==it){if(it!==null&&qe.has(it)&&(D.width!==it.image.width||D.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(D)}}let Ce=D.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let ze=qe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ze[W])?q=ze[W][$]:q=ze[W],Z=!0):D.samples>0&&et.useMultisampledRTT(D)===!1?q=qe.get(D).__webglMultisampledFramebuffer:Array.isArray(ze)?q=ze[$]:q=ze,V.copy(D.viewport),Q.copy(D.scissor),re=D.scissorTest}else V.copy(Ze).multiplyScalar(he).floor(),Q.copy(dt).multiplyScalar(he).floor(),re=pt;if($!==0&&(q=R),be.bindFramebuffer(X.FRAMEBUFFER,q)&&be.drawBuffers(D,q),be.viewport(V),be.scissor(Q),be.setScissorTest(re),Z){let Ee=qe.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee.__webglTexture,$)}else if(Te){let Ee=W;for(let Ce=0;Ce<D.textures.length;Ce++){let ze=qe.get(D.textures[Ce]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ce,ze.__webglTexture,$,Ee)}}else if(D!==null&&$!==0){let Ee=qe.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ee.__webglTexture,$)}H=-1};function Ph(D){let W=qe.get(D);return(W.__readFormat!==D.format||W.__readType!==D.type)&&(W.__readFormat=D.format,W.__readType=D.type,W.__formatReadable=Bt.textureFormatReadable(D.format),W.__typeReadable=Bt.textureTypeReadable(D.type)),W}this.readRenderTargetPixels=function(D,W,$,q,Z,Te,Ue,Ee=0){if(!(D&&D.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){be.bindFramebuffer(X.FRAMEBUFFER,Ce);try{let ze=D.textures[Ee],it=ze.format,xt=ze.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);let Be=Ph(ze);if(Be.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-q&&$>=0&&$<=D.height-Z&&X.readPixels(W,$,q,Z,me.convert(it),me.convert(xt),Te)}finally{let ze=O!==null?qe.get(O).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(D,W,$,q,Z,Te,Ue,Ee=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(W>=0&&W<=D.width-q&&$>=0&&$<=D.height-Z){be.bindFramebuffer(X.FRAMEBUFFER,Ce);let ze=D.textures[Ee],it=ze.format,xt=ze.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);let Be=Ph(ze);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,_t),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(W,$,q,Z,me.convert(it),me.convert(xt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let sn=O!==null?qe.get(O).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,sn);let Gt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Xd(X,Gt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,_t),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(_t),X.deleteSync(Gt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(D.image.width*q),Te=Math.floor(D.image.height*q),Ue=W!==null?W.x:0,Ee=W!==null?W.y:0;et.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,$,0,0,Ue,Ee,Z,Te),be.unbindTexture()},this.copyTextureToTexture=function(D,W,$=null,q=null,Z=0,Te=0){let Ue,Ee,Ce,ze,it,xt,Be,_t,sn,Gt=D.isCompressedTexture?D.mipmaps[Te]:D.image;if($!==null)Ue=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,ze=$.min.x,it=$.min.y,xt=$.isBox3?$.min.z:0;else{let Et=Math.pow(2,-Z);Ue=Math.floor(Gt.width*Et),Ee=Math.floor(Gt.height*Et),D.isDataArrayTexture?Ce=Gt.depth:D.isData3DTexture?Ce=Math.floor(Gt.depth*Et):Ce=1,ze=0,it=0,xt=0}q!==null?(Be=q.x,_t=q.y,sn=q.z):(Be=0,_t=0,sn=0);let Ot=me.convert(W.format),yn=me.convert(W.type),Oe;W.isData3DTexture?(et.setTexture3D(W,0),Oe=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(et.setTexture2DArray(W,0),Oe=X.TEXTURE_2D_ARRAY):(et.setTexture2D(W,0),Oe=X.TEXTURE_2D),be.activeTexture(X.TEXTURE0),be.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),be.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),be.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Sn=be.getParameter(X.UNPACK_ROW_LENGTH),wt=be.getParameter(X.UNPACK_IMAGE_HEIGHT),qi=be.getParameter(X.UNPACK_SKIP_PIXELS),Mn=be.getParameter(X.UNPACK_SKIP_ROWS),Ro=be.getParameter(X.UNPACK_SKIP_IMAGES);be.pixelStorei(X.UNPACK_ROW_LENGTH,Gt.width),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Gt.height),be.pixelStorei(X.UNPACK_SKIP_PIXELS,ze),be.pixelStorei(X.UNPACK_SKIP_ROWS,it),be.pixelStorei(X.UNPACK_SKIP_IMAGES,xt);let Ti=D.isDataArrayTexture||D.isData3DTexture,Yi=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){let Et=qe.get(D),mn=qe.get(W),Zn=qe.get(Et.__renderTarget),Yt=qe.get(mn.__renderTarget);be.bindFramebuffer(X.READ_FRAMEBUFFER,Zn.__webglFramebuffer),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let hn=0;hn<Ce;hn++)Ti&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,Z,xt+hn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,Te,sn+hn)),X.blitFramebuffer(ze,it,ze+Ue,it+Ee,Be,_t,Be+Ue,_t+Ee,X.DEPTH_BUFFER_BIT,X.NEAREST);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Z!==0||D.isRenderTargetTexture||qe.has(D)){let Et=qe.get(D),mn=qe.get(W);be.bindFramebuffer(X.READ_FRAMEBUFFER,T),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,P);for(let Zn=0;Zn<Ce;Zn++)Ti?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Et.__webglTexture,Z,xt+Zn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Et.__webglTexture,Z),Yi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mn.__webglTexture,Te,sn+Zn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mn.__webglTexture,Te),Z!==0?X.blitFramebuffer(ze,it,ze+Ue,it+Ee,Be,_t,Be+Ue,_t+Ee,X.COLOR_BUFFER_BIT,X.NEAREST):Yi?X.copyTexSubImage3D(Oe,Te,Be,_t,sn+Zn,ze,it,Ue,Ee):X.copyTexSubImage2D(Oe,Te,Be,_t,ze,it,Ue,Ee);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Yi?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(Oe,Te,Be,_t,sn,Ue,Ee,Ce,Ot,yn,Gt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Oe,Te,Be,_t,sn,Ue,Ee,Ce,Ot,Gt.data):X.texSubImage3D(Oe,Te,Be,_t,sn,Ue,Ee,Ce,Ot,yn,Gt):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Te,Be,_t,Ue,Ee,Ot,yn,Gt.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Te,Be,_t,Gt.width,Gt.height,Ot,Gt.data):X.texSubImage2D(X.TEXTURE_2D,Te,Be,_t,Ue,Ee,Ot,yn,Gt);be.pixelStorei(X.UNPACK_ROW_LENGTH,Sn),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,wt),be.pixelStorei(X.UNPACK_SKIP_PIXELS,qi),be.pixelStorei(X.UNPACK_SKIP_ROWS,Mn),be.pixelStorei(X.UNPACK_SKIP_IMAGES,Ro),Te===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Oe),be.unbindTexture()},this.initRenderTarget=function(D){qe.get(D).__webglFramebuffer===void 0&&et.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?et.setTextureCube(D,0):D.isData3DTexture?et.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?et.setTexture2DArray(D,0):et.setTexture2D(D,0),be.unbindTexture()},this.resetState=function(){N=0,U=0,O=null,be.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Tc=class extends ts{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xn;e.deleteAttribute("uv");let t=new He({side:_n}),n=new He,s=new Xr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new G(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Cr(e,n,6),a=new Xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new G(e,Qs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new G(e,Qs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new G(e,Qs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new G(e,Qs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new G(e,Qs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new G(e,Qs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Qs(i){return new Gr({color:0,emissive:16777215,emissiveIntensity:i})}function Hf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Kt(i=512,e=1){let[t,n]=Hf(i,i),s=n.createImageData(i,i),r=1337,o=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<i*i;l++){let c=128+(o()-.5)*90*e;s.data[l*4]=s.data[l*4+1]=s.data[l*4+2]=c,s.data[l*4+3]=255}n.putImageData(s,0,0),n.filter="blur(0.6px)",n.drawImage(t,0,0);let a=new pn(t);return a.wrapS=a.wrapT=yi,a.repeat.set(3,3),a.colorSpace=Wn,a}function Ff(i=512){let[e,t]=Hf(i,i);t.fillStyle="#808080",t.fillRect(0,0,i,i);let n=99,s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<2600;o++){let a=s()*i,l=s()*i,c=2+s()*7,u=t.createRadialGradient(a,l,0,a,l,c),h=s()>.5?255:0;u.addColorStop(0,`rgba(${h},${h},${h},0.16)`),u.addColorStop(1,`rgba(${h},${h},${h},0)`),t.fillStyle=u,t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}let r=new pn(e);return r.wrapS=r.wrapT=yi,r.repeat.set(4,1),r.colorSpace=Wn,r}var co=new z;function Xn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;co.copy(e),co[n]=0,co.normalize();let c=.5*o/(o+a),u=1-co.angleTo(i)/l;return Math.sign(co[t])===1?u*c:a/(o+a)+c+c*(1-u)}var lo=class i extends xn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new z,m=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=Xn(x,c,"z","y",r,n),d[y+1]=1-Xn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Xn(x,c,"z","y",r,n),d[y+1]=1-Xn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-Xn(x,c,"x","z",r,e),d[y+1]=Xn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Xn(x,c,"x","z",r,e),d[y+1]=1-Xn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Xn(x,c,"x","y",r,e),d[y+1]=1-Xn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=Xn(x,c,"x","y",r,e),d[y+1]=1-Xn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Bf=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),e);function D1(i,e,t,n){return new se(i*Bf(Math.cos(n),2/t),e*Bf(Math.sin(n),2/t))}function ln(i,e,t,n,{rings:s=18,seg:r=128,flipU:o=!1}={}){let a=[],l=[],c=[];a.push(0,0,n(0,0)),l.push(.5,.5);for(let h=1;h<=s;h++){let f=h/s;for(let d=0;d<r;d++){let p=D1(i,e,t,d/r*Math.PI*2).multiplyScalar(f);a.push(p.x,p.y,n(p.x/i,p.y/e)),l.push(o?.5-p.x/(2*i):.5+p.x/(2*i),.5+p.y/(2*e))}}for(let h=0;h<r;h++)c.push(0,1+h,1+(h+1)%r);for(let h=1;h<s;h++){let f=1+(h-1)*r,d=1+h*r;for(let p=0;p<r;p++){let x=(p+1)%r;c.push(f+p,d+p,d+x,f+p,d+x,f+x)}}let u=new Ht;return u.setAttribute("position",new $e(a,3)),u.setAttribute("uv",new $e(l,2)),u.setIndex(c),u.computeVertexNormals(),u}var rw=Kt(),ow=Ff();function on(i=[22,28]){return new Vn({transparent:!0,depthWrite:!1,blending:Zr,uniforms:{uTime:{value:0},uColor:{value:new te(5941759)},uHover:{value:new se(-9,-9)},uHoverAmt:{value:0},uRipple:{value:new z(.5,.5,-10)},uSwipe:{value:new Vt(0,0,0,-10)},uEnabled:{value:1},uGrid:{value:new se(i[0],i[1])}},vertexShader:`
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
    `})}var fs={a:.33,b:.45,n:2.25,depth:.2,bevel:.075,bevelSize:.055,taper:.075},aw=fs.a+fs.bevelSize,cw=fs.b+fs.bevelSize,lw=fs.bevel,uw=fs.depth+2*fs.bevel;var ps={},Ke=(i,e)=>ps[i]||(ps[i]=e()),Ru=()=>Object.keys(ps);function Of(i){let e={},t=[];for(let n of i){let s=ps[n],r={};for(let[o,a]of Object.entries(s.attributes))r[o]={array:a.array,itemSize:a.itemSize,normalized:a.normalized},t.push(a.array.buffer);s.index&&t.push(s.index.array.buffer),e[n]={attrs:r,index:s.index?s.index.array:null,groups:s.groups},delete ps[n]}return{data:e,transfer:t}}function zf(i){for(let[e,t]of Object.entries(i)){if(ps[e])continue;let n=new Ht;for(let[s,r]of Object.entries(t.attrs))n.setAttribute(s,new Qt(r.array,r.itemSize,r.normalized));t.index&&n.setIndex(new Qt(t.index,1));for(let s of t.groups)n.addGroup(s.start,s.count,s.materialIndex);n.computeBoundingSphere(),n.computeBoundingBox(),ps[e]=n}}var An=(i,e,t,n)=>(s,r,o)=>Math.hypot(s-i,r-e,o-t)-n,Rt=(i,e,t,n,s,r)=>(o,a,l)=>{let c=(o-i)/n,u=(a-e)/s,h=(l-t)/r,f=Math.hypot(c,u,h),d=Math.hypot(c/n,u/s,h/r);return d<1e-9?-Math.min(n,s,r):f*(f-1)/d},je=(i,e,t,n,s,r,o)=>(a,l,c)=>{let u=a-i,h=l-e,f=c-t,d=n-i,p=s-e,x=r-t,m=Math.max(0,Math.min(1,(u*d+h*p+f*x)/(d*d+p*p+x*x)));return Math.hypot(u-d*m,h-p*m,f-x*m)-o},Oi=(i,e,t,n,s,r)=>(o,a,l)=>{let c=Math.hypot(a-e,l-t)-n+r,u=Math.abs(o-i)-s+r;return Math.min(Math.max(c,u),0)+Math.hypot(Math.max(c,0),Math.max(u,0))-r},At=(i,e,t,n,s,r,o)=>(a,l,c)=>{let u=Math.abs(a-i)-n+o,h=Math.abs(l-e)-s+o,f=Math.abs(c-t)-r+o;return Math.hypot(Math.max(u,0),Math.max(h,0),Math.max(f,0))+Math.min(Math.max(u,h,f),0)-o};function N1(i,e,t,n,s){let r=Math.abs(i)-t+s,o=Math.abs(e)-n+s;return Math.hypot(Math.max(r,0),Math.max(o,0))+Math.min(Math.max(r,o),0)-s}var ht=(i,e,t,n,s,r)=>(o,a,l)=>{let c=N1(o,l,i,e,t),u=(n+s)/2,h=(s-n)/2,f=c+r,d=Math.abs(a-u)-h+r;return Math.min(Math.max(f,d),0)+Math.hypot(Math.max(f,0),Math.max(d,0))-r};var De=(i,e,t)=>{if(t<=0)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25},K=(i,e,t)=>-De(-i,-e,t),er=(i,...e)=>(t,n,s)=>e.reduce((r,o,a)=>a===0?o(t,n,s):De(r,o(t,n,s),i),0);var U1=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function Ye(i,e,t,n,{classify:s=null,mix:r=null,uvScale:o=3}={}){let a=Math.ceil((t[0]-e[0])/n)+1,l=Math.ceil((t[1]-e[1])/n)+1,c=Math.ceil((t[2]-e[2])/n)+1,u=new Float32Array(a*l*c),h=(R,T,P)=>R+a*(T+l*P);for(let R=0;R<c;R++){let T=e[2]+R*n;for(let P=0;P<l;P++){let N=e[1]+P*n;for(let U=0;U<a;U++)u[h(U,P,R)]=i(e[0]+U*n,N,T)}}let f=new Int32Array((a-1)*(l-1)*(c-1)).fill(-1),d=(R,T,P)=>R+(a-1)*(T+(l-1)*P),p=[],x=new Float32Array(8);for(let R=0;R<c-1;R++)for(let T=0;T<l-1;T++)for(let P=0;P<a-1;P++){let N=0;for(let V=0;V<8;V++)x[V]=u[h(P+(V&1),T+(V>>1&1),R+(V>>2&1))],x[V]<0&&(N|=1<<V);if(N===0||N===255)continue;let U=0,O=0,H=0,B=0;for(let[V,Q]of U1){if(x[V]<0==x[Q]<0)continue;let re=x[V]/(x[V]-x[Q]);U+=(V&1)+((Q&1)-(V&1))*re,O+=(V>>1&1)+((Q>>1&1)-(V>>1&1))*re,H+=(V>>2&1)+((Q>>2&1)-(V>>2&1))*re,B++}f[d(P,T,R)]=p.length/3,p.push(e[0]+(P+U/B)*n,e[1]+(T+O/B)*n,e[2]+(R+H/B)*n)}let m=n*.25,g=(R,T,P,N)=>{N[0]=i(R+m,T,P)-i(R-m,T,P),N[1]=i(R,T+m,P)-i(R,T-m,P),N[2]=i(R,T,P+m)-i(R,T,P-m);let U=Math.hypot(N[0],N[1],N[2])||1;N[0]/=U,N[1]/=U,N[2]/=U},y=[0,0,0],v=new Float32Array(p.length);for(let R=0;R<p.length;R+=3){for(let T=0;T<2;T++){let P=i(p[R],p[R+1],p[R+2]);g(p[R],p[R+1],p[R+2],y);let N=Math.max(-n,Math.min(n,P));p[R]-=y[0]*N,p[R+1]-=y[1]*N,p[R+2]-=y[2]*N}g(p[R],p[R+1],p[R+2],y),v[R]=y[0],v[R+1]=y[1],v[R+2]=y[2]}let M=[],S=(R,T,P)=>{let N=p[R*3],U=p[R*3+1],O=p[R*3+2],H=p[T*3]-N,B=p[T*3+1]-U,V=p[T*3+2]-O,Q=p[P*3]-N,re=p[P*3+1]-U,J=p[P*3+2]-O,ue=B*J-V*re,ce=V*Q-H*J,pe=H*re-B*Q,he=v[R*3]+v[T*3]+v[P*3],Fe=v[R*3+1]+v[T*3+1]+v[P*3+1],Mt=v[R*3+2]+v[T*3+2]+v[P*3+2];ue*he+ce*Fe+pe*Mt<0?M.push(R,P,T):M.push(R,T,P)},b=(R,T,P,N)=>{R<0||T<0||P<0||N<0||(S(R,T,P),S(R,P,N))};for(let R=1;R<c-1;R++)for(let T=1;T<l-1;T++)for(let P=0;P<a-1;P++)u[h(P,T,R)]<0!=u[h(P+1,T,R)]<0&&b(f[d(P,T-1,R-1)],f[d(P,T,R-1)],f[d(P,T,R)],f[d(P,T-1,R)]);for(let R=1;R<c-1;R++)for(let T=0;T<l-1;T++)for(let P=1;P<a-1;P++)u[h(P,T,R)]<0!=u[h(P,T+1,R)]<0&&b(f[d(P-1,T,R-1)],f[d(P,T,R-1)],f[d(P,T,R)],f[d(P-1,T,R)]);for(let R=0;R<c-1;R++)for(let T=1;T<l-1;T++)for(let P=1;P<a-1;P++)u[h(P,T,R)]<0!=u[h(P,T,R+1)]<0&&b(f[d(P-1,T-1,R)],f[d(P,T-1,R)],f[d(P,T,R)],f[d(P-1,T,R)]);let _=new Float32Array(p.length/3*2);for(let R=0,T=0;R<p.length;R+=3,T+=2){let P=Math.abs(v[R]),N=Math.abs(v[R+1]),U=Math.abs(v[R+2]);P>=N&&P>=U?(_[T]=p[R+2]*o,_[T+1]=p[R+1]*o):N>=U?(_[T]=p[R]*o,_[T+1]=p[R+2]*o):(_[T]=p[R]*o,_[T+1]=p[R+1]*o)}let E=new Ht;if(E.setAttribute("position",new $e(p,3)),E.setAttribute("normal",new $e(v,3)),E.setAttribute("uv",new $e(_,2)),r){let R=new Float32Array(p.length/3);for(let T=0;T<p.length;T+=3)R[T/3]=r(p[T],p[T+1],p[T+2],v[T],v[T+1],v[T+2]);E.setAttribute("aMix",new $e(R,1))}if(!s)return E.setIndex(new Qt(Uint32Array.from(M),1)),E;let A=[];for(let R=0;R<M.length;R+=3){let T=M[R]*3,P=M[R+1]*3,N=M[R+2]*3,U=s((p[T]+p[P]+p[N])/3,(p[T+1]+p[P+1]+p[N+1])/3,(p[T+2]+p[P+2]+p[N+2])/3,(v[T]+v[P]+v[N])/3,(v[T+1]+v[P+1]+v[N+1])/3,(v[T+2]+v[P+2]+v[N+2])/3)||0;(A[U]||=[]).push(M[R],M[R+1],M[R+2])}let w=A.reduce((R,T)=>R+(T?T.length:0),0),C=new Uint32Array(w),L=0;return A.forEach((R,T)=>{!R||!R.length||(E.addGroup(L,R.length,T),C.set(R,L),L+=R.length)}),E.setIndex(new Qt(C,1)),E}function Ct(i,e,t,n=1){let s=e.clone(),r=0;for(let o=0;o<200&&r<n;o++){let a=i(s.x,s.y,s.z);if(a>-1e-4&&a<1e-4)break;let l=Math.max(Math.abs(a)*.7,1e-4)*Math.sign(-a);s.addScaledVector(t,l),r+=Math.abs(l)}return s}var H1=Kt(512,.7),Fn=(i,e,t)=>new z(i,e,t),F1=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function B1(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-liberty",t}function O1(){let i=new Ie({color:2829619,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08});return{bud:B1(i,{color:1316120,roughness:.6,metalness:0,clearcoat:.1}),silicone:new Ie({side:zt,color:1908258,roughness:.48,sheen:.5,sheenColor:new te(7041152),sheenRoughness:.5}),nozzleMesh:new He({color:328966,roughness:.9}),case:new Ie({color:1447706,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,bumpMap:H1,bumpScale:.05,sheen:.08,sheenColor:new te(5264476),sheenRoughness:.8}),inner:new Ie({color:526603,roughness:.38,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.45}),dark:new He({color:197380,roughness:1}),gold:new Ie({color:14264671,metalness:1,roughness:.25}),glass:new Ie({color:855568,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1})}}var tn={top:.1,bottom:-.5,wTop:.074,wBot:.064,t:.052,rr:.03},wc={c:Fn(-.105,.035,-.01),r:.138},hi={a:Fn(-.15,.01,.01),b:Fn(-.215,-.02,.05),r:.056};function z1(){let i=(o,a,l)=>{let c=Math.max(tn.bottom,Math.min(tn.top,a)),u=(c-tn.bottom)/(tn.top-tn.bottom),h=tn.wBot+(tn.wTop-tn.wBot)*u,d=Math.hypot(a-c,l)-h+tn.rr,p=Math.abs(o)-tn.t+tn.rr;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-tn.rr},e=An(wc.c.x,wc.c.y,wc.c.z,wc.r),t=je(hi.a.x,hi.a.y,hi.a.z,hi.b.x,hi.b.y,hi.b.z,hi.r),n=At(tn.t,tn.bottom+.075,0,.012,.018,.008,.007);return{f:(o,a,l)=>{let c=De(i(o,a,l),e(o,a,l),.07);return c=De(c,t(o,a,l),.05),c=K(c,-n(o,a,l),.003),c},mix:o=>F1(-.045,-.075,o)}}function G1(i,e){let t=new j,n=[new se(.03,0)];for(let o=0;o<=24;o++){let a=o/24;n.push(new se(.044+.062*Math.sin(Math.min(1,(1-a)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,a*5)),a*.12))}let s=e(new G(new bt(n,48).rotateZ(Math.PI/2),i.silicone),"tips");s.scale.set(1,1,1.12);let r=new G(new Tt(.036,28).rotateY(-Math.PI/2),i.nozzleMesh);return r.position.x=-.118,t.add(s,r),t}function V1(i,e,t){let n=z1(),s=Ke("liberty-bud",()=>Ye(n.f,[-.33,-.6,-.2],[.09,.22,.2],.0056,{mix:y=>n.mix(y)})),r=new j,o=t(new G(s,e.bud),"mics"),a=new j;a.add(G1(e,t));let l=new z().subVectors(hi.b,hi.a).normalize();a.position.copy(hi.b).addScaledVector(l,.01),a.quaternion.setFromUnitVectors(Fn(-1,0,0),l);let c=a.position.x,u=new j,h=[];for(let y=0;y<=16;y++)h.push(new se(.012+y/16*.1,-.018*Math.pow(1-y/16,1.5)));u.add(t(new G(new bt(h,48).rotateZ(Math.PI/2),e.driver),"driver"));let f=t(new G(new Pe(.042,.042,.035,32).rotateZ(Math.PI/2),e.magnet),"driver");f.position.x=.03,u.add(f),u.position.set(-.12,.03,0),u.visible=!1;let d=u.position.x,p=new G(ln(.052,.17,4,()=>0,{rings:10,seg:64}),on([7,26]));p.rotation.y=Math.PI/2,p.position.set(tn.t+.0015,-.06,0),p.userData.part="touch",p.userData.side=i==="R"?1:0,p.renderOrder=2;let x=new He({color:131586,roughness:1,emissive:new te(0)}),m=t(new G(new Lt(.006,.02,4,10),x),"mics");m.position.set(tn.t-.004,tn.bottom+.075,0);let g=t(new G(new Lt(.004,.024,4,10).rotateX(Math.PI/2),x),"mics");return g.position.set(0,tn.top+tn.wTop-.006,0),r.add(o,a,u,p,m,g),r.rotation.set(.1,0,-.08),r.position.y=.16,{group:r,head:o,tipGroup:a,driverGroup:u,touch:p,micMat:x,tipBase:c,drvBase:d}}var Au={hw:.6,hd:.47,r:.36,H:.9,LH:.34,rr:.24},Gf=.0105;function k1(){let{hw:i,hd:e,r:t,H:n,LH:s,rr:r}=Au,o=n-s,a=.03,l=.005,c=ht(i,e,t,0,n,r),u=(y,v,M)=>{let S=1+.045*Math.max(0,Math.min(1,(o-v)/o))-.02*Math.max(0,(v-o)/s),b=.04*Math.max(0,Math.min(1,(v-o)/s))*Math.max(0,1-(y/i)**2-(M/e)**2*.5);return c(y/S,v,M/S)*S-b},h=ht(i-a,e-a,t-a,o-.2,n-a-.01,Math.max(.03,r-a)),f=ht(i-a,e-a,t-a,o-.035,o+.2,.012),d=[-.26,.26].map(y=>{let v=Rt(y,o-.08,-.17,.16,.14,.17),M=je(y,o-.12,-.08,y,o-.2,.24,.085);return(S,b,_)=>De(v(S,b,_),M(S,b,_),.05)}),p=At(0,o-.085,e+.02,.12,.024,.06,.022),x=At(0,.1,e+.04,.05,.016,.06,.014);return{HB:o,outer:u,base:(y,v,M)=>{let S=K(u(y,v,M),v-(o-l),.008);return S=K(S,-f(y,v,M),.01),S=K(S,-Math.min(d[0](y,v,M),d[1](y,v,M)),.025),S=K(S,-p(y,v,M),.004),S=K(S,-x(y,v,M),.003),S},lid:(y,v,M)=>K(K(u(y,v,M),o+l-v,.008),-h(y,v,M),.012)}}function W1(i,e){let t=k1(),{hw:n,hd:s,H:r}=Au,o=t.HB,a=(y,v,M)=>t.outer(y,v,M)<-.012?1:0,l=.06,c=Ke("liberty-case",()=>Ye(t.base,[-n-l,-l,-s-l],[n+l,o+.02,s+l],Gf,{classify:a})),u=Ke("liberty-lid",()=>Ye(t.lid,[-n-l,o-.02,-s-l],[n+l,r+.08,s+l],Gf,{classify:a}).translate(0,-o,s)),h=new j;h.position.y=-1.02,h.add(e(new G(c,[i.case,i.inner]),"case"));let f=new j;f.position.set(0,o,-s),f.add(e(new G(u,[i.case,i.inner]),"case")),f.rotation.x=-1.9,h.add(f);for(let y of[-.26,.26])for(let v of[-.022,.022]){let M=new G(new Pe(.009,.009,.012,14),i.gold);M.position.set(y+v,o-.2-.085+.012,.2),h.add(M)}let d=Ct(t.base,Fn(0,o-.085,0),Fn(0,0,1),1).z,p=new G(new Lt(.018,.2,6,16).rotateZ(Math.PI/2),i.glass);p.scale.z=.4,p.position.set(0,o-.085,d+.004),p.userData.part="case",h.add(p);let x=[-.07,0,.07].map(y=>{let v=new G(new Lt(.008,.052,4,10).rotateZ(Math.PI/2),new It({color:0,toneMapped:!1}));return v.scale.z=.4,v.position.set(y,o-.085,d+.001),v.userData.part="case",h.add(v),v}),m=Ct(t.base,Fn(0,.1,0),Fn(0,0,1),1).z,g=new G(new Lt(.011,.07,4,12).rotateZ(Math.PI/2),i.dark);return g.scale.z=.3,g.position.set(0,.1,m-.004),h.add(g),{caseGroup:h,lidPivot:f,leds:x,HB:o}}function kf(){let i=O1(),e={},t=new j;t.name="earbuds";let n=(_,E)=>{_.userData.part=E,_.castShadow=!0;let A=w=>{let C=w.clone();return w.onBeforeCompile!==Nt.prototype.onBeforeCompile&&(C.onBeforeCompile=w.onBeforeCompile,C.customProgramCacheKey=w.customProgramCacheKey),C};_.material=Array.isArray(_.material)?_.material.map(A):A(_.material);for(let w of[_.material].flat())(e[E]||=new Set).add(w);return _},{caseGroup:s,lidPivot:r,leds:o,HB:a}=W1(i,n);t.add(s);let l={};for(let _ of["L","R"]){let E=_==="R"?1:-1,A=new j;A.position.set(E*.6,.12,.05);let w=new j,C=V1(_,i,n);C.group.scale.x=E,w.add(C.group),w.rotation.y=-E*.4,A.add(w),t.add(A),l[_]={...C,sideGroup:A,mount:w}}t.position.y=.1,t.scale.setScalar(1.12);let c=new te,u={},h=0,f=0,d=1,p=1,x="off",m=new te(16777215),g=0,y=0,v=0,M=[l.L.touch,l.R.touch],S=new Set([l.L.micMat,l.R.micMat]),b={root:t,sides:l,parts:e,touchPanel:l.R.touch,touchPanels:M,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.36,.5,.44],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.25,polar:1.35,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.4,maxR:12},anchors:{touch:()=>l.R.touch.localToWorld(Fn(0,.06,0)),mics:()=>l.L.head.localToWorld(Fn(tn.t,tn.bottom+.075,0)),tips:()=>l.R.tipGroup.localToWorld(Fn(-.13,0,0)),case:()=>s.localToWorld(Fn(.42,a*.6,Au.hd)),driver:()=>l.R.driverGroup.localToWorld(Fn(0,.09,0))},setExplode(_){f=_?1:0},toggleSwivel(){p=p?0:1},setExtend(){},setLed(_,E){x=_,E&&m.set(E)},setMicGlow(_){y=_?1:0},thump(_=1){v=Math.max(v,_)},ripple(_,E,A){(A||b.touchPanel).material.uniforms.uRipple.value.set(_.x,_.y,E)},swipe(_,E,A){b.touchPanel.material.uniforms.uSwipe.value.set(_,E,0,A)},get exploded(){return h},update(_,E,A){let w=1-Math.pow(.0015,_);h+=(f-h)*w*.9;let C=Vf(h);d+=(Math.max(p,C)-d)*w*.7,r.rotation.x=-1.9*Vf(d);for(let P of["L","R"]){let N=l[P],U=P==="R"?1:-1,O=Math.sin(E*1.1+(U>0?0:1.7))*.03;N.sideGroup.position.set(U*(.6+.3*C),.12+.3*C+O,.05),N.tipGroup.position.x=N.tipBase-.28*C,N.driverGroup.visible=C>.02,N.driverGroup.position.x=N.drvBase-.16*C;let H=1+v*.02;N.group.scale.set(U*H,H,H)}v*=Math.pow(.02,_);for(let[P,N]of Object.entries(e)){u[P]=(u[P]||0)+((b.hover===P?1:0)-(u[P]||0))*w,c.copy(b.accent).multiplyScalar(.13*u[P]);for(let U of N)U.emissive&&!S.has(U)&&U.emissive.copy(c)}for(let P of M){let N=P.material.uniforms;N.uTime.value=E,N.uColor.value.copy(b.accent),N.uHoverAmt.value+=((b.hover==="touch"?1:0)-N.uHoverAmt.value)*w,N.uEnabled.value+=((A.touchPanel?1:.15)-N.uEnabled.value)*w}g+=(y-g)*w;let L=g*(.55+.45*Math.sin(E*5));for(let P of S)P.emissive.copy(b.accent).multiplyScalar(L*1.6+.13*(u.mics||0));let R=A.caseBattery,T=R==null||R>=4?3:R>=2?2:1;o.forEach((P,N)=>{let U=0;x==="connected"?U=N<T?.9:0:x==="pairing"?U=Math.sin(E*12)>0?1:0:x==="charging"&&(U=N<T?.4+.6*(.5+.5*Math.sin(E*2-N*.6)):0),P.material.color.copy(m).multiplyScalar(U*3)})}};return t.traverse(_=>{_.isMesh&&_.userData.part&&b.pickables.push(_)}),b.pickables.push(...M.filter(_=>!b.pickables.includes(_))),b}var Vf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Yf=Kt(512,.7);function X1(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new pn(t);return n.colorSpace=Ut,n.anisotropy=4,n}var Wf=(i,e,t=9)=>X1(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),Zf={wfxm5:{body:{color:1052947,roughness:.16,clearcoat:1,clearcoatRoughness:.06},face:{color:1513499,roughness:.72,bump:.1},case:{color:1710878,roughness:.8,bump:.22},tip:"foam"},wfxm4:{body:{color:1316120,roughness:.58,clearcoat:.2,clearcoatRoughness:.5,bump:.08},face:{color:1052947,roughness:.45,clearcoat:.5},case:{color:1513499,roughness:.62,bump:.12},tip:"foam"},linkbuds:{body:{color:3421754,roughness:.82,bump:.2},face:{color:3421754,roughness:.82,bump:.2},case:{color:3619133,roughness:.82,bump:.22},tip:"silicone"}};function Rc(i){return new Ie({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Yf:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new te(5922408),sheenRoughness:.7})}var Cc=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function q1(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function Y1(i){let e=Zf[i];return{body:Rc(e.body),face:Rc(e.face),shell:q1(Rc(e.body),e.face),case:Rc(e.case),inner:new He({color:526346,roughness:.85}),foam:new He({color:1842464,roughness:1,bumpMap:Yf,bumpScale:.9}),silicone:new Ie({color:2303016,roughness:.5,sheen:.5,sheenColor:new te(7041152)}),sleeve:new He({color:2002802,roughness:.45}),copper:new Ie({color:13145208,metalness:.9,roughness:.32}),roseGrille:new Ie({map:Wf("#d7a894","#5a3b30",8),metalness:.7,roughness:.4}),darkGrille:new He({map:Wf("#2c2e32","#060607",7),roughness:.7}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1})}}function Cu(i,e,t){let n=new j,s=t(new G(new Pe(.05,.06,.12,32).rotateZ(Math.PI/2),e.inner),"tips");s.position.x=-.04,n.add(s);let r=[];if(i==="foam")for(let c=0;c<=24;c++){let u=c/24,h=.072+.014*Math.sin(Math.min(1,u/.7)*Math.PI*.5),f=u<.7?1:Math.sqrt(Math.max(0,1-((u-.7)/.3)**2));r.push(new se(Math.max(.036,h*(.45+.55*f)),u*.17))}else for(let c=0;c<=24;c++){let u=c/24;r.push(new se(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=t(new G(new bt(r,48).rotateZ(Math.PI/2),i==="foam"?e.foam:e.silicone),"tips");o.position.x=-.06,n.add(o);let a=new G(new Pe(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),e.sleeve);a.position.x=i==="foam"?-.215:-.185;let l=new G(new Tt(.03,24).rotateY(-Math.PI/2),e.inner);return l.position.x=a.position.x-.02,n.add(a,l),n}function Pu(i,e,t,n){let s=new G(ln(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),on([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function Iu(i,e){let t=new j,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new G(new bt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new G(new Pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var jt=(i,e,t)=>new z(i,e,t),Lu=.0058,uo=(i,e)=>(i.quaternion.setFromUnitVectors(jt(0,1,0),e),i),Z1=(i,e,t,n,s=.004)=>(r,o,a)=>{let l=r-i.x,c=o-i.y,u=a-i.z,h=l*e.x+c*e.y+u*e.z,d=Math.hypot(l-e.x*h,c-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s};function J1(i){let e=jt(0,1,0).addScaledVector(i,-i.y).normalize(),t=new z().crossVectors(i,e).normalize();return{up:e,fwd:t}}function Du(i,e,t){let n=new z().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(jt(-1,0,0),n)}function $1(){let i=jt(.93,.1,.36).normalize(),e=.112,t=Rt(0,0,0,.2,.214,.232),n=Rt(-.09,.025,-.045,.15,.158,.158),s=jt(-.1,.04,-.06),r=jt(-.212,.074,-.112),o=je(s.x,s.y,s.z,r.x,r.y,r.z,.05),{up:a,fwd:l}=J1(i),c=i.clone().multiplyScalar(e),u=c.clone().addScaledVector(a,-.072).addScaledVector(l,.072),h=jt(.015,.212,-.03),f=je(h.x-.022,h.y,h.z,h.x+.022,h.y,h.z,.007);return{f:(p,x,m)=>{let g=De(t(p,x,m),n(p,x,m),.06);return g=De(g,o(p,x,m),.05),g=K(g,p*i.x+x*i.y+m*i.z-e,.024),g=K(g,-f(p,x,m),.004),g},n:i,D:e,c0:c,up:a,fwd:l,micAt:u,topMic:h,sA:s,sB:r}}function K1(i,e,t){let n=$1(),s=Ke("xm5",()=>Ye(n.f,[-.3,-.24,-.29],[.17,.25,.26],Lu,{mix:(x,m,g,y,v,M)=>Cc(.84,.95,y*n.n.x+v*n.n.y+M*n.n.z)*Cc(n.D-.014,n.D-.004,x*n.n.x+m*n.n.y+g*n.n.z)})),r=new j,o=t(new G(s,e.shell),"mics"),a=new j;a.quaternion.setFromUnitVectors(jt(1,0,0),n.n),a.position.copy(n.c0).addScaledVector(n.n,.0015);let l=Pu(.15,.158,0,i);a.add(l);let c=e.roseGrille.clone();c.emissive=new te(0);let u=t(uo(new G(new Pe(.031,.031,.006,48),c),n.n),"mics");u.position.copy(n.micAt).addScaledVector(n.n,.0018);let h=uo(new G(new en(.032,.0025,8,48).rotateX(Math.PI/2),e.copper),n.n);h.position.copy(n.micAt).addScaledVector(n.n,.0018);let f=new G(new Lt(.0045,.04,4,12).rotateZ(Math.PI/2),e.inner);f.position.copy(n.topMic).add(jt(0,-.004,0));let d=Cu("foam",e,t);Du(d,n.sA,n.sB);let p=Iu(e,t);return p.position.set(-.08,.02,-.02),r.add(o,a,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new j,touch:l,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function j1(){let i=Oi(.02,0,0,.228,.095,.05),e=Rt(-.09,-.03,.02,.15,.17,.17),t=jt(.3,.42,.86).normalize(),n=jt(0,.11,.1),s=n.clone().addScaledVector(t,.1),r=je(n.x,n.y,n.z,s.x,s.y,s.z,.048),o=jt(-.12,-.06,.03),a=jt(-.232,-.08,.066),l=je(o.x,o.y,o.z,a.x,a.y,a.z,.052),c=jt(.115,-.15,.09),u=je(c.x,c.y-.008,c.z-.02,c.x,c.y+.008,c.z+.02,.011);return{f:(f,d,p)=>{let x=De(i(f,d,p),e(f,d,p),.07);return x=De(x,K(r(f,d,p),f*t.x+d*t.y+p*t.z-(s.x*t.x+s.y*t.y+s.z*t.z),.012),.04),x=De(x,l(f,d,p),.05),x=K(x,-u(f,d,p),.003),x},L:t,P1:s,sA:o,sB:a,pillAt:c}}function Q1(i,e,t){let n=j1(),s=Ke("xm4",()=>Ye(n.f,[-.31,-.26,-.26],[.16,.27,.27],Lu,{mix:(x,m,g,y)=>Cc(.9,.97,y)*Cc(.095,.108,x)})),r=new j,o=t(new G(s,e.shell),"mics"),a=new G(new en(.2,.0028,8,160).rotateY(Math.PI/2),e.inner);a.position.x=.1135,r.add(a);let l=Pu(.19,.19,0,i);l.position.x=.1165;let c=e.copper.clone();c.emissive=new te(0);let u=t(uo(new G(new en(.033,.009,12,48).rotateX(Math.PI/2),c),n.L),"mics");u.position.copy(n.P1).addScaledVector(n.L,.046);let h=uo(new G(new Pe(.026,.026,.004,32),e.darkGrille),n.L);h.position.copy(u.position).addScaledVector(n.L,-.002);let f=t(new G(new Lt(.008,.04,4,12),c),"mics");f.material=u.material,f.position.copy(n.pillAt).add(jt(-.004,0,0)),f.rotation.x=Math.atan2(.04,.016);let d=Cu("foam",e,t);Du(d,n.sA,n.sB);let p=Iu(e,t);return p.position.set(-.08,0,0),r.add(o,l,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new j,touch:l,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function eM(){let i=jt(.04,.06,-.04),e=.19,t=An(i.x,i.y,i.z,e),n=jt(-.07,-.075,.085),s=Rt(n.x,n.y,n.z,.14,.125,.145),r=jt(-.13,-.08,.1),o=jt(-.232,-.085,.122),a=je(r.x,r.y,r.z,o.x,o.y,o.z,.05),l=(d,p,x)=>De(De(t(d,p,x),s(d,p,x),.028),a(d,p,x),.045),c=jt(.42,.05,.9).normalize(),u=Ct(l,n.clone(),c,.3),h=Z1(u,c,.046,.009);return{f:(d,p,x)=>K(l(d,p,x),-h(d,p,x),.005),BC:i,RB:e,G:u,gDir:c,sA:r,sB:o}}function tM(i,e,t){let n=eM(),s=Ke("linkbuds",()=>Ye(n.f,[-.3,-.23,-.26],[.26,.28,.27],Lu)),r=new j,o=t(new G(s,e.body),"touch"),a=jt(1,.15,-.05).normalize(),l=Pu(.14,.14,n.RB-Math.sqrt(n.RB*n.RB-.14*.14),i),c=new j;c.quaternion.setFromUnitVectors(jt(1,0,0),a),c.position.copy(n.BC).addScaledVector(a,Math.sqrt(n.RB*n.RB-.14*.14)+.0015),c.add(l);let u=e.darkGrille.clone();u.emissive=new te(0);let h=t(uo(new G(new Pe(.044,.044,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=Cu("silicone",e,t);Du(f,n.sA,n.sB);let d=Iu(e,t);return d.position.set(-.1,-.08,.1),r.add(o,c,h,f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new j,touch:l,micMat:h.material,tipBase:f.position.x,drvBase:d.position.x}}var nM={wfxm5:K1,wfxm4:Q1,linkbuds:tM},Ac={wfxm5:{hw:.61,hd:.31,r:.29,rr:.19,H:.66,LH:.25,dome:.025,well:[.26,.15,.17,.14],notch:!1},wfxm4:{hw:.67,hd:.36,r:.33,rr:.16,H:.62,LH:.22,dome:.05,well:[.29,.17,.18,.16],notch:!0},linkbuds:{hw:.62,hd:.3,r:.17,rr:.12,H:.74,LH:.27,dome:0,well:[.27,.16,.2,.15],notch:!0}},Xf=.0105;function iM(i){let e=Ac[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,u=.028,h=.005,f=ht(t,n,s,0,o,r),d=(w,C,L)=>f(w,C,L)-(l?l*Math.max(0,Math.min(1,(C-c)/a))*Math.max(0,1-(w/t)**2):0),p=ht(t-u,n-u,s-u,c-.2,o-u-.01,Math.max(.02,r-u)),x=ht(t-u,n-u,s-u,c-.03,c+.2,.01),[m,g,y,v]=e.well,M=Rt(-m,c-.03,0,g,y,v),S=Rt(m,c-.03,0,g,y,v),b=At(0,c*.42,-n,.048,.015,.03,.013),_=At(0,c-h,n,.075,.011,.03,.009);return{C:e,HB:c,outer:d,base:(w,C,L)=>{let R=K(d(w,C,L),C-(c-h),.008);return R=K(R,-x(w,C,L),.008),R=K(R,-Math.min(M(w,C,L),S(w,C,L)),.02),R=K(R,-b(w,C,L),.003),e.notch&&(R=K(R,-_(w,C,L),.004)),R},lid:(w,C,L)=>K(K(d(w,C,L),c+h-C,.008),-p(w,C,L),.01)}}function sM(i,e,t){let n=iM(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(y,v,M)=>n.outer(y,v,M)<-.012?1:0,c=.03,u=Ke(`case-${i}`,()=>Ye(n.base,[-s-c,-c,-r-c],[s+c,a+.02,r+c],Xf,{classify:l})),h=Ke(`lid-${i}`,()=>Ye(n.lid,[-s-c,a-.02,-r-c],[s+c,o+.08,r+c],Xf,{classify:l}).translate(0,-a,r)),f=new j;f.position.y=-1;let d=t(new G(u,[e.case,e.inner]),"case"),p=t(new G(h,[e.case,e.inner]),"case");f.add(d);for(let y of[-Ac[i].well[0],Ac[i].well[0]])for(let v of[-.025,.025]){let M=new G(new Pe(.008,.008,.01,12),e.copper);M.position.set(y,a-.03-Ac[i].well[2]+.012,v),f.add(M)}let x=new j;x.position.set(0,a,-r),x.add(p),x.rotation.x=-1.9,f.add(x);let m=[],g=new It({color:0,toneMapped:!1});if(i==="wfxm4"){let y=new G(new Lt(.006,.12,4,12).rotateZ(Math.PI/2),g);y.position.set(0,a-.045,r+.001),f.add(y),m.push(y)}else{let y=new G(new Jt(.011,14,10),g);y.scale.z=.4,y.position.set(0,a*.6,r+.001),f.add(y),m.push(y)}for(let y of m)y.userData.part="case";return{caseGroup:f,lidPivot:x,leds:m,HB:a,D:r*2}}function Pc(i="wfxm5"){Zf[i]||(i="wfxm5");let e=Y1(i),t={},n=new j;n.name="sony-buds-"+i;let s=(w,C)=>{w.userData.part=C,w.castShadow=!0;let L=R=>{let T=R.clone();return R.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(T.onBeforeCompile=R.onBeforeCompile,T.customProgramCacheKey=R.customProgramCacheKey),T};w.material=Array.isArray(w.material)?w.material.map(L):L(w.material);for(let R of[w.material].flat())(t[C]||=new Set).add(R);return w},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=sM(i,e,s);n.add(r);let u={};for(let w of["L","R"]){let C=w==="R"?1:-1,L=new j;L.position.set(C*.62,.12,.05);let R=new j,T=nM[i](w,e,s);T.group.scale.x=C,R.add(T.group),R.rotation.y=-C*.35,L.add(R),n.add(L),u[w]={...T,sideGroup:L,mount:R}}n.position.y=.1,n.scale.setScalar(1.15);let h=new te,f={},d=0,p=0,x=1,m=1,g="off",y=new te(16777215),v=0,M=0,S=0,b=(w,C,L)=>new z(w,C,L),_=[u.L.touch,u.R.touch],E=new Set([u.L.micMat,u.R.micMat]),A={root:n,sides:u,parts:t,touchPanel:u.R.touch,touchPanels:_,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>u.R.touch.localToWorld(b(0,.06,0)),mics:()=>u.L.head.localToWorld(b(.12,.2,0)),tips:()=>u.R.tipGroup.localToWorld(b(-.22,0,0)),case:()=>r.localToWorld(b(.42,l*.6,c/2)),driver:()=>u.R.driverGroup.localToWorld(b(0,.09,0))},setExplode(w){p=w?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(w,C){g=w,C&&y.set(C)},setMicGlow(w){M=w?1:0},thump(w=1){S=Math.max(S,w)},ripple(w,C,L){(L||A.touchPanel).material.uniforms.uRipple.value.set(w.x,w.y,C)},swipe(w,C,L){A.touchPanel.material.uniforms.uSwipe.value.set(w,C,0,L)},get exploded(){return d},update(w,C,L){let R=1-Math.pow(.0015,w);d+=(p-d)*R*.9;let T=qf(d);x+=(Math.max(m,T)-x)*R*.7,o.rotation.x=-1.9*qf(x);for(let N of["L","R"]){let U=u[N],O=N==="R"?1:-1,H=Math.sin(C*1.1+(O>0?0:1.7))*.03;U.sideGroup.position.set(O*(.62+.3*T),.12+.3*T+H,.05),U.tipGroup.position.x=U.tipBase-.3*T,U.driverGroup.visible=T>.02,U.driverGroup.position.x=U.drvBase-.16*T;let B=1+S*.02;U.group.scale.set(O*B,B,B)}S*=Math.pow(.02,w);for(let[N,U]of Object.entries(t)){f[N]=(f[N]||0)+((A.hover===N?1:0)-(f[N]||0))*R,h.copy(A.accent).multiplyScalar(.13*f[N]);for(let O of U)O.emissive&&!E.has(O)&&O.emissive.copy(h)}for(let N of _){let U=N.material.uniforms;U.uTime.value=C,U.uColor.value.copy(A.accent),U.uHoverAmt.value+=((A.hover==="touch"?1:0)-U.uHoverAmt.value)*R,U.uEnabled.value+=((L.touchPanel?1:.15)-U.uEnabled.value)*R}v+=(M-v)*R;let P=v*(.55+.45*Math.sin(C*5));for(let N of E)N.emissive.copy(A.accent).multiplyScalar(P*1.2+.13*(f.mics||0));a.forEach(N=>{let U=0;g==="connected"?U=.9:g==="pairing"?U=Math.sin(C*12)>0?1:0:g==="charging"&&(U=.4+.6*(.5+.5*Math.sin(C*2))),N.material.color.copy(y).multiplyScalar(U*3)})}};return n.traverse(w=>{w.isMesh&&w.userData.part&&A.pickables.push(w)}),A.pickables.push(..._.filter(w=>!A.pickables.includes(w))),A}var qf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var jf=Kt(512,.7),qt=(i,e,t)=>new z(i,e,t),Uu=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Jf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Qf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new pn(n);return s.colorSpace=Ut,s.anisotropy=4,s}var rM=(i,e,t=8)=>Qf(128,128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),oM=i=>Qf(64,64,(t,n)=>{t.clearRect(0,0,n,n),t.fillStyle="rgba(200,204,212,0.8)",t.font="600 46px 'Segoe UI', Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,n/2,n/2+2)}),ho={buds:{body:{color:1776670,roughness:.62,bump:.18},gloss:{color:657932,roughness:.07,clearcoat:1},case:{color:1842463,roughness:.66,bump:.1},cap:{rv:.045,rr:.07,rot:.35,D:.105,t:.009},dome:.012,mics:1},budsplus:{body:{color:1381912,roughness:.56,bump:.16},gloss:{color:526346,roughness:.06,clearcoat:1},case:{color:1513498,roughness:.56,bump:.16},cap:{rv:.058,rr:.066,rot:.55,D:.1,t:.009},dome:.03,mics:2}};function Ic(i){return new Ie({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.4,bumpMap:i.bump?jf:null,bumpScale:i.bump||0,sheen:.12,sheenColor:new te(5198684),sheenRoughness:.7})}function $f(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbcTwoTone",t}function aM(i){let e=ho[i];return{body:Ic(e.body),shell:$f(Ic({...e.body,clearcoat:0}),e.gloss),case:Ic(e.case),caseShell:$f(Ic(e.case),{color:789518,roughness:.8,clearcoat:0}),inner:new He({color:723725,roughness:.78,bumpMap:jf,bumpScale:.1}),silicone:new Ie({color:1710878,roughness:.5,sheen:.1,sheenColor:new te(3158842),side:zt}),hole:new He({color:131587,roughness:.9}),gold:new Ie({color:14201438,metalness:1,roughness:.28}),grille:new He({map:rM("#34363b","#050506",6),roughness:.6,metalness:.4}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1}),metal:new He({color:2763824,roughness:.38,metalness:.85})}}var cM=(i,e,t,n)=>{let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,S=m*a-o*g,b=v*v+M*M+S*S,_=g*g*a,E=y*y*a,A=Math.sign(l)*l*l*b;return Math.sign(y)*c*E>A?Math.sqrt(b+E)*u-n:Math.sign(g)*c*_<A?Math.sqrt(b+_)*u-t:(Math.sqrt(b*c*u)+g*l)*u-t}};function lM(i,e,t,n,s){let r=n[0]-t[0],o=n[1]-t[1],a=s[0]-n[0],l=s[1]-n[1],c=t[0]-s[0],u=t[1]-s[1],h=i-t[0],f=e-t[1],d=i-n[0],p=e-n[1],x=i-s[0],m=e-s[1],g=Math.max(0,Math.min(1,(h*r+f*o)/(r*r+o*o))),y=Math.max(0,Math.min(1,(d*a+p*l)/(a*a+l*l))),v=Math.max(0,Math.min(1,(x*c+m*u)/(c*c+u*u))),M=h-r*g,S=f-o*g,b=d-a*y,_=p-l*y,E=x-c*v,A=m-u*v,w=Math.sign(r*u-o*c),C=Math.min(M*M+S*S,b*b+_*_,E*E+A*A),L=Math.min(w*(h*o-f*r),w*(d*l-p*a),w*(x*u-m*c));return-Math.sqrt(C)*Math.sign(L)}function uM(i){let e=Math.abs(i.y)>.95?qt(0,0,1):qt(0,1,0),t=e.clone().addScaledVector(i,-e.dot(i)).normalize(),n=new z().crossVectors(i,t).normalize();return{up:t,fwd:n}}var Hu=(i,e)=>(i.quaternion.setFromUnitVectors(qt(0,1,0),e),i),hM=.0058,Lc=qt(-.1,-.004,.012),Dc=qt(-.165,-.01,.02),dM=qt(-.42,.66,-.62).normalize(),fM=qt(-.2,.9,-.08).normalize(),Fu=(()=>{let i=dM,e=qt(0,1,0).addScaledVector(i,-i.y).normalize(),t=new z().crossVectors(i,e).normalize();return new st().makeBasis(i,e,t)})(),pM=fM.clone().applyMatrix4(new st().copy(Fu).transpose()).normalize();function e0(i){let e=ho[i].cap,t=pM.clone(),n=e.D,{up:s,fwd:r}=uM(t),o=je(0,0,-.012,0,0,.014,.172),a=cM(qt(-.01,0,0),Lc,.162,.115),l=je(Lc.x,Lc.y,Lc.z,Dc.x,Dc.y,Dc.z,.06),c=[0,1,2].map(d=>[e.rv*Math.cos(e.rot+d*2*Math.PI/3),e.rv*Math.sin(e.rot+d*2*Math.PI/3)]),u=(d,p,x)=>{let m=De(o(d,p,x),a(d,p,x),.07);return m=De(m,l(d,p,x),.04),K(m,d*t.x+p*t.y+x*t.z-n,.03)};return{f:u,body:u,capMix:(d,p,x)=>{let m=d*t.x+p*t.y+x*t.z-n,g=d*s.x+p*s.y+x*s.z,y=d*r.x+p*r.y+x*r.z;return(1-Uu(-.004,.0015,lM(g,y,c[0],c[1],c[2])-e.rr))*Uu(-.012,-.004,m)},n:t,D:n,up:s,fwd:r,tri:c,P:e}}function mM(i,e){let t=new j,n=e(new G(new Pe(.062,.07,.03,32).rotateZ(Math.PI/2),i.silicone),"tips");n.position.x=-.012,t.add(n);let s=.1,r=[];for(let c=0;c<=20;c++){let u=c/20;r.push(new se(.07+.05*Math.sin(Math.min(1,u*1.12)*Math.PI*.68)*(1-.28*u*u),u*s))}for(let c=1;c<=8;c++){let u=c/8;r.push(new se(.115-u*.075,s-Math.sin(u*Math.PI)*.01-u*.012))}let o=e(new G(new bt(r,56).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.03,o.scale.z=.8,t.add(o);let a=new G(new Tt(.036,28).rotateY(-Math.PI/2),i.grille);a.position.x=-.03-s+.018;let l=new G(new Pe(.04,.04,.05,28,1,!0).rotateZ(Math.PI/2),i.inner);return l.position.x=a.position.x+.025,t.add(a,l),t}function gM(i,e,t,n,s,r){let o=new z().crossVectors(n,s).normalize(),a=new z().crossVectors(o,n).normalize(),l=28,c=12,u=[],h=[];for(let d=0;d<=l;d++){let p=d/l,x=p*r,m=n.clone().multiplyScalar(Math.cos(x)).addScaledVector(a,Math.sin(x)),g=Ct(t,qt(0,0,0),m,.4).length(),y=(.016+.05*Math.sin(Math.PI*Math.pow(p,.7)))*.5,v=.012*(.5+.5*Math.sin(Math.PI*p));for(let M=0;M<c;M++){let S=M/c*Math.PI*2,b=m.clone().multiplyScalar(g+.003+.004*Math.sin(Math.PI*p)+v*(.55+.45*Math.sin(S))).addScaledVector(o,Math.cos(S)*y);u.push(b.x,b.y,b.z)}}for(let d=0;d<l;d++)for(let p=0;p<c;p++){let x=d*c+p,m=d*c+(p+1)%c,g=(d+1)*c+p,y=(d+1)*c+(p+1)%c;h.push(x,g,m,m,g,y)}let f=new Ht;return f.setAttribute("position",new $e(u,3)),f.setIndex(h),f.computeVertexNormals(),e(new G(f,i.silicone),"tips")}function xM(i,e){let t=new j,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new G(new bt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new G(new Pe(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}function _M(i,e,t){let{tri:n,P:s,n:r,up:o,fwd:a}=i,l=[],c=72;for(let M=0;M<c;M++){let S=M/c*Math.PI*2,b=Math.cos(S),_=Math.sin(S),E=n[0],A=-1e9;for(let w of n){let C=w[0]*b+w[1]*_;C>A&&(A=C,E=w)}l.push([E[0]+s.rr*b,E[1]+s.rr*_])}let u=(s.rv+s.rr)*1.18,h=[0,0,0],f=[.5,.5],d=[];for(let[M,S]of l)h.push(0,M,S),f.push(.5+M/(2*u),.5+S/(2*u));for(let M=0;M<c;M++)d.push(0,1+M,1+(M+1)%c);let p=new Ht;p.setAttribute("position",new $e(h,3)),p.setAttribute("uv",new $e(f,2)),p.setIndex(d);let x=on([13,13]);x.side=zt;let m=new G(p,x);m.userData.part="touch",m.userData.side=e==="R"?1:0,m.renderOrder=2;let g=new j;g.quaternion.setFromRotationMatrix(new st().makeBasis(r,o,a)),g.position.copy(r).multiplyScalar(s.D+.0015),g.add(m);let y=l.map(([M,S])=>new z(.0012,M*1,S*1)),v=new G(new oi(new Qn(y,!0),160,.0028,6,!0),t.hole);return v.scale.setScalar(1),g.add(v),{holder:g,touch:m}}function yM(i,e,t,n){let s=e0(i),{n:r,D:o,up:a,fwd:l,P:c}=s,u=Ke(`gbc-bud-${i}`,()=>Ye(s.f,[-.3,-.26,-.26],[.26,.26,.26],hM,{mix:(U,O,H,B,V,Q)=>s.capMix(U,O,H)})),h=new j,f=n(new G(u,t.shell),"mics"),{holder:d,touch:p}=_M(s,e,t),x=t.hole.clone();x.emissive=new te(0);let m=(U,O=qt(0,0,0))=>{let H=U.clone().normalize(),B=Ct(s.body,O,H,.4),V=.004,Q=qt(s.body(B.x+V,B.y,B.z)-s.body(B.x-V,B.y,B.z),s.body(B.x,B.y+V,B.z)-s.body(B.x,B.y-V,B.z),s.body(B.x,B.y,B.z+V)-s.body(B.x,B.y,B.z-V)).normalize();return{p:B,nrm:Q}},g=(U,O,H=6e-4)=>(U.position.copy(O.p).addScaledVector(O.nrm,H),Hu(U,O.nrm),U),y=[],v=m(qt(-.12,-.1,1));y.push(n(g(new G(new Pe(.0085,.0085,.004,16),x),v),"mics"));let M=g(new G(new en(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),v,5e-4);if(h.add(M),ho[i].mics===2){let U=m(qt(.05,.85,.4));y.push(n(g(new G(new Pe(.0085,.0085,.004,16),x),U),"mics")),h.add(g(new G(new en(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),U,5e-4))}let S=m(qt(-.4,-.55,.78)),b=g(new G(new Lt(.0075,.038,4,10).rotateZ(Math.PI/2),t.hole),S,5e-4);b.rotation.z+=0;let _=new Wt().setFromUnitVectors(qt(0,1,0),S.nrm);b.quaternion.copy(_).multiply(new Wt().setFromEuler(new Cn(Math.PI/2,0,.5))),b.scale.set(1,1,.3),b.position.copy(S.p).addScaledVector(S.nrm,-.001);let E=qt(-.5,-.05,-.86).normalize(),A=m(E),w=new j,C=new z().crossVectors(A.nrm,qt(0,1,0)).normalize(),L=new z().crossVectors(C,A.nrm).normalize();for(let[U,O]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let H=new G(new Pe(.0078,.0078,.004,14),t.gold);H.position.copy(A.p).addScaledVector(C,U).addScaledVector(L,O).addScaledVector(A.nrm,4e-4),Hu(H,A.nrm),w.add(H)}let R=mM(t,n);R.position.copy(Dc).add(qt(.035,0,0));let T=gM(t,n,s.body,qt(-.74,-.2,-.64).normalize(),qt(.18,.22,-.96).normalize(),1.2),P=xM(t,n);P.position.set(-.04,0,0);let N=new Xt;return h.add(f,d,...y,b,w,R,T,P),{group:h,head:f,tipGroup:R,driverGroup:P,stemGroup:new j,touch:p,micMat:x,mics:y,tipBase:R.position.x,drvBase:P.position.x,shieldAnchor:N,S:s,contact:A,cu:C,cv:L}}var t0={hw:.675,hd:.373,H:.51,LH:.205,rr:.125},Kf=.0105,Nu=qt(.335,.3,-.02),n0=()=>new st().makeTranslation(Nu.x,Nu.y,Nu.z).multiply(Fu);function MM(i){let{hw:e,hd:t,H:n,LH:s,rr:r}=t0,o=n-s,a=.028,l=.005,c=ho[i].dome,u=ht(e,t,t-.002,0,n,r),h=(R,T,P)=>u(R,T,P)-c*Math.max(0,Math.min(1,(T-o)/s))*Math.max(0,1-(R/e)**2),f=ht(e-a,t-a,t-a-.002,o-.2,n-.058,Math.max(.02,r-a)),d=ht(e-a,t-a,t-a-.002,o-.034,o+.2,.012),p=e0(i),x=n0().invert().elements,m=(R,T,P,N)=>{N[0]=x[0]*R+x[4]*T+x[8]*P+x[12],N[1]=x[1]*R+x[5]*T+x[9]*P+x[13],N[2]=x[2]*R+x[6]*T+x[10]*P+x[14]},g=je(-.2,-.01,.02,-.3,-.014,.026,.115),y=[0,0,0],v=.012,M=(R,T,P)=>{m(R,T,P,y);let N=p.f(y[0],y[1],y[2])-v,U=g(y[0],y[1],y[2])-v*.4;return De(N,U,.04)},S=(R,T,P)=>R>=0?M(R,T,P):M(-R,T,P),b=At(0,o-.042,t*.52,.05,.026,.012,.01),_=At(0,o-.045,t+.01,.19,.03,.035,.03),E=(R,T,P)=>{let N=K(h(R,T,P),T-(o-l),.008);return N=K(N,-d(R,T,P),.008),N<.1&&T>.02&&(N=K(N,-S(R,T,P),.022)),N=K(N,-b(R,T,P),.004),N=K(N,-_(R,T,P),.01),N},A=R=>{let T=qt(R,n-.058,-.03);return(P,N,U)=>{let O=(P-T.x)/.2,H=(N-T.y)/.045,B=(U-T.z)/.21;return(Math.hypot(O,H,B)-1)*.045}},w=A(-.335),C=A(.335);return{HB:o,outer:h,base:E,lid:(R,T,P)=>{let N=K(K(h(R,T,P),o+l-T,.008),-f(R,T,P),.01);return T>n-.1&&(N=K(N,-Math.min(w(R,T,P),C(R,T,P)),.02)),N},S:p,T:a}}function vM(i,e,t,n){let{hw:s,hd:r,H:o}=t0,a=MM(i),l=a.HB,c=(_,E,A)=>Uu(.004,.016,-a.outer(_,E,A)),u=.03,h=Ke(`gbc-case-${i}`,()=>Ye(a.base,[-s-u,-u,-r-u],[s+u,l+.02,r+u],Kf,{mix:c})),f=Ke(`gbc-lid-${i}`,()=>Ye(a.lid,[-s-u,l-.02,-r-u],[s+u,o+.08,r+u],Kf,{mix:c}).translate(0,-l,r)),d=new j;d.position.y=-1;let p=t(new G(h,e.caseShell),"case"),x=t(new G(f,e.caseShell),"case");d.add(p);let m=t(new G(new Pe(.03,.03,.3,24).rotateZ(Math.PI/2),e.metal),"case");m.position.set(0,l-.004,-r+.012),d.add(m);for(let _ of[-1,1]){let E=t(new G(new xn(.07,.05,.05),e.case),"case");E.position.set(_*.19,l-.01,-r+.016),d.add(E)}for(let _ of["L","R"]){let E=new j;n(E,_),d.add(E),E.userData.side=_,E.userData.pinsAt=!0}let g=[];for(let[_,E]of[["L",-.13],["R",.13]]){let A=new G(new Un(.06,.06).rotateX(-Math.PI/2),new It({map:oM(_),transparent:!0,depthWrite:!1,opacity:.85}));A.position.set(E,l-.034+.0012,r*.52),d.add(A),g.push(A)}let y=new j;y.position.set(0,l,-r),y.add(x),y.rotation.x=-1.9,d.add(y);let v=new G(new xn(.16,.012,.045),e.metal);v.position.set(0,.008,.012),y.add(v);let M=[],S=(_,E,A,w,C)=>{let L=new G(new Jt(_,14,10),new It({color:0,toneMapped:!1}));return L.scale.z=C,L.position.set(E,A,w),L.userData.part="case",d.add(L),M.push(L),L};return S(.0095,0,l-.034+.001,-r*.45,1).scale.set(1,.4,1),S(.011,0,l-.155,r-.004,.4).scale.set(1,1,.4),{caseGroup:d,lidPivot:y,leds:M,HB:l,D:r*2}}function Bu(i="buds"){ho[i]||(i="buds");let e=aM(i),t={},n=new j;n.name="galaxy-buds-"+i;let s=(N,U)=>{N.userData.part=U,N.castShadow=!0;let O=H=>{let B=H.clone();return H.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(B.onBeforeCompile=H.onBeforeCompile,B.customProgramCacheKey=H.customProgramCacheKey),B};N.material=Array.isArray(N.material)?N.material.map(O):O(N.material);for(let H of[N.material].flat())(t[U]||=new Set).add(H);return N},r=n0(),o=new st().makeScale(-1,1,1),a=N=>N==="R"?r.clone():o.clone().multiply(r),l={},c=(N,U)=>{l[U]=N},{caseGroup:u,lidPivot:h,leds:f,HB:d,D:p}=vM(i,e,s,c);n.add(u);let x={},m={};for(let N of["L","R"]){let U=N==="R"?1:-1,O=yM(i,N,e,s);m[N]=O;let H=l[N];H.matrixAutoUpdate=!1,H.matrix.copy(a(N)),H.matrixWorldNeedsUpdate=!0;for(let[he,Fe]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let Mt=new G(new Pe(.0085,.0085,.016,14),e.gold);Mt.position.copy(O.contact.p).addScaledVector(O.cu,he).addScaledVector(O.cv,Fe).addScaledVector(O.contact.nrm,.0105),Hu(Mt,O.contact.nrm),H.add(Mt)}let B=new j,V=new j,Q=a(N),re=new z,J=new Wt,ue=new z;if(Q.decompose(re,J,ue),ue.x<0||ue.y<0||ue.z<0){let he=o.clone().multiply(Fu).multiply(o);J.setFromRotationMatrix(he)}let ce=new j;B.position.copy(re),B.position.y+=u.position.y,V.quaternion.copy(J),O.group.scale.setScalar(1);let pe=new j;pe.scale.x=U,pe.add(O.group),V.add(pe),V.add(O.shieldAnchor),ce.add(V),B.add(ce),n.add(B),x[N]={...O,sideGroup:B,mount:ce,tilt:V,shieldSize:[.37,.38,.38],rest:re.clone()}}n.position.y=.1,n.scale.setScalar(1.3);let g=new te,y={},v=0,M=0,S=1,b=1,_="off",E=new te(16777215),A=0,w=0,C=0,L=[x.L.touch,x.R.touch],R=new Set([x.L.micMat,x.R.micMat]);for(let N of Object.values(x))for(let U of N.mics)U.material.emissive=new te(0),R.add(U.material);let T=qt,P={root:n,sides:x,parts:t,touchPanel:x.R.touch,touchPanels:L,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.37,.38,.38],ringScale:.5,views:{home:{az:.45,polar:1.1,r:6},sound:{az:.45,polar:1.1,r:6},controls:{az:1.2,polar:1.2,r:4.8},device:{az:-.3,polar:1,r:5.6},explode:{az:.6,polar:1.05,r:7},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(T(0,.05,0)),mics:()=>x.L.head.localToWorld(T(.05,.12,.12)),tips:()=>x.R.tipGroup.localToWorld(T(-.15,0,0)),case:()=>u.localToWorld(T(.3,d*.5,p/2)),driver:()=>x.R.driverGroup.localToWorld(T(0,.08,0))},setExplode(N){M=N?1:0},toggleSwivel(){b=b?0:1},setExtend(){},setLed(N,U){_=N,U&&E.set(U)},setMicGlow(N){w=N?1:0},thump(N=1){C=Math.max(C,N)},ripple(N,U,O){(O||P.touchPanel).material.uniforms.uRipple.value.set(N.x,N.y,U)},swipe(N,U,O){P.touchPanel.material.uniforms.uSwipe.value.set(N,U,0,O)},get exploded(){return v},update(N,U,O){let H=1-Math.pow(.0015,N);v+=(M-v)*H*.9;let B=Jf(v);S+=(Math.max(b,B)-S)*H*.7,h.rotation.x=-1.9*Jf(S);for(let Q of["L","R"]){let re=x[Q],J=Q==="R"?1:-1,ue=B*Math.sin(U*1.1+(J>0?0:1.7))*.02;re.sideGroup.position.set(re.rest.x+J*.34*B,re.rest.y+u.position.y+.4*B+ue,re.rest.z+.08*B),re.tipGroup.position.x=re.tipBase-.3*B,re.driverGroup.visible=B>.02,re.driverGroup.position.x=re.drvBase-.16*B;let ce=1+C*.02;re.group.scale.setScalar(ce)}C*=Math.pow(.02,N);for(let[Q,re]of Object.entries(t)){y[Q]=(y[Q]||0)+((P.hover===Q?1:0)-(y[Q]||0))*H,g.copy(P.accent).multiplyScalar(.13*y[Q]);for(let J of re)J.emissive&&!R.has(J)&&J.emissive.copy(g)}for(let Q of L){let re=Q.material.uniforms;re.uTime.value=U,re.uColor.value.copy(P.accent),re.uHoverAmt.value+=((P.hover==="touch"?1:0)-re.uHoverAmt.value)*H,re.uEnabled.value+=((O.touchPanel?1:.15)-re.uEnabled.value)*H}A+=(w-A)*H;let V=A*(.55+.45*Math.sin(U*5));for(let Q of R)Q.emissive.copy(P.accent).multiplyScalar(V*1.2+.13*(y.mics||0));f.forEach(Q=>{let re=0;_==="connected"?re=.9:_==="pairing"?re=Math.sin(U*12)>0?1:0:_==="charging"&&(re=.4+.6*(.5+.5*Math.sin(U*2))),Q.material.color.copy(E).multiplyScalar(re*3)})}};return n.traverse(N=>{N.isMesh&&N.userData.part&&P.pickables.push(N)}),P.pickables.push(...L.filter(N=>!P.pickables.includes(N))),P}var r0=Kt(512,.7),Ne=(i,e,t)=>new z(i,e,t),ms=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},o0={pro:{body:{color:1513500,roughness:.5,bump:.12,clearcoat:.15,clearcoatRoughness:.5},plateA:{color:328967,roughness:.07,clearcoat:1,clearcoatRoughness:.03},plateB:{color:3421758,roughness:.13,metalness:.85,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.82,bump:.16},inner:{color:2369066,roughness:.76,bump:.08},tip:1316120},buds2:{body:{color:1974051,roughness:.62,bump:.1},plateA:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04,metalness:.15},plateB:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.8,bump:.14},inner:{color:2369066,roughness:.76,bump:.07},tip:1447706},buds2pro:{body:{color:2631981,roughness:.74,bump:.16},plateA:{color:2631981,roughness:.74,bump:.16},plateB:{color:2631981,roughness:.74,bump:.16},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.1},tip:1381913},fe:{body:{color:2829360,roughness:.72,bump:.14},plateA:{color:2303015,roughness:.58,bump:.05},plateB:{color:3816257,roughness:.2,clearcoat:.8,clearcoatRoughness:.12},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.08},tip:1381913}};function Nc(i){return new Ie({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?r0:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new te(5592405),sheenRoughness:.7})}function EM(i,e,t){let n=Nc({...i,clearcoat:Math.max(i.clearcoat||0,.001)}),s=new te(e.color),r=new te(t.color);return n.onBeforeCompile=o=>{o.uniforms.uCA={value:s},o.uniforms.uCB={value:r},o.uniforms.uRA={value:[e.roughness,t.roughness]},o.uniforms.uMA={value:[e.metalness||0,t.metalness||0]},o.uniforms.uCC={value:[e.clearcoat||0,t.clearcoat||0]},o.uniforms.uCCR={value:[e.clearcoatRoughness??.1,t.clearcoatRoughness??.1]},o.vertexShader=`attribute float aP;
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
#endif`)},n.customProgramCacheKey=()=>"gbpBlend3",n}function bM(i){let e=o0[i];return{body:Nc(e.body),shell:EM(e.body,e.plateA,e.plateB),case:Nc(e.case),inner:Nc(e.inner),dark:new He({color:394759,roughness:.85}),silicone:new Ie({color:e.tip,roughness:.5,sheen:.5,sheenColor:new te(7041152)}),sleeve:new He({color:855568,roughness:.5}),gold:new Ie({color:14266970,metalness:1,roughness:.28}),grille:new He({color:1381914,roughness:.75,bumpMap:r0,bumpScale:.6}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1}),hinge:new He({color:855568,roughness:.45,metalness:.4})}}var zi=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s};function SM(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,S=m*a-o*g,b=v*v+M*M+S*S,_=g*g*a,E=y*y*a,A=Math.sign(l)*l*l*b;return Math.sign(y)*c*E>A?Math.sqrt(b+E)*u-n:Math.sign(g)*c*_<A?Math.sqrt(b+_)*u-t:(Math.sqrt(b*c*u)+g*l)*u-t}}function zu(i,e,t){let n=new st().makeRotationFromQuaternion(e.clone().invert()).elements;return(s,r,o)=>{let a=s-t.x,l=r-t.y,c=o-t.z;return i(t.x+n[0]*a+n[4]*l+n[8]*c,t.y+n[1]*a+n[5]*l+n[9]*c,t.z+n[2]*a+n[6]*l+n[10]*c)}}function Uc(i,e=0){i=i.clone().normalize();let t=Ne(0,1,0).addScaledVector(i,-i.y).normalize(),n=new z().crossVectors(i,t).normalize(),s=Math.cos(e),r=Math.sin(e),o=t.clone().multiplyScalar(s).addScaledVector(n,r),a=new z().crossVectors(i,o).normalize();return{n:i,up:o,side:a}}var TM=(i,e,t,n,s)=>{let r=Math.min(n,s);return(o,a,l)=>{let c=o-i.x,u=a-i.y,h=l-i.z,f=(c*e.x+u*e.y+h*e.z)/n,d=(c*t.x+u*t.y+h*t.z)/s;return(Math.hypot(f,d)-1)*r}},wM=(i,e,t,n=.004)=>(s,r,o)=>{let a=i(s,r,o),l=Math.max(e(s,r,o),-(a+t));return K(a,-l,n)},gs=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return An(s.x,s.y,s.z,t)},RM=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return je(o.x,o.y,o.z,a.x,a.y,a.z,n)};function AM(i,e){let t=i.attributes.position.array,n=i.attributes.normal.array,s=t.length/3,r=new Float32Array(s),o=new Float32Array(s);for(let a=0;a<s;a++){let l=e(t[a*3],t[a*3+1],t[a*3+2],n[a*3],n[a*3+1],n[a*3+2]);r[a]=l[0],o[a]=l[1]}return i.setAttribute("aP",new Qt(r,1)),i.setAttribute("aB",new Qt(o,1)),i}var Gu=(i,e,t,n)=>(s,r,o)=>K(i(s,r,o),-(s*e.x+r*e.y+o*e.z)-t,n),qn=(i,e,t,n=.4)=>Ct(i,e,t,n);function CM(i,e,{r0:t=.055,dome:n=.088,len:s=.12,oval:r=1}={}){let o=new j,a=e(new G(new Pe(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");a.position.x=-.03,a.scale.z=r,o.add(a);let l=[],c=t*.72;for(let d=0;d<=32;d++){let p=d/32,x=p<.6?t*.95+(n-t*.95)*Math.sin(p/.6*Math.PI*.5):c+(n-c)*Math.sqrt(Math.max(0,1-((p-.6)/.4)**2));l.push(new se(x,p*s))}let u=e(new G(new bt(l,48).rotateZ(Math.PI/2),i.silicone),"tips");u.position.x=-.05,u.scale.z=r,o.add(u);let h=new G(new Pe(t*.75,t*.75,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);h.position.x=-.05-s+0,h.scale.z=r;let f=new G(new Tt(t*.6,24).rotateY(-Math.PI/2),i.dark);return f.position.x=h.position.x-.022,f.scale.z=r,o.add(h,f),o}function PM(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Ne(-1,0,0),t)}function Ou(i,e,t,n,s){let r=s||((a,l)=>t*(1-Math.min(1,a*a+l*l))),o=new G(ln(i,e,2.2,r,{rings:12,seg:72}),on([12,12]));return o.rotation.y=Math.PI/2,o.userData.part="touch",o.userData.side=n==="R"?1:0,o.renderOrder=2,o}function IM(i,e){let t=new j;return t.quaternion.setFromRotationMatrix(new st().makeBasis(i.n,i.up,i.side)),t.position.copy(e),t}function LM(i,e,t){let n=new j,s=[];for(let o=0;o<=16;o++)s.push(new se(.01+o/16*.085,-.016*Math.pow(1-o/16,1.5)));n.add(e(new G(new bt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new G(new Pe(.036,.036,.03,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.026,n.add(r),n.quaternion.setFromUnitVectors(Ne(1,0,0),t),n.visible=!1,n}var DM=.007,NM=[-.3,-.27,-.27],UM=[.17,.27,.27];function Hc(i,e,t,n,s,r,o=0){let a=[je(i.x,i.y,i.z,s.x,s.y,s.z,r)];return o&&a.push(je(i.x,i.y,i.z+o,s.x,s.y,s.z+o,r),je(i.x,i.y,i.z-o,s.x,s.y,s.z-o,r)),(l,c,u)=>{let h=a[0](l,c,u);for(let f of a.slice(1))h=De(h,f(l,c,u),.012);return h}}function HM(){let i=Uc(Ne(.9,.22,-.26),.5),e=new Wt().setFromUnitVectors(Ne(1,0,0),i.n),t=Gu(zu(zi(Ne(0,0,0),.155,.2,.19),e,Ne(0,0,0)),i.n,.118,.03),n=Ne(-.06,-.06,.05),s=Ne(-.13,-.09,.08),r=Ne(-.16,-.105,.09),o=Hc(n,s,.1,.07,r,.068,.016),a=er(.05,t,o),l=.17,c=.108,u=i.n.clone().multiplyScalar(Math.cos(l)).addScaledVector(i.side,Math.sin(l)),h=i.n.clone().multiplyScalar(Math.cos(l)).addScaledVector(i.side,-Math.sin(l)),f=(b,_,E)=>b*u.x+_*u.y+E*u.z-c,d=(b,_,E)=>b*h.x+_*h.y+E*h.z-c,p=(b,_,E)=>K(f(b,_,E),d(b,_,E),.004);{let b=a;a=(_,E,A)=>K(b(_,E,A),p(_,E,A),.016)}let x=qn(a,Ne(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,.82).normalize(),.5),m=qn(a,Ne(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),g=gs(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,.85).normalize(),.0075,.016),y=gs(m,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.0065,.014),v=(b,_,E)=>K(K(a(b,_,E),-g(b,_,E),.002),-y(b,_,E),.002),M=(b,_,E)=>{let A=f(b,_,E),w=d(b,_,E);return[ms(-.0042,-.0012,Math.max(A,w)),ms(-.0035,.0035,w-A)]},S=i.n.clone().multiplyScalar(c/Math.cos(l));return{f:v,weights:M,F:i,tOrigin:S,A:n,B:s,E:r,topMic:x,lowMic:m,touch:{a:.115,b:.135,zFn:(b,_)=>-Math.tan(l)*Math.abs(b)*.115+Math.tan(l)*0+0},micPos:x,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1.1},drvAt:Ne(-.07,-.04,.03),drvN:i.n,pins:[],sensor:null}}function FM(){let i=Uc(Ne(.92,.12,-.3),-.35),e=Ne(0,-.035,.03),t=Ne(.015,.05,-.04),n=SM(e,t,.165,.138),s=zi(Ne(-.06,-.03,.03),.11,.15,.15),r=Ne(-.08,-.065,.055),o=Ne(-.13,-.09,.08),a=Ne(-.16,-.105,.09),l=Hc(r,o,.085,.068,a,.068),c=er(.045,er(.06,n,s),l),u=(y,v,M)=>y*i.n.x+v*i.n.y+M*i.n.z-.002,h=qn(c,Ne(0,0,0),i.n.clone().addScaledVector(i.up,.62).addScaledVector(i.side,.12).normalize(),.5),f=qn(c,Ne(0,0,0),i.n.clone().addScaledVector(i.up,-.62).addScaledVector(i.side,.05).normalize(),.5),d=gs(h,i.n.clone().addScaledVector(i.up,.62).normalize(),.0072,.015),p=gs(f,i.n.clone().addScaledVector(i.up,-.62).normalize(),.0064,.013),x=(y,v,M)=>K(K(c(y,v,M),-d(y,v,M),.002),-p(y,v,M),.002),m=(y,v,M)=>[ms(-7e-4,7e-4,u(y,v,M)),0],g=qn(c,Ne(0,0,0),i.n,.5);return{f:x,weights:m,F:i,tOrigin:g,A:e,B:o,E:a,mic1:h,mic2:f,touch:{a:.115,b:.13,dome:.03},micPos:h,tipDir:a.clone().sub(o).normalize(),tipAt:a,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ne(-.04,-.03,.02),drvN:i.n}}function BM(){let i=Uc(Ne(.95,.14,-.27),-.55),e=new Wt().setFromUnitVectors(Ne(1,0,0),i.n),t=Gu(zu(zi(Ne(.005,0,0),.155,.188,.178),e,Ne(0,0,0)),i.n,.118,.03),n=Ne(-.06,-.055,.045),s=Ne(-.13,-.09,.08),r=Ne(-.16,-.105,.09),o=Hc(n,s,.095,.068,r,.068),a=er(.045,t,o),l=qn(a,Ne(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.55).addScaledVector(i.side,.42).normalize(),.5),c=qn(a,Ne(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.8).addScaledVector(i.side,-.1).normalize(),.5),u=RM(l,c,i.n.clone().multiplyScalar(.8).addScaledVector(i.up,.45).normalize(),.0125,.012),h=qn(a,Ne(0,0,0),i.n.clone().multiplyScalar(.75).addScaledVector(i.up,-.45).addScaledVector(i.side,-.4).normalize(),.5),f=gs(h,i.n.clone().multiplyScalar(.85).addScaledVector(i.up,-.3).normalize(),.0068,.014),d=(x,m,g)=>K(K(a(x,m,g),-u(x,m,g),.003),-f(x,m,g),.002),p=qn(a,Ne(0,0,0),i.n,.5);return{f:d,weights:null,F:i,tOrigin:p,A:n,B:s,E:r,slotA:l,slotB:c,pinP:h,touch:{a:.115,b:.13,dome:.03},micPos:l.clone().lerp(c,.5),tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ne(-.05,-.03,.025),drvN:i.n}}function OM(){let i=Uc(Ne(.95,.12,-.28),-.4),e=new Wt().setFromUnitVectors(Ne(1,0,0),i.n),t=Gu(zu(zi(Ne(.005,0,0),.155,.188,.18),e,Ne(0,0,0)),i.n,.118,.03),n=Ne(-.06,-.055,.045),s=Ne(-.13,-.09,.08),r=Ne(-.16,-.105,.09),o=Hc(n,s,.095,.07,r,.068),a=er(.042,t,o),l=qn(a,Ne(0,0,0),i.n,.5),c=l.clone(),u=TM(c,i.side,i.up,.098,.122),h=(S,b,_)=>Math.max(u(S,b,_),-((S-c.x)*i.n.x+(b-c.y)*i.n.y+(_-c.z)*i.n.z+.03)),f=.01,d=wM(a,h,f,.006),p=qn(a,Ne(0,0,0),i.n.clone().multiplyScalar(.62).addScaledVector(i.up,.1).addScaledVector(i.side,.78).normalize(),.5),x=qn(a,Ne(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),m=gs(p,i.n.clone().multiplyScalar(.6).addScaledVector(i.side,.8).normalize(),.0062,.013),g=gs(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.006,.013),y=(S,b,_)=>K(K(d(S,b,_),-m(S,b,_),.002),-g(S,b,_),.002),v=i.up.clone().multiplyScalar(.8).addScaledVector(i.side,.6).normalize();return{f:y,weights:(S,b,_)=>{let E=ms(-.03,-.012,(S-c.x)*i.n.x+(b-c.y)*i.n.y+(_-c.z)*i.n.z),A=(1-ms(-.008,-.001,h(S,b,_)))*E,w=1-ms(-.006,-.002,a(S,b,_)),C=(S-c.x)*v.x+(b-c.y)*v.y+(_-c.z)*v.z,L=(S-c.x)*i.side.x+(b-c.y)*i.side.y+(_-c.z)*i.side.z;return[A*w,ms(-.004,.004,C+.45*L)]},F:i,tOrigin:l.clone().addScaledVector(i.n,-f),A:n,B:s,E:r,mic1:p,mic2:x,touch:{a:.09,b:.114,dome:.016},micPos:p,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ne(-.05,-.03,.025),drvN:i.n,panelC:c,recessDepth:f,wing:[Ne(-.035,.1,-.1),Ne(-.055,.155,-.135),Ne(-.03,.205,-.155)]}}var zM={pro:HM,buds2:FM,buds2pro:BM,fe:OM};function GM(i,e,t,n){let s=zM[i](),r=Ke(`gbp-${i}-bud`,()=>{let M=Ye(s.f,NM,UM,DM);return s.weights?AM(M,s.weights):M}),o=new j,a=n(new G(r,s.weights?t.shell:t.body),"touch");if(o.add(a),s.wing){let M=new Qn(s.wing,!1,"centripetal"),S=new G(new oi(M,28,.014,8,!1),t.silicone);S.scale.set(.72,1,.72),o.add(S)}let l=s.touch,c=IM(s.F,Ne(0,0,0)),u;i==="pro"?(u=Ou(l.a,l.b,0,e,M=>-Math.tan(.17)*Math.abs(M)*l.a),c.position.copy(s.tOrigin).addScaledVector(s.F.n,.0018)):i==="fe"?(u=Ou(l.a,l.b,0,e,(M,S)=>l.dome*(1-Math.min(1,M*M+S*S))-l.dome),c.position.copy(s.tOrigin).addScaledVector(s.F.n,.0016)):(u=Ou(l.a,l.b,l.dome,e),c.position.copy(s.tOrigin).addScaledVector(s.F.n,-l.dome+.0016)),c.add(u),o.add(c);let h=t.dark.clone();h.emissive=new te(0);let f=[],d=(M,S,b)=>{let _=n(new G(new Pe(b,b,.004,20),h),"mics");return f.push(_.material),_.quaternion.setFromUnitVectors(Ne(0,1,0),S),_.position.copy(M).addScaledVector(S,-.012),o.add(_),_},p=s.F;if(i==="pro")d(s.topMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,.85).normalize(),.0062),d(s.lowMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0055);else if(i==="buds2")d(s.mic1,p.n.clone().addScaledVector(p.up,.62).normalize(),.006),d(s.mic2,p.n.clone().addScaledVector(p.up,-.62).normalize(),.0054);else if(i==="buds2pro"){let M=n(new G(new Lt(.0095,s.slotA.distanceTo(s.slotB),6,14),h),"mics");f.push(M.material);let S=s.slotB.clone().sub(s.slotA).normalize(),b=p.n.clone().multiplyScalar(.8).addScaledVector(p.up,.45).normalize();M.quaternion.setFromUnitVectors(Ne(0,1,0),S),M.scale.setScalar(1),M.position.copy(s.slotA).lerp(s.slotB,.5).addScaledVector(b,-.0125),o.add(M),d(s.pinP,p.n.clone().multiplyScalar(.85).addScaledVector(p.up,-.3).normalize(),.0055)}else d(s.mic1,p.n.clone().multiplyScalar(.6).addScaledVector(p.side,.8).normalize(),.005),d(s.mic2,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0048);let x=(M,S)=>{let b=S.clone().normalize(),_=Ct(s.f,M,b,.5),E=.004,A=Ne(s.f(_.x+E,_.y,_.z)-s.f(_.x-E,_.y,_.z),s.f(_.x,_.y+E,_.z)-s.f(_.x,_.y-E,_.z),s.f(_.x,_.y,_.z+E)-s.f(_.x,_.y,_.z-E)).normalize();return{p:_,n:A}},m=(M,S,b,_=8e-4)=>{let E=new G(M,S);return E.quaternion.setFromUnitVectors(Ne(0,1,0),b.n),E.position.copy(b.p).addScaledVector(b.n,_),o.add(E),E},g=s.inner||{sensor:Ne(-.3,0,-.02),pins:[Ne(-.3,.07,-.07),Ne(-.3,.07,-.025)]};m(new Pe(.0125,.0125,.003,24),t.dark,x(Ne(-.02,g.sensor.y,g.sensor.z),Ne(-1,0,0)));for(let M of g.pins)m(new Pe(.0085,.0085,.004,16),t.gold,x(Ne(-.02,M.y,M.z),Ne(-1,-.1,0)));let y=CM(t,n,s.tipOpts);PM(y,s.tipAt,s.tipDir);let v=LM(t,n,s.drvN);return v.position.copy(s.drvAt),o.add(y,v),{group:o,head:a,tipGroup:y,driverGroup:v,stemGroup:new j,touch:u,micMats:f,tipBase:y.position.clone(),tipDir:s.tipDir,drvBase:v.position.clone(),drvDir:s.drvN.clone().negate(),micPos:s.micPos,S:s}}var VM={pro:{hw:.5,hd:.5,r:.24,rr:.2,H:.58,LH:.23,dome:.03,well:{x:.2,rx:.17,ry:.19,rz:.28,z:.06},ledOut:!0},buds2:{hw:.5,hd:.5,r:.21,rr:.18,H:.55,LH:.21,dome:.02,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},buds2pro:{hw:.5,hd:.5,r:.2,rr:.16,H:.54,LH:.21,dome:.012,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},fe:{hw:.5,hd:.5,r:.2,rr:.15,H:.54,LH:.2,dome:0,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1}},i0=.014;function kM(i){let e=VM[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,u=.03,h=.005,f=ht(t,n,s,0,o,r),d=(A,w,C)=>f(A,w,C)-(l?l*Math.max(0,Math.min(1,(w-c)/a))*Math.max(0,1-(A/t)**2):0),p=ht(t-u,n-u,s-u,c-.2,o-u-.01,Math.max(.02,r-u)),x=ht(t-u,n-u,s-u,c-.035,c+.2,.012),m=e.well,g=zi(Ne(-m.x,c-.035,m.z),m.rx,m.ry,m.rz),y=zi(Ne(m.x,c-.035,m.z),m.rx,m.ry,m.rz),v=At(0,c-.035,-n+u+.1,t-u-.07,.022,.1,.015),M=At(0,c*.42,-n,.05,.016,.03,.014),S=At(0,c-h,n,.08,.012,.03,.009),b=(A,w,C)=>{let L=K(d(A,w,C),w-(c-h),.008);return L=K(L,-x(A,w,C),.008),L=De(L,K(v(A,w,C),d(A,w,C),.004),.012),L=K(L,-Math.min(g(A,w,C),y(A,w,C)),.03),L=K(L,-M(A,w,C),.003),L=K(L,-S(A,w,C),.004),L},_=[zi(Ne(-m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8),zi(Ne(m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8)];return{C:e,HB:c,outer:d,base:b,lid:(A,w,C)=>{let L=K(K(d(A,w,C),c+h-w,.008),-p(A,w,C),.01);return L=K(L,-Math.min(_[0](A,w,C),_[1](A,w,C)),.012),L},W:m}}function WM(i,e,t){let n=kM(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(M,S,b)=>n.outer(M,S,b)<-.012?1:0,c=.03,u=Ke(`gbp-${i}-case`,()=>Ye(n.base,[-s-c,-c,-r-c],[s+c,a+.045,r+c],i0,{classify:l})),h=Ke(`gbp-${i}-lid`,()=>Ye(n.lid,[-s-c,a-.02,-r-c],[s+c,o+.08,r+c],i0,{classify:l}).translate(0,-a,r)),f=new j;f.position.y=-1;let d=t(new G(u,[e.case,e.inner]),"case"),p=t(new G(h,[e.case,e.inner]),"case");f.add(d);let x=n.W;for(let M of[-1,1])for(let S of[-.032,.032]){let b=a-.035-x.ry*Math.sqrt(Math.max(0,1-((M*x.x+S-M*x.x)/x.rx)**2-(-.215/x.rz)**2)),_=new G(new Pe(.009,.009,.01,14),e.gold);_.position.set(M*x.x+S,b+.004,x.z-.215),f.add(_)}let m=new j;m.position.set(0,a,-r),m.add(p),m.rotation.x=-1.9,f.add(m);let g=new G(new Pe(.03,.03,.3,24).rotateZ(Math.PI/2),e.hinge);g.position.set(0,a-.002,-r+.012),f.add(g);let y=new It({color:0,toneMapped:!1}),v=new G(new Jt(.0085,14,10),y);return n.C.ledOut?(v.scale.z=.4,v.position.set(0,a*.55,r+.001)):(v.scale.y=.4,v.position.set(0,a-.033,r-.1)),f.add(v),v.userData.part="case",{caseGroup:f,lidPivot:m,leds:[v],HB:a,D:r*2,hd:r}}var s0=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function fo(i="pro"){o0[i]||(i="pro");let e=bM(i),t={},n=new j;n.name="galaxy-buds-"+i;let s=(C,L)=>{C.userData.part=L,C.castShadow=!0;let R=T=>{let P=T.clone();return T.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(P.onBeforeCompile=T.onBeforeCompile,P.customProgramCacheKey=T.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(R):R(C.material);for(let T of[C.material].flat())(t[L]||=new Set).add(T);return C},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=WM(i,e,s);n.add(r);let u=.6,h={};for(let C of["L","R"]){let L=C==="R"?1:-1,R=new j;R.position.set(L*u,.12,.05);let T=new j,P=GM(i,C,e,s);P.group.scale.x=L,T.add(P.group),T.rotation.y=-L*.35,R.add(T),n.add(R),h[C]={...P,sideGroup:R,mount:T}}n.position.y=.1,n.scale.setScalar(1.3);let f=new te,d={},p=0,x=0,m=1,g=1,y="off",v=new te(16777215),M=0,S=0,b=0,_=(C,L,R)=>new z(C,L,R),E=[h.L.touch,h.R.touch],A=new Set([...h.L.micMats,...h.R.micMats]),w={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:E,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.32,.35,.35],ringScale:.55,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(_(0,.06,0)),mics:()=>h.L.head.localToWorld(h.L.micPos.clone()),tips:()=>h.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>r.localToWorld(_(.38,l*.6,c/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,L){y=C,L&&v.set(L)},setMicGlow(C){S=C?1:0},thump(C=1){b=Math.max(b,C)},ripple(C,L,R){(R||w.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,L)},swipe(C,L,R){w.touchPanel.material.uniforms.uSwipe.value.set(C,L,0,R)},get exploded(){return p},update(C,L,R){let T=1-Math.pow(.0015,C);p+=(x-p)*T*.9;let P=s0(p);m+=(Math.max(g,P)-m)*T*.7,o.rotation.x=-1.9*s0(m);for(let U of["L","R"]){let O=h[U],H=U==="R"?1:-1,B=Math.sin(L*1.1+(H>0?0:1.7))*.03;O.sideGroup.position.set(H*(u+.3*P),.12+.3*P+B,.05),O.tipGroup.position.copy(O.tipBase).addScaledVector(O.tipDir,.3*P),O.driverGroup.visible=P>.02,O.driverGroup.position.copy(O.drvBase).addScaledVector(O.drvDir,.16*P);let V=1+b*.02;O.group.scale.set(H*V,V,V)}b*=Math.pow(.02,C);for(let[U,O]of Object.entries(t)){d[U]=(d[U]||0)+((w.hover===U?1:0)-(d[U]||0))*T,f.copy(w.accent).multiplyScalar(.13*d[U]);for(let H of O)H.emissive&&!A.has(H)&&H.emissive.copy(f)}for(let U of E){let O=U.material.uniforms;O.uTime.value=L,O.uColor.value.copy(w.accent),O.uHoverAmt.value+=((w.hover==="touch"?1:0)-O.uHoverAmt.value)*T,O.uEnabled.value+=((R.touchPanel?1:.15)-O.uEnabled.value)*T}M+=(S-M)*T;let N=M*(.55+.45*Math.sin(L*5));for(let U of A)U.emissive.copy(w.accent).multiplyScalar(N*1.2+.13*(d.mics||0));a.forEach(U=>{let O=0;y==="connected"?O=.9:y==="pairing"?O=Math.sin(L*12)>0?1:0:y==="charging"&&(O=.4+.6*(.5+.5*Math.sin(L*2))),U.material.color.copy(v).multiplyScalar(O*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&w.pickables.push(C)}),w.pickables.push(...E.filter(C=>!w.pickables.includes(C))),w}var zw=Kt(512,.7),Ft=(i,e,t)=>new z(i,e,t),po=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function XM(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new pn(t);return n.colorSpace=Ut,n.anisotropy=4,n}var qM=(i,e,t=9)=>XM(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),mo={buds3pro:{pro:!0,hasTip:!0,glass:{roughness:.03,transmission:1,tint:15002094,attDist:.55},tab:[2907391,16742958]},buds3:{pro:!1,hasTip:!1,glass:{roughness:.16,transmission:1,tint:14015200,attDist:.4},tab:[2907391,16742958]}};function a0(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-gb3",t}function YM(i){let e=mo[i],t=new Ie({color:11844033,metalness:1,roughness:.3,clearcoat:.35,clearcoatRoughness:.18,envMapIntensity:1});return{bud:e.pro?a0(t,{color:723983,roughness:.1,metalness:.2,clearcoat:1}):t,case:a0(new Ie({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),{color:460552,roughness:.7,metalness:0,clearcoat:0}),metal:new Ie({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),insert:new Ie({color:9278363,metalness:.28,roughness:.48,clearcoat:.18,clearcoatRoughness:.32}),glass:new Ie({color:10266806,metalness:0,roughness:.28,transparent:!0,opacity:.26,transmission:.46,ior:1.45,thickness:.035,attenuationColor:new te(6714246),attenuationDistance:1.2,specularIntensity:.16,envMapIntensity:.1,clearcoat:0,depthWrite:!1,side:ai}),dark:new He({color:328966,roughness:.9}),silicone:new Ie({side:zt,color:2434602,roughness:.5,sheen:.5,sheenColor:new te(7041152),sheenRoughness:.5}),grille:new He({map:qM("#2a2c30","#050506",7),roughness:.75,metalness:.2}),copper:new Ie({color:13145208,metalness:.9,roughness:.32}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1})}}function l0(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,S=m*a-o*g,b=v*v+M*M+S*S,_=g*g*a,E=y*y*a,A=Math.sign(l)*l*l*b;return Math.sign(y)*c*E>A?Math.sqrt(b+E)*u-n:Math.sign(g)*c*_<A?Math.sqrt(b+_)*u-t:(Math.sqrt(b*c*u)+g*l)*u-t}}function ZM(i,e,t,n,s,r,o,a){return(l,c,u)=>{let h=l-i.x,f=c-i.y,d=u-i.z,p=Math.abs(h*e.x+f*e.y+d*e.z)-s+a,x=Math.abs(h*t.x+f*t.y+d*t.z)-r+a,m=Math.abs(h*n.x+f*n.y+d*n.z)-o+a;return Math.hypot(Math.max(p,0),Math.max(x,0),Math.max(m,0))+Math.min(Math.max(p,x,m),0)-a}}function c0(i,e,t,n,s,r,o,a=.004){return(l,c,u)=>{let h=l-i.x,f=c-i.y,d=u-i.z,p=(h*e.x+f*e.y+d*e.z)/s,x=(h*t.x+f*t.y+d*t.z)/r,m=Math.abs(h*n.x+f*n.y+d*n.z),y=(Math.hypot(p,x)-1)*Math.min(s,r)+a,v=m-o+a;return Math.min(Math.max(y,v),0)+Math.hypot(Math.max(y,0),Math.max(v,0))-a}}function JM(i,e,t=.002){return Ft(i(e.x+t,e.y,e.z)-i(e.x-t,e.y,e.z),i(e.x,e.y+t,e.z)-i(e.x,e.y-t,e.z),i(e.x,e.y,e.z+t)-i(e.x,e.y,e.z-t)).normalize()}function Wu(i,e,t,n=Ft(1,0,0)){let s=Ct(i,e,t.clone().normalize(),1),r=JM(i,s),o=n.clone().addScaledVector(r,-n.dot(r)).normalize(),a=new z().crossVectors(r,o).normalize();return{p:s,n:r,u:o,v:a}}var Fc=(i,e,t)=>new Wt().setFromRotationMatrix(new st().makeBasis(i,e,t)),$M=.0052,Xu={buds3pro:{tx:.095,tz:.1,top:.06,bot:-.54},buds3:{tx:.088,tz:.094,top:.06,bot:-.5}};function u0(i){let{tx:e,tz:t,top:n,bot:s}=Xu[i],r=At(0,(n+s)/2,0,e,(n-s)/2,t,.022),o=.034,a=Math.SQRT1_2,l=Math.hypot(.11,.065),c=Math.hypot(.07,.06),u=[.11/l,-.065/l],h=[.07/c,-.06/c],f=u[0]*e+u[1]*(s+.11),d=h[0]*t+h[1]*(s+.07);return(p,x,m)=>{let g=r(p,x,m),y=Math.abs(p),v=Math.abs(m);return g=K(g,(y+v)*a-(e+t-o)*a,.01),g=K(g,u[0]*y+u[1]*x-f,.007),g=K(g,h[0]*v+h[1]*x-d,.007),g}}function KM(){let{tx:i,tz:e,top:t,bot:n}=Xu.buds3pro,s=u0("buds3pro"),r=Ft(0,.05,0),o=Ft(.2,.034,.01),a=l0(r,o,.2,.092),l=je(.2,.034,.01,.28,.028,.013,.066),c=(v,M,S)=>K(De(a(v,M,S),l(v,M,S),.03),-v-i,.012),u=(v,M,S)=>De(s(v,M,S),c(v,M,S),.011),h=Wu(u,Ft(.03,.05,0),Ft(.2,.78,.6),Ft(1,0,0)),f=ZM(h.p,h.u,h.v,h.n,.034,.024,.011,.008),d=-.023,p=-.46,x=-.01,m=je(d,p,e,d,x,e,.0125);return{f:(v,M,S)=>{let b=K(u(v,M,S),-f(v,M,S),.004);return b=K(b,-m(v,M,S),.003),b},base:u,mix:(v,M,S,b,_,E)=>po(.8,.95,E)*po(-.01,-.003,v)*(1-po(.044,.056,v))*(1-po(0,.03,M))*po(n+.04,n+.07,M),V0:h,sx:d,sy0:p,sy1:x,tx:i,tz:e,top:t,bot:n,tipAt:Ft(.255,.03,.012)}}function jM(){let{tx:i,tz:e,top:t,bot:n}=Xu.buds3,s=u0("buds3"),r=l0(Ft(.035,.07,0),Ft(.15,.1,.004),.2,.158),o=(d,p,x)=>K(r(d,p,x),-d-i,.014),a=(d,p,x)=>De(s(d,p,x),o(d,p,x),.011),l=Wu(a,Ft(.07,.05,0),Ft(1,-.12,.2),Ft(0,1,0)),c=c0(l.p,l.u,l.v,l.n,.115,.082,.014),u=Wu(a,Ft(0,.1,0),Ft(-.42,.5,.75),Ft(0,1,0)),h=c0(u.p,u.u,u.v,u.n,.022,.022,.012,.003);return{f:(d,p,x)=>K(K(a(d,p,x),-c(d,p,x),.005),-h(d,p,x),.003),base:a,Vt:l,M0:u,tx:i,tz:e,top:t,bot:n}}function QM(i,e){let t=new j,n=[new se(.03,0)],s=.17;for(let a=0;a<=26;a++){let l=a/26;n.push(new se(.056+.068*Math.sin(Math.min(1,l*1.05)*Math.PI*.56)*(.65+.35*Math.min(1,l*4)),l*s))}for(let a=1;a<=8;a++){let l=a/8*Math.PI*.5;n.push(new se(.118-.032*Math.sin(l)-.026*(a/8),s+.012*Math.sin(l)-.004))}let r=e(new G(new bt(n,56).rotateZ(-Math.PI/2),i.silicone),"tips");r.scale.set(1,1,.9);let o=new G(new Tt(.056,28).rotateY(Math.PI/2),i.grille);return o.position.x=s-.01,t.add(r,o),t}function ev(i,e){let t=new j,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.095,-.018*Math.pow(1-r/16,1.5)));t.add(e(new G(new bt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new G(new Pe(.04,.04,.034,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.rotation.y=Math.PI,t.visible=!1,t}function tv(i,e,t,n){let s=mo[i],r=s.pro?KM():jM(),{tx:o,tz:a,bot:l}=r,c=Ke(`gb3-${i}-bud`,()=>Ye(r.f,[-.17,l-.04,-.25],[.34,.31,.25],$M,s.pro?{mix:r.mix}:{})),u=new j,h=n(new G(c,t.bud),"mics");u.add(h);let f=new He({color:328966,roughness:.9,emissive:new te(0)});f.map=t.grille.map;let d=[],p=E=>(E.userData.part="mics",u.add(E),d.push(E),E),x=Ft(0,-.65,.76).normalize(),m=Ft(0,l+.036,a-.012),g=Ct(r.f,m.clone().addScaledVector(x,-.04),x,.2),y=Fc(Ft(1,0,0),new z().crossVectors(x,Ft(1,0,0)).normalize(),x),v=new G(new xn(.05,.026,.006),new He({color:mo[i].tab[e==="R"?1:0],roughness:.45}));v.quaternion.copy(y),v.position.copy(g).addScaledVector(x,5e-4),u.add(v);for(let E of[-.052,.052]){let A=new G(new Tt(.0075,12),f);A.quaternion.copy(y),A.position.copy(g).add(Ft(E*.5,.012,.004)).addScaledVector(x,8e-4),p(A)}let M=null,S;if(s.pro){let E=new G(new Un(.056,.04),f);E.quaternion.copy(Fc(r.V0.u,r.V0.v,r.V0.n)),E.position.copy(r.V0.p).addScaledVector(r.V0.n,-.0075),p(E);let A=r.sy1-r.sy0;M=new G(new Lt(.0085,A-.017,4,10),new It({color:16777215,toneMapped:!1})),M.scale.z=.5,M.position.set(r.sx,(r.sy0+r.sy1)/2,a-.0065),u.add(M),S=new j;let w=QM(t,n);S.add(w),S.position.copy(r.tipAt)}else{S=new j;let E=n(new G(new Tt(1,40),t.grille.clone()),"tips");E.scale.set(.098,.067,1),E.quaternion.copy(Fc(r.Vt.u,r.Vt.v,r.Vt.n)),E.position.copy(r.Vt.p).addScaledVector(r.Vt.n,-.0125),S.add(E);let A=new G(new Tt(.02,20),f);A.quaternion.copy(Fc(r.M0.u,r.M0.v,r.M0.n)),A.position.copy(r.M0.p).addScaledVector(r.M0.n,-.0105),p(A)}u.add(S);let b=new G(ln(o*.62,.2,4,()=>0,{rings:10,seg:64}),on([4,22]));b.position.set(0,-.22,a+.0015),b.userData.part="touch",b.userData.side=e==="R"?1:0,b.renderOrder=2,u.add(b);let _=ev(t,n);return _.position.set(.12,.03,.01),u.add(_),{group:u,head:h,tipGroup:S,driverGroup:_,touch:b,micMat:f,strip:M,tipBase:S.position.x,drvBase:_.position.x}}var h0={buds3pro:{hw:.72,hd:.6,r:.34,rr:.26,H:1.14,LH:.58,bx:.165},buds3:{hw:.72,hd:.58,r:.32,rr:.26,H:1.1,LH:.54,bx:.17}},Vu=.0085,Gi=.036;function nv(i){let e=h0[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,l=o-a,c=.005,u=ht(t,n,s,0,o,r),h=(x,m,g)=>{let y=1-.03*Math.max(0,Math.min(1,(l-m)/l));return u(x/y,m,g/y)*y},f=ht(t-Gi,n-Gi,s-Gi,l-.2,o-Gi-.01,Math.max(.03,r-Gi));return{C:e,HB:l,outer:h,base:(x,m,g)=>K(h(x,m,g),m-(l-c),.008),lid:(x,m,g)=>K(K(h(x,m,g),l+c-m,.008),-f(x,m,g),.01)}}function iv(i){let{hw:e,hd:t,r:n}=i.C,s=i.HB-.04,r=i.HB+.075,o=ht(e-Gi-.024,t-Gi-.024,n-Gi-.024,s,r,.075),a=[-1,1].map(c=>{let u=c*.245,h=At(u,r+.002,.15,.19,.075,.19,.075),f=je(u,r+.003,.04,c*.46,r+.003,-.28,.088);return(d,p,x)=>De(h(d,p,x),f(d,p,x),.045)});return{f:(c,u,h)=>K(o(c,u,h),-Math.min(a[0](c,u,h),a[1](c,u,h)),.018),y1:r}}function sv(i,e,t){let n=nv(i),{hw:s,hd:r,H:o,r:a}=n.C,l=n.HB,c=.03,u=Ke(`gb3-${i}-case`,()=>Ye(n.base,[-s-c,-c,-r-c],[s+c,l+.12,r+c],Vu)),h=iv(n),f=Ke(`gb3-${i}-tray`,()=>Ye(h.f,[-s,l-.04,-r],[s,h.y1+.03,r],Vu)),d=l+.07,p=Ke(`gb3-${i}-lid`,()=>Ye(n.lid,[-s-c,l-.02,-r-c],[s+c,o+.08,r+c],Vu,{classify:(E,A,w)=>A<d?1:0}).translate(0,-l,r)),x=new j;x.position.y=-1;let m=t(new G(u,e.metal),"case"),g=t(new G(f,e.insert),"case"),y=t(new G(p,[e.glass,e.metal]),"case");x.add(m,g);let v=new j;v.position.set(0,l,-r),v.add(y),v.rotation.x=-1.9,x.add(v);for(let E of[-1,1])for(let A of[-.02,.02]){let w=new G(new Pe(.008,.008,.01,12),e.copper);w.position.set(E*.43,h.y1+.008,-.24+A),x.add(w)}let M=new It({color:0,toneMapped:!1}),S=l*.46,b=Ct(n.base,Ft(0,S,0),Ft(0,0,1),1).z,_=new G(new Jt(.0105,16,10),M);return _.scale.z=.35,_.position.set(0,S,b+5e-4),_.userData.part="case",x.add(_),{caseGroup:x,lidPivot:v,leds:[_],HB:l,D:r*2}}function qu(i="buds3pro"){mo[i]||(i="buds3pro");let e=mo[i],t=YM(i),n={},s=new j;s.name="galaxy-"+i;let r=(O,H)=>{O.userData.part=H,O.castShadow=!0;let B=V=>{let Q=V.clone();return V.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(Q.onBeforeCompile=V.onBeforeCompile,Q.customProgramCacheKey=V.customProgramCacheKey),Q};O.material=Array.isArray(O.material)?O.material.map(B):B(O.material);for(let V of[O.material].flat())(n[H]||=new Set).add(V);return O},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:u}=sv(i,t,r);s.add(o);let h=h0[i].bx,f=-1+c+.13,d={};for(let O of["L","R"]){let H=O==="R"?1:-1,B=new j;B.position.set(H*.245,f,.15);let V=new j,Q=tv(i,O,t,r);Q.group.scale.x=H,V.add(Q.group);let re=new Xt;re.position.set(H*.15,-.13,0),V.add(re),B.add(V),s.add(B),d[O]={...Q,sideGroup:B,mount:V,shieldAnchor:re,shieldSize:[.5,.56,.4]}}s.position.y=.1,s.scale.setScalar(1);let p=new te,x={},m=0,g=0,y=0,v=0,M=1,S=1,b="off",_=new te(16777215),E=0,A=0,w=0,C=[d.L.touch,d.R.touch],L=new Set([d.L.micMat,d.R.micMat]),R=new te(15397375),T=new te,P=new te(16773336),N=new te(14412031),U={root:s,sides:d,parts:n,touchPanel:d.R.touch,touchPanels:C,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.5,.56,.4],ringScale:.8,views:{home:{az:.45,polar:1.28,r:7.4},sound:{az:.45,polar:1.28,r:7.4},controls:{az:.3,polar:1.3,r:5.2},device:{az:-.35,polar:1.12,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>d.R.touch.localToWorld(Ft(0,.05,.01)),mics:()=>d.L.head.localToWorld(Ft(0,-.46,.1)),tips:()=>d.R.tipGroup.localToWorld(Ft(.12,0,0)),case:()=>o.localToWorld(Ft(.42,c*.46,u/2)),driver:()=>d.R.driverGroup.localToWorld(Ft(0,.09,0))},setExplode(O){g=O?1:0},toggleSwivel(){S=S?0:1},setExtend(){},setShowcase(O){v=O?1:0},setLed(O,H){b=O,H&&_.set(H)},setMicGlow(O){A=O?1:0},thump(O=1){w=Math.max(w,O)},ripple(O,H,B){(B||U.touchPanel).material.uniforms.uRipple.value.set(O.x,O.y,H)},swipe(O,H,B){for(let V of C)V.material.uniforms.uSwipe.value.set(O,H,0,B)},get exploded(){return m},update(O,H,B){let V=1-Math.pow(.0015,O);m+=(g-m)*V*.9,y+=(v-y)*V*.9;let Q=ku(m),re=Math.max(Q,ku(y)*.8);M+=(Math.max(S,re)-M)*V*.7,a.rotation.x=-1.9*ku(M);for(let ue of["L","R"]){let ce=d[ue],pe=ue==="R"?1:-1,he=re*Math.sin(H*1.1+(pe>0?0:1.7))*.03;ce.sideGroup.position.set(pe*(.245+.42*re),f+.62*re+he,.15+.1*re),ce.mount.rotation.set(1.08*(1-Q),-pe*.95*re,0),ce.tipGroup.position.x=ce.tipBase+(e.pro?.3:.1)*Q,ce.driverGroup.visible=Q>.02,ce.driverGroup.position.x=ce.drvBase+.2*Q;let Fe=1+w*.02;ce.group.scale.set(pe*Fe,Fe,Fe)}w*=Math.pow(.02,O);for(let[ue,ce]of Object.entries(n)){x[ue]=(x[ue]||0)+((U.hover===ue?1:0)-(x[ue]||0))*V,p.copy(U.accent).multiplyScalar(.13*x[ue]);for(let pe of ce)pe.emissive&&!L.has(pe)&&pe.emissive.copy(p)}for(let ue of C){let ce=ue.material.uniforms;ce.uTime.value=H,ce.uColor.value.copy(U.accent),ce.uHoverAmt.value+=((U.hover==="touch"?1:0)-ce.uHoverAmt.value)*V,ce.uEnabled.value+=((B.touchPanel?1:.15)-ce.uEnabled.value)*V}E+=(A-E)*V;let J=E*(.55+.45*Math.sin(H*5));for(let ue of L)ue.emissive.copy(U.accent).multiplyScalar(J*1.4+.13*(x.mics||0));if(l.forEach(ue=>{let ce=0;b==="connected"?ce=.9:b==="pairing"?ce=Math.sin(H*12)>0?1:0:b==="charging"&&(ce=.4+.6*(.5+.5*Math.sin(H*2))),ue.material.color.copy(_).multiplyScalar(ce*3)}),e.pro){let ue=B.noiseMode;T.copy(R).lerp(ue==="ambient"?P:N,ue==="off"?0:.5);let ce=ue==="off"?1.1:1.8+.2*Math.sin(H*1.4);b==="pairing"?ce=Math.sin(H*12)>0?3:.3:b==="charging"?ce=1+1.4*(.5+.5*Math.sin(H*2)):b==="connected"&&T.lerp(_,.25);for(let pe of["L","R"])d[pe].strip.material.color.copy(T).multiplyScalar(ce)}}};return s.traverse(O=>{O.isMesh&&O.userData.part&&U.pickables.push(O)}),U.pickables.push(...C.filter(O=>!U.pickables.includes(O))),U}var ku=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var ju=(i,e)=>Ke(i,()=>{let t=performance.now(),n=e();return console.log(i,Math.round(performance.now()-t),"ms"),n}),We=1/40,rv=Kt(512,.7),ki=(i,e,t)=>new z(i,e,t),Bc=i=>Math.max(0,Math.min(1,i)),ov=(i,e,t)=>{let n=Bc((t-i)/(e-i));return n*n*(3-2*n)};function m0(i,e,t,{repeat:n=!1,aniso:s=4}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new pn(r);return o.colorSpace=Ut,o.anisotropy=s,n&&(o.wrapS=o.wrapT=yi),o}var av=()=>m0(64,64,(i,e,t)=>{i.fillStyle="#050607",i.fillRect(0,0,e,t),i.strokeStyle="#252a30",i.lineWidth=5;for(let n=-t;n<=e+t;n+=16)i.beginPath(),i.moveTo(n,0),i.lineTo(n+t,t),i.stroke(),i.beginPath(),i.moveTo(n+t,0),i.lineTo(n,t),i.stroke()},{repeat:!0,aniso:8}),cv=i=>m0(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.arc(t/2,n/2,t*.46,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.beginPath(),e.arc(t/2,n/2,t*.45,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,0.55)",e.font="bold 70px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+4)}),g0={black:{shell:{color:855569,metalness:.18,roughness:.2,clearcoat:1,clearcoatRoughness:.12},matte:{color:1908258,metalness:0,roughness:.5,bump:.12},caseOuter:{color:987155,metalness:.25,roughness:.16,clearcoat:1,clearcoatRoughness:.05},caseIn:{color:723982,metalness:0,roughness:.92,bump:.1},gold:13214298},bronze:{shell:{color:12944488,metalness:.9,roughness:.14,clearcoat:1,clearcoatRoughness:.05},matte:{color:8212293,metalness:0,roughness:.55,bump:.12},caseOuter:{color:10907228,metalness:.5,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},caseIn:{color:9330517,metalness:0,roughness:.6,bump:.2},gold:14726250}};function Yu(i){return new Ie({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?rv:null,bumpScale:i.bump||0})}function lv(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness||0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbl-twoTone",t}function uv(i){let e=g0[i];return{shell:lv(Yu(e.shell),e.matte),case:Yu(e.caseOuter),inner:Yu(e.caseIn),dark:new It({color:329223,side:zt,toneMapped:!1}),mesh:new It({color:1975080,map:av(),side:zt,toneMapped:!1}),mic:new He({color:460809,roughness:.82,metalness:.1,emissive:0,side:zt}),gold:new Ie({color:e.gold,metalness:1,roughness:.25}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1}),hinge:new Ie({color:e.caseOuter.color,metalness:.7,roughness:.3,clearcoat:.6})}}var Zu={y:1.6,z:22,r:18.5};function x0(i,e){let t=i+5.4,n=e-.15,s=10.9,r=-.8,o=Bc((t*s+n*r)/(s*s+r*r)),a=Math.hypot(t-s*o,n-r*o)-8.1,l=Math.hypot(i-Zu.y,e-Zu.z)-Zu.r;return K(a,-l,.85)}var _0=(i,e,t,n,s,r,o)=>{let a=s-t,l=r-n,c=i-t,u=e-n,h=Bc((c*a+u*l)/(a*a+l*l||1));return Math.hypot(c-a*h,u-l*h)-o},Bn={grille:[-6,3.9,-1.2,3.7,1.35],mic:[8.6,.6,.8],duct:[-8.6,-4.4,.4,-6.3,.7],ductHole:[-9.4,-4,1]},xs={vent:[-6.4,-.9,-1.4,-.9,1.3],mic:[-3.4,3.4,.7],pad:[-9.4,-.9,-9.4,1.6,2.3],pins:[[-9.4,-.55],[-9.4,1.25]]},Ku={dir:ki(-1,.22,-.08).normalize(),base:ki(-4.8,5.4,-1.2),len:3.6,end:3.35,r:2.15,holeR:1.4},Ju=null;function y0(){if(Ju)return Ju;let{dir:i,base:e,len:t,end:n,r:s}=Ku,r=je(e.x,e.y-1,e.z,e.x+i.x*t,e.y-1+i.y*t,e.z+i.z*t,s),o=je(e.x,e.y+1,e.z,e.x+i.x*t,e.y+1+i.y*t,e.z+i.z*t,s),a=e.clone().addScaledVector(i,n),l=An(0,-5.25,.45,7.35),c=An(0,5.45,-.5,7.25),u=je(0,-5.25,.45,0,5.45,-.5,7.08),h=je(-48,1.4,43,48,1.4,43,36),f=(p,x,m)=>{let g=De(De(u(p,x,m),l(p,x,m),1.35),c(p,x,m),1.35);g=K(g,-h(p,x,m),.9);let y=De(r(p,x,m),o(p,x,m),1.5);return y=K(y,(p-e.x)*i.x+(x-e.y)*i.y+(m-e.z)*i.z-n,.75),g=De(g,y,1.55),g};return Ju={f:(p,x,m)=>{let g=f(p,x,m);if(g>2.5||g<-3.5)return g;let y=g,v=p-a.x,M=x-a.y,S=m-a.z,b=v*i.x+M*i.y+S*i.z,_=Math.hypot(v-i.x*b,M-i.y*b,S-i.z*b);return y=K(y,-Math.max(_-Ku.holeR,-1-b),.2),y},base:f}}function hv(i,e,t,n){let s=0,r=20*n;if(i(s,e,t)>0)return null;for(let o=0;o<30;o++){let a=(s+r)/2;i(a,e,t)<0?s=a:r=a}return(s+r)/2}function dv(i,e,t,n,s=.05){let r=ki(i(e+s,t,n)-i(e-s,t,n),i(e,t+s,n)-i(e,t-s,n),i(e,t,n+s)-i(e,t,n-s));return r.length()?r.normalize():ki(1,0,0)}function Oc(i,e,t,{side:n=1,depth:s=.5,rings:r=6,seg:o=40,uvFn:a,reach:l=30}){let c=[],u=[],h=[],f=(g,y)=>{let v=hv(i,g,y,n);if(v===null)return null;let M=dv(i,v,g,y);return ki(v,g,y).addScaledVector(M,-s)},d=(g,y)=>{let v=f(g,y)||ki(n*5,g,y);c.push(v.x*We,v.y*We,v.z*We);let M=a(g,y);u.push(M[0],M[1])};d(t[0],t[1]);for(let g=0;g<o;g++){let y=g/o*Math.PI*2,v=Math.cos(y),M=Math.sin(y),S=0;for(;S<l&&e(t[0]+v*(S+.15),t[1]+M*(S+.15))<0;)S+=.15;for(let b=1;b<=r;b++)d(t[0]+v*S*(b/r),t[1]+M*S*(b/r))}let p=(g,y)=>1+g%o*r+(y-1);for(let g=0;g<o;g++){h.push(0,p(g,1),p(g+1,1));for(let y=1;y<r;y++)h.push(p(g,y),p(g,y+1),p(g+1,y+1),p(g,y),p(g+1,y+1),p(g+1,y))}let x=new Ht;if(x.setAttribute("position",new $e(c,3)),x.setAttribute("uv",new $e(u,2)),x.setIndex(h),x.computeVertexNormals(),x.attributes.normal.getX(0)*n<0){let g=x.index.array;for(let y=0;y<g.length;y+=3){let v=g[y+1];g[y+1]=g[y+2],g[y+2]=v}x.computeVertexNormals()}return x}var d0={min:[-14,-14.5,-9.5],max:[9.5,16,9.5]};function fv(){return ju("gbl-bud",()=>{let i=y0();return Ye(i.f,d0.min,d0.max,.21,{uvScale:3*We,mix:t=>1-ov(-5.8,-2.4,t)}).scale(We,We,We)})}var pv=(i,e=1/.55)=>(t,n)=>[(t-i[0])*e,(n-i[1])*e],zc=(i,e)=>ju(i,()=>e(y0()));var mv=()=>zc("gbl-grille-in",i=>Oc(i.f,(e,t)=>_0(e,t,...xs.vent)+.12,[(xs.vent[0]+xs.vent[2])/2,xs.vent[1]],{side:-1,depth:.55,uvFn:pv([0,0]),rings:5,seg:36})),Qu=(i,e,t)=>zc(i,n=>Oc(n.f,(s,r)=>Math.hypot(s-e[0],r-e[1])-e[2],[e[0],e[1]],{side:t,depth:1.3,uvFn:()=>[0,0],rings:2,seg:20})),gv=()=>Qu("gbl-mic-out",Bn.mic,1),xv=()=>Qu("gbl-duct-hole",Bn.ductHole,1),_v=()=>Qu("gbl-mic-in",xs.mic,-1),yv=()=>zc("gbl-duct",i=>Oc(i.f,(e,t)=>_0(e,t,Bn.duct[0],Bn.duct[1],Bn.duct[2],Bn.duct[3],Bn.duct[4]),[(Bn.duct[0]+Bn.duct[2])/2,(Bn.duct[1]+Bn.duct[3])/2],{depth:.6,uvFn:()=>[0,0],rings:3,seg:30})),tr={y:[-11.5,11],z:[-6.5,6.6]};function Mv(){return zc("gbl-touch",i=>Oc(i.f,(e,t)=>x0(e,t)+2.2,[-1,-.6],{depth:-.12,rings:14,seg:72,uvFn:(e,t)=>[(tr.z[1]-t)/(tr.z[1]-tr.z[0]),(e-tr.y[0])/(tr.y[1]-tr.y[0])]}))}function vv(i,e,t,n){let s=new j,r=t(new G(fv(),e.shell),"mics");s.add(r);let o=new G(Mv(),on([8,14]));o.userData.part="touch",o.userData.side=i==="R"?1:0,o.renderOrder=2,s.add(o);let a=e.mic,l=(S,b,_)=>{let E=new G(S,_);return E.userData.part=b,s.add(E),E};l(gv(),"mics",e.mic),l(xv(),"mics",e.mic),l(yv(),"mics",e.dark),l(_v(),"mics",e.dark);let c=new j,u=t(new G(mv(),e.mesh),"tips");c.add(u);let{dir:h,base:f,end:d,holeR:p}=Ku,x=f.clone().addScaledVector(h,d),m=t(new G(new Tt(p*We*.98,32),e.dark),"tips");m.quaternion.setFromUnitVectors(ki(0,0,1),h),m.position.copy(x).addScaledVector(h,-.55).multiplyScalar(We);let g=new G(new Tt(p*We*.8,24),e.mesh);g.quaternion.copy(m.quaternion),g.position.copy(x).addScaledVector(h,-.45).multiplyScalar(We),c.add(m,g),s.add(c);for(let[S,b]of xs.pins){let _=new G(new Pe(.62*We,.62*We,.7*We,14).rotateZ(Math.PI/2),e.gold);_.position.set(-7.35*We,S*We,b*We),s.add(_)}let y=new j,v=[];for(let S=0;S<=16;S++)v.push(new se(.012+S/16*.138,-.02*Math.pow(1-S/16,1.5)));y.add(t(new G(new bt(v,48).rotateZ(Math.PI/2),e.driver),"driver"));let M=t(new G(new Pe(.095,.095,.04,32).rotateZ(Math.PI/2),e.magnet),"driver");return M.position.x=.035,y.add(M),y.position.set(-.04,-.02,.01),y.visible=!1,s.add(y),{group:s,head:r,tipGroup:c,driverGroup:y,stemGroup:new j,touch:o,micMat:a,tipBase:0,drvBase:y.position.x}}var Vi={hw:25,hd:25,r:10.5,rr:4.6,H:27.8,LH:9.6,dome:.7,wall:2.6,deck:4.4};Vi.HB=Vi.H-Vi.LH;var $u=.25,go={x:10.4,z:-1.5,depth:9.6},nr=Vi.HB-Vi.deck;function Ev(i,e,t,n){let s=go.x-n,r=nr+e,o=go.z-t;return ki(i==="R"?s:-s,r,o)}var bv=(i,e,t)=>x0(go.z-e,go.x-Math.abs(i))-t,Sv=(i,e,t,n)=>(s,r,o)=>{let a=bv(s,o,i)+n,l=Math.abs(r-(e+t)/2)-(t-e)/2+n;return Math.min(Math.max(a,l),0)+Math.hypot(Math.max(a,0),Math.max(l,0))-n};function Tv(){let{hw:i,hd:e,r:t,rr:n,H:s,LH:r,dome:o,wall:a,HB:l}=Vi,c=ht(i,e,t,0,s,n),u=(y,v,M)=>c(y,v,M)-o*Bc((v-l)/r)*Math.max(0,1-(y/i)**2)*Math.max(0,1-(M/e)**2)*1.6,h=ht(i-a,e-a,t-a,nr,l+6,1.3),f=Sv(.9,nr-go.depth,nr+8,3.2),d=At(0,l+$u,-e+8.4,11.6,1.1,1.7,.8),p=At(0,6.2,-e,4.3,1.55,3,1.4),x=At(0,l,-e+1.6,10.8,3.6,3.2,1);return{outer:u,base:(y,v,M)=>{let S=u(y,v,M);if(S>3)return S;let b=K(S,v-(l-$u),.4);return b=K(b,-h(y,v,M),.6),b=K(b,-f(y,v,M),.8),b=K(b,-p(y,v,M),.2),b=K(b,-x(y,v,M),.3),b},lid:(y,v,M)=>{let S=u(y,v,M);if(S>3)return S;let b=K(S,l+$u-v,.4);return b=K(b,-d(y,v,M),.3),b=K(b,-x(y,v,M),.3),b}}}function f0(i){let{hw:e,hd:t,H:n,HB:s}=Vi,r=1.2;return ju(`gbl-case-${i}`,()=>{let o=Tv(),a=(u,h,f)=>o.outer(u,h,f)<-.5?1:0,l=.4;return(i==="base"?Ye(o.base,[-e-r,-r,-t-r],[e+r,s+.8,t+r],l,{classify:a,uvScale:3*We}):Ye(o.lid,[-e-r,s-.8,-t-r],[e+r,n+1.6,t+r],l,{classify:a,uvScale:3*We}).translate(0,-s,t)).scale(We,We,We)})}function wv(i,e){let{hd:t,HB:n}=Vi,s=e(new G(f0("base"),[i.case,i.inner]),"case"),r=e(new G(f0("lid"),[i.case,i.inner]),"case"),o=new j;o.position.y=-1,o.add(s);for(let f of["L","R"])for(let[d,p]of xs.pins){let x=Ev(f,-8.6,d,p),m=new G(new Pe(.6*We,.6*We,.5*We,14),i.gold);m.position.set(x.x*We,(x.y-.25)*We,x.z*We),o.add(m)}for(let[f,d]of[["L",-9.8],["R",9.8]]){let p=new G(new Un(4.6*We,4.6*We).rotateX(-Math.PI/2),new It({map:cv(f),transparent:!0,depthWrite:!1,toneMapped:!1}));p.position.set(d*We,(nr+.05)*We,17.6*We),p.renderOrder=1,o.add(p)}let a=new G(new Tt(.45*We,14).rotateX(-Math.PI/2),i.dark);a.position.set(0,(nr+.06)*We,14*We),o.add(a);let l=new j;l.position.set(0,n*We,-t*We),l.add(r);let c=new G(new xn(21*We,1.2*We,8.5*We),i.hinge);c.position.set(0,.55*We,-1.4*We),c.userData.part="case",l.add(c),l.rotation.x=-1.9,o.add(l);let u=new It({color:0,toneMapped:!1}),h=new G(new Jt(.62*We,14,10),u);return h.scale.z=.4,h.position.set(0,n*.5*We,(t+.02)*We),h.userData.part="case",o.add(h),{caseGroup:o,lidPivot:l,leds:[h],HB:n*We,D:t*2*We}}function M0(i="black"){g0[i]||(i="black");let e=uv(i),t={},n=new j;n.name="galaxy-buds-live";let s=(C,L)=>{C.userData.part=L,C.castShadow=!0;let R=T=>{let P=T.clone();return T.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(P.onBeforeCompile=T.onBeforeCompile,P.customProgramCacheKey=T.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(R):R(C.material);for(let T of[C.material].flat())(t[L]||=new Set).add(T);return C},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=wv(e,s);n.add(r);let u=.7,h={};for(let C of["L","R"]){let L=C==="R"?1:-1,R=new j;R.position.set(L*u,.12,.05);let T=new j,P=vv(C,e,s,i);P.group.scale.x=L,T.add(P.group),T.rotation.y=-L*.35,R.add(T),n.add(R),h[C]={...P,sideGroup:R,mount:T}}n.position.y=.1,n.scale.setScalar(1.12);let f=new te,d={},p=0,x=0,m=1,g=1,y="off",v=new te(16777215),M=0,S=0,b=0,_=(C,L,R)=>new z(C,L,R),E=[h.L.touch,h.R.touch],A=new Set([h.L.micMat,h.R.micMat]),w={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:E,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.3,.5,.34],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(_(7.4*We,0,0)),mics:()=>h.L.head.localToWorld(_(7*We,Bn.mic[0]*We,Bn.mic[1]*We)),tips:()=>h.R.group.localToWorld(_(-8.6*We,-3.7*We,-.9*We)),case:()=>r.localToWorld(_(.35,l*.5,c/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.1,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,L){y=C,L&&v.set(L)},setMicGlow(C){S=C?1:0},thump(C=1){b=Math.max(b,C)},ripple(C,L,R){(R||w.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,L)},swipe(C,L,R){w.touchPanel.material.uniforms.uSwipe.value.set(C,L,0,R)},get exploded(){return p},update(C,L,R){let T=1-Math.pow(.0015,C);p+=(x-p)*T*.9;let P=p0(p);m+=(Math.max(g,P)-m)*T*.7,o.rotation.x=-1.9*p0(m);for(let U of["L","R"]){let O=h[U],H=U==="R"?1:-1,B=Math.sin(L*1.1+(H>0?0:1.7))*.03;O.sideGroup.position.set(H*(u+.3*P),.12+.3*P+B,.05),O.tipGroup.position.x=O.tipBase-.32*P,O.driverGroup.visible=P>.02,O.driverGroup.position.x=O.drvBase-.2*P;let V=1+b*.02;O.group.scale.set(H*V,V,V)}b*=Math.pow(.02,C);for(let[U,O]of Object.entries(t)){d[U]=(d[U]||0)+((w.hover===U?1:0)-(d[U]||0))*T,f.copy(w.accent).multiplyScalar(.13*d[U]);for(let H of O)H.emissive&&!A.has(H)&&H.emissive.copy(f)}for(let U of E){let O=U.material.uniforms;O.uTime.value=L,O.uColor.value.copy(w.accent),O.uHoverAmt.value+=((w.hover==="touch"?1:0)-O.uHoverAmt.value)*T,O.uEnabled.value+=((R.touchPanel?1:.15)-O.uEnabled.value)*T}M+=(S-M)*T;let N=M*(.55+.45*Math.sin(L*5));for(let U of A)U.emissive.copy(w.accent).multiplyScalar(N*1.2+.13*(d.mics||0));a.forEach(U=>{let O=0;y==="connected"?O=.9:y==="pairing"?O=Math.sin(L*12)>0?1:0:y==="charging"&&(O=.4+.6*(.5+.5*Math.sin(L*2))),U.material.color.copy(v).multiplyScalar(O*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&w.pickables.push(C)}),w.pickables.push(...E.filter(C=>!w.pickables.includes(C))),w}var p0=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var at=(i,e,t)=>new z(i,e,t),Gc=.0056,v0=.0105,_s=(i,e)=>(i.quaternion.setFromUnitVectors(at(0,1,0),e.clone().normalize()),i),E0=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Vc(i,e,t,{srgb:n=!0}={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new pn(s);return n&&(r.colorSpace=Ut),r.anisotropy=4,r}var eh=(i,e,t,n,s,r)=>{i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()};function Rv(i){return Vc(160,640,(e,t,n)=>{e.fillStyle="#42464e",e.fillRect(0,0,t,n);let s=e.createLinearGradient(0,0,t,0);if(s.addColorStop(0,"rgba(255,255,255,0.10)"),s.addColorStop(.5,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=s,e.fillRect(0,0,t,n),i==="grille"){e.fillStyle="#08090a";for(let[r,o]of[[34,96],[n-96,n-34]])for(let a=r,l=0;a<o;a+=9,l++)for(let c=40+l%2*6;c<t-36;c+=12)e.beginPath(),e.arc(c,a,2.6,0,7),e.fill();return}e.save(),i==="oval"?(e.beginPath(),e.ellipse(t/2,n*.42,t*.38,n*.34,0,0,7),e.clip()):(eh(e,14,14,t-28,n*.66,46),e.clip()),e.strokeStyle="rgba(235,240,250,0.78)",e.lineWidth=4;for(let r=-n;r<n*1.2;r+=12)e.beginPath(),e.moveTo(-10,r+60),e.lineTo(t+10,r-70),e.stroke();e.restore()})}var b0=(i,e)=>Vc(128,128,(t,n)=>{t.fillStyle=i,t.fillRect(0,0,n,n),t.fillStyle=e;for(let s=0,r=4;r<n;r+=7,s++)for(let o=s%2*4+3;o<n;o+=8)t.beginPath(),t.arc(o,r,2.3,0,7),t.fill()}),Av=()=>Vc(512,128,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.strokeStyle="#fff",i.lineWidth=3;for(let n=-t;n<e+t;n+=8)i.beginPath(),i.moveTo(n,t),i.lineTo(n+t*.7,0),i.stroke()},{srgb:!1}),S0=()=>Vc(512,384,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#0c1126"),n.addColorStop(1,"#1b2347"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e*.72,t*.2,0,e*.72,t*.2,e*.55);s.addColorStop(0,"rgba(90,140,255,0.45)"),s.addColorStop(1,"rgba(90,140,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,255,255,0.55)";for(let o=0;o<4;o++)i.beginPath(),i.arc(30+o*22,28,5,0,7),i.fill();i.fillStyle="rgba(190,210,255,0.5)",eh(i,e*.22,t*.22,e*.56,t*.16,16),i.fill(),i.fillStyle="rgba(190,210,255,0.22)",eh(i,e*.3,t*.44,e*.4,t*.05,8),i.fill();let r=[[.27,"#6fe3a1",.85],[.5,"#8fb6ff",.55],[.73,"#6fe3a1",1]];for(let[o,a,l]of r)i.lineWidth=12,i.strokeStyle="rgba(255,255,255,0.14)",i.beginPath(),i.arc(e*o,t*.68,44,0,7),i.stroke(),i.strokeStyle=a,i.lineCap="round",i.beginPath(),i.arc(e*o,t*.68,44,-Math.PI/2,-Math.PI/2+Math.PI*2*l),i.stroke();i.fillStyle="rgba(255,255,255,0.3)";for(let o=0;o<5;o++)i.beginPath(),i.arc(e/2+(o-2)*16,t-24,o===2?5:3.5,0,7),i.fill()}),th={"jbl-tour-pro":{black:{label:"Black",body:1513499,case:1710878,inner:855311,tip:1776671},latte:{label:"Latte",body:11905433,case:12365984,inner:10129281,tip:13616824}},"jbl-live-beam":{black:{label:"Black",body:3026997,case:2961204,inner:1710878,tip:2303016},green:{label:"Green",body:2058840,case:2254166,inner:1722944,tip:1920322},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-buds":{black:{label:"Black",body:3158583,case:3092790,inner:1776672,tip:2829360},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-flex":{black:{label:"Black",body:723982,case:2961204,inner:1710878,tip:2303016},sand:{label:"Sand",body:11574404,case:12759711,inner:13681587,tip:14471876},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692}}},Cv={"jbl-tour-pro":{metalness:.25,roughness:.5,clearcoat:.1,clearcoatRoughness:.5,bump:.1},"jbl-live-beam":{metalness:.5,roughness:.5,clearcoat:.2,clearcoatRoughness:.4,bump:.12},"jbl-live-buds":{metalness:.55,roughness:.4,clearcoat:.25,clearcoatRoughness:.35,bump:.12},"jbl-live-flex":{metalness:0,roughness:.12,clearcoat:1,clearcoatRoughness:.05,bump:0}};function Pv(i){let e=th[i].black,t=Cv[i],n=Kt(512,.7),s=(o,a)=>(o.userData.role=a,o),r=i==="jbl-tour-pro";return{body:s(new Ie({color:e.body,metalness:t.metalness,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,bumpMap:t.bump?n:null,bumpScale:t.bump}),"body"),plate:new Ie({color:16777215,map:Rv(r?"grille":i==="jbl-live-buds"?"oval":"pill"),metalness:r?.3:.55,roughness:r?.4:.16,clearcoat:1,clearcoatRoughness:.05}),case:s(new Ie({color:th[i].black.case,metalness:r?.35:.6,roughness:r?.5:.38,clearcoat:r?.05:.2,clearcoatRoughness:.4,bumpMap:n,bumpScale:.1}),"case"),inner:s(new Ie({color:e.inner,roughness:r?.7:.55,clearcoat:.1,bumpMap:n,bumpScale:.2}),"inner"),silicone:s(new Ie({side:zt,color:e.tip,roughness:.5,sheen:.5,sheenColor:new te(7041152),sheenRoughness:.5}),"tip"),dark:new He({color:328966,roughness:.9}),mic:new He({color:657932,roughness:.8,emissive:new te(0)}),steel:new Ie({color:12172742,metalness:1,roughness:.28}),copper:new Ie({color:12946274,metalness:1,roughness:.28}),gold:new Ie({color:14264671,metalness:1,roughness:.25}),seam:new Ie({color:13225172,metalness:1,roughness:.18}),speaker:new He({map:b0("#8f939b","#23252a"),metalness:.6,roughness:.45}),micMesh:new He({map:b0("#9ea2aa","#1a1b1e"),metalness:.6,roughness:.5}),glass:new Ie({color:329224,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03}),screen:new Ie({color:658452,map:S0(),emissive:16777215,emissiveMap:S0(),emissiveIntensity:.42,roughness:.08,clearcoat:1,clearcoatRoughness:.03,metalness:.1}),ribs:new He({color:0,alphaMap:Av(),opacity:.5,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1})}}function T0(i,e,t,n){let s=new Ni;s.moveTo(-i+t,-e),s.lineTo(i-t,-e),s.absarc(i-t,-e+t,t,-Math.PI/2,0),s.lineTo(i,e-t),s.absarc(i-t,e-t,t,0,Math.PI/2),s.lineTo(-i+t,e),s.absarc(-i+t,e-t,t,Math.PI/2,Math.PI),s.lineTo(-i,-e+t),s.absarc(-i+t,-e+t,t,Math.PI,Math.PI*1.5);let r=new rs(s,{depth:n,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16});return r.translate(0,0,-n/2),r}function nh(i,e,t=1){let n=new j,s=[new se(.03*t,0)];for(let a=0;a<=24;a++){let l=a/24;s.push(new se((.046+.062*Math.sin(Math.min(1,(1-l)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,l*5)))*t,l*.12*t))}let r=e(new G(new bt(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.scale.set(1,1,1.1);let o=new G(new Tt(.036*t,28).rotateY(-Math.PI/2),i.micMesh);return o.position.x=-.118*t,n.add(r,o),n}function ih(i,e,t,n=.01){let s=new z().subVectors(t,e).normalize();i.position.copy(t).addScaledVector(s,n),i.quaternion.setFromUnitVectors(at(-1,0,0),s)}function kc(i,e,t){let n=new j,s=[];for(let o=0;o<=16;o++)s.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));n.add(e(new G(new bt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new G(new Pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.03,n.add(r),n.position.copy(t),n.visible=!1,n}function Wc(i,e,{hw:t,hl:n,n:s,px:r,py:o,pz:a=0,raise:l=.005}){let c=ln(t,n,s,(h,f)=>l*(1-Math.min(1,Math.pow(Math.abs(h),4)+Math.pow(Math.abs(f),4)))**.35,{rings:10,seg:72}),u=e(new G(c,i.plate),"touch");return u.rotation.y=Math.PI/2,u.position.set(r,o,a),u}function Xc(i,e,t,n,s,r,o=0){let a=new G(ln(i,e,t,()=>0,{rings:10,seg:64}),on([6,24]));return a.rotation.y=Math.PI/2,a.position.set(s,r,o),a.userData.part="touch",a.userData.side=n==="R"?1:0,a.renderOrder=2,a}function sh({top:i,bottom:e,wTop:t,wBot:n,t:s,rr:r,cx:o=0,zc:a=0}){return(l,c,u)=>{let h=Math.max(e,Math.min(i,c)),f=(h-e)/(i-e),d=n+(t-n)*f,x=Math.hypot(c-h,u-a)-d+r,m=Math.abs(l-o)-s+r;return Math.min(Math.max(x,m),0)+Math.hypot(Math.max(x,0),Math.max(m,0))-r}}function Mo(i,e,t){let n=Ct(i,e,t.clone().normalize(),.8),s=.004,r=at(i(n.x+s,n.y,n.z)-i(n.x-s,n.y,n.z),i(n.x,n.y+s,n.z)-i(n.x,n.y-s,n.z),i(n.x,n.y,n.z+s)-i(n.x,n.y,n.z-s)).normalize();return{p:n,n:r}}var ir={stem:{top:.06,bottom:-.3,wTop:.092,wBot:.078,t:.07,rr:.036},headA:{c:at(-.07,.13,0),r:.15},headB:{c:at(-.05,.17,-.015),r:.125},noz:{a:at(-.17,.15,.005),b:at(-.27,.19,.02),r:.07},plane:.072};function Iv(){let{stem:i,headA:e,headB:t,noz:n,plane:s}=ir,r=sh(i),o=An(e.c.x,e.c.y,e.c.z,e.r),a=An(t.c.x,t.c.y,t.c.z,t.r),l=je(n.a.x,n.a.y,n.a.z,n.b.x,n.b.y,n.b.z,n.r);return{f:(u,h,f)=>{let d=De(De(o(u,h,f),a(u,h,f),.07),r(u,h,f),.06);return d=K(d,u-s,.03),De(d,l(u,h,f),.05)}}}function Lv(i,e,t,n){let s=Iv(),r=Ke("jbll-beam-bud",()=>Ye(s.f,[-.4,-.36,-.2],[.12,.32,.2],Gc)),o=new j,a=t(new G(r,e.body),"mics"),l=Wc(e,t,{hw:.062,hl:.22,n:3.4,px:ir.plane+8e-4,py:-.04}),c=Xc(.062,.22,3.4,i,ir.plane+.0065,-.04),u=e.mic.clone(),h=[],f=[[at(-.13,.22,.075),at(-.25,.95,.4),.014,"steel"],[at(-.15,.2,-.045),at(-.3,.95,-.12),.012,"steel"],[at(-.12,.24,0),at(-.3,.9,.12),.026,"dark"]];for(let[v,M,S,b]of f){let{p:_,n:E}=Mo(s.f,v,M),A=_s(new G(new Pe(S,S,.006,20),b==="dark"?u:e.steel),E);A.position.copy(_).addScaledVector(E,-6e-4),h.push(A)}let d=new G(new Jt(1,20,12),e.dark);d.scale.set(.004,.028,.02),d.position.set(-ir.stem.t+5e-4,-.12,0);let p=Mo(s.f,at(-.01,-.22,0),at(-.15,-1,.1)),x=_s(new G(new Pe(.03,.03,.008,24),e.steel),p.n);x.position.copy(p.p).addScaledVector(p.n,-.001);let m=_s(new G(new Pe(.016,.016,.01,16),e.dark),p.n);m.position.copy(p.p).addScaledVector(p.n,5e-4);let g=nh(e,t,1.12);ih(g,ir.noz.a,ir.noz.b,0);let y=kc(e,t,at(-.12,.15,0));return o.add(a,l,c,...h,d,x,m,g,y),o.rotation.set(.1,0,-.08),{group:o,head:a,tipGroup:g,driverGroup:y,touch:c,micMat:h[2].material,tipBase:g.position.x,drvBase:y.position.x}}var xo={head:{c:at(-.07,.085,0),r:.148,h:.115,rr:.06},stem:{top:.04,bottom:-.3,wTop:.085,wBot:.068,t:.058,rr:.03,cx:0},noz:{a:at(-.17,.09,0),b:at(-.26,.115,.025),r:.058},plane:.055};function Dv(){let{head:i,stem:e,noz:t,plane:n}=xo,s=sh(e),r=Oi(i.c.x,i.c.y,i.c.z,i.r,i.h,i.rr),o=je(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(l,c,u)=>{let h=Math.abs(l-i.c.x)<i.h-.02?.0022*(.5+.5*Math.cos((l-i.c.x)/.022*Math.PI*2)):0,f=De(r(l,c,u)-h,s(l,c,u),.045);return f=K(f,l-n,.02),De(f,o(l,c,u),.05)}}}function Nv(i,e,t){let n=Dv(),s=Ke("jbll-tourpro-bud",()=>Ye(n.f,[-.36,-.36,-.2],[.1,.26,.2],Gc)),r=new j,o=t(new G(s,e.body),"mics"),a=Wc(e,t,{hw:.052,hl:.235,n:5,px:xo.plane+8e-4,py:-.04,raise:.004}),l=Xc(.052,.235,5,i,xo.plane+.0055,-.04),c=e.mic.clone(),u=Mo(n.f,at(-.07,.1,0),at(0,1,0)),h=t(_s(new G(new Pe(.014,.014,.006,16),c),u.n),"mics");h.position.copy(u.p);let f=t(new G(new Jt(1,18,12),e.copper),"driver");f.scale.set(.02,.012,.03),f.position.set(-.025,-.3,0),f.userData.part="case";let d=nh(e,t);ih(d,xo.noz.a,xo.noz.b,.012);let p=kc(e,t,at(-.1,.085,0));return r.add(o,a,l,h,f,d,p),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:d,driverGroup:p,touch:l,micMat:h.material,tipBase:d.position.x,drvBase:p.position.x}}var _o={a:{p:at(-.02,-.04,0),q:at(-.02,.06,0),r:.16},b:{c:at(-.1,-.02,.03),r:.15},noz:{a:at(-.17,-.01,.035),b:at(-.23,.01,.05),r:.07},plane:.118};function Uv(){let{a:i,b:e,noz:t,plane:n}=_o,s=je(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),r=An(e.c.x,e.c.y,e.c.z,e.r),o=je(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(l,c,u)=>{let h=De(s(l,c,u),r(l,c,u),.09);return h=K(h,l-n,.035),De(h,o(l,c,u),.05)}}}function Hv(i,e,t){let n=Uv(),s=Ke("jbll-buds-bud",()=>Ye(n.f,[-.38,-.26,-.22],[.14,.3,.22],Gc)),r=new j,o=t(new G(s,e.body),"mics"),a=Wc(e,t,{hw:.092,hl:.14,n:2.3,px:_o.plane+8e-4,py:.01,raise:.006}),l=Xc(.092,.14,2.3,i,_o.plane+.0075,.01),c=e.mic.clone(),u=[],h=[[at(-.12,.1,.1),at(-.3,.7,.9),.028,"micMesh"],[at(-.14,.18,-.02),at(-.3,.95,-.1),.012,"dark"],[at(-.1,-.12,.1),at(-.3,-.7,.8),.01,"steel"]];for(let[p,x,m,g]of h){let{p:y,n:v}=Mo(n.f,p,x),M=_s(new G(new Pe(m,m,.006,20),g==="dark"?c:e[g]),v);M.position.copy(y).addScaledVector(v,-8e-4),u.push(M)}let f=nh(e,t,1.1);ih(f,_o.noz.a,_o.noz.b,0);let d=kc(e,t,at(-.1,0,0));return r.add(o,a,l,...u,f,d),r.rotation.set(.05,0,-.1),{group:r,head:o,tipGroup:f,driverGroup:d,touch:l,micMat:u[1].material,tipBase:f.position.x,drvBase:d.position.x}}var yo={head:{p:at(-.06,.12,.02),q:at(-.04,.2,-.01),r:.158},stem:{top:.06,bottom:-.4,wTop:.088,wBot:.064,t:.062,rr:.034,cx:0},plane:.064,dish:{dir:at(-.95,.16,.28),r:.085}};function Fv(){let{head:i,stem:e,plane:t,dish:n}=yo,s=sh(e),r=je(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),o=(h,f,d)=>K(De(r(h,f,d),s(h,f,d),.07),h-t,.03),a=Ct(o,at(-.05,.15,.02),n.dir.clone().normalize(),.5),l=n.dir.clone().normalize(),c=(h,f,d)=>{let p=h-a.x,x=f-a.y,m=d-a.z,g=p*l.x+x*l.y+m*l.z,v=Math.hypot(p-l.x*g,x-l.y*g,m-l.z*g)-n.r+.006,M=Math.abs(g)-.012+.006;return Math.min(Math.max(v,M),0)+Math.hypot(Math.max(v,0),Math.max(M,0))-.006};return{f:(h,f,d)=>K(o(h,f,d),-c(h,f,d),.006),G:a,dn:l}}function Bv(i,e,t){let n=Fv(),s=Ke("jbll-flex-bud",()=>Ye(n.f,[-.3,-.46,-.22],[.1,.38,.22],Gc)),r=new j,o=t(new G(s,e.body),"mics"),a=Wc(e,t,{hw:.05,hl:.27,n:4.2,px:yo.plane+8e-4,py:-.07,raise:.004}),l=Xc(.05,.27,4.2,i,yo.plane+.0055,-.07),c=new j,u=t(new G(new Tt(yo.dish.r-.006,36),e.speaker),"tips");u.material.side=zt,u.quaternion.setFromUnitVectors(at(0,0,1),n.dn),c.add(u),c.position.copy(n.G).addScaledVector(n.dn,.004);let h=e.mic.clone(),f=Mo(n.f,at(-.005,-.3,0),at(0,-1,.25)),d=t(_s(new G(new Pe(.036,.036,.008,24),e.micMesh),f.n),"mics");d.material=h,d.position.copy(f.p).addScaledVector(f.n,-.002);let p=_s(new G(new en(.038,.004,8,32).rotateX(Math.PI/2),e.steel),f.n);p.position.copy(f.p).addScaledVector(f.n,5e-4);let x=[-.07,-.015].map(g=>{let y=new G(new Tt(.011,14).rotateY(-Math.PI/2),e.dark);return y.position.set(-yo.stem.t-8e-4,g-.12,0),y}),m=kc(e,t,at(-.07,.14,.02));return r.add(o,a,l,c,d,p,...x,m),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:c,driverGroup:m,touch:l,micMat:d.material,tipBase:c.position.x,drvBase:m.position.x}}var w0={"jbl-tour-pro":Nv,"jbl-live-beam":Lv,"jbl-live-buds":Hv,"jbl-live-flex":Bv},Ov={"jbl-tour-pro":{hw:.51,hd:.27,r:.13,rr:.075,H:1.11,LH:.32,wells:"tour",screen:"front",pad:!1},"jbl-live-beam":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0},"jbl-live-buds":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"bean",screen:"top",pad:!0},"jbl-live-flex":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0}};function R0(i,e,t){if(i.wells==="bean")return Rt(t*.24,e-.07,.02,.19,.13,.27);if(i.wells==="tour"){let r=Rt(t*.21,e-.1,0,.15,.16,.17),o=je(t*.21,e-.16,0,t*.21,e-.5,0,.085);return(a,l,c)=>De(r(a,l,c),o(a,l,c),.05)}let n=Rt(t*.2,e-.06,-.12,.15,.12,.16),s=je(t*.2,e-.09,-.08,t*.32,e-.12,.26,.07);return(r,o,a)=>De(n(r,o,a),s(r,o,a),.06)}function zv(i){let e=Ov[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,l=o-a,c=.03,u=.005,h=ht(t,n,s,0,o,r),f=e.swell||0,d=(b,_,E)=>{let A=(_-l)/(o*.6),w=1+f*Math.max(0,1-A*A);return h(b/w,_,E/w)*w},p=o-c-.01,x=ht(t-c,n-c,Math.max(.04,s-c),l-.2,p,Math.max(.02,r-c));if(e.pad){let b=ht(t*.6,n*.55,.1,p-.045,p+.2,.025),_=x;x=(E,A,w)=>K(_(E,A,w),-b(E,A,w),.012)}let m=ht(t-c,n-c,Math.max(.04,s-c),l-.03,l+.2,.012),g=R0(e,l,-1),y=R0(e,l,1),v=At(0,l*.36,-n,.05,.017,.03,.014);return{C:e,HB:l,outer:d,base:(b,_,E)=>{let A=K(d(b,_,E),_-(l-u),.008);return A=K(A,-m(b,_,E),.01),A=K(A,-Math.min(g(b,_,E),y(b,_,E)),.02),A=K(A,-v(b,_,E),.003),A},lid:(b,_,E)=>K(K(d(b,_,E),l+u-_,.008),-x(b,_,E),.012)}}function Gv(i,e,t){let n=zv(i),{hw:s,hd:r,H:o,r:a,rr:l}=n.C,{HB:c}=n,u=n.C.LH,h=(A,w,C)=>n.outer(A,w,C)<-.012?1:0,f=.03,d=Ke(`jbll-${i}-case`,()=>Ye(n.base,[-s-f,-f,-r-f],[s+f,c+.02,r+f],v0,{classify:h})),p=Ke(`jbll-${i}-lid`,()=>Ye(n.lid,[-s-f,c-.02,-r-f],[s+f,o+.08,r+f],v0,{classify:h}).translate(0,-c,r)),x=new j,m=i==="jbl-tour-pro";x.position.y=m?-1.2:-.95,x.add(t(new G(d,[e.case,e.inner]),"case"));let g=new j;g.position.set(0,c,-r),g.add(t(new G(p,[e.case,e.inner]),"case")),g.rotation.x=-1.9,x.add(g);let y=new G(new lo(m?.4:.34,.05,.05,3,.012),e.steel);y.position.set(0,c+.002,-r+.022),x.add(y);let v=m?{x:.21,y:c-.58,z:0}:n.C.wells==="bean"?{x:.24,y:c-.195,z:.02}:{x:.2,y:c-.172,z:-.1};for(let A of[-1,1])for(let w of[-.022,.022]){let C=new G(new Pe(.008,.008,.012,12),e.gold);C.position.set(A*v.x+w,v.y,v.z),x.add(C)}if(!m){let A=new G(new Un(s*2-.34,.15).rotateX(-Math.PI/2),e.ribs);A.position.set(0,c-.03+.001,-r+.16),x.add(A);for(let w of[-1,1]){let C=new G(new Tt(.018,18).rotateX(-Math.PI/2),e.dark);C.position.set(w*(s-.1),c-.03+.001,.12),x.add(C)}}let M=new j,S;if(n.C.screen==="top"){let A=s-.13,w=r-.12,C=new G(T0(A,w,.085,.012).rotateX(-Math.PI/2),e.glass);C.position.set(0,u-.004,r),S=new G(ln(A-.07,w-.07,7,()=>0,{rings:4,seg:48}),e.screen),S.rotation.x=-Math.PI/2,S.position.set(0,u+.0075,r),M.add(C,S),g.add(M)}else{let A=s-.06,w=.33,C=new G(T0(A,w,.05,.012),e.glass);C.position.set(0,.07+w,r-.003),S=new G(ln(A-.045,w-.045,7,()=>0,{rings:4,seg:48}),e.screen),S.position.set(0,.07+w,r+.0085),M.add(C,S),x.add(M);let L=new Ni,R=(O,H,B,V)=>{O.moveTo(-H+V,-B),O.lineTo(H-V,-B),O.absarc(H-V,-B+V,V,-Math.PI/2,0),O.lineTo(H,B-V),O.absarc(H-V,B-V,V,0,Math.PI/2),O.lineTo(-H+V,B),O.absarc(-H+V,B-V,V,Math.PI/2,Math.PI),O.lineTo(-H,-B+V),O.absarc(-H+V,-B+V,V,Math.PI,Math.PI*1.5)};R(L,s+.001,r+.001,a);let T=new is;R(T,s-.02,r-.02,a-.02),L.holes.push(T);let P=new rs(L,{depth:.014,bevelEnabled:!1,curveSegments:12});P.rotateX(-Math.PI/2);let N=new G(P,e.seam);N.position.y=c-.007,N.scale.set(1,1,-1),x.add(N);let U=new G(new lo(s*1.5,.5,.02,3,.01),e.inner);U.position.set(0,c*.5,-r-.003),x.add(U)}S.userData.part="case";let b=new It({color:0,toneMapped:!1}),_=new G(new Jt(.011,14,10),b);_.scale.z=.4,_.position.set(0,m?.03:c*.4,r+.001),_.userData.part="case",x.add(_);let E=new G(new Lt(.011,.07,4,12).rotateZ(Math.PI/2),e.dark);return E.scale.z=.3,E.position.set(0,c*.36,-r+.004),x.add(E),{caseGroup:x,lidPivot:g,leds:[_],HB:c,D:r*2,screenMesh:S}}var Vv={"jbl-tour-pro":{sideX:.62,sideY:.1,sideZ:.1,rotY:.35,scale:1,rootY:.55,views:{home:{az:.5,polar:1.28,r:7.4},controls:{az:1.2,polar:1.32,r:5.4},device:{az:-.25,polar:1.12,r:6.6},explode:{az:.6,polar:1.15,r:8.2}}},"jbl-live-beam":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-buds":{sideX:.62,sideY:.12,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-flex":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}}};function vo(i="jbl-live-beam"){w0[i]||(i="jbl-live-beam");let e=Pv(i),t=Vv[i],n={},s=new j;s.name=i;let r=(L,R)=>{L.userData.part=R,L.castShadow=!0;let T=P=>{let N=P.clone();return P.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(N.onBeforeCompile=P.onBeforeCompile,N.customProgramCacheKey=P.customProgramCacheKey),N};L.material=Array.isArray(L.material)?L.material.map(T):T(L.material);for(let P of[L.material].flat())(n[R]||=new Set).add(P);return L},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:u}=Gv(i,e,r);s.add(o);let h={};for(let L of["L","R"]){let R=L==="R"?1:-1,T=new j;T.position.set(R*t.sideX,t.sideY,t.sideZ);let P=new j,N=w0[i](L,e,r);N.group.scale.x=R,P.add(N.group),P.rotation.y=-R*t.rotY,T.add(P),s.add(T),h[L]={...N,sideGroup:T,mount:P}}s.position.y=t.rootY,s.scale.setScalar(t.scale);let f=new te,d={},p=0,x=0,m=1,g=1,y="off",v=new te(16777215),M=0,S=0,b=0,_=(L,R,T)=>new z(L,R,T),E=[h.L.touch,h.R.touch],A=new Set([h.L.micMat,h.R.micMat]),w=th[i],C={root:s,sides:h,parts:n,touchPanel:h.R.touch,touchPanels:E,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:t.rootY,shieldScale:[.36,.4,.4],ringScale:.64,finishes:Object.keys(w),finish:"black",views:{...t.views,sound:t.views.home,minR:3.2,maxR:13},anchors:{touch:()=>h.R.touch.localToWorld(_(0,.08,0)),mics:()=>h.L.head.localToWorld(_(0,.2,0)),tips:()=>h.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>o.localToWorld(_(.42,c*.6,u/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(L){x=L?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(L,R){y=L,R&&v.set(R)},setMicGlow(L){S=L?1:0},thump(L=1){b=Math.max(b,L)},ripple(L,R,T){(T||C.touchPanel).material.uniforms.uRipple.value.set(L.x,L.y,R)},swipe(L,R,T){C.touchPanel.material.uniforms.uSwipe.value.set(L,R,0,T)},get exploded(){return p},setFinish(L){let R=w[L]||w.black;C.finish=w[L]?L:"black";for(let T of Object.values(n))for(let P of T){let N=P.userData&&P.userData.role;N&&R[N]!=null&&P.color.set(R[N])}},update(L,R,T){let P=1-Math.pow(.0015,L);p+=(x-p)*P*.9;let N=E0(p);m+=(Math.max(g,N)-m)*P*.7,a.rotation.x=-1.9*E0(m);for(let O of["L","R"]){let H=h[O],B=O==="R"?1:-1,V=Math.sin(R*1.1+(B>0?0:1.7))*.03;H.sideGroup.position.set(B*(t.sideX+.3*N),t.sideY+.3*N+V,t.sideZ),H.tipGroup.position.x=H.tipBase-.3*N,H.driverGroup.visible=N>.02,H.driverGroup.position.x=H.drvBase-.16*N;let Q=1+b*.02;H.group.scale.set(B*Q,Q,Q)}b*=Math.pow(.02,L);for(let[O,H]of Object.entries(n)){d[O]=(d[O]||0)+((C.hover===O?1:0)-(d[O]||0))*P,f.copy(C.accent).multiplyScalar(.13*d[O]);for(let B of H)B.emissive&&!A.has(B)&&!B.emissiveMap&&B.emissive.copy(f)}for(let O of E){let H=O.material.uniforms;H.uTime.value=R,H.uColor.value.copy(C.accent),H.uHoverAmt.value+=((C.hover==="touch"?1:0)-H.uHoverAmt.value)*P,H.uEnabled.value+=((T.touchPanel?1:.15)-H.uEnabled.value)*P}M+=(S-M)*P;let U=M*(.55+.45*Math.sin(R*5));for(let O of A)O.emissive.copy(C.accent).multiplyScalar(U*1.4+.13*(d.mics||0));l.forEach(O=>{let H=0;y==="connected"?H=.9:y==="pairing"?H=Math.sin(R*12)>0?1:0:y==="charging"&&(H=.4+.6*(.5+.5*Math.sin(R*2))),O.material.color.copy(v).multiplyScalar(H*3)})}};return s.traverse(L=>{L.isMesh&&L.userData.part&&C.pickables.push(L)}),C.pickables.push(...E.filter(L=>!C.pickables.includes(L))),C}var ch=Kt(512,.7),Ge=(i,e,t)=>new z(i,e,t),A0=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},rh=(i,e,t)=>i+(e-i)*t,lh=i=>Math.max(0,Math.min(1,i)),uh={"jbl-tune-beam":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}},"jbl-tune-buds":{black:{label:"Black",body:1250326,rim:1513499,inner:526602},white:{label:"White",body:14474458,rim:15658734,inner:7105904},blue:{label:"Blue",body:4280445,rim:5596570,inner:988196}},"jbl-tune-flex":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}}},kv={"jbl-tune-beam":"beam","jbl-tune-buds":"buds","jbl-tune-flex":"flex"},sr={beam:"jbl-tune-beam",buds:"jbl-tune-buds",flex:"jbl-tune-flex"};function oh(i){return new Ie({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?ch:null,bumpScale:i.bump||0,sheen:i.sheen??.12,sheenColor:new te(5922408),sheenRoughness:.7})}function Wv(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-jbl",t}function Xv(i,e){let t=uh[sr[i]][e],n=e==="white",s={color:t.body,roughness:n?.6:.66,bump:n?.1:.16};return{body:oh({...s,clearcoat:.08,clearcoatRoughness:.5}),shell:Wv(oh({color:t.rim,roughness:.4,clearcoat:.3,clearcoatRoughness:.3,sheen:.04}),{color:t.body,roughness:.68,clearcoat:.04}),case:oh({color:t.body,roughness:n?.62:.7,bump:n?.12:.2,clearcoat:.04}),inner:new Ie({color:t.inner,roughness:.8,clearcoat:.05,clearcoatRoughness:.6,envMapIntensity:.2,bumpMap:ch,bumpScale:.08}),dark:new He({color:328966,roughness:.9}),silicone:new Ie({color:n?12171703:t.body,roughness:.58,sheen:.2,sheenColor:new te(4869720),side:zt}),mesh:new He({color:657932,roughness:.9,bumpMap:ch,bumpScale:.5}),gold:new Ie({color:13806434,metalness:1,roughness:.28}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1})}}var ys=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s},D0=(i,e)=>(i.quaternion.setFromUnitVectors(Ge(0,1,0),e),i),hh=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return An(s.x,s.y,s.z,t)},C0=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return je(o.x,o.y,o.z,a.x,a.y,a.z,n)},N0=(i,e)=>Ge(i(e.x+.004,e.y,e.z)-i(e.x-.004,e.y,e.z),i(e.x,e.y+.004,e.z)-i(e.x,e.y-.004,e.z),i(e.x,e.y,e.z+.004)-i(e.x,e.y,e.z-.004)).normalize();function U0(i,e,{r0:t=.06,dome:n=.09,len:s=.12,oval:r=1,mouth:o=.72}={}){let a=new j,l=e(new G(new Pe(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");l.position.x=-.03,l.scale.z=r,a.add(l);let c=[],u=t*o;for(let p=0;p<=32;p++){let x=p/32,m=x<.6?t*.95+(n-t*.95)*Math.sin(x/.6*Math.PI*.5):u+(n-u)*Math.sqrt(Math.max(0,1-((x-.6)/.4)**2));c.push(new se(m,x*s))}let h=e(new G(new bt(c,48).rotateZ(Math.PI/2),i.silicone),"tips");h.position.x=-.05,h.scale.z=r,a.add(h);let f=new G(new Pe(t*.7,t*.7,.05,28,1,!0).rotateZ(Math.PI/2),i.mesh);f.position.x=-.05-s+.012,f.scale.z=r;let d=new G(new Tt(t*.58,24).rotateY(-Math.PI/2),i.mesh);return d.position.x=f.position.x-.014,d.scale.z=r,a.add(f,d),a}function H0(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Ge(-1,0,0),t)}function F0(i,e,t,n=()=>0){let s=new G(ln(i,e,2.4,n,{rings:12,seg:72}),on([8,14]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=t==="R"?1:0,s.renderOrder=2,s}function B0(i,e){let t=new j,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new G(new bt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new G(new Pe(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}var P0=.0058,qv={beam:{cx:.03,top:.02,bottom:-.5,hx0:.066,hx1:.084,hz0:.096,hz1:.122,rr:.056},flex:{cx:.02,top:0,bottom:-.62,hx0:.05,hx1:.066,hz0:.066,hz1:.09,rr:.043}};function Yv(i){let e=qv[i],t=i==="flex",n=(e.top+e.bottom)/2,s=(e.top-e.bottom)/2,r=(E,A,w)=>{let C=lh((A-e.bottom)/(e.top-e.bottom)),L=rh(e.hx0,e.hx1,C),R=rh(e.hz0,e.hz1,C),T=Math.abs(E-e.cx)-L+e.rr,P=Math.abs(A-n)-s+e.rr,N=Math.abs(w)-R+e.rr;return Math.hypot(Math.max(T,0),Math.max(P,0),Math.max(N,0))+Math.min(Math.max(T,P,N),0)-e.rr},o=t?ys(Ge(-.005,.035,0),.135,.16,.165):ys(Ge(0,.06,0),.158,.172,.18),a=t?ys(Ge(.008,-.07,0),.088,.18,.115):ys(Ge(.02,-.02,0),.11,.15,.14),l=t?Ge(-.09,.02,0):Ge(-.095,.035,.028),c=t?Ge(-.2,0,.012):Ge(-.2,.01,.045),u=t?(()=>{let E=je(l.x,l.y,l.z+.036,c.x,c.y,c.z+.036,.06),A=je(l.x,l.y,l.z-.036,c.x,c.y,c.z-.036,.06);return(w,C,L)=>K(De(E(w,C,L),A(w,C,L),.045),c.x-.025-w,.012)})():je(l.x,l.y,l.z,c.x,c.y,c.z,.072),h=(E,A,w)=>{let C=De(o(E,A,w),a(E,A,w),.07);return C=De(C,r(E,A,w),.05),C=De(C,u(E,A,w),.05),K(C,E-(e.cx+e.hx1+.004),.03)},f=Ge(.45,.78,-.42).normalize(),d=Ct(h,Ge(0,.05,0),f,.5),p=Ge(0,.5,.85).normalize(),x=C0(d.clone().addScaledVector(p,-.034),d.clone().addScaledVector(p,.034),f,.0115,.02),m=e.cx+rh(e.hx0,e.hx1,.6),g=Ge(m,t?-.2:-.15,0),y=Ge(m,t?-.42:-.31,0),v=C0(g,y,Ge(1,0,0),t?.03:.034,.0065),M=Ge(.35,-1,0).normalize(),S=Ct(h,Ge(e.cx,e.bottom+.15,0),Ge(.35,-1,0).normalize(),.5),b=hh(S,M,.0105,.018);return{f:(E,A,w)=>K(K(K(h(E,A,w),-x(E,A,w),.003),-v(E,A,w),.004),-b(E,A,w),.002),S:e,nA:l,nB:c,hP:d,hn:f,tangent:p,fx:m,pillA:g,pillB:y,footP:S,footN:M,base:h}}var O0={},dh=i=>O0[i]||=Yv(i),fh=()=>O0.buds||=Kv();function ph(i){if(i==="buds"){let t=fh();return Ke("jblt-jbl-tune-buds-bud",()=>Ye(t.f,[-.3,-.22,-.28],[.17,.22,.28],P0*.95,{mix:(n,s,r)=>t.mix(n,s,r)}))}let e=dh(i);return Ke(`jblt-${sr[i]}-bud`,()=>Ye(e.f,[-.3,e.S.bottom-.03,-.26],[.2,.3,.26],P0))}function Zv(i,e){let t=new j,n=e(new G(new Tt(.052,32).rotateY(-Math.PI/2),i.mesh),"tips");n.scale.z=1.75,n.position.x=-.0015;let s=e(new G(new en(.052,.0055,8,48).rotateY(Math.PI/2),i.body),"tips");return s.scale.z=1.75,t.add(n,s),t}function Jv(i,e,t,n){let s=dh(i),r=s.S,o=ph(i),a=new j,l=n(new G(o,t.body),"touch"),c=new j;c.position.set(s.fx+.0012,(s.pillA.y+s.pillB.y)/2,0),c.add(F0(.06,.11,e));let u=c.children[0],h=t.dark.clone();h.emissive=new te(0);let f=n(new G(new Lt(.0075,.058,4,12),h),"mics");f.quaternion.setFromUnitVectors(Ge(0,1,0),s.tangent),f.position.copy(s.hP).addScaledVector(s.hn,-.012);let d=n(D0(new G(new Pe(.0075,.0075,.004,18),h),s.footN),"mics");d.position.copy(s.footP).addScaledVector(s.footN,-.014);let p=s.pillA.distanceTo(s.pillB),x=new G(new Lt($v(i)*.8,p,6,16),t.inner);x.scale.x=.12,x.position.set(s.fx-.0058,(s.pillA.y+s.pillB.y)/2,0);let m=s.nB.clone().sub(s.nA).normalize(),g;i==="flex"?(g=Zv(t,n),g.position.set(s.nB.x-.025,s.nB.y,s.nB.z)):(g=U0(t,n,{r0:.066,dome:.1,len:.11,oval:1.1}),H0(g,s.nB.clone().addScaledVector(m,.045),m));let y=B0(t,n);y.position.set(-.08,.04,0);let v=(M,S)=>{let b=Ct(s.base,M,S.clone().normalize(),.5);return{p:b,n:N0(s.base,b)}};for(let M of[-.04,.04]){let S=v(Ge(0,-.3,M),Ge(-1,0,0)),b=new G(new Pe(.0085,.0085,.004,16),t.gold);b.quaternion.setFromUnitVectors(Ge(0,1,0),S.n),b.position.copy(S.p).addScaledVector(S.n,6e-4),a.add(b)}return a.add(l,c,x,f,d,g,y),{group:a,head:l,tipGroup:g,driverGroup:y,stemGroup:new j,touch:u,micMats:[h],micPos:s.hP.clone(),tipBase:g.position.x,drvBase:y.position.x,bottom:r.bottom}}var $v=i=>i==="flex"?.03:.034;function Kv(){let n=Oi(0,0,0,.215,.1,.062),s=(E,A,w)=>n(E,A/.8,w)*.8,r=ys(Ge(-.1,-.015,0),.14,.15,.185),o=Ge(-.14,-.025,0),a=Ge(-.21,-.035,0),l=je(o.x,o.y,o.z,a.x,a.y,a.z,.08),c={a:.158,b:.118,depth:.007},u=(E,A,w)=>(Math.hypot(w/c.a,A/c.b)-1)*c.b,h=(E,A,w)=>Math.max(u(E,A,w),-(E-(.1-c.depth))),f=(E,A,w)=>De(De(s(E,A,w),r(E,A,w),.07),l(E,A,w),.05),d=(E,A,w)=>K(f(E,A,w),-h(E,A,w),.007),p=Ge(.02,.17,.06),x=Ge(0,-.17,-.05),m=Ge(.12,1,.1).normalize(),g=Ge(.12,-1,-.1).normalize(),y=Ct(f,Ge(0,0,.06),m,.5),v=Ct(f,Ge(0,0,-.05),g,.5),M=hh(y,m,.0075,.016),S=hh(v,g,.0075,.016);return{f:(E,A,w)=>K(K(d(E,A,w),-M(E,A,w),.002),-S(E,A,w),.002),D:.1,plate:c,nA:o,nB:a,tP:y,tN:m,lP:v,lN:g,mix:(E,A,w)=>(1-A0(-.012,-.002,u(E,A,w)))*A0(.1-c.depth-.004,.1-c.depth+.0015,E),base0:f,top:p,low:x}}function jv(i,e,t){let n=fh(),s=ph("buds"),r=new j,o=t(new G(s,e.shell),"touch"),a=new j;a.position.set(n.D-n.plate.depth+.0012,0,0);let l=F0(n.plate.a*.92,n.plate.b*.92,i);a.add(l);let c=e.dark.clone();c.emissive=new te(0);let u=(m,g)=>{let y=t(D0(new G(new Pe(.0055,.0055,.004,18),c),g),"mics");return y.position.copy(m).addScaledVector(g,-.012),y},h=n.nB.clone().sub(n.nA).normalize(),f=U0(e,t,{r0:.068,dome:.105,len:.115,oval:1.12});H0(f,n.nB.clone().addScaledVector(h,.04),h);let d=B0(e,t);d.position.set(-.07,0,0);let p=(m,g)=>{let y=Ct(n.base0,m,g.clone().normalize(),.5);return{p:y,n:N0(n.base0,y)}},x=(m,g,y,v=6e-4)=>{let M=new G(m,g);M.quaternion.setFromUnitVectors(Ge(0,1,0),y.n),M.position.copy(y.p).addScaledVector(y.n,v),r.add(M)};for(let m of[-.055,.055])x(new Pe(.0085,.0085,.004,16),e.gold,p(Ge(-.05,-.075,m),Ge(-.4,-1,0)));return x(new Pe(.0135,.0135,.003,24),e.dark,p(Ge(-.05,.07,0),Ge(-.5,1,0))),r.add(o,a,u(n.tP,n.tN),u(n.lP,n.lN),f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new j,touch:l,micMats:[c],micPos:n.tP.clone(),tipBase:f.position.x,drvBase:d.position.x,bottom:-.17}}var mh={beam:{hw:.62,hd:.5,r:.4,rr:.26,H:.66,LH:.25,dome:.03,stem:!0},flex:{hw:.52,hd:.5,r:.36,rr:.26,H:.64,LH:.25,dome:.045,stem:!0},buds:{hw:.62,hd:.5,r:.36,rr:.25,H:.68,LH:.25,dome:.03,stem:!1}},I0=.0088,z0=-.85,Qv={beam:{tip:Ge(-.93,.3,.12),up:Ge(0,.28,-.96),yaw:-.14,wx:.31,show:.13},flex:{tip:Ge(-.92,.36,.12),up:Ge(0,.34,-.94),yaw:-.2,wx:.25,show:.13,dz:.03},buds:{out:Ge(.8,.52,-.28),wx:.31,show:.14}},ah={};function G0(i){if(ah[i])return ah[i];let e=Qv[i],t=mh[i],n=t.H-t.LH,s,r;i==="buds"?(s=e.out.clone().normalize(),r=Ge(0,.3,1),r.addScaledVector(s,-r.dot(s)).normalize()):(s=e.tip.clone().applyAxisAngle(Ge(0,1,0),e.yaw).negate().normalize(),r=e.up.clone().applyAxisAngle(Ge(0,1,0),e.yaw),r.addScaledVector(s,-r.dot(s)).normalize());let o=new z().crossVectors(s,r),a=new st().makeBasis(s,r,o),l=ph(i).attributes.position.array,c=Ge(1e9,1e9,1e9),u=Ge(-1e9,-1e9,-1e9),h=Ge(0,0,0);for(let M=0;M<l.length;M+=9)h.set(l[M],l[M+1],l[M+2]).applyMatrix4(a),c.min(h),u.max(h);let f=i==="buds"?fh():dh(i),d=f.nB.clone().sub(f.nA).normalize(),p=f.nB.clone().addScaledVector(d,i==="flex"?.03:.16),x=i==="flex"?[p]:[p,p.clone().add(Ge(0,.08,0)),p.clone().add(Ge(0,-.08,0)),p.clone().add(Ge(0,0,.1))],m=c.clone(),g=u.clone();for(let M of x)h.copy(M).applyMatrix4(a),m.min(h),g.max(h);let y=Ge(e.wx-(c.x+u.x)/2,n+e.show-g.y,-(c.z+u.z)/2+(e.dz??-.03)),v={R:a,T:y,minY:y.y+m.y,maxY:y.y+g.y,minX:y.x+m.x,maxX:y.x+g.x,SH:f,dir:d,bodyLo:c.clone().add(y),bodyHi:u.clone().add(y)};return ah[i]=v,v}function eE(i){let e=G0(i),t=e.SH,n=e.R.clone().transpose().elements,s=i==="buds"?t.base0:t.base,r=je(t.nB.x,t.nB.y,t.nB.z,t.nB.x+e.dir.x*.26,t.nB.y+e.dir.y*.26,t.nB.z+e.dir.z*.26,i==="flex"?.09:.11),o=e.bodyLo.clone().add(e.bodyHi).multiplyScalar(.5),a=e.bodyLo.distanceTo(e.bodyHi)/2+.3,l=.014,c=(u,h,f)=>{let d=Math.hypot(u-o.x,h-o.y,f-o.z)-a;if(d>.04)return d;let p=u-e.T.x,x=h-e.T.y,m=f-e.T.z,g=n[0]*p+n[4]*x+n[8]*m,y=n[1]*p+n[5]*x+n[9]*m,v=n[2]*p+n[6]*x+n[10]*m;return Math.min(s(g,y,v),r(g,y,v))-l};return(u,h,f)=>Math.min(c(u,h,f),c(-u,h,f))}function tE(i){let e=mh[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,u=.028,h=.005,f=ht(t,n,s,0,o,r),d=(b,_,E)=>{let A=1+.04*Math.sin(Math.PI*lh(_/o)),w=l?l*lh((_-c)/a)*Math.max(0,1-(b/t)**2-(E/n)**2*.4):0;return f(b/A,_,E/A)*A-w},p=ht(t-u,n-u,s-u,c-.2,o-u-.01,Math.max(.02,r-u)),x=ht(t-u,n-u,s-u,c-.035,c+.2,.012),m=eE(i),g=ys(Ge(0,c-.02,n+.03),.27,.125,.17),y=ys(Ge(0,c-.01,n-.04),.245,.1,.075),v=At(0,c*.38,-n,.05,.015,.03,.013);return{C:e,HB:c,outer:d,base:(b,_,E)=>{let A=K(d(b,_,E),_-(c-h),.008);return A=K(A,-x(b,_,E),.008),A=K(A,-m(b,_,E),.02),A=De(A,K(K(y(b,_,E),d(b,_,E),.01),c-.03-_,.008),.012),A=K(A,-v(b,_,E),.003),A},lid:(b,_,E)=>K(K(K(d(b,_,E),c+h-_,.008),-p(b,_,E),.01),-g(b,_,E),.01),deck:x,cavity:p,well:m}}function nE(i,e,t){let n=tE(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(E,A,w)=>n.deck(E,A,w)<.006||n.well(E,A,w)<.012?1:0,c=(E,A,w)=>n.cavity(E,A,w)<.012?1:0,u=.03,h=Ke(`jblt-${sr[i]}-case`,()=>Ye(n.base,[-s-u,-u,-r-u],[s+u,a+.16,r+u],I0,{classify:l})),f=Ke(`jblt-${sr[i]}-lid`,()=>Ye(n.lid,[-s-u,a-.02,-r-u],[s+u,o+.08,r+u],I0,{classify:c}).translate(0,-a,r)),d=new j;d.position.y=z0;let p=t(new G(h,[e.case,e.inner]),"case"),x=t(new G(f,[e.case,e.inner]),"case");d.add(p);let m=new j;m.position.set(0,a,-r),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new G(new Pe(.026,.026,.26,24).rotateZ(Math.PI/2),e.inner);g.position.set(0,a-.004,-r+.012),d.add(g);let y=Ct(n.base,Ge(0,a*.38,0),Ge(0,0,-1),1).z,v=new G(new Lt(.0105,.07,4,12).rotateZ(Math.PI/2),e.dark);v.scale.z=.3,v.position.set(0,a*.38,y+.004),d.add(v);let M=[],S=a+.03,b=Ct(n.base,Ge(0,S,r-.2),Ge(0,0,1),.4).z+.001,_=()=>new It({color:0,toneMapped:!1});for(let E of[-.065,0,.065]){let A=new G(new Lt(.0062,.036,4,10),_());A.rotation.z=-.42,A.scale.z=.4,A.position.set(E,S,b),A.userData.part="case",d.add(A),M.push(A)}return{caseGroup:d,lidPivot:m,leds:M,HB:a,D:r*2,hd:r}}var L0=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function qc(i="jbl-tune-beam",e="black"){let t=kv[i]||(sr[i]?i:"beam"),n=sr[t];uh[n][e]||(e="black");let s=Xv(t,e),r={},o=new j;o.name=n;let a=(H,B)=>{H.userData.part=B,H.castShadow=!0;let V=Q=>{let re=Q.clone();return Q.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(re.onBeforeCompile=Q.onBeforeCompile,re.customProgramCacheKey=Q.customProgramCacheKey),re};H.material=Array.isArray(H.material)?H.material.map(V):V(H.material);for(let Q of[H.material].flat())(r[B]||=new Set).add(Q);return H},{caseGroup:l,lidPivot:c,leds:u,HB:h,D:f}=nE(t,s,a);o.add(l);let p=mh[t].stem,x={},m=G0(t),g=new st().makeScale(-1,1,1),y=new Wt().setFromRotationMatrix(m.R),v=new Wt().setFromRotationMatrix(g.clone().multiply(m.R).multiply(g));for(let H of["L","R"]){let B=H==="R"?1:-1,V=new j,Q=new j,re=p?Jv(t,H,s,a):jv(H,s,a);re.group.scale.x=B,Q.add(re.group),V.add(Q),V.quaternion.copy(B>0?y:v),V.userData.y0=m.T.y+z0,V.position.set(B*m.T.x,V.userData.y0,m.T.z),o.add(V),x[H]={...re,sideGroup:V,mount:Q}}o.position.y=0,o.scale.setScalar(1.2);let M=new te,S={},b=0,_=0,E=1,A=1,w="off",C=new te(16777215),L=0,R=0,T=0,P=(H,B,V)=>new z(H,B,V),N=[x.L.touch,x.R.touch],U=new Set([...x.L.micMats,...x.R.micMats]),O={root:o,sides:x,parts:r,touchPanel:x.R.touch,touchPanels:N,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:0,shieldScale:p?[.36,.52,.34]:[.34,.36,.38],ringScale:p?.66:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(P(0,.06,0)),mics:()=>x.L.head.localToWorld(x.L.micPos.clone()),tips:()=>x.R.tipGroup.localToWorld(P(-.2,0,0)),case:()=>l.localToWorld(P(.3,h*.9,f/2)),driver:()=>x.R.driverGroup.localToWorld(P(0,.09,0))},finishes:uh[n],finish:e,setExplode(H){_=H?1:0},toggleSwivel(){A=A?0:1},setExtend(){},setLed(H,B){w=H,B&&C.set(B)},setMicGlow(H){R=H?1:0},thump(H=1){T=Math.max(T,H)},ripple(H,B,V){(V||O.touchPanel).material.uniforms.uRipple.value.set(H.x,H.y,B)},swipe(H,B,V){O.touchPanel.material.uniforms.uSwipe.value.set(H,B,0,V)},get exploded(){return b},update(H,B,V){let Q=1-Math.pow(.0015,H);b+=(_-b)*Q*.9;let re=L0(b);E+=(Math.max(A,re)-E)*Q*.7;let J=L0(E);c.rotation.x=-1.9*J;for(let ce of["L","R"]){let pe=x[ce],he=ce==="R"?1:-1,Fe=Math.sin(B*1.1+(he>0?0:1.7))*.03;pe.sideGroup.position.set(he*(m.T.x+.4*re),pe.sideGroup.userData.y0+.65*re+Fe*re,m.T.z),pe.tipGroup.position.x=pe.tipBase-.3*re,pe.driverGroup.visible=re>.02,pe.driverGroup.position.x=pe.drvBase-.16*re;let Mt=1+T*.02;pe.group.scale.set(he*Mt,Mt,Mt)}T*=Math.pow(.02,H);for(let[ce,pe]of Object.entries(r)){S[ce]=(S[ce]||0)+((O.hover===ce?1:0)-(S[ce]||0))*Q,M.copy(O.accent).multiplyScalar(.13*S[ce]);for(let he of pe)he.emissive&&!U.has(he)&&he.emissive.copy(M)}for(let ce of N){let pe=ce.material.uniforms;pe.uTime.value=B,pe.uColor.value.copy(O.accent),pe.uHoverAmt.value+=((O.hover==="touch"?1:0)-pe.uHoverAmt.value)*Q,pe.uEnabled.value+=((V.touchPanel?1:.15)-pe.uEnabled.value)*Q}L+=(R-L)*Q;let ue=L*(.55+.45*Math.sin(B*5));for(let ce of U)ce.emissive.copy(O.accent).multiplyScalar(ue*1.2+.13*(S.mics||0));u.forEach((ce,pe)=>{let he=0;w==="connected"?he=.9:w==="pairing"?he=Math.sin(B*12)>0?1:0:w==="charging"&&(he=.4+.6*(.5+.5*Math.sin(B*2-pe*.6))),ce.material.color.copy(C).multiplyScalar(he*3)})}};return o.traverse(H=>{H.isMesh&&H.userData.part&&O.pickables.push(H)}),O.pickables.push(...N.filter(H=>!O.pickables.includes(H))),O}var q0=Kt(512,.7),Yn=(i,e,t)=>new z(i,e,t),bo=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},nt=(i,e,t={})=>({color:i,roughness:e,bump:.1,...t}),V0={"bw-pi5-s2":{shape:"nub",default:"storm",finishes:{storm:{body:nt(2829617,.52,{clearcoat:.15,clearcoatRoughness:.45}),face:nt(3026996,.42,{clearcoat:.3,clearcoatRoughness:.3,bump:.05}),accent:{color:7040629,metalness:.9,roughness:.34},case:nt(2763824,.6,{bump:.14}),band:{color:7040629,metalness:.9,roughness:.34},tip:1842464},cloud:{body:nt(12172223,.5,{clearcoat:.15}),face:nt(12632774,.4,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:nt(12172223,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:9343124},forest:{body:nt(3099196,.52,{clearcoat:.15}),face:nt(3362880,.42,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:nt(3099196,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:1845794}},nubScale:1,caseBand:null},"bw-pi7-s2":{shape:"nub",default:"black",finishes:{black:{body:nt(1316119,.36,{clearcoat:.3,clearcoatRoughness:.3}),face:nt(1513498,.3,{clearcoat:.5,clearcoatRoughness:.2,bump:.04}),accent:{color:9146005,metalness:1,roughness:.28},case:nt(1513498,.5,{bump:.12}),band:{color:9146005,metalness:1,roughness:.3},tip:1776671},white:{body:nt(14276819,.38,{clearcoat:.3}),face:nt(14539991,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:nt(14276819,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:12171443},blue:{body:nt(1911882,.36,{clearcoat:.3}),face:nt(2043984,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:nt(1911882,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:1449779}},nubScale:1,caseBand:{half:.04,at:0}},"bw-pi6":{shape:"slot",default:"storm",finishes:{storm:{body:nt(3882306,.34,{clearcoat:.45,clearcoatRoughness:.22}),face:nt(4145478,.28,{clearcoat:.55,clearcoatRoughness:.15,bump:.03}),accent:{color:3882306,metalness:.2,roughness:.34},case:nt(3882306,.46,{clearcoat:.25,bump:.08}),band:nt(6974835,.4,{clearcoat:.25,bump:.05}),tip:1974050},cloud:{body:nt(13027532,.34,{clearcoat:.45}),face:nt(13356497,.28,{clearcoat:.55,bump:.03}),accent:{color:13027532,metalness:.2,roughness:.34},case:nt(13027532,.46,{clearcoat:.25,bump:.08}),band:nt(5922147,.4,{clearcoat:.25,bump:.05}),tip:10198433},forest:{body:nt(3099196,.34,{clearcoat:.45}),face:nt(3362880,.28,{clearcoat:.55,bump:.03}),accent:{color:3099196,metalness:.2,roughness:.34},case:nt(3099196,.46,{clearcoat:.25,bump:.08}),band:nt(10334372,.4,{clearcoat:.25,bump:.05}),tip:1845794},glacier:{body:nt(9415101,.34,{clearcoat:.45}),face:nt(9809602,.28,{clearcoat:.55,bump:.03}),accent:{color:9415101,metalness:.2,roughness:.34},case:nt(9415101,.46,{clearcoat:.25,bump:.08}),band:nt(4016728,.4,{clearcoat:.25,bump:.05}),tip:7176852}},nubScale:1,caseBand:{half:.085,at:-.015}},"bw-pi8":{shape:"slot",ceramic:!0,default:"anthracite",finishes:{anthracite:{body:nt(1710877,.62,{bump:.14}),face:nt(1316119,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:5790561,metalness:1,roughness:.26},case:nt(1579291,.66,{bump:.16}),band:{color:3421754,metalness:.7,roughness:.34},tip:1776671},dove:{body:nt(14473940,.6,{bump:.14}),face:nt(15131870,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:nt(14473940,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:12236978},jade:{body:nt(3495754,.6,{bump:.14}),face:nt(3825746,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:nt(3495754,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:2044458},midnight:{body:nt(1911882,.6,{bump:.14}),face:nt(2241626,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:nt(1911882,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:1449779}},nubScale:1,caseBand:{half:.085,at:-.015}}};function Yc(i){return new Ie({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?q0:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new te(5922408),sheenRoughness:.7})}function k0(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.uniforms.uMetal2={value:e.metalness??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"bwTwoTone",t}function iE(i){return{body:Yc(i.body),shell:k0(Yc({...i.body,clearcoat:Math.max(i.body.clearcoat||0,.001)}),i.face),case:k0(Yc({...i.case,clearcoat:Math.max(i.case.clearcoat||0,.001)}),i.band),accent:Yc(i.accent),inner:new He({color:460554,roughness:.85}),caseInner:new He({color:1052947,roughness:.78,bumpMap:q0,bumpScale:.1}),vent:new He({color:328966,roughness:.8}),silicone:new Ie({color:i.tip,roughness:.5,sheen:.5,sheenColor:new te(7041152)}),mesh:new He({color:2763567,roughness:.7,metalness:.4}),pin:new Ie({color:13214826,metalness:.9,roughness:.32}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1})}}function Y0(i,e,{reach:t=.1,base:n=.048,flare:s=.03}={}){let r=new j,o=[];for(let u=0;u<=28;u++){let h=u/28,f=Math.sin(Math.min(1,h*1.12)*Math.PI*.62);o.push(new se(n+s*f*(1-.15*h),h*t))}let a=e(new G(new bt(o,56).rotateZ(Math.PI/2).scale(1,.9,1.18),i.silicone),"tips");a.position.x=-.06,r.add(a);let l=e(new G(new Pe(n*.98,n*1.04,.07,40).rotateZ(Math.PI/2).scale(1,.9,1.18),i.inner),"tips");l.position.x=-.035,r.add(l);let c=new G(new Tt(n*.7,28).rotateY(-Math.PI/2).scale(1,.9,1.18),i.mesh);return c.position.x=-.06-t-.002,r.add(c),r}function Z0(i,e,t){let n=new z().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(Yn(-1,0,0),n)}function J0(i,e,t,n){let s=new G(ln(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),on([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function $0(i,e){let t=new j,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new G(new bt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new G(new Pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var K0=(i,e,t,n,s,r,o=.003)=>(a,l,c)=>{let u=Math.hypot(l-i,c-e),h=Math.abs(u-t)-n+o,f=(s+r)/2,d=(s-r)/2,p=Math.abs(a-f)-d+o;return Math.min(Math.max(h,p),0)+Math.hypot(Math.max(h,0),Math.max(p,0))-o},j0=.0048;function sE(){let e=Rt(0,0,0,.17,.29,.228),t=Rt(-.07,-.05,.02,.12,.24,.19),n=Yn(-.1,-.06,.08),s=Yn(-.185,-.08,.118),r=je(n.x,n.y,n.z,s.x,s.y,s.z,.056),o=[-.045,0,.045].map(c=>je(-.03,.283,c,.035,.283,c,.0065)),a=.108-.052;return{f:(c,u,h)=>{let f=De(e(c,u,h),t(c,u,h),.07);f=De(f,r(c,u,h),.05),f=K(f,c-.108,.032),f=K(f,-K(Math.abs(c-a)-.0032,-(f+.011),.002),.002);for(let d of o)f=K(f,-d(c,u,h),.003);return f},D:.108,sA:n,sB:s,nubAt:Yn(.108,.02,.005),micAt:Yn(0,.285,0),tipReach:.14}}function rE(i,e){return Ke(`bwpi-${e}-nub`,()=>{let s=i.D+.022-.012,r=Oi(s,i.nubAt.y,i.nubAt.z,.1,.022,.014),o=K0(i.nubAt.y,i.nubAt.z,.068,.0035,s+.022+.01,s+.022-.006,.002),a=(c,u,h)=>Math.hypot(c-(s+.022+.6),u-i.nubAt.y,h-i.nubAt.z)-(.6+.0025);return Ye((c,u,h)=>K(K(r(c,u,h),-o(c,u,h),.002),-a(c,u,h),.003),[i.D-.03,i.nubAt.y-.13,i.nubAt.z-.13],[i.D+.07,i.nubAt.y+.13,i.nubAt.z+.13],.0032)})}function oE(i,e,t,n,s){let r=sE(),o=Ke(`bwpi-${n}-bud`,()=>Ye(r.f,[-.26,-.33,-.27],[.16,.33,.27],j0,{mix:(m,g,y,v)=>bo(.8,.96,v)*bo(r.D-.05,r.D-.012,m)})),a=new j,l=t(new G(o,e.shell),"mics"),c=t(new G(rE(r,n),e.accent),"touch"),u=J0(.086,.086,0,i);u.position.set(r.D+.034-.0025,r.nubAt.y,r.nubAt.z);let h=e.vent.clone();h.emissive=new te(0);let f=new j;for(let m of[-.045,0,.045]){let g=t(new G(new Lt(.0052,.05,4,10).rotateZ(Math.PI/2),h),"mics");g.position.set(0,.2825,m),g.scale.set(1,.45,1),f.add(g)}let d=t(new G(new Jt(.008,10,8),h),"mics");d.position.set(r.D-.035,-.248,.09),d.scale.set(.4,1,1);let p=Y0(e,t);Z0(p,r.sA,r.sB);let x=$0(e,t);return x.position.set(-.07,0,0),a.add(l,c,u,f,d,p,x),{group:a,head:l,tipGroup:p,driverGroup:x,stemGroup:new j,touch:u,micMat:h,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var Eo=.75;function aE(i){let t=Rt(0,0,0,.16,.25,.235),n=Rt(-.07,-.03,0,.12,.215,.2),s=je(-.03,-.17,-.19,-.04,.1,-.205,.034),r=Yn(-.09,-.04,.07),o=Yn(-.19,-.06,.108),a=je(r.x,r.y,r.z,o.x,o.y,o.z,.056),l=(p,x,m)=>Math.hypot(p-(.122-Eo),x,m)-Eo,c=.16,u=.0105,h=K0(0,0,c,u,.122+.05,.122-.05,.003);return{f:(p,x,m)=>{let g=De(t(p,x,m),n(p,x,m),.07);return g=De(g,s(p,x,m),.045),g=De(g,a(p,x,m),.05),g=K(g,l(p,x,m),.035),g=K(g,-h(p,x,m),.004),g},D:.122,sA:r,sB:o,slotR:c,slotW:u,sag:p=>Eo-Math.sqrt(Eo*Eo-p*p),micAt:Yn(.122-.03,.155,0),ceramic:i}}function cE(i,e,t,n,s){let r=aE(s.ceramic),o=Ke(`bwpi-${n}-bud`,()=>Ye(r.f,[-.26,-.3,-.28],[.16,.3,.28],j0,{mix:(m,g,y,v)=>{let M=Math.hypot(g,y);return bo(r.slotR-.004,r.slotR-.013,M)*bo(r.D-.06,r.D-.03,m)}})),a=new j,l=t(new G(o,e.shell),"mics"),c=e.vent.clone();c.emissive=new te(0);let u=t(new G(new en(r.slotR,r.slotW*.8,8,120).rotateY(Math.PI/2),c),"mics");u.position.x=r.D-.036,a.add(u);let h=r.slotR+r.slotW+.006,f=t(new G(new en(h,s.ceramic?.0034:.0028,8,160).rotateY(Math.PI/2),e.accent),"mics");f.position.x=r.D-r.sag(h)+4e-4,a.add(f);let d=J0(.14,.14,0,i);d.position.x=r.D+.0012;let p=Y0(e,t);Z0(p,r.sA,r.sB);let x=$0(e,t);return x.position.set(-.07,0,0),a.add(l,d,p,x),{group:a,head:l,tipGroup:p,driverGroup:x,stemGroup:new j,touch:d,micMat:c,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var lE={nub:oE,slot:cE},uE={"bw-pi5-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245]},"bw-pi7-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245],usb:!0},"bw-pi6":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0},"bw-pi8":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0}},W0=.0085;function hE(i,e){let t=uE[i],{hw:n,hd:s,r,rr:o,H:a,LH:l}=t,c=a-l,u=.03,h=.0045,f=ht(n,s,r,0,a,o),d=ht(n-u,s-u,Math.max(.03,r-u),c-.2,a-u-.01,Math.max(.02,o-u)),p=ht(n-u,s-u,Math.max(.03,r-u),c-.03,c+.2,.01),[x,m,g,y]=t.well,v=Rt(-x,c-.02,0,m,g,y),M=Rt(x,c-.02,0,m,g,y),S=At(0,0,0,.06,.02,.026,.012),b=At(0,c-h,s,.075,.011,.03,.009);return{C:t,HB:c,outer:f,base:(A,w,C)=>{let L=K(f(A,w,C),w-(c-h),.008);return L=K(L,-p(A,w,C),.008),L=K(L,-Math.min(v(A,w,C),M(A,w,C)),.03),t.usb&&(L=K(L,-S(A,w,C),.003)),L=K(L,-b(A,w,C),.004),L},lid:(A,w,C)=>K(K(f(A,w,C),c+h-w,.008),-d(A,w,C),.01),g:h}}function dE(i,e,t,n){let s=hE(i,e),{hw:r,hd:o,H:a}=s.C,l=s.HB,c=e.caseBand,u=l+(c?c.at:0),h=(A,w,C)=>s.outer(A,w,C)<-.012?1:0,f=(A,w,C)=>c?bo(c.half+.0015,c.half-.0015,Math.abs(w-u)):0,d=.03,p=Ke(`bwpi-${i}-case`,()=>Ye(s.base,[-r-d,-d,-o-d],[r+d,l+.02,o+d],W0,{classify:h,mix:f})),x=Ke(`bwpi-${i}-lid`,()=>Ye(s.lid,[-r-d,l-.02,-o-d],[r+d,a+.08,o+d],W0,{classify:h,mix:f}).translate(0,-l,o)),m=new j;m.position.y=-1.08;let g=[t.case,t.caseInner],y=n(new G(p,g),"case"),v=n(new G(x,g),"case");m.add(y);let[M,,S]=s.C.well;for(let A of[-M,M])for(let w of[-.03,.03]){let C=new G(new Pe(.009,.009,.012,12),t.pin);C.position.set(A+w,l-.02-S+.016,0),m.add(C)}if(i==="bw-pi7-s2"){let A=new G(new Pe(.03,.03,.46,32).rotateZ(Math.PI/2),t.accent);A.position.set(0,l,-o+.004),m.add(A)}let b=new j;b.position.set(0,l,-o),b.add(v),b.rotation.x=-1.9,m.add(b);let _=new It({color:0,toneMapped:!1}),E=new G(new Jt(.011,14,10),_);return E.scale.z=.4,E.position.set(0,l-.17,o+.001),E.userData.part="case",m.add(E),{caseGroup:m,lidPivot:b,leds:[E],HB:l,D:o*2}}function So(i="bw-pi7-s2",e=null){V0[i]||(i="bw-pi7-s2");let t=V0[i],n=t.finishes[e]||t.finishes[t.default],s=iE(n),r={},o=new j;o.name=i;let a=(R,T)=>{R.userData.part=T,R.castShadow=!0;let P=N=>{let U=N.clone();return N.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(U.onBeforeCompile=N.onBeforeCompile,U.customProgramCacheKey=N.customProgramCacheKey),U};R.material=Array.isArray(R.material)?R.material.map(P):P(R.material);for(let N of[R.material].flat())(r[T]||=new Set).add(N);return R},{caseGroup:l,lidPivot:c,leds:u,HB:h,D:f}=dE(i,t,s,a);o.add(l);let d=.66,p={};for(let R of["L","R"]){let T=R==="R"?1:-1,P=new j,N=new j,U=lE[t.shape](R,s,a,i,t);U.group.scale.x=T,N.add(U.group),N.rotation.set(.1,-T*.75,T*.4,"XYZ"),P.add(N),P.position.set(T*d,.44,.05),o.add(P),p[R]={...U,sideGroup:P,mount:N}}o.position.y=.1,o.scale.setScalar(1.05);let x=new te,m={},g=0,y=0,v=1,M=1,S="off",b=new te(16777215),_=0,E=0,A=0,w=[p.L.touch,p.R.touch],C=new Set([p.L.micMat,p.R.micMat]),L={root:o,sides:p,parts:r,touchPanel:p.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:Object.keys(t.finishes).find(R=>t.finishes[R]===n),finishes:Object.keys(t.finishes),views:{home:{az:.45,polar:1.3,r:7.4},sound:{az:.45,polar:1.3,r:7.4},controls:{az:1,polar:1,r:5.6},device:{az:-.25,polar:1.18,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>p.R.touch.localToWorld(Yn(0,.06,0)),mics:()=>p.L.head.localToWorld(p.L.micAt.clone()),tips:()=>p.R.tipGroup.localToWorld(Yn(-.2,0,0)),case:()=>l.localToWorld(Yn(.42,h*.6,f/2)),driver:()=>p.R.driverGroup.localToWorld(Yn(0,.09,0))},setExplode(R){y=R?1:0},toggleSwivel(){M=M?0:1},setExtend(){},setLed(R,T){S=R,T&&b.set(T)},setMicGlow(R){E=R?1:0},thump(R=1){A=Math.max(A,R)},ripple(R,T,P){(P||L.touchPanel).material.uniforms.uRipple.value.set(R.x,R.y,T)},swipe(R,T,P){L.touchPanel.material.uniforms.uSwipe.value.set(R,T,0,P)},get exploded(){return g},update(R,T,P){let N=1-Math.pow(.0015,R);g+=(y-g)*N*.9;let U=X0(g);v+=(Math.max(M,U)-v)*N*.7,c.rotation.x=-1.9*X0(v);for(let H of["L","R"]){let B=p[H],V=H==="R"?1:-1,Q=Math.sin(T*1.1+(V>0?0:1.7))*.03;B.sideGroup.position.set(V*(d+.3*U),.44+.3*U+Q,.05),B.tipGroup.position.x=B.tipBase-.3*U,B.driverGroup.visible=U>.02,B.driverGroup.position.x=B.drvBase-.16*U;let re=1+A*.02;B.group.scale.set(V*re,re,re)}A*=Math.pow(.02,R);for(let[H,B]of Object.entries(r)){m[H]=(m[H]||0)+((L.hover===H?1:0)-(m[H]||0))*N,x.copy(L.accent).multiplyScalar(.13*m[H]);for(let V of B)V.emissive&&!C.has(V)&&V.emissive.copy(x)}for(let H of w){let B=H.material.uniforms;B.uTime.value=T,B.uColor.value.copy(L.accent),B.uHoverAmt.value+=((L.hover==="touch"?1:0)-B.uHoverAmt.value)*N,B.uEnabled.value+=((P.touchPanel?1:.15)-B.uEnabled.value)*N}_+=(E-_)*N;let O=_*(.55+.45*Math.sin(T*5));for(let H of C)H.emissive.copy(L.accent).multiplyScalar(O*1.2+.13*(m.mics||0));u.forEach(H=>{let B=0;S==="connected"?B=.9:S==="pairing"?B=Math.sin(T*12)>0?1:0:S==="charging"&&(B=.4+.6*(.5+.5*Math.sin(T*2))),H.material.color.copy(b).multiplyScalar(B*3)})}};return o.traverse(R=>{R.isMesh&&R.userData.part&&L.pickables.push(R)}),L.pickables.push(...w.filter(R=>!L.pickables.includes(R))),L}var X0=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var np=Kt(512,.7),vt=(i,e,t)=>new z(i,e,t),gh=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function ip(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new pn(t);return n.colorSpace=Ut,n.anisotropy=4,n}var fE=(i,e,t=9)=>ip(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),pE=()=>ip(128,(i,e)=>{i.fillStyle="#26272b",i.fillRect(0,0,e,e),i.strokeStyle="#1b1c1f",i.lineWidth=1.4;for(let t=6;t<e/2;t+=7)i.beginPath(),i.arc(e/2,e/2,t,0,Math.PI*2),i.stroke()}),mE={color:12946274,metalness:.9,roughness:.3},sp={"sony-wfxm3":{body:{color:1710878,roughness:.6,bump:.12},face:{color:855568,roughness:.22,clearcoat:.9,clearcoatRoughness:.1},case:{color:1776671,roughness:.66,bump:.2},caseLid:{color:7031350,roughness:.4,metalness:.75},tip:"silicone",sleeve:2829360,tipColor:1908257},"sony-linkbuds-ring":{body:{color:2895153,roughness:.78,bump:.22},face:{color:2895153,roughness:.78,bump:.22},case:{color:3158325,roughness:.78,bump:.24},tip:"support",tipColor:2303015},"sony-linkbuds-open":{body:{color:2434602,roughness:.72,bump:.18},face:{color:2434602,roughness:.72,bump:.18},case:{color:2763567,roughness:.74,bump:.22},tip:"support",tipColor:2039843},"sony-linkbuds-fit":{body:{color:1908257,roughness:.74,bump:.16},face:{color:1908257,roughness:.74,bump:.16},case:{color:2105636,roughness:.8,bump:.2},caseLid:{color:1250327,roughness:.3,clearcoat:.7,clearcoatRoughness:.22},tip:"silicone",sleeve:2829360,tipColor:2303016},"sony-wfc700n":{body:{color:1842464,roughness:.7,bump:.18},face:{color:1842464,roughness:.7,bump:.18},case:{color:1908257,roughness:.82,bump:.34},tip:"silicone",sleeve:2829360,tipColor:2237223}};function rr(i){return new Ie({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?np:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new te(5922408),sheenRoughness:.7})}function gE(i,e){let t=i.clone(),n=new te(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function xE(i){let e=sp[i];return{body:rr(e.body),face:rr(e.face),shell:gE(rr(e.body),e.face),case:rr(e.case),caseLid:e.caseLid?rr(e.caseLid):rr(e.case),inner:new He({color:526346,roughness:.85}),silicone:new Ie({color:e.tipColor,roughness:.52,sheen:.25,sheenColor:new te(4869720)}),support:new He({color:e.tipColor,roughness:.78}),sleeve:new He({color:e.sleeve||2829360,roughness:.5}),copper:new Ie({...mE}),darkGrille:new He({map:fE("#2c2e32","#060607",7),roughness:.7}),button:new He({map:pE(),roughness:.62,bumpMap:np,bumpScale:.1}),driver:new Ie({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new He({color:5593183,roughness:.3,metalness:1})}}function xh(i,e){let t=new j,n=e(new G(new Pe(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");n.position.x=-.04,t.add(n);let s=[];for(let l=0;l<=24;l++){let c=l/24;s.push(new se(.05+.055*Math.sin(Math.min(1,c*1.15)*Math.PI*.62),c*.14))}let r=e(new G(new bt(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.position.x=-.06,t.add(r);let o=new G(new Pe(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);o.position.x=-.185;let a=new G(new Tt(.03,24).rotateY(-Math.PI/2),i.inner);return a.position.x=o.position.x-.02,t.add(o,a),t}function _h(i,e,t){let n=new z().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(vt(-1,0,0),n)}function Jc(i,e,t,n){let s=new G(ln(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),on([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function rp(i,e,t,n=0){let s=new j;return s.quaternion.setFromUnitVectors(vt(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-n),s.add(i),s}function $c(i,e){let t=new j,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new G(new bt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new G(new Pe(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var _E=(i,e)=>(i.quaternion.setFromUnitVectors(vt(0,1,0),e),i),yE=(i,e,t,n,s=.004)=>(r,o,a)=>{let l=r-i.x,c=o-i.y,u=a-i.z,h=l*e.x+c*e.y+u*e.z,d=Math.hypot(l-e.x*h,c-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s},Q0=(i,e,t,n,s,r)=>(o,a,l)=>{let c=Math.hypot(a-e,l-t)-n;return(Math.hypot(c/s,(o-i)/r)-1)*Math.min(s,r)};function op(i,e,t,n=!1,s=64){let r=new Qn(i.map(o=>vt(...o)),n,"centripetal");return new G(new oi(r,s,e,14,n),t)}var Wi=(i,e,t)=>je(i.x,i.y,i.z,e.x,e.y,e.z,t),To=.0058,ME=(i,e,t,n,s=0)=>(r,o,a)=>{let c=(Math.hypot(o/e,(a-s)/t)-1)*Math.min(e,t)+n,u=Math.abs(r)-i+n;return Math.min(Math.max(c,u),0)+Math.hypot(Math.max(c,0),Math.max(u,0))-n};function vE(){let t=ME(.1,.165,.25,.05,-.02),n=Rt(-.11,-.02,-.04,.15,.15,.23),s=Rt(-.1,-.07,.17,.11,.1,.11),r=vt(-.13,-.075,.17),o=vt(-.245,-.095,.2),a=Wi(r,o,.052),l=(f,d,p)=>De(De(De(t(f,d,p),n(f,d,p),.07),s(f,d,p),.05),a(f,d,p),.05),c=o.clone().sub(r).normalize(),u=Wi(o,o.clone().addScaledVector(c,.15),.1);return{f:l,cut:(f,d,p)=>Math.min(l(f,d,p),u(f,d,p)),D:.1,CZ:-.02,padR:.15,sA:r,sB:o,micAt:vt(.1,.03,-.2),min:[-.34,-.3,-.36],max:[.16,.26,.38]}}function ap(i){let e=Q0(i.rc.x,i.rc.y,i.rc.z,i.R,i.a,i.b),t=Rt(i.bulb[0],i.bulb[1],i.bulb[2],i.bulb[3],i.bulb[4],i.bulb[5]),n=(o,a,l)=>De(e(o,a,l),t(o,a,l),i.blend),s=Q0(i.rc.x+i.loopDx,i.rc.y,i.rc.z,i.R+i.a-.005,.04,.045);return{f:n,cut:(o,a,l)=>Math.min(n(o,a,l),s(o,a,l)),...i}}var EE={rc:vt(-.03,-.06,.075),R:.118,a:.062,b:.072,bulb:[.03,.125,-.095,.135,.15,.125],blend:.05,loopDx:-.045};function bE(){return{...ap(EE),micAt:vt(.15,.2,-.1),min:[-.2,-.3,-.32],max:[.22,.34,.3]}}var Zc={rc:vt(-.05,-.1,.1),R:.098,a:.05,b:.062,bulb:[.03,.06,-.05,.115,.2,.115],blend:.05,loopDx:-.04},cp=i=>[[i[0]-.02,i[1]+.1,i[2]-.07],[i[0]-.05,i[1]+.2,i[2]-.12],[i[0]-.09,i[1]+.3,i[2]-.05],[i[0]-.1,i[1]+.33,i[2]+.07],[i[0]-.07,i[1]+.27,i[2]+.17]];function SE(){let i=ap(Zc),e=cp(Zc.bulb).map(l=>vt(...l)),t=e.slice(1).map((l,c)=>Wi(e[c],l,.034)),n=i.cut;i.cut=(l,c,u)=>{let h=n(l,c,u);for(let f of t)h=Math.min(h,f(l,c,u));return h};let s=Rt(...Zc.bulb),r=Zc.bulb,o=Rt(r[0],r[1],r[2],r[3]+.016,r[4]+.016,r[5]+.016);return{...i,sleeve:(l,c,u)=>K(K(o(l,c,u),c-(r[1]-.02),.012),-s(l,c,u),.002),micAt:vt(.13,.2,-.05),min:[-.2,-.3,-.26],max:[.2,.36,.26]}}function TE(){let e=vt(1,.04,0).normalize(),t=Rt(0,.02,-.01,.2,.2,.21),n=Rt(-.09,.03,-.04,.15,.16,.16),s=vt(-.08,-.08,.1),r=Rt(s.x,s.y,s.z,.13,.12,.14),o=vt(-.13,-.085,.11),a=vt(-.238,-.09,.132),l=Wi(o,a,.05),c=(v,M,S)=>{let b=De(t(v,M,S),n(v,M,S),.06);return b=De(b,r(v,M,S),.04),b=De(b,l(v,M,S),.045),K(b,v*e.x+M*e.y+S*e.z-.135,.03)},u=vt(.35,0,.94).normalize(),h=Ct(c,s.clone(),u,.3),f=yE(h,u,.042,.009),d=(v,M,S)=>K(c(v,M,S),-f(v,M,S),.005),p=a.clone().sub(o).normalize(),x=Wi(a,a.clone().addScaledVector(p,.14),.1),m=[];for(let v=0;v<=12;v++){let M=v/12,S=-.45+M*2.75,b=.2+.06*Math.sin(Math.PI*M)**1.2;m.push([-.075,.02+b*Math.cos(S),-.015-b*Math.sin(S)])}let g=[];for(let v=1;v<m.length;v++)g.push(Wi(vt(...m[v-1]),vt(...m[v]),.036));return{f:d,cut:(v,M,S)=>{let b=Math.min(d(v,M,S),x(v,M,S));for(let _ of g)b=Math.min(b,_(v,M,S));return b},D:.135,n:e,G:h,gDir:u,sA:o,sB:a,wingPts:m,micAt:vt(.135-.01,.12,-.08),min:[-.3,-.26,-.28],max:[.2,.28,.28]}}function wE(){let e=Rt(0,0,0,.19,.2,.22),t=Rt(-.09,.015,-.03,.15,.16,.17),n=vt(-.1,-.05,.08),s=vt(-.212,-.07,.118),r=Wi(n,s,.05),o=.124,a=.014,l=vt(.07,.19,-.04),c=je(l.x-.02,l.y,l.z,l.x+.02,l.y,l.z,.0065),u=(y,v,M)=>{let S=De(De(e(y,v,M),t(y,v,M),.07),r(y,v,M),.05);return S=K(S,y-.108,.03),S},h=o+.016,f=(y,v,M)=>{let S=Math.hypot(v,M),b=Math.abs(S-h)-.005,_=Math.abs(y-.108)-.012;return Math.max(b,_)},d=(y,v,M)=>{let b=Math.hypot(v,M)-o+.012,_=Math.abs(y-(.108+a/2-.004))-(a/2+.004)+.012;return Math.min(Math.max(b,_),0)+Math.hypot(Math.max(b,0),Math.max(_,0))-.012},p=(y,v,M)=>{let S=K(u(y,v,M),-f(y,v,M),.004);return S=K(S,-c(y,v,M),.004),De(S,d(y,v,M),.004)},x=s.clone().sub(n).normalize(),m=Wi(s,s.clone().addScaledVector(x,.14),.1);return{f:p,cut:(y,v,M)=>Math.min(p(y,v,M),m(y,v,M)),D:.108,BR:o,BH:a,sA:n,sB:s,slotAt:l,micAt:l.clone(),min:[-.3,-.26,-.28],max:[.16,.26,.28]}}var RE={"sony-wfxm3":vE,"sony-linkbuds-ring":bE,"sony-linkbuds-open":SE,"sony-linkbuds-fit":TE,"sony-wfc700n":wE};function AE(i,e,t,n,s){let r=Ke(`sonymore-${s}-bud`,()=>Ye(n.f,n.min,n.max,To,{mix:(p,x,m,g)=>gh(.9,.97,g)*gh(n.D-.012,n.D-.004,p)*gh(n.padR+.004,n.padR-.008,Math.hypot(x,m-n.CZ))})),o=new j,a=t(new G(r,e.shell),"mics"),l=e.copper.clone();l.emissive=new te(0);let c=t(new G(new en(.026,.0075,12,48).rotateY(Math.PI/2),l),"mics");c.position.set(n.D,n.micAt.y,n.micAt.z);let u=new G(new Pe(.019,.019,.004,28).rotateZ(Math.PI/2),e.inner);u.position.set(n.D,n.micAt.y,n.micAt.z);let h=Jc(n.padR,n.padR,0,i);h.position.set(n.D+.0015,0,n.CZ);let f=xh(e,t);_h(f,n.sA,n.sB);let d=$c(e,t);return d.position.set(-.08,0,0),o.add(a,c,u,h,f,d),{group:o,head:a,tipGroup:f,driverGroup:d,stemGroup:new j,touch:h,micMat:c.material,micAt:n.micAt,tipBase:f.position.x,drvBase:d.position.x}}function lp(i,e,t,n,s,r){let o=Ke(`sonymore-${s}-bud`,()=>Ye(n.f,n.min,n.max,To)),a=new j,l=t(new G(o,e.body),"touch"),c=n.bulb,u=Ct(n.f,vt(c[0],c[1],c[2]),vt(1,.12,0).normalize(),.4),h=Jc(.075,.095,0,i),f=rp(h,u,vt(1,.12,0).normalize(),.012),d=e.darkGrille.clone();d.emissive=new te(0);let p=[];for(let g of[-.06,.05]){let y=t(new G(new Pe(.014,.014,.004,20).rotateZ(Math.PI/2),d),"mics"),v=Ct(n.f,vt(c[0],c[1]+.09,c[2]+g),vt(.4,.9,0).normalize(),.4);y.position.copy(v),y.quaternion.setFromUnitVectors(vt(1,0,0),vt(.4,.9,0).normalize()),p.push(y)}let x=$c(e,t);x.position.set(n.rc.x-.03,n.rc.y,n.rc.z);let m=r.support(e,t);return a.add(l,f,...p,m,x),{group:a,head:l,tipGroup:m,driverGroup:x,stemGroup:new j,touch:h,micMat:p[0].material,micAt:n.micAt,tipBase:m.position.x,drvBase:x.position.x}}function CE(i,e,t,n,s){return lp(i,e,t,n,s,{support(r,o){let a=new j,l=o(new G(new en(n.R+n.a-.012,.03,18,96).rotateY(Math.PI/2),r.support),"tips");return l.position.set(n.rc.x+n.loopDx,n.rc.y,n.rc.z),a.add(l),a}})}function PE(i,e,t,n,s){return lp(i,e,t,n,s,{support(o,a){let l=new j,c=Ke(`sonymore-${s}-sleeve`,()=>Ye(n.sleeve,[-.2,-.26,-.24],[.2,.14,.2],To));l.add(a(new G(c,o.support),"tips"));let u=n.bulb,h=a(op(cp(u),.026,o.support,!1,48),"tips");return l.add(h),l}})}function IE(i,e,t,n,s){let r=Ke(`sonymore-${s}-bud`,()=>Ye(n.f,n.min,n.max,To)),o=new j,a=t(new G(r,e.body),"touch"),l=Jc(.13,.13,0,i),c=rp(l,vt(n.D,0,-.01),n.n);c.position.x-=.0012;let u=e.darkGrille.clone();u.emissive=new te(0);let h=t(_E(new G(new Pe(.04,.04,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=t(new G(new Pe(.0085,.0085,.004,16).rotateZ(Math.PI/2),e.inner),"mics");f.position.set(n.D-.003,.12,-.08);let d=xh(e,t);_h(d,n.sA,n.sB);let p=t(op(n.wingPts,.024,e.support,!1,120),"tips"),x=$c(e,t);return x.position.set(-.08,0,0),o.add(a,c,h,f,p,d,x),{group:o,head:a,tipGroup:d,driverGroup:x,stemGroup:new j,touch:l,micMat:h.material,micAt:n.micAt,tipBase:d.position.x,drvBase:x.position.x}}function LE(i,e,t,n,s){let r=Ke(`sonymore-${s}-bud`,()=>Ye(n.f,n.min,n.max,To)),o=new j,a=t(new G(r,e.body),"touch"),l=n.D+n.BH-.002,c=t(new G(new Pe(n.BR-.012,n.BR-.012,.003,64).rotateZ(-Math.PI/2),e.button),"touch");c.position.x=l;let u=Jc(n.BR-.012,n.BR-.012,0,i);u.position.x=l+.002;let h=e.inner.clone();h.emissive=new te(0);let f=t(new G(new Lt(.0055,.034,4,10).rotateZ(Math.PI/2),h),"mics");f.position.copy(n.slotAt).add(vt(0,.004,0));let d=xh(e,t);_h(d,n.sA,n.sB);let p=$c(e,t);return p.position.set(-.08,0,0),o.add(a,c,u,f,d,p),{group:o,head:a,tipGroup:d,driverGroup:p,stemGroup:new j,touch:u,micMat:f.material,micAt:n.micAt,tipBase:d.position.x,drvBase:p.position.x}}var DE={"sony-wfxm3":AE,"sony-linkbuds-ring":CE,"sony-linkbuds-open":PE,"sony-linkbuds-fit":IE,"sony-wfc700n":LE},NE={"sony-wfxm3":{hw:.84,hd:.52,r:.46,rr:.3,H:.86,LH:.3,dome:.03,notch:!1,usb:!0,led:"dot",margin:.016,pose:{x:.36,y:.07,z:0,rot:[0,0,Math.PI/2+.3]},view:7.4},"sony-linkbuds-ring":{hw:.64,hd:.44,r:.42,rr:.16,H:.64,LH:.24,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.29,y:.08,z:-.02,rot:[0,0,Math.PI/2]},view:6.4},"sony-linkbuds-open":{hw:.58,hd:.4,r:.38,rr:.15,H:.6,LH:.22,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.26,y:.07,z:-.02,rot:[0,0,Math.PI/2]},view:6},"sony-linkbuds-fit":{hw:.58,hd:.46,r:.42,rr:.17,H:.68,LH:.26,dome:.03,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.28,y:.14,z:-.03,rot:[0,0,Math.PI/2]},view:6.4},"sony-wfc700n":{hw:.6,hd:.36,r:.36,rr:.2,H:.84,LH:.28,dome:0,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.3,y:.02,z:-.06,rot:[0,0,Math.PI/2-.3]},view:6.6}},ep=.0078,up=-1,hp=.03;function dp(i,e,t){let n=t==="R"?1:-1,[s,r,o]=i.pose.rot,a=vt(n*i.pose.x,e-hp+i.pose.y,i.pose.z),l=new Cn(s,n*r,n*o,"XYZ");return{dir:n,pos:a,euler:l,matrix:new st().compose(a,new Wt().setFromEuler(l),vt(n,1,1))}}function UE(i,e,t,n){let s=a=>{let l=dp(t,n,a).matrix.clone().invert().elements,[c,u,h,f,d,p,x,m,g,y,v,M,S,b,_]=l,E=S,A=b,w=_;return(C,L,R)=>{let T=c*C+d*L+g*R+E,P=u*C+p*L+y*R+A,N=h*C+x*L+v*R+w,U=Math.hypot(T,P,N);return U>.62?U-.58:e.cut(T,P,N)}},r=s("L"),o=s("R");return(a,l,c)=>Math.min(r(a,l,c),o(a,l,c))-t.margin}function HE(i,e){let t=NE[i],{hw:n,hd:s,r,rr:o,H:a,LH:l,dome:c}=t,u=a-l,h=.036,f=.005,d=ht(n,s,r,0,a,o),p=(b,_,E)=>d(b,_,E)-(c?c*Math.max(0,Math.min(1,(_-u)/l))*Math.max(0,1-(b/n)**2):0),x=ht(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=ht(n-h,s-h,Math.max(.03,r-h),u-hp,u+.2,.01),g=UE(i,e,t,u),y=At(0,u*.42,-s,.048,.015,.03,.013),v=At(0,u-f,s,.075,.011,.03,.009);return{C:t,HB:u,outer:p,base:(b,_,E)=>{let A=K(p(b,_,E),_-(u-f),.022);return A=K(A,-m(b,_,E),.022),A=K(A,-Math.max(g(b,_,E),p(b,_,E)+.045),.012),t.usb&&(A=K(A,-y(b,_,E),.003)),t.notch&&(A=K(A,-v(b,_,E),.004)),A},lid:(b,_,E)=>K(K(p(b,_,E),u+f-_,.024),-x(b,_,E),.026)}}function FE(i,e,t,n){let s=HE(i,e),{hw:r,hd:o,H:a}=s.C,l=s.HB,c=(v,M,S)=>s.outer(v,M,S)<-.027?1:0,u=.03,h=Ke(`sonymore-${i}-case`,()=>Ye(s.base,[-r-u,-u,-o-u],[r+u,l+.02,o+u],ep,{classify:c})),f=Ke(`sonymore-${i}-lid`,()=>Ye(s.lid,[-r-u,l-.02,-o-u],[r+u,a+.08,o+u],ep,{classify:c}).translate(0,-l,o)),d=new j;d.position.y=up;let p=n(new G(h,[t.case,t.inner]),"case"),x=n(new G(f,[t.caseLid,t.inner]),"case");d.add(p);let m=new j;m.position.set(0,l,-o),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new It({color:0,toneMapped:!1}),y=new G(new Jt(.011,14,10),g);return y.scale.z=.4,y.position.set(0,l*.62,o+.001),y.userData.part="case",d.add(y),{caseGroup:d,lidPivot:m,leds:[y],HB:l,D:o*2,C:s.C}}function or(i="sony-wfxm3"){sp[i]||(i="sony-wfxm3");let e=xE(i),t=RE[i](),n={},s=new j;s.name=i;let r=(R,T)=>{R.userData.part=T,R.castShadow=!0;let P=N=>{let U=N.clone();return N.customProgramCacheKey!==Nt.prototype.customProgramCacheKey&&(U.onBeforeCompile=N.onBeforeCompile,U.customProgramCacheKey=N.customProgramCacheKey),U};R.material=Array.isArray(R.material)?R.material.map(P):P(R.material);for(let N of[R.material].flat())(n[T]||=new Set).add(N);return R},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:u,C:h}=FE(i,t,e,r);s.add(o);let f={},d={};for(let R of["L","R"]){let T=dp(h,c,R),P=new j,N=new j,U=DE[i](R,e,r,t,i);U.group.scale.x=T.dir,N.add(U.group),N.rotation.copy(T.euler),P.add(N),P.position.set(T.pos.x,up+T.pos.y,T.pos.z),d[R]=P.position.clone(),s.add(P),f[R]={...U,sideGroup:P,mount:N}}s.position.y=.1,s.scale.setScalar(1.15);let p=new te,x={},m=0,g=0,y=1,v=1,M="off",S=new te(16777215),b=0,_=0,E=0,A=(R,T,P)=>new z(R,T,P),w=[f.L.touch,f.R.touch],C=new Set([f.L.micMat,f.R.micMat]),L={root:s,sides:f,parts:n,touchPanel:f.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new te(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>f.R.touch.localToWorld(A(0,.06,0)),mics:()=>f.L.head.localToWorld(f.L.micAt.clone()),tips:()=>f.R.tipGroup.localToWorld(A(-.22,0,0)),case:()=>o.localToWorld(A(.42,c*.6,u/2)),driver:()=>f.R.driverGroup.localToWorld(A(0,.09,0))},setExplode(R){g=R?1:0},toggleSwivel(){v=v?0:1},setExtend(){},setLed(R,T){M=R,T&&S.set(T)},setMicGlow(R){_=R?1:0},thump(R=1){E=Math.max(E,R)},ripple(R,T,P){(P||L.touchPanel).material.uniforms.uRipple.value.set(R.x,R.y,T)},swipe(R,T,P){L.touchPanel.material.uniforms.uSwipe.value.set(R,T,0,P)},get exploded(){return m},update(R,T,P){let N=1-Math.pow(.0015,R);m+=(g-m)*N*.9;let U=tp(m);y+=(Math.max(v,U)-y)*N*.7,a.rotation.x=-1.9*tp(y);for(let H of["L","R"]){let B=f[H],V=H==="R"?1:-1,Q=Math.sin(T*1.1+(V>0?0:1.7))*.03*U,re=d[H];B.sideGroup.position.set(re.x+V*.3*U,re.y+.45*U+Q,re.z),B.tipGroup.position.x=B.tipBase-.3*U,B.driverGroup.visible=U>.02,B.driverGroup.position.x=B.drvBase-.16*U;let J=1+E*.02;B.group.scale.set(V*J,J,J)}E*=Math.pow(.02,R);for(let[H,B]of Object.entries(n)){x[H]=(x[H]||0)+((L.hover===H?1:0)-(x[H]||0))*N,p.copy(L.accent).multiplyScalar(.13*x[H]);for(let V of B)V.emissive&&!C.has(V)&&V.emissive.copy(p)}for(let H of w){let B=H.material.uniforms;B.uTime.value=T,B.uColor.value.copy(L.accent),B.uHoverAmt.value+=((L.hover==="touch"?1:0)-B.uHoverAmt.value)*N,B.uEnabled.value+=((P.touchPanel?1:.15)-B.uEnabled.value)*N}b+=(_-b)*N;let O=b*(.55+.45*Math.sin(T*5));for(let H of C)H.emissive.copy(L.accent).multiplyScalar(O*1.2+.13*(x.mics||0));l.forEach(H=>{let B=0;M==="connected"?B=.9:M==="pairing"?B=Math.sin(T*12)>0?1:0:M==="charging"&&(B=.4+.6*(.5+.5*Math.sin(T*2))),H.material.color.copy(S).multiplyScalar(B*3)})}};return s.traverse(R=>{R.isMesh&&R.userData.part&&L.pickables.push(R)}),L.pickables.push(...w.filter(R=>!L.pickables.includes(R))),L}var tp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var yh={earbuds:kf,"sony-wfxm5":()=>Pc("wfxm5"),"sony-wfxm4":()=>Pc("wfxm4"),"sony-linkbuds":()=>Pc("linkbuds"),"galaxy-buds":()=>Bu("buds"),"galaxy-budsplus":()=>Bu("budsplus"),"galaxy-buds-live":M0,"galaxy-buds-pro":()=>fo("pro"),"galaxy-buds2":()=>fo("buds2"),"galaxy-buds2-pro":()=>fo("buds2pro"),"galaxy-buds-fe":()=>fo("fe"),"galaxy-buds3":()=>qu("buds3"),"galaxy-buds3-pro":()=>qu("buds3pro"),"jbl-tour-pro":()=>vo("jbl-tour-pro"),"jbl-live-beam":()=>vo("jbl-live-beam"),"jbl-live-buds":()=>vo("jbl-live-buds"),"jbl-live-flex":()=>vo("jbl-live-flex"),"jbl-tune-beam":()=>qc("jbl-tune-beam"),"jbl-tune-buds":()=>qc("jbl-tune-buds"),"jbl-tune-flex":()=>qc("jbl-tune-flex"),"bw-pi5-s2":()=>So("bw-pi5-s2"),"bw-pi7-s2":()=>So("bw-pi7-s2"),"bw-pi6":()=>So("bw-pi6"),"bw-pi8":()=>So("bw-pi8"),"sony-wfxm3":()=>or("sony-wfxm3"),"sony-linkbuds-ring":()=>or("sony-linkbuds-ring"),"sony-linkbuds-open":()=>or("sony-linkbuds-open"),"sony-linkbuds-fit":()=>or("sony-linkbuds-fit"),"sony-wfc700n":()=>or("sony-wfc700n")};var BE=(i,e,t)=>{let n=new Uint16Array(t),s=0;for(let r=0;r<t;r++)n[r]=s=s+i[e+r]+(i[e+t+r]<<8)&65535;return n};var fp={Float32Array,Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array};function pp(i){let e=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),n=4+e,s=o=>{let a=BE(i,n,o);return n+=o*2,a},r={};for(let[o,a]of Object.entries(t)){let l={};for(let[u,h]of Object.entries(a.attrs)){let f;h.parts?(f=new Float32Array(h.n),h.parts.forEach(([d,p],x)=>{let m=s(h.n/h.size);for(let g=0,y=x;g<m.length;g++,y+=h.size)f[y]=d+m[g]*p})):(f=new fp[h.type](i.slice(n,n+h.raw).buffer),n+=h.raw),l[u]={array:f,itemSize:h.size,normalized:h.normalized}}let c=null;if(a.index){let u=s(a.index.n),h=a.index.wide?s(a.index.n):null;c=new fp[a.index.type](a.index.n);let f=0;for(let d=0;d<c.length;d++){let p=u[d]+(h?h[d]*65536:0);f+=p&1?-(p+1)/2:p/2,c[d]=f}}r[o]={attrs:l,index:c,groups:a.groups}}return r}async function mp(i){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var Mh=null;function OE(i){if(!Mh){let p=new OffscreenCanvas(560,400),x=new Ec({canvas:p,antialias:!0,alpha:!0});x.setPixelRatio(1),x.setSize(560,400,!1),x.toneMapping=Jr,x.toneMappingExposure=1.15,x.outputColorSpace=Ut,x.setClearColor(0,0);let m=new ts;m.environment=new Ks(x).fromScene(new Tc,.04).texture,m.environmentIntensity=.6,m.add(new kr(12175615,526346,.5));let g=new Ws(16777215,2);g.position.set(3,5,4.5);let y=new Ws(14673663,.5);y.position.set(-4,1,3);let v=new ks(5941759,60,14,.6,.8,1.6);v.position.set(-4.2,2.4,-3.6);let M=new ks(10148095,50,14,.6,.8,1.6);M.position.set(4.4,3,-3.2),m.add(g,y,v,M,v.target,M.target),Mh={canvas:p,r:x,sc:m}}let{canvas:n,r:s,sc:r}=Mh,o=i.root;r.add(o),o.visible=!0,o.position.set(0,0,0),o.rotation.set(0,0,0),o.updateMatrixWorld(!0);let a=new Gn;o.traverseVisible(p=>{!p.isMesh||!p.geometry||(p.geometry.boundingBox||p.geometry.computeBoundingBox(),a.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld)))});let l=a.getCenter(new z),c=a.getSize(new z).length()/2,u=i.views?.home||{az:.62,polar:1.3},h=new gn(26,560/400,.05,100),f=c/Math.sin(ou.degToRad(h.fov/2)),d=f/Math.min(1,h.aspect);return h.position.copy(l).add(new z().setFromSphericalCoords(Math.max(f,d)*.92,Math.min(u.polar,1.25),u.az)),h.lookAt(l),s.render(r,h),r.remove(o),n.transferToImageBitmap()}self.postMessage({jobs:Object.keys(yh)});var zE="headset-meshes",Ms="scenes",GE=null,gp=!1;function yp(){return GE||=new Promise((i,e)=>{let t=indexedDB.open(zE,1);t.onupgradeneeded=()=>t.result.createObjectStore(Ms),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})}var xp=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});async function VE(i,e){let t=await yp();if(!gp){gp=!0;let n=t.transaction(Ms,"readwrite"),s=n.objectStore(Ms);for(let r of await xp(s.getAllKeys()))String(r).startsWith(i+"|")||s.delete(r)}return xp(t.transaction(Ms).objectStore(Ms).get(`${i}|${e}`))}async function kE(i,e,t){let s=(await yp()).transaction(Ms,"readwrite");return s.objectStore(Ms).put(t,`${i}|${e}`),s}var _p=i=>Object.values(i).flatMap(e=>[...Object.values(e.attrs).map(t=>t.array.buffer),...e.index?[e.index.buffer]:[]]);self.onmessage=async({data:i})=>{let{scene:e,thumbnail:t,cache:n,packed:s}=typeof i=="string"?{scene:i,thumbnail:!1}:i;try{let r=s?await mp(s).then(pp).catch(h=>(console.warn("packed mesh:",e,h),null)):null;if(r&&!t){self.postMessage({scene:e,data:r,image:null},_p(r));return}if(!r&&n&&!t&&"indexedDB"in self){let h=await VE(n,e).catch(()=>null);if(h&&Object.keys(h).length){self.postMessage({scene:e,data:h,image:null},_p(h));return}}let o=new Set(Ru());r&&zf(r);let a=yh[e](),l=null;if(t)try{l=OE(a)}catch(h){console.warn("thumbnail worker:",h)}let{data:c,transfer:u}=Of(Ru().filter(h=>!o.has(h)));!r&&n&&"indexedDB"in self&&await kE(n,e,c).catch(h=>console.warn("mesh cache:",h)),l&&u.push(l),self.postMessage({scene:e,data:c,image:l},u)}catch(r){self.postMessage({scene:e,error:String(r)})}};})();
