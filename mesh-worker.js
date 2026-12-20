"use strict";(()=>{self.document={createElement:()=>new OffscreenCanvas(1,1),createElementNS:()=>new OffscreenCanvas(1,1)};var Sd=0,Wl=1,Td=2;var jr=1,wd=2,$s=3,ui=0,Mn=1,Ft=2,ls=0,Ks=1,Qr=2,Xl=3,ql=4,Rd=5;var us=100,Ad=101,Cd=102,Pd=103,Id=104,Ld=200,Dd=201,Nd=202,Hd=203,Yl=204,Zl=205,Ud=206,Bd=207,Fd=208,Od=209,zd=210,Gd=211,kd=212,Vd=213,Wd=214,ra=0,oa=1,aa=2,zs=3,ca=4,la=5,ua=6,ha=7,Oa=0,Xd=1,qd=2,hi=0,Jl=1,$l=2,Kl=3,eo=4,jl=5,Ql=6,eu=7;var tu=300,hs=301,js=302,za=303,Ga=304,Wn=1e3,ci=1001,da=1002,gn=1003,Yd=1004;var to=1005;var Cn=1006,ka=1007;var Si=1008;var Ln=1009,nu=1010,iu=1011,Qs=1012,Va=1013,si=1014,Zn=1015,ri=1016,Wa=1017,Xa=1018,ds=1020,su=35902,ru=35899,ou=1021,au=1022,oi=1023,Ei=1026,Ti=1027,qa=1028,Ya=1029,zi=1030,Za=1031;var Ja=1033,no=33776,io=33777,so=33778,ro=33779,$a=35840,Ka=35841,ja=35842,Qa=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,oo=37490,rc=37491,oc=37808,ac=37809,cc=37810,lc=37811,uc=37812,hc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,xc=37819,yc=37820,_c=37821,Mc=36492,vc=36494,Ec=36495,bc=36283,Sc=36284,ao=36285,Tc=36286;var Sr=2300,fa=2301,ia=2302,Ll=2303,Dl=2400,Nl=2401,Hl=2402;var Zd=3200;var co=0,Jd=1,Jn="",Dt="srgb",Tr="srgb-linear",wr="linear",Nt="srgb";var sa=7680;var $d=519,Kd=512,jd=513,Qd=514,cu=515,e0=516,t0=517,lu=518,uu=519,n0=35044;var hu="300 es",Vn=2e3,Gs=2001;function em(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){let i=Rr("canvas");return i.style.display="block",i}var qh={},ks=null;function du(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function s0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=s0(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=s0(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ts(...i){let e=i.join(" ");e in qh||(qh[e]=!0,Ke(...i))}function r0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var o0={[ra]:ra,[aa]:ua,[ca]:ca,[zs]:la,[oa]:oa,[ua]:aa,[ha]:ha,[la]:zs},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yh=1234567,Mr=Math.PI/180,ns=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function fu(i,e){return(i%e+e)%e}function nm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function im(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function sm(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function rm(i,e=1){return e-Math.abs(fu(i,e*2)-e)}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lm(i,e){return i+Math.random()*(e-i)}function um(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(Yh=i);let e=Yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dm(i){return i*Mr}function fm(i){return i*ns}function pm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function a0(i,e){if(e.constructor===Float32Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function c0(i,e){if(e.constructor===Float32Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gu={DEG2RAD:Mr,RAD2DEG:ns,generateUUID:fs,clamp:dt,euclideanModulo:fu,mapLinear:nm,inverseLerp:im,lerp:vr,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:cm,randFloat:lm,randFloatSpread:um,seededRandom:hm,degToRad:dm,radToDeg:fm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:pu,setQuaternionFromProperEuler:gm,normalize:c0,denormalize:a0},Eu=class Eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eu.prototype.isVector2=!0;var se=Eu,Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bu=class bu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bu.prototype.isVector3=!0;var G=bu,ll=new G,Zh=new Bt,Su=class Su{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],v=s[4],M=s[7],S=s[2],E=s[5],_=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*m+a*v+l*E,r[6]=o*g+a*M+l*_,r[1]=c*x+u*y+h*S,r[4]=c*m+u*v+h*E,r[7]=c*g+u*M+h*_,r[2]=f*x+d*y+p*S,r[5]=f*m+d*v+p*E,r[8]=f*g+d*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Su.prototype.isMatrix3=!0;var nt=Su,ul=new nt,Jh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var Mt=xm();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Rr("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hl(s[o].image)):r.push(hl(s[o]))}else r=hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var _m=0,dl=new G,Pn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,r=Cn,o=Si,a=oi,l=Ln,c=i.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=fs(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=tu;Pn.DEFAULT_ANISOTROPY=1;var Tu=class Tu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,S=(g+1)/2,E=(u+f)/4,_=(h+x)/4,b=(p+m)/4;return v>M&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=_/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tu.prototype.isVector4=!0;var Xt=Tu,ma=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fa=class Fa{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,vm)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ai.crossVectors(n,Nn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ai.crossVectors(n,Nn)),Ai.normalize(),No.crossVectors(Nn,Ai),s[0]=Ai.x,s[4]=No.x,s[8]=Nn.x,s[1]=Ai.y,s[5]=No.y,s[9]=Nn.y,s[2]=Ai.z,s[6]=No.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],S=n[15],E=s[0],_=s[4],b=s[8],R=s[12],T=s[1],C=s[5],I=s[9],A=s[13],w=s[2],P=s[6],N=s[10],U=s[14],B=s[3],H=s[7],F=s[11],k=s[15];return r[0]=o*E+a*T+l*w+c*B,r[4]=o*_+a*C+l*P+c*H,r[8]=o*b+a*I+l*N+c*F,r[12]=o*R+a*A+l*U+c*k,r[1]=u*E+h*T+f*w+d*B,r[5]=u*_+h*C+f*P+d*H,r[9]=u*b+h*I+f*N+d*F,r[13]=u*R+h*A+f*U+d*k,r[2]=p*E+x*T+m*w+g*B,r[6]=p*_+x*C+m*P+g*H,r[10]=p*b+x*I+m*N+g*F,r[14]=p*R+x*A+m*U+g*k,r[3]=y*E+v*T+M*w+S*B,r[7]=y*_+v*C+M*P+S*H,r[11]=y*b+v*I+M*N+S*F,r[15]=y*R+v*A+M*U+S*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*f,v=a*d-c*h,M=a*f-l*h,S=o*d-c*u,E=o*f-l*u,_=o*h-a*u;return t*(x*y-m*v+g*M)-n*(p*y-m*S+g*E)+s*(p*v-x*S+g*_)-r*(p*M-x*E+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-n*o,v=t*l-s*o,M=t*c-r*o,S=n*l-s*a,E=n*c-r*a,_=s*c-r*l,b=u*x-h*p,R=u*m-f*p,T=u*g-d*p,C=h*m-f*x,I=h*g-d*x,A=f*g-d*m,w=y*A-v*I+M*C+S*T-E*R+_*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=(a*A-l*I+c*C)*P,e[1]=(s*I-n*A-r*C)*P,e[2]=(x*_-m*E+g*S)*P,e[3]=(f*E-h*_-d*S)*P,e[4]=(l*T-o*A-c*R)*P,e[5]=(t*A-s*T+r*R)*P,e[6]=(m*M-p*_-g*v)*P,e[7]=(u*_-f*M+d*v)*P,e[8]=(o*I-a*T+c*b)*P,e[9]=(n*T-t*I-r*b)*P,e[10]=(p*E-x*M+g*y)*P,e[11]=(h*M-u*E-d*y)*P,e[12]=(a*R-o*C-l*b)*P,e[13]=(t*C-n*R+s*b)*P,e[14]=(x*v-p*S-m*y)*P,e[15]=(u*S-h*v+f*y)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,y=l*c,v=l*u,M=l*h,S=n.x,E=n.y,_=n.z;return s[0]=(1-(x+g))*S,s[1]=(d+M)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+v)*_,s[9]=(m-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let c=1/o,u=1/a,h=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Vn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Vn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Gs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Vn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Gs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fa.prototype.isMatrix4=!0;var tt=Fa,ws=new G,ei=new tt,Mm=new G(0,0,0),vm=new G(1,1,1),Ai=new G,No=new G,Nn=new G,Kh=new tt,jh=new Bt,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,Qh=new G,Rs=new Bt,gi=new tt,Ho=new G,fr=new G,bm=new G,Sm=new Bt,ed=new G(1,0,0),td=new G(0,1,0),nd=new G(0,0,1),id={type:"added"},Tm={type:"removed"},As={type:"childadded",child:null},fl={type:"childremoved",child:null},Jt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new _n,n=new Bt,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(fr,Ho,this.up):gi.lookAt(Ho,fr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(gi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),As.child=e,this.dispatchEvent(As),As.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new G(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var J=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new J,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new J,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new J,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new J;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=fu(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pl(o,r,e+1/3),this.g=pl(o,r,e),this.b=pl(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=l0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Mt.workingToColorSpace(Tn.copy(this),e),Math.round(dt(Tn.r*255,0,255))*65536+Math.round(dt(Tn.g*255,0,255))*256+Math.round(dt(Tn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Dt){Mt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Uo);let n=vr(Ci.h,Uo.h,t),s=vr(Ci.s,Uo.s,t),r=vr(Ci.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ee;ee.NAMES=l0;var is=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new G,xi=new G,ml=new G,yi=new G,Cs=new G,Ps=new G,sd=new G,gl=new G,xl=new G,yl=new G,_l=new Xt,Ml=new Xt,vl=new Xt,Di=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),xi.subVectors(n,t),ml.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(xi),l=ti.dot(ml),c=xi.dot(xi),u=xi.dot(ml),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return _l.setScalar(0),Ml.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_l,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(vl,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),xi.subVectors(e,t),ti.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),ti.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,n),Ps.subVectors(r,n),gl.subVectors(e,n);let l=Cs.dot(gl),c=Ps.dot(gl);if(l<=0&&c<=0)return t.copy(n);xl.subVectors(e,s);let u=Cs.dot(xl),h=Ps.dot(xl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Cs,o);yl.subVectors(e,r);let d=Cs.dot(yl),p=Ps.dot(yl);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ps,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return sd.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(sd,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Fo.subVectors(this.max,pr),Is.subVectors(e.a,pr),Ls.subVectors(e.b,pr),Ds.subVectors(e.c,pr),Pi.subVectors(Ls,Is),Ii.subVectors(Ds,Ls),$i.subVectors(Is,Ds);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return!El(t,Is,Ls,Ds,Fo)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Is,Ls,Ds,Fo))?!1:(Oo.crossVectors(Pi,Ii),t=[Oo.x,Oo.y,Oo.z],El(t,Is,Ls,Ds,Fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new G,new G,new G,new G,new G,new G,new G,new G],ni=new G,Bo=new Xn,Is=new G,Ls=new G,Ds=new G,Pi=new G,Ii=new G,$i=new G,pr=new G,Fo=new G,Oo=new G,Ki=new G;function El(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ln=new G,zo=new se,Rm=0,sn=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=n0,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):a0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):c0(e,this.array)}};var Pr=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Am=new Xn,mr=new G,bl=new G,Ni=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Am.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(bl)),this.expandByPoint(mr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cm=0,kn=new tt,Sl=new Jt,Ns=new G,Hn=new Xn,gr=new Xn,mn=new G,Ot=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(em(e)?Ir:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Hn.min,gr.min),Hn.expandByPoint(mn),mn.addVectors(Hn.max,gr.max),Hn.expandByPoint(mn)):(Hn.expandByPoint(gr.min),Hn.expandByPoint(gr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(e,c),mn.add(Ns)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new G,l[R]=new G;let u=new G,h=new G,f=new G,d=new se,p=new se,x=new se,m=new G,g=new G;function y(R,T,C){c[R]=c[T]=c[C]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(I),a[R].add(m),a[T].add(m),a[C].add(m),l[R].add(g),l[T].add(g),l[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,T=v.length;R<T;++R){let C=v[R],I=C.start,A=C.count;for(let w=I,P=I+A;w<P;w+=3)y(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let M=new G,S=new G,E=new G,_=new G;function b(R){E.fromBufferAttribute(s,R),_.copy(E);let T=a[R];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(_,T);let I=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,T=n.count;R<T;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new sn(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new G,Pm=new G,Im=new nt,ii=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tl.subVectors(n,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Im.getNormalMatrix(e),s=this.coplanarPoint(Tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lm=0,Lt=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Ks,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new G,wl=new G,Go=new G,ko=new G,xa=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wl.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(wl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=ko.dot(this.direction),l=-ko.dot(Go),c=ko.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wl).addScaledVector(Go,f),d}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),S=Math.abs(c),E=Math.abs(u),_,b,R,T,C,I,A,w,P,N,U,B;if(M>=S&&M>=E?(R=l,I=h,P=p,B=g,l>=0?(_=c,b=u,T=f,C=d,A=x,w=m,N=y,U=v):(_=u,b=c,T=d,C=f,A=m,w=x,N=v,U=y)):S>=E?(R=c,I=f,P=x,B=y,c>=0?(_=u,b=l,T=d,C=h,A=m,w=p,N=v,U=g):(_=l,b=u,T=h,C=d,A=p,w=m,N=g,U=v)):(R=u,I=d,P=m,B=v,u>=0?(_=l,b=c,T=h,C=f,A=p,w=x,N=g,U=y):(_=c,b=l,T=f,C=h,A=x,w=p,N=y,U=g)),R===0)return null;let H=_/R,F=b/R,k=1/R,j=T-H*I,re=C-F*I,q=A-H*P,ne=w-F*P,ae=N-H*B,fe=U-F*B,he=ae*ne-fe*q,He=j*fe-re*ae,bt=q*re-ne*j;if(s){if(he<0||He<0||bt<0)return null}else if((he<0||He<0||bt<0)&&(he>0||He>0||bt>0))return null;let $e=he+He+bt;if($e===0)return null;let ft=k*(he*I+He*P+bt*B);return($e>0?ft<0:ft>0)?null:this.at(ft/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class extends Lt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new tt,ji=new xa,Vo=new Ni,od=new G,Wo=new G,Xo=new G,qo=new G,Rl=new G,Yo=new G,ad=new G,Zo=new G,O=class extends Jt{constructor(e=new Ot,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Rl.fromBufferAttribute(h,e),o?Yo.addScaledVector(Rl,u):Yo.addScaledVector(Rl.sub(t),u))}t.add(Yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Vo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Vo,od)===null||ji.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(rd.copy(r).invert(),ji.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,S=v;M<S;M+=3){let E=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);s=Jo(this,g,e,n,c,u,h,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=Jo(this,o,e,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,S=v;M<S;M+=3){let E=M,_=M+1,b=M+2;s=Jo(this,g,e,n,c,u,h,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,M=m+2;s=Jo(this,o,e,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Dm(i,e,t,n,s,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ui,a),l===null)return null;Zo.copy(a),Zo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zo);return c<t.near||c>t.far?null:{distance:c,point:Zo.clone(),object:i}}function Jo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Wo),i.getVertexPosition(l,Xo),i.getVertexPosition(c,qo);let u=Dm(i,e,t,n,Wo,Xo,qo,ad);if(u){let h=new G;Di.getBarycoord(ad,Wo,Xo,qo,h),s&&(u.uv=Di.getInterpolatedAttribute(s,a,l,c,h,new se)),r&&(u.uv1=Di.getInterpolatedAttribute(r,a,l,c,h,new se)),o&&(u.normal=Di.getInterpolatedAttribute(o,a,l,c,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};Di.getNormal(Wo,Xo,qo,f.normal),u.face=f,u.barycoord=h}return u}var Lr=class extends Pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gn,u=gn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new tt,cd=new tt,$o=[],ld=new Xn,Nm=new tt,xr=new O,yr=new Ni,Nr=class extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),ld.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),yr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),cd.multiplyMatrices(n,Hs),xr.matrixWorld=cd,xr.raycast(e,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=r,l.object=this,t.push(l)}$o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,qa,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new Ni,Hm=new se(.5,.5),Ko=new G,Hi=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,g-p,S-y).normalize(),s[1].setComponents(c+o,d+u,g+p,S+y).normalize(),s[2].setComponents(c+a,d+h,g+x,S+v).normalize(),s[3].setComponents(c-a,d-h,g-x,S-v).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,S-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,S-M).normalize(),t===Vn)s[5].setComponents(c+l,d+f,g+m,S+M).normalize();else if(t===Gs)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Hm.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new tt,ya=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends Pn{constructor(e=[],t=hs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},un=class extends Pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Pn{constructor(e,t,n=si,s,r,o,a=gn,l=gn,c,u=Ei,h=1){if(u!==Ei&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends bi{constructor(e,t=si,n=hs,s,r,o=gn,a=gn,l,c=Ei){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function p(x,m,g,y,v,M,S,E,_,b,R){let T=M/_,C=S/b,I=M/2,A=S/2,w=E/2,P=_+1,N=b+1,U=0,B=0,H=new G;for(let F=0;F<N;F++){let k=F*C-A;for(let j=0;j<P;j++){let re=j*T-I;H[x]=re*y,H[m]=k*v,H[g]=w,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=E>0?1:-1,u.push(H.x,H.y,H.z),h.push(j/_),h.push(1-F/b),U+=1}}for(let F=0;F<b;F++)for(let k=0;k<_;k++){let j=f+k+P*F,re=f+k+P*(F+1),q=f+(k+1)+P*(F+1),ne=f+(k+1)+P*F;l.push(j,re,ne),l.push(re,q,ne),B+=6}a.addGroup(d,B,R),d+=B,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ht=class i extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,x=s+1,m=new G,g=new G;for(let y=0;y<=p;y++){let v=0,M=0,S=0,E=0;if(y<=n){let R=y/n,T=R*Math.PI/2;M=-u-e*Math.cos(T),S=e*Math.sin(T),E=-e*Math.cos(T),v=R*h}else if(y<=n+r){let R=(y-n)/r;M=-u+R*t,S=e,E=0,v=h+R*f}else{let R=(y-n-r)/n,T=R*Math.PI/2;M=u+e*Math.sin(T),S=e*Math.cos(T),E=e*Math.sin(T),v=h+f+R*h}let _=Math.max(0,Math.min(1,v/d)),b=0;y===0?b=.5/s:y===p&&(b=-.5/s);for(let R=0;R<=s;R++){let T=R/s,C=T*Math.PI*2,I=Math.sin(C),A=Math.cos(C);g.x=-S*A,g.y=M,g.z=S*I,a.push(g.x,g.y,g.z),m.set(-S*A,E,S*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+b,_)}if(y>0){let R=(y-1)*x;for(let T=0;T<s;T++){let C=R+T,I=R+T+1,A=y*x+T,w=y*x+T+1;o.push(C,I,A),o.push(I,w,A)}}}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},St=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new G,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},me=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function y(){let M=new G,S=new G,E=0,_=(t-e)/n;for(let b=0;b<=r;b++){let R=[],T=b/r,C=T*(t-e)+e;for(let I=0;I<=s;I++){let A=I/s,w=A*l+a,P=Math.sin(w),N=Math.cos(w);S.x=C*P,S.y=-T*n+m,S.z=C*N,h.push(S.x,S.y,S.z),M.set(P,_,N).normalize(),f.push(M.x,M.y,M.z),d.push(A,1-T),R.push(p++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let T=x[R][b],C=x[R+1][b],I=x[R+1][b+1],A=x[R][b+1];(e>0||R!==0)&&(u.push(T,C,A),E+=3),(t>0||R!==r-1)&&(u.push(C,I,A),E+=3)}c.addGroup(g,E,0),g+=E}function v(M){let S=p,E=new se,_=new G,b=0,R=M===!0?e:t,T=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let w=I/s*l+a,P=Math.cos(w),N=Math.sin(w);_.x=R*N,_.y=m*T,_.z=R*P,h.push(_.x,_.y,_.z),f.push(0,T,0),E.x=P*.5+.5,E.y=N*.5*T+.5,d.push(E.x,E.y),p++}for(let I=0;I<s;I++){let A=S+I,w=C+I;M===!0?u.push(w,w+1,A):u.push(w+1,w,A),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ss=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_a=class extends ss{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var hd=new G,dd=new G,Al=new xu,Cl=new xu,Pl=new xu,In=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(dd.subVectors(s[0],s[1]).add(s[0]),c=dd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Al.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,m),Cl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,m),Pl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Cl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Pl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Al.calc(l),Cl.calc(l),Pl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Um(i,e){let t=1-i;return t*t*e}function Bm(i,e){return 2*(1-i)*i*e}function Fm(i,e){return i*i*e}function Er(i,e,t,n){return Um(i,e)+Bm(i,t)+Fm(i,n)}function Om(i,e){let t=1-i;return t*t*t*e}function zm(i,e){let t=1-i;return 3*t*t*i*e}function Gm(i,e){return 3*(1-i)*i*i*e}function km(i,e){return i*i*i*e}function br(i,e,t,n,s){return Om(i,e)+zm(i,t)+Gm(i,n)+km(i,s)}var Fr=class extends Bn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(e,s.x,r.x,o.x,a.x),br(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends Bn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(e,s.x,r.x,o.x,a.x),br(e,s.y,r.y,o.y,a.y),br(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends Bn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Bn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends Bn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends Bn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y),Er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(fd(a,l.x,c.x,u.x,h.x),fd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:In,CubicBezierCurve:Fr,CubicBezierCurve3:Ma,EllipseCurve:ss,LineCurve:Or,LineCurve3:va,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Gr,SplineCurve:kr}),ba=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ea[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rs=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Or(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zr(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Fr(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new kr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ss(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ui=class extends rs{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rs().fromJSON(s))}return this}};function Vm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=u0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Vr(r,o,t,a,l,c,0),o}function u0(i,e,t,n,s){let r;if(s===rg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=pd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=pd(o/n|0,i[o],i[o+1],r);return r&&Xs(r,r.next)&&(Xr(r),r=r.next),r}function os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xm(i,n,s,r):Wm(i)){e.push(l.i,i.i,c.i),Xr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qm(os(i),e),Vr(i,e,t,n,s,r,2)):o===2&&Ym(i,e,t,n,s,r):Vr(os(i),e,t,n,s,r,1);break}}}function Wm(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&_r(s,a,r,l,o,c,p.x,p.y)&&Qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),g=Ul(d,p,e,t,n),y=Ul(x,m,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&_r(a,u,l,h,c,f,v.x,v.y)&&Qt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&_r(a,u,l,h,c,f,M.x,M.y)&&Qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&_r(a,u,l,h,c,f,v.x,v.y)&&Qt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&_r(a,u,l,h,c,f,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function qm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&d0(n,t,t.next,s)&&Wr(n,s)&&Wr(s,n)&&(e.push(n.i,t.i,s.i),Xr(t),Xr(t.next),t=i=s),t=t.next}while(t!==i);return os(t)}function Ym(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ng(o,a)){let l=f0(o,a);o=os(o,o.next),l=os(l,l.next),Vr(o,e,t,n,s,r,0),Vr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=u0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tg(c))}s.sort(Jm);for(let r=0;r<s.length;r++)t=$m(s[r],t);return t}function Jm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $m(i,e){let t=Km(i,e);if(!t)return e;let n=f0(t,i);return os(n,n.next),os(t,t.next)}function Km(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&h0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Wr(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&jm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function jm(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Qm(i,e,t,n){let s=i;do s.z===0&&(s.z=Ul(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eg(s)}function eg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ul(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function h0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function _r(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&h0(i,e,t,n,s,r,o,a)}function ng(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ig(i,e)&&(Wr(i,e)&&Wr(e,i)&&sg(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Xs(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function d0(i,e,t,n){let s=Qo(Qt(i,e,t)),r=Qo(Qt(i,e,n)),o=Qo(Qt(t,n,i)),a=Qo(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&jo(i,t,e)||r===0&&jo(i,n,e)||o===0&&jo(t,i,n)||a===0&&jo(t,e,n))}function jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function ig(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&d0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wr(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function sg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function f0(i,e){let t=Bl(i.i,i.x,i.y),n=Bl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pd(i,e,t,n){let s=Bl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fl=class{static triangulate(e,t,n=2){return Vm(e,t,n)}},es=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];md(e),gd(n,e);let o=e.length;t.forEach(md);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gd(n,t[l]);let a=Fl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function md(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var as=class i extends Ot{constructor(e=new Ui([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:og,v,M=!1,S,E,_,b;if(g){v=g.getSpacedPoints(u),M=!0,f=!1;let ue=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,ue),E=new G,_=new G,b=new G}f||(m=0,d=0,p=0,x=0);let R=a.extractPoints(c),T=R.shape,C=R.holes;if(!es.isClockWise(T)){T=T.reverse();for(let ue=0,Me=C.length;ue<Me;ue++){let xe=C[ue];es.isClockWise(xe)&&(C[ue]=xe.reverse())}}function A(ue){let xe=10000000000000001e-36,Ne=ue[0];for(let Re=1;Re<=ue.length;Re++){let at=Re%ue.length,We=ue[at],gt=We.x-Ne.x,xt=We.y-Ne.y,Pt=gt*gt+xt*xt,X=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Ne.x),Math.abs(Ne.y)),an=xe*X*X;if(Pt<=an){ue.splice(at,1),Re--;continue}Ne=We}}A(T),C.forEach(A);let w=C.length,P=T;for(let ue=0;ue<w;ue++){let Me=C[ue];T=T.concat(Me)}function N(ue,Me,xe){return Me||Qe("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(Me,xe)}let U=T.length;function B(ue,Me,xe){let Ne,Re,at,We=ue.x-Me.x,gt=ue.y-Me.y,xt=xe.x-ue.x,Pt=xe.y-ue.y,X=We*We+gt*gt,an=We*Pt-gt*xt;if(Math.abs(an)>Number.EPSILON){let pt=Math.sqrt(X),Gt=Math.sqrt(xt*xt+Pt*Pt),Se=Me.x-gt/pt,en=Me.y+We/pt,Ze=xe.x-Pt/Gt,et=xe.y+xt/Gt,z=((Ze-Se)*Pt-(et-en)*xt)/(We*Pt-gt*xt);Ne=Se+We*z-ue.x,Re=en+gt*z-ue.y;let L=Ne*Ne+Re*Re;if(L<=2)return new se(Ne,Re);at=Math.sqrt(L/2)}else{let pt=!1;We>Number.EPSILON?xt>Number.EPSILON&&(pt=!0):We<-Number.EPSILON?xt<-Number.EPSILON&&(pt=!0):Math.sign(gt)===Math.sign(Pt)&&(pt=!0),pt?(Ne=-gt,Re=We,at=Math.sqrt(X)):(Ne=We,Re=gt,at=Math.sqrt(X/2))}return new se(Ne/at,Re/at)}let H=[];for(let ue=0,Me=P.length,xe=Me-1,Ne=ue+1;ue<Me;ue++,xe++,Ne++)xe===Me&&(xe=0),Ne===Me&&(Ne=0),H[ue]=B(P[ue],P[xe],P[Ne]);let F=[],k,j=H.concat();for(let ue=0,Me=w;ue<Me;ue++){let xe=C[ue];k=[];for(let Ne=0,Re=xe.length,at=Re-1,We=Ne+1;Ne<Re;Ne++,at++,We++)at===Re&&(at=0),We===Re&&(We=0),k[Ne]=B(xe[Ne],xe[at],xe[We]);F.push(k),j=j.concat(k)}let re;if(m===0)re=es.triangulateShape(P,C);else{let ue=[],Me=[];for(let xe=0;xe<m;xe++){let Ne=xe/m,Re=d*Math.cos(Ne*Math.PI/2),at=p*Math.sin(Ne*Math.PI/2)+x;for(let We=0,gt=P.length;We<gt;We++){let xt=N(P[We],H[We],at);He(xt.x,xt.y,-Re),Ne===0&&ue.push(xt)}for(let We=0,gt=w;We<gt;We++){let xt=C[We];k=F[We];let Pt=[];for(let X=0,an=xt.length;X<an;X++){let pt=N(xt[X],k[X],at);He(pt.x,pt.y,-Re),Ne===0&&Pt.push(pt)}Ne===0&&Me.push(Pt)}}re=es.triangulateShape(ue,Me)}let q=re.length,ne=p+x;for(let ue=0;ue<U;ue++){let Me=f?N(T[ue],j[ue],ne):T[ue];M?(_.copy(S.normals[0]).multiplyScalar(Me.x),E.copy(S.binormals[0]).multiplyScalar(Me.y),b.copy(v[0]).add(_).add(E),He(b.x,b.y,b.z)):He(Me.x,Me.y,0)}for(let ue=1;ue<=u;ue++)for(let Me=0;Me<U;Me++){let xe=f?N(T[Me],j[Me],ne):T[Me];M?(_.copy(S.normals[ue]).multiplyScalar(xe.x),E.copy(S.binormals[ue]).multiplyScalar(xe.y),b.copy(v[ue]).add(_).add(E),He(b.x,b.y,b.z)):He(xe.x,xe.y,h/u*ue)}for(let ue=m-1;ue>=0;ue--){let Me=ue/m,xe=d*Math.cos(Me*Math.PI/2),Ne=p*Math.sin(Me*Math.PI/2)+x;for(let Re=0,at=P.length;Re<at;Re++){let We=N(P[Re],H[Re],Ne);He(We.x,We.y,h+xe)}for(let Re=0,at=C.length;Re<at;Re++){let We=C[Re];k=F[Re];for(let gt=0,xt=We.length;gt<xt;gt++){let Pt=N(We[gt],k[gt],Ne);M?He(Pt.x,Pt.y+v[u-1].y,v[u-1].x+xe):He(Pt.x,Pt.y,h+xe)}}}ae(),fe();function ae(){let ue=s.length/3;if(f){let Me=0,xe=U*Me;for(let Ne=0;Ne<q;Ne++){let Re=re[Ne];bt(Re[2]+xe,Re[1]+xe,Re[0]+xe)}Me=u+m*2,xe=U*Me;for(let Ne=0;Ne<q;Ne++){let Re=re[Ne];bt(Re[0]+xe,Re[1]+xe,Re[2]+xe)}}else{for(let Me=0;Me<q;Me++){let xe=re[Me];bt(xe[2],xe[1],xe[0])}for(let Me=0;Me<q;Me++){let xe=re[Me];bt(xe[0]+U*u,xe[1]+U*u,xe[2]+U*u)}}n.addGroup(ue,s.length/3-ue,0)}function fe(){let ue=s.length/3,Me=0;he(P,Me),Me+=P.length;for(let xe=0,Ne=C.length;xe<Ne;xe++){let Re=C[xe];he(Re,Me),Me+=Re.length}n.addGroup(ue,s.length/3-ue,1)}function he(ue,Me){let xe=ue.length;for(;--xe>=0;){let Ne=xe,Re=xe-1;Re<0&&(Re=ue.length-1);for(let at=0,We=u+m*2;at<We;at++){let gt=U*at,xt=U*(at+1),Pt=Me+Ne+gt,X=Me+Re+gt,an=Me+Re+xt,pt=Me+Ne+xt;$e(Pt,X,an,pt)}}}function He(ue,Me,xe){l.push(ue),l.push(Me),l.push(xe)}function bt(ue,Me,xe){ft(ue),ft(Me),ft(xe);let Ne=s.length/3,Re=y.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);mt(Re[0]),mt(Re[1]),mt(Re[2])}function $e(ue,Me,xe,Ne){ft(ue),ft(Me),ft(Ne),ft(Me),ft(xe),ft(Ne);let Re=s.length/3,at=y.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);mt(at[0]),mt(at[1]),mt(at[3]),mt(at[1]),mt(at[2]),mt(at[3])}function ft(ue){s.push(l[ue*3+0]),s.push(l[ue*3+1]),s.push(l[ue*3+2])}function mt(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ag(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ea[s.type]().fromJSON(s)),new i(n,e.options)}},og={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(f,1-p),new se(x,1-g)]:[new se(a,1-l),new se(u,1-h),new se(d,1-p),new se(m,1-g)]}};function ag(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vt=class i extends Ot{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new G,f=new se,d=new G,p=new G,x=new G,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let v=n+y*u*s,M=Math.sin(v),S=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*M,h.y=e[E].y,h.z=e[E].x*S,o.push(h.x,h.y,h.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let _=l[3*E+0]*M,b=l[3*E+1],R=l[3*E+0]*S;c.push(_,b,R)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let M=v+y*e.length,S=M,E=M+e.length,_=M+e.length+1,b=M+1;r.push(S,E,b),r.push(_,b,E)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Fn=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let v=0;v<c;v++){let M=v*h-r;p.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,M=y+c*(g+1),S=y+1+c*(g+1),E=y+1+c*g;d.push(v,M,E),d.push(M,S,E)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vt=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,f=new G,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,S=e*Math.cos(M),E=Math.sqrt(e*e-S*S),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let R=b/t,T=s+R*r;h.x=-E*Math.cos(T),h.y=S,h.z=E*Math.sin(T),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(R+_,1-v),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=u[g][y+1],M=u[g][y],S=u[g+1][y],E=u[g+1][y+1];(g!==0||o>0)&&d.push(v,M,E),(g!==n-1||l<Math.PI)&&d.push(M,S,E)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zt=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new G,d=new G,p=new G;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var qn=class i extends Ot{constructor(e=new Gr(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new se,u=new G,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),g()}function m(v){u=e.getPointAt(v/t,u);let M=o.normals[v],S=o.binormals[v];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);l.x=R*M.x+b*S.x,l.y=R*M.y+b*S.y,l.z=R*M.z+b*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let S=(s+1)*(v-1)+(M-1),E=(s+1)*v+(M-1),_=(s+1)*v+M,b=(s+1)*(v-1)+M;p.push(S,E,b),p.push(E,_,b)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var p0={clone:ps,merge:wn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Lt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sa=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ae=class extends Lt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ce=class extends Ae{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qr=class extends Lt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Oa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ta=class extends Lt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends Lt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,a=2*t-n;break;case Hl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:o=e,l=2*n-t;break;case Hl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+y*o[c+S]+v*o[l+S]+M*o[h+S];return r}},Aa=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ca=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=h[g],v=h[g+1],M=e*f+p*2,S=u[M],E=u[M+1],_=dg(n,t,y,S,s);r[p]=m0(_,x,v,E,m)}return r}};function m0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=m0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break;case Ll:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(yd(this.settings.inTangents,e),yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&tm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _d(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=fa;var Fi=class extends On{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Sr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var La=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="number";var Da=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Bt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yr=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends On{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Sr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="vector";var Ha=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},g0=new Ha,Ua=class{constructor(e){this.manager=e!==void 0?e:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zr=class extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Il=new tt,Md=new G,vd=new G,qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new G,na=new Bt,ai=new G,Jr=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ta,na,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new G,Ed=new se,bd=new se,yn=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,bd),t.subVectors(bd,Ed)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ol=class extends qs{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ys=class extends cs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ol}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zl=class extends qs{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},$r=class extends cs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Kr=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=class extends qs{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Gl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bs=-90,Fs=1,Js=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Bs,Fs,e,t);s.layers=this.layers,this.add(s);let r=new yn(Bs,Fs,e,t);r.layers=this.layers,this.add(r);let o=new yn(Bs,Fs,e,t);o.layers=this.layers,this.add(o);let a=new yn(Bs,Fs,e,t);a.layers=this.layers,this.add(a);let l=new yn(Bs,Fs,e,t);l.layers=this.layers,this.add(l);let c=new yn(Bs,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ba=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",fg=new RegExp("["+_u+"]","g"),Mu="[^"+_u+"]",pg="[^"+_u.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",Mu),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),_g=new RegExp("^"+mg+gg+xg+yg+"$"),Mg=["material","materials","bones","map"],kl=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=kl;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);var wu=class wu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wu.prototype.isMatrix2=!0;var Vl=wu;function vu(i,e,t,n){let s=vg(n);switch(t){case ou:return i*e;case qa:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case Za:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Qa:return Math.max(i,16)*Math.max(e,8)/4;case $a:case ja:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case oo:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case vc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vg(i){switch(i){case Ln:case nu:return{byteLength:1,components:1};case Qs:case iu:case ri:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case si:case Va:case Zn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function F0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yg=`#define PI 3.141592653589793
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
} // validated`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,vx=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S1=`uniform sampler2D t2D;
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform float backgroundBlurriness;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,L1=`#define DISTANCE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,G1=`#define MATCAP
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
}`,k1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,W1=`#define NORMAL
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
}`,X1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,Y1=`#define STANDARD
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
}`,Z1=`#define STANDARD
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
}`,J1=`#define TOON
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
}`,$1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ty=`uniform float rotation;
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
}`,ny=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Sg,alphahash_pars_fragment:Tg,alphamap_fragment:wg,alphamap_pars_fragment:Rg,alphatest_fragment:Ag,alphatest_pars_fragment:Cg,aomap_fragment:Pg,aomap_pars_fragment:Ig,batching_pars_vertex:Lg,batching_vertex:Dg,begin_vertex:Ng,beginnormal_vertex:Hg,bsdfs:Ug,iridescence_fragment:Bg,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:kg,color_fragment:Vg,color_pars_fragment:Wg,color_pars_vertex:Xg,color_vertex:qg,common:Yg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:$g,emissivemap_fragment:Kg,emissivemap_pars_fragment:jg,colorspace_fragment:Qg,colorspace_pars_fragment:ex,envmap_fragment:tx,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ox,fog_pars_vertex:ax,fog_fragment:cx,fog_pars_fragment:lx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:hx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:fx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:yx,lights_phong_pars_fragment:_x,lights_physical_fragment:Mx,lights_physical_pars_fragment:vx,lights_fragment_begin:Ex,lights_fragment_maps:bx,lights_fragment_end:Sx,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Cx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Ux,morphcolor_vertex:Bx,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:zx,normal_fragment_begin:Gx,normal_fragment_maps:kx,normal_pars_fragment:Vx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:$x,opaque_fragment:Kx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:e1,dithering_fragment:t1,dithering_pars_fragment:n1,roughnessmap_fragment:i1,roughnessmap_pars_fragment:s1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:o1,shadowmap_vertex:a1,shadowmask_pars_fragment:c1,skinbase_vertex:l1,skinning_pars_vertex:u1,skinning_vertex:h1,skinnormal_vertex:d1,specularmap_fragment:f1,specularmap_pars_fragment:p1,tonemapping_fragment:m1,tonemapping_pars_fragment:g1,transmission_fragment:x1,transmission_pars_fragment:y1,uv_pars_fragment:_1,uv_pars_vertex:M1,uv_vertex:v1,worldpos_vertex:E1,background_vert:b1,background_frag:S1,backgroundCube_vert:T1,backgroundCube_frag:w1,cube_vert:R1,cube_frag:A1,depth_vert:C1,depth_frag:P1,distance_vert:I1,distance_frag:L1,equirect_vert:D1,equirect_frag:N1,linedashed_vert:H1,linedashed_frag:U1,meshbasic_vert:B1,meshbasic_frag:F1,meshlambert_vert:O1,meshlambert_frag:z1,meshmatcap_vert:G1,meshmatcap_frag:k1,meshnormal_vert:V1,meshnormal_frag:W1,meshphong_vert:X1,meshphong_frag:q1,meshphysical_vert:Y1,meshphysical_frag:Z1,meshtoon_vert:J1,meshtoon_frag:$1,points_vert:K1,points_frag:j1,shadow_vert:Q1,shadow_frag:ey,sprite_vert:ty,sprite_frag:ny},Ie={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},fi={basic:{uniforms:wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:wn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:wn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ee(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:wn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:wn([Ie.points,Ie.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:wn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:wn([Ie.common,Ie.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:wn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:wn([Ie.sprite,Ie.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:wn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:wn([Ie.lights,Ie.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fi.physical={uniforms:wn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var wc={r:0,b:0,g:0},iy=new tt,O0=new nt;O0.set(-1,0,0,0,1,0,0,0,1);function sy(i,e,t,n,s,r){let o=new ee(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=e.get(v,M)}return v}function p(y){let v=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let M=d(v);M&&M.isCubeTexture?(c===void 0&&(c=new O(new Yt(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ps(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(O0),c.material.toneMapped=Mt.getTransfer(M.colorSpace)!==Nt,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new O(new Fn(2,2),new Yn({name:"BackgroundMaterial",uniforms:ps(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(M.colorSpace)!==Nt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(wc,yu(i)),t.buffers.color.setClear(wc.r,wc.g,wc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function ry(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,I,A,w,P){let N=!1,U=h(C,w,A,I);r!==U&&(r=U,c(r.object)),N=d(C,w,A,P),N&&p(C,w,A,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(C,I,A,w),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,I,A,w){let P=w.wireframe===!0,N=n[I.id];N===void 0&&(N={},n[I.id]=N);let U=C.isInstancedMesh===!0?C.id:0,B=N[U];B===void 0&&(B={},N[U]=B);let H=B[A.id];H===void 0&&(H={},B[A.id]=H);let F=H[P];return F===void 0&&(F=f(l()),H[P]=F),F}function f(C){let I=[],A=[],w=[];for(let P=0;P<t;P++)I[P]=0,A[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:w,object:C,attributes:{},index:null}}function d(C,I,A,w){let P=r.attributes,N=I.attributes,U=0,B=A.getAttributes();for(let H in B)if(B[H].location>=0){let k=P[H],j=N[H];if(j===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),k===void 0||k.attribute!==j||j&&k.data!==j.data)return!0;U++}return r.attributesNum!==U||r.index!==w}function p(C,I,A,w){let P={},N=I.attributes,U=0,B=A.getAttributes();for(let H in B)if(B[H].location>=0){let k=N[H];k===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(k=C.instanceColor));let j={};j.attribute=k,k&&k.data&&(j.data=k.data),P[H]=j,U++}r.attributes=P,r.attributesNum=U,r.index=w}function x(){let C=r.newAttributes;for(let I=0,A=C.length;I<A;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){let A=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;A[C]=1,w[C]===0&&(i.enableVertexAttribArray(C),w[C]=1),P[C]!==I&&(i.vertexAttribDivisor(C,I),P[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let A=0,w=I.length;A<w;A++)I[A]!==C[A]&&(i.disableVertexAttribArray(A),I[A]=0)}function v(C,I,A,w,P,N,U){U===!0?i.vertexAttribIPointer(C,I,A,P,N):i.vertexAttribPointer(C,I,A,w,P,N)}function M(C,I,A,w){x();let P=w.attributes,N=A.getAttributes(),U=I.defaultAttributeValues;for(let B in N){let H=N[B];if(H.location>=0){let F=P[B];if(F===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),F!==void 0){let k=F.normalized,j=F.itemSize,re=e.get(F);if(re===void 0)continue;let q=re.buffer,ne=re.type,ae=re.bytesPerElement,fe=ne===i.INT||ne===i.UNSIGNED_INT||F.gpuType===Va;if(F.isInterleavedBufferAttribute){let he=F.data,He=he.isInterleavedBuffer===!0?he.stride:he.itemSize,bt=F.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let $e=0;$e<H.locationSize;$e++)g(H.location+$e,he.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let $e=0;$e<H.locationSize;$e++)m(H.location+$e);i.bindBuffer(i.ARRAY_BUFFER,q);for(let $e=0;$e<H.locationSize;$e++)v(H.location+$e,j/H.locationSize,ne,k,He*ae,(bt+j/H.locationSize*$e)*ae,fe)}else{if(F.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)g(H.location+he,F.meshPerAttribute);C.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let he=0;he<H.locationSize;he++)m(H.location+he);i.bindBuffer(i.ARRAY_BUFFER,q);for(let he=0;he<H.locationSize;he++)v(H.location+he,j/H.locationSize,ne,k,j*ae,j/H.locationSize*he*ae,fe)}}else if(U!==void 0){let k=U[B];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(H.location,k);break;case 3:i.vertexAttrib3fv(H.location,k);break;case 4:i.vertexAttrib4fv(H.location,k);break;default:i.vertexAttrib1fv(H.location,k)}}}}y()}function S(){R();for(let C in n){let I=n[C];for(let A in I){let w=I[A];for(let P in w){let N=w[P];for(let U in N)u(N[U].object),delete N[U];delete w[P]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let A in I){let w=I[A];for(let P in w){let N=w[P];for(let U in N)u(N[U].object),delete N[U];delete w[P]}}delete n[C.id]}function _(C){for(let I in n){let A=n[I];for(let w in A){let P=A[w];if(P[C.id]===void 0)continue;let N=P[C.id];for(let U in N)u(N[U].object),delete N[U];delete P[C.id]}}}function b(C){for(let I in n){let A=n[I],w=C.isInstancedMesh===!0?C.id:0,P=A[w];if(P!==void 0){for(let N in P){let U=P[N];for(let B in U)u(U[B].object),delete U[B];delete P[N]}delete A[w],Object.keys(A).length===0&&delete n[I]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function oy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==oi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Zn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:E}}function cy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ii,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,M=g.clippingState||null;l.value=M,M=u(p,f,v,d);for(let S=0;S!==v;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ho=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ls});r.uniforms.tEquirect.value=t;let o=new O(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=Cn),new Js(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},x0=256,ly=3,uy=20,z0=256,G0=16,hy=3,dy=new G,fy=new ee,tr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new O(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=dy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(fy));let m=new Js(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x0,pu(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===js?this._setSize(e.image.length===0?x0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=y0(e,!1,!1),n=Math.log2(e)-ly;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=y0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hs||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=M0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=py(),this._integrationMaterial=my());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/G0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(z0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function y0(i,e,t){return new ho(i,{minFilter:Si,generateMipmaps:e,type:ri,colorSpace:Tr,depthBuffer:t})}function fo(i,e,t){return new Yn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Mn,blending:ls,depthTest:!1,depthWrite:!1})}function py(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z0}u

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
	`)}function my(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G0}},`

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
	`)}function gy(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uy}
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
	`)}function _0(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function M0(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===za||d===Ga)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ho(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===za||d===Ga,x=d===hs||d===js;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new tr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new tr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===za?f.mapping=hs:d===Ga&&(f.mapping=js),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function yy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function _y(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?Ir:Pr,M=new v(Math.ceil(y/3)*6,1),S=M.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,R=0;b<y;b+=3){let T=_[b+0],C=_[b+1],I=_[b+2];S[R++]=T,S[R++]=C,S[R++]=C,S[R++]=I,S[R++]=I,S[R++]=T}}else{g=m.version;for(let _=0,b=0;_<y;_+=3){let R=_+0,T=_+1,C=_+2;S[b++]=R,S[b++]=T,S[b++]=T,S[b++]=C,S[b++]=C,S[b++]=R}}M.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,M)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function My(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ey(i,e,t){let n=new WeakMap,s=new Xt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*S*4*h),_=new Ar(E,M,S,h);_.type=Zn,_.needsUpdate=!0;let b=v*4;for(let T=0;T<h;T++){let C=m[T],I=g[T],A=y[T],w=M*S*4*T;for(let P=0;P<C.count;P++){let N=P*b;d===!0&&(s.fromBufferAttribute(C,P),E[w+N+0]=s.x,E[w+N+1]=s.y,E[w+N+2]=s.z,E[w+N+3]=0),p===!0&&(s.fromBufferAttribute(I,P),E[w+N+4]=s.x,E[w+N+5]=s.y,E[w+N+6]=s.z,E[w+N+7]=0),x===!0&&(s.fromBufferAttribute(A,P),E[w+N+8]=s.x,E[w+N+9]=s.y,E[w+N+10]=s.z,E[w+N+11]=A.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new se(M,S)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function by(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Sy={[Jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[eo]:"ACES_FILMIC_TONE_MAPPING",[Ql]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function Ty(i,e,t,n,s,r){let o=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ot;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));let h=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new O(u,h),d=new Kr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,v=[],M=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let _=0;_<v.length;_++){let b=v[_];b.setSize&&b.setSize(S,E)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let E=o.width,_=o.height;v.length>0&&a===null&&(a=new Un(E,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Un(E,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new bi(E,_),r===!0&&(c.format=Ti,c.type=ds)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<v.length;R++){let T=v[R];T.setSize&&T.setSize(E,_),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,E){if(m||S.toneMapping===hi&&v.length===0)return!1;if(y=E,E!==null){let _=E.width,b=E.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(S,E){S.toneMapping=g,m=!0;let _=o,b=a;for(let R=0;R<v.length;R++){let T=v[R];T.enabled!==!1&&(T.render(S,b,_,E),T.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,h.defines={},Mt.getTransfer(p)===Nt&&(h.defines.SRGB_TRANSFER="");let R=Sy[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(y),S.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var k0=new Pn,V0=new bi(1,1),W0=new Ur(1),X0=new Ar,q0=new ga,Y0=new Hr,v0=[],E0=[],b0=new Float32Array(16),S0=new Float32Array(9),T0=new Float32Array(4);function nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;T0.set(n),i.uniformMatrix2fv(this.addr,!1,T0),dn(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;S0.set(n),i.uniformMatrix3fv(this.addr,!1,S0),dn(t,n)}}function Ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;b0.set(n),i.uniformMatrix4fv(this.addr,!1,b0),dn(t,n)}}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function By(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Pc(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pc(V0):r=k0,t.setTexture2D(e||r,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||q0,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pc(W0):r=Y0,t.setTextureCube(e||r,s)}function Wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||X0,s)}function Xy(i){switch(i){case 5126:return wy;case 35664:return Ry;case 35665:return Ay;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Hy;case 35669:case 35673:return Uy;case 5125:return By;case 36294:return Fy;case 36295:return Oy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}function qy(i,e){i.uniform1fv(this.addr,e)}function Yy(i,e){let t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Zy(i,e){let t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Jy(i,e){let t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function $y(i,e){let t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ky(i,e){let t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jy(i,e){let t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qy(i,e){i.uniform1iv(this.addr,e)}function e_(i,e){i.uniform2iv(this.addr,e)}function t_(i,e){i.uniform3iv(this.addr,e)}function n_(i,e){i.uniform4iv(this.addr,e)}function i_(i,e){i.uniform1uiv(this.addr,e)}function s_(i,e){i.uniform2uiv(this.addr,e)}function r_(i,e){i.uniform3uiv(this.addr,e)}function o_(i,e){i.uniform4uiv(this.addr,e)}function a_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pc(V0):o=k0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function c_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||q0,r[o])}function l_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pc(W0):o=Y0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||X0,r[o])}function h_(i){switch(i){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return Jy;case 35674:return $y;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return u_}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xy(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function w0(i,e){i.seq.push(e),i.map[e.id]=e}function d_(i,e,t){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),o=Ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){w0(t,c===void 0?new Cu(a,i,e):new Pu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Iu(a),w0(t,h)),t=h}}}var er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);d_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function R0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f_=37297,p_=0;function m_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var A0=new nt;function g_(i){Mt._getMatrix(A0,Mt.workingColorSpace,i);let e=`mat3( ${A0.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function C0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+m_(i.getShaderSource(e),a)}else return r}function x_(i,e){let t=g_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y_={[Jl]:"Linear",[$l]:"Reinhard",[Kl]:"Cineon",[eo]:"ACESFilmic",[Ql]:"AgX",[eu]:"Neutral",[jl]:"Custom"};function __(i,e){let t=y_[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new G;function M_(){Mt.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function E_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function uo(i){return i!==""}function P0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function I0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(S_,T_)}function T_(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lu(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(i){return i.replace(w_,R_)}function R_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function D0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var A_={[jr]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function C_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P_={[js]:"ENVMAP_MODE_REFRACTION"};function I_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[Oa]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};function D_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":L_[i.combine]||"ENVMAP_BLENDING_NONE"}function N_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=C_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=I_(t),h=D_(t),f=v_(t),d=E_(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(uo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(x=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?ct.tonemapping_pars_fragment:"",t.toneMapping!==hi?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,x_("linearToOutputTexel",t.outputColorSpace),M_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=Lu(o),o=P0(o,t),o=I0(o,t),a=Lu(a),a=P0(a,t),a=I0(a,t),o=L0(o),a=L0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,v=g+m+a,M=R0(s,s.VERTEX_SHADER,y),S=R0(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(S)||"",w=C.trim(),P=I.trim(),N=A.trim(),U=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,S);else{let H=C0(s,M,"vertex"),F=C0(s,S,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+w+`
`+H+`
`+F)}else w!==""?Ke("WebGLProgram: Program Info Log:",w):(P===""||N==="")&&(B=!1);B&&(T.diagnostics={runnable:U,programLog:w,vertexShader:{log:P,prefix:x},fragmentShader:{log:N,prefix:m}})}s.deleteShader(M),s.deleteShader(S),_=new er(s,p),b=b_(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,f_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var H_=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}};function U_(i){return i===zi||i===oo||i===ao}function B_(i,e,t,n,s,r){let o=new Cr,a=new Du,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,R,T,C,I){let A=T.fog,w=C.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||P,N),B=f[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let F=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,k=F!==void 0?F.length:0,j=0;w.morphAttributes.position!==void 0&&(j=1),w.morphAttributes.normal!==void 0&&(j=2),w.morphAttributes.color!==void 0&&(j=3);let re,q,ne,ae;if(B){let Pe=fi[B];re=Pe.vertexShader,q=Pe.fragmentShader}else{re=_.vertexShader,q=_.fragmentShader;let Pe=a.getVertexShaderStage(_),Ut=a.getFragmentShaderStage(_);a.update(_,Pe,Ut),ne=Pe.id,ae=Ut.id}let fe=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),He=C.isInstancedMesh===!0,bt=C.isBatchedMesh===!0,$e=!!_.map,ft=!!_.matcap,mt=!!U,ue=mt&&U.isPMREMTexture===!0,Me=!!_.aoMap,xe=!!_.lightMap,Ne=!!_.bumpMap&&_.wireframe===!1,Re=!!_.normalMap,at=!!_.displacementMap,We=!!_.emissiveMap,gt=!!_.metalnessMap,xt=!!_.roughnessMap,Pt=_.anisotropy>0,X=_.clearcoat>0,an=_.diffuseRoughness>0,pt=_.dispersion>0,Gt=_.retroreflectivity>0,Se=_.iridescence>0,en=_.sheen>0,Ze=_.transmission>0,et=Pt&&!!_.anisotropyMap,z=X&&!!_.clearcoatMap,L=X&&!!_.clearcoatNormalMap,Z=X&&!!_.clearcoatRoughnessMap,de=an&&!!_.diffuseRoughnessMap,le=Se&&!!_.iridescenceMap,ye=Se&&!!_.iridescenceThicknessMap,Te=en&&!!_.sheenColorMap,ie=en&&!!_.sheenRoughnessMap,oe=!!_.specularMap,ve=!!_.specularColorMap,V=!!_.specularIntensityMap,ce=Ze&&!!_.transmissionMap,te=Ze&&!!_.thicknessMap,Ee=!!_.gradientMap,ge=!!_.alphaMap,_e=_.alphaTest>0,Xe=!!_.alphaHash,ht=!!_.extensions,pe=hi;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Ye=ue?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ut={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:q,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:bt,batchingColor:bt&&C._colorsTexture!==null,instancing:He,instancingColor:He&&C.instanceColor!==null,instancingMorph:He&&C.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$e,matcap:ft,envMap:mt,envMapMode:mt&&U.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ye.length-1:null,envMapSize:ue?Ye[0].width:null,aoMap:Me,lightMap:xe,bumpMap:Ne,normalMap:Re,displacementMap:at,emissiveMap:We,normalMapObjectSpace:Re&&_.normalMapType===Jd,normalMapTangentSpace:Re&&_.normalMapType===co,packedNormalMap:Re&&_.normalMapType===co&&U_(_.normalMap.format),metalnessMap:gt,roughnessMap:xt,anisotropy:Pt,anisotropyMap:et,clearcoat:X,clearcoatMap:z,clearcoatNormalMap:L,clearcoatRoughnessMap:Z,diffuseRoughness:an,diffuseRoughnessMap:de,dispersion:pt,retroreflection:Gt,iridescence:Se,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:en,sheenColorMap:Te,sheenRoughnessMap:ie,specularMap:oe,specularColorMap:ve,specularIntensityMap:V,transmission:Ze,transmissionMap:ce,thicknessMap:te,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===Ks&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:_e,alphaHash:Xe,combine:_.combine,mapUv:$e&&d(_.map.channel),aoMapUv:Me&&d(_.aoMap.channel),lightMapUv:xe&&d(_.lightMap.channel),bumpMapUv:Ne&&d(_.bumpMap.channel),normalMapUv:Re&&d(_.normalMap.channel),displacementMapUv:at&&d(_.displacementMap.channel),emissiveMapUv:We&&d(_.emissiveMap.channel),metalnessMapUv:gt&&d(_.metalnessMap.channel),roughnessMapUv:xt&&d(_.roughnessMap.channel),anisotropyMapUv:et&&d(_.anisotropyMap.channel),clearcoatMapUv:z&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:L&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(_.sheenRoughnessMap.channel),specularMapUv:oe&&d(_.specularMap.channel),specularColorMapUv:ve&&d(_.specularColorMap.channel),specularIntensityMapUv:V&&d(_.specularIntensityMap.channel),transmissionMapUv:ce&&d(_.transmissionMap.channel),thicknessMapUv:te&&d(_.thicknessMap.channel),alphaMapUv:ge&&d(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Re||Pt),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!w.attributes.uv&&($e||ge),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&Re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:$e&&_.map.isVideoTexture===!0&&Mt.getTransfer(_.map.colorSpace)===Nt,decodeVideoTextureEmissive:We&&_.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(_.emissiveMap.colorSpace)===Nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ht&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&_.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=f[_.type],R;if(b){let T=fi[b];R=p0.clone(T.uniforms)}else R=_.uniforms;return R}function v(_,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new N_(i,b,_,s),c.push(R),u.set(b,R)),R}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:E}}function F_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function N0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function H0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(f,d,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||O_),n.length>1&&n.sort(d||N0),s.length>1&&s.sort(d||N0)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function z_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new H0,i.set(n,[o])):s>=r.length?(o=new H0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new ee};break;case"SpotLight":t={position:new G,direction:new G,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var V_=0;function W_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function X_(i){let e=new G_,t=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,M=0,S=0,E=0,_=0,b=0,R=0,T=0;c.sort(W_);for(let I=0,A=c.length;I<A;I++){let w=c[I],P=w.color,N=w.intensity,U=w.distance,B=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===zi?B=w.shadow.map.texture:B=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=P.r*N,h+=P.g*N,f+=P.b*N;else if(w.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(w.sh.coefficients[H],N);T++}else if(w.isSunLight){let H=e.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,k=t.get(w);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=k,n.sunShadowMap[p]=B;let j=F.getViewportCount();for(let re=0;re<j;re++)n.sunShadowMatrix[x+re]=F.getMatrix(re),n.sunShadowCascade[x+re]=F._cascadeData[re];x+=j,p++}n.sun[d]=H,d++}else if(w.isDirectionalLight){let H=e.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,k=t.get(w);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=w.shadow.matrix,S++}n.directional[m]=H,m++}else if(w.isSpotLight){let H=e.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(P).multiplyScalar(N),H.distance=U,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,n.spot[y]=H;let F=w.shadow;if(w.map&&(n.spotLightMap[b]=w.map,b++,F.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[y]=F.matrix,w.castShadow){let k=t.get(w);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=B,_++}y++}else if(w.isRectAreaLight){let H=e.get(w);H.color.copy(P).multiplyScalar(N),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),n.rectArea[v]=H,v++}else if(w.isPointLight){let H=e.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){let F=w.shadow,k=t.get(w);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=H,g++}else if(w.isHemisphereLight){let H=e.get(w);H.skyColor.copy(w.color).multiplyScalar(N),H.groundColor.copy(w.groundColor).multiplyScalar(N),n.hemi[M]=H,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==v||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=v,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=T,n.version=V_++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function U0(i){let e=new X_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function q_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new U0(i),e.set(s,[a])):r>=o.length?(a=new U0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`,J_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],$_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],B0=new tt,lo=new G,Au=new G;function K_(i,e,t){let n=new Hi,s=new se,r=new se,o=new Xt,a=new Ta,l=new wa,c={},u=t.maxTextureSize,h={[ui]:Mn,[Mn]:ui,[Ft]:Ft},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new O(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let g=this.type;this.render=function(E,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===wd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ls),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=g!==this.type;A&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(P=>P.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,P=E.length;w<P;w++){let N=E[w],U=N.shadow;if(U===void 0){Ke("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let B=U.getFrameExtents();s.multiply(B),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,U.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||A===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===$s){if(N.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Un(s.x,s.y,{format:zi,type:ri,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new bi(s.x,s.y,Zn),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Ei,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=gn,U.map.depthTexture.magFilter=gn}else N.isPointLight?(U.map=new ho(s.x),U.map.depthTexture=new Ur(s.x,si)):(U.map=new Un(s.x,s.y),U.map.depthTexture=new bi(s.x,s.y,si)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Ei,this.type===jr?(U.map.depthTexture.compareFunction=H?lu:cu,U.map.depthTexture.minFilter=Cn,U.map.depthTexture.magFilter=Cn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=gn,U.map.depthTexture.magFilter=gn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let F=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,b);let k=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let j=0;j<F;j++){let re=U.getCamera(j);if(N.isPointLight){let q=U.camera,ne=U.matrix,ae=N.distance||q.far;ae!==q.far&&(q.far=ae,q.updateProjectionMatrix()),lo.setFromMatrixPosition(N.matrixWorld),q.position.copy(lo),Au.copy(q.position),Au.add(J_[j]),q.up.copy($_[j]),q.lookAt(Au),q.updateMatrixWorld(),ne.makeTranslation(-lo.x,-lo.y,-lo.z),B0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(B0,q.coordinateSystem,q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,j),i.clear();else{j===0&&(i.setRenderTarget(U.map),i.clear());let q=U.getViewport(j);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(o)}n=U.getFrustum(j),M(_,b,re,N,k,this.type)}U.isPointLightShadow!==!0&&this.type===$s&&y(U,b),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,C)};function y(E,_){let b=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Un(s.x,s.y,{format:zi,type:ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function v(E,_,b,R){let T=null,C=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=T.uuid,A=_.uuid,w=c[I];w===void 0&&(w={},c[I]=w);let P=w[A];P===void 0&&(P=T.clone(),w[A]=P,_.addEventListener("dispose",S)),T=P}if(T.visible=_.visible,T.wireframe=_.wireframe,R===$s?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:h[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=b}return T}function M(E,_,b,R,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===$s)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let w=e.update(E),P=E.material;if(Array.isArray(P)){let N=w.groups;for(let U=0,B=N.length;U<B;U++){let H=N[U],F=P[H.materialIndex];if(F&&F.visible){let k=v(E,F,R,C);E.onBeforeShadow(i,E,_,b,w,k,H),i.renderBufferDirect(b,null,w,k,E,H),E.onAfterShadow(i,E,_,b,w,k,H)}}}else if(P.visible){let N=v(E,P,R,C);E.onBeforeShadow(i,E,_,b,w,N,null),i.renderBufferDirect(b,null,w,N,E,null),E.onAfterShadow(i,E,_,b,w,N,null)}}let A=E.children;for(let w=0,P=A.length;w<P;w++)M(A[w],_,b,R,T,C)}function S(E){E.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function j_(i,e){function t(){let V=!1,ce=new Xt,te=null,Ee=new Xt(0,0,0,0);return{setMask:function(ge){te!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){V=ge},setClear:function(ge,_e,Xe,ht,pe){pe===!0&&(ge*=ht,_e*=ht,Xe*=ht),ce.set(ge,_e,Xe,ht),Ee.equals(ce)===!1&&(i.clearColor(ge,_e,Xe,ht),Ee.copy(ce))},reset:function(){V=!1,te=null,Ee.set(-1,0,0,0)}}}function n(){let V=!1,ce=!1,te=null,Ee=null,ge=null;return{setReversed:function(_e){if(ce!==_e){let Xe=e.get("EXT_clip_control");_e?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ce=_e;let ht=ge;ge=null,this.setClear(ht)}},getReversed:function(){return ce},setTest:function(_e){_e?he(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(_e){te!==_e&&!V&&(i.depthMask(_e),te=_e)},setFunc:function(_e){if(ce&&(_e=o0[_e]),Ee!==_e){switch(_e){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=_e}},setLocked:function(_e){V=_e},setClear:function(_e){ge!==_e&&(ge=_e,ce&&(_e=1-_e),i.clearDepth(_e))},reset:function(){V=!1,te=null,Ee=null,ge=null,ce=!1}}}function s(){let V=!1,ce=null,te=null,Ee=null,ge=null,_e=null,Xe=null,ht=null,pe=null;return{setTest:function(Ye){V||(Ye?he(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Ye){ce!==Ye&&!V&&(i.stencilMask(Ye),ce=Ye)},setFunc:function(Ye,ut,Pe){(te!==Ye||Ee!==ut||ge!==Pe)&&(i.stencilFunc(Ye,ut,Pe),te=Ye,Ee=ut,ge=Pe)},setOp:function(Ye,ut,Pe){(_e!==Ye||Xe!==ut||ht!==Pe)&&(i.stencilOp(Ye,ut,Pe),_e=Ye,Xe=ut,ht=Pe)},setLocked:function(Ye){V=Ye},setClear:function(Ye){pe!==Ye&&(i.clearStencil(Ye),pe=Ye)},reset:function(){V=!1,ce=null,te=null,Ee=null,ge=null,_e=null,Xe=null,ht=null,pe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,S=null,E=null,_=null,b=new ee(0,0,0),R=0,T=!1,C=null,I=null,A=null,w=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,B=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=B>=2);let F=null,k={},j=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),q=new Xt().fromArray(j),ne=new Xt().fromArray(re);function ae(V,ce,te,Ee){let ge=new Uint8Array(4),_e=i.createTexture();i.bindTexture(V,_e),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<te;Xe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ce+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return _e}let fe={};fe[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(zs),Ne(!1),Re(Wl),he(i.CULL_FACE),Me(ls);function he(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function He(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function bt(V,ce){return f[V]!==ce?(i.bindFramebuffer(V,ce),f[V]=ce,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ce),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function $e(V,ce){let te=p,Ee=!1;if(V){te=d.get(ce),te===void 0&&(te=[],d.set(ce,te));let ge=V.textures;if(te.length!==ge.length||te[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Xe=ge.length;_e<Xe;_e++)te[_e]=i.COLOR_ATTACHMENT0+_e;te.length=ge.length,Ee=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(te)}function ft(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let mt={[us]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};mt[Pd]=i.MIN,mt[Id]=i.MAX;let ue={[Ld]:i.ZERO,[Dd]:i.ONE,[Nd]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[zd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(V,ce,te,Ee,ge,_e,Xe,ht,pe,Ye){if(V===ls){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),V!==Rd){if(V!==g||Ye!==T){if((y!==us||S!==us)&&(i.blendEquation(i.FUNC_ADD),y=us,S=us),Ye)switch(V){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",V);break}else switch(V){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",V);break}v=null,M=null,E=null,_=null,b.set(0,0,0),R=0,g=V,T=Ye}return}ge=ge||ce,_e=_e||te,Xe=Xe||Ee,(ce!==y||ge!==S)&&(i.blendEquationSeparate(mt[ce],mt[ge]),y=ce,S=ge),(te!==v||Ee!==M||_e!==E||Xe!==_)&&(i.blendFuncSeparate(ue[te],ue[Ee],ue[_e],ue[Xe]),v=te,M=Ee,E=_e,_=Xe),(ht.equals(b)===!1||pe!==R)&&(i.blendColor(ht.r,ht.g,ht.b,pe),b.copy(ht),R=pe),g=V,T=!1}function xe(V,ce){V.side===Ft?He(i.CULL_FACE):he(i.CULL_FACE);let te=V.side===Mn;ce&&(te=!te),Ne(te),V.blending===Ks&&V.transparent===!1?Me(ls):Me(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ee=V.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),We(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(V){C!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),C=V)}function Re(V){V!==Sd?(he(i.CULL_FACE),V!==I&&(V===Wl?i.cullFace(i.BACK):V===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),I=V}function at(V){V!==A&&(U&&i.lineWidth(V),A=V)}function We(V,ce,te){V?(he(i.POLYGON_OFFSET_FILL),(w!==ce||P!==te)&&(w=ce,P=te,o.getReversed()&&(ce=-ce,te=-te),i.polygonOffset(ce,te))):He(i.POLYGON_OFFSET_FILL)}function gt(V){V?he(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function xt(V){V===void 0&&(V=i.TEXTURE0+N-1),F!==V&&(i.activeTexture(V),F=V)}function Pt(V,ce,te){te===void 0&&(F===null?te=i.TEXTURE0+N-1:te=F);let Ee=k[te];Ee===void 0&&(Ee={type:void 0,texture:void 0},k[te]=Ee),(Ee.type!==V||Ee.texture!==ce)&&(F!==te&&(i.activeTexture(te),F=te),i.bindTexture(V,ce||fe[V]),Ee.type=V,Ee.texture=ce)}function X(){let V=k[F];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function Se(){try{i.texSubImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function en(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function et(){try{i.texStorage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function z(){try{i.texStorage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function L(){try{i.texImage2D(...arguments)}catch(V){Qe("WebGLState:",V)}}function Z(){try{i.texImage3D(...arguments)}catch(V){Qe("WebGLState:",V)}}function de(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function le(V,ce){h[V]!==ce&&(i.pixelStorei(V,ce),h[V]=ce)}function ye(V){q.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),q.copy(V))}function Te(V){ne.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ne.copy(V))}function ie(V,ce){let te=c.get(ce);te===void 0&&(te=new WeakMap,c.set(ce,te));let Ee=te.get(V);Ee===void 0&&(Ee=i.getUniformBlockIndex(ce,V.name),i.uniformBlockBinding(ce,Ee,Ee),te.set(V,Ee))}function oe(V,ce,te){let ge=c.get(ce).get(V);l[ge]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,te),l[ge]=te)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},F=null,k={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,v=null,M=null,S=null,E=null,_=null,b=new ee(0,0,0),R=0,T=!1,C=null,I=null,A=null,w=null,P=null,q.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:He,bindFramebuffer:bt,drawBuffers:$e,useProgram:ft,setBlending:Me,setMaterial:xe,setFlipSided:Ne,setCullFace:Re,setLineWidth:at,setPolygonOffset:We,setScissorTest:gt,activeTexture:xt,bindTexture:Pt,unbindTexture:X,compressedTexImage2D:an,compressedTexImage3D:pt,texImage2D:L,texImage3D:Z,pixelStorei:le,getParameter:de,updateUBOMapping:ie,uniformBlockBinding:oe,texStorage2D:et,texStorage3D:z,texSubImage2D:Gt,texSubImage3D:Se,compressedTexSubImage2D:en,compressedTexSubImage3D:Ze,scissor:ye,viewport:Te,reset:ve}}function Q_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(z=>p.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,L){return m?new OffscreenCanvas(z,L):Rr("canvas")}function y(z,L,Z){let de=1,le=et(z);if((le.width>Z||le.height>Z)&&(de=Z/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ye=Math.floor(de*le.width),Te=Math.floor(de*le.height);f===void 0&&(f=g(ye,Te));let ie=L?g(ye,Te):f;return ie.width=ye,ie.height=Te,ie.getContext("2d").drawImage(z,0,0,ye,Te),Ke("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+Te+")."),ie}else return"data"in z&&Ke("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),z;return z}function v(z){return z.generateMipmaps}function M(z){i.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(z,L,Z,de,le,ye=!1){if(z!==null){if(i[z]!==void 0)return i[z];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=L;if(L===i.RED&&(Z===i.FLOAT&&(ie=i.R32F),Z===i.HALF_FLOAT&&(ie=i.R16F),Z===i.UNSIGNED_BYTE&&(ie=i.R8),Z===i.UNSIGNED_SHORT&&Te&&(ie=Te.R16_EXT),Z===i.SHORT&&Te&&(ie=Te.R16_SNORM_EXT)),L===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.R8UI),Z===i.UNSIGNED_SHORT&&(ie=i.R16UI),Z===i.UNSIGNED_INT&&(ie=i.R32UI),Z===i.BYTE&&(ie=i.R8I),Z===i.SHORT&&(ie=i.R16I),Z===i.INT&&(ie=i.R32I)),L===i.RG&&(Z===i.FLOAT&&(ie=i.RG32F),Z===i.HALF_FLOAT&&(ie=i.RG16F),Z===i.UNSIGNED_BYTE&&(ie=i.RG8),Z===i.UNSIGNED_SHORT&&Te&&(ie=Te.RG16_EXT),Z===i.SHORT&&Te&&(ie=Te.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Z===i.UNSIGNED_INT&&(ie=i.RG32UI),Z===i.BYTE&&(ie=i.RG8I),Z===i.SHORT&&(ie=i.RG16I),Z===i.INT&&(ie=i.RG32I)),L===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Z===i.UNSIGNED_INT&&(ie=i.RGB32UI),Z===i.BYTE&&(ie=i.RGB8I),Z===i.SHORT&&(ie=i.RGB16I),Z===i.INT&&(ie=i.RGB32I)),L===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Z===i.BYTE&&(ie=i.RGBA8I),Z===i.SHORT&&(ie=i.RGBA16I),Z===i.INT&&(ie=i.RGBA32I)),L===i.RGB&&(Z===i.UNSIGNED_SHORT&&Te&&(ie=Te.RGB16_EXT),Z===i.SHORT&&Te&&(ie=Te.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),L===i.RGBA){let oe=ye?wr:Mt.getTransfer(le);Z===i.FLOAT&&(ie=i.RGBA32F),Z===i.HALF_FLOAT&&(ie=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ie=oe===Nt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Te&&(ie=Te.RGBA16_EXT),Z===i.SHORT&&Te&&(ie=Te.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(z,L){let Z;return z?L===null||L===si||L===ds?Z=i.DEPTH24_STENCIL8:L===Zn?Z=i.DEPTH32F_STENCIL8:L===Qs&&(Z=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===si||L===ds?Z=i.DEPTH_COMPONENT24:L===Zn?Z=i.DEPTH_COMPONENT32F:L===Qs&&(Z=i.DEPTH_COMPONENT16),Z}function b(z,L){return v(z)===!0||z.isFramebufferTexture&&z.minFilter!==gn&&z.minFilter!==Cn?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function R(z){let L=new WeakRef(z);n.get(z).__ref=L,p.add(L),x.register(z,L,L)}function T(z){let L=n.get(z).__ref;L!==void 0&&(p.delete(L),x.unregister(L))}function C(z){A(z.target)}function I(z){w(z.target)}function A(z){z.removeEventListener("dispose",C),T(z),N(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&h.delete(z)}function w(z){z.removeEventListener("dispose",I),T(z),B(z)}function P(){for(let z of p){let L=z.deref();L!==void 0&&(L.isRenderTarget===!0?w(L):A(L))}p.clear(),h.clear()}function N(z){let L=n.get(z);if(L.__webglInit===void 0)return;let Z=z.source,de=d.get(Z);if(de){let le=de[L.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(z),Object.keys(de).length===0&&d.delete(Z)}n.remove(z)}function U(z){let L=n.get(z);i.deleteTexture(L.__webglTexture);let Z=z.source,de=d.get(Z);delete de[L.__cacheKey],o.memory.textures--}function B(z){let L=n.get(z);L.__depthDisposeCallback&&L.__depthDisposeCallback();let Z=z.depthTexture;if(Z&&Z.renderTarget===z&&A(Z),z.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(L.__webglFramebuffer[le]))for(let ye=0;ye<L.__webglFramebuffer[le].length;ye++)i.deleteFramebuffer(L.__webglFramebuffer[le][ye]);else i.deleteFramebuffer(L.__webglFramebuffer[le]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[le])}else{if(Array.isArray(L.__webglFramebuffer))for(let le=0;le<L.__webglFramebuffer.length;le++)i.deleteFramebuffer(L.__webglFramebuffer[le]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let le=0;le<L.__webglColorRenderbuffer.length;le++)L.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[le]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let de=z.textures;for(let le=0,ye=de.length;le<ye;le++){let Te=n.get(de[le]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(de[le])}n.remove(z)}let H=0;function F(){H=0}function k(){return H}function j(z){H=z}function re(){let z=H;return z>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,z}function q(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.mipmapsAutoUpdate),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function ne(z,L){let Z=n.get(z);if(z.isVideoTexture&&en(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Z.__version!==z.version){let de=z.image;if(de===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(Z,z,L);return}}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+L)}function ae(z,L){let Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){xe(Z,z,L);return}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+L)}function fe(z,L){let Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){xe(Z,z,L);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+L)}function he(z,L){let Z=n.get(z);if(z.version>0&&Z.__version!==z.version){Ne(Z,z,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+L)}let He={[Wn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},bt={[gn]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},$e={[Kd]:i.NEVER,[uu]:i.ALWAYS,[jd]:i.LESS,[cu]:i.LEQUAL,[Qd]:i.EQUAL,[lu]:i.GEQUAL,[e0]:i.GREATER,[t0]:i.NOTEQUAL};function ft(z,L){if(L.type===Zn&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Cn||L.magFilter===ka||L.magFilter===to||L.magFilter===Si||L.minFilter===Cn||L.minFilter===ka||L.minFilter===to||L.minFilter===Si)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,He[L.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,He[L.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,He[L.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,bt[L.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,bt[L.minFilter]),L.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,$e[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===gn||L.minFilter!==to&&L.minFilter!==Si||L.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function mt(z,L){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",C),R(L));let de=L.source,le=d.get(de);le===void 0&&(le={},d.set(de,le));let ye=q(L);if(ye!==z.__cacheKey){le[ye]===void 0&&(le[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),le[ye].usedTimes++;let Te=le[z.__cacheKey];Te!==void 0&&(le[z.__cacheKey].usedTimes--,Te.usedTimes===0&&U(L)),z.__cacheKey=ye,z.__webglTexture=le[ye].texture}return Z}function ue(z,L,Z){return Math.floor(Math.floor(z/Z)/L)}function Me(z,L,Z,de){let ye=z.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,Z,de,L.data);else{ye.sort((V,ce)=>V.start-ce.start);let Te=0;for(let V=1;V<ye.length;V++){let ce=ye[Te],te=ye[V],Ee=ce.start+ce.count,ge=ue(te.start,L.width,4),_e=ue(ce.start,L.width,4);te.start<=Ee+1&&ge===_e&&ue(te.start+te.count-1,L.width,4)===ge?ce.count=Math.max(ce.count,te.start+te.count-ce.start):(++Te,ye[Te]=te)}ye.length=Te+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let V=0,ce=ye.length;V<ce;V++){let te=ye[V],Ee=Math.floor(te.start/4),ge=Math.ceil(te.count/4),_e=Ee%L.width,Xe=Math.floor(Ee/L.width),ht=ge,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,_e,Xe,ht,pe,Z,de,L.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function xe(z,L,Z){let de=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(de=i.TEXTURE_3D);let le=mt(z,L),ye=L.source;t.bindTexture(de,z.__webglTexture,i.TEXTURE0+Z);let Te=n.get(ye);if(ye.version!==Te.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let pe=Mt.getPrimaries(Mt.workingColorSpace),Ye=L.colorSpace===Jn?null:Mt.getPrimaries(L.colorSpace),ut=L.colorSpace===Jn||pe===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let oe=y(L.image,!1,s.maxTextureSize);oe=Ze(L,oe);let ve=r.convert(L.format,L.colorSpace),V=r.convert(L.type),ce=E(L.internalFormat,ve,V,L.normalized,L.colorSpace,L.isVideoTexture);ft(de,L);let te,Ee=L.mipmaps,ge=L.isVideoTexture!==!0,_e=Te.__version===void 0||le===!0,Xe=ye.dataReady,ht=b(L,oe);if(L.isDepthTexture)ce=_(L.format===Ti,L.type),_e&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ce,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,ce,oe.width,oe.height,0,ve,V,null));else if(L.isDataTexture)if(Ee.length>0){ge&&_e&&t.texStorage2D(i.TEXTURE_2D,ht,ce,Ee[0].width,Ee[0].height);for(let pe=0,Ye=Ee.length;pe<Ye;pe++)te=Ee[pe],ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,ve,V,te.data):t.texImage2D(i.TEXTURE_2D,pe,ce,te.width,te.height,0,ve,V,te.data);L.generateMipmaps=!1}else ge?(_e&&t.texStorage2D(i.TEXTURE_2D,ht,ce,oe.width,oe.height),Xe&&Me(L,oe,ve,V)):t.texImage2D(i.TEXTURE_2D,0,ce,oe.width,oe.height,0,ve,V,oe.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ge&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ce,Ee[0].width,Ee[0].height,oe.depth);for(let pe=0,Ye=Ee.length;pe<Ye;pe++)if(te=Ee[pe],L.format!==oi)if(ve!==null)if(ge){if(Xe)if(L.layerUpdates.size>0){let ut=vu(te.width,te.height,L.format,L.type);for(let Pe of L.layerUpdates){let Ut=te.data.subarray(Pe*ut/te.data.BYTES_PER_ELEMENT,(Pe+1)*ut/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Pe,te.width,te.height,1,ve,Ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,oe.depth,ve,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ce,te.width,te.height,oe.depth,0,te.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,oe.depth,ve,V,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ce,te.width,te.height,oe.depth,0,ve,V,te.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{ge&&_e&&t.texStorage2D(i.TEXTURE_2D,ht,ce,Ee[0].width,Ee[0].height);for(let pe=0,Ye=Ee.length;pe<Ye;pe++)te=Ee[pe],L.format!==oi?ve!==null?ge?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ce,te.width,te.height,0,te.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,ve,V,te.data):t.texImage2D(i.TEXTURE_2D,pe,ce,te.width,te.height,0,ve,V,te.data)}else if(L.isDataArrayTexture)if(ge){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ce,oe.width,oe.height,oe.depth),Xe)if(L.layerUpdates.size>0){let pe=vu(oe.width,oe.height,L.format,L.type);for(let Ye of L.layerUpdates){let ut=oe.data.subarray(Ye*pe/oe.data.BYTES_PER_ELEMENT,(Ye+1)*pe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,oe.width,oe.height,1,ve,V,ut)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,V,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,oe.width,oe.height,oe.depth,0,ve,V,oe.data);else if(L.isData3DTexture)ge?(_e&&t.texStorage3D(i.TEXTURE_3D,ht,ce,oe.width,oe.height,oe.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,V,oe.data)):t.texImage3D(i.TEXTURE_3D,0,ce,oe.width,oe.height,oe.depth,0,ve,V,oe.data);else if(L.isFramebufferTexture){if(_e)if(ge)t.texStorage2D(i.TEXTURE_2D,ht,ce,oe.width,oe.height);else{let pe=oe.width,Ye=oe.height;for(let ut=0;ut<ht;ut++)t.texImage2D(i.TEXTURE_2D,ut,ce,pe,Ye,0,ve,V,null),pe>>=1,Ye>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),oe.parentNode!==pe){pe.appendChild(oe),h.add(L),pe.onpaint=Ye=>{let ut=Ye.changedElements;for(let Pe of h)ut.includes(Pe.image)&&(Pe.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let ut=i.RGBA,Pe=i.RGBA,Ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,Pe,Ut,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ge&&_e){let pe=et(Ee[0]);t.texStorage2D(i.TEXTURE_2D,ht,ce,pe.width,pe.height)}for(let pe=0,Ye=Ee.length;pe<Ye;pe++)te=Ee[pe],ge?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ve,V,te):t.texImage2D(i.TEXTURE_2D,pe,ce,ve,V,te);L.generateMipmaps=!1}else if(ge){if(_e){let pe=et(oe);t.texStorage2D(i.TEXTURE_2D,ht,ce,pe.width,pe.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,V,oe)}else t.texImage2D(i.TEXTURE_2D,0,ce,ve,V,oe);v(L)&&L.mipmapsAutoUpdate===!0&&M(de),Te.__version=ye.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function Ne(z,L,Z){if(L.image.length!==6)return;let de=mt(z,L),le=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+Z);let ye=n.get(le);if(le.version!==ye.__version||de===!0){t.activeTexture(i.TEXTURE0+Z);let Te=Mt.getPrimaries(Mt.workingColorSpace),ie=L.colorSpace===Jn?null:Mt.getPrimaries(L.colorSpace),oe=L.colorSpace===Jn||Te===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ve=L.isCompressedTexture||L.image[0].isCompressedTexture,V=L.image[0]&&L.image[0].isDataTexture,ce=[];for(let Pe=0;Pe<6;Pe++)!ve&&!V?ce[Pe]=y(L.image[Pe],!0,s.maxCubemapSize):ce[Pe]=V?L.image[Pe].image:L.image[Pe],ce[Pe]=Ze(L,ce[Pe]);let te=ce[0],Ee=r.convert(L.format,L.colorSpace),ge=r.convert(L.type),_e=E(L.internalFormat,Ee,ge,L.normalized,L.colorSpace),Xe=L.isVideoTexture!==!0,ht=ye.__version===void 0||de===!0,pe=le.dataReady,Ye=b(L,te);ft(i.TEXTURE_CUBE_MAP,L);let ut;if(L.isDepthTexture){if(_e=_(L.format===Ti,L.type),ht)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,te.width,te.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,_e,te.width,te.height,0,Ee,ge,null)}else if(ve){Xe&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,te.width,te.height);for(let Pe=0;Pe<6;Pe++){ut=ce[Pe].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){let fn=ut[Ut];L.format!==oi?Ee!==null?Xe?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut,0,0,fn.width,fn.height,Ee,fn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut,_e,fn.width,fn.height,0,fn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut,0,0,fn.width,fn.height,Ee,ge,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut,_e,fn.width,fn.height,0,Ee,ge,fn.data)}}}else{if(ut=L.mipmaps,Xe&&ht){ut.length>0&&Ye++;let Pe=et(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(V){Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ce[Pe].width,ce[Pe].height,Ee,ge,ce[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,_e,ce[Pe].width,ce[Pe].height,0,Ee,ge,ce[Pe].data);for(let Ut=0;Ut<ut.length;Ut++){let wi=ut[Ut].image[Pe].image;Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut+1,0,0,wi.width,wi.height,Ee,ge,wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut+1,_e,wi.width,wi.height,0,Ee,ge,wi.data)}}else{Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ee,ge,ce[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,_e,Ee,ge,ce[Pe]);for(let Ut=0;Ut<ut.length;Ut++){let fn=ut[Ut];Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut+1,0,0,Ee,ge,fn.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ut+1,_e,Ee,ge,fn.image[Pe])}}}v(L)&&L.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=le.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function Re(z,L,Z,de,le,ye){let Te=r.convert(Z.format,Z.colorSpace),ie=r.convert(Z.type),oe=E(Z.internalFormat,Te,ie,Z.normalized,Z.colorSpace),ve=n.get(L),V=n.get(Z);if(V.__renderTarget=L,!ve.__hasExternalTextures){let ce=Math.max(1,L.width>>ye),te=Math.max(1,L.height>>ye);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,oe,ce,te,L.depth,0,Te,ie,null):t.texImage2D(le,ye,oe,ce,te,0,Te,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Se(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,le,V.__webglTexture,0,Gt(L)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,le,V.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(z,L,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,z),L.depthBuffer){let de=L.depthTexture,le=de&&de.isDepthTexture?de.type:null,ye=_(L.stencilBuffer,le),Te=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(L),ye,L.width,L.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(L),ye,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ye,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,z)}else{let de=L.textures;for(let le=0;le<de.length;le++){let ye=de[le],Te=r.convert(ye.format,ye.colorSpace),ie=r.convert(ye.type),oe=E(ye.internalFormat,Te,ie,ye.normalized,ye.colorSpace);Se(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(L),oe,L.width,L.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(L),oe,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,oe,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(z,L,Z){let de=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(L.depthTexture);le.__renderTarget=L;let ye=de?L.depthTexture.image[0]:L.depthTexture.image;(!le.__webglTexture||ye.width!==L.width||ye.height!==L.height)&&(ye.width=L.width,ye.height=L.height,L.depthTexture.needsUpdate=!0),de?he(L.depthTexture,0):ne(L.depthTexture,0);let Te=le.__webglTexture,ie=Gt(L),oe=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ve=L.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Ei)Se(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,oe,Te,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,oe,Te,0);else if(L.depthTexture.format===Ti)Se(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,oe,Te,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,oe,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(z){let L=n.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let de=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),de){let le=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),L.__depthDisposeCallback=le}L.__boundDepthTexture=de}if(z.depthTexture&&!L.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)We(L.__webglFramebuffer[de],z,de);else z.texture.mipmaps.length>0?We(L.__webglFramebuffer[0],z,0):We(L.__webglFramebuffer,z,0);else if(Z){L.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[de]),L.__webglDepthbuffer[de]===void 0)L.__webglDepthbuffer[de]=i.createRenderbuffer(),at(L.__webglDepthbuffer[de],z,!1);else{let le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=L.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),at(L.__webglDepthbuffer,z,!1);else{let le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(z,L,Z){let de=n.get(z);L!==void 0&&Re(de.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&gt(z)}function Pt(z){let L=z.texture,Z=n.get(z),de=n.get(L);z.addEventListener("dispose",I),R(z);let le=z.textures,ye=z.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=L.version,o.memory.textures++),ye){Z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(L.mipmaps.length>0){Z.__webglFramebuffer[ie]=[];for(let oe=0;oe<L.mipmaps.length;oe++)Z.__webglFramebuffer[ie][oe]=i.createFramebuffer()}else Z.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(L.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ie=0;ie<L.mipmaps.length;ie++)Z.__webglFramebuffer[ie]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ie=0,oe=le.length;ie<oe;ie++){let ve=n.get(le[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Se(z)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){let oe=le[ie];Z.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ie]);let ve=r.convert(oe.format,oe.colorSpace),V=r.convert(oe.type),ce=E(oe.internalFormat,ve,V,oe.normalized,oe.colorSpace,z.isXRRenderTarget===!0),te=Gt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ce,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),at(Z.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),ft(i.TEXTURE_CUBE_MAP,L);for(let ie=0;ie<6;ie++)if(L.mipmaps.length>0)for(let oe=0;oe<L.mipmaps.length;oe++)Re(Z.__webglFramebuffer[ie][oe],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,oe);else Re(Z.__webglFramebuffer[ie],z,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);v(L)?M(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ie=0,oe=le.length;ie<oe;ie++){let ve=le[ie],V=n.get(ve),ce=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ce=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,V.__webglTexture),ft(ce,ve),Re(Z.__webglFramebuffer,z,ve,i.COLOR_ATTACHMENT0+ie,ce,0),v(ve)&&M(ce)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ie=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,de.__webglTexture),ft(ie,L),L.mipmaps.length>0)for(let oe=0;oe<L.mipmaps.length;oe++)Re(Z.__webglFramebuffer[oe],z,L,i.COLOR_ATTACHMENT0,ie,oe);else Re(Z.__webglFramebuffer,z,L,i.COLOR_ATTACHMENT0,ie,0);v(L)?M(ie):L.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&gt(z)}function X(z){let L=z.textures;for(let Z=0,de=L.length;Z<de;Z++){let le=L[Z];if(v(le)&&le.mipmapsAutoUpdate===!0){let ye=S(z),Te=n.get(le).__webglTexture;t.bindTexture(ye,Te),M(ye),t.unbindTexture()}}}let an=[];function pt(z){if(z.samples>0){if(Se(z)===!1){let L=z.textures,Z=z.width,de=z.height,le=i.COLOR_BUFFER_BIT,ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(z),ie=L.length>1;if(ie)for(let ve=0;ve<L.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<L.length;ve++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let V=n.get(L[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,Z,de,0,0,Z,de,le,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+ve),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&an.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<L.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let V=n.get(L[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let L=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Gt(z){return Math.min(s.maxSamples,z.samples)}function Se(z){let L=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function en(z){let L=o.render.frame;u.get(z)!==L&&(u.set(z,L),z.update())}function Ze(z,L){let Z=z.colorSpace,de=z.format,le=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==Tr&&Z!==Jn&&(Mt.getTransfer(Z)===Nt?(de!==oi||le!==Ln)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",Z)),L}function et(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=F,this.getTextureUnits=k,this.setTextureUnits=j,this.setTexture2D=ne,this.setTexture2DArray=ae,this.setTexture3D=fe,this.setTextureCube=he,this.rebindTextures=xt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Se,this.dispose=P}function eM(i,e){function t(n,s=Jn){let r,o=Mt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===au)return i.RGB;if(n===oi)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===oo||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===vc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Sc||n===ao||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Hu,g={},y=t.getContextAttributes(),v=null,M=null,S=[],E=[],_=new se,b=null,R=null,T=new yn;T.viewport=new Xt;let C=new yn;C.viewport=new Xt;let I=[T,C],A=new Ba,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=S[q];return ne===void 0&&(ne=new Ws,S[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=S[q];return ne===void 0&&(ne=new Ws,S[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=S[q];return ne===void 0&&(ne=new Ws,S[q]=ne),ne.getHandSpace()};function N(q){let ne=E.indexOf(q.inputSource);if(ne===-1)return;let ae=S[ne];ae!==void 0&&(ae.update(q.inputSource,q.frame,c||o),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",B);for(let q=0;q<S.length;q++){let ne=E[q];ne!==null&&(E[q]=null,S[q].disconnect(ne))}w=null,P=null,m.reset();for(let q in g)delete g[q];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,M=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,fe=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Ti:Ei,fe=y.stencil?ds:si);let He={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Un(f.textureWidth,f.textureHeight,{format:oi,type:Ln,depthTexture:new bi(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Un(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(q){for(let ne=0;ne<q.removed.length;ne++){let ae=q.removed[ne],fe=E.indexOf(ae);fe>=0&&(E[fe]=null,S[fe].disconnect(ae))}for(let ne=0;ne<q.added.length;ne++){let ae=q.added[ne],fe=E.indexOf(ae);if(fe===-1){for(let He=0;He<S.length;He++)if(He>=E.length){E.push(ae),fe=He;break}else if(E[He]===null){E[He]=ae,fe=He;break}if(fe===-1)break}let he=S[fe];he&&he.connect(ae)}}function H(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ne=q.near,ae=q.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),A.near=C.near=T.near=ne,A.far=C.far=T.far=ae,(w!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),w=A.near,P=A.far),A.layers.mask=q.layers.mask|6,T.layers.mask=A.layers.mask&-5,C.layers.mask=A.layers.mask&-3;let fe=q.parent,he=A.cameras;H(A,fe);for(let He=0;He<he.length;He++)H(he[He],fe);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),F(q,A,fe)};function F(q,ne,ae){ae===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ns*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(q){return g[q]};let k=null;function j(q,ne){if(u=ne.getViewerPose(c||o),p=ne,u!==null){let ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let fe=!1;ae.length!==A.cameras.length&&(A.cameras.length=0,fe=!0);for(let $e=0;$e<ae.length;$e++){let ft=ae[$e],mt=null;if(d!==null)mt=d.getViewport(ft);else{let Me=h.getViewSubImage(f,ft);mt=Me.viewport,$e===0&&(e.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(M))}let ue=I[$e];ue===void 0&&(ue=new yn,ue.layers.enable($e),ue.viewport=new Xt,I[$e]=ue),ue.matrix.fromArray(ft.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ft.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(mt.x,mt.y,mt.width,mt.height),$e===0&&(A.matrix.copy(ue.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),fe===!0&&A.cameras.push(ue)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let $e=h.getDepthInformation(ae[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let $e=0;$e<ae.length;$e++){let ft=ae[$e].camera;if(ft){let mt=g[ft];mt||(mt=new Br,g[ft]=mt);let ue=h.getCameraImage(ft);mt.sourceTexture=ue}}}}for(let ae=0;ae<S.length;ae++){let fe=E[ae],he=S[ae];fe!==null&&he!==void 0&&he.update(fe,ne,c||o)}k&&k(q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let re=new F0;re.setAnimationLoop(j),this.setAnimationLoop=function(q){k=q},this.dispose=function(){}}},iM=new tt,Z0=new nt;Z0.set(-1,0,0,0,1,0,0,0,1);function sM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,yu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Z0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rM(i,e,t,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(y,S);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let v=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,_=M.length;E<_;E++){let b=M[E];if(Array.isArray(b))for(let R=0,T=b.length;R<T;R++)u(b[R],E,R,S);else u(b,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,M,S){if(f(y,v,M,S)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let T=_[R],C=x(T,!0);h(T,y.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function h(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function f(y,v,M,S){let E=y.value,_=v+"_"+M;if(Array.isArray(E)){S[_]===void 0&&(S[_]=[]);let b=S[_],R=!1;for(let T=0;T<E.length;T++)d(E[T],b,T)===!0&&(R=!0);return R}return d(E,S,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let S=v[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,S=16;for(let _=0,b=v.length;_<b;_++){let R=Array.isArray(v[_])?v[_]:[v[_]];for(let T=0,C=R.length;T<C;T++){let I=R[T],A=Array.isArray(I.value)?I.value:[I.value],w=Array.isArray(v[_])||Array.isArray(I.value),P=M;for(let U=0,B=A.length;U<B;U++){let H=A[U],F=x(H,w),k=M%S,j=k%F.boundary,re=k+j;M+=j,re!==0&&S-re<F.storage&&(M+=S-re),U===0&&(P=M),M+=F.storage}let N=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new N((M-P)/Float32Array.BYTES_PER_ELEMENT),I.__offset=P}}let E=M%S;return E>0&&(M+=S-E),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var oM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function aM(){return di===null&&(di=new Lr(oM,16,16,zi,ri),di.name="DFG_LUT",di.minFilter=Cn,di.magFilter=Cn,di.wrapS=ci,di.wrapT=ci,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Ac=class{constructor(e={}){let{canvas:t=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Ja,Za,Ya]),g=new Set([Ln,si,Qs,ds,Wa,Xa]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,E=null,_=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,I=null,A=null,w=null,P=null;this._outputColorSpace=Dt;let N=0,U=0,B=null,H=-1,F=null,k=new Xt,j=new Xt,re=null,q=new ee(0),ne=0,ae=t.width,fe=t.height,he=1,He=null,bt=null,$e=new Xt(0,0,ae,fe),ft=new Xt(0,0,ae,fe),mt=!1,ue=new Hi,Me=new ya,xe=!1,Ne=!1,Re=new tt,at=new G,We=new Xt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Pt(){return B===null?he:1}let X=n;function an(D,W){return t.getContext(D,W)}let pt,Gt,Se,en,Ze,et,z,L,Z,de,le,ye,Te,ie,oe,ve,V,ce,te,Ee,ge,_e,Xe;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),X===null){let W="webgl2";if(X=an(W,D),X===null)throw an(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(D){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Qe("WebGLRenderer: "+D.message),D}function ht(){pt=new yy(X),pt.init(),ge=new eM(X,pt),Gt=new ay(X,pt,e,ge),Se=new j_(X,pt),Gt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),A=X.createFramebuffer(),w=X.createFramebuffer(),P=X.createFramebuffer(),en=new vy(X),Ze=new F_,et=new Q_(X,pt,Se,Ze,Gt,ge,en),z=new xy(T),L=new bg(X),_e=new ry(X,L),Z=new _y(X,L,en,_e),de=new by(X,Z,L,_e,en),ce=new Ey(X,Gt,et),oe=new cy(Ze),le=new B_(T,z,pt,Gt,_e,oe),ye=new sM(T,Ze),Te=new z_,ie=new q_(pt),V=new sy(T,z,Se,de,p,l),ve=new K_(T,de,Gt),Xe=new rM(X,en,Gt,Se),te=new oy(X,pt,en),Ee=new My(X,pt,en),en.programs=le.programs,T.capabilities=Gt,T.extensions=pt,T.properties=Ze,T.renderLists=Te,T.shadowMap=ve,T.state=Se,T.info=en}x!==Ln&&(R=new Ty(x,t.width,t.height,a,s,r));let pe=new Uu(T,X);this.xr=pe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let D=pt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=pt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(D){D!==void 0&&(he=D,this.setSize(ae,fe,!1))},this.getSize=function(D){return D.set(ae,fe)},this.setSize=function(D,W,Q=!0){if(pe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=D,fe=W,t.width=Math.floor(D*he),t.height=Math.floor(W*he),Q===!0&&(t.style.width=D+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(ae*he,fe*he).floor()},this.setDrawingBufferSize=function(D,W,Q){ae=D,fe=W,he=Q,t.width=Math.floor(D*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(x===Ln){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(k)},this.getViewport=function(D){return D.copy($e)},this.setViewport=function(D,W,Q,Y){D.isVector4?$e.set(D.x,D.y,D.z,D.w):$e.set(D,W,Q,Y),Se.viewport(k.copy($e).multiplyScalar(Pt()).round())},this.getScissor=function(D){return D.copy(ft)},this.setScissor=function(D,W,Q,Y){D.isVector4?ft.set(D.x,D.y,D.z,D.w):ft.set(D,W,Q,Y),Se.scissor(j.copy(ft).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(D){Se.setScissorTest(mt=D)},this.setOpaqueSort=function(D){He=D},this.setTransparentSort=function(D){bt=D},this.getClearColor=function(D){return D.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,Q=!0){let Y=0;if(D){let $=!1;if(B!==null){let we=B.texture.format;$=m.has(we)}if($){let we=B.texture.type,Be=g.has(we),be=V.getClearColor(),Le=V.getClearAlpha(),ke=be.r,st=be.g,yt=be.b;Be?(y[0]=ke,y[1]=st,y[2]=yt,y[3]=Le,X.clearBufferuiv(X.COLOR,0,y)):(v[0]=ke,v[1]=st,v[2]=yt,v[3]=Le,X.clearBufferiv(X.COLOR,0,v))}else Y|=X.COLOR_BUFFER_BIT}W&&(Y|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&X.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),I=D},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),V.dispose(),Te.dispose(),ie.dispose(),et.dispose(),Ze.dispose(),z.dispose(),de.dispose(),Z.dispose(),_e.dispose(),Xe.dispose(),le.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Uh),pe.removeEventListener("sessionend",Bh),Yi.stop()};function Ye(D){D.preventDefault(),du("WebGLRenderer: Context Lost."),C=!0}function ut(){du("WebGLRenderer: Context Restored."),C=!1;let D=en.autoReset,W=ve.enabled,Q=ve.autoUpdate,Y=ve.needsUpdate,$=ve.type;ht(),en.autoReset=D,ve.enabled=W,ve.autoUpdate=Q,ve.needsUpdate=Y,ve.type=$}function Pe(D){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ut(D){let W=D.target;W.removeEventListener("dispose",Ut),fn(W)}function fn(D){wi(D),Ze.remove(D)}function wi(D){let W=Ze.get(D).programs;W!==void 0&&(W.forEach(function(Q){le.releaseProgram(Q)}),D.isShaderMaterial&&le.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,Q,Y,$,we){W===null&&(W=gt);let Be=$.isMesh&&$.matrixWorld.determinantAffine()<0,be=Kp(D,W,Q,Y,$);Se.setMaterial(Y,Be);let Le=Q.index,ke=1;if(Y.wireframe===!0){if(Le=Z.getWireframeAttribute(Q),Le===void 0)return;ke=2}let st=Q.drawRange,yt=Q.attributes.position,Fe=st.start*ke,_t=(st.start+st.count)*ke;we!==null&&(Fe=Math.max(Fe,we.start*ke),_t=Math.min(_t,(we.start+we.count)*ke)),Le!==null?(Fe=Math.max(Fe,0),_t=Math.min(_t,Le.count)):yt!=null&&(Fe=Math.max(Fe,0),_t=Math.min(_t,yt.count));let cn=_t-Fe;if(cn<0||cn===1/0)return;_e.setup($,Y,be,Q,Le);let Wt,kt=te;if(Le!==null&&(Wt=L.get(Le),kt=Ee,kt.setIndex(Wt)),$.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*Pt()),kt.setMode(X.LINES)):kt.setMode(X.TRIANGLES);else if($.isLine){let En=Y.linewidth;En===void 0&&(En=1),Se.setLineWidth(En*Pt()),$.isLineSegments?kt.setMode(X.LINES):$.isLineLoop?kt.setMode(X.LINE_LOOP):kt.setMode(X.LINE_STRIP)}else $.isPoints?kt.setMode(X.POINTS):$.isSprite&&kt.setMode(X.TRIANGLES);if($.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))kt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let En=$._multiDrawStarts,Oe=$._multiDrawCounts,An=$._multiDrawCount,It=Le?L.get(Le).bytesPerElement:1,Zi=Ze.get(Y).currentProgram.getUniforms();for(let bn=0;bn<An;bn++)Zi.setValue(X,"_gl_DrawID",bn),kt.render(En[bn]/It,Oe[bn])}else if($.isInstancedMesh)kt.renderInstances(Fe,cn,$.count);else if(Q.isInstancedBufferGeometry){let En=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Oe=Math.min(Q.instanceCount,En);kt.renderInstances(Fe,cn,Oe)}else kt.render(Fe,cn)};function Hh(D,W,Q,Y){I!==null&&D.isNodeMaterial&&I.setObject(Y,D),xe===!0&&oe.setState(D,Q,!1),D.transparent===!0&&D.side===Ft&&D.forceSinglePass===!1?(D.side=Mn,D.needsUpdate=!0,dr(D,W,Y),D.side=ui,D.needsUpdate=!0,dr(D,W,Y),D.side=Ft):dr(D,W,Y)}this.compile=function(D,W,Q=null){Q===null&&(Q=D),I!==null&&I.renderStart(D,W,Q),E=ie.get(Q),E.init(W),b.push(E),Q.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),D!==Q&&D.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Ne=this.localClippingEnabled,xe=oe.init(this.clippingPlanes,Ne),xe===!0&&oe.setGlobalState(this.clippingPlanes,W),I!==null&&ve.render(E.state.shadowsArray,Q,W);let Y=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let we=$.material;if(we)if(Array.isArray(we))for(let Be=0;Be<we.length;Be++){let be=we[Be];Hh(be,Q,W,$),Y.add(be)}else Hh(we,Q,W,$),Y.add(we)}),E=b.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(D,W,Q=null){let Y=this.compile(D,W,Q);return new Promise($=>{function we(){if(Y.forEach(function(Be){let Le=Ze.get(Be).currentProgram;(Le===void 0||Le.isReady())&&Y.delete(Be)}),Y.size===0){$(D);return}setTimeout(we,10)}pt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let al=null;function Jp(D){al&&al(D)}function Uh(){Yi.stop()}function Bh(){Yi.start()}let Yi=new F0;Yi.setAnimationLoop(Jp),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(D){al=D,pe.setAnimationLoop(D),D===null?Yi.stop():Yi.start()},pe.addEventListener("sessionstart",Uh),pe.addEventListener("sessionend",Bh),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(D,W);let Q=pe.enabled===!0&&pe.isPresenting===!0,Y=R!==null&&(B===null||Q)&&R.begin(T,B);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,W,B),E=ie.get(D,b.length),E.init(W),E.state.textureUnits=et.getTextureUnits(),b.push(E),Re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Me.setFromArrayCamera(W):ue.setFromProjectionMatrix(Re,Vn,W.reversedDepth),Ne=this.localClippingEnabled,xe=oe.init(this.clippingPlanes,Ne),S=Te.get(D,_.length),S.init(),_.push(S),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Be=T.xr.getDepthSensingMesh();Be!==null&&cl(Be,W,-1/0,T.sortObjects)}cl(D,W,0,T.sortObjects),S.finish(),I!==null&&I.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(He,bt),xt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,xt&&V.addToRenderList(S,D),this.info.autoReset===!0&&this.info.reset(),xe===!0&&oe.beginShadows();let $=E.state.shadowsArray;if(ve.render($,D,W),xe===!0&&oe.endShadows(),(Y&&R.hasRenderPass())===!1){let Be=S.opaque,be=S.transmissive;if(E.setupLights(),W.isArrayCamera){let Le=W.cameras;if(be.length>0)for(let ke=0,st=Le.length;ke<st;ke++){let yt=Le[ke];Oh(Be,be,D,yt)}xt&&V.render(D);for(let ke=0,st=Le.length;ke<st;ke++){let yt=Le[ke];Fh(S,D,yt,yt.viewport)}}else be.length>0&&Oh(Be,be,D,W),xt&&V.render(D),Fh(S,D,W)}B!==null&&U===0&&(et.updateMultisampleRenderTarget(B),et.updateRenderTargetMipmap(B)),Y&&R.end(T),D.isScene===!0&&D.onAfterRender(T,D,W),_e.resetDefaultState(),H=-1,F=null,b.pop(),b.length>0?(E=b[b.length-1],et.setTextureUnits(E.state.textureUnits),xe===!0&&oe.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,I!==null&&I.renderEnd()};function cl(D,W,Q,Y){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)E.pushLight(D),D.castShadow&&E.pushShadow(D);else if(D.isSprite){let Be=W.isArrayCamera?Me:ue;if(!D.frustumCulled||D.intersectsFrustum(Be)){Y&&We.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Re);let be=de.update(D),Le=D.material;Le.visible&&S.push(D,be,Le,Q,We.z,null,W)}}else if(D.isMesh||D.isLine||D.isPoints){let Be=W.isArrayCamera?Me:ue;if(!D.frustumCulled||D.intersectsFrustum(Be)){let be=de.update(D),Le=D.material;if(Y&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),We.copy(D.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),We.copy(be.boundingSphere.center)),We.applyMatrix4(D.matrixWorld).applyMatrix4(Re)),Array.isArray(Le)){let ke=be.groups;for(let st=0,yt=ke.length;st<yt;st++){let Fe=ke[st],_t=Le[Fe.materialIndex];_t&&_t.visible&&S.push(D,be,_t,Q,We.z,Fe,W)}}else Le.visible&&S.push(D,be,Le,Q,We.z,null,W)}}}let we=D.children;for(let Be=0,be=we.length;Be<be;Be++)cl(we[Be],W,Q,Y)}function Fh(D,W,Q,Y){let{opaque:$,transmissive:we,transparent:Be}=D;E.setupLightsView(Q),xe===!0&&oe.setGlobalState(T.clippingPlanes,Q),Y&&Se.viewport(k.copy(Y)),$.length>0&&Lo($,W,Q),we.length>0&&Lo(we,W,Q),Be.length>0&&Lo(Be,W,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Oh(D,W,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Fe=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:!0,type:Fe?ri:Ln,minFilter:Si,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let we=E.state.transmissionRenderTarget[Y.id],Be=Y.viewport||k;we.setSize(Be.z*T.transmissionResolutionScale,Be.w*T.transmissionResolutionScale);let be=T.getRenderTarget(),Le=T.getActiveCubeFace(),ke=T.getActiveMipmapLevel();T.setRenderTarget(we),T.getClearColor(q),ne=T.getClearAlpha(),ne<1&&T.setClearColor(16777215,.5),T.clear(),xt&&V.render(Q);let st=T.toneMapping;T.toneMapping=hi;let yt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),xe===!0&&oe.setGlobalState(T.clippingPlanes,Y),Lo(D,Q,Y),et.updateMultisampleRenderTarget(we),et.updateRenderTargetMipmap(we),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let _t=0,cn=W.length;_t<cn;_t++){let Wt=W[_t],{object:kt,geometry:En,material:Oe,group:An}=Wt;if(Oe.side===Ft&&kt.layers.test(Y.layers)){let It=Oe.side;Oe.side=Mn,Oe.needsUpdate=!0,zh(kt,Q,Y,En,Oe,An),Oe.side=It,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(et.updateMultisampleRenderTarget(we),et.updateRenderTargetMipmap(we))}T.setRenderTarget(be,Le,ke),T.setClearColor(q,ne),yt!==void 0&&(Y.viewport=yt),T.toneMapping=st}function Lo(D,W,Q){let Y=W.isScene===!0?W.overrideMaterial:null;for(let $=0,we=D.length;$<we;$++){let Be=D[$],{object:be,geometry:Le,group:ke}=Be,st=Be.material;st.allowOverride===!0&&Y!==null&&(st=Y),be.layers.test(Q.layers)&&zh(be,W,Q,Le,st,ke)}}function zh(D,W,Q,Y,$,we){I!==null&&$.isNodeMaterial&&I.setObject(D,$),D.onBeforeRender(T,W,Q,Y,$,we),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(T,W,Q,Y,D,we),$.transparent===!0&&$.side===Ft&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,T.renderBufferDirect(Q,W,Y,$,D,we),$.side=ui,$.needsUpdate=!0,T.renderBufferDirect(Q,W,Y,$,D,we),$.side=Ft):T.renderBufferDirect(Q,W,Y,$,D,we),D.onAfterRender(T,W,Q,Y,$,we)}function Gh(D){let W=0;for(let Q of D)Q.texture!==null&&W++;return W}function dr(D,W,Q){W.isScene!==!0&&(W=gt);let Y=Ze.get(D),$=E.state.lights,we=E.state.shadowsArray,Be=$.state.version,be=le.getParameters(D,$.state,we,W,Q,E.state.lightProbeGridArray),Le=le.getProgramCacheKey(be),ke=Y.programs;Y.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,Y.fog=W.fog;let st=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Y.envMap=z.get(D.envMap||Y.environment,st),Y.envMapRotation=Y.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,ke===void 0&&(D.addEventListener("dispose",Ut),ke=new Map,Y.programs=ke,Y.programVariants=new Map);let yt=ke.get(Le);if(yt!==void 0){if(Y.currentProgram===yt&&Y.lightsStateVersion===Be)return Vh(D,be),yt}else be.uniforms=le.getUniforms(D),I!==null&&D.isNodeMaterial&&I.build(D,Q,be),D.onBeforeCompile(be,T),yt=le.acquireProgram(be,Le),ke.set(Le,yt),Y.uniforms=be.uniforms;let Fe=Y.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Fe.clippingPlanes=oe.uniform),Vh(D,be),Y.needsLights=Qp(D),Y.lightsStateVersion=Be,Y.needsLights&&(Fe.ambientLightColor.value=$.state.ambient,Fe.lightProbe.value=$.state.probe,Fe.sunLights.value=$.state.sun,Fe.sunLightShadows.value=$.state.sunShadow,Fe.directionalLights.value=$.state.directional,Fe.directionalLightShadows.value=$.state.directionalShadow,Fe.spotLights.value=$.state.spot,Fe.spotLightShadows.value=$.state.spotShadow,Fe.rectAreaLights.value=$.state.rectArea,Fe.ltc_1.value=$.state.rectAreaLTC1,Fe.ltc_2.value=$.state.rectAreaLTC2,Fe.pointLights.value=$.state.point,Fe.pointLightShadows.value=$.state.pointShadow,Fe.hemisphereLights.value=$.state.hemi,Fe.sunShadowMatrix.value=$.state.sunShadowMatrix,Fe.sunShadowCascade.value=$.state.sunShadowCascade,Fe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Fe.spotLightMatrix.value=$.state.spotLightMatrix,Fe.spotLightMap.value=$.state.spotLightMap,Fe.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Gh(E.state.lightProbeGridArray),Y.currentProgram=yt,Y.uniformsList=null,yt}function $p(D,W,Q,Y,$){let we=Ze.get(D),Be=we.currentProgram.id+","+Y+","+$,be=we.programVariants.get(Be);return be===void 0?(be=dr(D,W,Q),we.programVariants.set(Be,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=Y,we.toneMapping=$),be}function kh(D){if(D.uniformsList===null){let W=D.currentProgram.getUniforms();D.uniformsList=er.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function Vh(D,W){let Q=Ze.get(D);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Kp(D,W,Q,Y,$){W.isScene!==!0&&(W=gt),et.resetTextureUnits();let we=W.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?W.environment:null,be=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Mt.workingColorSpace,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ke=z.get(Y.envMap||Be,Le),st=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,yt=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Fe=!!Q.morphAttributes.position,_t=!!Q.morphAttributes.normal,cn=!!Q.morphAttributes.color,Wt=hi;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Wt=T.toneMapping);let kt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,En=kt!==void 0?kt.length:0,Oe=Ze.get(Y),An=E.state.lights;if(xe===!0&&(Ne===!0||D!==F)){let jt=D===F&&Y.id===H;oe.setState(Y,D,jt)}let It=!1,Zi=!1;Y.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==An.state.version||$.isBatchedMesh&&Oe.batching===!1||!$.isBatchedMesh&&Oe.batching===!0||$.isBatchedMesh&&Oe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Oe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Oe.instancing===!1||!$.isInstancedMesh&&Oe.instancing===!0||$.isSkinnedMesh&&Oe.skinning===!1||!$.isSkinnedMesh&&Oe.skinning===!0||$.isInstancedMesh&&Oe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Oe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Oe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Oe.instancingMorph===!1&&$.morphTexture!==null||Oe.envMap!==ke||Y.fog===!0&&Oe.fog!==we||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==oe.numPlanes||Oe.numIntersection!==oe.numIntersection)||Oe.vertexAlphas!==st||Oe.vertexTangents!==yt||Oe.morphTargets!==Fe||Oe.morphNormals!==_t||Oe.morphColors!==cn||Oe.morphTargetsCount!==En||Oe.numLightProbeGrids!==Gh(E.state.lightProbeGridArray)?It=!0:(Oe.outputColorSpace!==be||Oe.toneMapping!==Wt)&&(Zi=!0):(It=!0,Oe.__version=Y.version);let bn=Oe.currentProgram;(It===!0||Zi===!0)&&(bn=Zi===!0?$p(Y,W,$,be,Wt):dr(Y,W,$),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,bn,Oe));let Do=!1,Ri=!1,Ji=!1,wt=bn.getUniforms(),xn=Oe.uniforms;if(Se.useProgram(bn.program)&&(Do=!0,Ri=!0,Ji=!0),Y.id!==H&&(H=Y.id,Ri=!0),Do||F!==D){Se.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),wt.setValue(X,"projectionMatrix",D.projectionMatrix),wt.setValue(X,"viewMatrix",D.matrixWorldInverse);let pn=wt.map.cameraPosition;pn!==void 0&&pn.setValue(X,at.setFromMatrixPosition(D.matrixWorld)),Gt.logarithmicDepthBuffer&&wt.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&wt.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),F!==D&&(F=D,Ri=!0,Ji=!0)}if(Oe.needsLights&&(An.state.sunShadowMap.length>0&&wt.setValue(X,"sunShadowMap",An.state.sunShadowMap,et),An.state.directionalShadowMap.length>0&&wt.setValue(X,"directionalShadowMap",An.state.directionalShadowMap,et),An.state.spotShadowMap.length>0&&wt.setValue(X,"spotShadowMap",An.state.spotShadowMap,et),An.state.pointShadowMap.length>0&&wt.setValue(X,"pointShadowMap",An.state.pointShadowMap,et)),$.isSkinnedMesh){wt.setOptional(X,$,"bindMatrix"),wt.setOptional(X,$,"bindMatrixInverse");let jt=$.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),wt.setValue(X,"boneTexture",jt.boneTexture,et))}$.isBatchedMesh&&(wt.setOptional(X,$,"batchingTexture"),wt.setValue(X,"batchingTexture",$._matricesTexture,et),wt.setOptional(X,$,"batchingIdTexture"),wt.setValue(X,"batchingIdTexture",$._indirectTexture,et),wt.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&wt.setValue(X,"batchingColorTexture",$._colorsTexture,et));let Qn=Q.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&ce.update($,Q,bn),(Ri||Oe.receiveShadow!==$.receiveShadow)&&(Oe.receiveShadow=$.receiveShadow,wt.setValue(X,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&W.environment!==null&&(xn.envMapIntensity.value=W.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=aM()),Ri){if(wt.setValue(X,"toneMappingExposure",T.toneMappingExposure),Oe.needsLights&&jp(xn,Ji),we&&Y.fog===!0&&ye.refreshFogUniforms(xn,we),ye.refreshMaterialUniforms(xn,Y,he,fe,E.state.transmissionRenderTarget[D.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let jt=M,pn=0;for(let mi of E.state.lightProbeGridArray)mi.texture!==null&&(jt.textures[pn]=mi.texture,jt.min[pn]=mi.boundingBox.min,jt.max[pn]=mi.boundingBox.max,jt.resolution[pn]=mi.resolution,pn++);for(let mi in jt)jt[mi].length=pn;xn.probesSH.value=jt.textures,xn.probesMin.value=jt.min,xn.probesMax.value=jt.max,xn.probesResolution.value=jt.resolution}er.upload(X,kh(Oe),xn,et)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(er.upload(X,kh(Oe),xn,et),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&wt.setValue(X,"center",$.center),wt.setValue(X,"modelViewMatrix",$.modelViewMatrix),wt.setValue(X,"normalMatrix",$.normalMatrix),wt.setValue(X,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let jt=Y.uniformsGroups;for(let pn=0,mi=jt.length;pn<mi;pn++){let Xh=jt[pn];Xe.update(Xh,bn),Xe.bind(Xh,bn)}}return bn}function jp(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.sunLights.needsUpdate=W,D.sunLightShadows.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Qp(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,W,Q){let Y=Ze.get(D);Y.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ze.get(D.texture).__webglTexture=W,Ze.get(D.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){let Q=Ze.get(D);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,Q=0){B=D,N=W,U=Q;let Y=null,$=!1,we=!1;if(D){let be=Ze.get(D);if(be.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(X.FRAMEBUFFER,be.__webglFramebuffer),k.copy(D.viewport),j.copy(D.scissor),re=D.scissorTest,Se.viewport(k),Se.scissor(j),Se.setScissorTest(re),H=-1;return}else if(be.__webglFramebuffer===void 0)et.setupRenderTarget(D);else if(be.__hasExternalTextures)et.rebindTextures(D,Ze.get(D.texture).__webglTexture,Ze.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let st=D.depthTexture;if(be.__boundDepthTexture!==st){if(st!==null&&Ze.has(st)&&(D.width!==st.image.width||D.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(D)}}let Le=D.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let ke=Ze.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ke[W])?Y=ke[W][Q]:Y=ke[W],$=!0):D.samples>0&&et.useMultisampledRTT(D)===!1?Y=Ze.get(D).__webglMultisampledFramebuffer:Array.isArray(ke)?Y=ke[Q]:Y=ke,k.copy(D.viewport),j.copy(D.scissor),re=D.scissorTest}else k.copy($e).multiplyScalar(he).floor(),j.copy(ft).multiplyScalar(he).floor(),re=mt;if(Q!==0&&(Y=A),Se.bindFramebuffer(X.FRAMEBUFFER,Y)&&Se.drawBuffers(D,Y),Se.viewport(k),Se.scissor(j),Se.setScissorTest(re),$){let be=Ze.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,Q)}else if(we){let be=W;for(let Le=0;Le<D.textures.length;Le++){let ke=Ze.get(D.textures[Le]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Le,ke.__webglTexture,Q,be)}}else if(D!==null&&Q!==0){let be=Ze.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,be.__webglTexture,Q)}H=-1};function Wh(D){let W=Ze.get(D);return(W.__readFormat!==D.format||W.__readType!==D.type)&&(W.__readFormat=D.format,W.__readType=D.type,W.__formatReadable=Gt.textureFormatReadable(D.format),W.__typeReadable=Gt.textureTypeReadable(D.type)),W}this.readRenderTargetPixels=function(D,W,Q,Y,$,we,Be,be=0){if(!(D&&D.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ze.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be],Array.isArray(Le)&&(Le=Le[0])),Le){Se.bindFramebuffer(X.FRAMEBUFFER,Le);try{let ke=D.textures[be],st=ke.format,yt=ke.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+be);let Fe=Wh(ke);if(Fe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-Y&&Q>=0&&Q<=D.height-$&&X.readPixels(W,Q,Y,$,ge.convert(st),ge.convert(yt),we)}finally{let ke=B!==null?Ze.get(B).__webglFramebuffer:null;Se.bindFramebuffer(X.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(D,W,Q,Y,$,we,Be,be=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ze.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be],Array.isArray(Le)&&(Le=Le[0])),Le)if(W>=0&&W<=D.width-Y&&Q>=0&&Q<=D.height-$){Se.bindFramebuffer(X.FRAMEBUFFER,Le);let ke=D.textures[be],st=ke.format,yt=ke.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+be);let Fe=Wh(ke);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,_t),X.bufferData(X.PIXEL_PACK_BUFFER,we.byteLength,X.STREAM_READ),X.readPixels(W,Q,Y,$,ge.convert(st),ge.convert(yt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let cn=B!==null?Ze.get(B).__webglFramebuffer:null;Se.bindFramebuffer(X.FRAMEBUFFER,cn);let Wt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await r0(X,Wt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,_t),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,we),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(_t),X.deleteSync(Wt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,Q=0){let Y=Math.pow(2,-Q),$=Math.floor(D.image.width*Y),we=Math.floor(D.image.height*Y),Be=W!==null?W.x:0,be=W!==null?W.y:0;et.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,Q,0,0,Be,be,$,we),Se.unbindTexture()},this.copyTextureToTexture=function(D,W,Q=null,Y=null,$=0,we=0){let Be,be,Le,ke,st,yt,Fe,_t,cn,Wt=D.isCompressedTexture?D.mipmaps[we]:D.image;if(Q!==null)Be=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,ke=Q.min.x,st=Q.min.y,yt=Q.isBox3?Q.min.z:0;else{let wt=Math.pow(2,-$);Be=Math.floor(Wt.width*wt),be=Math.floor(Wt.height*wt),D.isDataArrayTexture?Le=Wt.depth:D.isData3DTexture?Le=Math.floor(Wt.depth*wt):Le=1,ke=0,st=0,yt=0}Y!==null?(Fe=Y.x,_t=Y.y,cn=Y.z):(Fe=0,_t=0,cn=0);let kt=ge.convert(W.format),En=ge.convert(W.type),Oe;W.isData3DTexture?(et.setTexture3D(W,0),Oe=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(et.setTexture2DArray(W,0),Oe=X.TEXTURE_2D_ARRAY):(et.setTexture2D(W,0),Oe=X.TEXTURE_2D),Se.activeTexture(X.TEXTURE0),Se.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Se.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Se.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let An=Se.getParameter(X.UNPACK_ROW_LENGTH),It=Se.getParameter(X.UNPACK_IMAGE_HEIGHT),Zi=Se.getParameter(X.UNPACK_SKIP_PIXELS),bn=Se.getParameter(X.UNPACK_SKIP_ROWS),Do=Se.getParameter(X.UNPACK_SKIP_IMAGES);Se.pixelStorei(X.UNPACK_ROW_LENGTH,Wt.width),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Wt.height),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,ke),Se.pixelStorei(X.UNPACK_SKIP_ROWS,st),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,yt);let Ri=D.isDataArrayTexture||D.isData3DTexture,Ji=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){let wt=Ze.get(D),xn=Ze.get(W),Qn=Ze.get(wt.__renderTarget),jt=Ze.get(xn.__renderTarget);Se.bindFramebuffer(X.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let pn=0;pn<Le;pn++)Ri&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(D).__webglTexture,$,yt+pn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(W).__webglTexture,we,cn+pn)),X.blitFramebuffer(ke,st,ke+Be,st+be,Fe,_t,Fe+Be,_t+be,X.DEPTH_BUFFER_BIT,X.NEAREST);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||Ze.has(D)){let wt=Ze.get(D),xn=Ze.get(W);Se.bindFramebuffer(X.READ_FRAMEBUFFER,w),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,P);for(let Qn=0;Qn<Le;Qn++)Ri?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wt.__webglTexture,$,yt+Qn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wt.__webglTexture,$),Ji?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xn.__webglTexture,we,cn+Qn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xn.__webglTexture,we),$!==0?X.blitFramebuffer(ke,st,ke+Be,st+be,Fe,_t,Fe+Be,_t+be,X.COLOR_BUFFER_BIT,X.NEAREST):Ji?X.copyTexSubImage3D(Oe,we,Fe,_t,cn+Qn,ke,st,Be,be):X.copyTexSubImage2D(Oe,we,Fe,_t,ke,st,Be,be);Se.bindFramebuffer(X.READ_FRAMEBUFFER,null),Se.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ji?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(Oe,we,Fe,_t,cn,Be,be,Le,kt,En,Wt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Oe,we,Fe,_t,cn,Be,be,Le,kt,Wt.data):X.texSubImage3D(Oe,we,Fe,_t,cn,Be,be,Le,kt,En,Wt):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,we,Fe,_t,Be,be,kt,En,Wt.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,we,Fe,_t,Wt.width,Wt.height,kt,Wt.data):X.texSubImage2D(X.TEXTURE_2D,we,Fe,_t,Be,be,kt,En,Wt);Se.pixelStorei(X.UNPACK_ROW_LENGTH,An),Se.pixelStorei(X.UNPACK_IMAGE_HEIGHT,It),Se.pixelStorei(X.UNPACK_SKIP_PIXELS,Zi),Se.pixelStorei(X.UNPACK_SKIP_ROWS,bn),Se.pixelStorei(X.UNPACK_SKIP_IMAGES,Do),we===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Oe),Se.unbindTexture()},this.initRenderTarget=function(D){Ze.get(D).__webglFramebuffer===void 0&&et.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?et.setTextureCube(D,0):D.isData3DTexture?et.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?et.setTexture2DArray(D,0):et.setTexture2D(D,0),Se.unbindTexture()},this.resetState=function(){N=0,U=0,B=null,Se.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Ic=class extends is{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Yt;e.deleteAttribute("uv");let t=new Ae({side:Mn}),n=new Ae,s=new $r(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new O(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Nr(e,n,6),a=new Jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new O(e,ir(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new O(e,ir(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new O(e,ir(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new O(e,ir(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new O(e,ir(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new O(e,ir(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ir(i){return new qr({color:0,emissive:16777215,emissiveIntensity:i})}function J0(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function $t(i=512,e=1){let[t,n]=J0(i,i),s=n.createImageData(i,i),r=1337,o=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<i*i;l++){let c=128+(o()-.5)*90*e;s.data[l*4]=s.data[l*4+1]=s.data[l*4+2]=c,s.data[l*4+3]=255}n.putImageData(s,0,0),n.filter="blur(0.6px)",n.drawImage(t,0,0);let a=new un(t);return a.wrapS=a.wrapT=Wn,a.repeat.set(3,3),a.colorSpace=Jn,a}function $0(i=512){let[e,t]=J0(i,i);t.fillStyle="#808080",t.fillRect(0,0,i,i);let n=99,s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<2600;o++){let a=s()*i,l=s()*i,c=2+s()*7,u=t.createRadialGradient(a,l,0,a,l,c),h=s()>.5?255:0;u.addColorStop(0,`rgba(${h},${h},${h},0.16)`),u.addColorStop(1,`rgba(${h},${h},${h},0)`),t.fillStyle=u,t.beginPath(),t.arc(a,l,c,0,Math.PI*2),t.fill()}let r=new un(e);return r.wrapS=r.wrapT=Wn,r.repeat.set(4,1),r.colorSpace=Jn,r}var po=new G;function $n(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;po.copy(e),po[n]=0,po.normalize();let c=.5*o/(o+a),u=1-po.angleTo(i)/l;return Math.sign(po[t])===1?u*c:a/(o+a)+c+c*(1-u)}var mo=class i extends Yt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new G,m=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=$n(x,c,"z","y",r,n),d[y+1]=1-$n(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-$n(x,c,"z","y",r,n),d[y+1]=1-$n(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-$n(x,c,"x","z",r,e),d[y+1]=$n(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-$n(x,c,"x","z",r,e),d[y+1]=1-$n(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-$n(x,c,"x","y",r,e),d[y+1]=1-$n(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=$n(x,c,"x","y",r,e),d[y+1]=1-$n(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var K0=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),e);function cM(i,e,t,n){return new se(i*K0(Math.cos(n),2/t),e*K0(Math.sin(n),2/t))}function rn(i,e,t,n,{rings:s=18,seg:r=128,flipU:o=!1}={}){let a=[],l=[],c=[];a.push(0,0,n(0,0)),l.push(.5,.5);for(let h=1;h<=s;h++){let f=h/s;for(let d=0;d<r;d++){let p=cM(i,e,t,d/r*Math.PI*2).multiplyScalar(f);a.push(p.x,p.y,n(p.x/i,p.y/e)),l.push(o?.5-p.x/(2*i):.5+p.x/(2*i),.5+p.y/(2*e))}}for(let h=0;h<r;h++)c.push(0,1+h,1+(h+1)%r);for(let h=1;h<s;h++){let f=1+(h-1)*r,d=1+h*r;for(let p=0;p<r;p++){let x=(p+1)%r;c.push(f+p,d+p,d+x,f+p,d+x,f+x)}}let u=new Ot;return u.setAttribute("position",new je(a,3)),u.setAttribute("uv",new je(l,2)),u.setIndex(c),u.computeVertexNormals(),u}var Qw=$t(),e2=$0();function tn(i=[22,28]){return new Yn({transparent:!0,depthWrite:!1,blending:Qr,uniforms:{uTime:{value:0},uColor:{value:new ee(5941759)},uHover:{value:new se(-9,-9)},uHoverAmt:{value:0},uRipple:{value:new G(.5,.5,-10)},uSwipe:{value:new Xt(0,0,0,-10)},uEnabled:{value:1},uGrid:{value:new se(i[0],i[1])}},vertexShader:`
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
    `})}var ms={a:.33,b:.45,n:2.25,depth:.2,bevel:.075,bevelSize:.055,taper:.075},t2=ms.a+ms.bevelSize,n2=ms.b+ms.bevelSize,i2=ms.bevel,s2=ms.depth+2*ms.bevel;var gs={},Ge=(i,e)=>gs[i]||(gs[i]=e()),Bu=()=>Object.keys(gs);function j0(i){let e={},t=[];for(let n of i){let s=gs[n],r={};for(let[o,a]of Object.entries(s.attributes))r[o]={array:a.array,itemSize:a.itemSize,normalized:a.normalized},t.push(a.array.buffer);s.index&&t.push(s.index.array.buffer),e[n]={attrs:r,index:s.index?s.index.array:null,groups:s.groups},delete gs[n]}return{data:e,transfer:t}}function Q0(i){for(let[e,t]of Object.entries(i)){if(gs[e])continue;let n=new Ot;for(let[s,r]of Object.entries(t.attrs))n.setAttribute(s,new sn(r.array,r.itemSize,r.normalized));t.index&&n.setIndex(new sn(t.index,1));for(let s of t.groups)n.addGroup(s.start,s.count,s.materialIndex);n.computeBoundingSphere(),n.computeBoundingBox(),gs[e]=n}}var vn=(i,e,t,n)=>(s,r,o)=>Math.hypot(s-i,r-e,o-t)-n,Et=(i,e,t,n,s,r)=>(o,a,l)=>{let c=(o-i)/n,u=(a-e)/s,h=(l-t)/r,f=Math.hypot(c,u,h),d=Math.hypot(c/n,u/s,h/r);return d<1e-9?-Math.min(n,s,r):f*(f-1)/d},Je=(i,e,t,n,s,r,o)=>(a,l,c)=>{let u=a-i,h=l-e,f=c-t,d=n-i,p=s-e,x=r-t,m=Math.max(0,Math.min(1,(u*d+h*p+f*x)/(d*d+p*p+x*x)));return Math.hypot(u-d*m,h-p*m,f-x*m)-o},Dn=(i,e,t,n,s,r)=>(o,a,l)=>{let c=Math.hypot(a-e,l-t)-n+r,u=Math.abs(o-i)-s+r;return Math.min(Math.max(c,u),0)+Math.hypot(Math.max(c,0),Math.max(u,0))-r},At=(i,e,t,n,s,r,o)=>(a,l,c)=>{let u=Math.abs(a-i)-n+o,h=Math.abs(l-e)-s+o,f=Math.abs(c-t)-r+o;return Math.hypot(Math.max(u,0),Math.max(h,0),Math.max(f,0))+Math.min(Math.max(u,h,f),0)-o};function lM(i,e,t,n,s){let r=Math.abs(i)-t+s,o=Math.abs(e)-n+s;return Math.hypot(Math.max(r,0),Math.max(o,0))+Math.min(Math.max(r,o),0)-s}var rt=(i,e,t,n,s,r)=>(o,a,l)=>{let c=lM(o,l,i,e,t),u=(n+s)/2,h=(s-n)/2,f=c+r,d=Math.abs(a-u)-h+r;return Math.min(Math.max(f,d),0)+Math.hypot(Math.max(f,0),Math.max(d,0))-r};var De=(i,e,t)=>{if(t<=0)return Math.min(i,e);let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25},K=(i,e,t)=>-De(-i,-e,t),sr=(i,...e)=>(t,n,s)=>e.reduce((r,o,a)=>a===0?o(t,n,s):De(r,o(t,n,s),i),0);var uM=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function ze(i,e,t,n,{classify:s=null,mix:r=null,uvScale:o=3}={}){let a=Math.ceil((t[0]-e[0])/n)+1,l=Math.ceil((t[1]-e[1])/n)+1,c=Math.ceil((t[2]-e[2])/n)+1,u=new Float32Array(a*l*c),h=(A,w,P)=>A+a*(w+l*P);for(let A=0;A<c;A++){let w=e[2]+A*n;for(let P=0;P<l;P++){let N=e[1]+P*n;for(let U=0;U<a;U++)u[h(U,P,A)]=i(e[0]+U*n,N,w)}}let f=new Int32Array((a-1)*(l-1)*(c-1)).fill(-1),d=(A,w,P)=>A+(a-1)*(w+(l-1)*P),p=[],x=new Float32Array(8);for(let A=0;A<c-1;A++)for(let w=0;w<l-1;w++)for(let P=0;P<a-1;P++){let N=0;for(let k=0;k<8;k++)x[k]=u[h(P+(k&1),w+(k>>1&1),A+(k>>2&1))],x[k]<0&&(N|=1<<k);if(N===0||N===255)continue;let U=0,B=0,H=0,F=0;for(let[k,j]of uM){if(x[k]<0==x[j]<0)continue;let re=x[k]/(x[k]-x[j]);U+=(k&1)+((j&1)-(k&1))*re,B+=(k>>1&1)+((j>>1&1)-(k>>1&1))*re,H+=(k>>2&1)+((j>>2&1)-(k>>2&1))*re,F++}f[d(P,w,A)]=p.length/3,p.push(e[0]+(P+U/F)*n,e[1]+(w+B/F)*n,e[2]+(A+H/F)*n)}let m=n*.25,g=(A,w,P,N)=>{N[0]=i(A+m,w,P)-i(A-m,w,P),N[1]=i(A,w+m,P)-i(A,w-m,P),N[2]=i(A,w,P+m)-i(A,w,P-m);let U=Math.hypot(N[0],N[1],N[2])||1;N[0]/=U,N[1]/=U,N[2]/=U},y=[0,0,0],v=new Float32Array(p.length);for(let A=0;A<p.length;A+=3){for(let w=0;w<2;w++){let P=i(p[A],p[A+1],p[A+2]);g(p[A],p[A+1],p[A+2],y);let N=Math.max(-n,Math.min(n,P));p[A]-=y[0]*N,p[A+1]-=y[1]*N,p[A+2]-=y[2]*N}g(p[A],p[A+1],p[A+2],y),v[A]=y[0],v[A+1]=y[1],v[A+2]=y[2]}let M=[],S=(A,w,P)=>{let N=p[A*3],U=p[A*3+1],B=p[A*3+2],H=p[w*3]-N,F=p[w*3+1]-U,k=p[w*3+2]-B,j=p[P*3]-N,re=p[P*3+1]-U,q=p[P*3+2]-B,ne=F*q-k*re,ae=k*j-H*q,fe=H*re-F*j,he=v[A*3]+v[w*3]+v[P*3],He=v[A*3+1]+v[w*3+1]+v[P*3+1],bt=v[A*3+2]+v[w*3+2]+v[P*3+2];ne*he+ae*He+fe*bt<0?M.push(A,P,w):M.push(A,w,P)},E=(A,w,P,N)=>{A<0||w<0||P<0||N<0||(S(A,w,P),S(A,P,N))};for(let A=1;A<c-1;A++)for(let w=1;w<l-1;w++)for(let P=0;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P+1,w,A)]<0&&E(f[d(P,w-1,A-1)],f[d(P,w,A-1)],f[d(P,w,A)],f[d(P,w-1,A)]);for(let A=1;A<c-1;A++)for(let w=0;w<l-1;w++)for(let P=1;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P,w+1,A)]<0&&E(f[d(P-1,w,A-1)],f[d(P,w,A-1)],f[d(P,w,A)],f[d(P-1,w,A)]);for(let A=0;A<c-1;A++)for(let w=1;w<l-1;w++)for(let P=1;P<a-1;P++)u[h(P,w,A)]<0!=u[h(P,w,A+1)]<0&&E(f[d(P-1,w-1,A)],f[d(P,w-1,A)],f[d(P,w,A)],f[d(P-1,w,A)]);let _=new Float32Array(p.length/3*2);for(let A=0,w=0;A<p.length;A+=3,w+=2){let P=Math.abs(v[A]),N=Math.abs(v[A+1]),U=Math.abs(v[A+2]);P>=N&&P>=U?(_[w]=p[A+2]*o,_[w+1]=p[A+1]*o):N>=U?(_[w]=p[A]*o,_[w+1]=p[A+2]*o):(_[w]=p[A]*o,_[w+1]=p[A+1]*o)}let b=new Ot;if(b.setAttribute("position",new je(p,3)),b.setAttribute("normal",new je(v,3)),b.setAttribute("uv",new je(_,2)),r){let A=new Float32Array(p.length/3);for(let w=0;w<p.length;w+=3)A[w/3]=r(p[w],p[w+1],p[w+2],v[w],v[w+1],v[w+2]);b.setAttribute("aMix",new je(A,1))}if(!s)return b.setIndex(new sn(Uint32Array.from(M),1)),b;let R=[];for(let A=0;A<M.length;A+=3){let w=M[A]*3,P=M[A+1]*3,N=M[A+2]*3,U=s((p[w]+p[P]+p[N])/3,(p[w+1]+p[P+1]+p[N+1])/3,(p[w+2]+p[P+2]+p[N+2])/3,(v[w]+v[P]+v[N])/3,(v[w+1]+v[P+1]+v[N+1])/3,(v[w+2]+v[P+2]+v[N+2])/3)||0;(R[U]||=[]).push(M[A],M[A+1],M[A+2])}let T=R.reduce((A,w)=>A+(w?w.length:0),0),C=new Uint32Array(T),I=0;return R.forEach((A,w)=>{!A||!A.length||(b.addGroup(I,A.length,w),C.set(A,I),I+=A.length)}),b.setIndex(new sn(C,1)),b}function Ct(i,e,t,n=1){let s=e.clone(),r=0;for(let o=0;o<200&&r<n;o++){let a=i(s.x,s.y,s.z);if(a>-1e-4&&a<1e-4)break;let l=Math.max(Math.abs(a)*.7,1e-4)*Math.sign(-a);s.addScaledVector(t,l),r+=Math.abs(l)}return s}var hM=$t(512,.7),zn=(i,e,t)=>new G(i,e,t),dM=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function fM(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-liberty",t}function pM(){let i=new Ce({color:2829619,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08});return{bud:fM(i,{color:1316120,roughness:.6,metalness:0,clearcoat:.1}),silicone:new Ce({side:Ft,color:1908258,roughness:.48,sheen:.5,sheenColor:new ee(7041152),sheenRoughness:.5}),nozzleMesh:new Ae({color:328966,roughness:.9}),case:new Ce({color:1447706,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,bumpMap:hM,bumpScale:.05,sheen:.08,sheenColor:new ee(5264476),sheenRoughness:.8}),inner:new Ce({color:526603,roughness:.38,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.45}),dark:new Ae({color:197380,roughness:1}),gold:new Ce({color:14264671,metalness:1,roughness:.25}),glass:new Ce({color:855568,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1})}}var on={top:.1,bottom:-.5,wTop:.074,wBot:.064,t:.052,rr:.03},Lc={c:zn(-.105,.035,-.01),r:.138},pi={a:zn(-.15,.01,.01),b:zn(-.215,-.02,.05),r:.056};function mM(){let i=(o,a,l)=>{let c=Math.max(on.bottom,Math.min(on.top,a)),u=(c-on.bottom)/(on.top-on.bottom),h=on.wBot+(on.wTop-on.wBot)*u,d=Math.hypot(a-c,l)-h+on.rr,p=Math.abs(o)-on.t+on.rr;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-on.rr},e=vn(Lc.c.x,Lc.c.y,Lc.c.z,Lc.r),t=Je(pi.a.x,pi.a.y,pi.a.z,pi.b.x,pi.b.y,pi.b.z,pi.r),n=At(on.t,on.bottom+.075,0,.012,.018,.008,.007);return{f:(o,a,l)=>{let c=De(i(o,a,l),e(o,a,l),.07);return c=De(c,t(o,a,l),.05),c=K(c,-n(o,a,l),.003),c},mix:o=>dM(-.045,-.075,o)}}function gM(i,e){let t=new J,n=[new se(.03,0)];for(let o=0;o<=24;o++){let a=o/24;n.push(new se(.044+.062*Math.sin(Math.min(1,(1-a)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,a*5)),a*.12))}let s=e(new O(new vt(n,48).rotateZ(Math.PI/2),i.silicone),"tips");s.scale.set(1,1,1.12);let r=new O(new St(.036,28).rotateY(-Math.PI/2),i.nozzleMesh);return r.position.x=-.118,t.add(s,r),t}function xM(i,e,t){let n=mM(),s=Ge("liberty-bud",()=>ze(n.f,[-.33,-.6,-.2],[.09,.22,.2],.0056,{mix:y=>n.mix(y)})),r=new J,o=t(new O(s,e.bud),"mics"),a=new J;a.add(gM(e,t));let l=new G().subVectors(pi.b,pi.a).normalize();a.position.copy(pi.b).addScaledVector(l,.01),a.quaternion.setFromUnitVectors(zn(-1,0,0),l);let c=a.position.x,u=new J,h=[];for(let y=0;y<=16;y++)h.push(new se(.012+y/16*.1,-.018*Math.pow(1-y/16,1.5)));u.add(t(new O(new vt(h,48).rotateZ(Math.PI/2),e.driver),"driver"));let f=t(new O(new me(.042,.042,.035,32).rotateZ(Math.PI/2),e.magnet),"driver");f.position.x=.03,u.add(f),u.position.set(-.12,.03,0),u.visible=!1;let d=u.position.x,p=new O(rn(.052,.17,4,()=>0,{rings:10,seg:64}),tn([7,26]));p.rotation.y=Math.PI/2,p.position.set(on.t+.0015,-.06,0),p.userData.part="touch",p.userData.side=i==="R"?1:0,p.renderOrder=2;let x=new Ae({color:131586,roughness:1,emissive:new ee(0)}),m=t(new O(new Ht(.006,.02,4,10),x),"mics");m.position.set(on.t-.004,on.bottom+.075,0);let g=t(new O(new Ht(.004,.024,4,10).rotateX(Math.PI/2),x),"mics");return g.position.set(0,on.top+on.wTop-.006,0),r.add(o,a,u,p,m,g),r.rotation.set(.1,0,-.08),r.position.y=.16,{group:r,head:o,tipGroup:a,driverGroup:u,touch:p,micMat:x,tipBase:c,drvBase:d}}var Fu={hw:.6,hd:.47,r:.36,H:.9,LH:.34,rr:.24},ef=.0105;function yM(){let{hw:i,hd:e,r:t,H:n,LH:s,rr:r}=Fu,o=n-s,a=.03,l=.005,c=rt(i,e,t,0,n,r),u=(y,v,M)=>{let S=1+.045*Math.max(0,Math.min(1,(o-v)/o))-.02*Math.max(0,(v-o)/s),E=.04*Math.max(0,Math.min(1,(v-o)/s))*Math.max(0,1-(y/i)**2-(M/e)**2*.5);return c(y/S,v,M/S)*S-E},h=rt(i-a,e-a,t-a,o-.2,n-a-.01,Math.max(.03,r-a)),f=rt(i-a,e-a,t-a,o-.035,o+.2,.012),d=[-.26,.26].map(y=>{let v=Et(y,o-.08,-.17,.16,.14,.17),M=Je(y,o-.12,-.08,y,o-.2,.24,.085);return(S,E,_)=>De(v(S,E,_),M(S,E,_),.05)}),p=At(0,o-.085,e+.02,.12,.024,.06,.022),x=At(0,.1,e+.04,.05,.016,.06,.014);return{HB:o,outer:u,base:(y,v,M)=>{let S=K(u(y,v,M),v-(o-l),.008);return S=K(S,-f(y,v,M),.01),S=K(S,-Math.min(d[0](y,v,M),d[1](y,v,M)),.025),S=K(S,-p(y,v,M),.004),S=K(S,-x(y,v,M),.003),S},lid:(y,v,M)=>K(K(u(y,v,M),o+l-v,.008),-h(y,v,M),.012)}}function _M(i,e){let t=yM(),{hw:n,hd:s,H:r}=Fu,o=t.HB,a=(y,v,M)=>t.outer(y,v,M)<-.012?1:0,l=.06,c=Ge("liberty-case",()=>ze(t.base,[-n-l,-l,-s-l],[n+l,o+.02,s+l],ef,{classify:a})),u=Ge("liberty-lid",()=>ze(t.lid,[-n-l,o-.02,-s-l],[n+l,r+.08,s+l],ef,{classify:a}).translate(0,-o,s)),h=new J;h.position.y=-1.02,h.add(e(new O(c,[i.case,i.inner]),"case"));let f=new J;f.position.set(0,o,-s),f.add(e(new O(u,[i.case,i.inner]),"case")),f.rotation.x=-1.9,h.add(f);for(let y of[-.26,.26])for(let v of[-.022,.022]){let M=new O(new me(.009,.009,.012,14),i.gold);M.position.set(y+v,o-.2-.085+.012,.2),h.add(M)}let d=Ct(t.base,zn(0,o-.085,0),zn(0,0,1),1).z,p=new O(new Ht(.018,.2,6,16).rotateZ(Math.PI/2),i.glass);p.scale.z=.4,p.position.set(0,o-.085,d+.004),p.userData.part="case",h.add(p);let x=[-.07,0,.07].map(y=>{let v=new O(new Ht(.008,.052,4,10).rotateZ(Math.PI/2),new Rt({color:0,toneMapped:!1}));return v.scale.z=.4,v.position.set(y,o-.085,d+.001),v.userData.part="case",h.add(v),v}),m=Ct(t.base,zn(0,.1,0),zn(0,0,1),1).z,g=new O(new Ht(.011,.07,4,12).rotateZ(Math.PI/2),i.dark);return g.scale.z=.3,g.position.set(0,.1,m-.004),h.add(g),{caseGroup:h,lidPivot:f,leds:x,HB:o}}function nf(){let i=pM(),e={},t=new J;t.name="earbuds";let n=(_,b)=>{_.userData.part=b,_.castShadow=!0;let R=T=>{let C=T.clone();return T.onBeforeCompile!==Lt.prototype.onBeforeCompile&&(C.onBeforeCompile=T.onBeforeCompile,C.customProgramCacheKey=T.customProgramCacheKey),C};_.material=Array.isArray(_.material)?_.material.map(R):R(_.material);for(let T of[_.material].flat())(e[b]||=new Set).add(T);return _},{caseGroup:s,lidPivot:r,leds:o,HB:a}=_M(i,n);t.add(s);let l={};for(let _ of["L","R"]){let b=_==="R"?1:-1,R=new J;R.position.set(b*.6,.12,.05);let T=new J,C=xM(_,i,n);C.group.scale.x=b,T.add(C.group),T.rotation.y=-b*.4,R.add(T),t.add(R),l[_]={...C,sideGroup:R,mount:T}}t.position.y=.1,t.scale.setScalar(1.12);let c=new ee,u={},h=0,f=0,d=1,p=1,x="off",m=new ee(16777215),g=0,y=0,v=0,M=[l.L.touch,l.R.touch],S=new Set([l.L.micMat,l.R.micMat]),E={root:t,sides:l,parts:e,touchPanel:l.R.touch,touchPanels:M,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.36,.5,.44],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.25,polar:1.35,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.4,maxR:12},anchors:{touch:()=>l.R.touch.localToWorld(zn(0,.06,0)),mics:()=>l.L.head.localToWorld(zn(on.t,on.bottom+.075,0)),tips:()=>l.R.tipGroup.localToWorld(zn(-.13,0,0)),case:()=>s.localToWorld(zn(.42,a*.6,Fu.hd)),driver:()=>l.R.driverGroup.localToWorld(zn(0,.09,0))},setExplode(_){f=_?1:0},toggleSwivel(){p=p?0:1},setExtend(){},setLed(_,b){x=_,b&&m.set(b)},setMicGlow(_){y=_?1:0},thump(_=1){v=Math.max(v,_)},ripple(_,b,R){(R||E.touchPanel).material.uniforms.uRipple.value.set(_.x,_.y,b)},swipe(_,b,R){E.touchPanel.material.uniforms.uSwipe.value.set(_,b,0,R)},get exploded(){return h},update(_,b,R){let T=1-Math.pow(.0015,_);h+=(f-h)*T*.9;let C=tf(h);d+=(Math.max(p,C)-d)*T*.7,r.rotation.x=-1.9*tf(d);for(let P of["L","R"]){let N=l[P],U=P==="R"?1:-1,B=Math.sin(b*1.1+(U>0?0:1.7))*.03;N.sideGroup.position.set(U*(.6+.3*C),.12+.3*C+B,.05),N.tipGroup.position.x=N.tipBase-.28*C,N.driverGroup.visible=C>.02,N.driverGroup.position.x=N.drvBase-.16*C;let H=1+v*.02;N.group.scale.set(U*H,H,H)}v*=Math.pow(.02,_);for(let[P,N]of Object.entries(e)){u[P]=(u[P]||0)+((E.hover===P?1:0)-(u[P]||0))*T,c.copy(E.accent).multiplyScalar(.13*u[P]);for(let U of N)U.emissive&&!S.has(U)&&U.emissive.copy(c)}for(let P of M){let N=P.material.uniforms;N.uTime.value=b,N.uColor.value.copy(E.accent),N.uHoverAmt.value+=((E.hover==="touch"?1:0)-N.uHoverAmt.value)*T,N.uEnabled.value+=((R.touchPanel?1:.15)-N.uEnabled.value)*T}g+=(y-g)*T;let I=g*(.55+.45*Math.sin(b*5));for(let P of S)P.emissive.copy(E.accent).multiplyScalar(I*1.6+.13*(u.mics||0));let A=R.caseBattery,w=A==null||A>=4?3:A>=2?2:1;o.forEach((P,N)=>{let U=0;x==="connected"?U=N<w?.9:0:x==="pairing"?U=Math.sin(b*12)>0?1:0:x==="charging"&&(U=N<w?.4+.6*(.5+.5*Math.sin(b*2-N*.6)):0),P.material.color.copy(m).multiplyScalar(U*3)})}};return t.traverse(_=>{_.isMesh&&_.userData.part&&E.pickables.push(_)}),E.pickables.push(...M.filter(_=>!E.pickables.includes(_))),E}var tf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var af=$t(512,.7);function MM(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new un(t);return n.colorSpace=Dt,n.anisotropy=4,n}var sf=(i,e,t=9)=>MM(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),cf={wfxm5:{body:{color:1052947,roughness:.16,clearcoat:1,clearcoatRoughness:.06},face:{color:1513499,roughness:.72,bump:.1},case:{color:1710878,roughness:.8,bump:.22},tip:"foam"},wfxm4:{body:{color:1316120,roughness:.58,clearcoat:.2,clearcoatRoughness:.5,bump:.08},face:{color:1052947,roughness:.45,clearcoat:.5},case:{color:1513499,roughness:.62,bump:.12},tip:"foam"},linkbuds:{body:{color:3421754,roughness:.82,bump:.2},face:{color:3421754,roughness:.82,bump:.2},case:{color:3619133,roughness:.82,bump:.22},tip:"silicone"}};function Dc(i){return new Ce({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?af:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new ee(5922408),sheenRoughness:.7})}var Hc=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function vM(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function EM(i){let e=cf[i];return{body:Dc(e.body),face:Dc(e.face),shell:vM(Dc(e.body),e.face),case:Dc(e.case),inner:new Ae({color:526346,roughness:.85}),foam:new Ae({color:1842464,roughness:1,bumpMap:af,bumpScale:.9}),silicone:new Ce({color:2303016,roughness:.5,sheen:.5,sheenColor:new ee(7041152)}),sleeve:new Ae({color:2002802,roughness:.45}),copper:new Ce({color:13145208,metalness:.9,roughness:.32}),roseGrille:new Ce({map:sf("#d7a894","#5a3b30",8),metalness:.7,roughness:.4}),darkGrille:new Ae({map:sf("#2c2e32","#060607",7),roughness:.7}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1})}}function Ou(i,e,t){let n=new J,s=t(new O(new me(.05,.06,.12,32).rotateZ(Math.PI/2),e.inner),"tips");s.position.x=-.04,n.add(s);let r=[];if(i==="foam")for(let c=0;c<=24;c++){let u=c/24,h=.072+.014*Math.sin(Math.min(1,u/.7)*Math.PI*.5),f=u<.7?1:Math.sqrt(Math.max(0,1-((u-.7)/.3)**2));r.push(new se(Math.max(.036,h*(.45+.55*f)),u*.17))}else for(let c=0;c<=24;c++){let u=c/24;r.push(new se(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=t(new O(new vt(r,48).rotateZ(Math.PI/2),i==="foam"?e.foam:e.silicone),"tips");o.position.x=-.06,n.add(o);let a=new O(new me(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),e.sleeve);a.position.x=i==="foam"?-.215:-.185;let l=new O(new St(.03,24).rotateY(-Math.PI/2),e.inner);return l.position.x=a.position.x-.02,n.add(a,l),n}function zu(i,e,t,n){let s=new O(rn(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),tn([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function Gu(i,e){let t=new J,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new vt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new me(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var nn=(i,e,t)=>new G(i,e,t),ku=.0058,go=(i,e)=>(i.quaternion.setFromUnitVectors(nn(0,1,0),e),i),bM=(i,e,t,n,s=.004)=>(r,o,a)=>{let l=r-i.x,c=o-i.y,u=a-i.z,h=l*e.x+c*e.y+u*e.z,d=Math.hypot(l-e.x*h,c-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s};function SM(i){let e=nn(0,1,0).addScaledVector(i,-i.y).normalize(),t=new G().crossVectors(i,e).normalize();return{up:e,fwd:t}}function Vu(i,e,t){let n=new G().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(nn(-1,0,0),n)}function TM(){let i=nn(.93,.1,.36).normalize(),e=.112,t=Et(0,0,0,.2,.214,.232),n=Et(-.09,.025,-.045,.15,.158,.158),s=nn(-.1,.04,-.06),r=nn(-.212,.074,-.112),o=Je(s.x,s.y,s.z,r.x,r.y,r.z,.05),{up:a,fwd:l}=SM(i),c=i.clone().multiplyScalar(e),u=c.clone().addScaledVector(a,-.072).addScaledVector(l,.072),h=nn(.015,.212,-.03),f=Je(h.x-.022,h.y,h.z,h.x+.022,h.y,h.z,.007);return{f:(p,x,m)=>{let g=De(t(p,x,m),n(p,x,m),.06);return g=De(g,o(p,x,m),.05),g=K(g,p*i.x+x*i.y+m*i.z-e,.024),g=K(g,-f(p,x,m),.004),g},n:i,D:e,c0:c,up:a,fwd:l,micAt:u,topMic:h,sA:s,sB:r}}function wM(i,e,t){let n=TM(),s=Ge("xm5",()=>ze(n.f,[-.3,-.24,-.29],[.17,.25,.26],ku,{mix:(x,m,g,y,v,M)=>Hc(.84,.95,y*n.n.x+v*n.n.y+M*n.n.z)*Hc(n.D-.014,n.D-.004,x*n.n.x+m*n.n.y+g*n.n.z)})),r=new J,o=t(new O(s,e.shell),"mics"),a=new J;a.quaternion.setFromUnitVectors(nn(1,0,0),n.n),a.position.copy(n.c0).addScaledVector(n.n,.0015);let l=zu(.15,.158,0,i);a.add(l);let c=e.roseGrille.clone();c.emissive=new ee(0);let u=t(go(new O(new me(.031,.031,.006,48),c),n.n),"mics");u.position.copy(n.micAt).addScaledVector(n.n,.0018);let h=go(new O(new Zt(.032,.0025,8,48).rotateX(Math.PI/2),e.copper),n.n);h.position.copy(n.micAt).addScaledVector(n.n,.0018);let f=new O(new Ht(.0045,.04,4,12).rotateZ(Math.PI/2),e.inner);f.position.copy(n.topMic).add(nn(0,-.004,0));let d=Ou("foam",e,t);Vu(d,n.sA,n.sB);let p=Gu(e,t);return p.position.set(-.08,.02,-.02),r.add(o,a,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new J,touch:l,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function RM(){let i=Dn(.02,0,0,.228,.095,.05),e=Et(-.09,-.03,.02,.15,.17,.17),t=nn(.3,.42,.86).normalize(),n=nn(0,.11,.1),s=n.clone().addScaledVector(t,.1),r=Je(n.x,n.y,n.z,s.x,s.y,s.z,.048),o=nn(-.12,-.06,.03),a=nn(-.232,-.08,.066),l=Je(o.x,o.y,o.z,a.x,a.y,a.z,.052),c=nn(.115,-.15,.09),u=Je(c.x,c.y-.008,c.z-.02,c.x,c.y+.008,c.z+.02,.011);return{f:(f,d,p)=>{let x=De(i(f,d,p),e(f,d,p),.07);return x=De(x,K(r(f,d,p),f*t.x+d*t.y+p*t.z-(s.x*t.x+s.y*t.y+s.z*t.z),.012),.04),x=De(x,l(f,d,p),.05),x=K(x,-u(f,d,p),.003),x},L:t,P1:s,sA:o,sB:a,pillAt:c}}function AM(i,e,t){let n=RM(),s=Ge("xm4",()=>ze(n.f,[-.31,-.26,-.26],[.16,.27,.27],ku,{mix:(x,m,g,y)=>Hc(.9,.97,y)*Hc(.095,.108,x)})),r=new J,o=t(new O(s,e.shell),"mics"),a=new O(new Zt(.2,.0028,8,160).rotateY(Math.PI/2),e.inner);a.position.x=.1135,r.add(a);let l=zu(.19,.19,0,i);l.position.x=.1165;let c=e.copper.clone();c.emissive=new ee(0);let u=t(go(new O(new Zt(.033,.009,12,48).rotateX(Math.PI/2),c),n.L),"mics");u.position.copy(n.P1).addScaledVector(n.L,.046);let h=go(new O(new me(.026,.026,.004,32),e.darkGrille),n.L);h.position.copy(u.position).addScaledVector(n.L,-.002);let f=t(new O(new Ht(.008,.04,4,12),c),"mics");f.material=u.material,f.position.copy(n.pillAt).add(nn(-.004,0,0)),f.rotation.x=Math.atan2(.04,.016);let d=Ou("foam",e,t);Vu(d,n.sA,n.sB);let p=Gu(e,t);return p.position.set(-.08,0,0),r.add(o,l,u,h,f,d,p),{group:r,head:o,tipGroup:d,driverGroup:p,stemGroup:new J,touch:l,micMat:u.material,tipBase:d.position.x,drvBase:p.position.x}}function CM(){let i=nn(.04,.06,-.04),e=.19,t=vn(i.x,i.y,i.z,e),n=nn(-.07,-.075,.085),s=Et(n.x,n.y,n.z,.14,.125,.145),r=nn(-.13,-.08,.1),o=nn(-.232,-.085,.122),a=Je(r.x,r.y,r.z,o.x,o.y,o.z,.05),l=(d,p,x)=>De(De(t(d,p,x),s(d,p,x),.028),a(d,p,x),.045),c=nn(.42,.05,.9).normalize(),u=Ct(l,n.clone(),c,.3),h=bM(u,c,.046,.009);return{f:(d,p,x)=>K(l(d,p,x),-h(d,p,x),.005),BC:i,RB:e,G:u,gDir:c,sA:r,sB:o}}function PM(i,e,t){let n=CM(),s=Ge("linkbuds",()=>ze(n.f,[-.3,-.23,-.26],[.26,.28,.27],ku)),r=new J,o=t(new O(s,e.body),"touch"),a=nn(1,.15,-.05).normalize(),l=zu(.14,.14,n.RB-Math.sqrt(n.RB*n.RB-.14*.14),i),c=new J;c.quaternion.setFromUnitVectors(nn(1,0,0),a),c.position.copy(n.BC).addScaledVector(a,Math.sqrt(n.RB*n.RB-.14*.14)+.0015),c.add(l);let u=e.darkGrille.clone();u.emissive=new ee(0);let h=t(go(new O(new me(.044,.044,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=Ou("silicone",e,t);Vu(f,n.sA,n.sB);let d=Gu(e,t);return d.position.set(-.1,-.08,.1),r.add(o,c,h,f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new J,touch:l,micMat:h.material,tipBase:f.position.x,drvBase:d.position.x}}var IM={wfxm5:wM,wfxm4:AM,linkbuds:PM},Nc={wfxm5:{hw:.61,hd:.31,r:.29,rr:.19,H:.66,LH:.25,dome:.025,well:[.26,.15,.17,.14],notch:!1},wfxm4:{hw:.67,hd:.36,r:.33,rr:.16,H:.62,LH:.22,dome:.05,well:[.29,.17,.18,.16],notch:!0},linkbuds:{hw:.62,hd:.3,r:.17,rr:.12,H:.74,LH:.27,dome:0,well:[.27,.16,.2,.15],notch:!0}},rf=.0105;function LM(i){let e=Nc[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,u=.028,h=.005,f=rt(t,n,s,0,o,r),d=(T,C,I)=>f(T,C,I)-(l?l*Math.max(0,Math.min(1,(C-c)/a))*Math.max(0,1-(T/t)**2):0),p=rt(t-u,n-u,s-u,c-.2,o-u-.01,Math.max(.02,r-u)),x=rt(t-u,n-u,s-u,c-.03,c+.2,.01),[m,g,y,v]=e.well,M=Et(-m,c-.03,0,g,y,v),S=Et(m,c-.03,0,g,y,v),E=At(0,c*.42,-n,.048,.015,.03,.013),_=At(0,c-h,n,.075,.011,.03,.009);return{C:e,HB:c,outer:d,base:(T,C,I)=>{let A=K(d(T,C,I),C-(c-h),.008);return A=K(A,-x(T,C,I),.008),A=K(A,-Math.min(M(T,C,I),S(T,C,I)),.02),A=K(A,-E(T,C,I),.003),e.notch&&(A=K(A,-_(T,C,I),.004)),A},lid:(T,C,I)=>K(K(d(T,C,I),c+h-C,.008),-p(T,C,I),.01)}}function DM(i,e,t){let n=LM(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(y,v,M)=>n.outer(y,v,M)<-.012?1:0,c=.03,u=Ge(`case-${i}`,()=>ze(n.base,[-s-c,-c,-r-c],[s+c,a+.02,r+c],rf,{classify:l})),h=Ge(`lid-${i}`,()=>ze(n.lid,[-s-c,a-.02,-r-c],[s+c,o+.08,r+c],rf,{classify:l}).translate(0,-a,r)),f=new J;f.position.y=-1;let d=t(new O(u,[e.case,e.inner]),"case"),p=t(new O(h,[e.case,e.inner]),"case");f.add(d);for(let y of[-Nc[i].well[0],Nc[i].well[0]])for(let v of[-.025,.025]){let M=new O(new me(.008,.008,.01,12),e.copper);M.position.set(y,a-.03-Nc[i].well[2]+.012,v),f.add(M)}let x=new J;x.position.set(0,a,-r),x.add(p),x.rotation.x=-1.9,f.add(x);let m=[],g=new Rt({color:0,toneMapped:!1});if(i==="wfxm4"){let y=new O(new Ht(.006,.12,4,12).rotateZ(Math.PI/2),g);y.position.set(0,a-.045,r+.001),f.add(y),m.push(y)}else{let y=new O(new Vt(.011,14,10),g);y.scale.z=.4,y.position.set(0,a*.6,r+.001),f.add(y),m.push(y)}for(let y of m)y.userData.part="case";return{caseGroup:f,lidPivot:x,leds:m,HB:a,D:r*2}}function Uc(i="wfxm5"){cf[i]||(i="wfxm5");let e=EM(i),t={},n=new J;n.name="sony-buds-"+i;let s=(T,C)=>{T.userData.part=C,T.castShadow=!0;let I=A=>{let w=A.clone();return A.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(w.onBeforeCompile=A.onBeforeCompile,w.customProgramCacheKey=A.customProgramCacheKey),w};T.material=Array.isArray(T.material)?T.material.map(I):I(T.material);for(let A of[T.material].flat())(t[C]||=new Set).add(A);return T},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=DM(i,e,s);n.add(r);let u={};for(let T of["L","R"]){let C=T==="R"?1:-1,I=new J;I.position.set(C*.62,.12,.05);let A=new J,w=IM[i](T,e,s);w.group.scale.x=C,A.add(w.group),A.rotation.y=-C*.35,I.add(A),n.add(I),u[T]={...w,sideGroup:I,mount:A}}n.position.y=.1,n.scale.setScalar(1.15);let h=new ee,f={},d=0,p=0,x=1,m=1,g="off",y=new ee(16777215),v=0,M=0,S=0,E=(T,C,I)=>new G(T,C,I),_=[u.L.touch,u.R.touch],b=new Set([u.L.micMat,u.R.micMat]),R={root:n,sides:u,parts:t,touchPanel:u.R.touch,touchPanels:_,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>u.R.touch.localToWorld(E(0,.06,0)),mics:()=>u.L.head.localToWorld(E(.12,.2,0)),tips:()=>u.R.tipGroup.localToWorld(E(-.22,0,0)),case:()=>r.localToWorld(E(.42,l*.6,c/2)),driver:()=>u.R.driverGroup.localToWorld(E(0,.09,0))},setExplode(T){p=T?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(T,C){g=T,C&&y.set(C)},setMicGlow(T){M=T?1:0},thump(T=1){S=Math.max(S,T)},ripple(T,C,I){(I||R.touchPanel).material.uniforms.uRipple.value.set(T.x,T.y,C)},swipe(T,C,I){R.touchPanel.material.uniforms.uSwipe.value.set(T,C,0,I)},get exploded(){return d},update(T,C,I){let A=1-Math.pow(.0015,T);d+=(p-d)*A*.9;let w=of(d);x+=(Math.max(m,w)-x)*A*.7,o.rotation.x=-1.9*of(x);for(let N of["L","R"]){let U=u[N],B=N==="R"?1:-1,H=Math.sin(C*1.1+(B>0?0:1.7))*.03;U.sideGroup.position.set(B*(.62+.3*w),.12+.3*w+H,.05),U.tipGroup.position.x=U.tipBase-.3*w,U.driverGroup.visible=w>.02,U.driverGroup.position.x=U.drvBase-.16*w;let F=1+S*.02;U.group.scale.set(B*F,F,F)}S*=Math.pow(.02,T);for(let[N,U]of Object.entries(t)){f[N]=(f[N]||0)+((R.hover===N?1:0)-(f[N]||0))*A,h.copy(R.accent).multiplyScalar(.13*f[N]);for(let B of U)B.emissive&&!b.has(B)&&B.emissive.copy(h)}for(let N of _){let U=N.material.uniforms;U.uTime.value=C,U.uColor.value.copy(R.accent),U.uHoverAmt.value+=((R.hover==="touch"?1:0)-U.uHoverAmt.value)*A,U.uEnabled.value+=((I.touchPanel?1:.15)-U.uEnabled.value)*A}v+=(M-v)*A;let P=v*(.55+.45*Math.sin(C*5));for(let N of b)N.emissive.copy(R.accent).multiplyScalar(P*1.2+.13*(f.mics||0));a.forEach(N=>{let U=0;g==="connected"?U=.9:g==="pairing"?U=Math.sin(C*12)>0?1:0:g==="charging"&&(U=.4+.6*(.5+.5*Math.sin(C*2))),N.material.color.copy(y).multiplyScalar(U*3)})}};return n.traverse(T=>{T.isMesh&&T.userData.part&&R.pickables.push(T)}),R.pickables.push(..._.filter(T=>!R.pickables.includes(T))),R}var of=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var df=$t(512,.7),Kt=(i,e,t)=>new G(i,e,t),Xu=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},lf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function ff(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new un(n);return s.colorSpace=Dt,s.anisotropy=4,s}var NM=(i,e,t=8)=>ff(128,128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),HM=i=>ff(64,64,(t,n)=>{t.clearRect(0,0,n,n),t.fillStyle="rgba(200,204,212,0.8)",t.font="600 46px 'Segoe UI', Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,n/2,n/2+2)}),xo={buds:{body:{color:1776670,roughness:.62,bump:.18},gloss:{color:657932,roughness:.07,clearcoat:1},case:{color:1842463,roughness:.66,bump:.1},cap:{rv:.045,rr:.07,rot:.35,D:.105,t:.009},dome:.012,mics:1},budsplus:{body:{color:1381912,roughness:.56,bump:.16},gloss:{color:526346,roughness:.06,clearcoat:1},case:{color:1513498,roughness:.56,bump:.16},cap:{rv:.058,rr:.066,rot:.55,D:.1,t:.009},dome:.03,mics:2}};function Bc(i){return new Ce({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.4,bumpMap:i.bump?df:null,bumpScale:i.bump||0,sheen:.12,sheenColor:new ee(5198684),sheenRoughness:.7})}function uf(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbcTwoTone",t}function UM(i){let e=xo[i];return{body:Bc(e.body),shell:uf(Bc({...e.body,clearcoat:0}),e.gloss),case:Bc(e.case),caseShell:uf(Bc(e.case),{color:789518,roughness:.8,clearcoat:0}),inner:new Ae({color:723725,roughness:.78,bumpMap:df,bumpScale:.1}),silicone:new Ce({color:1710878,roughness:.5,sheen:.1,sheenColor:new ee(3158842),side:Ft}),hole:new Ae({color:131587,roughness:.9}),gold:new Ce({color:14201438,metalness:1,roughness:.28}),grille:new Ae({map:NM("#34363b","#050506",6),roughness:.6,metalness:.4}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1}),metal:new Ae({color:2763824,roughness:.38,metalness:.85})}}var BM=(i,e,t,n)=>{let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,S=m*a-o*g,E=v*v+M*M+S*S,_=g*g*a,b=y*y*a,R=Math.sign(l)*l*l*E;return Math.sign(y)*c*b>R?Math.sqrt(E+b)*u-n:Math.sign(g)*c*_<R?Math.sqrt(E+_)*u-t:(Math.sqrt(E*c*u)+g*l)*u-t}};function FM(i,e,t,n,s){let r=n[0]-t[0],o=n[1]-t[1],a=s[0]-n[0],l=s[1]-n[1],c=t[0]-s[0],u=t[1]-s[1],h=i-t[0],f=e-t[1],d=i-n[0],p=e-n[1],x=i-s[0],m=e-s[1],g=Math.max(0,Math.min(1,(h*r+f*o)/(r*r+o*o))),y=Math.max(0,Math.min(1,(d*a+p*l)/(a*a+l*l))),v=Math.max(0,Math.min(1,(x*c+m*u)/(c*c+u*u))),M=h-r*g,S=f-o*g,E=d-a*y,_=p-l*y,b=x-c*v,R=m-u*v,T=Math.sign(r*u-o*c),C=Math.min(M*M+S*S,E*E+_*_,b*b+R*R),I=Math.min(T*(h*o-f*r),T*(d*l-p*a),T*(x*u-m*c));return-Math.sqrt(C)*Math.sign(I)}function OM(i){let e=Math.abs(i.y)>.95?Kt(0,0,1):Kt(0,1,0),t=e.clone().addScaledVector(i,-e.dot(i)).normalize(),n=new G().crossVectors(i,t).normalize();return{up:t,fwd:n}}var qu=(i,e)=>(i.quaternion.setFromUnitVectors(Kt(0,1,0),e),i),zM=.0058,Fc=Kt(-.1,-.004,.012),Oc=Kt(-.165,-.01,.02),GM=Kt(-.42,.66,-.62).normalize(),kM=Kt(-.2,.9,-.08).normalize(),Yu=(()=>{let i=GM,e=Kt(0,1,0).addScaledVector(i,-i.y).normalize(),t=new G().crossVectors(i,e).normalize();return new tt().makeBasis(i,e,t)})(),VM=kM.clone().applyMatrix4(new tt().copy(Yu).transpose()).normalize();function pf(i){let e=xo[i].cap,t=VM.clone(),n=e.D,{up:s,fwd:r}=OM(t),o=Je(0,0,-.012,0,0,.014,.172),a=BM(Kt(-.01,0,0),Fc,.162,.115),l=Je(Fc.x,Fc.y,Fc.z,Oc.x,Oc.y,Oc.z,.06),c=[0,1,2].map(d=>[e.rv*Math.cos(e.rot+d*2*Math.PI/3),e.rv*Math.sin(e.rot+d*2*Math.PI/3)]),u=(d,p,x)=>{let m=De(o(d,p,x),a(d,p,x),.07);return m=De(m,l(d,p,x),.04),K(m,d*t.x+p*t.y+x*t.z-n,.03)};return{f:u,body:u,capMix:(d,p,x)=>{let m=d*t.x+p*t.y+x*t.z-n,g=d*s.x+p*s.y+x*s.z,y=d*r.x+p*r.y+x*r.z;return(1-Xu(-.004,.0015,FM(g,y,c[0],c[1],c[2])-e.rr))*Xu(-.012,-.004,m)},n:t,D:n,up:s,fwd:r,tri:c,P:e}}function WM(i,e){let t=new J,n=e(new O(new me(.062,.07,.03,32).rotateZ(Math.PI/2),i.silicone),"tips");n.position.x=-.012,t.add(n);let s=.1,r=[];for(let c=0;c<=20;c++){let u=c/20;r.push(new se(.07+.05*Math.sin(Math.min(1,u*1.12)*Math.PI*.68)*(1-.28*u*u),u*s))}for(let c=1;c<=8;c++){let u=c/8;r.push(new se(.115-u*.075,s-Math.sin(u*Math.PI)*.01-u*.012))}let o=e(new O(new vt(r,56).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.03,o.scale.z=.8,t.add(o);let a=new O(new St(.036,28).rotateY(-Math.PI/2),i.grille);a.position.x=-.03-s+.018;let l=new O(new me(.04,.04,.05,28,1,!0).rotateZ(Math.PI/2),i.inner);return l.position.x=a.position.x+.025,t.add(a,l),t}function XM(i,e,t,n,s,r){let o=new G().crossVectors(n,s).normalize(),a=new G().crossVectors(o,n).normalize(),l=28,c=12,u=[],h=[];for(let d=0;d<=l;d++){let p=d/l,x=p*r,m=n.clone().multiplyScalar(Math.cos(x)).addScaledVector(a,Math.sin(x)),g=Ct(t,Kt(0,0,0),m,.4).length(),y=(.016+.05*Math.sin(Math.PI*Math.pow(p,.7)))*.5,v=.012*(.5+.5*Math.sin(Math.PI*p));for(let M=0;M<c;M++){let S=M/c*Math.PI*2,E=m.clone().multiplyScalar(g+.003+.004*Math.sin(Math.PI*p)+v*(.55+.45*Math.sin(S))).addScaledVector(o,Math.cos(S)*y);u.push(E.x,E.y,E.z)}}for(let d=0;d<l;d++)for(let p=0;p<c;p++){let x=d*c+p,m=d*c+(p+1)%c,g=(d+1)*c+p,y=(d+1)*c+(p+1)%c;h.push(x,g,m,m,g,y)}let f=new Ot;return f.setAttribute("position",new je(u,3)),f.setIndex(h),f.computeVertexNormals(),e(new O(f,i.silicone),"tips")}function qM(i,e){let t=new J,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new O(new vt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new me(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}function YM(i,e,t){let{tri:n,P:s,n:r,up:o,fwd:a}=i,l=[],c=72;for(let M=0;M<c;M++){let S=M/c*Math.PI*2,E=Math.cos(S),_=Math.sin(S),b=n[0],R=-1e9;for(let T of n){let C=T[0]*E+T[1]*_;C>R&&(R=C,b=T)}l.push([b[0]+s.rr*E,b[1]+s.rr*_])}let u=(s.rv+s.rr)*1.18,h=[0,0,0],f=[.5,.5],d=[];for(let[M,S]of l)h.push(0,M,S),f.push(.5+M/(2*u),.5+S/(2*u));for(let M=0;M<c;M++)d.push(0,1+M,1+(M+1)%c);let p=new Ot;p.setAttribute("position",new je(h,3)),p.setAttribute("uv",new je(f,2)),p.setIndex(d);let x=tn([13,13]);x.side=Ft;let m=new O(p,x);m.userData.part="touch",m.userData.side=e==="R"?1:0,m.renderOrder=2;let g=new J;g.quaternion.setFromRotationMatrix(new tt().makeBasis(r,o,a)),g.position.copy(r).multiplyScalar(s.D+.0015),g.add(m);let y=l.map(([M,S])=>new G(.0012,M*1,S*1)),v=new O(new qn(new In(y,!0),160,.0028,6,!0),t.hole);return v.scale.setScalar(1),g.add(v),{holder:g,touch:m}}function ZM(i,e,t,n){let s=pf(i),{n:r,D:o,up:a,fwd:l,P:c}=s,u=Ge(`gbc-bud-${i}`,()=>ze(s.f,[-.3,-.26,-.26],[.26,.26,.26],zM,{mix:(U,B,H,F,k,j)=>s.capMix(U,B,H)})),h=new J,f=n(new O(u,t.shell),"mics"),{holder:d,touch:p}=YM(s,e,t),x=t.hole.clone();x.emissive=new ee(0);let m=(U,B=Kt(0,0,0))=>{let H=U.clone().normalize(),F=Ct(s.body,B,H,.4),k=.004,j=Kt(s.body(F.x+k,F.y,F.z)-s.body(F.x-k,F.y,F.z),s.body(F.x,F.y+k,F.z)-s.body(F.x,F.y-k,F.z),s.body(F.x,F.y,F.z+k)-s.body(F.x,F.y,F.z-k)).normalize();return{p:F,nrm:j}},g=(U,B,H=6e-4)=>(U.position.copy(B.p).addScaledVector(B.nrm,H),qu(U,B.nrm),U),y=[],v=m(Kt(-.12,-.1,1));y.push(n(g(new O(new me(.0085,.0085,.004,16),x),v),"mics"));let M=g(new O(new Zt(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),v,5e-4);if(h.add(M),xo[i].mics===2){let U=m(Kt(.05,.85,.4));y.push(n(g(new O(new me(.0085,.0085,.004,16),x),U),"mics")),h.add(g(new O(new Zt(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),U,5e-4))}let S=m(Kt(-.4,-.55,.78)),E=g(new O(new Ht(.0075,.038,4,10).rotateZ(Math.PI/2),t.hole),S,5e-4);E.rotation.z+=0;let _=new Bt().setFromUnitVectors(Kt(0,1,0),S.nrm);E.quaternion.copy(_).multiply(new Bt().setFromEuler(new _n(Math.PI/2,0,.5))),E.scale.set(1,1,.3),E.position.copy(S.p).addScaledVector(S.nrm,-.001);let b=Kt(-.5,-.05,-.86).normalize(),R=m(b),T=new J,C=new G().crossVectors(R.nrm,Kt(0,1,0)).normalize(),I=new G().crossVectors(C,R.nrm).normalize();for(let[U,B]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let H=new O(new me(.0078,.0078,.004,14),t.gold);H.position.copy(R.p).addScaledVector(C,U).addScaledVector(I,B).addScaledVector(R.nrm,4e-4),qu(H,R.nrm),T.add(H)}let A=WM(t,n);A.position.copy(Oc).add(Kt(.035,0,0));let w=XM(t,n,s.body,Kt(-.74,-.2,-.64).normalize(),Kt(.18,.22,-.96).normalize(),1.2),P=qM(t,n);P.position.set(-.04,0,0);let N=new Jt;return h.add(f,d,...y,E,T,A,w,P),{group:h,head:f,tipGroup:A,driverGroup:P,stemGroup:new J,touch:p,micMat:x,mics:y,tipBase:A.position.x,drvBase:P.position.x,shieldAnchor:N,S:s,contact:R,cu:C,cv:I}}var mf={hw:.675,hd:.373,H:.51,LH:.205,rr:.125},hf=.0105,Wu=Kt(.335,.3,-.02),gf=()=>new tt().makeTranslation(Wu.x,Wu.y,Wu.z).multiply(Yu);function JM(i){let{hw:e,hd:t,H:n,LH:s,rr:r}=mf,o=n-s,a=.028,l=.005,c=xo[i].dome,u=rt(e,t,t-.002,0,n,r),h=(A,w,P)=>u(A,w,P)-c*Math.max(0,Math.min(1,(w-o)/s))*Math.max(0,1-(A/e)**2),f=rt(e-a,t-a,t-a-.002,o-.2,n-.058,Math.max(.02,r-a)),d=rt(e-a,t-a,t-a-.002,o-.034,o+.2,.012),p=pf(i),x=gf().invert().elements,m=(A,w,P,N)=>{N[0]=x[0]*A+x[4]*w+x[8]*P+x[12],N[1]=x[1]*A+x[5]*w+x[9]*P+x[13],N[2]=x[2]*A+x[6]*w+x[10]*P+x[14]},g=Je(-.2,-.01,.02,-.3,-.014,.026,.115),y=[0,0,0],v=.012,M=(A,w,P)=>{m(A,w,P,y);let N=p.f(y[0],y[1],y[2])-v,U=g(y[0],y[1],y[2])-v*.4;return De(N,U,.04)},S=(A,w,P)=>A>=0?M(A,w,P):M(-A,w,P),E=At(0,o-.042,t*.52,.05,.026,.012,.01),_=At(0,o-.045,t+.01,.19,.03,.035,.03),b=(A,w,P)=>{let N=K(h(A,w,P),w-(o-l),.008);return N=K(N,-d(A,w,P),.008),N<.1&&w>.02&&(N=K(N,-S(A,w,P),.022)),N=K(N,-E(A,w,P),.004),N=K(N,-_(A,w,P),.01),N},R=A=>{let w=Kt(A,n-.058,-.03);return(P,N,U)=>{let B=(P-w.x)/.2,H=(N-w.y)/.045,F=(U-w.z)/.21;return(Math.hypot(B,H,F)-1)*.045}},T=R(-.335),C=R(.335);return{HB:o,outer:h,base:b,lid:(A,w,P)=>{let N=K(K(h(A,w,P),o+l-w,.008),-f(A,w,P),.01);return w>n-.1&&(N=K(N,-Math.min(T(A,w,P),C(A,w,P)),.02)),N},S:p,T:a}}function $M(i,e,t,n){let{hw:s,hd:r,H:o}=mf,a=JM(i),l=a.HB,c=(_,b,R)=>Xu(.004,.016,-a.outer(_,b,R)),u=.03,h=Ge(`gbc-case-${i}`,()=>ze(a.base,[-s-u,-u,-r-u],[s+u,l+.02,r+u],hf,{mix:c})),f=Ge(`gbc-lid-${i}`,()=>ze(a.lid,[-s-u,l-.02,-r-u],[s+u,o+.08,r+u],hf,{mix:c}).translate(0,-l,r)),d=new J;d.position.y=-1;let p=t(new O(h,e.caseShell),"case"),x=t(new O(f,e.caseShell),"case");d.add(p);let m=t(new O(new me(.03,.03,.3,24).rotateZ(Math.PI/2),e.metal),"case");m.position.set(0,l-.004,-r+.012),d.add(m);for(let _ of[-1,1]){let b=t(new O(new Yt(.07,.05,.05),e.case),"case");b.position.set(_*.19,l-.01,-r+.016),d.add(b)}for(let _ of["L","R"]){let b=new J;n(b,_),d.add(b),b.userData.side=_,b.userData.pinsAt=!0}let g=[];for(let[_,b]of[["L",-.13],["R",.13]]){let R=new O(new Fn(.06,.06).rotateX(-Math.PI/2),new Rt({map:HM(_),transparent:!0,depthWrite:!1,opacity:.85}));R.position.set(b,l-.034+.0012,r*.52),d.add(R),g.push(R)}let y=new J;y.position.set(0,l,-r),y.add(x),y.rotation.x=-1.9,d.add(y);let v=new O(new Yt(.16,.012,.045),e.metal);v.position.set(0,.008,.012),y.add(v);let M=[],S=(_,b,R,T,C)=>{let I=new O(new Vt(_,14,10),new Rt({color:0,toneMapped:!1}));return I.scale.z=C,I.position.set(b,R,T),I.userData.part="case",d.add(I),M.push(I),I};return S(.0095,0,l-.034+.001,-r*.45,1).scale.set(1,.4,1),S(.011,0,l-.155,r-.004,.4).scale.set(1,1,.4),{caseGroup:d,lidPivot:y,leds:M,HB:l,D:r*2}}function Zu(i="buds"){xo[i]||(i="buds");let e=UM(i),t={},n=new J;n.name="galaxy-buds-"+i;let s=(N,U)=>{N.userData.part=U,N.castShadow=!0;let B=H=>{let F=H.clone();return H.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(F.onBeforeCompile=H.onBeforeCompile,F.customProgramCacheKey=H.customProgramCacheKey),F};N.material=Array.isArray(N.material)?N.material.map(B):B(N.material);for(let H of[N.material].flat())(t[U]||=new Set).add(H);return N},r=gf(),o=new tt().makeScale(-1,1,1),a=N=>N==="R"?r.clone():o.clone().multiply(r),l={},c=(N,U)=>{l[U]=N},{caseGroup:u,lidPivot:h,leds:f,HB:d,D:p}=$M(i,e,s,c);n.add(u);let x={},m={};for(let N of["L","R"]){let U=N==="R"?1:-1,B=ZM(i,N,e,s);m[N]=B;let H=l[N];H.matrixAutoUpdate=!1,H.matrix.copy(a(N)),H.matrixWorldNeedsUpdate=!0;for(let[he,He]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let bt=new O(new me(.0085,.0085,.016,14),e.gold);bt.position.copy(B.contact.p).addScaledVector(B.cu,he).addScaledVector(B.cv,He).addScaledVector(B.contact.nrm,.0105),qu(bt,B.contact.nrm),H.add(bt)}let F=new J,k=new J,j=a(N),re=new G,q=new Bt,ne=new G;if(j.decompose(re,q,ne),ne.x<0||ne.y<0||ne.z<0){let he=o.clone().multiply(Yu).multiply(o);q.setFromRotationMatrix(he)}let ae=new J;F.position.copy(re),F.position.y+=u.position.y,k.quaternion.copy(q),B.group.scale.setScalar(1);let fe=new J;fe.scale.x=U,fe.add(B.group),k.add(fe),k.add(B.shieldAnchor),ae.add(k),F.add(ae),n.add(F),x[N]={...B,sideGroup:F,mount:ae,tilt:k,shieldSize:[.37,.38,.38],rest:re.clone()}}n.position.y=.1,n.scale.setScalar(1.3);let g=new ee,y={},v=0,M=0,S=1,E=1,_="off",b=new ee(16777215),R=0,T=0,C=0,I=[x.L.touch,x.R.touch],A=new Set([x.L.micMat,x.R.micMat]);for(let N of Object.values(x))for(let U of N.mics)U.material.emissive=new ee(0),A.add(U.material);let w=Kt,P={root:n,sides:x,parts:t,touchPanel:x.R.touch,touchPanels:I,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.37,.38,.38],ringScale:.5,views:{home:{az:.45,polar:1.1,r:6},sound:{az:.45,polar:1.1,r:6},controls:{az:1.2,polar:1.2,r:4.8},device:{az:-.3,polar:1,r:5.6},explode:{az:.6,polar:1.05,r:7},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(w(0,.05,0)),mics:()=>x.L.head.localToWorld(w(.05,.12,.12)),tips:()=>x.R.tipGroup.localToWorld(w(-.15,0,0)),case:()=>u.localToWorld(w(.3,d*.5,p/2)),driver:()=>x.R.driverGroup.localToWorld(w(0,.08,0))},setExplode(N){M=N?1:0},toggleSwivel(){E=E?0:1},setExtend(){},setLed(N,U){_=N,U&&b.set(U)},setMicGlow(N){T=N?1:0},thump(N=1){C=Math.max(C,N)},ripple(N,U,B){(B||P.touchPanel).material.uniforms.uRipple.value.set(N.x,N.y,U)},swipe(N,U,B){P.touchPanel.material.uniforms.uSwipe.value.set(N,U,0,B)},get exploded(){return v},update(N,U,B){let H=1-Math.pow(.0015,N);v+=(M-v)*H*.9;let F=lf(v);S+=(Math.max(E,F)-S)*H*.7,h.rotation.x=-1.9*lf(S);for(let j of["L","R"]){let re=x[j],q=j==="R"?1:-1,ne=F*Math.sin(U*1.1+(q>0?0:1.7))*.02;re.sideGroup.position.set(re.rest.x+q*.34*F,re.rest.y+u.position.y+.4*F+ne,re.rest.z+.08*F),re.tipGroup.position.x=re.tipBase-.3*F,re.driverGroup.visible=F>.02,re.driverGroup.position.x=re.drvBase-.16*F;let ae=1+C*.02;re.group.scale.setScalar(ae)}C*=Math.pow(.02,N);for(let[j,re]of Object.entries(t)){y[j]=(y[j]||0)+((P.hover===j?1:0)-(y[j]||0))*H,g.copy(P.accent).multiplyScalar(.13*y[j]);for(let q of re)q.emissive&&!A.has(q)&&q.emissive.copy(g)}for(let j of I){let re=j.material.uniforms;re.uTime.value=U,re.uColor.value.copy(P.accent),re.uHoverAmt.value+=((P.hover==="touch"?1:0)-re.uHoverAmt.value)*H,re.uEnabled.value+=((B.touchPanel?1:.15)-re.uEnabled.value)*H}R+=(T-R)*H;let k=R*(.55+.45*Math.sin(U*5));for(let j of A)j.emissive.copy(P.accent).multiplyScalar(k*1.2+.13*(y.mics||0));f.forEach(j=>{let re=0;_==="connected"?re=.9:_==="pairing"?re=Math.sin(U*12)>0?1:0:_==="charging"&&(re=.4+.6*(.5+.5*Math.sin(U*2))),j.material.color.copy(b).multiplyScalar(re*3)})}};return n.traverse(N=>{N.isMesh&&N.userData.part&&P.pickables.push(N)}),P.pickables.push(...I.filter(N=>!P.pickables.includes(N))),P}var _f=$t(512,.7),Ue=(i,e,t)=>new G(i,e,t),xs=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Mf={pro:{body:{color:1513500,roughness:.5,bump:.12,clearcoat:.15,clearcoatRoughness:.5},plateA:{color:328967,roughness:.07,clearcoat:1,clearcoatRoughness:.03},plateB:{color:3421758,roughness:.13,metalness:.85,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.82,bump:.16},inner:{color:2369066,roughness:.76,bump:.08},tip:1316120},buds2:{body:{color:1974051,roughness:.62,bump:.1},plateA:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04,metalness:.15},plateB:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.8,bump:.14},inner:{color:2369066,roughness:.76,bump:.07},tip:1447706},buds2pro:{body:{color:2631981,roughness:.74,bump:.16},plateA:{color:2631981,roughness:.74,bump:.16},plateB:{color:2631981,roughness:.74,bump:.16},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.1},tip:1381913},fe:{body:{color:2829360,roughness:.72,bump:.14},plateA:{color:2303015,roughness:.58,bump:.05},plateB:{color:3816257,roughness:.2,clearcoat:.8,clearcoatRoughness:.12},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.08},tip:1381913}};function zc(i){return new Ce({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?_f:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new ee(5592405),sheenRoughness:.7})}function KM(i,e,t){let n=zc({...i,clearcoat:Math.max(i.clearcoat||0,.001)}),s=new ee(e.color),r=new ee(t.color);return n.onBeforeCompile=o=>{o.uniforms.uCA={value:s},o.uniforms.uCB={value:r},o.uniforms.uRA={value:[e.roughness,t.roughness]},o.uniforms.uMA={value:[e.metalness||0,t.metalness||0]},o.uniforms.uCC={value:[e.clearcoat||0,t.clearcoat||0]},o.uniforms.uCCR={value:[e.clearcoatRoughness??.1,t.clearcoatRoughness??.1]},o.vertexShader=`attribute float aP;
attribute float aB;
varying float vP;
varying float vB;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = aP; vB = aB;`);let a=ct.normal_fragment_maps.replace(/dHdxy_fwd\(\)/g,"dHdxy_fwd() * (1.0 - vP)");o.fragmentShader=`uniform vec3 uCA;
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
#endif`)},n.customProgramCacheKey=()=>"gbpBlend3",n}function jM(i){let e=Mf[i];return{body:zc(e.body),shell:KM(e.body,e.plateA,e.plateB),case:zc(e.case),inner:zc(e.inner),dark:new Ae({color:394759,roughness:.85}),silicone:new Ce({color:e.tip,roughness:.5,sheen:.5,sheenColor:new ee(7041152)}),sleeve:new Ae({color:855568,roughness:.5}),gold:new Ce({color:14266970,metalness:1,roughness:.28}),grille:new Ae({color:1381914,roughness:.75,bumpMap:_f,bumpScale:.6}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1}),hinge:new Ae({color:855568,roughness:.45,metalness:.4})}}var Gi=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s};function QM(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,S=m*a-o*g,E=v*v+M*M+S*S,_=g*g*a,b=y*y*a,R=Math.sign(l)*l*l*E;return Math.sign(y)*c*b>R?Math.sqrt(E+b)*u-n:Math.sign(g)*c*_<R?Math.sqrt(E+_)*u-t:(Math.sqrt(E*c*u)+g*l)*u-t}}function $u(i,e,t){let n=new tt().makeRotationFromQuaternion(e.clone().invert()).elements;return(s,r,o)=>{let a=s-t.x,l=r-t.y,c=o-t.z;return i(t.x+n[0]*a+n[4]*l+n[8]*c,t.y+n[1]*a+n[5]*l+n[9]*c,t.z+n[2]*a+n[6]*l+n[10]*c)}}function Gc(i,e=0){i=i.clone().normalize();let t=Ue(0,1,0).addScaledVector(i,-i.y).normalize(),n=new G().crossVectors(i,t).normalize(),s=Math.cos(e),r=Math.sin(e),o=t.clone().multiplyScalar(s).addScaledVector(n,r),a=new G().crossVectors(i,o).normalize();return{n:i,up:o,side:a}}var ev=(i,e,t,n,s)=>{let r=Math.min(n,s);return(o,a,l)=>{let c=o-i.x,u=a-i.y,h=l-i.z,f=(c*e.x+u*e.y+h*e.z)/n,d=(c*t.x+u*t.y+h*t.z)/s;return(Math.hypot(f,d)-1)*r}},tv=(i,e,t,n=.004)=>(s,r,o)=>{let a=i(s,r,o),l=Math.max(e(s,r,o),-(a+t));return K(a,-l,n)},ys=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return vn(s.x,s.y,s.z,t)},nv=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return Je(o.x,o.y,o.z,a.x,a.y,a.z,n)};function iv(i,e){let t=i.attributes.position.array,n=i.attributes.normal.array,s=t.length/3,r=new Float32Array(s),o=new Float32Array(s);for(let a=0;a<s;a++){let l=e(t[a*3],t[a*3+1],t[a*3+2],n[a*3],n[a*3+1],n[a*3+2]);r[a]=l[0],o[a]=l[1]}return i.setAttribute("aP",new sn(r,1)),i.setAttribute("aB",new sn(o,1)),i}var Ku=(i,e,t,n)=>(s,r,o)=>K(i(s,r,o),-(s*e.x+r*e.y+o*e.z)-t,n),Kn=(i,e,t,n=.4)=>Ct(i,e,t,n);function sv(i,e,{r0:t=.055,dome:n=.088,len:s=.12,oval:r=1}={}){let o=new J,a=e(new O(new me(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");a.position.x=-.03,a.scale.z=r,o.add(a);let l=[],c=t*.72;for(let d=0;d<=32;d++){let p=d/32,x=p<.6?t*.95+(n-t*.95)*Math.sin(p/.6*Math.PI*.5):c+(n-c)*Math.sqrt(Math.max(0,1-((p-.6)/.4)**2));l.push(new se(x,p*s))}let u=e(new O(new vt(l,48).rotateZ(Math.PI/2),i.silicone),"tips");u.position.x=-.05,u.scale.z=r,o.add(u);let h=new O(new me(t*.75,t*.75,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);h.position.x=-.05-s+0,h.scale.z=r;let f=new O(new St(t*.6,24).rotateY(-Math.PI/2),i.dark);return f.position.x=h.position.x-.022,f.scale.z=r,o.add(h,f),o}function rv(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Ue(-1,0,0),t)}function Ju(i,e,t,n,s){let r=s||((a,l)=>t*(1-Math.min(1,a*a+l*l))),o=new O(rn(i,e,2.2,r,{rings:12,seg:72}),tn([12,12]));return o.rotation.y=Math.PI/2,o.userData.part="touch",o.userData.side=n==="R"?1:0,o.renderOrder=2,o}function ov(i,e){let t=new J;return t.quaternion.setFromRotationMatrix(new tt().makeBasis(i.n,i.up,i.side)),t.position.copy(e),t}function av(i,e,t){let n=new J,s=[];for(let o=0;o<=16;o++)s.push(new se(.01+o/16*.085,-.016*Math.pow(1-o/16,1.5)));n.add(e(new O(new vt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new O(new me(.036,.036,.03,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.026,n.add(r),n.quaternion.setFromUnitVectors(Ue(1,0,0),t),n.visible=!1,n}var cv=.007,lv=[-.3,-.27,-.27],uv=[.17,.27,.27];function kc(i,e,t,n,s,r,o=0){let a=[Je(i.x,i.y,i.z,s.x,s.y,s.z,r)];return o&&a.push(Je(i.x,i.y,i.z+o,s.x,s.y,s.z+o,r),Je(i.x,i.y,i.z-o,s.x,s.y,s.z-o,r)),(l,c,u)=>{let h=a[0](l,c,u);for(let f of a.slice(1))h=De(h,f(l,c,u),.012);return h}}function hv(){let i=Gc(Ue(.9,.22,-.26),.5),e=new Bt().setFromUnitVectors(Ue(1,0,0),i.n),t=Ku($u(Gi(Ue(0,0,0),.155,.2,.19),e,Ue(0,0,0)),i.n,.118,.03),n=Ue(-.06,-.06,.05),s=Ue(-.13,-.09,.08),r=Ue(-.16,-.105,.09),o=kc(n,s,.1,.07,r,.068,.016),a=sr(.05,t,o),l=.17,c=.108,u=i.n.clone().multiplyScalar(Math.cos(l)).addScaledVector(i.side,Math.sin(l)),h=i.n.clone().multiplyScalar(Math.cos(l)).addScaledVector(i.side,-Math.sin(l)),f=(E,_,b)=>E*u.x+_*u.y+b*u.z-c,d=(E,_,b)=>E*h.x+_*h.y+b*h.z-c,p=(E,_,b)=>K(f(E,_,b),d(E,_,b),.004);{let E=a;a=(_,b,R)=>K(E(_,b,R),p(_,b,R),.016)}let x=Kn(a,Ue(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,.82).normalize(),.5),m=Kn(a,Ue(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),g=ys(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,.85).normalize(),.0075,.016),y=ys(m,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.0065,.014),v=(E,_,b)=>K(K(a(E,_,b),-g(E,_,b),.002),-y(E,_,b),.002),M=(E,_,b)=>{let R=f(E,_,b),T=d(E,_,b);return[xs(-.0042,-.0012,Math.max(R,T)),xs(-.0035,.0035,T-R)]},S=i.n.clone().multiplyScalar(c/Math.cos(l));return{f:v,weights:M,F:i,tOrigin:S,A:n,B:s,E:r,topMic:x,lowMic:m,touch:{a:.115,b:.135,zFn:(E,_)=>-Math.tan(l)*Math.abs(E)*.115+Math.tan(l)*0+0},micPos:x,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1.1},drvAt:Ue(-.07,-.04,.03),drvN:i.n,pins:[],sensor:null}}function dv(){let i=Gc(Ue(.92,.12,-.3),-.35),e=Ue(0,-.035,.03),t=Ue(.015,.05,-.04),n=QM(e,t,.165,.138),s=Gi(Ue(-.06,-.03,.03),.11,.15,.15),r=Ue(-.08,-.065,.055),o=Ue(-.13,-.09,.08),a=Ue(-.16,-.105,.09),l=kc(r,o,.085,.068,a,.068),c=sr(.045,sr(.06,n,s),l),u=(y,v,M)=>y*i.n.x+v*i.n.y+M*i.n.z-.002,h=Kn(c,Ue(0,0,0),i.n.clone().addScaledVector(i.up,.62).addScaledVector(i.side,.12).normalize(),.5),f=Kn(c,Ue(0,0,0),i.n.clone().addScaledVector(i.up,-.62).addScaledVector(i.side,.05).normalize(),.5),d=ys(h,i.n.clone().addScaledVector(i.up,.62).normalize(),.0072,.015),p=ys(f,i.n.clone().addScaledVector(i.up,-.62).normalize(),.0064,.013),x=(y,v,M)=>K(K(c(y,v,M),-d(y,v,M),.002),-p(y,v,M),.002),m=(y,v,M)=>[xs(-7e-4,7e-4,u(y,v,M)),0],g=Kn(c,Ue(0,0,0),i.n,.5);return{f:x,weights:m,F:i,tOrigin:g,A:e,B:o,E:a,mic1:h,mic2:f,touch:{a:.115,b:.13,dome:.03},micPos:h,tipDir:a.clone().sub(o).normalize(),tipAt:a,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ue(-.04,-.03,.02),drvN:i.n}}function fv(){let i=Gc(Ue(.95,.14,-.27),-.55),e=new Bt().setFromUnitVectors(Ue(1,0,0),i.n),t=Ku($u(Gi(Ue(.005,0,0),.155,.188,.178),e,Ue(0,0,0)),i.n,.118,.03),n=Ue(-.06,-.055,.045),s=Ue(-.13,-.09,.08),r=Ue(-.16,-.105,.09),o=kc(n,s,.095,.068,r,.068),a=sr(.045,t,o),l=Kn(a,Ue(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.55).addScaledVector(i.side,.42).normalize(),.5),c=Kn(a,Ue(0,0,0),i.n.clone().multiplyScalar(.7).addScaledVector(i.up,.8).addScaledVector(i.side,-.1).normalize(),.5),u=nv(l,c,i.n.clone().multiplyScalar(.8).addScaledVector(i.up,.45).normalize(),.0125,.012),h=Kn(a,Ue(0,0,0),i.n.clone().multiplyScalar(.75).addScaledVector(i.up,-.45).addScaledVector(i.side,-.4).normalize(),.5),f=ys(h,i.n.clone().multiplyScalar(.85).addScaledVector(i.up,-.3).normalize(),.0068,.014),d=(x,m,g)=>K(K(a(x,m,g),-u(x,m,g),.003),-f(x,m,g),.002),p=Kn(a,Ue(0,0,0),i.n,.5);return{f:d,weights:null,F:i,tOrigin:p,A:n,B:s,E:r,slotA:l,slotB:c,pinP:h,touch:{a:.115,b:.13,dome:.03},micPos:l.clone().lerp(c,.5),tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ue(-.05,-.03,.025),drvN:i.n}}function pv(){let i=Gc(Ue(.95,.12,-.28),-.4),e=new Bt().setFromUnitVectors(Ue(1,0,0),i.n),t=Ku($u(Gi(Ue(.005,0,0),.155,.188,.18),e,Ue(0,0,0)),i.n,.118,.03),n=Ue(-.06,-.055,.045),s=Ue(-.13,-.09,.08),r=Ue(-.16,-.105,.09),o=kc(n,s,.095,.07,r,.068),a=sr(.042,t,o),l=Kn(a,Ue(0,0,0),i.n,.5),c=l.clone(),u=ev(c,i.side,i.up,.098,.122),h=(S,E,_)=>Math.max(u(S,E,_),-((S-c.x)*i.n.x+(E-c.y)*i.n.y+(_-c.z)*i.n.z+.03)),f=.01,d=tv(a,h,f,.006),p=Kn(a,Ue(0,0,0),i.n.clone().multiplyScalar(.62).addScaledVector(i.up,.1).addScaledVector(i.side,.78).normalize(),.5),x=Kn(a,Ue(0,0,0),i.n.clone().multiplyScalar(.55).addScaledVector(i.up,-.82).addScaledVector(i.side,.1).normalize(),.5),m=ys(p,i.n.clone().multiplyScalar(.6).addScaledVector(i.side,.8).normalize(),.0062,.013),g=ys(x,i.n.clone().multiplyScalar(.5).addScaledVector(i.up,-.85).normalize(),.006,.013),y=(S,E,_)=>K(K(d(S,E,_),-m(S,E,_),.002),-g(S,E,_),.002),v=i.up.clone().multiplyScalar(.8).addScaledVector(i.side,.6).normalize();return{f:y,weights:(S,E,_)=>{let b=xs(-.03,-.012,(S-c.x)*i.n.x+(E-c.y)*i.n.y+(_-c.z)*i.n.z),R=(1-xs(-.008,-.001,h(S,E,_)))*b,T=1-xs(-.006,-.002,a(S,E,_)),C=(S-c.x)*v.x+(E-c.y)*v.y+(_-c.z)*v.z,I=(S-c.x)*i.side.x+(E-c.y)*i.side.y+(_-c.z)*i.side.z;return[R*T,xs(-.004,.004,C+.45*I)]},F:i,tOrigin:l.clone().addScaledVector(i.n,-f),A:n,B:s,E:r,mic1:p,mic2:x,touch:{a:.09,b:.114,dome:.016},micPos:p,tipDir:r.clone().sub(s).normalize(),tipAt:r,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ue(-.05,-.03,.025),drvN:i.n,panelC:c,recessDepth:f,wing:[Ue(-.035,.1,-.1),Ue(-.055,.155,-.135),Ue(-.03,.205,-.155)]}}var mv={pro:hv,buds2:dv,buds2pro:fv,fe:pv};function gv(i,e,t,n){let s=mv[i](),r=Ge(`gbp-${i}-bud`,()=>{let M=ze(s.f,lv,uv,cv);return s.weights?iv(M,s.weights):M}),o=new J,a=n(new O(r,s.weights?t.shell:t.body),"touch");if(o.add(a),s.wing){let M=new In(s.wing,!1,"centripetal"),S=new O(new qn(M,28,.014,8,!1),t.silicone);S.scale.set(.72,1,.72),o.add(S)}let l=s.touch,c=ov(s.F,Ue(0,0,0)),u;i==="pro"?(u=Ju(l.a,l.b,0,e,M=>-Math.tan(.17)*Math.abs(M)*l.a),c.position.copy(s.tOrigin).addScaledVector(s.F.n,.0018)):i==="fe"?(u=Ju(l.a,l.b,0,e,(M,S)=>l.dome*(1-Math.min(1,M*M+S*S))-l.dome),c.position.copy(s.tOrigin).addScaledVector(s.F.n,.0016)):(u=Ju(l.a,l.b,l.dome,e),c.position.copy(s.tOrigin).addScaledVector(s.F.n,-l.dome+.0016)),c.add(u),o.add(c);let h=t.dark.clone();h.emissive=new ee(0);let f=[],d=(M,S,E)=>{let _=n(new O(new me(E,E,.004,20),h),"mics");return f.push(_.material),_.quaternion.setFromUnitVectors(Ue(0,1,0),S),_.position.copy(M).addScaledVector(S,-.012),o.add(_),_},p=s.F;if(i==="pro")d(s.topMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,.85).normalize(),.0062),d(s.lowMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0055);else if(i==="buds2")d(s.mic1,p.n.clone().addScaledVector(p.up,.62).normalize(),.006),d(s.mic2,p.n.clone().addScaledVector(p.up,-.62).normalize(),.0054);else if(i==="buds2pro"){let M=n(new O(new Ht(.0095,s.slotA.distanceTo(s.slotB),6,14),h),"mics");f.push(M.material);let S=s.slotB.clone().sub(s.slotA).normalize(),E=p.n.clone().multiplyScalar(.8).addScaledVector(p.up,.45).normalize();M.quaternion.setFromUnitVectors(Ue(0,1,0),S),M.scale.setScalar(1),M.position.copy(s.slotA).lerp(s.slotB,.5).addScaledVector(E,-.0125),o.add(M),d(s.pinP,p.n.clone().multiplyScalar(.85).addScaledVector(p.up,-.3).normalize(),.0055)}else d(s.mic1,p.n.clone().multiplyScalar(.6).addScaledVector(p.side,.8).normalize(),.005),d(s.mic2,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0048);let x=(M,S)=>{let E=S.clone().normalize(),_=Ct(s.f,M,E,.5),b=.004,R=Ue(s.f(_.x+b,_.y,_.z)-s.f(_.x-b,_.y,_.z),s.f(_.x,_.y+b,_.z)-s.f(_.x,_.y-b,_.z),s.f(_.x,_.y,_.z+b)-s.f(_.x,_.y,_.z-b)).normalize();return{p:_,n:R}},m=(M,S,E,_=8e-4)=>{let b=new O(M,S);return b.quaternion.setFromUnitVectors(Ue(0,1,0),E.n),b.position.copy(E.p).addScaledVector(E.n,_),o.add(b),b},g=s.inner||{sensor:Ue(-.3,0,-.02),pins:[Ue(-.3,.07,-.07),Ue(-.3,.07,-.025)]};m(new me(.0125,.0125,.003,24),t.dark,x(Ue(-.02,g.sensor.y,g.sensor.z),Ue(-1,0,0)));for(let M of g.pins)m(new me(.0085,.0085,.004,16),t.gold,x(Ue(-.02,M.y,M.z),Ue(-1,-.1,0)));let y=sv(t,n,s.tipOpts);rv(y,s.tipAt,s.tipDir);let v=av(t,n,s.drvN);return v.position.copy(s.drvAt),o.add(y,v),{group:o,head:a,tipGroup:y,driverGroup:v,stemGroup:new J,touch:u,micMats:f,tipBase:y.position.clone(),tipDir:s.tipDir,drvBase:v.position.clone(),drvDir:s.drvN.clone().negate(),micPos:s.micPos,S:s}}var xv={pro:{hw:.5,hd:.5,r:.24,rr:.2,H:.58,LH:.23,dome:.03,well:{x:.2,rx:.17,ry:.19,rz:.28,z:.06},ledOut:!0},buds2:{hw:.5,hd:.5,r:.21,rr:.18,H:.55,LH:.21,dome:.02,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},buds2pro:{hw:.5,hd:.5,r:.2,rr:.16,H:.54,LH:.21,dome:.012,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},fe:{hw:.5,hd:.5,r:.2,rr:.15,H:.54,LH:.2,dome:0,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1}},xf=.014;function yv(i){let e=xv[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,u=.03,h=.005,f=rt(t,n,s,0,o,r),d=(R,T,C)=>f(R,T,C)-(l?l*Math.max(0,Math.min(1,(T-c)/a))*Math.max(0,1-(R/t)**2):0),p=rt(t-u,n-u,s-u,c-.2,o-u-.01,Math.max(.02,r-u)),x=rt(t-u,n-u,s-u,c-.035,c+.2,.012),m=e.well,g=Gi(Ue(-m.x,c-.035,m.z),m.rx,m.ry,m.rz),y=Gi(Ue(m.x,c-.035,m.z),m.rx,m.ry,m.rz),v=At(0,c-.035,-n+u+.1,t-u-.07,.022,.1,.015),M=At(0,c*.42,-n,.05,.016,.03,.014),S=At(0,c-h,n,.08,.012,.03,.009),E=(R,T,C)=>{let I=K(d(R,T,C),T-(c-h),.008);return I=K(I,-x(R,T,C),.008),I=De(I,K(v(R,T,C),d(R,T,C),.004),.012),I=K(I,-Math.min(g(R,T,C),y(R,T,C)),.03),I=K(I,-M(R,T,C),.003),I=K(I,-S(R,T,C),.004),I},_=[Gi(Ue(-m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8),Gi(Ue(m.x,o-u-.005,m.z),m.rx*.82,.02,m.rz*.8)];return{C:e,HB:c,outer:d,base:E,lid:(R,T,C)=>{let I=K(K(d(R,T,C),c+h-T,.008),-p(R,T,C),.01);return I=K(I,-Math.min(_[0](R,T,C),_[1](R,T,C)),.012),I},W:m}}function _v(i,e,t){let n=yv(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(M,S,E)=>n.outer(M,S,E)<-.012?1:0,c=.03,u=Ge(`gbp-${i}-case`,()=>ze(n.base,[-s-c,-c,-r-c],[s+c,a+.045,r+c],xf,{classify:l})),h=Ge(`gbp-${i}-lid`,()=>ze(n.lid,[-s-c,a-.02,-r-c],[s+c,o+.08,r+c],xf,{classify:l}).translate(0,-a,r)),f=new J;f.position.y=-1;let d=t(new O(u,[e.case,e.inner]),"case"),p=t(new O(h,[e.case,e.inner]),"case");f.add(d);let x=n.W;for(let M of[-1,1])for(let S of[-.032,.032]){let E=a-.035-x.ry*Math.sqrt(Math.max(0,1-((M*x.x+S-M*x.x)/x.rx)**2-(-.215/x.rz)**2)),_=new O(new me(.009,.009,.01,14),e.gold);_.position.set(M*x.x+S,E+.004,x.z-.215),f.add(_)}let m=new J;m.position.set(0,a,-r),m.add(p),m.rotation.x=-1.9,f.add(m);let g=new O(new me(.03,.03,.3,24).rotateZ(Math.PI/2),e.hinge);g.position.set(0,a-.002,-r+.012),f.add(g);let y=new Rt({color:0,toneMapped:!1}),v=new O(new Vt(.0085,14,10),y);return n.C.ledOut?(v.scale.z=.4,v.position.set(0,a*.55,r+.001)):(v.scale.y=.4,v.position.set(0,a-.033,r-.1)),f.add(v),v.userData.part="case",{caseGroup:f,lidPivot:m,leds:[v],HB:a,D:r*2,hd:r}}var yf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function yo(i="pro"){Mf[i]||(i="pro");let e=jM(i),t={},n=new J;n.name="galaxy-buds-"+i;let s=(C,I)=>{C.userData.part=I,C.castShadow=!0;let A=w=>{let P=w.clone();return w.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(P.onBeforeCompile=w.onBeforeCompile,P.customProgramCacheKey=w.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let w of[C.material].flat())(t[I]||=new Set).add(w);return C},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=_v(i,e,s);n.add(r);let u=.6,h={};for(let C of["L","R"]){let I=C==="R"?1:-1,A=new J;A.position.set(I*u,.12,.05);let w=new J,P=gv(i,C,e,s);P.group.scale.x=I,w.add(P.group),w.rotation.y=-I*.35,A.add(w),n.add(A),h[C]={...P,sideGroup:A,mount:w}}n.position.y=.1,n.scale.setScalar(1.3);let f=new ee,d={},p=0,x=0,m=1,g=1,y="off",v=new ee(16777215),M=0,S=0,E=0,_=(C,I,A)=>new G(C,I,A),b=[h.L.touch,h.R.touch],R=new Set([...h.L.micMats,...h.R.micMats]),T={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:b,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.32,.35,.35],ringScale:.55,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(_(0,.06,0)),mics:()=>h.L.head.localToWorld(h.L.micPos.clone()),tips:()=>h.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>r.localToWorld(_(.38,l*.6,c/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,I){y=C,I&&v.set(I)},setMicGlow(C){S=C?1:0},thump(C=1){E=Math.max(E,C)},ripple(C,I,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,I)},swipe(C,I,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,I,0,A)},get exploded(){return p},update(C,I,A){let w=1-Math.pow(.0015,C);p+=(x-p)*w*.9;let P=yf(p);m+=(Math.max(g,P)-m)*w*.7,o.rotation.x=-1.9*yf(m);for(let U of["L","R"]){let B=h[U],H=U==="R"?1:-1,F=Math.sin(I*1.1+(H>0?0:1.7))*.03;B.sideGroup.position.set(H*(u+.3*P),.12+.3*P+F,.05),B.tipGroup.position.copy(B.tipBase).addScaledVector(B.tipDir,.3*P),B.driverGroup.visible=P>.02,B.driverGroup.position.copy(B.drvBase).addScaledVector(B.drvDir,.16*P);let k=1+E*.02;B.group.scale.set(H*k,k,k)}E*=Math.pow(.02,C);for(let[U,B]of Object.entries(t)){d[U]=(d[U]||0)+((T.hover===U?1:0)-(d[U]||0))*w,f.copy(T.accent).multiplyScalar(.13*d[U]);for(let H of B)H.emissive&&!R.has(H)&&H.emissive.copy(f)}for(let U of b){let B=U.material.uniforms;B.uTime.value=I,B.uColor.value.copy(T.accent),B.uHoverAmt.value+=((T.hover==="touch"?1:0)-B.uHoverAmt.value)*w,B.uEnabled.value+=((A.touchPanel?1:.15)-B.uEnabled.value)*w}M+=(S-M)*w;let N=M*(.55+.45*Math.sin(I*5));for(let U of R)U.emissive.copy(T.accent).multiplyScalar(N*1.2+.13*(d.mics||0));a.forEach(U=>{let B=0;y==="connected"?B=.9:y==="pairing"?B=Math.sin(I*12)>0?1:0:y==="charging"&&(B=.4+.6*(.5+.5*Math.sin(I*2))),U.material.color.copy(v).multiplyScalar(B*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...b.filter(C=>!T.pickables.includes(C))),T}var N2=$t(512,.7),zt=(i,e,t)=>new G(i,e,t),_o=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Mv(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new un(t);return n.colorSpace=Dt,n.anisotropy=4,n}var vv=(i,e,t=9)=>Mv(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),Mo={buds3pro:{pro:!0,hasTip:!0,glass:{roughness:.03,transmission:1,tint:15002094,attDist:.55},tab:[2907391,16742958]},buds3:{pro:!1,hasTip:!1,glass:{roughness:.16,transmission:1,tint:14015200,attDist:.4},tab:[2907391,16742958]}};function vf(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-gb3",t}function Ev(i){let e=Mo[i],t=new Ce({color:11844033,metalness:1,roughness:.3,clearcoat:.35,clearcoatRoughness:.18,envMapIntensity:1});return{bud:e.pro?vf(t,{color:723983,roughness:.1,metalness:.2,clearcoat:1}):t,case:vf(new Ce({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),{color:460552,roughness:.7,metalness:0,clearcoat:0}),metal:new Ce({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),insert:new Ce({color:9278363,metalness:.28,roughness:.48,clearcoat:.18,clearcoatRoughness:.32}),glass:new Ce({color:10266806,metalness:0,roughness:.28,transparent:!0,opacity:.26,transmission:.46,ior:1.45,thickness:.035,attenuationColor:new ee(6714246),attenuationDistance:1.2,specularIntensity:.16,envMapIntensity:.1,clearcoat:0,depthWrite:!1,side:ui}),dark:new Ae({color:328966,roughness:.9}),silicone:new Ce({side:Ft,color:2434602,roughness:.5,sheen:.5,sheenColor:new ee(7041152),sheenRoughness:.5}),grille:new Ae({map:vv("#2a2c30","#050506",7),roughness:.75,metalness:.2}),copper:new Ce({color:13145208,metalness:.9,roughness:.32}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1})}}function bf(i,e,t,n){let s=e.x-i.x,r=e.y-i.y,o=e.z-i.z,a=s*s+r*r+o*o,l=t-n,c=a-l*l,u=1/a;return(h,f,d)=>{let p=h-i.x,x=f-i.y,m=d-i.z,g=p*s+x*r+m*o,y=g-a,v=p*a-s*g,M=x*a-r*g,S=m*a-o*g,E=v*v+M*M+S*S,_=g*g*a,b=y*y*a,R=Math.sign(l)*l*l*E;return Math.sign(y)*c*b>R?Math.sqrt(E+b)*u-n:Math.sign(g)*c*_<R?Math.sqrt(E+_)*u-t:(Math.sqrt(E*c*u)+g*l)*u-t}}function bv(i,e,t,n,s,r,o,a){return(l,c,u)=>{let h=l-i.x,f=c-i.y,d=u-i.z,p=Math.abs(h*e.x+f*e.y+d*e.z)-s+a,x=Math.abs(h*t.x+f*t.y+d*t.z)-r+a,m=Math.abs(h*n.x+f*n.y+d*n.z)-o+a;return Math.hypot(Math.max(p,0),Math.max(x,0),Math.max(m,0))+Math.min(Math.max(p,x,m),0)-a}}function Ef(i,e,t,n,s,r,o,a=.004){return(l,c,u)=>{let h=l-i.x,f=c-i.y,d=u-i.z,p=(h*e.x+f*e.y+d*e.z)/s,x=(h*t.x+f*t.y+d*t.z)/r,m=Math.abs(h*n.x+f*n.y+d*n.z),y=(Math.hypot(p,x)-1)*Math.min(s,r)+a,v=m-o+a;return Math.min(Math.max(y,v),0)+Math.hypot(Math.max(y,0),Math.max(v,0))-a}}function Sv(i,e,t=.002){return zt(i(e.x+t,e.y,e.z)-i(e.x-t,e.y,e.z),i(e.x,e.y+t,e.z)-i(e.x,e.y-t,e.z),i(e.x,e.y,e.z+t)-i(e.x,e.y,e.z-t)).normalize()}function eh(i,e,t,n=zt(1,0,0)){let s=Ct(i,e,t.clone().normalize(),1),r=Sv(i,s),o=n.clone().addScaledVector(r,-n.dot(r)).normalize(),a=new G().crossVectors(r,o).normalize();return{p:s,n:r,u:o,v:a}}var Vc=(i,e,t)=>new Bt().setFromRotationMatrix(new tt().makeBasis(i,e,t)),Tv=.0052,th={buds3pro:{tx:.095,tz:.1,top:.06,bot:-.54},buds3:{tx:.088,tz:.094,top:.06,bot:-.5}};function Sf(i){let{tx:e,tz:t,top:n,bot:s}=th[i],r=At(0,(n+s)/2,0,e,(n-s)/2,t,.022),o=.034,a=Math.SQRT1_2,l=Math.hypot(.11,.065),c=Math.hypot(.07,.06),u=[.11/l,-.065/l],h=[.07/c,-.06/c],f=u[0]*e+u[1]*(s+.11),d=h[0]*t+h[1]*(s+.07);return(p,x,m)=>{let g=r(p,x,m),y=Math.abs(p),v=Math.abs(m);return g=K(g,(y+v)*a-(e+t-o)*a,.01),g=K(g,u[0]*y+u[1]*x-f,.007),g=K(g,h[0]*v+h[1]*x-d,.007),g}}function wv(){let{tx:i,tz:e,top:t,bot:n}=th.buds3pro,s=Sf("buds3pro"),r=zt(0,.05,0),o=zt(.2,.034,.01),a=bf(r,o,.2,.092),l=Je(.2,.034,.01,.28,.028,.013,.066),c=(v,M,S)=>K(De(a(v,M,S),l(v,M,S),.03),-v-i,.012),u=(v,M,S)=>De(s(v,M,S),c(v,M,S),.011),h=eh(u,zt(.03,.05,0),zt(.2,.78,.6),zt(1,0,0)),f=bv(h.p,h.u,h.v,h.n,.034,.024,.011,.008),d=-.023,p=-.46,x=-.01,m=Je(d,p,e,d,x,e,.0125);return{f:(v,M,S)=>{let E=K(u(v,M,S),-f(v,M,S),.004);return E=K(E,-m(v,M,S),.003),E},base:u,mix:(v,M,S,E,_,b)=>_o(.8,.95,b)*_o(-.01,-.003,v)*(1-_o(.044,.056,v))*(1-_o(0,.03,M))*_o(n+.04,n+.07,M),V0:h,sx:d,sy0:p,sy1:x,tx:i,tz:e,top:t,bot:n,tipAt:zt(.255,.03,.012)}}function Rv(){let{tx:i,tz:e,top:t,bot:n}=th.buds3,s=Sf("buds3"),r=bf(zt(.035,.07,0),zt(.15,.1,.004),.2,.158),o=(d,p,x)=>K(r(d,p,x),-d-i,.014),a=(d,p,x)=>De(s(d,p,x),o(d,p,x),.011),l=eh(a,zt(.07,.05,0),zt(1,-.12,.2),zt(0,1,0)),c=Ef(l.p,l.u,l.v,l.n,.115,.082,.014),u=eh(a,zt(0,.1,0),zt(-.42,.5,.75),zt(0,1,0)),h=Ef(u.p,u.u,u.v,u.n,.022,.022,.012,.003);return{f:(d,p,x)=>K(K(a(d,p,x),-c(d,p,x),.005),-h(d,p,x),.003),base:a,Vt:l,M0:u,tx:i,tz:e,top:t,bot:n}}function Av(i,e){let t=new J,n=[new se(.03,0)],s=.17;for(let a=0;a<=26;a++){let l=a/26;n.push(new se(.056+.068*Math.sin(Math.min(1,l*1.05)*Math.PI*.56)*(.65+.35*Math.min(1,l*4)),l*s))}for(let a=1;a<=8;a++){let l=a/8*Math.PI*.5;n.push(new se(.118-.032*Math.sin(l)-.026*(a/8),s+.012*Math.sin(l)-.004))}let r=e(new O(new vt(n,56).rotateZ(-Math.PI/2),i.silicone),"tips");r.scale.set(1,1,.9);let o=new O(new St(.056,28).rotateY(Math.PI/2),i.grille);return o.position.x=s-.01,t.add(r,o),t}function Cv(i,e){let t=new J,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.095,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new vt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new me(.04,.04,.034,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.rotation.y=Math.PI,t.visible=!1,t}function Pv(i,e,t,n){let s=Mo[i],r=s.pro?wv():Rv(),{tx:o,tz:a,bot:l}=r,c=Ge(`gb3-${i}-bud`,()=>ze(r.f,[-.17,l-.04,-.25],[.34,.31,.25],Tv,s.pro?{mix:r.mix}:{})),u=new J,h=n(new O(c,t.bud),"mics");u.add(h);let f=new Ae({color:328966,roughness:.9,emissive:new ee(0)});f.map=t.grille.map;let d=[],p=b=>(b.userData.part="mics",u.add(b),d.push(b),b),x=zt(0,-.65,.76).normalize(),m=zt(0,l+.036,a-.012),g=Ct(r.f,m.clone().addScaledVector(x,-.04),x,.2),y=Vc(zt(1,0,0),new G().crossVectors(x,zt(1,0,0)).normalize(),x),v=new O(new Yt(.05,.026,.006),new Ae({color:Mo[i].tab[e==="R"?1:0],roughness:.45}));v.quaternion.copy(y),v.position.copy(g).addScaledVector(x,5e-4),u.add(v);for(let b of[-.052,.052]){let R=new O(new St(.0075,12),f);R.quaternion.copy(y),R.position.copy(g).add(zt(b*.5,.012,.004)).addScaledVector(x,8e-4),p(R)}let M=null,S;if(s.pro){let b=new O(new Fn(.056,.04),f);b.quaternion.copy(Vc(r.V0.u,r.V0.v,r.V0.n)),b.position.copy(r.V0.p).addScaledVector(r.V0.n,-.0075),p(b);let R=r.sy1-r.sy0;M=new O(new Ht(.0085,R-.017,4,10),new Rt({color:16777215,toneMapped:!1})),M.scale.z=.5,M.position.set(r.sx,(r.sy0+r.sy1)/2,a-.0065),u.add(M),S=new J;let T=Av(t,n);S.add(T),S.position.copy(r.tipAt)}else{S=new J;let b=n(new O(new St(1,40),t.grille.clone()),"tips");b.scale.set(.098,.067,1),b.quaternion.copy(Vc(r.Vt.u,r.Vt.v,r.Vt.n)),b.position.copy(r.Vt.p).addScaledVector(r.Vt.n,-.0125),S.add(b);let R=new O(new St(.02,20),f);R.quaternion.copy(Vc(r.M0.u,r.M0.v,r.M0.n)),R.position.copy(r.M0.p).addScaledVector(r.M0.n,-.0105),p(R)}u.add(S);let E=new O(rn(o*.62,.2,4,()=>0,{rings:10,seg:64}),tn([4,22]));E.position.set(0,-.22,a+.0015),E.userData.part="touch",E.userData.side=e==="R"?1:0,E.renderOrder=2,u.add(E);let _=Cv(t,n);return _.position.set(.12,.03,.01),u.add(_),{group:u,head:h,tipGroup:S,driverGroup:_,touch:E,micMat:f,strip:M,tipBase:S.position.x,drvBase:_.position.x}}var Tf={buds3pro:{hw:.72,hd:.6,r:.34,rr:.26,H:1.14,LH:.58,bx:.165},buds3:{hw:.72,hd:.58,r:.32,rr:.26,H:1.1,LH:.54,bx:.17}},ju=.0085,ki=.036;function Iv(i){let e=Tf[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,l=o-a,c=.005,u=rt(t,n,s,0,o,r),h=(x,m,g)=>{let y=1-.03*Math.max(0,Math.min(1,(l-m)/l));return u(x/y,m,g/y)*y},f=rt(t-ki,n-ki,s-ki,l-.2,o-ki-.01,Math.max(.03,r-ki));return{C:e,HB:l,outer:h,base:(x,m,g)=>K(h(x,m,g),m-(l-c),.008),lid:(x,m,g)=>K(K(h(x,m,g),l+c-m,.008),-f(x,m,g),.01)}}function Lv(i){let{hw:e,hd:t,r:n}=i.C,s=i.HB-.04,r=i.HB+.075,o=rt(e-ki-.024,t-ki-.024,n-ki-.024,s,r,.075),a=[-1,1].map(c=>{let u=c*.245,h=At(u,r+.002,.15,.19,.075,.19,.075),f=Je(u,r+.003,.04,c*.46,r+.003,-.28,.088);return(d,p,x)=>De(h(d,p,x),f(d,p,x),.045)});return{f:(c,u,h)=>K(o(c,u,h),-Math.min(a[0](c,u,h),a[1](c,u,h)),.018),y1:r}}function Dv(i,e,t){let n=Iv(i),{hw:s,hd:r,H:o,r:a}=n.C,l=n.HB,c=.03,u=Ge(`gb3-${i}-case`,()=>ze(n.base,[-s-c,-c,-r-c],[s+c,l+.12,r+c],ju)),h=Lv(n),f=Ge(`gb3-${i}-tray`,()=>ze(h.f,[-s,l-.04,-r],[s,h.y1+.03,r],ju)),d=l+.07,p=Ge(`gb3-${i}-lid`,()=>ze(n.lid,[-s-c,l-.02,-r-c],[s+c,o+.08,r+c],ju,{classify:(b,R,T)=>R<d?1:0}).translate(0,-l,r)),x=new J;x.position.y=-1;let m=t(new O(u,e.metal),"case"),g=t(new O(f,e.insert),"case"),y=t(new O(p,[e.glass,e.metal]),"case");x.add(m,g);let v=new J;v.position.set(0,l,-r),v.add(y),v.rotation.x=-1.9,x.add(v);for(let b of[-1,1])for(let R of[-.02,.02]){let T=new O(new me(.008,.008,.01,12),e.copper);T.position.set(b*.43,h.y1+.008,-.24+R),x.add(T)}let M=new Rt({color:0,toneMapped:!1}),S=l*.46,E=Ct(n.base,zt(0,S,0),zt(0,0,1),1).z,_=new O(new Vt(.0105,16,10),M);return _.scale.z=.35,_.position.set(0,S,E+5e-4),_.userData.part="case",x.add(_),{caseGroup:x,lidPivot:v,leds:[_],HB:l,D:r*2}}function nh(i="buds3pro"){Mo[i]||(i="buds3pro");let e=Mo[i],t=Ev(i),n={},s=new J;s.name="galaxy-"+i;let r=(B,H)=>{B.userData.part=H,B.castShadow=!0;let F=k=>{let j=k.clone();return k.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(j.onBeforeCompile=k.onBeforeCompile,j.customProgramCacheKey=k.customProgramCacheKey),j};B.material=Array.isArray(B.material)?B.material.map(F):F(B.material);for(let k of[B.material].flat())(n[H]||=new Set).add(k);return B},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:u}=Dv(i,t,r);s.add(o);let h=Tf[i].bx,f=-1+c+.13,d={};for(let B of["L","R"]){let H=B==="R"?1:-1,F=new J;F.position.set(H*.245,f,.15);let k=new J,j=Pv(i,B,t,r);j.group.scale.x=H,k.add(j.group);let re=new Jt;re.position.set(H*.15,-.13,0),k.add(re),F.add(k),s.add(F),d[B]={...j,sideGroup:F,mount:k,shieldAnchor:re,shieldSize:[.5,.56,.4]}}s.position.y=.1,s.scale.setScalar(1);let p=new ee,x={},m=0,g=0,y=0,v=0,M=1,S=1,E="off",_=new ee(16777215),b=0,R=0,T=0,C=[d.L.touch,d.R.touch],I=new Set([d.L.micMat,d.R.micMat]),A=new ee(15397375),w=new ee,P=new ee(16773336),N=new ee(14412031),U={root:s,sides:d,parts:n,touchPanel:d.R.touch,touchPanels:C,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.5,.56,.4],ringScale:.8,views:{home:{az:.45,polar:1.28,r:7.4},sound:{az:.45,polar:1.28,r:7.4},controls:{az:.3,polar:1.3,r:5.2},device:{az:-.35,polar:1.12,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>d.R.touch.localToWorld(zt(0,.05,.01)),mics:()=>d.L.head.localToWorld(zt(0,-.46,.1)),tips:()=>d.R.tipGroup.localToWorld(zt(.12,0,0)),case:()=>o.localToWorld(zt(.42,c*.46,u/2)),driver:()=>d.R.driverGroup.localToWorld(zt(0,.09,0))},setExplode(B){g=B?1:0},toggleSwivel(){S=S?0:1},setExtend(){},setShowcase(B){v=B?1:0},setLed(B,H){E=B,H&&_.set(H)},setMicGlow(B){R=B?1:0},thump(B=1){T=Math.max(T,B)},ripple(B,H,F){(F||U.touchPanel).material.uniforms.uRipple.value.set(B.x,B.y,H)},swipe(B,H,F){for(let k of C)k.material.uniforms.uSwipe.value.set(B,H,0,F)},get exploded(){return m},update(B,H,F){let k=1-Math.pow(.0015,B);m+=(g-m)*k*.9,y+=(v-y)*k*.9;let j=Qu(m),re=Math.max(j,Qu(y)*.8);M+=(Math.max(S,re)-M)*k*.7,a.rotation.x=-1.9*Qu(M);for(let ne of["L","R"]){let ae=d[ne],fe=ne==="R"?1:-1,he=re*Math.sin(H*1.1+(fe>0?0:1.7))*.03;ae.sideGroup.position.set(fe*(.245+.42*re),f+.62*re+he,.15+.1*re),ae.mount.rotation.set(1.08*(1-j),-fe*.95*re,0),ae.tipGroup.position.x=ae.tipBase+(e.pro?.3:.1)*j,ae.driverGroup.visible=j>.02,ae.driverGroup.position.x=ae.drvBase+.2*j;let He=1+T*.02;ae.group.scale.set(fe*He,He,He)}T*=Math.pow(.02,B);for(let[ne,ae]of Object.entries(n)){x[ne]=(x[ne]||0)+((U.hover===ne?1:0)-(x[ne]||0))*k,p.copy(U.accent).multiplyScalar(.13*x[ne]);for(let fe of ae)fe.emissive&&!I.has(fe)&&fe.emissive.copy(p)}for(let ne of C){let ae=ne.material.uniforms;ae.uTime.value=H,ae.uColor.value.copy(U.accent),ae.uHoverAmt.value+=((U.hover==="touch"?1:0)-ae.uHoverAmt.value)*k,ae.uEnabled.value+=((F.touchPanel?1:.15)-ae.uEnabled.value)*k}b+=(R-b)*k;let q=b*(.55+.45*Math.sin(H*5));for(let ne of I)ne.emissive.copy(U.accent).multiplyScalar(q*1.4+.13*(x.mics||0));if(l.forEach(ne=>{let ae=0;E==="connected"?ae=.9:E==="pairing"?ae=Math.sin(H*12)>0?1:0:E==="charging"&&(ae=.4+.6*(.5+.5*Math.sin(H*2))),ne.material.color.copy(_).multiplyScalar(ae*3)}),e.pro){let ne=F.noiseMode;w.copy(A).lerp(ne==="ambient"?P:N,ne==="off"?0:.5);let ae=ne==="off"?1.1:1.8+.2*Math.sin(H*1.4);E==="pairing"?ae=Math.sin(H*12)>0?3:.3:E==="charging"?ae=1+1.4*(.5+.5*Math.sin(H*2)):E==="connected"&&w.lerp(_,.25);for(let fe of["L","R"])d[fe].strip.material.color.copy(w).multiplyScalar(ae)}}};return s.traverse(B=>{B.isMesh&&B.userData.part&&U.pickables.push(B)}),U.pickables.push(...C.filter(B=>!U.pickables.includes(B))),U}var Qu=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var ch=(i,e)=>Ge(i,()=>{let t=performance.now(),n=e();return console.log(i,Math.round(performance.now()-t),"ms"),n}),qe=1/40,Nv=$t(512,.7),Wi=(i,e,t)=>new G(i,e,t),Wc=i=>Math.max(0,Math.min(1,i)),Hv=(i,e,t)=>{let n=Wc((t-i)/(e-i));return n*n*(3-2*n)};function Cf(i,e,t,{repeat:n=!1,aniso:s=4}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new un(r);return o.colorSpace=Dt,o.anisotropy=s,n&&(o.wrapS=o.wrapT=Wn),o}var Uv=()=>Cf(64,64,(i,e,t)=>{i.fillStyle="#050607",i.fillRect(0,0,e,t),i.strokeStyle="#252a30",i.lineWidth=5;for(let n=-t;n<=e+t;n+=16)i.beginPath(),i.moveTo(n,0),i.lineTo(n+t,t),i.stroke(),i.beginPath(),i.moveTo(n+t,0),i.lineTo(n,t),i.stroke()},{repeat:!0,aniso:8}),Bv=i=>Cf(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.arc(t/2,n/2,t*.46,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.beginPath(),e.arc(t/2,n/2,t*.45,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,0.55)",e.font="bold 70px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+4)}),Pf={black:{shell:{color:855569,metalness:.18,roughness:.2,clearcoat:1,clearcoatRoughness:.12},matte:{color:1908258,metalness:0,roughness:.5,bump:.12},caseOuter:{color:987155,metalness:.25,roughness:.16,clearcoat:1,clearcoatRoughness:.05},caseIn:{color:723982,metalness:0,roughness:.92,bump:.1},gold:13214298},bronze:{shell:{color:12944488,metalness:.9,roughness:.14,clearcoat:1,clearcoatRoughness:.05},matte:{color:8212293,metalness:0,roughness:.55,bump:.12},caseOuter:{color:10907228,metalness:.5,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},caseIn:{color:9330517,metalness:0,roughness:.6,bump:.2},gold:14726250}};function ih(i){return new Ce({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Nv:null,bumpScale:i.bump||0})}function Fv(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness||0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbl-twoTone",t}function Ov(i){let e=Pf[i];return{shell:Fv(ih(e.shell),e.matte),case:ih(e.caseOuter),inner:ih(e.caseIn),dark:new Rt({color:329223,side:Ft,toneMapped:!1}),mesh:new Rt({color:1975080,map:Uv(),side:Ft,toneMapped:!1}),mic:new Ae({color:460809,roughness:.82,metalness:.1,emissive:0,side:Ft}),gold:new Ce({color:e.gold,metalness:1,roughness:.25}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1}),hinge:new Ce({color:e.caseOuter.color,metalness:.7,roughness:.3,clearcoat:.6})}}var sh={y:1.6,z:22,r:18.5};function If(i,e){let t=i+5.4,n=e-.15,s=10.9,r=-.8,o=Wc((t*s+n*r)/(s*s+r*r)),a=Math.hypot(t-s*o,n-r*o)-8.1,l=Math.hypot(i-sh.y,e-sh.z)-sh.r;return K(a,-l,.85)}var Lf=(i,e,t,n,s,r,o)=>{let a=s-t,l=r-n,c=i-t,u=e-n,h=Wc((c*a+u*l)/(a*a+l*l||1));return Math.hypot(c-a*h,u-l*h)-o},Gn={grille:[-6,3.9,-1.2,3.7,1.35],mic:[8.6,.6,.8],duct:[-8.6,-4.4,.4,-6.3,.7],ductHole:[-9.4,-4,1]},_s={vent:[-6.4,-.9,-1.4,-.9,1.3],mic:[-3.4,3.4,.7],pad:[-9.4,-.9,-9.4,1.6,2.3],pins:[[-9.4,-.55],[-9.4,1.25]]},ah={dir:Wi(-1,.22,-.08).normalize(),base:Wi(-4.8,5.4,-1.2),len:3.6,end:3.35,r:2.15,holeR:1.4},rh=null;function Df(){if(rh)return rh;let{dir:i,base:e,len:t,end:n,r:s}=ah,r=Je(e.x,e.y-1,e.z,e.x+i.x*t,e.y-1+i.y*t,e.z+i.z*t,s),o=Je(e.x,e.y+1,e.z,e.x+i.x*t,e.y+1+i.y*t,e.z+i.z*t,s),a=e.clone().addScaledVector(i,n),l=vn(0,-5.25,.45,7.35),c=vn(0,5.45,-.5,7.25),u=Je(0,-5.25,.45,0,5.45,-.5,7.08),h=Je(-48,1.4,43,48,1.4,43,36),f=(p,x,m)=>{let g=De(De(u(p,x,m),l(p,x,m),1.35),c(p,x,m),1.35);g=K(g,-h(p,x,m),.9);let y=De(r(p,x,m),o(p,x,m),1.5);return y=K(y,(p-e.x)*i.x+(x-e.y)*i.y+(m-e.z)*i.z-n,.75),g=De(g,y,1.55),g};return rh={f:(p,x,m)=>{let g=f(p,x,m);if(g>2.5||g<-3.5)return g;let y=g,v=p-a.x,M=x-a.y,S=m-a.z,E=v*i.x+M*i.y+S*i.z,_=Math.hypot(v-i.x*E,M-i.y*E,S-i.z*E);return y=K(y,-Math.max(_-ah.holeR,-1-E),.2),y},base:f}}function zv(i,e,t,n){let s=0,r=20*n;if(i(s,e,t)>0)return null;for(let o=0;o<30;o++){let a=(s+r)/2;i(a,e,t)<0?s=a:r=a}return(s+r)/2}function Gv(i,e,t,n,s=.05){let r=Wi(i(e+s,t,n)-i(e-s,t,n),i(e,t+s,n)-i(e,t-s,n),i(e,t,n+s)-i(e,t,n-s));return r.length()?r.normalize():Wi(1,0,0)}function Xc(i,e,t,{side:n=1,depth:s=.5,rings:r=6,seg:o=40,uvFn:a,reach:l=30}){let c=[],u=[],h=[],f=(g,y)=>{let v=zv(i,g,y,n);if(v===null)return null;let M=Gv(i,v,g,y);return Wi(v,g,y).addScaledVector(M,-s)},d=(g,y)=>{let v=f(g,y)||Wi(n*5,g,y);c.push(v.x*qe,v.y*qe,v.z*qe);let M=a(g,y);u.push(M[0],M[1])};d(t[0],t[1]);for(let g=0;g<o;g++){let y=g/o*Math.PI*2,v=Math.cos(y),M=Math.sin(y),S=0;for(;S<l&&e(t[0]+v*(S+.15),t[1]+M*(S+.15))<0;)S+=.15;for(let E=1;E<=r;E++)d(t[0]+v*S*(E/r),t[1]+M*S*(E/r))}let p=(g,y)=>1+g%o*r+(y-1);for(let g=0;g<o;g++){h.push(0,p(g,1),p(g+1,1));for(let y=1;y<r;y++)h.push(p(g,y),p(g,y+1),p(g+1,y+1),p(g,y),p(g+1,y+1),p(g+1,y))}let x=new Ot;if(x.setAttribute("position",new je(c,3)),x.setAttribute("uv",new je(u,2)),x.setIndex(h),x.computeVertexNormals(),x.attributes.normal.getX(0)*n<0){let g=x.index.array;for(let y=0;y<g.length;y+=3){let v=g[y+1];g[y+1]=g[y+2],g[y+2]=v}x.computeVertexNormals()}return x}var wf={min:[-14,-14.5,-9.5],max:[9.5,16,9.5]};function kv(){return ch("gbl-bud",()=>{let i=Df();return ze(i.f,wf.min,wf.max,.21,{uvScale:3*qe,mix:t=>1-Hv(-5.8,-2.4,t)}).scale(qe,qe,qe)})}var Vv=(i,e=1/.55)=>(t,n)=>[(t-i[0])*e,(n-i[1])*e],qc=(i,e)=>ch(i,()=>e(Df()));var Wv=()=>qc("gbl-grille-in",i=>Xc(i.f,(e,t)=>Lf(e,t,..._s.vent)+.12,[(_s.vent[0]+_s.vent[2])/2,_s.vent[1]],{side:-1,depth:.55,uvFn:Vv([0,0]),rings:5,seg:36})),lh=(i,e,t)=>qc(i,n=>Xc(n.f,(s,r)=>Math.hypot(s-e[0],r-e[1])-e[2],[e[0],e[1]],{side:t,depth:1.3,uvFn:()=>[0,0],rings:2,seg:20})),Xv=()=>lh("gbl-mic-out",Gn.mic,1),qv=()=>lh("gbl-duct-hole",Gn.ductHole,1),Yv=()=>lh("gbl-mic-in",_s.mic,-1),Zv=()=>qc("gbl-duct",i=>Xc(i.f,(e,t)=>Lf(e,t,Gn.duct[0],Gn.duct[1],Gn.duct[2],Gn.duct[3],Gn.duct[4]),[(Gn.duct[0]+Gn.duct[2])/2,(Gn.duct[1]+Gn.duct[3])/2],{depth:.6,uvFn:()=>[0,0],rings:3,seg:30})),rr={y:[-11.5,11],z:[-6.5,6.6]};function Jv(){return qc("gbl-touch",i=>Xc(i.f,(e,t)=>If(e,t)+2.2,[-1,-.6],{depth:-.12,rings:14,seg:72,uvFn:(e,t)=>[(rr.z[1]-t)/(rr.z[1]-rr.z[0]),(e-rr.y[0])/(rr.y[1]-rr.y[0])]}))}function $v(i,e,t,n){let s=new J,r=t(new O(kv(),e.shell),"mics");s.add(r);let o=new O(Jv(),tn([8,14]));o.userData.part="touch",o.userData.side=i==="R"?1:0,o.renderOrder=2,s.add(o);let a=e.mic,l=(S,E,_)=>{let b=new O(S,_);return b.userData.part=E,s.add(b),b};l(Xv(),"mics",e.mic),l(qv(),"mics",e.mic),l(Zv(),"mics",e.dark),l(Yv(),"mics",e.dark);let c=new J,u=t(new O(Wv(),e.mesh),"tips");c.add(u);let{dir:h,base:f,end:d,holeR:p}=ah,x=f.clone().addScaledVector(h,d),m=t(new O(new St(p*qe*.98,32),e.dark),"tips");m.quaternion.setFromUnitVectors(Wi(0,0,1),h),m.position.copy(x).addScaledVector(h,-.55).multiplyScalar(qe);let g=new O(new St(p*qe*.8,24),e.mesh);g.quaternion.copy(m.quaternion),g.position.copy(x).addScaledVector(h,-.45).multiplyScalar(qe),c.add(m,g),s.add(c);for(let[S,E]of _s.pins){let _=new O(new me(.62*qe,.62*qe,.7*qe,14).rotateZ(Math.PI/2),e.gold);_.position.set(-7.35*qe,S*qe,E*qe),s.add(_)}let y=new J,v=[];for(let S=0;S<=16;S++)v.push(new se(.012+S/16*.138,-.02*Math.pow(1-S/16,1.5)));y.add(t(new O(new vt(v,48).rotateZ(Math.PI/2),e.driver),"driver"));let M=t(new O(new me(.095,.095,.04,32).rotateZ(Math.PI/2),e.magnet),"driver");return M.position.x=.035,y.add(M),y.position.set(-.04,-.02,.01),y.visible=!1,s.add(y),{group:s,head:r,tipGroup:c,driverGroup:y,stemGroup:new J,touch:o,micMat:a,tipBase:0,drvBase:y.position.x}}var Vi={hw:25,hd:25,r:10.5,rr:4.6,H:27.8,LH:9.6,dome:.7,wall:2.6,deck:4.4};Vi.HB=Vi.H-Vi.LH;var oh=.25,vo={x:10.4,z:-1.5,depth:9.6},or=Vi.HB-Vi.deck;function Kv(i,e,t,n){let s=vo.x-n,r=or+e,o=vo.z-t;return Wi(i==="R"?s:-s,r,o)}var jv=(i,e,t)=>If(vo.z-e,vo.x-Math.abs(i))-t,Qv=(i,e,t,n)=>(s,r,o)=>{let a=jv(s,o,i)+n,l=Math.abs(r-(e+t)/2)-(t-e)/2+n;return Math.min(Math.max(a,l),0)+Math.hypot(Math.max(a,0),Math.max(l,0))-n};function eE(){let{hw:i,hd:e,r:t,rr:n,H:s,LH:r,dome:o,wall:a,HB:l}=Vi,c=rt(i,e,t,0,s,n),u=(y,v,M)=>c(y,v,M)-o*Wc((v-l)/r)*Math.max(0,1-(y/i)**2)*Math.max(0,1-(M/e)**2)*1.6,h=rt(i-a,e-a,t-a,or,l+6,1.3),f=Qv(.9,or-vo.depth,or+8,3.2),d=At(0,l+oh,-e+8.4,11.6,1.1,1.7,.8),p=At(0,6.2,-e,4.3,1.55,3,1.4),x=At(0,l,-e+1.6,10.8,3.6,3.2,1);return{outer:u,base:(y,v,M)=>{let S=u(y,v,M);if(S>3)return S;let E=K(S,v-(l-oh),.4);return E=K(E,-h(y,v,M),.6),E=K(E,-f(y,v,M),.8),E=K(E,-p(y,v,M),.2),E=K(E,-x(y,v,M),.3),E},lid:(y,v,M)=>{let S=u(y,v,M);if(S>3)return S;let E=K(S,l+oh-v,.4);return E=K(E,-d(y,v,M),.3),E=K(E,-x(y,v,M),.3),E}}}function Rf(i){let{hw:e,hd:t,H:n,HB:s}=Vi,r=1.2;return ch(`gbl-case-${i}`,()=>{let o=eE(),a=(u,h,f)=>o.outer(u,h,f)<-.5?1:0,l=.4;return(i==="base"?ze(o.base,[-e-r,-r,-t-r],[e+r,s+.8,t+r],l,{classify:a,uvScale:3*qe}):ze(o.lid,[-e-r,s-.8,-t-r],[e+r,n+1.6,t+r],l,{classify:a,uvScale:3*qe}).translate(0,-s,t)).scale(qe,qe,qe)})}function tE(i,e){let{hd:t,HB:n}=Vi,s=e(new O(Rf("base"),[i.case,i.inner]),"case"),r=e(new O(Rf("lid"),[i.case,i.inner]),"case"),o=new J;o.position.y=-1,o.add(s);for(let f of["L","R"])for(let[d,p]of _s.pins){let x=Kv(f,-8.6,d,p),m=new O(new me(.6*qe,.6*qe,.5*qe,14),i.gold);m.position.set(x.x*qe,(x.y-.25)*qe,x.z*qe),o.add(m)}for(let[f,d]of[["L",-9.8],["R",9.8]]){let p=new O(new Fn(4.6*qe,4.6*qe).rotateX(-Math.PI/2),new Rt({map:Bv(f),transparent:!0,depthWrite:!1,toneMapped:!1}));p.position.set(d*qe,(or+.05)*qe,17.6*qe),p.renderOrder=1,o.add(p)}let a=new O(new St(.45*qe,14).rotateX(-Math.PI/2),i.dark);a.position.set(0,(or+.06)*qe,14*qe),o.add(a);let l=new J;l.position.set(0,n*qe,-t*qe),l.add(r);let c=new O(new Yt(21*qe,1.2*qe,8.5*qe),i.hinge);c.position.set(0,.55*qe,-1.4*qe),c.userData.part="case",l.add(c),l.rotation.x=-1.9,o.add(l);let u=new Rt({color:0,toneMapped:!1}),h=new O(new Vt(.62*qe,14,10),u);return h.scale.z=.4,h.position.set(0,n*.5*qe,(t+.02)*qe),h.userData.part="case",o.add(h),{caseGroup:o,lidPivot:l,leds:[h],HB:n*qe,D:t*2*qe}}function Nf(i="black"){Pf[i]||(i="black");let e=Ov(i),t={},n=new J;n.name="galaxy-buds-live";let s=(C,I)=>{C.userData.part=I,C.castShadow=!0;let A=w=>{let P=w.clone();return w.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(P.onBeforeCompile=w.onBeforeCompile,P.customProgramCacheKey=w.customProgramCacheKey),P};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let w of[C.material].flat())(t[I]||=new Set).add(w);return C},{caseGroup:r,lidPivot:o,leds:a,HB:l,D:c}=tE(e,s);n.add(r);let u=.7,h={};for(let C of["L","R"]){let I=C==="R"?1:-1,A=new J;A.position.set(I*u,.12,.05);let w=new J,P=$v(C,e,s,i);P.group.scale.x=I,w.add(P.group),w.rotation.y=-I*.35,A.add(w),n.add(A),h[C]={...P,sideGroup:A,mount:w}}n.position.y=.1,n.scale.setScalar(1.12);let f=new ee,d={},p=0,x=0,m=1,g=1,y="off",v=new ee(16777215),M=0,S=0,E=0,_=(C,I,A)=>new G(C,I,A),b=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T={root:n,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:b,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.3,.5,.34],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(_(7.4*qe,0,0)),mics:()=>h.L.head.localToWorld(_(7*qe,Gn.mic[0]*qe,Gn.mic[1]*qe)),tips:()=>h.R.group.localToWorld(_(-8.6*qe,-3.7*qe,-.9*qe)),case:()=>r.localToWorld(_(.35,l*.5,c/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.1,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,I){y=C,I&&v.set(I)},setMicGlow(C){S=C?1:0},thump(C=1){E=Math.max(E,C)},ripple(C,I,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,I)},swipe(C,I,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,I,0,A)},get exploded(){return p},update(C,I,A){let w=1-Math.pow(.0015,C);p+=(x-p)*w*.9;let P=Af(p);m+=(Math.max(g,P)-m)*w*.7,o.rotation.x=-1.9*Af(m);for(let U of["L","R"]){let B=h[U],H=U==="R"?1:-1,F=Math.sin(I*1.1+(H>0?0:1.7))*.03;B.sideGroup.position.set(H*(u+.3*P),.12+.3*P+F,.05),B.tipGroup.position.x=B.tipBase-.32*P,B.driverGroup.visible=P>.02,B.driverGroup.position.x=B.drvBase-.2*P;let k=1+E*.02;B.group.scale.set(H*k,k,k)}E*=Math.pow(.02,C);for(let[U,B]of Object.entries(t)){d[U]=(d[U]||0)+((T.hover===U?1:0)-(d[U]||0))*w,f.copy(T.accent).multiplyScalar(.13*d[U]);for(let H of B)H.emissive&&!R.has(H)&&H.emissive.copy(f)}for(let U of b){let B=U.material.uniforms;B.uTime.value=I,B.uColor.value.copy(T.accent),B.uHoverAmt.value+=((T.hover==="touch"?1:0)-B.uHoverAmt.value)*w,B.uEnabled.value+=((A.touchPanel?1:.15)-B.uEnabled.value)*w}M+=(S-M)*w;let N=M*(.55+.45*Math.sin(I*5));for(let U of R)U.emissive.copy(T.accent).multiplyScalar(N*1.2+.13*(d.mics||0));a.forEach(U=>{let B=0;y==="connected"?B=.9:y==="pairing"?B=Math.sin(I*12)>0?1:0:y==="charging"&&(B=.4+.6*(.5+.5*Math.sin(I*2))),U.material.color.copy(v).multiplyScalar(B*3)})}};return n.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...b.filter(C=>!T.pickables.includes(C))),T}var Af=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var lt=(i,e,t)=>new G(i,e,t),Yc=.0056,Hf=.0105,Ms=(i,e)=>(i.quaternion.setFromUnitVectors(lt(0,1,0),e.clone().normalize()),i),Uf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Zc(i,e,t,{srgb:n=!0}={}){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new un(s);return n&&(r.colorSpace=Dt),r.anisotropy=4,r}var uh=(i,e,t,n,s,r)=>{i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()};function nE(i){return Zc(160,640,(e,t,n)=>{e.fillStyle="#42464e",e.fillRect(0,0,t,n);let s=e.createLinearGradient(0,0,t,0);if(s.addColorStop(0,"rgba(255,255,255,0.10)"),s.addColorStop(.5,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=s,e.fillRect(0,0,t,n),i==="grille"){e.fillStyle="#08090a";for(let[r,o]of[[34,96],[n-96,n-34]])for(let a=r,l=0;a<o;a+=9,l++)for(let c=40+l%2*6;c<t-36;c+=12)e.beginPath(),e.arc(c,a,2.6,0,7),e.fill();return}e.save(),i==="oval"?(e.beginPath(),e.ellipse(t/2,n*.42,t*.38,n*.34,0,0,7),e.clip()):(uh(e,14,14,t-28,n*.66,46),e.clip()),e.strokeStyle="rgba(235,240,250,0.78)",e.lineWidth=4;for(let r=-n;r<n*1.2;r+=12)e.beginPath(),e.moveTo(-10,r+60),e.lineTo(t+10,r-70),e.stroke();e.restore()})}var Bf=(i,e)=>Zc(128,128,(t,n)=>{t.fillStyle=i,t.fillRect(0,0,n,n),t.fillStyle=e;for(let s=0,r=4;r<n;r+=7,s++)for(let o=s%2*4+3;o<n;o+=8)t.beginPath(),t.arc(o,r,2.3,0,7),t.fill()}),iE=()=>Zc(512,128,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.strokeStyle="#fff",i.lineWidth=3;for(let n=-t;n<e+t;n+=8)i.beginPath(),i.moveTo(n,t),i.lineTo(n+t*.7,0),i.stroke()},{srgb:!1}),Ff=()=>Zc(512,384,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#0c1126"),n.addColorStop(1,"#1b2347"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e*.72,t*.2,0,e*.72,t*.2,e*.55);s.addColorStop(0,"rgba(90,140,255,0.45)"),s.addColorStop(1,"rgba(90,140,255,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.fillStyle="rgba(255,255,255,0.55)";for(let o=0;o<4;o++)i.beginPath(),i.arc(30+o*22,28,5,0,7),i.fill();i.fillStyle="rgba(190,210,255,0.5)",uh(i,e*.22,t*.22,e*.56,t*.16,16),i.fill(),i.fillStyle="rgba(190,210,255,0.22)",uh(i,e*.3,t*.44,e*.4,t*.05,8),i.fill();let r=[[.27,"#6fe3a1",.85],[.5,"#8fb6ff",.55],[.73,"#6fe3a1",1]];for(let[o,a,l]of r)i.lineWidth=12,i.strokeStyle="rgba(255,255,255,0.14)",i.beginPath(),i.arc(e*o,t*.68,44,0,7),i.stroke(),i.strokeStyle=a,i.lineCap="round",i.beginPath(),i.arc(e*o,t*.68,44,-Math.PI/2,-Math.PI/2+Math.PI*2*l),i.stroke();i.fillStyle="rgba(255,255,255,0.3)";for(let o=0;o<5;o++)i.beginPath(),i.arc(e/2+(o-2)*16,t-24,o===2?5:3.5,0,7),i.fill()}),hh={"jbl-tour-pro":{black:{label:"Black",body:1513499,case:1710878,inner:855311,tip:1776671},latte:{label:"Latte",body:11905433,case:12365984,inner:10129281,tip:13616824}},"jbl-live-beam":{black:{label:"Black",body:3026997,case:2961204,inner:1710878,tip:2303016},green:{label:"Green",body:2058840,case:2254166,inner:1722944,tip:1920322},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-buds":{black:{label:"Black",body:3158583,case:3092790,inner:1776672,tip:2829360},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-flex":{black:{label:"Black",body:723982,case:2961204,inner:1710878,tip:2303016},sand:{label:"Sand",body:11574404,case:12759711,inner:13681587,tip:14471876},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692}}},sE={"jbl-tour-pro":{metalness:.25,roughness:.5,clearcoat:.1,clearcoatRoughness:.5,bump:.1},"jbl-live-beam":{metalness:.5,roughness:.5,clearcoat:.2,clearcoatRoughness:.4,bump:.12},"jbl-live-buds":{metalness:.55,roughness:.4,clearcoat:.25,clearcoatRoughness:.35,bump:.12},"jbl-live-flex":{metalness:0,roughness:.12,clearcoat:1,clearcoatRoughness:.05,bump:0}};function rE(i){let e=hh[i].black,t=sE[i],n=$t(512,.7),s=(o,a)=>(o.userData.role=a,o),r=i==="jbl-tour-pro";return{body:s(new Ce({color:e.body,metalness:t.metalness,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,bumpMap:t.bump?n:null,bumpScale:t.bump}),"body"),plate:new Ce({color:16777215,map:nE(r?"grille":i==="jbl-live-buds"?"oval":"pill"),metalness:r?.3:.55,roughness:r?.4:.16,clearcoat:1,clearcoatRoughness:.05}),case:s(new Ce({color:hh[i].black.case,metalness:r?.35:.6,roughness:r?.5:.38,clearcoat:r?.05:.2,clearcoatRoughness:.4,bumpMap:n,bumpScale:.1}),"case"),inner:s(new Ce({color:e.inner,roughness:r?.7:.55,clearcoat:.1,bumpMap:n,bumpScale:.2}),"inner"),silicone:s(new Ce({side:Ft,color:e.tip,roughness:.5,sheen:.5,sheenColor:new ee(7041152),sheenRoughness:.5}),"tip"),dark:new Ae({color:328966,roughness:.9}),mic:new Ae({color:657932,roughness:.8,emissive:new ee(0)}),steel:new Ce({color:12172742,metalness:1,roughness:.28}),copper:new Ce({color:12946274,metalness:1,roughness:.28}),gold:new Ce({color:14264671,metalness:1,roughness:.25}),seam:new Ce({color:13225172,metalness:1,roughness:.18}),speaker:new Ae({map:Bf("#8f939b","#23252a"),metalness:.6,roughness:.45}),micMesh:new Ae({map:Bf("#9ea2aa","#1a1b1e"),metalness:.6,roughness:.5}),glass:new Ce({color:329224,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03}),screen:new Ce({color:658452,map:Ff(),emissive:16777215,emissiveMap:Ff(),emissiveIntensity:.42,roughness:.08,clearcoat:1,clearcoatRoughness:.03,metalness:.1}),ribs:new Ae({color:0,alphaMap:iE(),opacity:.5,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1})}}function Of(i,e,t,n){let s=new Ui;s.moveTo(-i+t,-e),s.lineTo(i-t,-e),s.absarc(i-t,-e+t,t,-Math.PI/2,0),s.lineTo(i,e-t),s.absarc(i-t,e-t,t,0,Math.PI/2),s.lineTo(-i+t,e),s.absarc(-i+t,e-t,t,Math.PI/2,Math.PI),s.lineTo(-i,-e+t),s.absarc(-i+t,-e+t,t,Math.PI,Math.PI*1.5);let r=new as(s,{depth:n,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16});return r.translate(0,0,-n/2),r}function dh(i,e,t=1){let n=new J,s=[new se(.03*t,0)];for(let a=0;a<=24;a++){let l=a/24;s.push(new se((.046+.062*Math.sin(Math.min(1,(1-l)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,l*5)))*t,l*.12*t))}let r=e(new O(new vt(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.scale.set(1,1,1.1);let o=new O(new St(.036*t,28).rotateY(-Math.PI/2),i.micMesh);return o.position.x=-.118*t,n.add(r,o),n}function fh(i,e,t,n=.01){let s=new G().subVectors(t,e).normalize();i.position.copy(t).addScaledVector(s,n),i.quaternion.setFromUnitVectors(lt(-1,0,0),s)}function Jc(i,e,t){let n=new J,s=[];for(let o=0;o<=16;o++)s.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));n.add(e(new O(new vt(s,48).rotateZ(Math.PI/2),i.driver),"driver"));let r=e(new O(new me(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return r.position.x=.03,n.add(r),n.position.copy(t),n.visible=!1,n}function $c(i,e,{hw:t,hl:n,n:s,px:r,py:o,pz:a=0,raise:l=.005}){let c=rn(t,n,s,(h,f)=>l*(1-Math.min(1,Math.pow(Math.abs(h),4)+Math.pow(Math.abs(f),4)))**.35,{rings:10,seg:72}),u=e(new O(c,i.plate),"touch");return u.rotation.y=Math.PI/2,u.position.set(r,o,a),u}function Kc(i,e,t,n,s,r,o=0){let a=new O(rn(i,e,t,()=>0,{rings:10,seg:64}),tn([6,24]));return a.rotation.y=Math.PI/2,a.position.set(s,r,o),a.userData.part="touch",a.userData.side=n==="R"?1:0,a.renderOrder=2,a}function ph({top:i,bottom:e,wTop:t,wBot:n,t:s,rr:r,cx:o=0,zc:a=0}){return(l,c,u)=>{let h=Math.max(e,Math.min(i,c)),f=(h-e)/(i-e),d=n+(t-n)*f,x=Math.hypot(c-h,u-a)-d+r,m=Math.abs(l-o)-s+r;return Math.min(Math.max(x,m),0)+Math.hypot(Math.max(x,0),Math.max(m,0))-r}}function To(i,e,t){let n=Ct(i,e,t.clone().normalize(),.8),s=.004,r=lt(i(n.x+s,n.y,n.z)-i(n.x-s,n.y,n.z),i(n.x,n.y+s,n.z)-i(n.x,n.y-s,n.z),i(n.x,n.y,n.z+s)-i(n.x,n.y,n.z-s)).normalize();return{p:n,n:r}}var ar={stem:{top:.06,bottom:-.3,wTop:.092,wBot:.078,t:.07,rr:.036},headA:{c:lt(-.07,.13,0),r:.15},headB:{c:lt(-.05,.17,-.015),r:.125},noz:{a:lt(-.17,.15,.005),b:lt(-.27,.19,.02),r:.07},plane:.072};function oE(){let{stem:i,headA:e,headB:t,noz:n,plane:s}=ar,r=ph(i),o=vn(e.c.x,e.c.y,e.c.z,e.r),a=vn(t.c.x,t.c.y,t.c.z,t.r),l=Je(n.a.x,n.a.y,n.a.z,n.b.x,n.b.y,n.b.z,n.r);return{f:(u,h,f)=>{let d=De(De(o(u,h,f),a(u,h,f),.07),r(u,h,f),.06);return d=K(d,u-s,.03),De(d,l(u,h,f),.05)}}}function aE(i,e,t,n){let s=oE(),r=Ge("jbll-beam-bud",()=>ze(s.f,[-.4,-.36,-.2],[.12,.32,.2],Yc)),o=new J,a=t(new O(r,e.body),"mics"),l=$c(e,t,{hw:.062,hl:.22,n:3.4,px:ar.plane+8e-4,py:-.04}),c=Kc(.062,.22,3.4,i,ar.plane+.0065,-.04),u=e.mic.clone(),h=[],f=[[lt(-.13,.22,.075),lt(-.25,.95,.4),.014,"steel"],[lt(-.15,.2,-.045),lt(-.3,.95,-.12),.012,"steel"],[lt(-.12,.24,0),lt(-.3,.9,.12),.026,"dark"]];for(let[v,M,S,E]of f){let{p:_,n:b}=To(s.f,v,M),R=Ms(new O(new me(S,S,.006,20),E==="dark"?u:e.steel),b);R.position.copy(_).addScaledVector(b,-6e-4),h.push(R)}let d=new O(new Vt(1,20,12),e.dark);d.scale.set(.004,.028,.02),d.position.set(-ar.stem.t+5e-4,-.12,0);let p=To(s.f,lt(-.01,-.22,0),lt(-.15,-1,.1)),x=Ms(new O(new me(.03,.03,.008,24),e.steel),p.n);x.position.copy(p.p).addScaledVector(p.n,-.001);let m=Ms(new O(new me(.016,.016,.01,16),e.dark),p.n);m.position.copy(p.p).addScaledVector(p.n,5e-4);let g=dh(e,t,1.12);fh(g,ar.noz.a,ar.noz.b,0);let y=Jc(e,t,lt(-.12,.15,0));return o.add(a,l,c,...h,d,x,m,g,y),o.rotation.set(.1,0,-.08),{group:o,head:a,tipGroup:g,driverGroup:y,touch:c,micMat:h[2].material,tipBase:g.position.x,drvBase:y.position.x}}var Eo={head:{c:lt(-.07,.085,0),r:.148,h:.115,rr:.06},stem:{top:.04,bottom:-.3,wTop:.085,wBot:.068,t:.058,rr:.03,cx:0},noz:{a:lt(-.17,.09,0),b:lt(-.26,.115,.025),r:.058},plane:.055};function cE(){let{head:i,stem:e,noz:t,plane:n}=Eo,s=ph(e),r=Dn(i.c.x,i.c.y,i.c.z,i.r,i.h,i.rr),o=Je(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(l,c,u)=>{let h=Math.abs(l-i.c.x)<i.h-.02?.0022*(.5+.5*Math.cos((l-i.c.x)/.022*Math.PI*2)):0,f=De(r(l,c,u)-h,s(l,c,u),.045);return f=K(f,l-n,.02),De(f,o(l,c,u),.05)}}}function lE(i,e,t){let n=cE(),s=Ge("jbll-tourpro-bud",()=>ze(n.f,[-.36,-.36,-.2],[.1,.26,.2],Yc)),r=new J,o=t(new O(s,e.body),"mics"),a=$c(e,t,{hw:.052,hl:.235,n:5,px:Eo.plane+8e-4,py:-.04,raise:.004}),l=Kc(.052,.235,5,i,Eo.plane+.0055,-.04),c=e.mic.clone(),u=To(n.f,lt(-.07,.1,0),lt(0,1,0)),h=t(Ms(new O(new me(.014,.014,.006,16),c),u.n),"mics");h.position.copy(u.p);let f=t(new O(new Vt(1,18,12),e.copper),"driver");f.scale.set(.02,.012,.03),f.position.set(-.025,-.3,0),f.userData.part="case";let d=dh(e,t);fh(d,Eo.noz.a,Eo.noz.b,.012);let p=Jc(e,t,lt(-.1,.085,0));return r.add(o,a,l,h,f,d,p),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:d,driverGroup:p,touch:l,micMat:h.material,tipBase:d.position.x,drvBase:p.position.x}}var bo={a:{p:lt(-.02,-.04,0),q:lt(-.02,.06,0),r:.16},b:{c:lt(-.1,-.02,.03),r:.15},noz:{a:lt(-.17,-.01,.035),b:lt(-.23,.01,.05),r:.07},plane:.118};function uE(){let{a:i,b:e,noz:t,plane:n}=bo,s=Je(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),r=vn(e.c.x,e.c.y,e.c.z,e.r),o=Je(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(l,c,u)=>{let h=De(s(l,c,u),r(l,c,u),.09);return h=K(h,l-n,.035),De(h,o(l,c,u),.05)}}}function hE(i,e,t){let n=uE(),s=Ge("jbll-buds-bud",()=>ze(n.f,[-.38,-.26,-.22],[.14,.3,.22],Yc)),r=new J,o=t(new O(s,e.body),"mics"),a=$c(e,t,{hw:.092,hl:.14,n:2.3,px:bo.plane+8e-4,py:.01,raise:.006}),l=Kc(.092,.14,2.3,i,bo.plane+.0075,.01),c=e.mic.clone(),u=[],h=[[lt(-.12,.1,.1),lt(-.3,.7,.9),.028,"micMesh"],[lt(-.14,.18,-.02),lt(-.3,.95,-.1),.012,"dark"],[lt(-.1,-.12,.1),lt(-.3,-.7,.8),.01,"steel"]];for(let[p,x,m,g]of h){let{p:y,n:v}=To(n.f,p,x),M=Ms(new O(new me(m,m,.006,20),g==="dark"?c:e[g]),v);M.position.copy(y).addScaledVector(v,-8e-4),u.push(M)}let f=dh(e,t,1.1);fh(f,bo.noz.a,bo.noz.b,0);let d=Jc(e,t,lt(-.1,0,0));return r.add(o,a,l,...u,f,d),r.rotation.set(.05,0,-.1),{group:r,head:o,tipGroup:f,driverGroup:d,touch:l,micMat:u[1].material,tipBase:f.position.x,drvBase:d.position.x}}var So={head:{p:lt(-.06,.12,.02),q:lt(-.04,.2,-.01),r:.158},stem:{top:.06,bottom:-.4,wTop:.088,wBot:.064,t:.062,rr:.034,cx:0},plane:.064,dish:{dir:lt(-.95,.16,.28),r:.085}};function dE(){let{head:i,stem:e,plane:t,dish:n}=So,s=ph(e),r=Je(i.p.x,i.p.y,i.p.z,i.q.x,i.q.y,i.q.z,i.r),o=(h,f,d)=>K(De(r(h,f,d),s(h,f,d),.07),h-t,.03),a=Ct(o,lt(-.05,.15,.02),n.dir.clone().normalize(),.5),l=n.dir.clone().normalize(),c=(h,f,d)=>{let p=h-a.x,x=f-a.y,m=d-a.z,g=p*l.x+x*l.y+m*l.z,v=Math.hypot(p-l.x*g,x-l.y*g,m-l.z*g)-n.r+.006,M=Math.abs(g)-.012+.006;return Math.min(Math.max(v,M),0)+Math.hypot(Math.max(v,0),Math.max(M,0))-.006};return{f:(h,f,d)=>K(o(h,f,d),-c(h,f,d),.006),G:a,dn:l}}function fE(i,e,t){let n=dE(),s=Ge("jbll-flex-bud",()=>ze(n.f,[-.3,-.46,-.22],[.1,.38,.22],Yc)),r=new J,o=t(new O(s,e.body),"mics"),a=$c(e,t,{hw:.05,hl:.27,n:4.2,px:So.plane+8e-4,py:-.07,raise:.004}),l=Kc(.05,.27,4.2,i,So.plane+.0055,-.07),c=new J,u=t(new O(new St(So.dish.r-.006,36),e.speaker),"tips");u.material.side=Ft,u.quaternion.setFromUnitVectors(lt(0,0,1),n.dn),c.add(u),c.position.copy(n.G).addScaledVector(n.dn,.004);let h=e.mic.clone(),f=To(n.f,lt(-.005,-.3,0),lt(0,-1,.25)),d=t(Ms(new O(new me(.036,.036,.008,24),e.micMesh),f.n),"mics");d.material=h,d.position.copy(f.p).addScaledVector(f.n,-.002);let p=Ms(new O(new Zt(.038,.004,8,32).rotateX(Math.PI/2),e.steel),f.n);p.position.copy(f.p).addScaledVector(f.n,5e-4);let x=[-.07,-.015].map(g=>{let y=new O(new St(.011,14).rotateY(-Math.PI/2),e.dark);return y.position.set(-So.stem.t-8e-4,g-.12,0),y}),m=Jc(e,t,lt(-.07,.14,.02));return r.add(o,a,l,c,d,p,...x,m),r.rotation.set(.1,0,-.08),{group:r,head:o,tipGroup:c,driverGroup:m,touch:l,micMat:d.material,tipBase:c.position.x,drvBase:m.position.x}}var zf={"jbl-tour-pro":lE,"jbl-live-beam":aE,"jbl-live-buds":hE,"jbl-live-flex":fE},pE={"jbl-tour-pro":{hw:.51,hd:.27,r:.13,rr:.075,H:1.11,LH:.32,wells:"tour",screen:"front",pad:!1},"jbl-live-beam":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0},"jbl-live-buds":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"bean",screen:"top",pad:!0},"jbl-live-flex":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0}};function Gf(i,e,t){if(i.wells==="bean")return Et(t*.24,e-.07,.02,.19,.13,.27);if(i.wells==="tour"){let r=Et(t*.21,e-.1,0,.15,.16,.17),o=Je(t*.21,e-.16,0,t*.21,e-.5,0,.085);return(a,l,c)=>De(r(a,l,c),o(a,l,c),.05)}let n=Et(t*.2,e-.06,-.12,.15,.12,.16),s=Je(t*.2,e-.09,-.08,t*.32,e-.12,.26,.07);return(r,o,a)=>De(n(r,o,a),s(r,o,a),.06)}function mE(i){let e=pE[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a}=e,l=o-a,c=.03,u=.005,h=rt(t,n,s,0,o,r),f=e.swell||0,d=(E,_,b)=>{let R=(_-l)/(o*.6),T=1+f*Math.max(0,1-R*R);return h(E/T,_,b/T)*T},p=o-c-.01,x=rt(t-c,n-c,Math.max(.04,s-c),l-.2,p,Math.max(.02,r-c));if(e.pad){let E=rt(t*.6,n*.55,.1,p-.045,p+.2,.025),_=x;x=(b,R,T)=>K(_(b,R,T),-E(b,R,T),.012)}let m=rt(t-c,n-c,Math.max(.04,s-c),l-.03,l+.2,.012),g=Gf(e,l,-1),y=Gf(e,l,1),v=At(0,l*.36,-n,.05,.017,.03,.014);return{C:e,HB:l,outer:d,base:(E,_,b)=>{let R=K(d(E,_,b),_-(l-u),.008);return R=K(R,-m(E,_,b),.01),R=K(R,-Math.min(g(E,_,b),y(E,_,b)),.02),R=K(R,-v(E,_,b),.003),R},lid:(E,_,b)=>K(K(d(E,_,b),l+u-_,.008),-x(E,_,b),.012)}}function gE(i,e,t){let n=mE(i),{hw:s,hd:r,H:o,r:a,rr:l}=n.C,{HB:c}=n,u=n.C.LH,h=(R,T,C)=>n.outer(R,T,C)<-.012?1:0,f=.03,d=Ge(`jbll-${i}-case`,()=>ze(n.base,[-s-f,-f,-r-f],[s+f,c+.02,r+f],Hf,{classify:h})),p=Ge(`jbll-${i}-lid`,()=>ze(n.lid,[-s-f,c-.02,-r-f],[s+f,o+.08,r+f],Hf,{classify:h}).translate(0,-c,r)),x=new J,m=i==="jbl-tour-pro";x.position.y=m?-1.2:-.95,x.add(t(new O(d,[e.case,e.inner]),"case"));let g=new J;g.position.set(0,c,-r),g.add(t(new O(p,[e.case,e.inner]),"case")),g.rotation.x=-1.9,x.add(g);let y=new O(new mo(m?.4:.34,.05,.05,3,.012),e.steel);y.position.set(0,c+.002,-r+.022),x.add(y);let v=m?{x:.21,y:c-.58,z:0}:n.C.wells==="bean"?{x:.24,y:c-.195,z:.02}:{x:.2,y:c-.172,z:-.1};for(let R of[-1,1])for(let T of[-.022,.022]){let C=new O(new me(.008,.008,.012,12),e.gold);C.position.set(R*v.x+T,v.y,v.z),x.add(C)}if(!m){let R=new O(new Fn(s*2-.34,.15).rotateX(-Math.PI/2),e.ribs);R.position.set(0,c-.03+.001,-r+.16),x.add(R);for(let T of[-1,1]){let C=new O(new St(.018,18).rotateX(-Math.PI/2),e.dark);C.position.set(T*(s-.1),c-.03+.001,.12),x.add(C)}}let M=new J,S;if(n.C.screen==="top"){let R=s-.13,T=r-.12,C=new O(Of(R,T,.085,.012).rotateX(-Math.PI/2),e.glass);C.position.set(0,u-.004,r),S=new O(rn(R-.07,T-.07,7,()=>0,{rings:4,seg:48}),e.screen),S.rotation.x=-Math.PI/2,S.position.set(0,u+.0075,r),M.add(C,S),g.add(M)}else{let R=s-.06,T=.33,C=new O(Of(R,T,.05,.012),e.glass);C.position.set(0,.07+T,r-.003),S=new O(rn(R-.045,T-.045,7,()=>0,{rings:4,seg:48}),e.screen),S.position.set(0,.07+T,r+.0085),M.add(C,S),x.add(M);let I=new Ui,A=(B,H,F,k)=>{B.moveTo(-H+k,-F),B.lineTo(H-k,-F),B.absarc(H-k,-F+k,k,-Math.PI/2,0),B.lineTo(H,F-k),B.absarc(H-k,F-k,k,0,Math.PI/2),B.lineTo(-H+k,F),B.absarc(-H+k,F-k,k,Math.PI/2,Math.PI),B.lineTo(-H,-F+k),B.absarc(-H+k,-F+k,k,Math.PI,Math.PI*1.5)};A(I,s+.001,r+.001,a);let w=new rs;A(w,s-.02,r-.02,a-.02),I.holes.push(w);let P=new as(I,{depth:.014,bevelEnabled:!1,curveSegments:12});P.rotateX(-Math.PI/2);let N=new O(P,e.seam);N.position.y=c-.007,N.scale.set(1,1,-1),x.add(N);let U=new O(new mo(s*1.5,.5,.02,3,.01),e.inner);U.position.set(0,c*.5,-r-.003),x.add(U)}S.userData.part="case";let E=new Rt({color:0,toneMapped:!1}),_=new O(new Vt(.011,14,10),E);_.scale.z=.4,_.position.set(0,m?.03:c*.4,r+.001),_.userData.part="case",x.add(_);let b=new O(new Ht(.011,.07,4,12).rotateZ(Math.PI/2),e.dark);return b.scale.z=.3,b.position.set(0,c*.36,-r+.004),x.add(b),{caseGroup:x,lidPivot:g,leds:[_],HB:c,D:r*2,screenMesh:S}}var xE={"jbl-tour-pro":{sideX:.62,sideY:.1,sideZ:.1,rotY:.35,scale:1,rootY:.55,views:{home:{az:.5,polar:1.28,r:7.4},controls:{az:1.2,polar:1.32,r:5.4},device:{az:-.25,polar:1.12,r:6.6},explode:{az:.6,polar:1.15,r:8.2}}},"jbl-live-beam":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-buds":{sideX:.62,sideY:.12,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-flex":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}}};function wo(i="jbl-live-beam"){zf[i]||(i="jbl-live-beam");let e=rE(i),t=xE[i],n={},s=new J;s.name=i;let r=(I,A)=>{I.userData.part=A,I.castShadow=!0;let w=P=>{let N=P.clone();return P.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(N.onBeforeCompile=P.onBeforeCompile,N.customProgramCacheKey=P.customProgramCacheKey),N};I.material=Array.isArray(I.material)?I.material.map(w):w(I.material);for(let P of[I.material].flat())(n[A]||=new Set).add(P);return I},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:u}=gE(i,e,r);s.add(o);let h={};for(let I of["L","R"]){let A=I==="R"?1:-1,w=new J;w.position.set(A*t.sideX,t.sideY,t.sideZ);let P=new J,N=zf[i](I,e,r);N.group.scale.x=A,P.add(N.group),P.rotation.y=-A*t.rotY,w.add(P),s.add(w),h[I]={...N,sideGroup:w,mount:P}}s.position.y=t.rootY,s.scale.setScalar(t.scale);let f=new ee,d={},p=0,x=0,m=1,g=1,y="off",v=new ee(16777215),M=0,S=0,E=0,_=(I,A,w)=>new G(I,A,w),b=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T=hh[i],C={root:s,sides:h,parts:n,touchPanel:h.R.touch,touchPanels:b,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:t.rootY,shieldScale:[.36,.4,.4],ringScale:.64,finishes:Object.keys(T),finish:"black",views:{...t.views,sound:t.views.home,minR:3.2,maxR:13},anchors:{touch:()=>h.R.touch.localToWorld(_(0,.08,0)),mics:()=>h.L.head.localToWorld(_(0,.2,0)),tips:()=>h.R.tipGroup.localToWorld(_(-.2,0,0)),case:()=>o.localToWorld(_(.42,c*.6,u/2)),driver:()=>h.R.driverGroup.localToWorld(_(0,.09,0))},setExplode(I){x=I?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(I,A){y=I,A&&v.set(A)},setMicGlow(I){S=I?1:0},thump(I=1){E=Math.max(E,I)},ripple(I,A,w){(w||C.touchPanel).material.uniforms.uRipple.value.set(I.x,I.y,A)},swipe(I,A,w){C.touchPanel.material.uniforms.uSwipe.value.set(I,A,0,w)},get exploded(){return p},setFinish(I){let A=T[I]||T.black;C.finish=T[I]?I:"black";for(let w of Object.values(n))for(let P of w){let N=P.userData&&P.userData.role;N&&A[N]!=null&&P.color.set(A[N])}},update(I,A,w){let P=1-Math.pow(.0015,I);p+=(x-p)*P*.9;let N=Uf(p);m+=(Math.max(g,N)-m)*P*.7,a.rotation.x=-1.9*Uf(m);for(let B of["L","R"]){let H=h[B],F=B==="R"?1:-1,k=Math.sin(A*1.1+(F>0?0:1.7))*.03;H.sideGroup.position.set(F*(t.sideX+.3*N),t.sideY+.3*N+k,t.sideZ),H.tipGroup.position.x=H.tipBase-.3*N,H.driverGroup.visible=N>.02,H.driverGroup.position.x=H.drvBase-.16*N;let j=1+E*.02;H.group.scale.set(F*j,j,j)}E*=Math.pow(.02,I);for(let[B,H]of Object.entries(n)){d[B]=(d[B]||0)+((C.hover===B?1:0)-(d[B]||0))*P,f.copy(C.accent).multiplyScalar(.13*d[B]);for(let F of H)F.emissive&&!R.has(F)&&!F.emissiveMap&&F.emissive.copy(f)}for(let B of b){let H=B.material.uniforms;H.uTime.value=A,H.uColor.value.copy(C.accent),H.uHoverAmt.value+=((C.hover==="touch"?1:0)-H.uHoverAmt.value)*P,H.uEnabled.value+=((w.touchPanel?1:.15)-H.uEnabled.value)*P}M+=(S-M)*P;let U=M*(.55+.45*Math.sin(A*5));for(let B of R)B.emissive.copy(C.accent).multiplyScalar(U*1.4+.13*(d.mics||0));l.forEach(B=>{let H=0;y==="connected"?H=.9:y==="pairing"?H=Math.sin(A*12)>0?1:0:y==="charging"&&(H=.4+.6*(.5+.5*Math.sin(A*2))),B.material.color.copy(v).multiplyScalar(H*3)})}};return s.traverse(I=>{I.isMesh&&I.userData.part&&C.pickables.push(I)}),C.pickables.push(...b.filter(I=>!C.pickables.includes(I))),C}var yh=$t(512,.7),Ve=(i,e,t)=>new G(i,e,t),kf=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},mh=(i,e,t)=>i+(e-i)*t,_h=i=>Math.max(0,Math.min(1,i)),Mh={"jbl-tune-beam":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}},"jbl-tune-buds":{black:{label:"Black",body:1250326,rim:1513499,inner:526602},white:{label:"White",body:14474458,rim:15658734,inner:7105904},blue:{label:"Blue",body:4280445,rim:5596570,inner:988196}},"jbl-tune-flex":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}}},yE={"jbl-tune-beam":"beam","jbl-tune-buds":"buds","jbl-tune-flex":"flex"},cr={beam:"jbl-tune-beam",buds:"jbl-tune-buds",flex:"jbl-tune-flex"};function gh(i){return new Ce({color:i.color,roughness:i.roughness,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?yh:null,bumpScale:i.bump||0,sheen:i.sheen??.12,sheenColor:new ee(5922408),sheenRoughness:.7})}function _E(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-jbl",t}function ME(i,e){let t=Mh[cr[i]][e],n=e==="white",s={color:t.body,roughness:n?.6:.66,bump:n?.1:.16};return{body:gh({...s,clearcoat:.08,clearcoatRoughness:.5}),shell:_E(gh({color:t.rim,roughness:.4,clearcoat:.3,clearcoatRoughness:.3,sheen:.04}),{color:t.body,roughness:.68,clearcoat:.04}),case:gh({color:t.body,roughness:n?.62:.7,bump:n?.12:.2,clearcoat:.04}),inner:new Ce({color:t.inner,roughness:.8,clearcoat:.05,clearcoatRoughness:.6,envMapIntensity:.2,bumpMap:yh,bumpScale:.08}),dark:new Ae({color:328966,roughness:.9}),silicone:new Ce({color:n?12171703:t.body,roughness:.58,sheen:.2,sheenColor:new ee(4869720),side:Ft}),mesh:new Ae({color:657932,roughness:.9,bumpMap:yh,bumpScale:.5}),gold:new Ce({color:13806434,metalness:1,roughness:.28}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1})}}var vs=(i,e,t,n)=>{let s=Math.min(e,t,n);return(r,o,a)=>(Math.hypot((r-i.x)/e,(o-i.y)/t,(a-i.z)/n)-1)*s},Yf=(i,e)=>(i.quaternion.setFromUnitVectors(Ve(0,1,0),e),i),vh=(i,e,t,n)=>{let s=i.clone().addScaledVector(e,t-n);return vn(s.x,s.y,s.z,t)},Vf=(i,e,t,n,s)=>{let r=n-s,o=i.clone().addScaledVector(t,r),a=e.clone().addScaledVector(t,r);return Je(o.x,o.y,o.z,a.x,a.y,a.z,n)},Zf=(i,e)=>Ve(i(e.x+.004,e.y,e.z)-i(e.x-.004,e.y,e.z),i(e.x,e.y+.004,e.z)-i(e.x,e.y-.004,e.z),i(e.x,e.y,e.z+.004)-i(e.x,e.y,e.z-.004)).normalize();function Jf(i,e,{r0:t=.06,dome:n=.09,len:s=.12,oval:r=1,mouth:o=.72}={}){let a=new J,l=e(new O(new me(t*.95,t,.1,32).rotateZ(Math.PI/2),i.silicone),"tips");l.position.x=-.03,l.scale.z=r,a.add(l);let c=[],u=t*o;for(let p=0;p<=32;p++){let x=p/32,m=x<.6?t*.95+(n-t*.95)*Math.sin(x/.6*Math.PI*.5):u+(n-u)*Math.sqrt(Math.max(0,1-((x-.6)/.4)**2));c.push(new se(m,x*s))}let h=e(new O(new vt(c,48).rotateZ(Math.PI/2),i.silicone),"tips");h.position.x=-.05,h.scale.z=r,a.add(h);let f=new O(new me(t*.7,t*.7,.05,28,1,!0).rotateZ(Math.PI/2),i.mesh);f.position.x=-.05-s+.012,f.scale.z=r;let d=new O(new St(t*.58,24).rotateY(-Math.PI/2),i.mesh);return d.position.x=f.position.x-.014,d.scale.z=r,a.add(f,d),a}function $f(i,e,t){i.position.copy(e),i.quaternion.setFromUnitVectors(Ve(-1,0,0),t)}function Kf(i,e,t,n=()=>0){let s=new O(rn(i,e,2.4,n,{rings:12,seg:72}),tn([8,14]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=t==="R"?1:0,s.renderOrder=2,s}function jf(i,e){let t=new J,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.09,-.016*Math.pow(1-r/16,1.5)));t.add(e(new O(new vt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new me(.038,.038,.032,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}var Wf=.0058,vE={beam:{cx:.03,top:.02,bottom:-.5,hx0:.066,hx1:.084,hz0:.096,hz1:.122,rr:.056},flex:{cx:.02,top:0,bottom:-.62,hx0:.05,hx1:.066,hz0:.066,hz1:.09,rr:.043}};function EE(i){let e=vE[i],t=i==="flex",n=(e.top+e.bottom)/2,s=(e.top-e.bottom)/2,r=(b,R,T)=>{let C=_h((R-e.bottom)/(e.top-e.bottom)),I=mh(e.hx0,e.hx1,C),A=mh(e.hz0,e.hz1,C),w=Math.abs(b-e.cx)-I+e.rr,P=Math.abs(R-n)-s+e.rr,N=Math.abs(T)-A+e.rr;return Math.hypot(Math.max(w,0),Math.max(P,0),Math.max(N,0))+Math.min(Math.max(w,P,N),0)-e.rr},o=t?vs(Ve(-.005,.035,0),.135,.16,.165):vs(Ve(0,.06,0),.158,.172,.18),a=t?vs(Ve(.008,-.07,0),.088,.18,.115):vs(Ve(.02,-.02,0),.11,.15,.14),l=t?Ve(-.09,.02,0):Ve(-.095,.035,.028),c=t?Ve(-.2,0,.012):Ve(-.2,.01,.045),u=t?(()=>{let b=Je(l.x,l.y,l.z+.036,c.x,c.y,c.z+.036,.06),R=Je(l.x,l.y,l.z-.036,c.x,c.y,c.z-.036,.06);return(T,C,I)=>K(De(b(T,C,I),R(T,C,I),.045),c.x-.025-T,.012)})():Je(l.x,l.y,l.z,c.x,c.y,c.z,.072),h=(b,R,T)=>{let C=De(o(b,R,T),a(b,R,T),.07);return C=De(C,r(b,R,T),.05),C=De(C,u(b,R,T),.05),K(C,b-(e.cx+e.hx1+.004),.03)},f=Ve(.45,.78,-.42).normalize(),d=Ct(h,Ve(0,.05,0),f,.5),p=Ve(0,.5,.85).normalize(),x=Vf(d.clone().addScaledVector(p,-.034),d.clone().addScaledVector(p,.034),f,.0115,.02),m=e.cx+mh(e.hx0,e.hx1,.6),g=Ve(m,t?-.2:-.15,0),y=Ve(m,t?-.42:-.31,0),v=Vf(g,y,Ve(1,0,0),t?.03:.034,.0065),M=Ve(.35,-1,0).normalize(),S=Ct(h,Ve(e.cx,e.bottom+.15,0),Ve(.35,-1,0).normalize(),.5),E=vh(S,M,.0105,.018);return{f:(b,R,T)=>K(K(K(h(b,R,T),-x(b,R,T),.003),-v(b,R,T),.004),-E(b,R,T),.002),S:e,nA:l,nB:c,hP:d,hn:f,tangent:p,fx:m,pillA:g,pillB:y,footP:S,footN:M,base:h}}var Qf={},Eh=i=>Qf[i]||=EE(i),bh=()=>Qf.buds||=wE();function Sh(i){if(i==="buds"){let t=bh();return Ge("jblt-jbl-tune-buds-bud",()=>ze(t.f,[-.3,-.22,-.28],[.17,.22,.28],Wf*.95,{mix:(n,s,r)=>t.mix(n,s,r)}))}let e=Eh(i);return Ge(`jblt-${cr[i]}-bud`,()=>ze(e.f,[-.3,e.S.bottom-.03,-.26],[.2,.3,.26],Wf))}function bE(i,e){let t=new J,n=e(new O(new St(.052,32).rotateY(-Math.PI/2),i.mesh),"tips");n.scale.z=1.75,n.position.x=-.0015;let s=e(new O(new Zt(.052,.0055,8,48).rotateY(Math.PI/2),i.body),"tips");return s.scale.z=1.75,t.add(n,s),t}function SE(i,e,t,n){let s=Eh(i),r=s.S,o=Sh(i),a=new J,l=n(new O(o,t.body),"touch"),c=new J;c.position.set(s.fx+.0012,(s.pillA.y+s.pillB.y)/2,0),c.add(Kf(.06,.11,e));let u=c.children[0],h=t.dark.clone();h.emissive=new ee(0);let f=n(new O(new Ht(.0075,.058,4,12),h),"mics");f.quaternion.setFromUnitVectors(Ve(0,1,0),s.tangent),f.position.copy(s.hP).addScaledVector(s.hn,-.012);let d=n(Yf(new O(new me(.0075,.0075,.004,18),h),s.footN),"mics");d.position.copy(s.footP).addScaledVector(s.footN,-.014);let p=s.pillA.distanceTo(s.pillB),x=new O(new Ht(TE(i)*.8,p,6,16),t.inner);x.scale.x=.12,x.position.set(s.fx-.0058,(s.pillA.y+s.pillB.y)/2,0);let m=s.nB.clone().sub(s.nA).normalize(),g;i==="flex"?(g=bE(t,n),g.position.set(s.nB.x-.025,s.nB.y,s.nB.z)):(g=Jf(t,n,{r0:.066,dome:.1,len:.11,oval:1.1}),$f(g,s.nB.clone().addScaledVector(m,.045),m));let y=jf(t,n);y.position.set(-.08,.04,0);let v=(M,S)=>{let E=Ct(s.base,M,S.clone().normalize(),.5);return{p:E,n:Zf(s.base,E)}};for(let M of[-.04,.04]){let S=v(Ve(0,-.3,M),Ve(-1,0,0)),E=new O(new me(.0085,.0085,.004,16),t.gold);E.quaternion.setFromUnitVectors(Ve(0,1,0),S.n),E.position.copy(S.p).addScaledVector(S.n,6e-4),a.add(E)}return a.add(l,c,x,f,d,g,y),{group:a,head:l,tipGroup:g,driverGroup:y,stemGroup:new J,touch:u,micMats:[h],micPos:s.hP.clone(),tipBase:g.position.x,drvBase:y.position.x,bottom:r.bottom}}var TE=i=>i==="flex"?.03:.034;function wE(){let n=Dn(0,0,0,.215,.1,.062),s=(b,R,T)=>n(b,R/.8,T)*.8,r=vs(Ve(-.1,-.015,0),.14,.15,.185),o=Ve(-.14,-.025,0),a=Ve(-.21,-.035,0),l=Je(o.x,o.y,o.z,a.x,a.y,a.z,.08),c={a:.158,b:.118,depth:.007},u=(b,R,T)=>(Math.hypot(T/c.a,R/c.b)-1)*c.b,h=(b,R,T)=>Math.max(u(b,R,T),-(b-(.1-c.depth))),f=(b,R,T)=>De(De(s(b,R,T),r(b,R,T),.07),l(b,R,T),.05),d=(b,R,T)=>K(f(b,R,T),-h(b,R,T),.007),p=Ve(.02,.17,.06),x=Ve(0,-.17,-.05),m=Ve(.12,1,.1).normalize(),g=Ve(.12,-1,-.1).normalize(),y=Ct(f,Ve(0,0,.06),m,.5),v=Ct(f,Ve(0,0,-.05),g,.5),M=vh(y,m,.0075,.016),S=vh(v,g,.0075,.016);return{f:(b,R,T)=>K(K(d(b,R,T),-M(b,R,T),.002),-S(b,R,T),.002),D:.1,plate:c,nA:o,nB:a,tP:y,tN:m,lP:v,lN:g,mix:(b,R,T)=>(1-kf(-.012,-.002,u(b,R,T)))*kf(.1-c.depth-.004,.1-c.depth+.0015,b),base0:f,top:p,low:x}}function RE(i,e,t){let n=bh(),s=Sh("buds"),r=new J,o=t(new O(s,e.shell),"touch"),a=new J;a.position.set(n.D-n.plate.depth+.0012,0,0);let l=Kf(n.plate.a*.92,n.plate.b*.92,i);a.add(l);let c=e.dark.clone();c.emissive=new ee(0);let u=(m,g)=>{let y=t(Yf(new O(new me(.0055,.0055,.004,18),c),g),"mics");return y.position.copy(m).addScaledVector(g,-.012),y},h=n.nB.clone().sub(n.nA).normalize(),f=Jf(e,t,{r0:.068,dome:.105,len:.115,oval:1.12});$f(f,n.nB.clone().addScaledVector(h,.04),h);let d=jf(e,t);d.position.set(-.07,0,0);let p=(m,g)=>{let y=Ct(n.base0,m,g.clone().normalize(),.5);return{p:y,n:Zf(n.base0,y)}},x=(m,g,y,v=6e-4)=>{let M=new O(m,g);M.quaternion.setFromUnitVectors(Ve(0,1,0),y.n),M.position.copy(y.p).addScaledVector(y.n,v),r.add(M)};for(let m of[-.055,.055])x(new me(.0085,.0085,.004,16),e.gold,p(Ve(-.05,-.075,m),Ve(-.4,-1,0)));return x(new me(.0135,.0135,.003,24),e.dark,p(Ve(-.05,.07,0),Ve(-.5,1,0))),r.add(o,a,u(n.tP,n.tN),u(n.lP,n.lN),f,d),{group:r,head:o,tipGroup:f,driverGroup:d,stemGroup:new J,touch:l,micMats:[c],micPos:n.tP.clone(),tipBase:f.position.x,drvBase:d.position.x,bottom:-.17}}var Th={beam:{hw:.62,hd:.5,r:.4,rr:.26,H:.66,LH:.25,dome:.03,stem:!0},flex:{hw:.52,hd:.5,r:.36,rr:.26,H:.64,LH:.25,dome:.045,stem:!0},buds:{hw:.62,hd:.5,r:.36,rr:.25,H:.68,LH:.25,dome:.03,stem:!1}},Xf=.0088,ep=-.85,AE={beam:{tip:Ve(-.93,.3,.12),up:Ve(0,.28,-.96),yaw:-.14,wx:.31,show:.13},flex:{tip:Ve(-.92,.36,.12),up:Ve(0,.34,-.94),yaw:-.2,wx:.25,show:.13,dz:.03},buds:{out:Ve(.8,.52,-.28),wx:.31,show:.14}},xh={};function tp(i){if(xh[i])return xh[i];let e=AE[i],t=Th[i],n=t.H-t.LH,s,r;i==="buds"?(s=e.out.clone().normalize(),r=Ve(0,.3,1),r.addScaledVector(s,-r.dot(s)).normalize()):(s=e.tip.clone().applyAxisAngle(Ve(0,1,0),e.yaw).negate().normalize(),r=e.up.clone().applyAxisAngle(Ve(0,1,0),e.yaw),r.addScaledVector(s,-r.dot(s)).normalize());let o=new G().crossVectors(s,r),a=new tt().makeBasis(s,r,o),l=Sh(i).attributes.position.array,c=Ve(1e9,1e9,1e9),u=Ve(-1e9,-1e9,-1e9),h=Ve(0,0,0);for(let M=0;M<l.length;M+=9)h.set(l[M],l[M+1],l[M+2]).applyMatrix4(a),c.min(h),u.max(h);let f=i==="buds"?bh():Eh(i),d=f.nB.clone().sub(f.nA).normalize(),p=f.nB.clone().addScaledVector(d,i==="flex"?.03:.16),x=i==="flex"?[p]:[p,p.clone().add(Ve(0,.08,0)),p.clone().add(Ve(0,-.08,0)),p.clone().add(Ve(0,0,.1))],m=c.clone(),g=u.clone();for(let M of x)h.copy(M).applyMatrix4(a),m.min(h),g.max(h);let y=Ve(e.wx-(c.x+u.x)/2,n+e.show-g.y,-(c.z+u.z)/2+(e.dz??-.03)),v={R:a,T:y,minY:y.y+m.y,maxY:y.y+g.y,minX:y.x+m.x,maxX:y.x+g.x,SH:f,dir:d,bodyLo:c.clone().add(y),bodyHi:u.clone().add(y)};return xh[i]=v,v}function CE(i){let e=tp(i),t=e.SH,n=e.R.clone().transpose().elements,s=i==="buds"?t.base0:t.base,r=Je(t.nB.x,t.nB.y,t.nB.z,t.nB.x+e.dir.x*.26,t.nB.y+e.dir.y*.26,t.nB.z+e.dir.z*.26,i==="flex"?.09:.11),o=e.bodyLo.clone().add(e.bodyHi).multiplyScalar(.5),a=e.bodyLo.distanceTo(e.bodyHi)/2+.3,l=.014,c=(u,h,f)=>{let d=Math.hypot(u-o.x,h-o.y,f-o.z)-a;if(d>.04)return d;let p=u-e.T.x,x=h-e.T.y,m=f-e.T.z,g=n[0]*p+n[4]*x+n[8]*m,y=n[1]*p+n[5]*x+n[9]*m,v=n[2]*p+n[6]*x+n[10]*m;return Math.min(s(g,y,v),r(g,y,v))-l};return(u,h,f)=>Math.min(c(u,h,f),c(-u,h,f))}function PE(i){let e=Th[i],{hw:t,hd:n,r:s,rr:r,H:o,LH:a,dome:l}=e,c=o-a,u=.028,h=.005,f=rt(t,n,s,0,o,r),d=(E,_,b)=>{let R=1+.04*Math.sin(Math.PI*_h(_/o)),T=l?l*_h((_-c)/a)*Math.max(0,1-(E/t)**2-(b/n)**2*.4):0;return f(E/R,_,b/R)*R-T},p=rt(t-u,n-u,s-u,c-.2,o-u-.01,Math.max(.02,r-u)),x=rt(t-u,n-u,s-u,c-.035,c+.2,.012),m=CE(i),g=vs(Ve(0,c-.02,n+.03),.27,.125,.17),y=vs(Ve(0,c-.01,n-.04),.245,.1,.075),v=At(0,c*.38,-n,.05,.015,.03,.013);return{C:e,HB:c,outer:d,base:(E,_,b)=>{let R=K(d(E,_,b),_-(c-h),.008);return R=K(R,-x(E,_,b),.008),R=K(R,-m(E,_,b),.02),R=De(R,K(K(y(E,_,b),d(E,_,b),.01),c-.03-_,.008),.012),R=K(R,-v(E,_,b),.003),R},lid:(E,_,b)=>K(K(K(d(E,_,b),c+h-_,.008),-p(E,_,b),.01),-g(E,_,b),.01),deck:x,cavity:p,well:m}}function IE(i,e,t){let n=PE(i),{hw:s,hd:r,H:o}=n.C,a=n.HB,l=(b,R,T)=>n.deck(b,R,T)<.006||n.well(b,R,T)<.012?1:0,c=(b,R,T)=>n.cavity(b,R,T)<.012?1:0,u=.03,h=Ge(`jblt-${cr[i]}-case`,()=>ze(n.base,[-s-u,-u,-r-u],[s+u,a+.16,r+u],Xf,{classify:l})),f=Ge(`jblt-${cr[i]}-lid`,()=>ze(n.lid,[-s-u,a-.02,-r-u],[s+u,o+.08,r+u],Xf,{classify:c}).translate(0,-a,r)),d=new J;d.position.y=ep;let p=t(new O(h,[e.case,e.inner]),"case"),x=t(new O(f,[e.case,e.inner]),"case");d.add(p);let m=new J;m.position.set(0,a,-r),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new O(new me(.026,.026,.26,24).rotateZ(Math.PI/2),e.inner);g.position.set(0,a-.004,-r+.012),d.add(g);let y=Ct(n.base,Ve(0,a*.38,0),Ve(0,0,-1),1).z,v=new O(new Ht(.0105,.07,4,12).rotateZ(Math.PI/2),e.dark);v.scale.z=.3,v.position.set(0,a*.38,y+.004),d.add(v);let M=[],S=a+.03,E=Ct(n.base,Ve(0,S,r-.2),Ve(0,0,1),.4).z+.001,_=()=>new Rt({color:0,toneMapped:!1});for(let b of[-.065,0,.065]){let R=new O(new Ht(.0062,.036,4,10),_());R.rotation.z=-.42,R.scale.z=.4,R.position.set(b,S,E),R.userData.part="case",d.add(R),M.push(R)}return{caseGroup:d,lidPivot:m,leds:M,HB:a,D:r*2,hd:r}}var qf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function jc(i="jbl-tune-beam",e="black"){let t=yE[i]||(cr[i]?i:"beam"),n=cr[t];Mh[n][e]||(e="black");let s=ME(t,e),r={},o=new J;o.name=n;let a=(H,F)=>{H.userData.part=F,H.castShadow=!0;let k=j=>{let re=j.clone();return j.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(re.onBeforeCompile=j.onBeforeCompile,re.customProgramCacheKey=j.customProgramCacheKey),re};H.material=Array.isArray(H.material)?H.material.map(k):k(H.material);for(let j of[H.material].flat())(r[F]||=new Set).add(j);return H},{caseGroup:l,lidPivot:c,leds:u,HB:h,D:f}=IE(t,s,a);o.add(l);let p=Th[t].stem,x={},m=tp(t),g=new tt().makeScale(-1,1,1),y=new Bt().setFromRotationMatrix(m.R),v=new Bt().setFromRotationMatrix(g.clone().multiply(m.R).multiply(g));for(let H of["L","R"]){let F=H==="R"?1:-1,k=new J,j=new J,re=p?SE(t,H,s,a):RE(H,s,a);re.group.scale.x=F,j.add(re.group),k.add(j),k.quaternion.copy(F>0?y:v),k.userData.y0=m.T.y+ep,k.position.set(F*m.T.x,k.userData.y0,m.T.z),o.add(k),x[H]={...re,sideGroup:k,mount:j}}o.position.y=0,o.scale.setScalar(1.2);let M=new ee,S={},E=0,_=0,b=1,R=1,T="off",C=new ee(16777215),I=0,A=0,w=0,P=(H,F,k)=>new G(H,F,k),N=[x.L.touch,x.R.touch],U=new Set([...x.L.micMats,...x.R.micMats]),B={root:o,sides:x,parts:r,touchPanel:x.R.touch,touchPanels:N,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:0,shieldScale:p?[.36,.52,.34]:[.34,.36,.38],ringScale:p?.66:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(P(0,.06,0)),mics:()=>x.L.head.localToWorld(x.L.micPos.clone()),tips:()=>x.R.tipGroup.localToWorld(P(-.2,0,0)),case:()=>l.localToWorld(P(.3,h*.9,f/2)),driver:()=>x.R.driverGroup.localToWorld(P(0,.09,0))},finishes:Mh[n],finish:e,setExplode(H){_=H?1:0},toggleSwivel(){R=R?0:1},setExtend(){},setLed(H,F){T=H,F&&C.set(F)},setMicGlow(H){A=H?1:0},thump(H=1){w=Math.max(w,H)},ripple(H,F,k){(k||B.touchPanel).material.uniforms.uRipple.value.set(H.x,H.y,F)},swipe(H,F,k){B.touchPanel.material.uniforms.uSwipe.value.set(H,F,0,k)},get exploded(){return E},update(H,F,k){let j=1-Math.pow(.0015,H);E+=(_-E)*j*.9;let re=qf(E);b+=(Math.max(R,re)-b)*j*.7;let q=qf(b);c.rotation.x=-1.9*q;for(let ae of["L","R"]){let fe=x[ae],he=ae==="R"?1:-1,He=Math.sin(F*1.1+(he>0?0:1.7))*.03;fe.sideGroup.position.set(he*(m.T.x+.4*re),fe.sideGroup.userData.y0+.65*re+He*re,m.T.z),fe.tipGroup.position.x=fe.tipBase-.3*re,fe.driverGroup.visible=re>.02,fe.driverGroup.position.x=fe.drvBase-.16*re;let bt=1+w*.02;fe.group.scale.set(he*bt,bt,bt)}w*=Math.pow(.02,H);for(let[ae,fe]of Object.entries(r)){S[ae]=(S[ae]||0)+((B.hover===ae?1:0)-(S[ae]||0))*j,M.copy(B.accent).multiplyScalar(.13*S[ae]);for(let he of fe)he.emissive&&!U.has(he)&&he.emissive.copy(M)}for(let ae of N){let fe=ae.material.uniforms;fe.uTime.value=F,fe.uColor.value.copy(B.accent),fe.uHoverAmt.value+=((B.hover==="touch"?1:0)-fe.uHoverAmt.value)*j,fe.uEnabled.value+=((k.touchPanel?1:.15)-fe.uEnabled.value)*j}I+=(A-I)*j;let ne=I*(.55+.45*Math.sin(F*5));for(let ae of U)ae.emissive.copy(B.accent).multiplyScalar(ne*1.2+.13*(S.mics||0));u.forEach((ae,fe)=>{let he=0;T==="connected"?he=.9:T==="pairing"?he=Math.sin(F*12)>0?1:0:T==="charging"&&(he=.4+.6*(.5+.5*Math.sin(F*2-fe*.6))),ae.material.color.copy(C).multiplyScalar(he*3)})}};return o.traverse(H=>{H.isMesh&&H.userData.part&&B.pickables.push(H)}),B.pickables.push(...N.filter(H=>!B.pickables.includes(H))),B}var op=$t(512,.7),jn=(i,e,t)=>new G(i,e,t),Ao=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},it=(i,e,t={})=>({color:i,roughness:e,bump:.1,...t}),np={"bw-pi5-s2":{shape:"nub",default:"storm",finishes:{storm:{body:it(2829617,.52,{clearcoat:.15,clearcoatRoughness:.45}),face:it(3026996,.42,{clearcoat:.3,clearcoatRoughness:.3,bump:.05}),accent:{color:7040629,metalness:.9,roughness:.34},case:it(2763824,.6,{bump:.14}),band:{color:7040629,metalness:.9,roughness:.34},tip:1842464},cloud:{body:it(12172223,.5,{clearcoat:.15}),face:it(12632774,.4,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:it(12172223,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:9343124},forest:{body:it(3099196,.52,{clearcoat:.15}),face:it(3362880,.42,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:it(3099196,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:1845794}},nubScale:1,caseBand:null},"bw-pi7-s2":{shape:"nub",default:"black",finishes:{black:{body:it(1316119,.36,{clearcoat:.3,clearcoatRoughness:.3}),face:it(1513498,.3,{clearcoat:.5,clearcoatRoughness:.2,bump:.04}),accent:{color:9146005,metalness:1,roughness:.28},case:it(1513498,.5,{bump:.12}),band:{color:9146005,metalness:1,roughness:.3},tip:1776671},white:{body:it(14276819,.38,{clearcoat:.3}),face:it(14539991,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:it(14276819,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:12171443},blue:{body:it(1911882,.36,{clearcoat:.3}),face:it(2043984,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:it(1911882,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:1449779}},nubScale:1,caseBand:{half:.04,at:0}},"bw-pi6":{shape:"slot",default:"storm",finishes:{storm:{body:it(3882306,.34,{clearcoat:.45,clearcoatRoughness:.22}),face:it(4145478,.28,{clearcoat:.55,clearcoatRoughness:.15,bump:.03}),accent:{color:3882306,metalness:.2,roughness:.34},case:it(3882306,.46,{clearcoat:.25,bump:.08}),band:it(6974835,.4,{clearcoat:.25,bump:.05}),tip:1974050},cloud:{body:it(13027532,.34,{clearcoat:.45}),face:it(13356497,.28,{clearcoat:.55,bump:.03}),accent:{color:13027532,metalness:.2,roughness:.34},case:it(13027532,.46,{clearcoat:.25,bump:.08}),band:it(5922147,.4,{clearcoat:.25,bump:.05}),tip:10198433},forest:{body:it(3099196,.34,{clearcoat:.45}),face:it(3362880,.28,{clearcoat:.55,bump:.03}),accent:{color:3099196,metalness:.2,roughness:.34},case:it(3099196,.46,{clearcoat:.25,bump:.08}),band:it(10334372,.4,{clearcoat:.25,bump:.05}),tip:1845794},glacier:{body:it(9415101,.34,{clearcoat:.45}),face:it(9809602,.28,{clearcoat:.55,bump:.03}),accent:{color:9415101,metalness:.2,roughness:.34},case:it(9415101,.46,{clearcoat:.25,bump:.08}),band:it(4016728,.4,{clearcoat:.25,bump:.05}),tip:7176852}},nubScale:1,caseBand:{half:.085,at:-.015}},"bw-pi8":{shape:"slot",ceramic:!0,default:"anthracite",finishes:{anthracite:{body:it(1710877,.62,{bump:.14}),face:it(1316119,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:5790561,metalness:1,roughness:.26},case:it(1579291,.66,{bump:.16}),band:{color:3421754,metalness:.7,roughness:.34},tip:1776671},dove:{body:it(14473940,.6,{bump:.14}),face:it(15131870,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:it(14473940,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:12236978},jade:{body:it(3495754,.6,{bump:.14}),face:it(3825746,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:it(3495754,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:2044458},midnight:{body:it(1911882,.6,{bump:.14}),face:it(2241626,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:it(1911882,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:1449779}},nubScale:1,caseBand:{half:.085,at:-.015}}};function Qc(i){return new Ce({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?op:null,bumpScale:i.bump||0,sheen:i.bump?.08:0,sheenColor:new ee(5922408),sheenRoughness:.7})}function ip(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.uniforms.uMetal2={value:e.metalness??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"bwTwoTone",t}function LE(i){return{body:Qc(i.body),shell:ip(Qc({...i.body,clearcoat:Math.max(i.body.clearcoat||0,.001)}),i.face),case:ip(Qc({...i.case,clearcoat:Math.max(i.case.clearcoat||0,.001)}),i.band),accent:Qc(i.accent),inner:new Ae({color:460554,roughness:.85}),caseInner:new Ae({color:1052947,roughness:.78,bumpMap:op,bumpScale:.1}),vent:new Ae({color:328966,roughness:.8}),silicone:new Ce({color:i.tip,roughness:.5,sheen:.5,sheenColor:new ee(7041152)}),mesh:new Ae({color:2763567,roughness:.7,metalness:.4}),pin:new Ce({color:13214826,metalness:.9,roughness:.32}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1})}}function ap(i,e,{reach:t=.1,base:n=.048,flare:s=.03}={}){let r=new J,o=[];for(let u=0;u<=28;u++){let h=u/28,f=Math.sin(Math.min(1,h*1.12)*Math.PI*.62);o.push(new se(n+s*f*(1-.15*h),h*t))}let a=e(new O(new vt(o,56).rotateZ(Math.PI/2).scale(1,.9,1.18),i.silicone),"tips");a.position.x=-.06,r.add(a);let l=e(new O(new me(n*.98,n*1.04,.07,40).rotateZ(Math.PI/2).scale(1,.9,1.18),i.inner),"tips");l.position.x=-.035,r.add(l);let c=new O(new St(n*.7,28).rotateY(-Math.PI/2).scale(1,.9,1.18),i.mesh);return c.position.x=-.06-t-.002,r.add(c),r}function cp(i,e,t){let n=new G().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(jn(-1,0,0),n)}function lp(i,e,t,n){let s=new O(rn(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),tn([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function up(i,e){let t=new J,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new vt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new me(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var hp=(i,e,t,n,s,r,o=.003)=>(a,l,c)=>{let u=Math.hypot(l-i,c-e),h=Math.abs(u-t)-n+o,f=(s+r)/2,d=(s-r)/2,p=Math.abs(a-f)-d+o;return Math.min(Math.max(h,p),0)+Math.hypot(Math.max(h,0),Math.max(p,0))-o},dp=.0048;function DE(){let e=Et(0,0,0,.17,.29,.228),t=Et(-.07,-.05,.02,.12,.24,.19),n=jn(-.1,-.06,.08),s=jn(-.185,-.08,.118),r=Je(n.x,n.y,n.z,s.x,s.y,s.z,.056),o=[-.045,0,.045].map(c=>Je(-.03,.283,c,.035,.283,c,.0065)),a=.108-.052;return{f:(c,u,h)=>{let f=De(e(c,u,h),t(c,u,h),.07);f=De(f,r(c,u,h),.05),f=K(f,c-.108,.032),f=K(f,-K(Math.abs(c-a)-.0032,-(f+.011),.002),.002);for(let d of o)f=K(f,-d(c,u,h),.003);return f},D:.108,sA:n,sB:s,nubAt:jn(.108,.02,.005),micAt:jn(0,.285,0),tipReach:.14}}function NE(i,e){return Ge(`bwpi-${e}-nub`,()=>{let s=i.D+.022-.012,r=Dn(s,i.nubAt.y,i.nubAt.z,.1,.022,.014),o=hp(i.nubAt.y,i.nubAt.z,.068,.0035,s+.022+.01,s+.022-.006,.002),a=(c,u,h)=>Math.hypot(c-(s+.022+.6),u-i.nubAt.y,h-i.nubAt.z)-(.6+.0025);return ze((c,u,h)=>K(K(r(c,u,h),-o(c,u,h),.002),-a(c,u,h),.003),[i.D-.03,i.nubAt.y-.13,i.nubAt.z-.13],[i.D+.07,i.nubAt.y+.13,i.nubAt.z+.13],.0032)})}function HE(i,e,t,n,s){let r=DE(),o=Ge(`bwpi-${n}-bud`,()=>ze(r.f,[-.26,-.33,-.27],[.16,.33,.27],dp,{mix:(m,g,y,v)=>Ao(.8,.96,v)*Ao(r.D-.05,r.D-.012,m)})),a=new J,l=t(new O(o,e.shell),"mics"),c=t(new O(NE(r,n),e.accent),"touch"),u=lp(.086,.086,0,i);u.position.set(r.D+.034-.0025,r.nubAt.y,r.nubAt.z);let h=e.vent.clone();h.emissive=new ee(0);let f=new J;for(let m of[-.045,0,.045]){let g=t(new O(new Ht(.0052,.05,4,10).rotateZ(Math.PI/2),h),"mics");g.position.set(0,.2825,m),g.scale.set(1,.45,1),f.add(g)}let d=t(new O(new Vt(.008,10,8),h),"mics");d.position.set(r.D-.035,-.248,.09),d.scale.set(.4,1,1);let p=ap(e,t);cp(p,r.sA,r.sB);let x=up(e,t);return x.position.set(-.07,0,0),a.add(l,c,u,f,d,p,x),{group:a,head:l,tipGroup:p,driverGroup:x,stemGroup:new J,touch:u,micMat:h,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var Ro=.75;function UE(i){let t=Et(0,0,0,.16,.25,.235),n=Et(-.07,-.03,0,.12,.215,.2),s=Je(-.03,-.17,-.19,-.04,.1,-.205,.034),r=jn(-.09,-.04,.07),o=jn(-.19,-.06,.108),a=Je(r.x,r.y,r.z,o.x,o.y,o.z,.056),l=(p,x,m)=>Math.hypot(p-(.122-Ro),x,m)-Ro,c=.16,u=.0105,h=hp(0,0,c,u,.122+.05,.122-.05,.003);return{f:(p,x,m)=>{let g=De(t(p,x,m),n(p,x,m),.07);return g=De(g,s(p,x,m),.045),g=De(g,a(p,x,m),.05),g=K(g,l(p,x,m),.035),g=K(g,-h(p,x,m),.004),g},D:.122,sA:r,sB:o,slotR:c,slotW:u,sag:p=>Ro-Math.sqrt(Ro*Ro-p*p),micAt:jn(.122-.03,.155,0),ceramic:i}}function BE(i,e,t,n,s){let r=UE(s.ceramic),o=Ge(`bwpi-${n}-bud`,()=>ze(r.f,[-.26,-.3,-.28],[.16,.3,.28],dp,{mix:(m,g,y,v)=>{let M=Math.hypot(g,y);return Ao(r.slotR-.004,r.slotR-.013,M)*Ao(r.D-.06,r.D-.03,m)}})),a=new J,l=t(new O(o,e.shell),"mics"),c=e.vent.clone();c.emissive=new ee(0);let u=t(new O(new Zt(r.slotR,r.slotW*.8,8,120).rotateY(Math.PI/2),c),"mics");u.position.x=r.D-.036,a.add(u);let h=r.slotR+r.slotW+.006,f=t(new O(new Zt(h,s.ceramic?.0034:.0028,8,160).rotateY(Math.PI/2),e.accent),"mics");f.position.x=r.D-r.sag(h)+4e-4,a.add(f);let d=lp(.14,.14,0,i);d.position.x=r.D+.0012;let p=ap(e,t);cp(p,r.sA,r.sB);let x=up(e,t);return x.position.set(-.07,0,0),a.add(l,d,p,x),{group:a,head:l,tipGroup:p,driverGroup:x,stemGroup:new J,touch:d,micMat:c,tipBase:p.position.x,drvBase:x.position.x,micAt:r.micAt}}var FE={nub:HE,slot:BE},OE={"bw-pi5-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245]},"bw-pi7-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245],usb:!0},"bw-pi6":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0},"bw-pi8":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0}},sp=.0085;function zE(i,e){let t=OE[i],{hw:n,hd:s,r,rr:o,H:a,LH:l}=t,c=a-l,u=.03,h=.0045,f=rt(n,s,r,0,a,o),d=rt(n-u,s-u,Math.max(.03,r-u),c-.2,a-u-.01,Math.max(.02,o-u)),p=rt(n-u,s-u,Math.max(.03,r-u),c-.03,c+.2,.01),[x,m,g,y]=t.well,v=Et(-x,c-.02,0,m,g,y),M=Et(x,c-.02,0,m,g,y),S=At(0,0,0,.06,.02,.026,.012),E=At(0,c-h,s,.075,.011,.03,.009);return{C:t,HB:c,outer:f,base:(R,T,C)=>{let I=K(f(R,T,C),T-(c-h),.008);return I=K(I,-p(R,T,C),.008),I=K(I,-Math.min(v(R,T,C),M(R,T,C)),.03),t.usb&&(I=K(I,-S(R,T,C),.003)),I=K(I,-E(R,T,C),.004),I},lid:(R,T,C)=>K(K(f(R,T,C),c+h-T,.008),-d(R,T,C),.01),g:h}}function GE(i,e,t,n){let s=zE(i,e),{hw:r,hd:o,H:a}=s.C,l=s.HB,c=e.caseBand,u=l+(c?c.at:0),h=(R,T,C)=>s.outer(R,T,C)<-.012?1:0,f=(R,T,C)=>c?Ao(c.half+.0015,c.half-.0015,Math.abs(T-u)):0,d=.03,p=Ge(`bwpi-${i}-case`,()=>ze(s.base,[-r-d,-d,-o-d],[r+d,l+.02,o+d],sp,{classify:h,mix:f})),x=Ge(`bwpi-${i}-lid`,()=>ze(s.lid,[-r-d,l-.02,-o-d],[r+d,a+.08,o+d],sp,{classify:h,mix:f}).translate(0,-l,o)),m=new J;m.position.y=-1.08;let g=[t.case,t.caseInner],y=n(new O(p,g),"case"),v=n(new O(x,g),"case");m.add(y);let[M,,S]=s.C.well;for(let R of[-M,M])for(let T of[-.03,.03]){let C=new O(new me(.009,.009,.012,12),t.pin);C.position.set(R+T,l-.02-S+.016,0),m.add(C)}if(i==="bw-pi7-s2"){let R=new O(new me(.03,.03,.46,32).rotateZ(Math.PI/2),t.accent);R.position.set(0,l,-o+.004),m.add(R)}let E=new J;E.position.set(0,l,-o),E.add(v),E.rotation.x=-1.9,m.add(E);let _=new Rt({color:0,toneMapped:!1}),b=new O(new Vt(.011,14,10),_);return b.scale.z=.4,b.position.set(0,l-.17,o+.001),b.userData.part="case",m.add(b),{caseGroup:m,lidPivot:E,leds:[b],HB:l,D:o*2}}function Co(i="bw-pi7-s2",e=null){np[i]||(i="bw-pi7-s2");let t=np[i],n=t.finishes[e]||t.finishes[t.default],s=LE(n),r={},o=new J;o.name=i;let a=(A,w)=>{A.userData.part=w,A.castShadow=!0;let P=N=>{let U=N.clone();return N.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(U.onBeforeCompile=N.onBeforeCompile,U.customProgramCacheKey=N.customProgramCacheKey),U};A.material=Array.isArray(A.material)?A.material.map(P):P(A.material);for(let N of[A.material].flat())(r[w]||=new Set).add(N);return A},{caseGroup:l,lidPivot:c,leds:u,HB:h,D:f}=GE(i,t,s,a);o.add(l);let d=.66,p={};for(let A of["L","R"]){let w=A==="R"?1:-1,P=new J,N=new J,U=FE[t.shape](A,s,a,i,t);U.group.scale.x=w,N.add(U.group),N.rotation.set(.1,-w*.75,w*.4,"XYZ"),P.add(N),P.position.set(w*d,.44,.05),o.add(P),p[A]={...U,sideGroup:P,mount:N}}o.position.y=.1,o.scale.setScalar(1.05);let x=new ee,m={},g=0,y=0,v=1,M=1,S="off",E=new ee(16777215),_=0,b=0,R=0,T=[p.L.touch,p.R.touch],C=new Set([p.L.micMat,p.R.micMat]),I={root:o,sides:p,parts:r,touchPanel:p.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:Object.keys(t.finishes).find(A=>t.finishes[A]===n),finishes:Object.keys(t.finishes),views:{home:{az:.45,polar:1.3,r:7.4},sound:{az:.45,polar:1.3,r:7.4},controls:{az:1,polar:1,r:5.6},device:{az:-.25,polar:1.18,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>p.R.touch.localToWorld(jn(0,.06,0)),mics:()=>p.L.head.localToWorld(p.L.micAt.clone()),tips:()=>p.R.tipGroup.localToWorld(jn(-.2,0,0)),case:()=>l.localToWorld(jn(.42,h*.6,f/2)),driver:()=>p.R.driverGroup.localToWorld(jn(0,.09,0))},setExplode(A){y=A?1:0},toggleSwivel(){M=M?0:1},setExtend(){},setLed(A,w){S=A,w&&E.set(w)},setMicGlow(A){b=A?1:0},thump(A=1){R=Math.max(R,A)},ripple(A,w,P){(P||I.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,w)},swipe(A,w,P){I.touchPanel.material.uniforms.uSwipe.value.set(A,w,0,P)},get exploded(){return g},update(A,w,P){let N=1-Math.pow(.0015,A);g+=(y-g)*N*.9;let U=rp(g);v+=(Math.max(M,U)-v)*N*.7,c.rotation.x=-1.9*rp(v);for(let H of["L","R"]){let F=p[H],k=H==="R"?1:-1,j=Math.sin(w*1.1+(k>0?0:1.7))*.03;F.sideGroup.position.set(k*(d+.3*U),.44+.3*U+j,.05),F.tipGroup.position.x=F.tipBase-.3*U,F.driverGroup.visible=U>.02,F.driverGroup.position.x=F.drvBase-.16*U;let re=1+R*.02;F.group.scale.set(k*re,re,re)}R*=Math.pow(.02,A);for(let[H,F]of Object.entries(r)){m[H]=(m[H]||0)+((I.hover===H?1:0)-(m[H]||0))*N,x.copy(I.accent).multiplyScalar(.13*m[H]);for(let k of F)k.emissive&&!C.has(k)&&k.emissive.copy(x)}for(let H of T){let F=H.material.uniforms;F.uTime.value=w,F.uColor.value.copy(I.accent),F.uHoverAmt.value+=((I.hover==="touch"?1:0)-F.uHoverAmt.value)*N,F.uEnabled.value+=((P.touchPanel?1:.15)-F.uEnabled.value)*N}_+=(b-_)*N;let B=_*(.55+.45*Math.sin(w*5));for(let H of C)H.emissive.copy(I.accent).multiplyScalar(B*1.2+.13*(m.mics||0));u.forEach(H=>{let F=0;S==="connected"?F=.9:S==="pairing"?F=Math.sin(w*12)>0?1:0:S==="charging"&&(F=.4+.6*(.5+.5*Math.sin(w*2))),H.material.color.copy(E).multiplyScalar(F*3)})}};return o.traverse(A=>{A.isMesh&&A.userData.part&&I.pickables.push(A)}),I.pickables.push(...T.filter(A=>!I.pickables.includes(A))),I}var rp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var gp=$t(512,.7),Tt=(i,e,t)=>new G(i,e,t),wh=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function xp(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new un(t);return n.colorSpace=Dt,n.anisotropy=4,n}var kE=(i,e,t=9)=>xp(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),VE=()=>xp(128,(i,e)=>{i.fillStyle="#26272b",i.fillRect(0,0,e,e),i.strokeStyle="#1b1c1f",i.lineWidth=1.4;for(let t=6;t<e/2;t+=7)i.beginPath(),i.arc(e/2,e/2,t,0,Math.PI*2),i.stroke()}),WE={color:12946274,metalness:.9,roughness:.3},yp={"sony-wfxm3":{body:{color:1710878,roughness:.6,bump:.12},face:{color:855568,roughness:.22,clearcoat:.9,clearcoatRoughness:.1},case:{color:1776671,roughness:.66,bump:.2},caseLid:{color:7031350,roughness:.4,metalness:.75},tip:"silicone",sleeve:2829360,tipColor:1908257},"sony-linkbuds-ring":{body:{color:2895153,roughness:.78,bump:.22},face:{color:2895153,roughness:.78,bump:.22},case:{color:3158325,roughness:.78,bump:.24},tip:"support",tipColor:2303015},"sony-linkbuds-open":{body:{color:2434602,roughness:.72,bump:.18},face:{color:2434602,roughness:.72,bump:.18},case:{color:2763567,roughness:.74,bump:.22},tip:"support",tipColor:2039843},"sony-linkbuds-fit":{body:{color:1908257,roughness:.74,bump:.16},face:{color:1908257,roughness:.74,bump:.16},case:{color:2105636,roughness:.8,bump:.2},caseLid:{color:1250327,roughness:.3,clearcoat:.7,clearcoatRoughness:.22},tip:"silicone",sleeve:2829360,tipColor:2303016},"sony-wfc700n":{body:{color:1842464,roughness:.7,bump:.18},face:{color:1842464,roughness:.7,bump:.18},case:{color:1908257,roughness:.82,bump:.34},tip:"silicone",sleeve:2829360,tipColor:2237223}};function lr(i){return new Ce({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?gp:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new ee(5922408),sheenRoughness:.7})}function XE(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function qE(i){let e=yp[i];return{body:lr(e.body),face:lr(e.face),shell:XE(lr(e.body),e.face),case:lr(e.case),caseLid:e.caseLid?lr(e.caseLid):lr(e.case),inner:new Ae({color:526346,roughness:.85}),silicone:new Ce({color:e.tipColor,roughness:.52,sheen:.25,sheenColor:new ee(4869720)}),support:new Ae({color:e.tipColor,roughness:.78}),sleeve:new Ae({color:e.sleeve||2829360,roughness:.5}),copper:new Ce({...WE}),darkGrille:new Ae({map:kE("#2c2e32","#060607",7),roughness:.7}),button:new Ae({map:VE(),roughness:.62,bumpMap:gp,bumpScale:.1}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1})}}function Rh(i,e){let t=new J,n=e(new O(new me(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");n.position.x=-.04,t.add(n);let s=[];for(let l=0;l<=24;l++){let c=l/24;s.push(new se(.05+.055*Math.sin(Math.min(1,c*1.15)*Math.PI*.62),c*.14))}let r=e(new O(new vt(s,48).rotateZ(Math.PI/2),i.silicone),"tips");r.position.x=-.06,t.add(r);let o=new O(new me(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);o.position.x=-.185;let a=new O(new St(.03,24).rotateY(-Math.PI/2),i.inner);return a.position.x=o.position.x-.02,t.add(o,a),t}function Ah(i,e,t){let n=new G().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(Tt(-1,0,0),n)}function tl(i,e,t,n){let s=new O(rn(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),tn([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=2,s}function _p(i,e,t,n=0){let s=new J;return s.quaternion.setFromUnitVectors(Tt(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-n),s.add(i),s}function nl(i,e){let t=new J,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new vt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new me(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var YE=(i,e)=>(i.quaternion.setFromUnitVectors(Tt(0,1,0),e),i),ZE=(i,e,t,n,s=.004)=>(r,o,a)=>{let l=r-i.x,c=o-i.y,u=a-i.z,h=l*e.x+c*e.y+u*e.z,d=Math.hypot(l-e.x*h,c-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-n+s;return Math.min(Math.max(d,p),0)+Math.hypot(Math.max(d,0),Math.max(p,0))-s},fp=(i,e,t,n,s,r)=>(o,a,l)=>{let c=Math.hypot(a-e,l-t)-n;return(Math.hypot(c/s,(o-i)/r)-1)*Math.min(s,r)};function Mp(i,e,t,n=!1,s=64){let r=new In(i.map(o=>Tt(...o)),n,"centripetal");return new O(new qn(r,s,e,14,n),t)}var Xi=(i,e,t)=>Je(i.x,i.y,i.z,e.x,e.y,e.z,t),Po=.0058,JE=(i,e,t,n,s=0)=>(r,o,a)=>{let c=(Math.hypot(o/e,(a-s)/t)-1)*Math.min(e,t)+n,u=Math.abs(r)-i+n;return Math.min(Math.max(c,u),0)+Math.hypot(Math.max(c,0),Math.max(u,0))-n};function $E(){let t=JE(.1,.165,.25,.05,-.02),n=Et(-.11,-.02,-.04,.15,.15,.23),s=Et(-.1,-.07,.17,.11,.1,.11),r=Tt(-.13,-.075,.17),o=Tt(-.245,-.095,.2),a=Xi(r,o,.052),l=(f,d,p)=>De(De(De(t(f,d,p),n(f,d,p),.07),s(f,d,p),.05),a(f,d,p),.05),c=o.clone().sub(r).normalize(),u=Xi(o,o.clone().addScaledVector(c,.15),.1);return{f:l,cut:(f,d,p)=>Math.min(l(f,d,p),u(f,d,p)),D:.1,CZ:-.02,padR:.15,sA:r,sB:o,micAt:Tt(.1,.03,-.2),min:[-.34,-.3,-.36],max:[.16,.26,.38]}}function vp(i){let e=fp(i.rc.x,i.rc.y,i.rc.z,i.R,i.a,i.b),t=Et(i.bulb[0],i.bulb[1],i.bulb[2],i.bulb[3],i.bulb[4],i.bulb[5]),n=(o,a,l)=>De(e(o,a,l),t(o,a,l),i.blend),s=fp(i.rc.x+i.loopDx,i.rc.y,i.rc.z,i.R+i.a-.005,.04,.045);return{f:n,cut:(o,a,l)=>Math.min(n(o,a,l),s(o,a,l)),...i}}var KE={rc:Tt(-.03,-.06,.075),R:.118,a:.062,b:.072,bulb:[.03,.125,-.095,.135,.15,.125],blend:.05,loopDx:-.045};function jE(){return{...vp(KE),micAt:Tt(.15,.2,-.1),min:[-.2,-.3,-.32],max:[.22,.34,.3]}}var el={rc:Tt(-.05,-.1,.1),R:.098,a:.05,b:.062,bulb:[.03,.06,-.05,.115,.2,.115],blend:.05,loopDx:-.04},Ep=i=>[[i[0]-.02,i[1]+.1,i[2]-.07],[i[0]-.05,i[1]+.2,i[2]-.12],[i[0]-.09,i[1]+.3,i[2]-.05],[i[0]-.1,i[1]+.33,i[2]+.07],[i[0]-.07,i[1]+.27,i[2]+.17]];function QE(){let i=vp(el),e=Ep(el.bulb).map(l=>Tt(...l)),t=e.slice(1).map((l,c)=>Xi(e[c],l,.034)),n=i.cut;i.cut=(l,c,u)=>{let h=n(l,c,u);for(let f of t)h=Math.min(h,f(l,c,u));return h};let s=Et(...el.bulb),r=el.bulb,o=Et(r[0],r[1],r[2],r[3]+.016,r[4]+.016,r[5]+.016);return{...i,sleeve:(l,c,u)=>K(K(o(l,c,u),c-(r[1]-.02),.012),-s(l,c,u),.002),micAt:Tt(.13,.2,-.05),min:[-.2,-.3,-.26],max:[.2,.36,.26]}}function eb(){let e=Tt(1,.04,0).normalize(),t=Et(0,.02,-.01,.2,.2,.21),n=Et(-.09,.03,-.04,.15,.16,.16),s=Tt(-.08,-.08,.1),r=Et(s.x,s.y,s.z,.13,.12,.14),o=Tt(-.13,-.085,.11),a=Tt(-.238,-.09,.132),l=Xi(o,a,.05),c=(v,M,S)=>{let E=De(t(v,M,S),n(v,M,S),.06);return E=De(E,r(v,M,S),.04),E=De(E,l(v,M,S),.045),K(E,v*e.x+M*e.y+S*e.z-.135,.03)},u=Tt(.35,0,.94).normalize(),h=Ct(c,s.clone(),u,.3),f=ZE(h,u,.042,.009),d=(v,M,S)=>K(c(v,M,S),-f(v,M,S),.005),p=a.clone().sub(o).normalize(),x=Xi(a,a.clone().addScaledVector(p,.14),.1),m=[];for(let v=0;v<=12;v++){let M=v/12,S=-.45+M*2.75,E=.2+.06*Math.sin(Math.PI*M)**1.2;m.push([-.075,.02+E*Math.cos(S),-.015-E*Math.sin(S)])}let g=[];for(let v=1;v<m.length;v++)g.push(Xi(Tt(...m[v-1]),Tt(...m[v]),.036));return{f:d,cut:(v,M,S)=>{let E=Math.min(d(v,M,S),x(v,M,S));for(let _ of g)E=Math.min(E,_(v,M,S));return E},D:.135,n:e,G:h,gDir:u,sA:o,sB:a,wingPts:m,micAt:Tt(.135-.01,.12,-.08),min:[-.3,-.26,-.28],max:[.2,.28,.28]}}function tb(){let e=Et(0,0,0,.19,.2,.22),t=Et(-.09,.015,-.03,.15,.16,.17),n=Tt(-.1,-.05,.08),s=Tt(-.212,-.07,.118),r=Xi(n,s,.05),o=.124,a=.014,l=Tt(.07,.19,-.04),c=Je(l.x-.02,l.y,l.z,l.x+.02,l.y,l.z,.0065),u=(y,v,M)=>{let S=De(De(e(y,v,M),t(y,v,M),.07),r(y,v,M),.05);return S=K(S,y-.108,.03),S},h=o+.016,f=(y,v,M)=>{let S=Math.hypot(v,M),E=Math.abs(S-h)-.005,_=Math.abs(y-.108)-.012;return Math.max(E,_)},d=(y,v,M)=>{let E=Math.hypot(v,M)-o+.012,_=Math.abs(y-(.108+a/2-.004))-(a/2+.004)+.012;return Math.min(Math.max(E,_),0)+Math.hypot(Math.max(E,0),Math.max(_,0))-.012},p=(y,v,M)=>{let S=K(u(y,v,M),-f(y,v,M),.004);return S=K(S,-c(y,v,M),.004),De(S,d(y,v,M),.004)},x=s.clone().sub(n).normalize(),m=Xi(s,s.clone().addScaledVector(x,.14),.1);return{f:p,cut:(y,v,M)=>Math.min(p(y,v,M),m(y,v,M)),D:.108,BR:o,BH:a,sA:n,sB:s,slotAt:l,micAt:l.clone(),min:[-.3,-.26,-.28],max:[.16,.26,.28]}}var nb={"sony-wfxm3":$E,"sony-linkbuds-ring":jE,"sony-linkbuds-open":QE,"sony-linkbuds-fit":eb,"sony-wfc700n":tb};function ib(i,e,t,n,s){let r=Ge(`sonymore-${s}-bud`,()=>ze(n.f,n.min,n.max,Po,{mix:(p,x,m,g)=>wh(.9,.97,g)*wh(n.D-.012,n.D-.004,p)*wh(n.padR+.004,n.padR-.008,Math.hypot(x,m-n.CZ))})),o=new J,a=t(new O(r,e.shell),"mics"),l=e.copper.clone();l.emissive=new ee(0);let c=t(new O(new Zt(.026,.0075,12,48).rotateY(Math.PI/2),l),"mics");c.position.set(n.D,n.micAt.y,n.micAt.z);let u=new O(new me(.019,.019,.004,28).rotateZ(Math.PI/2),e.inner);u.position.set(n.D,n.micAt.y,n.micAt.z);let h=tl(n.padR,n.padR,0,i);h.position.set(n.D+.0015,0,n.CZ);let f=Rh(e,t);Ah(f,n.sA,n.sB);let d=nl(e,t);return d.position.set(-.08,0,0),o.add(a,c,u,h,f,d),{group:o,head:a,tipGroup:f,driverGroup:d,stemGroup:new J,touch:h,micMat:c.material,micAt:n.micAt,tipBase:f.position.x,drvBase:d.position.x}}function bp(i,e,t,n,s,r){let o=Ge(`sonymore-${s}-bud`,()=>ze(n.f,n.min,n.max,Po)),a=new J,l=t(new O(o,e.body),"touch"),c=n.bulb,u=Ct(n.f,Tt(c[0],c[1],c[2]),Tt(1,.12,0).normalize(),.4),h=tl(.075,.095,0,i),f=_p(h,u,Tt(1,.12,0).normalize(),.012),d=e.darkGrille.clone();d.emissive=new ee(0);let p=[];for(let g of[-.06,.05]){let y=t(new O(new me(.014,.014,.004,20).rotateZ(Math.PI/2),d),"mics"),v=Ct(n.f,Tt(c[0],c[1]+.09,c[2]+g),Tt(.4,.9,0).normalize(),.4);y.position.copy(v),y.quaternion.setFromUnitVectors(Tt(1,0,0),Tt(.4,.9,0).normalize()),p.push(y)}let x=nl(e,t);x.position.set(n.rc.x-.03,n.rc.y,n.rc.z);let m=r.support(e,t);return a.add(l,f,...p,m,x),{group:a,head:l,tipGroup:m,driverGroup:x,stemGroup:new J,touch:h,micMat:p[0].material,micAt:n.micAt,tipBase:m.position.x,drvBase:x.position.x}}function sb(i,e,t,n,s){return bp(i,e,t,n,s,{support(r,o){let a=new J,l=o(new O(new Zt(n.R+n.a-.012,.03,18,96).rotateY(Math.PI/2),r.support),"tips");return l.position.set(n.rc.x+n.loopDx,n.rc.y,n.rc.z),a.add(l),a}})}function rb(i,e,t,n,s){return bp(i,e,t,n,s,{support(o,a){let l=new J,c=Ge(`sonymore-${s}-sleeve`,()=>ze(n.sleeve,[-.2,-.26,-.24],[.2,.14,.2],Po));l.add(a(new O(c,o.support),"tips"));let u=n.bulb,h=a(Mp(Ep(u),.026,o.support,!1,48),"tips");return l.add(h),l}})}function ob(i,e,t,n,s){let r=Ge(`sonymore-${s}-bud`,()=>ze(n.f,n.min,n.max,Po)),o=new J,a=t(new O(r,e.body),"touch"),l=tl(.13,.13,0,i),c=_p(l,Tt(n.D,0,-.01),n.n);c.position.x-=.0012;let u=e.darkGrille.clone();u.emissive=new ee(0);let h=t(YE(new O(new me(.04,.04,.004,48),u),n.gDir),"mics");h.position.copy(n.G).addScaledVector(n.gDir,-.008);let f=t(new O(new me(.0085,.0085,.004,16).rotateZ(Math.PI/2),e.inner),"mics");f.position.set(n.D-.003,.12,-.08);let d=Rh(e,t);Ah(d,n.sA,n.sB);let p=t(Mp(n.wingPts,.024,e.support,!1,120),"tips"),x=nl(e,t);return x.position.set(-.08,0,0),o.add(a,c,h,f,p,d,x),{group:o,head:a,tipGroup:d,driverGroup:x,stemGroup:new J,touch:l,micMat:h.material,micAt:n.micAt,tipBase:d.position.x,drvBase:x.position.x}}function ab(i,e,t,n,s){let r=Ge(`sonymore-${s}-bud`,()=>ze(n.f,n.min,n.max,Po)),o=new J,a=t(new O(r,e.body),"touch"),l=n.D+n.BH-.002,c=t(new O(new me(n.BR-.012,n.BR-.012,.003,64).rotateZ(-Math.PI/2),e.button),"touch");c.position.x=l;let u=tl(n.BR-.012,n.BR-.012,0,i);u.position.x=l+.002;let h=e.inner.clone();h.emissive=new ee(0);let f=t(new O(new Ht(.0055,.034,4,10).rotateZ(Math.PI/2),h),"mics");f.position.copy(n.slotAt).add(Tt(0,.004,0));let d=Rh(e,t);Ah(d,n.sA,n.sB);let p=nl(e,t);return p.position.set(-.08,0,0),o.add(a,c,u,f,d,p),{group:o,head:a,tipGroup:d,driverGroup:p,stemGroup:new J,touch:u,micMat:f.material,micAt:n.micAt,tipBase:d.position.x,drvBase:p.position.x}}var cb={"sony-wfxm3":ib,"sony-linkbuds-ring":sb,"sony-linkbuds-open":rb,"sony-linkbuds-fit":ob,"sony-wfc700n":ab},lb={"sony-wfxm3":{hw:.84,hd:.52,r:.46,rr:.3,H:.86,LH:.3,dome:.03,notch:!1,usb:!0,led:"dot",margin:.016,pose:{x:.36,y:.07,z:0,rot:[0,0,Math.PI/2+.3]},view:7.4},"sony-linkbuds-ring":{hw:.64,hd:.44,r:.42,rr:.16,H:.64,LH:.24,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.29,y:.08,z:-.02,rot:[0,0,Math.PI/2]},view:6.4},"sony-linkbuds-open":{hw:.58,hd:.4,r:.38,rr:.15,H:.6,LH:.22,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.26,y:.07,z:-.02,rot:[0,0,Math.PI/2]},view:6},"sony-linkbuds-fit":{hw:.58,hd:.46,r:.42,rr:.17,H:.68,LH:.26,dome:.03,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.28,y:.14,z:-.03,rot:[0,0,Math.PI/2]},view:6.4},"sony-wfc700n":{hw:.6,hd:.36,r:.36,rr:.2,H:.84,LH:.28,dome:0,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.3,y:.02,z:-.06,rot:[0,0,Math.PI/2-.3]},view:6.6}},pp=.0078,Sp=-1,Tp=.03;function wp(i,e,t){let n=t==="R"?1:-1,[s,r,o]=i.pose.rot,a=Tt(n*i.pose.x,e-Tp+i.pose.y,i.pose.z),l=new _n(s,n*r,n*o,"XYZ");return{dir:n,pos:a,euler:l,matrix:new tt().compose(a,new Bt().setFromEuler(l),Tt(n,1,1))}}function ub(i,e,t,n){let s=a=>{let l=wp(t,n,a).matrix.clone().invert().elements,[c,u,h,f,d,p,x,m,g,y,v,M,S,E,_]=l,b=S,R=E,T=_;return(C,I,A)=>{let w=c*C+d*I+g*A+b,P=u*C+p*I+y*A+R,N=h*C+x*I+v*A+T,U=Math.hypot(w,P,N);return U>.62?U-.58:e.cut(w,P,N)}},r=s("L"),o=s("R");return(a,l,c)=>Math.min(r(a,l,c),o(a,l,c))-t.margin}function hb(i,e){let t=lb[i],{hw:n,hd:s,r,rr:o,H:a,LH:l,dome:c}=t,u=a-l,h=.036,f=.005,d=rt(n,s,r,0,a,o),p=(E,_,b)=>d(E,_,b)-(c?c*Math.max(0,Math.min(1,(_-u)/l))*Math.max(0,1-(E/n)**2):0),x=rt(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=rt(n-h,s-h,Math.max(.03,r-h),u-Tp,u+.2,.01),g=ub(i,e,t,u),y=At(0,u*.42,-s,.048,.015,.03,.013),v=At(0,u-f,s,.075,.011,.03,.009);return{C:t,HB:u,outer:p,base:(E,_,b)=>{let R=K(p(E,_,b),_-(u-f),.022);return R=K(R,-m(E,_,b),.022),R=K(R,-Math.max(g(E,_,b),p(E,_,b)+.045),.012),t.usb&&(R=K(R,-y(E,_,b),.003)),t.notch&&(R=K(R,-v(E,_,b),.004)),R},lid:(E,_,b)=>K(K(p(E,_,b),u+f-_,.024),-x(E,_,b),.026)}}function db(i,e,t,n){let s=hb(i,e),{hw:r,hd:o,H:a}=s.C,l=s.HB,c=(v,M,S)=>s.outer(v,M,S)<-.027?1:0,u=.03,h=Ge(`sonymore-${i}-case`,()=>ze(s.base,[-r-u,-u,-o-u],[r+u,l+.02,o+u],pp,{classify:c})),f=Ge(`sonymore-${i}-lid`,()=>ze(s.lid,[-r-u,l-.02,-o-u],[r+u,a+.08,o+u],pp,{classify:c}).translate(0,-l,o)),d=new J;d.position.y=Sp;let p=n(new O(h,[t.case,t.inner]),"case"),x=n(new O(f,[t.caseLid,t.inner]),"case");d.add(p);let m=new J;m.position.set(0,l,-o),m.add(x),m.rotation.x=-1.9,d.add(m);let g=new Rt({color:0,toneMapped:!1}),y=new O(new Vt(.011,14,10),g);return y.scale.z=.4,y.position.set(0,l*.62,o+.001),y.userData.part="case",d.add(y),{caseGroup:d,lidPivot:m,leds:[y],HB:l,D:o*2,C:s.C}}function ur(i="sony-wfxm3"){yp[i]||(i="sony-wfxm3");let e=qE(i),t=nb[i](),n={},s=new J;s.name=i;let r=(A,w)=>{A.userData.part=w,A.castShadow=!0;let P=N=>{let U=N.clone();return N.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(U.onBeforeCompile=N.onBeforeCompile,U.customProgramCacheKey=N.customProgramCacheKey),U};A.material=Array.isArray(A.material)?A.material.map(P):P(A.material);for(let N of[A.material].flat())(n[w]||=new Set).add(N);return A},{caseGroup:o,lidPivot:a,leds:l,HB:c,D:u,C:h}=db(i,t,e,r);s.add(o);let f={},d={};for(let A of["L","R"]){let w=wp(h,c,A),P=new J,N=new J,U=cb[i](A,e,r,t,i);U.group.scale.x=w.dir,N.add(U.group),N.rotation.copy(w.euler),P.add(N),P.position.set(w.pos.x,Sp+w.pos.y,w.pos.z),d[A]=P.position.clone(),s.add(P),f[A]={...U,sideGroup:P,mount:N}}s.position.y=.1,s.scale.setScalar(1.15);let p=new ee,x={},m=0,g=0,y=1,v=1,M="off",S=new ee(16777215),E=0,_=0,b=0,R=(A,w,P)=>new G(A,w,P),T=[f.L.touch,f.R.touch],C=new Set([f.L.micMat,f.R.micMat]),I={root:s,sides:f,parts:n,touchPanel:f.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>f.R.touch.localToWorld(R(0,.06,0)),mics:()=>f.L.head.localToWorld(f.L.micAt.clone()),tips:()=>f.R.tipGroup.localToWorld(R(-.22,0,0)),case:()=>o.localToWorld(R(.42,c*.6,u/2)),driver:()=>f.R.driverGroup.localToWorld(R(0,.09,0))},setExplode(A){g=A?1:0},toggleSwivel(){v=v?0:1},setExtend(){},setLed(A,w){M=A,w&&S.set(w)},setMicGlow(A){_=A?1:0},thump(A=1){b=Math.max(b,A)},ripple(A,w,P){(P||I.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,w)},swipe(A,w,P){I.touchPanel.material.uniforms.uSwipe.value.set(A,w,0,P)},get exploded(){return m},update(A,w,P){let N=1-Math.pow(.0015,A);m+=(g-m)*N*.9;let U=mp(m);y+=(Math.max(v,U)-y)*N*.7,a.rotation.x=-1.9*mp(y);for(let H of["L","R"]){let F=f[H],k=H==="R"?1:-1,j=Math.sin(w*1.1+(k>0?0:1.7))*.03*U,re=d[H];F.sideGroup.position.set(re.x+k*.3*U,re.y+.45*U+j,re.z),F.tipGroup.position.x=F.tipBase-.3*U,F.driverGroup.visible=U>.02,F.driverGroup.position.x=F.drvBase-.16*U;let q=1+b*.02;F.group.scale.set(k*q,q,q)}b*=Math.pow(.02,A);for(let[H,F]of Object.entries(n)){x[H]=(x[H]||0)+((I.hover===H?1:0)-(x[H]||0))*N,p.copy(I.accent).multiplyScalar(.13*x[H]);for(let k of F)k.emissive&&!C.has(k)&&k.emissive.copy(p)}for(let H of T){let F=H.material.uniforms;F.uTime.value=w,F.uColor.value.copy(I.accent),F.uHoverAmt.value+=((I.hover==="touch"?1:0)-F.uHoverAmt.value)*N,F.uEnabled.value+=((P.touchPanel?1:.15)-F.uEnabled.value)*N}E+=(_-E)*N;let B=E*(.55+.45*Math.sin(w*5));for(let H of C)H.emissive.copy(I.accent).multiplyScalar(B*1.2+.13*(x.mics||0));l.forEach(H=>{let F=0;M==="connected"?F=.9:M==="pairing"?F=Math.sin(w*12)>0?1:0:M==="charging"&&(F=.4+.6*(.5+.5*Math.sin(w*2))),H.material.color.copy(S).multiplyScalar(F*3)})}};return s.traverse(A=>{A.isMesh&&A.userData.part&&I.pickables.push(A)}),I.pickables.push(...T.filter(A=>!I.pickables.includes(A))),I}var mp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Lp=$t(512,.7),ot=(i,e,t)=>new G(i,e,t),fb=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Es=(i,e,t)=>i+(e-i)*t,sl=i=>Math.max(0,Math.min(1,i));function Dp(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new un(t);return n.colorSpace=Dt,n.anisotropy=4,n}var Rp=(i,e,t=9)=>Dp(128,(n,s)=>{n.fillStyle=i,n.fillRect(0,0,s,s),n.fillStyle=e;for(let r=0,o=t/2;o<s;o+=t*.87,r++)for(let a=(r%2?t/2:0)+t/2;a<s;a+=t)n.beginPath(),n.arc(a,o,t*.28,0,Math.PI*2),n.fill()}),pb=()=>{let i=Dp(128,(e,t)=>{e.fillStyle="#9a9da2",e.fillRect(0,0,t,t),e.fillStyle="#7d8086";for(let n=0;n<t;n+=4)e.fillRect(n,0,2,t)});return i.wrapS=i.wrapT=Wn,i.repeat.set(6,1),i},Ap={"nothing-ear1":["white","black"],"nothing-ear":["black","white"],"nothing-ear-a":["yellow","black","white"],"nothing-ear-stick":["white"],"nothing-ear-open":["white"],"cmf-buds":["orange","black","green"],"cmf-buds-pro":["grey","orange","light grey"]},mb={black:{body:1710878,rough:.58,case:1776671,tip:1513498,stem:1710878,accent:2763567},white:{body:12171958,rough:.55,case:11777200,tip:12566716,stem:12171958,accent:10395547},yellow:{body:14397474,rough:.5,case:14200354,tip:14397474,stem:14397474,accent:12161562},orange:{body:15750431,rough:.42,case:15223832,tip:15750431,stem:15750431,accent:16742979},green:{body:10996128,rough:.42,case:10404247,tip:10996128,stem:10996128,accent:12836029},grey:{body:3882305,rough:.46,case:3816512,tip:3026995,stem:3882305,accent:5592924},"light grey":{body:10790567,rough:.46,case:10593188,tip:10264223,stem:10790567,accent:12369342}},Np=14951198,Ch=(i=.3,e=15660022)=>new Ce({color:e,roughness:.07,metalness:0,clearcoat:.6,clearcoatRoughness:.05,transparent:!0,opacity:i,side:Ft,depthWrite:!1,envMapIntensity:.8});function Ph(i,e=.5,t=.3){return i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      float fe = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
      diffuseColor.a = min(1.0, diffuseColor.a + fe * ${e.toFixed(2)});
      outgoingLight += vec3(fe * ${t.toFixed(2)});
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>`glassEdge${e}${t}`,i}function bs(i){return new Ce({color:i.color,roughness:i.roughness,metalness:i.metalness||0,clearcoat:i.clearcoat||0,clearcoatRoughness:i.clearcoatRoughness??.5,bumpMap:i.bump?Lp:null,bumpScale:i.bump||0,sheen:.1,sheenColor:new ee(5922408),sheenRoughness:.7})}function gb(i,e){let t=i.clone(),n=new ee(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:n},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function xb(i,e){let t=mb[e],n=i.startsWith("cmf"),s=n,r=bs({color:t.body,roughness:t.rough,bump:n?.06:.14});return{P:t,body:r,shell:s?gb(bs({color:t.body,roughness:.2,clearcoat:.8,clearcoatRoughness:.1}),{color:t.stem,roughness:.62,clearcoat:0}):r,case:bs({color:t.case,roughness:i==="cmf-buds"?.62:.66,bump:n?.34:.16}),caseLidSolid:bs({color:t.case,roughness:i==="cmf-buds"?.62:.55,bump:n?.34:.16}),clear:Ph(Ch(.2,14015970),.3,.12),clearLid:Ph(Ch(.1,13621470),.55,.3),clearDeep:Ph(Ch(.07,13621470),.5,.25),rim:new Ce({color:16777215,roughness:.25,transparent:!0,opacity:.45,depthWrite:!1,clearcoat:.5}),inner:new Ae({color:526346,roughness:.85}),tray:e==="black"?new Ae({color:526346,roughness:.85}):new Ae({color:new ee(t.case).multiplyScalar(.82),roughness:.7}),silicone:new Ce({color:t.tip,roughness:.5,sheen:.25,sheenColor:new ee(4869720)}),sleeve:new Ae({color:2829360,roughness:.5}),darkGrille:new Ae({map:Rp("#2c2e32","#060607",7),roughness:.7}),headGrille:new Ae({map:Rp(`#${t.body.toString(16).padStart(6,"0")}`,"#2a2b2e",7),roughness:.6}),driver:new Ce({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new Ae({color:5593183,roughness:.3,metalness:1}),pcb:new Ae({color:1908514,roughness:.6}),copper:new Ae({color:13205839,roughness:.3,metalness:.9}),cell:new Ae({color:12172740,roughness:.35,metalness:.85}),chip:new Ae({color:1118740,roughness:.4}),white:new Ae({color:14211284,roughness:.55}),redDot:new Ae({color:Np,roughness:.45}),metal:new Ce({color:10791085,roughness:.32,metalness:1,clearcoat:.3,bumpMap:Lp,bumpScale:.05}),dial:new Ae({map:pb(),roughness:.38,metalness:.8}),button:new Ce({color:12896204,roughness:.3,metalness:.9})}}function yb(i,e,t=.055){let n=new J,s=e(new O(new me(.05,.06,.12,32).rotateZ(Math.PI/2),i.inner),"tips");s.position.x=-.04,n.add(s);let r=[];for(let c=0;c<=24;c++){let u=c/24;r.push(new se(.05+t*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let o=e(new O(new vt(r,48).rotateZ(Math.PI/2),i.silicone),"tips");o.position.x=-.06,n.add(o);let a=new O(new me(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),i.sleeve);a.position.x=-.185;let l=new O(new St(.03,24).rotateY(-Math.PI/2),i.inner);return l.position.x=a.position.x-.02,n.add(a,l),n}function _b(i,e,t){let n=new G().subVectors(t,e).normalize();i.position.copy(t),i.quaternion.setFromUnitVectors(ot(-1,0,0),n)}function Hp(i,e,t,n){let s=new O(rn(i,e,2.2,(r,o)=>t*(1-Math.min(1,r*r+o*o)),{rings:12,seg:72}),tn([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=n==="R"?1:0,s.renderOrder=4,s}function Up(i,e,t,n=0){let s=new J;return s.quaternion.setFromUnitVectors(ot(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-n),s.add(i),s}function Bp(i,e){let t=new J,n=[];for(let r=0;r<=16;r++)n.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));t.add(e(new O(new vt(n,48).rotateZ(Math.PI/2),i.driver),"driver"));let s=e(new O(new me(.042,.042,.035,32).rotateZ(Math.PI/2),i.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var Mb=(i,e,t)=>Je(i.x,i.y,i.z,e.x,e.y,e.z,t),Lh=(i,e,t)=>new O(new me(i,i,e,32).rotateZ(-Math.PI/2),t),il=(i,e,t,n,s,r,o,a,l)=>(c,u,h)=>{let f=sl((n-u)/(n-t)),d=Es(s,o,f),p=Es(r,a,f),x=Math.abs(c-i)-d+l,m=Math.abs(h-e)-p+l,g=Math.abs(u-(t+n)/2)-(n-t)/2+l;return Math.hypot(Math.max(x,0),Math.max(g,0),Math.max(m,0))+Math.min(Math.max(x,g,m),0)-l},rl=.0058,vb={"nothing-ear1":{head:[0,.07,0,.15,.165,.175],housing:[-.1,.075,.045,.1,.1,.11],D:.14,sA:ot(-.14,.075,.05),sB:ot(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.36,hx0:.1,hz0:.082,hx1:.082,hz1:.068,rr:.04},clearTop:-.075,plug:.045,dotY:-.24,dotR:.021,touchY:-.035,touch:[.06,.07],tipBulb:.05,micHead:ot(.1,.19,-.09)},"nothing-ear":{head:[0,.075,0,.14,.15,.165],housing:[-.09,.08,.04,.095,.095,.105],D:.125,sA:ot(-.13,.08,.045),sB:ot(-.235,.085,.052),stem:{cx:.035,cz:.02,y1:0,y0:-.38,hx0:.088,hz0:.07,hx1:.062,hz1:.052,rr:.035},clearTop:-.15,plug:.05,dotY:-.29,dotR:.018,touchY:-.07,touch:[.045,.075],tipBulb:.05,micHead:ot(.1,.17,-.08),metalPlug:!0},"nothing-ear-a":{head:[0,.06,0,.15,.155,.175],housing:[-.1,.065,.045,.105,.1,.115],D:.14,sA:ot(-.14,.065,.05),sB:ot(-.245,.07,.058),stem:{cx:.03,cz:.02,y1:-.01,y0:-.285,hx0:.108,hz0:.092,hx1:.098,hz1:.085,rr:.05},clearTop:-.06,plug:.04,dotY:-.18,dotR:.022,touchY:-.03,touch:[.062,.05],tipBulb:.052,micHead:ot(.1,.18,-.09)},"nothing-ear-stick":{head:[-.02,.08,0,.118,.145,.145],housing:null,D:.14,noTip:!0,blend:.09,stem:{cx:-.01,cz:0,y1:0,y0:-.34,hx0:.08,hz0:.092,hx1:.07,hz1:.08,rr:.062},clearTop:-.1,plug:.045,dotY:-.24,dotR:.019,touchY:-.15,touch:[.04,.05],micHead:ot(.1,.2,-.08),grille:!0},"cmf-buds":{head:[0,.07,0,.15,.16,.175],housing:[-.1,.075,.045,.105,.105,.115],D:.14,sA:ot(-.14,.075,.05),sB:ot(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.285,hx0:.098,hz0:.082,hx1:.078,hz1:.066,rr:.045},dotY:-.2,touchY:-.03,touch:[.058,.058],circle:.056,matte:!0,tipBulb:.05,micHead:ot(.1,.18,-.09)},"cmf-buds-pro":{head:[0,.075,0,.145,.158,.17],housing:[-.095,.08,.045,.1,.1,.11],D:.135,sA:ot(-.135,.08,.05),sB:ot(-.24,.085,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.37,hx0:.09,hz0:.072,hx1:.062,hz1:.054,rr:.04},dotY:-.26,touchY:-.035,touch:[.05,.05],circle:.048,matte:!0,tipBulb:.05,micHead:ot(.1,.18,-.08)}};function hr(i){let e=vb[i],t=Et(...e.head),n=e.housing?Et(...e.housing):null,s=e.stem,r=il(s.cx,s.cz,s.y0,s.y1,s.hx0,s.hz0,s.hx1,s.hz1,s.rr),o=m=>Es(s.hx0,s.hx1,sl((s.y1-m)/(s.y1-s.y0))),a=e.clearTop!=null,l=a?il(s.cx,s.cz,e.clearTop,s.y1+.02,s.hx0,s.hz0,o(e.clearTop),Es(s.hz0,s.hz1,sl((s.y1-e.clearTop)/(s.y1-s.y0))),s.rr):r,c=a?il(s.cx,s.cz,s.y0,s.y0+e.plug,o(s.y0+e.plug),Es(s.hz0,s.hz1,1-e.plug/(s.y1-s.y0)),s.hx1,s.hz1,s.rr):null,u=e.D,h=(m,g,y)=>{let v=t(m,g,y);return n&&(v=De(v,n(m,g,y),.05)),v=De(v,l(m,g,y),e.blend||.045),v=K(v,m-u,.03),c&&(v=Math.min(v,c(m,g,y))),v},f=a?il(s.cx,s.cz,s.y0+.004,e.clearTop+.01,o(e.clearTop+.01)+.004,Es(s.hz0,s.hz1,sl((s.y1-e.clearTop)/(s.y1-s.y0)))+.004,o(s.y0)+.004,s.hz1+.004,s.rr):null,d=h,p=()=>1;if(e.sA){let m=e.sB.clone().sub(e.sA).normalize();p=Mb(e.sB,e.sB.clone().addScaledVector(m,.14),.1)}return d=(m,g,y)=>Math.min(h(m,g,y),p(m,g,y),a?f(m,g,y):9),{P:e,f:h,cut:d,shell:f,clear:a,D:u,S:s,faceX:m=>s.cx+o(m),hxAt:o,min:[-.34,-.42,-.28],max:[.2,.3,.3]}}var Eb=[ot(0,-.14,.1),ot(0,-.01,.07),ot(0,.12,0),ot(0,.23,-.11),ot(0,.28,-.24),ot(0,.24,-.35),ot(0,.13,-.41),ot(0,.02,-.39)];function Cp(i,e,t,n,s=0){let r=ot(1e9,1e9,1e9),o=ot(-1e9,-1e9,-1e9);for(let c=t;c<=n;c++)r.min(i[c]),o.max(i[c]);let a=Math.max(...e)+s+.06,l=[];for(let c=t;c<n;c++){let u=i[c],f=i[c+1].clone().sub(u);l.push({ax:u.x,ay:u.y,az:u.z,dx:f.x,dy:f.y,dz:f.z,l2:f.lengthSq(),ra:e[c]+s,rb:e[c+1]+s})}return(c,u,h)=>{let f=Math.max(r.x-a-c,0,c-o.x-a),d=Math.max(r.y-a-u,0,u-o.y-a),p=Math.max(r.z-a-h,0,h-o.z-a);if(f>0||d>0||p>0)return Math.hypot(f,d,p)+.05;let x=1e9;for(let m of l){let g=c-m.ax,y=u-m.ay,v=h-m.az,M=Math.max(0,Math.min(1,(g*m.dx+y*m.dy+v*m.dz)/m.l2)),S=Math.hypot(g-m.dx*M,y-m.dy*M,v-m.dz*M)-(m.ra+(m.rb-m.ra)*M);S<x&&(x=S)}return x}}function bb(){let i=ot(0,-.3,.1),e=Dn(i.x,i.y,i.z,.19,.11,.065),t=Et(-.06,i.y,i.z-.01,.1,.16,.17),n=Eb,s=64,r=new In(n,!1,"centripetal").getSpacedPoints(s),o=.05,a=.027,l=r.map((M,S)=>Es(o,a,S/s)),c=0,u=1e9;r.forEach((M,S)=>{let E=M.distanceTo(n[2]);E<u&&(u=E,c=S)});let h=Cp(r,l,c,s),f=r[s],d=r[s-4],p=f.clone().sub(d).normalize(),x=f.clone().addScaledVector(p,-.005),m=Et(x.x,x.y,x.z,.043,.048,.048),g=(M,S,E)=>De(h(M,S,E),m(M,S,E),.07),y=(M,S,E)=>De(De(e(M,S,E),t(M,S,E),.05),g(M,S,E),.03),v=Cp(r,l,0,c+1,.006);return{body:y,f:y,neckPts:n,neckR:o,neckClear:v,cut:(M,S,E)=>Math.min(y(M,S,E),v(M,S,E)),POD:i,min:[-.2,-.52,-.58],max:[.22,.42,.34]}}var Pp={"nothing-ear1":()=>hr("nothing-ear1"),"nothing-ear":()=>hr("nothing-ear"),"nothing-ear-a":()=>hr("nothing-ear-a"),"nothing-ear-stick":()=>hr("nothing-ear-stick"),"nothing-ear-open":bb,"cmf-buds":()=>hr("cmf-buds"),"cmf-buds-pro":()=>hr("cmf-buds-pro")};function Sb(i,e){let t=e.P,n=e.S,s=new J,r=t.clearTop,o=n.y0+t.plug,a=r-o,l=(r+o)/2,c=n.cx,u=n.cz,h=new O(new Yt(.012,a*.78,n.hz1*1.35),i.pcb);h.position.set(c-.012,l-a*.04,u);let f=new O(new Yt(.014,.03,.026),i.chip);f.position.set(c-0,l+a*.18,u-.014);let d=new O(new Yt(.014,.022,.034),i.chip);d.position.set(c-0,l-a*.12,u+.012);let p=new O(new me(.024,.024,Math.min(.1,a*.45),24),i.cell);p.position.set(c-.04,l+a*.16,u);let x=[];for(let v=0;v<=14;v++)x.push(ot(c+.028,o+a*.08+v/14*a*.5,u+(v%2?.026:-.026)));let m=new O(new qn(new In(x),40,.0035,6),i.copper),g=new O(new me(.016,.016,.016,20).rotateZ(Math.PI/2),i.cell);g.position.set(c+.02,r-.02,u);let y=(v,M,S,E,_)=>{let b=new O(new Yt(.016,S,E),_);return b.position.set(c+.002,l+v,u+M),b};return s.add(h,f,d,p,m,g,y(a*.02,.018,.016,.012,i.cell),y(-a*.28,-.012,.012,.016,i.copper),y(a*.3,.016,.01,.01,i.copper)),s}function Tb(i,e,t,n,s){let r=n.P,o=n.S,a=Ge(`nothing-${s}-bud`,()=>ze(n.f,n.min,n.max,rl,r.matte?{mix:(S,E)=>fb(-.02,-.07,E)}:{})),l=new J,c=t(new O(a,r.matte?e.shell:e.body),"mics");if(l.add(c),n.clear){let S=Ge(`nothing-${s}-clear`,()=>ze(n.shell,[-.2,o.y0-.04,-.2],[.24,r.clearTop+.06,.2],rl)),E=t(new O(S,e.clear),"touch");E.renderOrder=3,l.add(E,Sb(e,n))}let u=i==="R"?e.redDot:e.white,h=r.dotY;if(!r.matte){let S=Lh(r.dotR,.006,u);S.position.set(n.faceX(h)+.001,h,o.cz),S.renderOrder=5,l.add(S)}let f=Hp(r.touch[0],r.touch[1],0,i),d=ot(n.faceX(r.touchY)-.001,r.touchY,o.cz),p=Up(f,d,ot(1,0,0));if(l.add(p),r.circle){let S=Lh(r.circle,.004,bs({color:e.P.accent,roughness:.5}));S.position.set(n.faceX(r.touchY)+3e-4,r.touchY,o.cz),l.add(S)}let x=e.inner.clone();x.emissive=new ee(0);let m=t(new O(new me(.011,.011,.006,16).rotateZ(Math.PI/2),x),"mics"),g=Ct(n.f,ot(r.micHead.x-.1,r.micHead.y,r.micHead.z),ot(1,.15,0).normalize(),.5);m.position.copy(g),m.quaternion.setFromUnitVectors(ot(1,0,0),ot(1,.15,0).normalize()),l.add(m);let y=new O(new me(.012,.012,.006,16),e.inner);if(y.position.set(o.cx,o.y0+.001,o.cz+0),l.add(y),r.metalPlug){let S=new O(new Zt(o.hx1*.98,.006,8,40).rotateX(Math.PI/2),e.metal);S.position.set(o.cx,o.y0+r.plug+.002,o.cz),S.scale.set(1,1,o.hz1/o.hx1),l.add(S)}let v;if(r.sA)v=yb(e,t,r.tipBulb),_b(v,r.sA,r.sB),v.scale.setScalar(.85);else{v=new J;let[S,E,_,b,R,T]=r.head,C=new Vt(1,56,20,0,Math.PI*2,0,.62).rotateZ(Math.PI/2).scale(b+.0025,R+.0025,T+.0025),I=C.attributes.uv,A=C.attributes.position;for(let P=0;P<I.count;P++)I.setXY(P,.5+A.getZ(P)/.17,.5+A.getY(P)/.17);let w=t(new O(C,e.headGrille),"tips");w.position.set(S,E,_),e.headGrille.map.wrapS=e.headGrille.map.wrapT=Wn,v.add(w)}let M=Bp(e,t);return M.position.set(-.08,r.head[1],0),l.add(v,M),{group:l,head:c,tipGroup:v,driverGroup:M,stemGroup:new J,touch:f,micMat:m.material,micAt:g.clone(),tipBase:v.position.x,drvBase:M.position.x}}function wb(i,e,t,n,s){let r=Ge(`nothing-${s}-bud`,()=>ze(n.body,n.min,n.max,rl)),o=new J,a=t(new O(r,e.body),"mics");o.add(a);let l=Ge(`nothing-${s}-clear`,()=>ze(n.neckClear,[-.1,-.22,-.12],[.1,.18,.22],rl)),c=t(new O(l,e.clear),"touch");c.renderOrder=3,o.add(c);let[u,h,f]=n.neckPts,d=(_,b,R,T)=>{let C=b.clone().lerp(R,T);return _.position.copy(C),_.quaternion.setFromUnitVectors(ot(0,1,0),R.clone().sub(b).normalize()),_};o.add(d(new O(new Yt(.012,.2,.05),e.pcb),u,f,.5));let p=d(new O(new me(.018,.018,.07,20),e.cell),u,h,.5);p.position.x-=.02,o.add(p),o.add(d(new O(new Yt(.014,.03,.024),e.chip),h,f,.5));let x=Lh(.022,.006,i==="R"?e.redDot:e.white);x.position.set(n.POD.x+.115,n.POD.y-.1,n.POD.z+.06),o.add(x);let m=t(new O(new me(.12,.12,.008,48).rotateZ(Math.PI/2),e.darkGrille),"tips");m.position.set(n.POD.x-.115,n.POD.y,n.POD.z);let g=new J;g.add(m);let y=Hp(.1,.1,0,i),v=Up(y,ot(n.POD.x+.113,n.POD.y+.02,n.POD.z),ot(1,0,0));o.add(v);let M=e.inner.clone();M.emissive=new ee(0);let S=t(new O(new me(.01,.01,.006,16).rotateZ(Math.PI/2),M),"mics");S.position.set(n.POD.x+.1,n.POD.y+.16,n.POD.z-.04),o.add(S,g);let E=Bp(e,t);return E.position.set(-.07,n.POD.y,n.POD.z),o.add(E),{group:o,head:a,tipGroup:g,driverGroup:E,stemGroup:new J,touch:y,micMat:S.material,micAt:S.position.clone(),tipBase:g.position.x,drvBase:E.position.x}}var Io=[-Math.PI/2,0,0],Rb={"nothing-ear1":{hw:.53,hd:.5,r:.17,rr:.15,H:.54,LH:.27,dome:0,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[Io[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0,dimple:{x:.13,z:.2,R:.1}},"nothing-ear":{hw:.57,hd:.46,r:.3,rr:.15,H:.54,LH:.27,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.27,y:0,z:-.1,rot:[Io[0],0,-.5]},view:6.5,button:{side:"R",y:.45},hinge:!0,dimple:{x:.14,z:.17,R:.1}},"nothing-ear-a":{hw:.63,hd:.43,r:.43,rr:.15,H:.5,LH:.25,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.3,y:0,z:-.08,rot:[Io[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0},"nothing-ear-open":{hw:1.16,hd:.42,r:.42,rr:.12,H:.4,LH:.2,dome:.02,lid:"clear",usb:!0,led:!0,margin:.014,pose:{x:.5,y:0,z:.06,rot:[0,0,Math.PI/2]},view:8.6,button:null,hinge:!0},"cmf-buds":{hw:.53,hd:.5,r:.2,rr:.15,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[Io[0],0,-.5]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.125,clear:!0}},"cmf-buds-pro":{hw:.53,hd:.5,r:.15,rr:.12,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,pose:{x:.31,y:0,z:-.02,rot:[Io[0],0,.3]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.13,clear:!1}}},Ip=.0078,Fp=-1,ol=.03;function Op(i,e,t){let n=t==="R"?1:-1,[s,r,o]=i.pose.rot,a=i.budScale||1,l=ot(n*i.pose.x,e-ol+i.pose.y,i.pose.z),c=new Bt().setFromEuler(new _n(s,n*r,n*o,"XYZ")),u=ot(n*a,a,a);return i.diag&&n<0&&(l=ot(-i.pose.x,l.y,-i.pose.z),c=new Bt().setFromAxisAngle(ot(0,1,0),Math.PI).multiply(new Bt().setFromEuler(new _n(s,r,o,"XYZ"))),u=ot(a,a,-a)),{dir:n,pos:l,quat:c,scale:a,scl:u,matrix:new tt().compose(l,c,u)}}function zp(i,e,t){let n=o=>{let a=Op(e,t,o).matrix.clone().invert().elements,[l,c,u,,h,f,d,,p,x,m,,g,y,v]=a;return(M,S,E)=>{let _=l*M+h*S+p*E+g,b=c*M+f*S+x*E+y,R=u*M+d*S+m*E+v,T=Math.hypot(_,b,R);return T>.9?T-.86:i.cut(_,b,R)}},s=n("L"),r=n("R");return(o,a,l)=>Math.min(s(o,a,l),r(o,a,l))-e.margin}function Ab(i,e){let t=Rb[i],{hw:n,hd:s,r,rr:o,H:a,LH:l,dome:c}=t,u=a-l,h=.036,f=.005,d=rt(n,s,r,0,a,o),p=(b,R,T)=>d(b,R,T)-(c?c*Math.max(0,Math.min(1,(R-u)/l))*Math.max(0,1-(b/n)**2):0),x=rt(n-h,s-h,Math.max(.03,r-h),u-.2,a-h-.01,Math.max(.02,o-h)),m=rt(n-h,s-h,Math.max(.03,r-h),u-ol,u+.2,.01),g=zp(e,t,u),y=At(0,u*.42,-s,.048,.015,.03,.013),v=(b,R,T)=>{let C=K(p(b,R,T),R-(u-f),.022);return C=K(C,-m(b,R,T),.022),C=K(C,-Math.max(g(b,R,T),p(b,R,T)+.045),.012),t.usb&&(C=K(C,-y(b,R,T),.003)),C},M=t.dimple,S=b=>a+(c?c*Math.max(0,1-(b/n)**2):0),E=M?vn(M.x,S(M.x)+.22-.024,M.z,.22):null;return{C:t,HB:u,outer:p,base:v,lid:(b,R,T)=>{let C=K(K(p(b,R,T),u+f-R,.024),-x(b,R,T),.026);return E&&(C=K(C,-E(b,R,T),.012)),C},roofAt:S}}function Cb(i,e,t,n){let s=Ab(i,e),{hw:r,hd:o,H:a}=s.C,l=s.C,c=s.HB,u=(S,E,_)=>s.outer(S,E,_)<-.027?1:0,h=.03,f=Ge(`nothing-${i}-case`,()=>ze(s.base,[-r-h,-h,-o-h],[r+h,c+.02,o+h],Ip,{classify:u})),d=Ge(`nothing-${i}-lid`,()=>ze(s.lid,[-r-h,c-.02,-o-h],[r+h,a+.08,o+h],Ip,{classify:u}).translate(0,-c,o)),p=new J;p.position.y=Fp;let x=n(new O(f,[t.case,t.tray]),"case"),m=l.lid==="clear",g=n(new O(d,m?[t.clearLid,t.clearDeep]:[t.caseLidSolid,t.tray]),"case");m&&(g.renderOrder=2),p.add(x);let y=new J;if(y.position.set(0,c,-o),y.add(g),y.rotation.x=-1.9,p.add(y),l.dimple){let S=l.dimple,E=new O(new Zt(S.R,.0045,10,72).rotateX(Math.PI/2),t.rim);E.position.set(S.x,s.roofAt(S.x)-c+.001,S.z+o),E.renderOrder=3,y.add(E)}if(l.hinge){let S=new O(new me(.03,.03,r*.9,24).rotateZ(Math.PI/2),t.metal);S.position.set(0,c+.005,-o+.015),p.add(S)}if(l.button){let S=new O(new me(.03,.03,.012,24),t.button);l.button.side==="front"?(S.rotation.x=Math.PI/2,S.position.set(0,c*l.button.y+.02,o-.004)):(S.rotation.z=Math.PI/2,S.position.set(r-.004,c*l.button.y+.02,o*.3)),p.add(S)}if(l.dial){let S=l.dial,E=new J,_=.034,b=S.clear?t.clearLid.clone():t.metal;S.clear&&(b.opacity=.55,b.color.set(15331057));let R=S.clear?t.clearLid.clone():t.dial;S.clear&&(R.opacity=.35,R.color.set(14936556));let T=new O(new me(S.R*.9,S.R*.9,_,56),S.clear?R:[t.dial,t.metal,t.metal]);T.position.y=_/2-.004;let C=new O(new Zt(S.R*.94,S.R*.075,14,72).rotateX(Math.PI/2),b);C.position.y=_-.004-S.R*.02;let I=new O(new Yt(S.R*.7,.004,.014),S.clear?t.cell:t.inner);I.position.set(S.R*.22,_-.0015,0),E.add(T,C,I),S.clear&&(T.renderOrder=3,C.renderOrder=3),E.position.set(S.x,a-c,S.z+o),E.userData.part="case",T.userData.part=C.userData.part="case",y.add(E)}let v=new Rt({color:0,toneMapped:!1}),M=new O(new Vt(.011,14,10),v);return M.scale.z=.4,M.position.set(0,c*.62,o+.001),M.userData.part="case",p.add(M),{caseGroup:p,lidPivot:y,leds:[M],HB:c,D:o*2,C:s.C}}var Gp={R:.29,L:.835,red:.116};function Pb(i){let{R:e,L:t}=Gp,n=t-.12,s={hw:t,hd:e,H:e*2,LH:e,budScale:.78,margin:.012,view:7.8,pose:{x:.33,y:.15,z:-.02,rot:[0,-Math.PI/2+.3,Math.PI/2]}},r=Dn(0,0,0,.245,n,.05),o=zp(i,s,ol),a=(p,x,m)=>{let g=K(r(p,x,m),x-.07,.012);return g=K(g,-Math.max(o(p,x,m),r(p,x,m)+.04),.01),g},l=Dn(0,0,0,e,n,.03),c=Dn(0,0,0,e-.024,n+.1,0),u=.66,h=.25,f=(p,x,m)=>Math.max(Math.hypot(Math.max(Math.abs(p)-(u-h),0),m)-h,.02-x);return{C:s,tray:a,sleeve:(p,x,m)=>K(K(l(p,x,m),-c(p,x,m),.006),-f(p,x,m),.012),Ls:n}}function Ib(i,e,t){let{R:n,L:s}=Gp,r=Pb(i),{Ls:o}=r,a=Ge("nothing-nothing-ear-stick-tray",()=>ze(r.tray,[-o-.04,-.27,-.27],[o+.04,.27,.27],.0065)),l=Ge("nothing-nothing-ear-stick-sleeve",()=>ze(r.sleeve,[-o-.04,-n-.03,-n-.03],[o+.04,n+.03,n+.03],.0065)),c=Ge("nothing-nothing-ear-stick-cap",()=>ze(Dn(0,0,0,n,.056,.03),[-.08,-n-.03,-n-.03],[.08,n+.03,n+.03],.0065)),u=new J;u.position.y=Fp+n,u.add(t(new O(a,bs({color:e.P.accent,roughness:.6,bump:.1})),"case"));let h=t(new O(new me(n-.028,n-.028,o*2,72,1,!0).rotateZ(Math.PI/2),e.clear),"case");h.renderOrder=2,u.add(h);let f=new J;f.add(t(new O(l,e.case),"case")),u.add(f);let d=t(new O(c,e.case),"case");d.position.x=-(s-.06);let p=t(new O(c,bs({color:Np,roughness:.4})),"case");p.position.x=s-.06,u.add(d,p);let x=new Rt({color:0,toneMapped:!1}),m=new O(new Vt(.011,14,10),x);return m.scale.x=.4,m.position.set(s-.004,0,0),m.userData.part="case",u.add(m),{caseGroup:u,lidPivot:f,leds:[m],HB:ol,D:n*2,C:r.C}}function qi(i="nothing-ear",e=null){Pp[i]||(i="nothing-ear"),Ap[i].includes(e)||(e=Ap[i][0]);let t=xb(i,e),n=Pp[i](),s=i==="nothing-ear-stick",r={},o=new J;o.name=i;let a=(B,H)=>{B.userData.part=H,B.castShadow=!0;let F=k=>{let j=k.clone();return k.customProgramCacheKey!==Lt.prototype.customProgramCacheKey&&(j.onBeforeCompile=k.onBeforeCompile,j.customProgramCacheKey=k.customProgramCacheKey),j};B.material=Array.isArray(B.material)?B.material.map(F):F(B.material);for(let k of[B.material].flat())(r[H]||=new Set).add(k);return B},l=s?Ib(n,t,a):Cb(i,n,t,a),{caseGroup:c,lidPivot:u,leds:h,HB:f,D:d,C:p}=l;o.add(c);let x=i==="nothing-ear-open"?wb:Tb,m={},g={};for(let B of["L","R"]){let H=Op(p,f,B),F=new J,k=new J,j=x(B,t,a,n,i);j.group.scale.copy(H.scl),k.add(j.group),k.quaternion.copy(H.quat),F.add(k),F.position.set(H.pos.x,c.position.y+H.pos.y,H.pos.z),g[B]=F.position.clone(),o.add(F),m[B]={...j,sideGroup:F,mount:k,scl:H.scl}}o.position.y=.1,o.scale.setScalar(i==="nothing-ear-open"?.92:1.15);let y=new ee,v={},M=0,S=0,E=1,_=1,b="off",R=new ee(16777215),T=0,C=0,I=0,A=(B,H,F)=>new G(B,H,F),w=[m.L.touch,m.R.touch],P=new Set([m.L.micMat,m.R.micMat]),N=1.9,U={root:o,sides:m,parts:r,touchPanel:m.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new ee(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:e,views:{home:{az:.45,polar:1.28,r:p.view},sound:{az:.45,polar:1.28,r:p.view},controls:{az:1.2,polar:1.32,r:p.view-1.4},device:{az:-.25,polar:1.12,r:p.view-.4},explode:{az:.6,polar:1.15,r:p.view+1.4},minR:3.2,maxR:13},anchors:{touch:()=>m.R.touch.localToWorld(A(0,.06,0)),mics:()=>m.L.head.localToWorld(m.L.micAt.clone()),tips:()=>m.R.tipGroup.localToWorld(A(-.22,0,0)),case:()=>c.localToWorld(A(.42,f*.6,d/2)),driver:()=>m.R.driverGroup.localToWorld(A(0,.09,0))},setExplode(B){S=B?1:0},toggleSwivel(){_=_?0:1},setExtend(){},setLed(B,H){b=B,H&&R.set(H)},setMicGlow(B){C=B?1:0},thump(B=1){I=Math.max(I,B)},ripple(B,H,F){(F||U.touchPanel).material.uniforms.uRipple.value.set(B.x,B.y,H)},swipe(B,H,F){U.touchPanel.material.uniforms.uSwipe.value.set(B,H,0,F)},get exploded(){return M},update(B,H,F){let k=1-Math.pow(.0015,B);M+=(S-M)*k*.9;let j=Ih(M);E+=(Math.max(_,j)-E)*k*.7,u.rotation.x=s?Math.PI*(1-Ih(E)):-N*Ih(E);for(let q of["L","R"]){let ne=m[q],ae=q==="R"?1:-1,fe=Math.sin(H*1.1+(ae>0?0:1.7))*.03*j,he=g[q];ne.sideGroup.position.set(he.x+ae*.3*j,he.y+.45*j+fe,he.z),ne.tipGroup.position.x=ne.tipBase-.3*j,ne.driverGroup.visible=j>.02,ne.driverGroup.position.x=ne.drvBase-.16*j;let He=1+I*.02;ne.group.scale.set(ne.scl.x*He,ne.scl.y*He,ne.scl.z*He)}I*=Math.pow(.02,B);for(let[q,ne]of Object.entries(r)){v[q]=(v[q]||0)+((U.hover===q?1:0)-(v[q]||0))*k,y.copy(U.accent).multiplyScalar(.13*v[q]);for(let ae of ne)ae.emissive&&!P.has(ae)&&ae.emissive.copy(y)}for(let q of w){let ne=q.material.uniforms;ne.uTime.value=H,ne.uColor.value.copy(U.accent),ne.uHoverAmt.value+=((U.hover==="touch"?1:0)-ne.uHoverAmt.value)*k,ne.uEnabled.value+=((F.touchPanel?1:.15)-ne.uEnabled.value)*k}T+=(C-T)*k;let re=T*(.55+.45*Math.sin(H*5));for(let q of P)q.emissive.copy(U.accent).multiplyScalar(re*1.2+.13*(v.mics||0));h.forEach(q=>{let ne=0;b==="connected"?ne=.9:b==="pairing"?ne=Math.sin(H*12)>0?1:0:b==="charging"&&(ne=.4+.6*(.5+.5*Math.sin(H*2))),q.material.color.copy(R).multiplyScalar(ne*3)})}};return o.traverse(B=>{B.isMesh&&B.userData.part&&U.pickables.push(B)}),U.pickables.push(...w.filter(B=>!U.pickables.includes(B))),U}var Ih=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Dh={earbuds:nf,"sony-wfxm5":()=>Uc("wfxm5"),"sony-wfxm4":()=>Uc("wfxm4"),"sony-linkbuds":()=>Uc("linkbuds"),"galaxy-buds":()=>Zu("buds"),"galaxy-budsplus":()=>Zu("budsplus"),"galaxy-buds-live":Nf,"galaxy-buds-pro":()=>yo("pro"),"galaxy-buds2":()=>yo("buds2"),"galaxy-buds2-pro":()=>yo("buds2pro"),"galaxy-buds-fe":()=>yo("fe"),"galaxy-buds3":()=>nh("buds3"),"galaxy-buds3-pro":()=>nh("buds3pro"),"jbl-tour-pro":()=>wo("jbl-tour-pro"),"jbl-live-beam":()=>wo("jbl-live-beam"),"jbl-live-buds":()=>wo("jbl-live-buds"),"jbl-live-flex":()=>wo("jbl-live-flex"),"jbl-tune-beam":()=>jc("jbl-tune-beam"),"jbl-tune-buds":()=>jc("jbl-tune-buds"),"jbl-tune-flex":()=>jc("jbl-tune-flex"),"bw-pi5-s2":()=>Co("bw-pi5-s2"),"bw-pi7-s2":()=>Co("bw-pi7-s2"),"bw-pi6":()=>Co("bw-pi6"),"bw-pi8":()=>Co("bw-pi8"),"sony-wfxm3":()=>ur("sony-wfxm3"),"sony-linkbuds-ring":()=>ur("sony-linkbuds-ring"),"sony-linkbuds-open":()=>ur("sony-linkbuds-open"),"sony-linkbuds-fit":()=>ur("sony-linkbuds-fit"),"sony-wfc700n":()=>ur("sony-wfc700n"),"nothing-ear1":()=>qi("nothing-ear1"),"nothing-ear":()=>qi("nothing-ear"),"nothing-ear-a":()=>qi("nothing-ear-a"),"nothing-ear-stick":()=>qi("nothing-ear-stick"),"nothing-ear-open":()=>qi("nothing-ear-open"),"cmf-buds":()=>qi("cmf-buds"),"cmf-buds-pro":()=>qi("cmf-buds-pro")};var Lb=(i,e,t)=>{let n=new Uint16Array(t),s=0;for(let r=0;r<t;r++)n[r]=s=s+i[e+r]+(i[e+t+r]<<8)&65535;return n};var kp={Float32Array,Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array};function Vp(i){let e=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),n=4+e,s=o=>{let a=Lb(i,n,o);return n+=o*2,a},r={};for(let[o,a]of Object.entries(t)){let l={};for(let[u,h]of Object.entries(a.attrs)){let f;h.parts?(f=new Float32Array(h.n),h.parts.forEach(([d,p],x)=>{let m=s(h.n/h.size);for(let g=0,y=x;g<m.length;g++,y+=h.size)f[y]=d+m[g]*p})):(f=new kp[h.type](i.slice(n,n+h.raw).buffer),n+=h.raw),l[u]={array:f,itemSize:h.size,normalized:h.normalized}}let c=null;if(a.index){let u=s(a.index.n),h=a.index.wide?s(a.index.n):null;c=new kp[a.index.type](a.index.n);let f=0;for(let d=0;d<c.length;d++){let p=u[d]+(h?h[d]*65536:0);f+=p&1?-(p+1)/2:p/2,c[d]=f}}r[o]={attrs:l,index:c,groups:a.groups}}return r}async function Wp(i){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var Nh=null;function Db(i){if(!Nh){let p=new OffscreenCanvas(560,400),x=new Ac({canvas:p,antialias:!0,alpha:!0});x.setPixelRatio(1),x.setSize(560,400,!1),x.toneMapping=eo,x.toneMappingExposure=1.15,x.outputColorSpace=Dt,x.setClearColor(0,0);let m=new is;m.environment=new tr(x).fromScene(new Ic,.04).texture,m.environmentIntensity=.6,m.add(new Zr(12175615,526346,.5));let g=new Zs(16777215,2);g.position.set(3,5,4.5);let y=new Zs(14673663,.5);y.position.set(-4,1,3);let v=new Ys(5941759,60,14,.6,.8,1.6);v.position.set(-4.2,2.4,-3.6);let M=new Ys(10148095,50,14,.6,.8,1.6);M.position.set(4.4,3,-3.2),m.add(g,y,v,M,v.target,M.target),Nh={canvas:p,r:x,sc:m}}let{canvas:n,r:s,sc:r}=Nh,o=i.root;r.add(o),o.visible=!0,o.position.set(0,0,0),o.rotation.set(0,0,0),o.updateMatrixWorld(!0);let a=new Xn;o.traverseVisible(p=>{!p.isMesh||!p.geometry||(p.geometry.boundingBox||p.geometry.computeBoundingBox(),a.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld)))});let l=a.getCenter(new G),c=a.getSize(new G).length()/2,u=i.views?.home||{az:.62,polar:1.3},h=new yn(26,560/400,.05,100),f=c/Math.sin(gu.degToRad(h.fov/2)),d=f/Math.min(1,h.aspect);return h.position.copy(l).add(new G().setFromSphericalCoords(Math.max(f,d)*.92,Math.min(u.polar,1.25),u.az)),h.lookAt(l),s.render(r,h),r.remove(o),n.transferToImageBitmap()}self.postMessage({jobs:Object.keys(Dh)});var Nb="headset-meshes",Ss="scenes",Hb=null,Xp=!1;function Zp(){return Hb||=new Promise((i,e)=>{let t=indexedDB.open(Nb,1);t.onupgradeneeded=()=>t.result.createObjectStore(Ss),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})}var qp=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});async function Ub(i,e){let t=await Zp();if(!Xp){Xp=!0;let n=t.transaction(Ss,"readwrite"),s=n.objectStore(Ss);for(let r of await qp(s.getAllKeys()))String(r).startsWith(i+"|")||s.delete(r)}return qp(t.transaction(Ss).objectStore(Ss).get(`${i}|${e}`))}async function Bb(i,e,t){let s=(await Zp()).transaction(Ss,"readwrite");return s.objectStore(Ss).put(t,`${i}|${e}`),s}var Yp=i=>Object.values(i).flatMap(e=>[...Object.values(e.attrs).map(t=>t.array.buffer),...e.index?[e.index.buffer]:[]]);self.onmessage=async({data:i})=>{let{scene:e,thumbnail:t,cache:n,packed:s}=typeof i=="string"?{scene:i,thumbnail:!1}:i;try{let r=s?await Wp(s).then(Vp).catch(h=>(console.warn("packed mesh:",e,h),null)):null;if(r&&!t){self.postMessage({scene:e,data:r,image:null},Yp(r));return}if(!r&&n&&!t&&"indexedDB"in self){let h=await Ub(n,e).catch(()=>null);if(h&&Object.keys(h).length){self.postMessage({scene:e,data:h,image:null},Yp(h));return}}let o=new Set(Bu());r&&Q0(r);let a=Dh[e](),l=null;if(t)try{l=Db(a)}catch(h){console.warn("thumbnail worker:",h)}let{data:c,transfer:u}=j0(Bu().filter(h=>!o.has(h)));!r&&n&&"indexedDB"in self&&await Bb(n,e,c).catch(h=>console.warn("mesh cache:",h)),l&&u.push(l),self.postMessage({scene:e,data:c,image:l},u)}catch(r){self.postMessage({scene:e,error:String(r)})}};})();
