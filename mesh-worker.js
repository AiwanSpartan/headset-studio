"use strict";(()=>{self.document={createElement:()=>new OffscreenCanvas(1,1),createElementNS:()=>new OffscreenCanvas(1,1)};var pd=0,E0=1,md=2;var lr=1,gd=2,so=3,Qn=0,An=1,Pt=2,gs=0,oo=1,ur=2,M0=3,b0=4,xd=5;var xs=100,yd=101,Ed=102,Md=103,bd=104,_d=200,vd=201,wd=202,Td=203,_0=204,v0=205,Sd=206,Rd=207,Ad=208,Cd=209,Pd=210,Id=211,Hd=212,Ld=213,Dd=214,Ma=0,ba=1,_a=2,Zs=3,va=4,wa=5,Ta=6,Sa=7,ec=0,Nd=1,Bd=2,gi=0,w0=1,T0=2,S0=3,hr=4,R0=5,A0=6,C0=7;var P0=300,ys=301,ro=302,tc=303,nc=304,On=1e3,pi=1001,Ra=1002,Tn=1003,Ud=1004;var dr=1005;var Nn=1006,ic=1007;var Ci=1008;var Gn=1009,I0=1010,H0=1011,ao=1012,sc=1013,ui=1014,ei=1015,hi=1016,oc=1017,rc=1018,Es=1020,L0=35902,D0=35899,N0=1021,B0=1022,di=1023,Ri=1026,Pi=1027,ac=1028,cc=1029,qi=1030,lc=1031;var uc=1033,fr=33776,pr=33777,mr=33778,gr=33779,hc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,xc=37496,yc=37488,Ec=37489,xr=37490,Mc=37491,bc=37808,_c=37809,vc=37810,wc=37811,Tc=37812,Sc=37813,Rc=37814,Ac=37815,Cc=37816,Pc=37817,Ic=37818,Hc=37819,Lc=37820,Dc=37821,Nc=36492,Bc=36494,Uc=36495,Fc=36283,Oc=36284,yr=36285,Gc=36286;var No=2300,Aa=2301,ya=2302,a0=2303,c0=2400,l0=2401,u0=2402;var Fd=3200;var Er=0,Od=1,ti="",Nt="srgb",Bo="srgb-linear",Uo="linear",qt="srgb";var Ea=7680;var Gd=519,zd=512,Vd=513,kd=514,U0=515,Wd=516,Xd=517,F0=518,O0=519,qd=35044;var G0="300 es",Kn=2e3,$s=2001;function Ig(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){let n=Fo("canvas");return n.style.display="block",n}var Bh={},Ks=null;function z0(...n){let e="THREE."+n.shift();Ks?Ks("log",e,...n):console.log(e,...n)}function Zd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Zd(n);let e="THREE."+n.shift();if(Ks)Ks("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function at(...n){n=Zd(n);let e="THREE."+n.shift();if(Ks)Ks("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function cs(...n){let e=n.join(" ");e in Bh||(Bh[e]=!0,it(...n))}function $d(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Kd={[Ma]:Ma,[_a]:Ta,[va]:va,[Zs]:wa,[ba]:ba,[Ta]:_a,[Sa]:Sa,[wa]:Zs},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,Io=Math.PI/180,ls=180/Math.PI;function Ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function V0(n,e){return(n%e+e)%e}function Lg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Dg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ho(n,e,t){return(1-t)*n+t*e}function Ng(n,e,t,i){return Ho(n,e,1-Math.exp(-t*i))}function Bg(n,e=1){return e-Math.abs(V0(n,e*2)-e)}function Ug(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Og(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gg(n,e){return n+Math.random()*(e-n)}function zg(n){return n*(.5-Math.random())}function Vg(n){n!==void 0&&(Uh=n);let e=Uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kg(n){return n*Io}function Wg(n){return n*ls}function Xg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function qg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function k0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yg(n,e,t,i,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+i)/2),u=r((e+i)/2),h=o((e-i)/2),d=r((e-i)/2),f=o((i-e)/2),p=r((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*p,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*p,a*l);break;case"ZYZ":n.set(c*p,c*f,a*u,a*l);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function W0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(n,e){if(e.constructor===Float32Array)return n;let t=W0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jd(n,e){if(e.constructor===Float32Array)return n;let t=W0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var X0={DEG2RAD:Io,RAD2DEG:ls,generateUUID:Ms,clamp:bt,euclideanModulo:V0,mapLinear:Lg,inverseLerp:Dg,lerp:Ho,damp:Ng,pingpong:Bg,smoothstep:Ug,smootherstep:Fg,randInt:Og,randFloat:Gg,randFloatSpread:zg,seededRandom:Vg,degToRad:kg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:qg,floorPowerOfTwo:k0,setQuaternionFromProperEuler:Yg,normalize:jd,denormalize:Jd},J0=class J0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};J0.prototype.isVector2=!0;var se=J0,wt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],p=o[r+2],x=o[r+3];if(h!==x||c!==d||l!==f||u!==p){let m=c*d+l*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,a=Math.sin(a*y)/b,c=c*g+d*a,l=l*g+f*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+d*a,l=l*g+f*a,u=u*g+p*a,h=h*g+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=o[r],d=o[r+1],f=o[r+2],p=o[r+3];return e[t]=a*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-a*f,e[t+2]=l*p+u*f+a*d-c*h,e[t+3]=u*p-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(o/2),d=c(i/2),f=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-i*l,this._z=o*u+r*l+i*c-s*a,this._w=r*u-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+o*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+o*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j0=class j0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*i),u=2*(a*t-o*s),h=2*(o*i-r*t);return this.x=t+c*l+r*h-a*u,this.y=i+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};j0.prototype.isVector3=!0;var V=j0,Fl=new V,Fh=new wt,Q0=class Q0{constructor(e,t,i,s,o,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,c,l)}set(e,t,i,s,o,r,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],b=s[4],E=s[7],_=s[2],v=s[5],M=s[8];return o[0]=r*x+a*y+c*_,o[3]=r*m+a*b+c*v,o[6]=r*g+a*E+c*M,o[1]=l*x+u*y+h*_,o[4]=l*m+u*b+h*v,o[7]=l*g+u*E+h*M,o[2]=d*x+f*y+p*_,o[5]=d*m+f*b+p*v,o[8]=d*g+f*E+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*r*u-t*a*l-i*o*u+i*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*r-a*l,d=a*c-u*o,f=l*o-r*c,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*r)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*o-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(r*t-i*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Q0.prototype.isMatrix3=!0;var lt=Q0,Ol=new lt,Oh=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let n={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===qt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===qt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bo]:{primaries:e,whitePoint:i,transfer:Uo,toXYZ:Oh,fromXYZ:Gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:Oh,fromXYZ:Gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var Dt=Zg();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=Fo("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Si(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Gl(s[r].image)):o.push(Gl(s[r]))}else o=Gl(s);i.url=o}return t||(e.images[this.uuid]=i),i}};function Gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Kg=0,zl=new V,Bn=class n extends mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,s=pi,o=Nn,r=Ci,a=di,c=Gn,l=n.DEFAULT_ANISOTROPY,u=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ms(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==P0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=P0;Bn.DEFAULT_ANISOTROPY=1;var eu=class eu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,E=(f+1)/2,_=(g+1)/2,v=(u+d)/4,M=(h+x)/4,w=(p+m)/4;return b>E&&b>_?b<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(b),s=v/i,o=M/i):E>_?E<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(E),i=v/s,o=w/s):_<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(_),i=M/o,s=w/o),this.set(i,s,o,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var Qt=eu,Pa=class extends mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new Bn({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Pa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qa=class Qa{constructor(e,t,i,s,o,r,a,c,l,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,c,l,u,h,d,f,p,x,m)}set(e,t,i,s,o,r,a,c,l,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qa().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),o=1/Ds.setFromMatrixColumn(e,1).length(),r=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){let d=r*u,f=r*h,p=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=p+f*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,x=l*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=r*l,t[1]=r*h,t[5]=r*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=r*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,x=l*h;t[0]=d-x*a,t[4]=-r*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*u,t[9]=x-d*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let d=r*u,f=r*h,p=a*u,x=a*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,f=r*l,p=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=r*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*c,f=r*l,p=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=r*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jg,e,jg)}lookAt(e,t,i){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Di.crossVectors(i,Vn),Di.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Di.crossVectors(i,Vn)),Di.normalize(),$r.crossVectors(Vn,Di),s[0]=Di.x,s[4]=$r.x,s[8]=Vn.x,s[1]=Di.y,s[5]=$r.y,s[9]=Vn.y,s[2]=Di.z,s[6]=$r.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],b=i[7],E=i[11],_=i[15],v=s[0],M=s[4],w=s[8],R=s[12],T=s[1],C=s[5],P=s[9],A=s[13],S=s[2],I=s[6],H=s[10],D=s[14],F=s[3],L=s[7],U=s[11],G=s[15];return o[0]=r*v+a*T+c*S+l*F,o[4]=r*M+a*C+c*I+l*L,o[8]=r*w+a*P+c*H+l*U,o[12]=r*R+a*A+c*D+l*G,o[1]=u*v+h*T+d*S+f*F,o[5]=u*M+h*C+d*I+f*L,o[9]=u*w+h*P+d*H+f*U,o[13]=u*R+h*A+d*D+f*G,o[2]=p*v+x*T+m*S+g*F,o[6]=p*M+x*C+m*I+g*L,o[10]=p*w+x*P+m*H+g*U,o[14]=p*R+x*A+m*D+g*G,o[3]=y*v+b*T+E*S+_*F,o[7]=y*M+b*C+E*I+_*L,o[11]=y*w+b*P+E*H+_*U,o[15]=y*R+b*A+E*D+_*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=c*f-l*d,b=a*f-l*h,E=a*d-c*h,_=r*f-l*u,v=r*d-c*u,M=r*h-a*u;return t*(x*y-m*b+g*E)-i*(p*y-m*_+g*v)+s*(p*b-x*_+g*M)-o*(p*E-x*v+m*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(r*u-a*l)-i*(o*u-a*c)+s*(o*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-i*r,b=t*c-s*r,E=t*l-o*r,_=i*c-s*a,v=i*l-o*a,M=s*l-o*c,w=u*x-h*p,R=u*m-d*p,T=u*g-f*p,C=h*m-d*x,P=h*g-f*x,A=d*g-f*m,S=y*A-b*P+E*C+_*T-v*R+M*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return e[0]=(a*A-c*P+l*C)*I,e[1]=(s*P-i*A-o*C)*I,e[2]=(x*M-m*v+g*_)*I,e[3]=(d*v-h*M-f*_)*I,e[4]=(c*T-r*A-l*R)*I,e[5]=(t*A-s*T+o*R)*I,e[6]=(m*E-p*M-g*b)*I,e[7]=(u*M-d*E+f*b)*I,e[8]=(r*P-a*T+l*w)*I,e[9]=(i*T-t*P-o*w)*I,e[10]=(p*v-x*E+g*y)*I,e[11]=(h*E-u*v-f*y)*I,e[12]=(a*R-r*C-c*w)*I,e[13]=(t*C-i*R+s*w)*I,e[14]=(x*b-p*_-m*y)*I,e[15]=(u*_-h*b+d*y)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,c=e.z,l=o*r,u=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,u=r+r,h=a+a,d=o*l,f=o*u,p=o*h,x=r*u,m=r*h,g=a*h,y=c*l,b=c*u,E=c*h,_=i.x,v=i.y,M=i.z;return s[0]=(1-(x+g))*_,s[1]=(f+E)*_,s[2]=(p-b)*_,s[3]=0,s[4]=(f-E)*v,s[5]=(1-(d+g))*v,s[6]=(m+y)*v,s[7]=0,s[8]=(p+b)*M,s[9]=(m-y)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=Ds.set(s[0],s[1],s[2]).length(),a=Ds.set(s[4],s[5],s[6]).length(),c=Ds.set(s[8],s[9],s[10]).length();o<0&&(r=-r),ri.copy(this);let l=1/r,u=1/a,h=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,t.setFromRotationMatrix(ri),i.x=r,i.y=a,i.z=c,this}makePerspective(e,t,i,s,o,r,a=Kn,c=!1){let l=this.elements,u=2*o/(t-e),h=2*o/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(c)p=o/(r-o),x=r*o/(r-o);else if(a===Kn)p=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===$s)p=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Kn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(c)p=1/(r-o),x=r/(r-o);else if(a===Kn)p=-2/(r-o),x=-(r+o)/(r-o);else if(a===$s)p=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qa.prototype.isMatrix4=!0;var Ze=Qa,Ds=new V,ri=new Ze,Jg=new V(0,0,0),jg=new V(1,1,1),Di=new V,$r=new V,Vn=new V,zh=new Ze,Vh=new wt,yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qg=0,kh=new V,Ns=new wt,bi=new Ze,Kr=new V,wo=new V,ex=new V,tx=new wt,Wh=new V(1,0,0),Xh=new V(0,1,0),qh=new V(0,0,1),Yh={type:"added"},nx={type:"removed"},Bs={type:"childadded",child:null},Vl={type:"childremoved",child:null},sn=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new yn,i=new wt,s=new V(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new lt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return kh.copy(e).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kr.copy(e):Kr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(wo,Kr,this.up):bi.lookAt(Kr,wo,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(bi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nx),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];o(e.shapes,h)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new V(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var W=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new W,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new W,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new W,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new W;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Dt.workingColorSpace){if(e=V0(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=kl(r,o,e+1/3),this.g=kl(r,o,e),this.b=kl(r,o,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function i(o){o!==void 0&&parseFloat(o)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=Qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return Dt.workingToColorSpace(Hn.copy(this),e),Math.round(bt(Hn.r*255,0,255))*65536+Math.round(bt(Hn.g*255,0,255))*256+Math.round(bt(Hn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,s=Hn.g,o=Hn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),c,l,u=(a+r)/2;if(a===r)c=0,l=0;else{let h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case i:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-i)/h+2;break;case o:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Nt){Dt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,s=Hn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Jr);let i=Ho(Ni.h,Jr.h,t),s=Ho(Ni.s,Jr.s,t),o=Ho(Ni.l,Jr.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new $;$.NAMES=Qd;var us=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new V,_i=new V,Wl=new V,vi=new V,Us=new V,Fs=new V,Zh=new V,Xl=new V,ql=new V,Yl=new V,Zl=new Qt,$l=new Qt,Kl=new Qt,Oi=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ai.subVectors(e,t),s.cross(ai);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){ai.subVectors(s,t),_i.subVectors(i,t),Wl.subVectors(e,t);let r=ai.dot(ai),a=ai.dot(_i),c=ai.dot(Wl),l=_i.dot(_i),u=_i.dot(Wl),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,p=(r*u-a*c)*d;return o.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,o,r,a,c){return this.getBarycoord(e,t,i,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,vi.x),c.addScaledVector(r,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(e,t,i,s,o,r){return Zl.setScalar(0),$l.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,i),Kl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Zl,o.x),r.addScaledVector($l,o.y),r.addScaledVector(Kl,o.z),r}static isFrontFacing(e,t,i,s){return ai.subVectors(i,t),_i.subVectors(e,t),ai.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ai.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;Us.subVectors(s,i),Fs.subVectors(o,i),Xl.subVectors(e,i);let c=Us.dot(Xl),l=Fs.dot(Xl);if(c<=0&&l<=0)return t.copy(i);ql.subVectors(e,s);let u=Us.dot(ql),h=Fs.dot(ql);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return r=c/(c-u),t.copy(i).addScaledVector(Us,r);Yl.subVectors(e,o);let f=Us.dot(Yl),p=Fs.dot(Yl);if(p>=0&&f<=p)return t.copy(o);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(Fs,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Zh.subVectors(o,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Zh,a);let g=1/(m+x+d);return r=x*g,a=d*g,t.copy(i).addScaledVector(Us,r).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ci):ci.fromBufferAttribute(o,r),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),Qr.subVectors(this.max,To),Os.subVectors(e.a,To),Gs.subVectors(e.b,To),zs.subVectors(e.c,To),Bi.subVectors(Gs,Os),Ui.subVectors(zs,Gs),is.subVectors(Os,zs);let t=[0,-Bi.z,Bi.y,0,-Ui.z,Ui.y,0,-is.z,is.y,Bi.z,0,-Bi.x,Ui.z,0,-Ui.x,is.z,0,-is.x,-Bi.y,Bi.x,0,-Ui.y,Ui.x,0,-is.y,is.x,0];return!Jl(t,Os,Gs,zs,Qr)||(t=[1,0,0,0,1,0,0,0,1],!Jl(t,Os,Gs,zs,Qr))?!1:(ea.crossVectors(Bi,Ui),t=[ea.x,ea.y,ea.z],Jl(t,Os,Gs,zs,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,jr=new Jn,Os=new V,Gs=new V,zs=new V,Bi=new V,Ui=new V,is=new V,To=new V,Qr=new V,ea=new V,ss=new V;function Jl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ss.fromArray(n,o);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var xn=new V,ta=new se,sx=0,dn=class extends mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qd,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?W0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jd(e,this.array)}};var zo=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vo=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ox=new Jn,So=new V,jl=new V,Gi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ox.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(jl)),this.expandByPoint(So.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rx=0,$n=new Ze,Ql=new sn,Vs=new V,kn=new Jn,Ro=new Jn,wn=new V,zt=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ig(e)?Vo:zo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new lt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(kn.min,Ro.min),kn.expandByPoint(wn),wn.addVectors(kn.max,Ro.max),kn.expandByPoint(wn)):(kn.expandByPoint(Ro.min),kn.expandByPoint(Ro.max))}kn.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)wn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wn.fromBufferAttribute(a,l),c&&(Vs.fromBufferAttribute(e,l),wn.add(Vs)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let a=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new V,c[R]=new V;let u=new V,h=new V,d=new V,f=new se,p=new se,x=new se,m=new V,g=new V;function y(R,T,C){l[R]=l[T]=l[C]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),f.fromBufferAttribute(o,R),p.fromBufferAttribute(o,T),x.fromBufferAttribute(o,C),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),a[R].add(m),a[T].add(m),a[C].add(m),c[R].add(g),c[T].add(g),c[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,T=b.length;R<T;++R){let C=b[R],P=C.start,A=C.count;for(let S=P,I=P+A;S<I;S+=3)y(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let E=new V,_=new V,v=new V,M=new V;function w(R){v.fromBufferAttribute(s,R),M.copy(v);let T=a[R];E.copy(T),E.sub(v.multiplyScalar(v.dot(T))).normalize(),_.crossVectors(M,T);let P=_.dot(c[R])<0?-1:1;r.setXYZW(R,E.x,E.y,E.z,P)}for(let R=0,T=i.count;R<T;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,o=new V,r=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let g=0;g<u;g++)d[p++]=l[f++]}return new dn(d,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let o=e.morphAttributes;for(let l in o){let u=[],h=o[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,u=r.length;l<u;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var e0=new V,ax=new V,cx=new lt,li=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=e0.subVectors(i,t).cross(ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(e0),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cx.getNormalMatrix(e),s=this.coplanarPoint(e0).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lx=0,Tt=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=oo,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_0,this.blendDst=v0,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new V,t0=new V,na=new V,ia=new V,Ha=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){t0.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(t0);let o=e.distanceTo(t)*.5,r=-this.direction.dot(na),a=ia.dot(this.direction),c=-ia.dot(na),l=ia.lengthSq(),u=Math.abs(1-r*r),h,d,f,p;if(u>0)if(h=r*c-a,d=r*a-c,p=o*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+r*d+2*a)+d*(r*h+d+2*c)+l}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(t0).addScaledVector(na,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(o=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(o=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,o){let r=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,x=t.y-r.y,m=t.z-r.z,g=i.x-r.x,y=i.y-r.y,b=i.z-r.z,E=Math.abs(c),_=Math.abs(l),v=Math.abs(u),M,w,R,T,C,P,A,S,I,H,D,F;if(E>=_&&E>=v?(R=c,P=h,I=p,F=g,c>=0?(M=l,w=u,T=d,C=f,A=x,S=m,H=y,D=b):(M=u,w=l,T=f,C=d,A=m,S=x,H=b,D=y)):_>=v?(R=l,P=d,I=x,F=y,l>=0?(M=u,w=c,T=f,C=h,A=m,S=p,H=b,D=g):(M=c,w=u,T=h,C=f,A=p,S=m,H=g,D=b)):(R=u,P=f,I=m,F=b,u>=0?(M=c,w=l,T=h,C=d,A=p,S=x,H=g,D=y):(M=l,w=c,T=d,C=h,A=x,S=p,H=y,D=g)),R===0)return null;let L=M/R,U=w/R,G=1/R,q=T-L*P,J=C-U*P,K=A-L*I,te=S-U*I,ne=H-L*F,fe=D-U*F,de=ne*te-fe*K,Be=q*fe-J*ne,_t=K*J-te*q;if(s){if(de<0||Be<0||_t<0)return null}else if((de<0||Be<0||_t<0)&&(de>0||Be>0||_t>0))return null;let nt=de+Be+_t;if(nt===0)return null;let vt=G*(de*P+Be*I+_t*F);return(nt>0?vt<0:vt>0)?null:this.at(vt/nt,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class extends Tt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$h=new Ze,os=new Ha,sa=new Gi,Kh=new V,oa=new V,ra=new V,aa=new V,n0=new V,ca=new V,Jh=new V,la=new V,N=class extends sn{constructor(e=new zt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){ca.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=a[c],h=o[c];u!==0&&(n0.fromBufferAttribute(h,e),r?ca.addScaledVector(n0,u):ca.addScaledVector(n0.sub(t),u))}t.add(ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(o),os.copy(e.ray).recast(e.near),!(sa.containsPoint(os.origin)===!1&&(os.intersectSphere(sa,Kh)===null||os.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&($h.copy(o).invert(),os.copy(e.ray).applyMatrix4($h),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,_=b;E<_;E+=3){let v=a.getX(E),M=a.getX(E+1),w=a.getX(E+2);s=ua(this,g,e,i,l,u,h,v,M,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),b=a.getX(m+1),E=a.getX(m+2);s=ua(this,r,e,i,l,u,h,y,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,_=b;E<_;E+=3){let v=E,M=E+1,w=E+2;s=ua(this,g,e,i,l,u,h,v,M,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,b=m+1,E=m+2;s=ua(this,r,e,i,l,u,h,y,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ux(n,e,t,i,s,o,r,a){let c;if(e.side===An?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,e.side===Qn,a),c===null)return null;la.copy(a),la.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(la);return l<t.near||l>t.far?null:{distance:l,point:la.clone(),object:n}}function ua(n,e,t,i,s,o,r,a,c,l){n.getVertexPosition(a,oa),n.getVertexPosition(c,ra),n.getVertexPosition(l,aa);let u=ux(n,e,t,i,oa,ra,aa,Jh);if(u){let h=new V;Oi.getBarycoord(Jh,oa,ra,aa,h),s&&(u.uv=Oi.getInterpolatedAttribute(s,a,c,l,h,new se)),o&&(u.uv1=Oi.getInterpolatedAttribute(o,a,c,l,h,new se)),r&&(u.normal=Oi.getInterpolatedAttribute(r,a,c,l,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};Oi.getNormal(oa,ra,aa,d.normal),u.face=d,u.barycoord=h}return u}var ko=class extends Bn{constructor(e=null,t=1,i=1,s,o,r,a,c,l=Tn,u=Tn,h,d){super(null,r,a,c,l,u,s,o,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wo=class extends dn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new Ze,jh=new Ze,ha=[],Qh=new Jn,hx=new Ze,Ao=new N,Co=new Gi,Xo=class extends N{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Qh.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Co.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ks),jh.multiplyMatrices(i,ks),Ao.matrixWorld=jh,Ao.raycast(e,ha);for(let r=0,a=ha.length;r<a;r++){let c=ha[r];c.instanceId=o,c.object=this,t.push(c)}ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,ac,ei));let o=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=s*e;return o[c]=a,o.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new Gi,dx=new se(.5,.5),da=new V,zi=class{constructor(e=new li,t=new li,i=new li,s=new li,o=new li,r=new li){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kn,i=!1){let s=this.planes,o=e.elements,r=o[0],a=o[1],c=o[2],l=o[3],u=o[4],h=o[5],d=o[6],f=o[7],p=o[8],x=o[9],m=o[10],g=o[11],y=o[12],b=o[13],E=o[14],_=o[15];if(s[0].setComponents(l-r,f-u,g-p,_-y).normalize(),s[1].setComponents(l+r,f+u,g+p,_+y).normalize(),s[2].setComponents(l+a,f+h,g+x,_+b).normalize(),s[3].setComponents(l-a,f-h,g-x,_-b).normalize(),i)s[4].setComponents(c,d,m,E).normalize(),s[5].setComponents(l-c,f-d,g-m,_-E).normalize();else if(s[4].setComponents(l-c,f-d,g-m,_-E).normalize(),t===Kn)s[5].setComponents(l+c,f+d,g+m,_+E).normalize();else if(t===$s)s[5].setComponents(c,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=dx.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new Ze,La=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];ed.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new zi),i[s].setFromProjectionMatrix(ed,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var qo=class extends Bn{constructor(e=[],t=ys,i,s,o,r,a,c,l,u){super(e,t,i,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends Bn{constructor(e,t,i,s,o,r,a,c,l){super(e,t,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Bn{constructor(e,t,i=ui,s,o,r,a=Tn,c=Tn,l,u=Ri,h=1){if(u!==Ri&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,o,r,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yo=class extends Ai{constructor(e,t=ui,i=ys,s,o,r=Tn,a=Tn,c,l=Ri){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,o,r,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zo=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class n extends zt{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,r,o,0),p("z","y","x",1,-1,i,t,-e,r,o,1),p("x","z","y",1,1,e,i,t,s,r,2),p("x","z","y",1,-1,e,i,-t,s,r,3),p("x","y","z",1,-1,e,t,i,s,o,4),p("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function p(x,m,g,y,b,E,_,v,M,w,R){let T=E/M,C=_/w,P=E/2,A=_/2,S=v/2,I=M+1,H=w+1,D=0,F=0,L=new V;for(let U=0;U<H;U++){let G=U*C-A;for(let q=0;q<I;q++){let J=q*T-P;L[x]=J*y,L[m]=G*b,L[g]=S,l.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[g]=v>0?1:-1,u.push(L.x,L.y,L.z),h.push(q/M),h.push(1-U/w),D+=1}}for(let U=0;U<w;U++)for(let G=0;G<M;G++){let q=d+G+I*U,J=d+G+I*(U+1),K=d+(G+1)+I*(U+1),te=d+(G+1)+I*U;c.push(q,J,te),c.push(J,K,te),F+=6}a.addGroup(f,F,R),f+=F,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},st=class n extends zt{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));let r=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=i*2+o,x=s+1,m=new V,g=new V;for(let y=0;y<=p;y++){let b=0,E=0,_=0,v=0;if(y<=i){let R=y/i,T=R*Math.PI/2;E=-u-e*Math.cos(T),_=e*Math.sin(T),v=-e*Math.cos(T),b=R*h}else if(y<=i+o){let R=(y-i)/o;E=-u+R*t,_=e,v=0,b=h+R*d}else{let R=(y-i-o)/i,T=R*Math.PI/2;E=u+e*Math.sin(T),_=e*Math.cos(T),v=e*Math.sin(T),b=h+d+R*h}let M=Math.max(0,Math.min(1,b/f)),w=0;y===0?w=.5/s:y===p&&(w=-.5/s);for(let R=0;R<=s;R++){let T=R/s,C=T*Math.PI*2,P=Math.sin(C),A=Math.cos(C);g.x=-_*A,g.y=E,g.z=_*P,a.push(g.x,g.y,g.z),m.set(-_*A,v,_*P),m.normalize(),c.push(m.x,m.y,m.z),l.push(T+w,M)}if(y>0){let R=(y-1)*x;for(let T=0;T<s;T++){let C=R+T,P=R+T+1,A=y*x+T,S=y*x+T+1;r.push(C,P,A),r.push(P,S,A)}}}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},dt=class n extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],c=[],l=new V,u=new se;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[d]/e+1)/2,u.y=(r[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},le=class n extends zt{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let u=[],h=[],d=[],f=[],p=0,x=[],m=i/2,g=0;y(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function y(){let E=new V,_=new V,v=0,M=(t-e)/i;for(let w=0;w<=o;w++){let R=[],T=w/o,C=T*(t-e)+e;for(let P=0;P<=s;P++){let A=P/s,S=A*c+a,I=Math.sin(S),H=Math.cos(S);_.x=C*I,_.y=-T*i+m,_.z=C*H,h.push(_.x,_.y,_.z),E.set(I,M,H).normalize(),d.push(E.x,E.y,E.z),f.push(A,1-T),R.push(p++)}x.push(R)}for(let w=0;w<s;w++)for(let R=0;R<o;R++){let T=x[R][w],C=x[R+1][w],P=x[R+1][w+1],A=x[R][w+1];(e>0||R!==0)&&(u.push(T,C,A),v+=3),(t>0||R!==o-1)&&(u.push(C,P,A),v+=3)}l.addGroup(g,v,0),g+=v}function b(E){let _=p,v=new se,M=new V,w=0,R=E===!0?e:t,T=E===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let C=p;for(let P=0;P<=s;P++){let S=P/s*c+a,I=Math.cos(S),H=Math.sin(S);M.x=R*H,M.y=m*T,M.z=R*I,h.push(M.x,M.y,M.z),d.push(0,T,0),v.x=I*.5+.5,v.y=H*.5*T+.5,f.push(v.x,v.y),p++}for(let P=0;P<s;P++){let A=_+P,S=C+P;E===!0?u.push(S,S+1,A):u.push(S+1,S,A),w+=3}l.addGroup(g,w,E===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);let u=i[s],d=i[s+1]-u,f=(r-u)/d;return(s+f)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new se:new V);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],o=[],r=[],a=new V,c=new Ze;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new V)}o[0]=new V,r[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(bt(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,p))}r[f].crossVectors(s[f],o[f])}if(t===!0){let f=Math.acos(bt(o[0].dot(o[e]),-1,1));f/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let p=1;p<=e;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hs=class extends Xn{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new se){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Da=class extends hs{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function q0(){let n=0,e=0,t=0,i=0;function s(o,r,a,c){n=o,e=a,t=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let d=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;d*=u,f*=u,s(r,a,d,f)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}var td=new V,nd=new V,i0=new q0,s0=new q0,o0=new q0,En=class extends Xn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(nd.subVectors(s[0],s[1]).add(s[0]),l=nd);let h=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(td.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=td),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),i0.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,x,m),s0.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,x,m),o0.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(i0.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),s0.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),o0.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(i0.calc(c),s0.calc(c),o0.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+o+r)*c+(-3*t+3*i-2*o-r)*a+o*n+t}function fx(n,e){let t=1-n;return t*t*e}function px(n,e){return 2*(1-n)*n*e}function mx(n,e){return n*n*e}function Lo(n,e,t,i){return fx(n,e)+px(n,t)+mx(n,i)}function gx(n,e){let t=1-n;return t*t*t*e}function xx(n,e){let t=1-n;return 3*t*t*n*e}function yx(n,e){return 3*(1-n)*n*n*e}function Ex(n,e){return n*n*n*e}function Do(n,e,t,i,s){return gx(n,e)+xx(n,t)+yx(n,i)+Ex(n,s)}var $o=class extends Xn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Do(e,s.x,o.x,r.x,a.x),Do(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends Xn{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Do(e,s.x,o.x,r.x,a.x),Do(e,s.y,o.y,r.y,a.y),Do(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Xn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Xn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Xn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Lo(e,s.x,o.x,r.x),Lo(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Xn{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Lo(e,s.x,o.x,r.x),Lo(e,s.y,o.y,r.y),Lo(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(id(a,c.x,l.x,u.x,h.x),id(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:En,CubicBezierCurve:$o,CubicBezierCurve3:Na,EllipseCurve:hs,LineCurve:Ko,LineCurve3:Ba,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:jo,SplineCurve:Qo}),Fa=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ua[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ds=class extends Fa{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ko(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new Jo(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new $o(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,o,r,a,c),this}absellipse(e,t,i,s,o,r,a,c){let l=new hs(e,t,i,s,o,r,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class extends ds{constructor(e){super(e),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ds().fromJSON(s))}return this}};function Mx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=ef(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(i&&(o=Tx(n,e,o,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<a&&(a=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return er(o,r,t,a,c,l,0),r}function ef(n,e,t,i,s){let o;if(s===Bx(n,e,t,i)>0)for(let r=e;r<t;r+=i)o=sd(r/i|0,n[r],n[r+1],o);else for(let r=t-i;r>=e;r-=i)o=sd(r/i|0,n[r],n[r+1],o);return o&&Qs(o,o.next)&&(nr(o),o=o.next),o}function fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qs(t,t.next)||an(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function er(n,e,t,i,s,o,r){if(!n)return;!r&&o&&Px(n,i,s,o);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(o?_x(n,i,s,o):bx(n)){e.push(c.i,n.i,l.i),nr(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=vx(fs(n),e),er(n,e,t,i,s,o,2)):r===2&&wx(n,e,t,i,s,o):er(fs(n),e,t,i,s,o,1);break}}}function bx(n){let e=n.prev,t=n,i=n.next;if(an(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,o,r),h=Math.min(a,c,l),d=Math.max(s,o,r),f=Math.max(a,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Po(s,a,o,c,r,l,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _x(n,e,t,i){let s=n.prev,o=n,r=n.next;if(an(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,d=r.y,f=Math.min(a,c,l),p=Math.min(u,h,d),x=Math.max(a,c,l),m=Math.max(u,h,d),g=h0(f,p,e,t,i),y=h0(x,m,e,t,i),b=n.prevZ,E=n.nextZ;for(;b&&b.z>=g&&E&&E.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==r&&Po(a,u,c,h,l,d,b.x,b.y)&&an(b.prev,b,b.next)>=0||(b=b.prevZ,E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==r&&Po(a,u,c,h,l,d,E.x,E.y)&&an(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==r&&Po(a,u,c,h,l,d,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;E&&E.z<=y;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==r&&Po(a,u,c,h,l,d,E.x,E.y)&&an(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function vx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Qs(i,s)&&nf(i,t,t.next,s)&&tr(i,s)&&tr(s,i)&&(e.push(i.i,t.i,s.i),nr(t),nr(t.next),t=n=s),t=t.next}while(t!==n);return fs(t)}function wx(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Lx(r,a)){let c=sf(r,a);r=fs(r,r.next),c=fs(c,c.next),er(r,e,t,i,s,o,0),er(c,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Tx(n,e,t,i){let s=[];for(let o=0,r=e.length;o<r;o++){let a=e[o]*i,c=o<r-1?e[o+1]*i:n.length,l=ef(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Hx(l))}s.sort(Sx);for(let o=0;o<s.length;o++)t=Rx(s[o],t);return t}function Sx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Rx(n,e){let t=Ax(n,e);if(!t)return e;let i=sf(t,n);return fs(i,i.next),fs(t,t.next)}function Ax(n,e){let t=e,i=n.x,s=n.y,o=-1/0,r;if(Qs(n,t))return t;do{if(Qs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>o&&(o=h,r=t.x<t.next.x?t:t.next,h===i))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0;t=r;do{if(i>=t.x&&t.x>=c&&i!==t.x&&tf(s<l?i:o,s,c,l,s<l?o:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);tr(t,n)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&Cx(r,t)))&&(r=t,u=h)}t=t.next}while(t!==a);return r}function Cx(n,e){return an(n.prev,n,e.prev)<0&&an(e.next,n,n.next)<0}function Px(n,e,t,i){let s=n;do s.z===0&&(s.z=h0(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ix(s)}function Ix(n){let e,t=1;do{let i=n,s;n=null;let o=null;for(e=0;i;){e++;let r=i,a=0;for(let l=0;l<t&&(a++,r=r.nextZ,!!r);l++);let c=t;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,t*=2}while(e>1);return n}function h0(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Hx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function tf(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function Po(n,e,t,i,s,o,r,a){return!(n===r&&e===a)&&tf(n,e,t,i,s,o,r,a)}function Lx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Dx(n,e)&&(tr(n,e)&&tr(e,n)&&Nx(n,e)&&(an(n.prev,n,e.prev)||an(n,e.prev,e))||Qs(n,e)&&an(n.prev,n,n.next)>0&&an(e.prev,e,e.next)>0)}function an(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qs(n,e){return n.x===e.x&&n.y===e.y}function nf(n,e,t,i){let s=pa(an(n,e,t)),o=pa(an(n,e,i)),r=pa(an(t,i,n)),a=pa(an(t,i,e));return!!(s!==o&&r!==a||s===0&&fa(n,t,e)||o===0&&fa(n,i,e)||r===0&&fa(t,n,i)||a===0&&fa(t,e,i))}function fa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pa(n){return n>0?1:n<0?-1:0}function Dx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&nf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function tr(n,e){return an(n.prev,n,n.next)<0?an(n,e,n.next)>=0&&an(n,n.prev,e)>=0:an(n,e,n.prev)<0||an(n,n.next,e)<0}function Nx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sf(n,e){let t=d0(n.i,n.x,n.y),i=d0(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function sd(n,e,t,i){let s=d0(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function d0(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bx(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}var f0=class{static triangulate(e,t,i=2){return Mx(e,t,i)}},as=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];od(e),rd(i,e);let r=e.length;t.forEach(od);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,rd(i,t[c]);let a=f0.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};function od(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ps=class n extends zt{constructor(e=new Vi([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ux,b,E=!1,_,v,M,w;if(g){b=g.getSpacedPoints(u),E=!0,d=!1;let he=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(u,he),v=new V,M=new V,w=new V}d||(m=0,f=0,p=0,x=0);let R=a.extractPoints(l),T=R.shape,C=R.holes;if(!as.isClockWise(T)){T=T.reverse();for(let he=0,ve=C.length;he<ve;he++){let Me=C[he];as.isClockWise(Me)&&(C[he]=Me.reverse())}}function A(he){let Me=10000000000000001e-36,Ue=he[0];for(let He=1;He<=he.length;He++){let mt=He%he.length,Ye=he[mt],At=Ye.x-Ue.x,It=Ye.y-Ue.y,Gt=At*At+It*It,Z=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(Ue.x),Math.abs(Ue.y)),mn=Me*Z*Z;if(Gt<=mn){he.splice(mt,1),He--;continue}Ue=Ye}}A(T),C.forEach(A);let S=C.length,I=T;for(let he=0;he<S;he++){let ve=C[he];T=T.concat(ve)}function H(he,ve,Me){return ve||at("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ve,Me)}let D=T.length;function F(he,ve,Me){let Ue,He,mt,Ye=he.x-ve.x,At=he.y-ve.y,It=Me.x-he.x,Gt=Me.y-he.y,Z=Ye*Ye+At*At,mn=Ye*Gt-At*It;if(Math.abs(mn)>Number.EPSILON){let St=Math.sqrt(Z),$t=Math.sqrt(It*It+Gt*Gt),Ae=ve.x-At/St,un=ve.y+Ye/St,je=Me.x-Gt/$t,ct=Me.y+It/$t,z=((je-Ae)*Gt-(ct-un)*It)/(Ye*Gt-At*It);Ue=Ae+Ye*z-he.x,He=un+At*z-he.y;let B=Ue*Ue+He*He;if(B<=2)return new se(Ue,He);mt=Math.sqrt(B/2)}else{let St=!1;Ye>Number.EPSILON?It>Number.EPSILON&&(St=!0):Ye<-Number.EPSILON?It<-Number.EPSILON&&(St=!0):Math.sign(At)===Math.sign(Gt)&&(St=!0),St?(Ue=-At,He=Ye,mt=Math.sqrt(Z)):(Ue=Ye,He=At,mt=Math.sqrt(Z/2))}return new se(Ue/mt,He/mt)}let L=[];for(let he=0,ve=I.length,Me=ve-1,Ue=he+1;he<ve;he++,Me++,Ue++)Me===ve&&(Me=0),Ue===ve&&(Ue=0),L[he]=F(I[he],I[Me],I[Ue]);let U=[],G,q=L.concat();for(let he=0,ve=S;he<ve;he++){let Me=C[he];G=[];for(let Ue=0,He=Me.length,mt=He-1,Ye=Ue+1;Ue<He;Ue++,mt++,Ye++)mt===He&&(mt=0),Ye===He&&(Ye=0),G[Ue]=F(Me[Ue],Me[mt],Me[Ye]);U.push(G),q=q.concat(G)}let J;if(m===0)J=as.triangulateShape(I,C);else{let he=[],ve=[];for(let Me=0;Me<m;Me++){let Ue=Me/m,He=f*Math.cos(Ue*Math.PI/2),mt=p*Math.sin(Ue*Math.PI/2)+x;for(let Ye=0,At=I.length;Ye<At;Ye++){let It=H(I[Ye],L[Ye],mt);Be(It.x,It.y,-He),Ue===0&&he.push(It)}for(let Ye=0,At=S;Ye<At;Ye++){let It=C[Ye];G=U[Ye];let Gt=[];for(let Z=0,mn=It.length;Z<mn;Z++){let St=H(It[Z],G[Z],mt);Be(St.x,St.y,-He),Ue===0&&Gt.push(St)}Ue===0&&ve.push(Gt)}}J=as.triangulateShape(he,ve)}let K=J.length,te=p+x;for(let he=0;he<D;he++){let ve=d?H(T[he],q[he],te):T[he];E?(M.copy(_.normals[0]).multiplyScalar(ve.x),v.copy(_.binormals[0]).multiplyScalar(ve.y),w.copy(b[0]).add(M).add(v),Be(w.x,w.y,w.z)):Be(ve.x,ve.y,0)}for(let he=1;he<=u;he++)for(let ve=0;ve<D;ve++){let Me=d?H(T[ve],q[ve],te):T[ve];E?(M.copy(_.normals[he]).multiplyScalar(Me.x),v.copy(_.binormals[he]).multiplyScalar(Me.y),w.copy(b[he]).add(M).add(v),Be(w.x,w.y,w.z)):Be(Me.x,Me.y,h/u*he)}for(let he=m-1;he>=0;he--){let ve=he/m,Me=f*Math.cos(ve*Math.PI/2),Ue=p*Math.sin(ve*Math.PI/2)+x;for(let He=0,mt=I.length;He<mt;He++){let Ye=H(I[He],L[He],Ue);Be(Ye.x,Ye.y,h+Me)}for(let He=0,mt=C.length;He<mt;He++){let Ye=C[He];G=U[He];for(let At=0,It=Ye.length;At<It;At++){let Gt=H(Ye[At],G[At],Ue);E?Be(Gt.x,Gt.y+b[u-1].y,b[u-1].x+Me):Be(Gt.x,Gt.y,h+Me)}}}ne(),fe();function ne(){let he=s.length/3;if(d){let ve=0,Me=D*ve;for(let Ue=0;Ue<K;Ue++){let He=J[Ue];_t(He[2]+Me,He[1]+Me,He[0]+Me)}ve=u+m*2,Me=D*ve;for(let Ue=0;Ue<K;Ue++){let He=J[Ue];_t(He[0]+Me,He[1]+Me,He[2]+Me)}}else{for(let ve=0;ve<K;ve++){let Me=J[ve];_t(Me[2],Me[1],Me[0])}for(let ve=0;ve<K;ve++){let Me=J[ve];_t(Me[0]+D*u,Me[1]+D*u,Me[2]+D*u)}}i.addGroup(he,s.length/3-he,0)}function fe(){let he=s.length/3,ve=0;de(I,ve),ve+=I.length;for(let Me=0,Ue=C.length;Me<Ue;Me++){let He=C[Me];de(He,ve),ve+=He.length}i.addGroup(he,s.length/3-he,1)}function de(he,ve){let Me=he.length;for(;--Me>=0;){let Ue=Me,He=Me-1;He<0&&(He=he.length-1);for(let mt=0,Ye=u+m*2;mt<Ye;mt++){let At=D*mt,It=D*(mt+1),Gt=ve+Ue+At,Z=ve+He+At,mn=ve+He+It,St=ve+Ue+It;nt(Gt,Z,mn,St)}}}function Be(he,ve,Me){c.push(he),c.push(ve),c.push(Me)}function _t(he,ve,Me){vt(he),vt(ve),vt(Me);let Ue=s.length/3,He=y.generateTopUV(i,s,Ue-3,Ue-2,Ue-1);Rt(He[0]),Rt(He[1]),Rt(He[2])}function nt(he,ve,Me,Ue){vt(he),vt(ve),vt(Ue),vt(ve),vt(Me),vt(Ue);let He=s.length/3,mt=y.generateSideWallUV(i,s,He-6,He-3,He-2,He-1);Rt(mt[0]),Rt(mt[1]),Rt(mt[3]),Rt(mt[1]),Rt(mt[2]),Rt(mt[3])}function vt(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function Rt(he){o.push(he.x),o.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fx(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ua[s.type]().fromJSON(s)),new n(i,e.options)}},Ux={generateTopUV:function(n,e,t,i,s){let o=e[t*3],r=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new se(o,r),new se(a,c),new se(l,u)]},generateSideWallUV:function(n,e,t,i,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[o*3],m=e[o*3+1],g=e[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new se(r,1-c),new se(l,1-h),new se(d,1-p),new se(x,1-g)]:[new se(a,1-c),new se(u,1-h),new se(f,1-p),new se(m,1-g)]}};function Fx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ot=class n extends zt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=bt(s,0,Math.PI*2);let o=[],r=[],a=[],c=[],l=[],u=1/t,h=new V,d=new se,f=new V,p=new V,x=new V,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let b=i+y*u*s,E=Math.sin(b),_=Math.cos(b);for(let v=0;v<=e.length-1;v++){h.x=e[v].x*E,h.y=e[v].y,h.z=e[v].x*_,r.push(h.x,h.y,h.z),d.x=y/t,d.y=v/(e.length-1),a.push(d.x,d.y);let M=c[3*v+0]*E,w=c[3*v+1],R=c[3*v+0]*_;l.push(M,w,R)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let E=b+y*e.length,_=E,v=E+e.length,M=E+e.length+1,w=E+1;o.push(_,v,w),o.push(M,w,v)}this.setIndex(o),this.setAttribute("position",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Un=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*d-r;for(let b=0;b<l;b++){let E=b*h-o;p.push(E,-y,0),x.push(0,0,1),m.push(b/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let b=y+l*g,E=y+l*(g+1),_=y+1+l*(g+1),v=y+1+l*g;f.push(b,E,v),f.push(E,_,v)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ct=class n extends zt{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+a,Math.PI),l=0,u=[],h=new V,d=new V,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],b=g/i,E=r+b*a,_=e*Math.cos(E),v=Math.sqrt(e*e-_*_),M=0;g===0&&r===0?M=.5/t:g===i&&c===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let R=w/t,T=s+R*o;h.x=-v*Math.cos(T),h.y=_,h.z=v*Math.sin(T),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(R+M,1-b),y.push(l++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let b=u[g][y+1],E=u[g][y],_=u[g+1][y],v=u[g+1][y+1];(g!==0||r>0)&&f.push(b,E,v),(g!==i-1||c<Math.PI)&&f.push(E,_,v)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ft=class n extends zt{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new V,f=new V,p=new V;for(let x=0;x<=i;x++){let m=r+x/i*a;for(let g=0;g<=s;g++){let y=g/s*o;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,E=(s+1)*x+m;c.push(g,y,E),c.push(y,b,E)}this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Fn=class n extends zt{constructor(e=new jo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new V,c=new V,l=new se,u=new V,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function x(){for(let b=0;b<t;b++)m(b);m(o===!1?t:0),y(),g()}function m(b){u=e.getPointAt(b/t,u);let E=r.normals[b],_=r.binormals[b];for(let v=0;v<=s;v++){let M=v/s*Math.PI*2,w=Math.sin(M),R=-Math.cos(M);c.x=R*E.x+w*_.x,c.y=R*E.y+w*_.y,c.z=R*E.z+w*_.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let E=1;E<=s;E++){let _=(s+1)*(b-1)+(E-1),v=(s+1)*b+(E-1),M=(s+1)*b+E,w=(s+1)*(b-1)+E;p.push(_,v,w),p.push(v,M,w)}}function y(){for(let b=0;b<=t;b++)for(let E=0;E<=s;E++)l.x=b/t,l.y=E/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ad(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let s in i)e[s]=i[s]}return e}function ad(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ox(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Y0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var of={clone:bs,merge:Ln},Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Tt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oa=class extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},me=class extends Tt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Er,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pe=class extends me{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ir=class extends Tt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Er,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ga=class extends Tt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends Tt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ws(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ma(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ki=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Va=class extends ki{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case l0:o=e,a=2*t-i;break;case u0:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case l0:r=e,c=2*i-t;break;case u0:r=1,c=i+s[1]-s[0];break;default:r=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=o*u,this._offsetNext=r*u}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,E=f*m-f*x;for(let _=0;_!==a;++_)o[_]=g*r[u+_]+y*r[l+_]+b*r[c+_]+E*r[h+_];return o}},ka=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)o[d]=r[l+d]*h+r[c+d]*u;return o}},Wa=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xa=class extends ki{interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)o[m]=r[l+m]*x+r[c+m]*p;return o}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=r[l+p],m=r[c+p],g=f*d+p*2,y=h[g],b=h[g+1],E=e*d+p*2,_=u[E],v=u[E+1],M=kx(i,t,y,_,s);o[p]=rf(M,x,b,v,m)}return o}};function rf(n,e,t,i,s){let o=1-n;return o*o*o*e+3*o*o*n*t+3*o*n*n*i+n*n*n*s}function Vx(n,e,t,i,s){let o=1-n;return 3*o*o*(t-e)+6*o*n*(i-t)+3*n*n*(s-i)}function kx(n,e,t,i,s){let o=(n-e)/(s-e);for(let r=0;r<8;r++){let a=rf(o,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Vx(o,e,t,i,s);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-a/c))}return o}var qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ma(e.settings)&&(i.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth;break;case a0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return a0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ma(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ma(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){at("KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&Hg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ya,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let h=a*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ld(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Aa;var Wi=class extends qn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=No;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};qa.prototype.ValueTypeName="color";var Ya=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)wt.slerpFlat(o,0,r,l-a,r,l,c);return o}},sr=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends qn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=No;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};$a.prototype.ValueTypeName="vector";var Ka=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new Ka,Ja=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},or=class extends ms{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},r0=new Ze,ud=new V,hd=new V,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){r0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(r0,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,c=s?s.x/o.x:0,l=s?s.y/o.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(r0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ga=new V,xa=new wt,fi=new V,rr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ga,xa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,xa,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ga,xa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,xa,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new V,dd=new se,fd=new se,Rn=class extends rr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},p0=class extends eo{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ls*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},to=class extends ms{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new p0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},m0=class extends eo{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},ar=class extends ms{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new m0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cr=class extends rr{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},g0=class extends eo{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new g0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xs=-90,qs=1,io=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Xs,qs,e,t);s.layers=this.layers,this.add(s);let o=new Rn(Xs,qs,e,t);o.layers=this.layers,this.add(o);let r=new Rn(Xs,qs,e,t);r.layers=this.layers,this.add(r);let a=new Rn(Xs,qs,e,t);a.layers=this.layers,this.add(a);let c=new Rn(Xs,qs,e,t);c.layers=this.layers,this.add(c);let l=new Rn(Xs,qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ja=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Z0="\\[\\]\\.:\\/",Wx=new RegExp("["+Z0+"]","g"),$0="[^"+Z0+"]",Xx="[^"+Z0.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",$0),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$0),$x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$0),Kx=new RegExp("^"+qx+Yx+Zx+$x+"$"),Jx=["material","materials","bones","map"],x0=class{constructor(e,t,i){let s=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(e){let t=Kx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Jx.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=x0;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UT=new Float32Array(1);var tu=class tu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}};tu.prototype.isMatrix2=!0;var y0=tu;function K0(n,e,t,i){let s=jx(i);switch(t){case N0:return n*e;case ac:return n*e/s.components*s.byteLength;case cc:return n*e/s.components*s.byteLength;case qi:return n*e*2/s.components*s.byteLength;case lc:return n*e*2/s.components*s.byteLength;case B0:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case uc:return n*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case pc:return Math.max(n,16)*Math.max(e,8)/4;case hc:case fc:return Math.max(n,8)*Math.max(e,8)/2;case mc:case gc:case yc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:case xr:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Bc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yr:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jx(n){switch(n){case Gn:case I0:return{byteLength:1,components:1};case ao:case H0:case hi:return{byteLength:2,components:1};case oc:case rc:return{byteLength:2,components:4};case ui:case sc:case ei:return{byteLength:4,components:1};case L0:case D0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cf(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function e1(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var t1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n1=`#ifdef USE_ALPHAHASH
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
#endif`,i1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a1=`#ifdef USE_AOMAP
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
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p1=`#ifdef USE_IRIDESCENCE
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
#endif`,m1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,T1=`vec3 transformedNormal = objectNormal;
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
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z1=`#ifdef USE_GRADIENTMAP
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
}`,V1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,j1=`uniform sampler2D dfgLUT;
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
}`,Q1=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ny=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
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
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tE=`uniform sampler2D t2D;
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
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iE=`uniform float backgroundBlurriness;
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
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rE=`#include <common>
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
}`,aE=`#if DEPTH_PACKING == 3200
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
}`,cE=`#define DISTANCE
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
}`,lE=`#define DISTANCE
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
}`,uE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dE=`uniform float scale;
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
}`,fE=`uniform vec3 diffuse;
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
}`,pE=`#include <common>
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
}`,mE=`uniform vec3 diffuse;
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
}`,gE=`#define LAMBERT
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
}`,xE=`#define LAMBERT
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
}`,yE=`#define MATCAP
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
}`,EE=`#define MATCAP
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
}`,ME=`#define NORMAL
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
}`,bE=`#define NORMAL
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
}`,_E=`#define PHONG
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
}`,vE=`#define PHONG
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
}`,wE=`#define STANDARD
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
}`,TE=`#define STANDARD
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
}`,SE=`#define TOON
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
}`,RE=`#define TOON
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
}`,AE=`uniform float size;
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
}`,CE=`uniform vec3 diffuse;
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
}`,PE=`#include <common>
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
}`,IE=`uniform vec3 color;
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
}`,HE=`uniform float rotation;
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
}`,LE=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:t1,alphahash_pars_fragment:n1,alphamap_fragment:i1,alphamap_pars_fragment:s1,alphatest_fragment:o1,alphatest_pars_fragment:r1,aomap_fragment:a1,aomap_pars_fragment:c1,batching_pars_vertex:l1,batching_vertex:u1,begin_vertex:h1,beginnormal_vertex:d1,bsdfs:f1,iridescence_fragment:p1,bumpmap_pars_fragment:m1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:y1,clipping_planes_vertex:E1,color_fragment:M1,color_pars_fragment:b1,color_pars_vertex:_1,color_vertex:v1,common:w1,defaultnormal_vertex:T1,displacementmap_pars_vertex:S1,displacementmap_vertex:R1,emissivemap_fragment:A1,emissivemap_pars_fragment:C1,colorspace_fragment:P1,colorspace_pars_fragment:I1,envmap_fragment:H1,envmap_common_pars_fragment:L1,envmap_pars_fragment:D1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:q1,envmap_vertex:B1,fog_vertex:U1,fog_pars_vertex:F1,fog_fragment:O1,fog_pars_fragment:G1,gradientmap_pars_fragment:z1,lightmap_pars_fragment:V1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:W1,lights_pars_begin:X1,lights_toon_fragment:Y1,lights_toon_pars_fragment:Z1,lights_phong_fragment:$1,lights_phong_pars_fragment:K1,lights_physical_fragment:J1,lights_physical_pars_fragment:j1,lights_fragment_begin:Q1,lights_fragment_maps:ey,lights_fragment_end:ty,lightprobes_pars_fragment:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:sy,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ry,map_fragment:ay,map_pars_fragment:cy,map_particle_fragment:ly,map_particle_pars_fragment:uy,metalnessmap_fragment:hy,metalnessmap_pars_fragment:dy,morphinstance_vertex:fy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:xy,normal_fragment_begin:yy,normal_fragment_maps:Ey,normal_pars_fragment:My,normal_pars_vertex:by,normal_vertex:_y,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Sy,iridescence_pars_fragment:Ry,opaque_fragment:Ay,packing:Cy,premultiplied_alpha_fragment:Py,project_vertex:Iy,dithering_fragment:Hy,dithering_pars_fragment:Ly,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:By,shadowmap_pars_vertex:Uy,shadowmap_vertex:Fy,shadowmask_pars_fragment:Oy,skinbase_vertex:Gy,skinning_pars_vertex:zy,skinning_vertex:Vy,skinnormal_vertex:ky,specularmap_fragment:Wy,specularmap_pars_fragment:Xy,tonemapping_fragment:qy,tonemapping_pars_fragment:Yy,transmission_fragment:Zy,transmission_pars_fragment:$y,uv_pars_fragment:Ky,uv_pars_vertex:Jy,uv_vertex:jy,worldpos_vertex:Qy,background_vert:eE,background_frag:tE,backgroundCube_vert:nE,backgroundCube_frag:iE,cube_vert:sE,cube_frag:oE,depth_vert:rE,depth_frag:aE,distance_vert:cE,distance_frag:lE,equirect_vert:uE,equirect_frag:hE,linedashed_vert:dE,linedashed_frag:fE,meshbasic_vert:pE,meshbasic_frag:mE,meshlambert_vert:gE,meshlambert_frag:xE,meshmatcap_vert:yE,meshmatcap_frag:EE,meshnormal_vert:ME,meshnormal_frag:bE,meshphong_vert:_E,meshphong_frag:vE,meshphysical_vert:wE,meshphysical_frag:TE,meshtoon_vert:SE,meshtoon_frag:RE,points_vert:AE,points_frag:CE,shadow_vert:PE,shadow_frag:IE,sprite_vert:HE,sprite_frag:LE},De={common:{diffuse:{value:new $(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new $(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},yi={basic:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new $(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new $(0)},specular:{value:new $(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new $(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new $(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([De.points,De.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([De.common,De.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([De.sprite,De.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Ln([De.common,De.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Ln([De.lights,De.fog,{color:{value:new $(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};yi.physical={uniforms:Ln([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new $(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new $(0)},specularColor:{value:new $(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var zc={r:0,b:0,g:0},DE=new Ze,Pf=new lt;Pf.set(-1,0,0,0,1,0,0,0,1);function NE(n,e,t,i,s,o){let r=new $(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let E=y.backgroundBlurriness>0;b=e.get(b,E)}return b}function p(y){let b=!1,E=f(y);E===null?m(r,a):E&&E.isColor&&(m(E,1),b=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,b){let E=f(b);E&&E.isCubeTexture?(l===void 0&&(l=new N(new nn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:bs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,v,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(DE.makeRotationFromEuler(b.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pf),l.material.toneMapped=Dt.getTransfer(E.colorSpace)!==qt,(u!==E||h!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new N(new Un(2,2),new jn({name:"BackgroundMaterial",uniforms:bs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(E.colorSpace)!==qt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,h=E.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,b){y.getRGB(zc,Y0(n)),t.buffers.color.setClear(zc.r,zc.g,zc.b,b,o)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,b=1){r.set(y),a=b,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(r,a)},render:p,addToRenderList:x,dispose:g}}function BE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),o=s,r=!1;function a(C,P,A,S,I){let H=!1,D=h(C,S,A,P);o!==D&&(o=D,l(o.object)),H=f(C,S,A,I),H&&p(C,S,A,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,E(C,P,A,S),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,P,A,S){let I=S.wireframe===!0,H=i[P.id];H===void 0&&(H={},i[P.id]=H);let D=C.isInstancedMesh===!0?C.id:0,F=H[D];F===void 0&&(F={},H[D]=F);let L=F[A.id];L===void 0&&(L={},F[A.id]=L);let U=L[I];return U===void 0&&(U=d(c()),L[I]=U),U}function d(C){let P=[],A=[],S=[];for(let I=0;I<t;I++)P[I]=0,A[I]=0,S[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:S,object:C,attributes:{},index:null}}function f(C,P,A,S){let I=o.attributes,H=P.attributes,D=0,F=A.getAttributes();for(let L in F)if(F[L].location>=0){let G=I[L],q=H[L];if(q===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),G===void 0||G.attribute!==q||q&&G.data!==q.data)return!0;D++}return o.attributesNum!==D||o.index!==S}function p(C,P,A,S){let I={},H=P.attributes,D=0,F=A.getAttributes();for(let L in F)if(F[L].location>=0){let G=H[L];G===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));let q={};q.attribute=G,G&&G.data&&(q.data=G.data),I[L]=q,D++}o.attributes=I,o.attributesNum=D,o.index=S}function x(){let C=o.newAttributes;for(let P=0,A=C.length;P<A;P++)C[P]=0}function m(C){g(C,0)}function g(C,P){let A=o.newAttributes,S=o.enabledAttributes,I=o.attributeDivisors;A[C]=1,S[C]===0&&(n.enableVertexAttribArray(C),S[C]=1),I[C]!==P&&(n.vertexAttribDivisor(C,P),I[C]=P)}function y(){let C=o.newAttributes,P=o.enabledAttributes;for(let A=0,S=P.length;A<S;A++)P[A]!==C[A]&&(n.disableVertexAttribArray(A),P[A]=0)}function b(C,P,A,S,I,H,D){D===!0?n.vertexAttribIPointer(C,P,A,I,H):n.vertexAttribPointer(C,P,A,S,I,H)}function E(C,P,A,S){x();let I=S.attributes,H=A.getAttributes(),D=P.defaultAttributeValues;for(let F in H){let L=H[F];if(L.location>=0){let U=I[F];if(U===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),U!==void 0){let G=U.normalized,q=U.itemSize,J=e.get(U);if(J===void 0)continue;let K=J.buffer,te=J.type,ne=J.bytesPerElement,fe=te===n.INT||te===n.UNSIGNED_INT||U.gpuType===sc;if(U.isInterleavedBufferAttribute){let de=U.data,Be=de.isInterleavedBuffer===!0?de.stride:de.itemSize,_t=U.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let nt=0;nt<L.locationSize;nt++)g(L.location+nt,de.meshPerAttribute);C.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let nt=0;nt<L.locationSize;nt++)m(L.location+nt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let nt=0;nt<L.locationSize;nt++)b(L.location+nt,q/L.locationSize,te,G,Be*ne,(_t+q/L.locationSize*nt)*ne,fe)}else{if(U.isInstancedBufferAttribute){for(let de=0;de<L.locationSize;de++)g(L.location+de,U.meshPerAttribute);C.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let de=0;de<L.locationSize;de++)m(L.location+de);n.bindBuffer(n.ARRAY_BUFFER,K);for(let de=0;de<L.locationSize;de++)b(L.location+de,q/L.locationSize,te,G,q*ne,q/L.locationSize*de*ne,fe)}}else if(D!==void 0){let G=D[F];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(L.location,G);break;case 3:n.vertexAttrib3fv(L.location,G);break;case 4:n.vertexAttrib4fv(L.location,G);break;default:n.vertexAttrib1fv(L.location,G)}}}}y()}function _(){R();for(let C in i){let P=i[C];for(let A in P){let S=P[A];for(let I in S){let H=S[I];for(let D in H)u(H[D].object),delete H[D];delete S[I]}}delete i[C]}}function v(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let A in P){let S=P[A];for(let I in S){let H=S[I];for(let D in H)u(H[D].object),delete H[D];delete S[I]}}delete i[C.id]}function M(C){for(let P in i){let A=i[P];for(let S in A){let I=A[S];if(I[C.id]===void 0)continue;let H=I[C.id];for(let D in H)u(H[D].object),delete H[D];delete I[C.id]}}}function w(C){for(let P in i){let A=i[P],S=C.isInstancedMesh===!0?C.id:0,I=A[S];if(I!==void 0){for(let H in I){let D=I[H];for(let F in D)u(D[F].object),delete D[F];delete I[H]}delete A[S],Object.keys(A).length===0&&delete i[P]}}}function R(){T(),r=!0,o!==s&&(o=s,l(o.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function UE(n,e,t){let i;function s(c){i=c}function o(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function FE(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==di&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let w=M===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Gn&&M!==ei&&!w&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:E,maxSamples:_,samples:v}}function OE(n){let e=this,t=null,i=0,s=!1,o=!1,r=new li,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||o&&!m)o?u(null):l();else{let y=o?0:i,b=y*4,E=g.clippingState||null;c.value=E,E=u(p,d,b,f);for(let _=0;_!==b;++_)E[_]=t[_];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,E=f;b!==x;++b,E+=4)r.copy(h[b]).applyMatrix4(y,a),r.normal.toArray(m,E),m[E+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var _r=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),o=new jn({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:gs});o.uniforms.tEquirect.value=t;let r=new N(s,o),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Nn),new io(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},cf=256,GE=3,zE=20,If=256,Hf=16,VE=3,kE=new V,WE=new $,lo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new io(1,10,null),this._boxMesh=new N(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){let{size:r=256,position:a=kE}=o,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(WE));let m=new io(i,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,k0(e))}_fromTexture(e,t){e.mapping===ys||e.mapping===ro?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lf(e,!1,!1),i=Math.log2(e)-GE;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ys||e.mapping===ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=XE(),this._integrationMaterial=qE());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Hf);for(let r=0;r<=i;r++){let a=n.lodToRoughness(r,i);if(r>i-VE)o.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(If*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YE());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(o,0,i)}};function lf(n,e,t){return new _r(n,{minFilter:Ci,generateMipmaps:e,type:hi,colorSpace:Bo,depthBuffer:t})}function vr(n,e,t){return new jn({name:n,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:An,blending:gs,depthTest:!1,depthWrite:!1})}function XE(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${If}u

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
	`)}function qE(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function YE(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zE}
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
	`)}function uf(){return vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(){return vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZE(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){let f=d.mapping;if(f===tc||f===nc)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new _r(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===tc||f===nc,x=f===ys||f===ro;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new lo(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new lo(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===tc?d.mapping=ys:f===nc&&(d.mapping=ro),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function $E(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&cs("WebGLRenderer: "+i+" extension not supported."),s}}}function KE(n,e,t,i){let s={},o=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],r.unregister(p);let x=o.get(p);x&&(e.remove(x),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?Vo:zo,E=new b(Math.ceil(y/3)*6,1),_=E.array;if(x!==null){let M=x.array;g=x.version;for(let w=0,R=0;w<y;w+=3){let T=M[w+0],C=M[w+1],P=M[w+2];_[R++]=T,_[R++]=C,_[R++]=C,_[R++]=P,_[R++]=P,_[R++]=T}}else{g=m.version;for(let M=0,w=0;M<y;M+=3){let R=M+0,T=M+1,C=M+2;_[w++]=R,_[w++]=T,_[w++]=T,_[w++]=C,_[w++]=C,_[w++]=R}}E.version=g;let v=o.get(p);v&&e.remove(v),o.set(p,E)}function d(p){let x=o.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return o.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function JE(n,e,t){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,d){n.drawElements(i,d,o,h*r),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function jE(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:at("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function QE(n,e,t){let i=new WeakMap,s=new Qt;function o(r,a,c){let l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let R=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let E=a.attributes.position.count*b,_=1;E>e.maxTextureSize&&(_=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let v=new Float32Array(E*_*4*h),M=new Oo(v,E,_,h);M.type=ei,M.needsUpdate=!0;let w=b*4;for(let T=0;T<h;T++){let C=m[T],P=g[T],A=y[T],S=E*_*4*T;for(let I=0;I<C.count;I++){let H=I*w;f===!0&&(s.fromBufferAttribute(C,I),v[S+H+0]=s.x,v[S+H+1]=s.y,v[S+H+2]=s.z,v[S+H+3]=0),p===!0&&(s.fromBufferAttribute(P,I),v[S+H+4]=s.x,v[S+H+5]=s.y,v[S+H+6]=s.z,v[S+H+7]=0),x===!0&&(s.fromBufferAttribute(A,I),v[S+H+8]=s.x,v[S+H+9]=s.y,v[S+H+10]=s.z,v[S+H+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new se(E,_)},i.set(a,d),a.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function eM(n,e,t,i,s){let o=new WeakMap;function r(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(o.get(d)!==u&&(e.update(d),o.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;o.get(f)!==u&&(f.update(),o.set(f,u))}return d}function a(){o=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}var tM={[w0]:"LINEAR_TONE_MAPPING",[T0]:"REINHARD_TONE_MAPPING",[S0]:"CINEON_TONE_MAPPING",[hr]:"ACES_FILMIC_TONE_MAPPING",[A0]:"AGX_TONE_MAPPING",[C0]:"NEUTRAL_TONE_MAPPING",[R0]:"CUSTOM_TONE_MAPPING"};function nM(n,e,t,i,s,o){let r=new Wn(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new zt;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new N(u,h),f=new cr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,b=[],E=!1;this.setSize=function(_,v){r.setSize(_,v),a!==null&&a.setSize(_,v),c!==null&&c.setSize(_,v);for(let M=0;M<b.length;M++){let w=b[M];w.setSize&&w.setSize(_,v)}},this.setEffects=function(_){b=_,E=b.length>0&&b[0].isRenderPass===!0;let v=r.width,M=r.height;b.length>0&&a===null&&(a=new Wn(v,M,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(v,M,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(R=>R.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ai(v,M),o===!0&&(l.format=Pi,l.type=Es)),r.dispose(),r.depthTexture=w?l:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let R=0;R<b.length;R++){let T=b[R];T.setSize&&T.setSize(v,M),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(_,v){if(m||_.toneMapping===gi&&b.length===0)return!1;if(y=v,v!==null){let M=v.width,w=v.height;(r.width!==M||r.height!==w)&&this.setSize(M,w)}return E===!1&&_.setRenderTarget(r),g=_.toneMapping,_.toneMapping=gi,!0},this.hasRenderPass=function(){return E},this.end=function(_,v){_.toneMapping=g,m=!0;let M=r,w=a;for(let R=0;R<b.length;R++){let T=b[R];T.enabled!==!1&&(T.render(_,w,M,v),T.needsSwap!==!1&&(M=w,w=w===a?c:a))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,h.defines={},Dt.getTransfer(p)===qt&&(h.defines.SRGB_TRANSFER="");let R=tM[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(y),_.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Lf=new Bn,Df=new Ai(1,1),Nf=new Yo(1),Bf=new Oo,Uf=new Ia,Ff=new qo,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function uo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=df[s];if(o===void 0&&(o=new Float32Array(s),df[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wc(n,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function aM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),bn(t,i)}}function cM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),bn(t,i)}}function lM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),bn(t,i)}}function uM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function pM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function gM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function Xc(n){return n.version===0&&(n.compareFunction=O0,n.needsUpdate=!0),n}function yM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=Xc(Df):o=Lf,t.setTexture2D(e||o,s)}function EM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Uf,s)}function MM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Xc(Nf):o=Ff,t.setTextureCube(e||o,s)}function bM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bf,s)}function _M(n){switch(n){case 5126:return iM;case 35664:return sM;case 35665:return oM;case 35666:return rM;case 35674:return aM;case 35675:return cM;case 35676:return lM;case 5124:case 35670:return uM;case 35667:case 35671:return hM;case 35668:case 35672:return dM;case 35669:case 35673:return fM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return bM}}function vM(n,e){n.uniform1fv(this.addr,e)}function wM(n,e){let t=uo(e,this.size,2);n.uniform2fv(this.addr,t)}function TM(n,e){let t=uo(e,this.size,3);n.uniform3fv(this.addr,t)}function SM(n,e){let t=uo(e,this.size,4);n.uniform4fv(this.addr,t)}function RM(n,e){let t=uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AM(n,e){let t=uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function CM(n,e){let t=uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function PM(n,e){n.uniform1iv(this.addr,e)}function IM(n,e){n.uniform2iv(this.addr,e)}function HM(n,e){n.uniform3iv(this.addr,e)}function LM(n,e){n.uniform4iv(this.addr,e)}function DM(n,e){n.uniform1uiv(this.addr,e)}function NM(n,e){n.uniform2uiv(this.addr,e)}function BM(n,e){n.uniform3uiv(this.addr,e)}function UM(n,e){n.uniform4uiv(this.addr,e)}function FM(n,e,t){let i=this.cache,s=e.length,o=Wc(t,s);Mn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Xc(Df):r=Lf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function OM(n,e,t){let i=this.cache,s=e.length,o=Wc(t,s);Mn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Uf,o[r])}function GM(n,e,t){let i=this.cache,s=e.length,o=Wc(t,s);Mn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xc(Nf):r=Ff;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||r,o[a])}function zM(n,e,t){let i=this.cache,s=e.length,o=Wc(t,s);Mn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Bf,o[r])}function VM(n){switch(n){case 5126:return vM;case 35664:return wM;case 35665:return TM;case 35666:return SM;case 35674:return RM;case 35675:return AM;case 35676:return CM;case 5124:case 35670:return PM;case 35667:case 35671:return IM;case 35668:case 35672:return HM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return BM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return zM}}var su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_M(t.type)}},ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VM(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},nu=/(\w+)(\])?(\[|\.)?/g;function xf(n,e){n.seq.push(e),n.map[e.id]=e}function kM(n,e,t){let i=n.name,s=i.length;for(nu.lastIndex=0;;){let o=nu.exec(i),r=nu.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){xf(t,l===void 0?new su(a,n,e):new ou(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new ru(a),xf(t,h)),t=h}}}var co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),c=e.getUniformLocation(t,a.name);kM(a,c,this)}let s=[],o=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function yf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var WM=37297,XM=0;function qM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}var Ef=new lt;function YM(n){Dt._getMatrix(Ef,Dt.workingColorSpace,n);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case Uo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+qM(n.getShaderSource(e),a)}else return o}function ZM(n,e){let t=YM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $M={[w0]:"Linear",[T0]:"Reinhard",[S0]:"Cineon",[hr]:"ACESFilmic",[A0]:"AgX",[C0]:"Neutral",[R0]:"Custom"};function KM(n,e){let t=$M[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new V;function JM(){Dt.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function QM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function br(n){return n!==""}function bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(n){return n.replace(tb,nb)}function nb(n,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return au(t)}var ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(n){return n.replace(ib,sb)}function sb(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function wf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ob={[lr]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function rb(n){return ob[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ab={[ro]:"ENVMAP_MODE_REFRACTION"};function cb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ab[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lb={[ec]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function ub(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lb[n.combine]||"ENVMAP_BLENDING_NONE"}function hb(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=rb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cb(t),h=ub(t),d=jM(t),f=QM(o),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(br).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(br).join(`
`),m.length>0&&(m+=`
`)):(x=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?xt.tonemapping_pars_fragment:"",t.toneMapping!==gi?KM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,ZM("linearToOutputTexel",t.outputColorSpace),JM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),r=au(r),r=bf(r,t),r=_f(r,t),a=au(a),a=bf(a,t),a=_f(a,t),r=vf(r),a=vf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===G0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===G0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+r,b=g+m+a,E=yf(s,s.VERTEX_SHADER,y),_=yf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,E),s.attachShader(p,_),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(E)||"",A=s.getShaderInfoLog(_)||"",S=C.trim(),I=P.trim(),H=A.trim(),D=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,E,_);else{let L=Mf(s,E,"vertex"),U=Mf(s,_,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+S+`
`+L+`
`+U)}else S!==""?it("WebGLProgram: Program Info Log:",S):(I===""||H==="")&&(F=!1);F&&(T.diagnostics={runnable:D,programLog:S,vertexShader:{log:I,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(E),s.deleteShader(_),M=new co(s,p),w=eb(s,p)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,WM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=_,this}var db=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lu(e),t.set(e,i)),i}},lu=class{constructor(e){this.id=db++,this.code=e,this.usedTimes=0}};function fb(n){return n===qi||n===xr||n===yr}function pb(n,e,t,i,s,o){let r=new Go,a=new cu,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,w,R,T,C,P){let A=T.fog,S=C.geometry,I=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,D=e.get(M.envMap||I,H),F=d[M.type],L=i.precision;M.precision!==null&&(L=i.getMaxPrecision(M.precision),L!==M.precision&&it("WebGLProgram.getParameters:",M.precision,"not supported, using",L,"instead."));let U=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,G=U!==void 0?U.length:0,q=0;S.morphAttributes.position!==void 0&&(q=1),S.morphAttributes.normal!==void 0&&(q=2),S.morphAttributes.color!==void 0&&(q=3);let J,K,te,ne;if(F){let Le=yi[F];J=Le.vertexShader,K=Le.fragmentShader}else{J=M.vertexShader,K=M.fragmentShader;let Le=a.getVertexShaderStage(M),Yt=a.getFragmentShaderStage(M);a.update(M,Le,Yt),te=Le.id,ne=Yt.id}let fe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Be=C.isInstancedMesh===!0,_t=C.isBatchedMesh===!0,nt=!!M.map,vt=!!M.matcap,Rt=!!D,he=Rt&&D.isPMREMTexture===!0,ve=!!M.aoMap,Me=!!M.lightMap,Ue=!!M.bumpMap&&M.wireframe===!1,He=!!M.normalMap,mt=!!M.displacementMap,Ye=!!M.emissiveMap,At=!!M.metalnessMap,It=!!M.roughnessMap,Gt=M.anisotropy>0,Z=M.clearcoat>0,mn=M.diffuseRoughness>0,St=M.dispersion>0,$t=M.retroreflectivity>0,Ae=M.iridescence>0,un=M.sheen>0,je=M.transmission>0,ct=Gt&&!!M.anisotropyMap,z=Z&&!!M.clearcoatMap,B=Z&&!!M.clearcoatNormalMap,Q=Z&&!!M.clearcoatRoughnessMap,xe=mn&&!!M.diffuseRoughnessMap,ue=Ae&&!!M.iridescenceMap,be=Ae&&!!M.iridescenceThicknessMap,Ce=un&&!!M.sheenColorMap,re=un&&!!M.sheenRoughnessMap,ae=!!M.specularMap,we=!!M.specularColorMap,k=!!M.specularIntensityMap,ce=je&&!!M.transmissionMap,oe=je&&!!M.thicknessMap,Te=!!M.gradientMap,Ee=!!M.alphaMap,_e=M.alphaTest>0,$e=!!M.alphaHash,Mt=!!M.extensions,ye=gi;M.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ye=n.toneMapping);let Je=he?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Et={shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:K,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:L,batching:_t,batchingColor:_t&&C._colorsTexture!==null,instancing:Be,instancingColor:Be&&C.instanceColor!==null,instancingMorph:Be&&C.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:nt,matcap:vt,envMap:Rt,envMapMode:Rt&&D.mapping,envMapPMREM:he,envMapMaxLod:he?Je.length-1:null,envMapSize:he?Je[0].width:null,aoMap:ve,lightMap:Me,bumpMap:Ue,normalMap:He,displacementMap:mt,emissiveMap:Ye,normalMapObjectSpace:He&&M.normalMapType===Od,normalMapTangentSpace:He&&M.normalMapType===Er,packedNormalMap:He&&M.normalMapType===Er&&fb(M.normalMap.format),metalnessMap:At,roughnessMap:It,anisotropy:Gt,anisotropyMap:ct,clearcoat:Z,clearcoatMap:z,clearcoatNormalMap:B,clearcoatRoughnessMap:Q,diffuseRoughness:mn,diffuseRoughnessMap:xe,dispersion:St,retroreflection:$t,iridescence:Ae,iridescenceMap:ue,iridescenceThicknessMap:be,sheen:un,sheenColorMap:Ce,sheenRoughnessMap:re,specularMap:ae,specularColorMap:we,specularIntensityMap:k,transmission:je,transmissionMap:ce,thicknessMap:oe,gradientMap:Te,opaque:M.transparent===!1&&M.blending===oo&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:_e,alphaHash:$e,combine:M.combine,mapUv:nt&&f(M.map.channel),aoMapUv:ve&&f(M.aoMap.channel),lightMapUv:Me&&f(M.lightMap.channel),bumpMapUv:Ue&&f(M.bumpMap.channel),normalMapUv:He&&f(M.normalMap.channel),displacementMapUv:mt&&f(M.displacementMap.channel),emissiveMapUv:Ye&&f(M.emissiveMap.channel),metalnessMapUv:At&&f(M.metalnessMap.channel),roughnessMapUv:It&&f(M.roughnessMap.channel),anisotropyMapUv:ct&&f(M.anisotropyMap.channel),clearcoatMapUv:z&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:B&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(M.sheenRoughnessMap.channel),specularMapUv:ae&&f(M.specularMap.channel),specularColorMapUv:we&&f(M.specularColorMap.channel),specularIntensityMapUv:k&&f(M.specularIntensityMap.channel),transmissionMapUv:ce&&f(M.transmissionMap.channel),thicknessMapUv:oe&&f(M.thicknessMap.channel),alphaMapUv:Ee&&f(M.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(He||Gt),vertexNormals:!!S.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!S.attributes.uv&&(nt||Ee),fog:!!A,useFog:M.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||S.attributes.normal===void 0&&He===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:q,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:P.filter(Le=>Le.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&Dt.getTransfer(M.map.colorSpace)===qt,decodeVideoTextureEmissive:Ye&&M.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(M.emissiveMap.colorSpace)===qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===An,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Mt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&M.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function x(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)w.push(R),w.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(w,M),g(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function g(M,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){let w=d[M.type],R;if(w){let T=yi[w];R=of.clone(T.uniforms)}else R=M.uniforms;return R}function b(M,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new hb(n,w,M,s),l.push(R),u.set(w,R)),R}function E(M){if(--M.usedTimes===0){let w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function _(M){a.remove(M)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:E,releaseShaderCache:_,programs:l,dispose:v}}function mb(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sf(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=r(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function c(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let b=a(d,f,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(d,f,p,x,m,g){let y=a(d,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||gb),i.length>1&&i.sort(f||Tf),s.length>1&&s.sort(f||Tf)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:c,unshift:l,finish:h,sort:u}}function xb(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new Sf,n.set(i,[r])):s>=o.length?(r=new Sf,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function yb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new $};break;case"SpotLight":t={position:new V,direction:new V,color:new $,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new $,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new $,groundColor:new $};break;case"RectAreaLight":t={color:new $,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Eb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Mb=0;function bb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _b(n){let e=new yb,t=Eb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,o=new Ze,r=new Ze;function a(l){let u=0,h=0,d=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,b=0,E=0,_=0,v=0,M=0,w=0,R=0,T=0;l.sort(bb);for(let P=0,A=l.length;P<A;P++){let S=l[P],I=S.color,H=S.intensity,D=S.distance,F=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===qi?F=S.shadow.map.texture:F=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)u+=I.r*H,h+=I.g*H,d+=I.b*H;else if(S.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(S.sh.coefficients[L],H);T++}else if(S.isSunLight){let L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let U=S.shadow,G=t.get(S);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[p]=G,i.sunShadowMap[p]=F;let q=U.getViewportCount();for(let J=0;J<q;J++)i.sunShadowMatrix[x+J]=U.getMatrix(J),i.sunShadowCascade[x+J]=U._cascadeData[J];x+=q,p++}i.sun[f]=L,f++}else if(S.isDirectionalLight){let L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let U=S.shadow,G=t.get(S);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=S.shadow.matrix,_++}i.directional[m]=L,m++}else if(S.isSpotLight){let L=e.get(S);L.position.setFromMatrixPosition(S.matrixWorld),L.color.copy(I).multiplyScalar(H),L.distance=D,L.coneCos=Math.cos(S.angle),L.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),L.decay=S.decay,i.spot[y]=L;let U=S.shadow;if(S.map&&(i.spotLightMap[w]=S.map,w++,U.updateMatrices(S),S.castShadow&&R++),i.spotLightMatrix[y]=U.matrix,S.castShadow){let G=t.get(S);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=F,M++}y++}else if(S.isRectAreaLight){let L=e.get(S);L.color.copy(I).multiplyScalar(H),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),i.rectArea[b]=L,b++}else if(S.isPointLight){let L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),L.distance=S.distance,L.decay=S.decay,S.castShadow){let U=S.shadow,G=t.get(S);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=S.shadow.matrix,v++}i.point[g]=L,g++}else if(S.isHemisphereLight){let L=e.get(S);L.skyColor.copy(S.color).multiplyScalar(H),L.groundColor.copy(S.groundColor).multiplyScalar(H),i.hemi[E]=L,E++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==b||C.hemiLength!==E||C.numSunShadows!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==M||C.numSpotMaps!==w||C.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=b,C.hemiLength=E,C.numSunShadows=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=M,C.numSpotMaps=w,C.numLightProbes=T,i.version=Mb++)}function c(l,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let E=l[y];if(E.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(E.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(g),r.identity(),o.copy(E.matrixWorld),o.premultiply(g),r.extractRotation(o),_.halfWidth.set(E.width*.5,0,0),_.halfHeight.set(0,E.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),x++}else if(E.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(E.matrixWorld),_.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(E.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function Rf(n){let e=new _b(n),t=[],i=[],s=[];function o(h){u.camera=h,t.length=0,i.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:a}}function vb(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Rf(n),e.set(s,[a])):o>=r.length?(a=new Rf(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tb=`uniform sampler2D shadow_pass;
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
}`,Sb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Rb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Af=new Ze,Mr=new V,iu=new V;function Ab(n,e,t){let i=new zi,s=new se,o=new se,r=new Qt,a=new Ga,c=new za,l={},u=t.maxTextureSize,h={[Qn]:An,[An]:Qn,[Pt]:Pt},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:wb,fragmentShader:Tb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new zt;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new N(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let g=this.type;this.render=function(v,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===gd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(gs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let A=g!==this.type;A&&M.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(I=>I.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,I=v.length;S<I;S++){let H=v[S],D=H.shadow;if(D===void 0){it("WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let F=D.getFrameExtents();s.multiply(F),o.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/F.x),s.x=o.x*F.x,D.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/F.y),s.y=o.y*F.y,D.mapSize.y=o.y));let L=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=L,D.map===null||A===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===so){if(H.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Wn(s.x,s.y,{format:qi,type:hi,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),D.map.texture.name=H.name+".shadowMap",D.map.depthTexture=new Ai(s.x,s.y,ei),D.map.depthTexture.name=H.name+".shadowMapDepth",D.map.depthTexture.format=Ri,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Tn,D.map.depthTexture.magFilter=Tn}else H.isPointLight?(D.map=new _r(s.x),D.map.depthTexture=new Yo(s.x,ui)):(D.map=new Wn(s.x,s.y),D.map.depthTexture=new Ai(s.x,s.y,ui)),D.map.depthTexture.name=H.name+".shadowMap",D.map.depthTexture.format=Ri,this.type===lr?(D.map.depthTexture.compareFunction=L?F0:U0,D.map.depthTexture.minFilter=Nn,D.map.depthTexture.magFilter=Nn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Tn,D.map.depthTexture.magFilter=Tn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let U=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();H.isPointLight!==!0&&D.updateMatrices(H,w);let G=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let q=0;q<U;q++){let J=D.getCamera(q);if(H.isPointLight){let K=D.camera,te=D.matrix,ne=H.distance||K.far;ne!==K.far&&(K.far=ne,K.updateProjectionMatrix()),Mr.setFromMatrixPosition(H.matrixWorld),K.position.copy(Mr),iu.copy(K.position),iu.add(Sb[q]),K.up.copy(Rb[q]),K.lookAt(iu),K.updateMatrixWorld(),te.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Af.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Af,K.coordinateSystem,K.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,q),n.clear();else{q===0&&(n.setRenderTarget(D.map),n.clear());let K=D.getViewport(q);r.set(o.x*K.x,o.y*K.y,o.x*K.z,o.y*K.w),P.viewport(r)}i=D.getFrustum(q),E(M,w,J,H,G,this.type)}D.isPointLightShadow!==!0&&this.type===so&&y(D,w),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,T,C)};function y(v,M){let w=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Wn(s.x,s.y,{format:qi,type:hi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(M,null,w,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(M,null,w,f,x,null)}function b(v,M,w,R){let T=null,C=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)T=C;else if(T=w.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let P=T.uuid,A=M.uuid,S=l[P];S===void 0&&(S={},l[P]=S);let I=S[A];I===void 0&&(I=T.clone(),S[A]=I,M.addEventListener("dispose",_)),T=I}if(T.visible=M.visible,T.wireframe=M.wireframe,R===so?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:h[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=w}return T}function E(v,M,w,R,T,C){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===so)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let S=e.update(v),I=v.material;if(Array.isArray(I)){let H=S.groups;for(let D=0,F=H.length;D<F;D++){let L=H[D],U=I[L.materialIndex];if(U&&U.visible){let G=b(v,U,R,C);v.onBeforeShadow(n,v,M,w,S,G,L),n.renderBufferDirect(w,null,S,G,v,L),v.onAfterShadow(n,v,M,w,S,G,L)}}}else if(I.visible){let H=b(v,I,R,C);v.onBeforeShadow(n,v,M,w,S,H,null),n.renderBufferDirect(w,null,S,H,v,null),v.onAfterShadow(n,v,M,w,S,H,null)}}let A=v.children;for(let S=0,I=A.length;S<I;S++)E(A[S],M,w,R,T,C)}function _(v){v.target.removeEventListener("dispose",_);for(let w in l){let R=l[w],T=v.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Cb(n,e){function t(){let k=!1,ce=new Qt,oe=null,Te=new Qt(0,0,0,0);return{setMask:function(Ee){oe!==Ee&&!k&&(n.colorMask(Ee,Ee,Ee,Ee),oe=Ee)},setLocked:function(Ee){k=Ee},setClear:function(Ee,_e,$e,Mt,ye){ye===!0&&(Ee*=Mt,_e*=Mt,$e*=Mt),ce.set(Ee,_e,$e,Mt),Te.equals(ce)===!1&&(n.clearColor(Ee,_e,$e,Mt),Te.copy(ce))},reset:function(){k=!1,oe=null,Te.set(-1,0,0,0)}}}function i(){let k=!1,ce=!1,oe=null,Te=null,Ee=null;return{setReversed:function(_e){if(ce!==_e){let $e=e.get("EXT_clip_control");_e?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),ce=_e;let Mt=Ee;Ee=null,this.setClear(Mt)}},getReversed:function(){return ce},setTest:function(_e){_e?de(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(_e){oe!==_e&&!k&&(n.depthMask(_e),oe=_e)},setFunc:function(_e){if(ce&&(_e=Kd[_e]),Te!==_e){switch(_e){case Ma:n.depthFunc(n.NEVER);break;case ba:n.depthFunc(n.ALWAYS);break;case _a:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case va:n.depthFunc(n.EQUAL);break;case wa:n.depthFunc(n.GEQUAL);break;case Ta:n.depthFunc(n.GREATER);break;case Sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=_e}},setLocked:function(_e){k=_e},setClear:function(_e){Ee!==_e&&(Ee=_e,ce&&(_e=1-_e),n.clearDepth(_e))},reset:function(){k=!1,oe=null,Te=null,Ee=null,ce=!1}}}function s(){let k=!1,ce=null,oe=null,Te=null,Ee=null,_e=null,$e=null,Mt=null,ye=null;return{setTest:function(Je){k||(Je?de(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Je){ce!==Je&&!k&&(n.stencilMask(Je),ce=Je)},setFunc:function(Je,Et,Le){(oe!==Je||Te!==Et||Ee!==Le)&&(n.stencilFunc(Je,Et,Le),oe=Je,Te=Et,Ee=Le)},setOp:function(Je,Et,Le){(_e!==Je||$e!==Et||Mt!==Le)&&(n.stencilOp(Je,Et,Le),_e=Je,$e=Et,Mt=Le)},setLocked:function(Je){k=Je},setClear:function(Je){ye!==Je&&(n.clearStencil(Je),ye=Je)},reset:function(){k=!1,ce=null,oe=null,Te=null,Ee=null,_e=null,$e=null,Mt=null,ye=null}}}let o=new t,r=new i,a=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,b=null,E=null,_=null,v=null,M=null,w=new $(0,0,0),R=0,T=!1,C=null,P=null,A=null,S=null,I=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(L)[1]),D=F>=1):L.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),D=F>=2);let U=null,G={},q=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),K=new Qt().fromArray(q),te=new Qt().fromArray(J);function ne(k,ce,oe,Te){let Ee=new Uint8Array(4),_e=n.createTexture();n.bindTexture(k,_e),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<oe;$e++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ce+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return _e}let fe={};fe[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),de(n.DEPTH_TEST),r.setFunc(Zs),Ue(!1),He(E0),de(n.CULL_FACE),ve(gs);function de(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Be(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function _t(k,ce){return d[k]!==ce?(n.bindFramebuffer(k,ce),d[k]=ce,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ce),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function nt(k,ce){let oe=p,Te=!1;if(k){oe=f.get(ce),oe===void 0&&(oe=[],f.set(ce,oe));let Ee=k.textures;if(oe.length!==Ee.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,$e=Ee.length;_e<$e;_e++)oe[_e]=n.COLOR_ATTACHMENT0+_e;oe.length=Ee.length,Te=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,Te=!0);Te&&n.drawBuffers(oe)}function vt(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let Rt={[xs]:n.FUNC_ADD,[yd]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};Rt[Md]=n.MIN,Rt[bd]=n.MAX;let he={[_d]:n.ZERO,[vd]:n.ONE,[wd]:n.SRC_COLOR,[_0]:n.SRC_ALPHA,[Pd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[Sd]:n.DST_ALPHA,[Td]:n.ONE_MINUS_SRC_COLOR,[v0]:n.ONE_MINUS_SRC_ALPHA,[Cd]:n.ONE_MINUS_DST_COLOR,[Rd]:n.ONE_MINUS_DST_ALPHA,[Id]:n.CONSTANT_COLOR,[Hd]:n.ONE_MINUS_CONSTANT_COLOR,[Ld]:n.CONSTANT_ALPHA,[Dd]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(k,ce,oe,Te,Ee,_e,$e,Mt,ye,Je){if(k===gs){m===!0&&(Be(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),k!==xd){if(k!==g||Je!==T){if((y!==xs||_!==xs)&&(n.blendEquation(n.FUNC_ADD),y=xs,_=xs),Je)switch(k){case oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ur:n.blendFunc(n.ONE,n.ONE);break;case M0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case b0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:at("WebGLState: Invalid blending: ",k);break}else switch(k){case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case M0:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case b0:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",k);break}b=null,E=null,v=null,M=null,w.set(0,0,0),R=0,g=k,T=Je}return}Ee=Ee||ce,_e=_e||oe,$e=$e||Te,(ce!==y||Ee!==_)&&(n.blendEquationSeparate(Rt[ce],Rt[Ee]),y=ce,_=Ee),(oe!==b||Te!==E||_e!==v||$e!==M)&&(n.blendFuncSeparate(he[oe],he[Te],he[_e],he[$e]),b=oe,E=Te,v=_e,M=$e),(Mt.equals(w)===!1||ye!==R)&&(n.blendColor(Mt.r,Mt.g,Mt.b,ye),w.copy(Mt),R=ye),g=k,T=!1}function Me(k,ce){k.side===Pt?Be(n.CULL_FACE):de(n.CULL_FACE);let oe=k.side===An;ce&&(oe=!oe),Ue(oe),k.blending===oo&&k.transparent===!1?ve(gs):ve(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),o.setMask(k.colorWrite);let Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(k){C!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),C=k)}function He(k){k!==pd?(de(n.CULL_FACE),k!==P&&(k===E0?n.cullFace(n.BACK):k===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),P=k}function mt(k){k!==A&&(D&&n.lineWidth(k),A=k)}function Ye(k,ce,oe){k?(de(n.POLYGON_OFFSET_FILL),(S!==ce||I!==oe)&&(S=ce,I=oe,r.getReversed()&&(ce=-ce,oe=-oe),n.polygonOffset(ce,oe))):Be(n.POLYGON_OFFSET_FILL)}function At(k){k?de(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function It(k){k===void 0&&(k=n.TEXTURE0+H-1),U!==k&&(n.activeTexture(k),U=k)}function Gt(k,ce,oe){oe===void 0&&(U===null?oe=n.TEXTURE0+H-1:oe=U);let Te=G[oe];Te===void 0&&(Te={type:void 0,texture:void 0},G[oe]=Te),(Te.type!==k||Te.texture!==ce)&&(U!==oe&&(n.activeTexture(oe),U=oe),n.bindTexture(k,ce||fe[k]),Te.type=k,Te.texture=ce)}function Z(){let k=G[U];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function mn(){try{n.compressedTexImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function $t(){try{n.texSubImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function un(){try{n.compressedTexSubImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function ct(){try{n.texStorage2D(...arguments)}catch(k){at("WebGLState:",k)}}function z(){try{n.texStorage3D(...arguments)}catch(k){at("WebGLState:",k)}}function B(){try{n.texImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function Q(){try{n.texImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function xe(k){return h[k]!==void 0?h[k]:n.getParameter(k)}function ue(k,ce){h[k]!==ce&&(n.pixelStorei(k,ce),h[k]=ce)}function be(k){K.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function Ce(k){te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function re(k,ce){let oe=l.get(ce);oe===void 0&&(oe=new WeakMap,l.set(ce,oe));let Te=oe.get(k);Te===void 0&&(Te=n.getUniformBlockIndex(ce,k.name),n.uniformBlockBinding(ce,Te,Te),oe.set(k,Te))}function ae(k,ce,oe){let Ee=l.get(ce).get(k);c[Ee]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,oe),c[Ee]=oe)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},U=null,G={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,b=null,E=null,_=null,v=null,M=null,w=new $(0,0,0),R=0,T=!1,C=null,P=null,A=null,S=null,I=null,K.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:de,disable:Be,bindFramebuffer:_t,drawBuffers:nt,useProgram:vt,setBlending:ve,setMaterial:Me,setFlipSided:Ue,setCullFace:He,setLineWidth:mt,setPolygonOffset:Ye,setScissorTest:At,activeTexture:It,bindTexture:Gt,unbindTexture:Z,compressedTexImage2D:mn,compressedTexImage3D:St,texImage2D:B,texImage3D:Q,pixelStorei:ue,getParameter:xe,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:ct,texStorage3D:z,texSubImage2D:$t,texSubImage3D:Ae,compressedTexSubImage2D:un,compressedTexSubImage3D:je,scissor:be,viewport:Ce,reset:we}}function Pb(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(z=>p.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,B){return m?new OffscreenCanvas(z,B):Fo("canvas")}function y(z,B,Q){let xe=1,ue=ct(z);if((ue.width>Q||ue.height>Q)&&(xe=Q/Math.max(ue.width,ue.height)),xe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let be=Math.floor(xe*ue.width),Ce=Math.floor(xe*ue.height);d===void 0&&(d=g(be,Ce));let re=B?g(be,Ce):d;return re.width=be,re.height=Ce,re.getContext("2d").drawImage(z,0,0,be,Ce),it("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+be+"x"+Ce+")."),re}else return"data"in z&&it("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),z;return z}function b(z){return z.generateMipmaps}function E(z){n.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(z,B,Q,xe,ue,be=!1){if(z!==null){if(n[z]!==void 0)return n[z];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ce;xe&&(Ce=e.get("EXT_texture_norm16"),Ce||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=B;if(B===n.RED&&(Q===n.FLOAT&&(re=n.R32F),Q===n.HALF_FLOAT&&(re=n.R16F),Q===n.UNSIGNED_BYTE&&(re=n.R8),Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.R16_EXT),Q===n.SHORT&&Ce&&(re=Ce.R16_SNORM_EXT)),B===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.R8UI),Q===n.UNSIGNED_SHORT&&(re=n.R16UI),Q===n.UNSIGNED_INT&&(re=n.R32UI),Q===n.BYTE&&(re=n.R8I),Q===n.SHORT&&(re=n.R16I),Q===n.INT&&(re=n.R32I)),B===n.RG&&(Q===n.FLOAT&&(re=n.RG32F),Q===n.HALF_FLOAT&&(re=n.RG16F),Q===n.UNSIGNED_BYTE&&(re=n.RG8),Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RG16_EXT),Q===n.SHORT&&Ce&&(re=Ce.RG16_SNORM_EXT)),B===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RG8UI),Q===n.UNSIGNED_SHORT&&(re=n.RG16UI),Q===n.UNSIGNED_INT&&(re=n.RG32UI),Q===n.BYTE&&(re=n.RG8I),Q===n.SHORT&&(re=n.RG16I),Q===n.INT&&(re=n.RG32I)),B===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Q===n.UNSIGNED_INT&&(re=n.RGB32UI),Q===n.BYTE&&(re=n.RGB8I),Q===n.SHORT&&(re=n.RGB16I),Q===n.INT&&(re=n.RGB32I)),B===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Q===n.UNSIGNED_INT&&(re=n.RGBA32UI),Q===n.BYTE&&(re=n.RGBA8I),Q===n.SHORT&&(re=n.RGBA16I),Q===n.INT&&(re=n.RGBA32I)),B===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGB16_EXT),Q===n.SHORT&&Ce&&(re=Ce.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),B===n.RGBA){let ae=be?Uo:Dt.getTransfer(ue);Q===n.FLOAT&&(re=n.RGBA32F),Q===n.HALF_FLOAT&&(re=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(re=ae===qt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ce&&(re=Ce.RGBA16_EXT),Q===n.SHORT&&Ce&&(re=Ce.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(z,B){let Q;return z?B===null||B===ui||B===Es?Q=n.DEPTH24_STENCIL8:B===ei?Q=n.DEPTH32F_STENCIL8:B===ao&&(Q=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===ui||B===Es?Q=n.DEPTH_COMPONENT24:B===ei?Q=n.DEPTH_COMPONENT32F:B===ao&&(Q=n.DEPTH_COMPONENT16),Q}function w(z,B){return b(z)===!0||z.isFramebufferTexture&&z.minFilter!==Tn&&z.minFilter!==Nn?Math.log2(Math.max(B.width,B.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?B.mipmaps.length:1}function R(z){let B=new WeakRef(z);i.get(z).__ref=B,p.add(B),x.register(z,B,B)}function T(z){let B=i.get(z).__ref;B!==void 0&&(p.delete(B),x.unregister(B))}function C(z){A(z.target)}function P(z){S(z.target)}function A(z){z.removeEventListener("dispose",C),T(z),H(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&h.delete(z)}function S(z){z.removeEventListener("dispose",P),T(z),F(z)}function I(){for(let z of p){let B=z.deref();B!==void 0&&(B.isRenderTarget===!0?S(B):A(B))}p.clear(),h.clear()}function H(z){let B=i.get(z);if(B.__webglInit===void 0)return;let Q=z.source,xe=f.get(Q);if(xe){let ue=xe[B.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&D(z),Object.keys(xe).length===0&&f.delete(Q)}i.remove(z)}function D(z){let B=i.get(z);n.deleteTexture(B.__webglTexture);let Q=z.source,xe=f.get(Q);delete xe[B.__cacheKey],r.memory.textures--}function F(z){let B=i.get(z);B.__depthDisposeCallback&&B.__depthDisposeCallback();let Q=z.depthTexture;if(Q&&Q.renderTarget===z&&A(Q),z.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(B.__webglFramebuffer[ue]))for(let be=0;be<B.__webglFramebuffer[ue].length;be++)n.deleteFramebuffer(B.__webglFramebuffer[ue][be]);else n.deleteFramebuffer(B.__webglFramebuffer[ue]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[ue])}else{if(Array.isArray(B.__webglFramebuffer))for(let ue=0;ue<B.__webglFramebuffer.length;ue++)n.deleteFramebuffer(B.__webglFramebuffer[ue]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ue=0;ue<B.__webglColorRenderbuffer.length;ue++)B.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[ue]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let xe=z.textures;for(let ue=0,be=xe.length;ue<be;ue++){let Ce=i.get(xe[ue]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),r.memory.textures--),i.remove(xe[ue])}i.remove(z)}let L=0;function U(){L=0}function G(){return L}function q(z){L=z}function J(){let z=L;return z>=s.maxTextures&&it("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,z}function K(z){let B=[];return B.push(z.wrapS),B.push(z.wrapT),B.push(z.wrapR||0),B.push(z.magFilter),B.push(z.minFilter),B.push(z.anisotropy),B.push(z.internalFormat),B.push(z.format),B.push(z.type),B.push(z.generateMipmaps),B.push(z.mipmapsAutoUpdate),B.push(z.premultiplyAlpha),B.push(z.flipY),B.push(z.unpackAlignment),B.push(z.colorSpace),B.join()}function te(z,B){let Q=i.get(z);if(z.isVideoTexture&&un(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Q.__version!==z.version){let xe=z.image;if(xe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Q,z,B);return}}else z.isExternalTexture&&(Q.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+B)}function ne(z,B){let Q=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Q.__version!==z.version){Me(Q,z,B);return}else z.isExternalTexture&&(Q.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+B)}function fe(z,B){let Q=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Q.__version!==z.version){Me(Q,z,B);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+B)}function de(z,B){let Q=i.get(z);if(z.version>0&&Q.__version!==z.version){Ue(Q,z,B);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+B)}let Be={[On]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[Ra]:n.MIRRORED_REPEAT},_t={[Tn]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[dr]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[ic]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},nt={[zd]:n.NEVER,[O0]:n.ALWAYS,[Vd]:n.LESS,[U0]:n.LEQUAL,[kd]:n.EQUAL,[F0]:n.GEQUAL,[Wd]:n.GREATER,[Xd]:n.NOTEQUAL};function vt(z,B){if(B.type===ei&&e.has("OES_texture_float_linear")===!1&&(B.magFilter===Nn||B.magFilter===ic||B.magFilter===dr||B.magFilter===Ci||B.minFilter===Nn||B.minFilter===ic||B.minFilter===dr||B.minFilter===Ci)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,Be[B.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,Be[B.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,Be[B.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,_t[B.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,_t[B.minFilter]),B.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,nt[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===Tn||B.minFilter!==dr&&B.minFilter!==Ci||B.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||i.get(B).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy}}}function Rt(z,B){let Q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,B.addEventListener("dispose",C),R(B));let xe=B.source,ue=f.get(xe);ue===void 0&&(ue={},f.set(xe,ue));let be=K(B);if(be!==z.__cacheKey){ue[be]===void 0&&(ue[be]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Q=!0),ue[be].usedTimes++;let Ce=ue[z.__cacheKey];Ce!==void 0&&(ue[z.__cacheKey].usedTimes--,Ce.usedTimes===0&&D(B)),z.__cacheKey=be,z.__webglTexture=ue[be].texture}return Q}function he(z,B,Q){return Math.floor(Math.floor(z/Q)/B)}function ve(z,B,Q,xe){let be=z.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,B.width,B.height,Q,xe,B.data);else{be.sort((k,ce)=>k.start-ce.start);let Ce=0;for(let k=1;k<be.length;k++){let ce=be[Ce],oe=be[k],Te=ce.start+ce.count,Ee=he(oe.start,B.width,4),_e=he(ce.start,B.width,4);oe.start<=Te+1&&Ee===_e&&he(oe.start+oe.count-1,B.width,4)===Ee?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++Ce,be[Ce]=oe)}be.length=Ce+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,B.width);for(let k=0,ce=be.length;k<ce;k++){let oe=be[k],Te=Math.floor(oe.start/4),Ee=Math.ceil(oe.count/4),_e=Te%B.width,$e=Math.floor(Te/B.width),Mt=Ee,ye=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(n.TEXTURE_2D,0,_e,$e,Mt,ye,Q,xe,B.data)}z.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function Me(z,B,Q){let xe=n.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),B.isData3DTexture&&(xe=n.TEXTURE_3D);let ue=Rt(z,B),be=B.source;t.bindTexture(xe,z.__webglTexture,n.TEXTURE0+Q);let Ce=i.get(be);if(be.version!==Ce.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let ye=Dt.getPrimaries(Dt.workingColorSpace),Je=B.colorSpace===ti?null:Dt.getPrimaries(B.colorSpace),Et=B.colorSpace===ti||ye===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}t.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment);let ae=y(B.image,!1,s.maxTextureSize);ae=je(B,ae);let we=o.convert(B.format,B.colorSpace),k=o.convert(B.type),ce=v(B.internalFormat,we,k,B.normalized,B.colorSpace,B.isVideoTexture);vt(xe,B);let oe,Te=B.mipmaps,Ee=B.isVideoTexture!==!0,_e=Ce.__version===void 0||ue===!0,$e=be.dataReady,Mt=w(B,ae);if(B.isDepthTexture)ce=M(B.format===Pi,B.type),_e&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,ce,ae.width,ae.height,0,we,k,null));else if(B.isDataTexture)if(Te.length>0){Ee&&_e&&t.texStorage2D(n.TEXTURE_2D,Mt,ce,Te[0].width,Te[0].height);for(let ye=0,Je=Te.length;ye<Je;ye++)oe=Te[ye],Ee?$e&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,oe.width,oe.height,we,k,oe.data):t.texImage2D(n.TEXTURE_2D,ye,ce,oe.width,oe.height,0,we,k,oe.data);B.generateMipmaps=!1}else Ee?(_e&&t.texStorage2D(n.TEXTURE_2D,Mt,ce,ae.width,ae.height),$e&&ve(B,ae,we,k)):t.texImage2D(n.TEXTURE_2D,0,ce,ae.width,ae.height,0,we,k,ae.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){Ee&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,ce,Te[0].width,Te[0].height,ae.depth);for(let ye=0,Je=Te.length;ye<Je;ye++)if(oe=Te[ye],B.format!==di)if(we!==null)if(Ee){if($e)if(B.layerUpdates.size>0){let Et=K0(oe.width,oe.height,B.format,B.type);for(let Le of B.layerUpdates){let Yt=oe.data.subarray(Le*Et/oe.data.BYTES_PER_ELEMENT,(Le+1)*Et/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,Le,oe.width,oe.height,1,we,Yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,ae.depth,we,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,ce,oe.width,oe.height,ae.depth,0,oe.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?$e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,ae.depth,we,k,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,ce,oe.width,oe.height,ae.depth,0,we,k,oe.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{Ee&&_e&&t.texStorage2D(n.TEXTURE_2D,Mt,ce,Te[0].width,Te[0].height);for(let ye=0,Je=Te.length;ye<Je;ye++)oe=Te[ye],B.format!==di?we!==null?Ee?$e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,oe.width,oe.height,we,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,ce,oe.width,oe.height,0,oe.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?$e&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,oe.width,oe.height,we,k,oe.data):t.texImage2D(n.TEXTURE_2D,ye,ce,oe.width,oe.height,0,we,k,oe.data)}else if(B.isDataArrayTexture)if(Ee){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,ce,ae.width,ae.height,ae.depth),$e)if(B.layerUpdates.size>0){let ye=K0(ae.width,ae.height,B.format,B.type);for(let Je of B.layerUpdates){let Et=ae.data.subarray(Je*ye/ae.data.BYTES_PER_ELEMENT,(Je+1)*ye/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,ae.width,ae.height,1,we,k,Et)}B.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,k,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,we,k,ae.data);else if(B.isData3DTexture)Ee?(_e&&t.texStorage3D(n.TEXTURE_3D,Mt,ce,ae.width,ae.height,ae.depth),$e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,k,ae.data)):t.texImage3D(n.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,we,k,ae.data);else if(B.isFramebufferTexture){if(_e)if(Ee)t.texStorage2D(n.TEXTURE_2D,Mt,ce,ae.width,ae.height);else{let ye=ae.width,Je=ae.height;for(let Et=0;Et<Mt;Et++)t.texImage2D(n.TEXTURE_2D,Et,ce,ye,Je,0,we,k,null),ye>>=1,Je>>=1}}else if(B.isHTMLTexture){if("texElementImage2D"in n){let ye=n.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),ae.parentNode!==ye){ye.appendChild(ae),h.add(B),ye.onpaint=Je=>{let Et=Je.changedElements;for(let Le of h)Et.includes(Le.image)&&(Le.needsUpdate=!0)},ye.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{let Et=n.RGBA,Le=n.RGBA,Yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Et,Le,Yt,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Ee&&_e){let ye=ct(Te[0]);t.texStorage2D(n.TEXTURE_2D,Mt,ce,ye.width,ye.height)}for(let ye=0,Je=Te.length;ye<Je;ye++)oe=Te[ye],Ee?$e&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,we,k,oe):t.texImage2D(n.TEXTURE_2D,ye,ce,we,k,oe);B.generateMipmaps=!1}else if(Ee){if(_e){let ye=ct(ae);t.texStorage2D(n.TEXTURE_2D,Mt,ce,ye.width,ye.height)}$e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,k,ae)}else t.texImage2D(n.TEXTURE_2D,0,ce,we,k,ae);b(B)&&B.mipmapsAutoUpdate===!0&&E(xe),Ce.__version=be.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function Ue(z,B,Q){if(B.image.length!==6)return;let xe=Rt(z,B),ue=B.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+Q);let be=i.get(ue);if(ue.version!==be.__version||xe===!0){t.activeTexture(n.TEXTURE0+Q);let Ce=Dt.getPrimaries(Dt.workingColorSpace),re=B.colorSpace===ti?null:Dt.getPrimaries(B.colorSpace),ae=B.colorSpace===ti||Ce===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let we=B.isCompressedTexture||B.image[0].isCompressedTexture,k=B.image[0]&&B.image[0].isDataTexture,ce=[];for(let Le=0;Le<6;Le++)!we&&!k?ce[Le]=y(B.image[Le],!0,s.maxCubemapSize):ce[Le]=k?B.image[Le].image:B.image[Le],ce[Le]=je(B,ce[Le]);let oe=ce[0],Te=o.convert(B.format,B.colorSpace),Ee=o.convert(B.type),_e=v(B.internalFormat,Te,Ee,B.normalized,B.colorSpace),$e=B.isVideoTexture!==!0,Mt=be.__version===void 0||xe===!0,ye=ue.dataReady,Je=w(B,oe);vt(n.TEXTURE_CUBE_MAP,B);let Et;if(B.isDepthTexture){if(_e=M(B.format===Pi,B.type),Mt)if($e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,oe.width,oe.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,oe.width,oe.height,0,Te,Ee,null)}else if(we){$e&&Mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,_e,oe.width,oe.height);for(let Le=0;Le<6;Le++){Et=ce[Le].mipmaps;for(let Yt=0;Yt<Et.length;Yt++){let _n=Et[Yt];B.format!==di?Te!==null?$e?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,0,0,_n.width,_n.height,Te,_n.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,_e,_n.width,_n.height,0,_n.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,0,0,_n.width,_n.height,Te,Ee,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,_e,_n.width,_n.height,0,Te,Ee,_n.data)}}}else{if(Et=B.mipmaps,$e&&Mt){Et.length>0&&Je++;let Le=ct(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,_e,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(k){$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ce[Le].width,ce[Le].height,Te,Ee,ce[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,ce[Le].width,ce[Le].height,0,Te,Ee,ce[Le].data);for(let Yt=0;Yt<Et.length;Yt++){let Hi=Et[Yt].image[Le].image;$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,0,0,Hi.width,Hi.height,Te,Ee,Hi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,_e,Hi.width,Hi.height,0,Te,Ee,Hi.data)}}else{$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Te,Ee,ce[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,Te,Ee,ce[Le]);for(let Yt=0;Yt<Et.length;Yt++){let _n=Et[Yt];$e?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,0,0,Te,Ee,_n.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,_e,Te,Ee,_n.image[Le])}}}b(B)&&B.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),be.__version=ue.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function He(z,B,Q,xe,ue,be){let Ce=o.convert(Q.format,Q.colorSpace),re=o.convert(Q.type),ae=v(Q.internalFormat,Ce,re,Q.normalized,Q.colorSpace),we=i.get(B),k=i.get(Q);if(k.__renderTarget=B,!we.__hasExternalTextures){let ce=Math.max(1,B.width>>be),oe=Math.max(1,B.height>>be);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,be,ae,ce,oe,B.depth,0,Ce,re,null):t.texImage2D(ue,be,ae,ce,oe,0,Ce,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),Ae(B)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ue,k.__webglTexture,0,$t(B)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,ue,k.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(z,B,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,z),B.depthBuffer){let xe=B.depthTexture,ue=xe&&xe.isDepthTexture?xe.type:null,be=M(B.stencilBuffer,ue),Ce=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(B)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(B),be,B.width,B.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(B),be,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,be,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,z)}else{let xe=B.textures;for(let ue=0;ue<xe.length;ue++){let be=xe[ue],Ce=o.convert(be.format,be.colorSpace),re=o.convert(be.type),ae=v(be.internalFormat,Ce,re,be.normalized,be.colorSpace);Ae(B)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(B),ae,B.width,B.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(B),ae,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,ae,B.width,B.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(z,B,Q){let xe=B.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(B.depthTexture);ue.__renderTarget=B;let be=xe?B.depthTexture.image[0]:B.depthTexture.image;(!ue.__webglTexture||be.width!==B.width||be.height!==B.height)&&(be.width=B.width,be.height=B.height,B.depthTexture.needsUpdate=!0),xe?de(B.depthTexture,0):te(B.depthTexture,0);let Ce=ue.__webglTexture,re=$t(B),ae=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,we=B.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(B.depthTexture.format===Ri)Ae(B)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ae,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,we,ae,Ce,0);else if(B.depthTexture.format===Pi)Ae(B)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ae,Ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,we,ae,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(z){let B=i.get(z),Q=z.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==z.depthTexture){let xe=z.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),xe){let ue=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,xe.removeEventListener("dispose",ue)};xe.addEventListener("dispose",ue),B.__depthDisposeCallback=ue}B.__boundDepthTexture=xe}if(z.depthTexture&&!B.__autoAllocateDepthBuffer)if(Q)for(let xe=0;xe<6;xe++)Ye(B.__webglFramebuffer[xe],z,xe);else z.texture.mipmaps.length>0?Ye(B.__webglFramebuffer[0],z,0):Ye(B.__webglFramebuffer,z,0);else if(Q){B.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[xe]),B.__webglDepthbuffer[xe]===void 0)B.__webglDepthbuffer[xe]=n.createRenderbuffer(),mt(B.__webglDepthbuffer[xe],z,!1);else{let ue=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=B.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,be)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=n.createRenderbuffer(),mt(B.__webglDepthbuffer,z,!1);else{let ue=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=B.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(z,B,Q){let xe=i.get(z);B!==void 0&&He(xe.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&At(z)}function Gt(z){let B=z.texture,Q=i.get(z),xe=i.get(B);z.addEventListener("dispose",P),R(z);let ue=z.textures,be=z.isWebGLCubeRenderTarget===!0,Ce=ue.length>1;if(Ce||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=B.version,r.memory.textures++),be){Q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(B.mipmaps.length>0){Q.__webglFramebuffer[re]=[];for(let ae=0;ae<B.mipmaps.length;ae++)Q.__webglFramebuffer[re][ae]=n.createFramebuffer()}else Q.__webglFramebuffer[re]=n.createFramebuffer()}else{if(B.mipmaps.length>0){Q.__webglFramebuffer=[];for(let re=0;re<B.mipmaps.length;re++)Q.__webglFramebuffer[re]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let re=0,ae=ue.length;re<ae;re++){let we=i.get(ue[re]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),r.memory.textures++)}if(z.samples>0&&Ae(z)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let re=0;re<ue.length;re++){let ae=ue[re];Q.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[re]);let we=o.convert(ae.format,ae.colorSpace),k=o.convert(ae.type),ce=v(ae.internalFormat,we,k,ae.normalized,ae.colorSpace,z.isXRRenderTarget===!0),oe=$t(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ce,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,Q.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(Q.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),vt(n.TEXTURE_CUBE_MAP,B);for(let re=0;re<6;re++)if(B.mipmaps.length>0)for(let ae=0;ae<B.mipmaps.length;ae++)He(Q.__webglFramebuffer[re][ae],z,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else He(Q.__webglFramebuffer[re],z,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);b(B)?E(n.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let re=0,ae=ue.length;re<ae;re++){let we=ue[re],k=i.get(we),ce=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ce=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,k.__webglTexture),vt(ce,we),He(Q.__webglFramebuffer,z,we,n.COLOR_ATTACHMENT0+re,ce,0),b(we)&&E(ce)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(re=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,xe.__webglTexture),vt(re,B),B.mipmaps.length>0)for(let ae=0;ae<B.mipmaps.length;ae++)He(Q.__webglFramebuffer[ae],z,B,n.COLOR_ATTACHMENT0,re,ae);else He(Q.__webglFramebuffer,z,B,n.COLOR_ATTACHMENT0,re,0);b(B)?E(re):B.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&At(z)}function Z(z){let B=z.textures;for(let Q=0,xe=B.length;Q<xe;Q++){let ue=B[Q];if(b(ue)&&ue.mipmapsAutoUpdate===!0){let be=_(z),Ce=i.get(ue).__webglTexture;t.bindTexture(be,Ce),E(be),t.unbindTexture()}}}let mn=[];function St(z){if(z.samples>0){if(Ae(z)===!1){let B=z.textures,Q=z.width,xe=z.height,ue=n.COLOR_BUFFER_BIT,be=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(z),re=B.length>1;if(re)for(let we=0;we<B.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<B.length;we++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let k=i.get(B[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,Q,xe,0,0,Q,xe,ue,n.NEAREST),c===!0&&(mn.length=0,mn.push(n.COLOR_ATTACHMENT0+we),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&mn.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<B.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);let k=i.get(B[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let B=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[B])}}}function $t(z){return Math.min(s.maxSamples,z.samples)}function Ae(z){let B=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function un(z){let B=r.render.frame;u.get(z)!==B&&(u.set(z,B),z.update())}function je(z,B){let Q=z.colorSpace,xe=z.format,ue=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Q!==Bo&&Q!==ti&&(Dt.getTransfer(Q)===qt?(xe!==di||ue!==Gn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Q)),B}function ct(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=U,this.getTextureUnits=G,this.setTextureUnits=q,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=fe,this.setTextureCube=de,this.rebindTextures=It,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Ae,this.dispose=I}function Ib(n,e){function t(i,s=ti){let o,r=Dt.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===L0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===D0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===I0)return n.BYTE;if(i===H0)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===N0)return n.ALPHA;if(i===B0)return n.RGB;if(i===di)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===ac)return n.RED;if(i===cc)return n.RED_INTEGER;if(i===qi)return n.RG;if(i===lc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===fr||i===pr||i===mr||i===gr)if(r===qt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===fr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===fr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hc||i===dc||i===fc||i===pc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===hc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===xc||i===yc||i===Ec||i===xr||i===Mc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===mc||i===gc)return r===qt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===xc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===yc)return o.COMPRESSED_R11_EAC;if(i===Ec)return o.COMPRESSED_SIGNED_R11_EAC;if(i===xr)return o.COMPRESSED_RG11_EAC;if(i===Mc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bc||i===_c||i===vc||i===wc||i===Tc||i===Sc||i===Rc||i===Ac||i===Cc||i===Pc||i===Ic||i===Hc||i===Lc||i===Dc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===bc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return r===qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===Bc||i===Uc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Nc)return r===qt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Oc||i===yr||i===Gc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Fc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jn({vertexShader:Hb,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends mi{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new uu,g={},y=t.getContextAttributes(),b=null,E=null,_=[],v=[],M=new se,w=null,R=null,T=new Rn;T.viewport=new Qt;let C=new Rn;C.viewport=new Qt;let P=[T,C],A=new ja,S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=_[K];return te===void 0&&(te=new js,_[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=_[K];return te===void 0&&(te=new js,_[K]=te),te.getGripSpace()},this.getHand=function(K){let te=_[K];return te===void 0&&(te=new js,_[K]=te),te.getHandSpace()};function H(K){let te=v.indexOf(K.inputSource);if(te===-1)return;let ne=_[te];ne!==void 0&&(ne.update(K.inputSource,K.frame,l||r),ne.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let K=0;K<_.length;K++){let te=v[K];te!==null&&(v[K]=null,_[K].disconnect(te))}S=null,I=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(b),f=null,d=null,h=null,s=null,E=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,fe=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Pi:Ri,fe=y.stencil?Es:ui);let Be={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Wn(d.textureWidth,d.textureHeight,{format:di,type:Gn,depthTexture:new Ai(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Wn(f.framebufferWidth,f.framebufferHeight,{format:di,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(K){for(let te=0;te<K.removed.length;te++){let ne=K.removed[te],fe=v.indexOf(ne);fe>=0&&(v[fe]=null,_[fe].disconnect(ne))}for(let te=0;te<K.added.length;te++){let ne=K.added[te],fe=v.indexOf(ne);if(fe===-1){for(let Be=0;Be<_.length;Be++)if(Be>=v.length){v.push(ne),fe=Be;break}else if(v[Be]===null){v[Be]=ne,fe=Be;break}if(fe===-1)break}let de=_[fe];de&&de.connect(ne)}}function L(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let te=K.near,ne=K.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),A.near=C.near=T.near=te,A.far=C.far=T.far=ne,(S!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),S=A.near,I=A.far),A.layers.mask=K.layers.mask|6,T.layers.mask=A.layers.mask&-5,C.layers.mask=A.layers.mask&-3;let fe=K.parent,de=A.cameras;L(A,fe);for(let Be=0;Be<de.length;Be++)L(de[Be],fe);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),U(K,A,fe)};function U(K,te,ne){ne===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(ne.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ls*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(K){return g[K]};let G=null;function q(K,te){if(u=te.getViewerPose(l||r),p=te,u!==null){let ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let fe=!1;ne.length!==A.cameras.length&&(A.cameras.length=0,fe=!0);for(let nt=0;nt<ne.length;nt++){let vt=ne[nt],Rt=null;if(f!==null)Rt=f.getViewport(vt);else{let ve=h.getViewSubImage(d,vt);Rt=ve.viewport,nt===0&&(e.setRenderTargetTextures(E,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(E))}let he=P[nt];he===void 0&&(he=new Rn,he.layers.enable(nt),he.viewport=new Qt,P[nt]=he),he.matrix.fromArray(vt.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(vt.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),nt===0&&(A.matrix.copy(he.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),fe===!0&&A.cameras.push(he)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let nt=h.getDepthInformation(ne[0]);nt&&nt.isValid&&nt.texture&&m.init(nt,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let nt=0;nt<ne.length;nt++){let vt=ne[nt].camera;if(vt){let Rt=g[vt];Rt||(Rt=new Zo,g[vt]=Rt);let he=h.getCameraImage(vt);Rt.sourceTexture=he}}}}for(let ne=0;ne<_.length;ne++){let fe=v[ne],de=_[ne];fe!==null&&de!==void 0&&de.update(fe,te,l||r)}G&&G(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let J=new Cf;J.setAnimationLoop(q),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}},Db=new Ze,Of=new lt;Of.set(-1,0,0,0,1,0,0,0,1);function Nb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Y0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,b,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(m,g):g.isMeshLambertMaterial?(o(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(m,g),h(m,g)):g.isMeshPhongMaterial?(o(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(o(m,g),p(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),x(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),b=y.envMap,E=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Of),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bb(n,e,t,i){let s={},o={};function r(y,b){let E=b.program;i.uniformBlockBinding(y,E,s[y.id])}function a(y,b){let E=s[y.id];E===void 0&&(p(y),E=c(y),s[y.id]=E,y.addEventListener("dispose",m));let _=b.program;i.updateUBOMapping(y,_);let v=e.render.frame;o[y.id]!==v&&(l(y),o[y.id]=v)}function c(y){let b=n.createBuffer(),E=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,E,_),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],E=y.uniforms,_=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,M=E.length;v<M;v++){let w=E[v];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)u(w[R],v,R,_);else u(w,v,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,E,_){if(d(y,b,E,_)===!0){let v=y.__offset,M=y.value;if(Array.isArray(M)){let w=0;for(let R=0;R<M.length;R++){let T=M[R],C=x(T,!0);h(T,y.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function h(y,b,E){typeof y=="number"||typeof y=="boolean"?b[E]=y:y.isMatrix3?(b[E]=y.elements[0],b[E+1]=y.elements[1],b[E+2]=y.elements[2],b[E+3]=0,b[E+4]=y.elements[3],b[E+5]=y.elements[4],b[E+6]=y.elements[5],b[E+7]=0,b[E+8]=y.elements[6],b[E+9]=y.elements[7],b[E+10]=y.elements[8],b[E+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-E),E):y.toArray(b,E)}function d(y,b,E,_){let v=y.value,M=b+"_"+E;if(Array.isArray(v)){_[M]===void 0&&(_[M]=[]);let w=_[M],R=!1;for(let T=0;T<v.length;T++)f(v[T],w,T)===!0&&(R=!0);return R}return f(v,_,M)}function f(y,b,E){if(b[E]===void 0)return typeof y=="number"||typeof y=="boolean"?b[E]=y:ArrayBuffer.isView(y)?b[E]=y.slice():b[E]=y.clone(),!0;{let _=b[E];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return b[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function p(y){let b=y.uniforms,E=0,_=16;for(let M=0,w=b.length;M<w;M++){let R=Array.isArray(b[M])?b[M]:[b[M]];for(let T=0,C=R.length;T<C;T++){let P=R[T],A=Array.isArray(P.value)?P.value:[P.value],S=Array.isArray(b[M])||Array.isArray(P.value),I=E;for(let D=0,F=A.length;D<F;D++){let L=A[D],U=x(L,S),G=E%_,q=G%U.boundary,J=G+q;E+=q,J!==0&&_-J<U.storage&&(E+=_-J),D===0&&(I=E),E+=U.storage}let H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((E-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let v=E%_;return v>0&&(E+=_-v),y.__size=E,y.__cache={},this}function x(y,b){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):it("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(y){let b=y.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete o[b.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},o={}}return{bind:r,update:a,dispose:g}}var Ub=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function Fb(){return xi===null&&(xi=new ko(Ub,16,16,qi,hi),xi.name="DFG_LUT",xi.minFilter=Nn,xi.magFilter=Nn,xi.wrapS=pi,xi.wrapT=pi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var kc=class{constructor(e={}){let{canvas:t=Yd(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let x=f,m=new Set([uc,lc,cc]),g=new Set([Gn,ui,ao,Es,oc,rc]),y=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},_=null,v=null,M=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,P=null,A=null,S=null,I=null;this._outputColorSpace=Nt;let H=0,D=0,F=null,L=-1,U=null,G=new Qt,q=new Qt,J=null,K=new $(0),te=0,ne=t.width,fe=t.height,de=1,Be=null,_t=null,nt=new Qt(0,0,ne,fe),vt=new Qt(0,0,ne,fe),Rt=!1,he=new zi,ve=new La,Me=!1,Ue=!1,He=new Ze,mt=new V,Ye=new Qt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Gt(){return F===null?de:1}let Z=i;function mn(O,Y){return t.getContext(O,Y)}let St,$t,Ae,un,je,ct,z,B,Q,xe,ue,be,Ce,re,ae,we,k,ce,oe,Te,Ee,_e,$e;try{let O={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",Le,!1),Z===null){let Y="webgl2";if(Z=mn(Y,O),Z===null)throw mn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(O){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),at("WebGLRenderer: "+O.message),O}function Mt(){St=new $E(Z),St.init(),Ee=new Ib(Z,St),$t=new FE(Z,St,e,Ee),Ae=new Cb(Z,St),$t.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),A=Z.createFramebuffer(),S=Z.createFramebuffer(),I=Z.createFramebuffer(),un=new jE(Z),je=new mb,ct=new Pb(Z,St,Ae,je,$t,Ee,un),z=new ZE(T),B=new e1(Z),_e=new BE(Z,B),Q=new KE(Z,B,un,_e),xe=new eM(Z,Q,B,_e,un),ce=new QE(Z,$t,ct),ae=new OE(je),ue=new pb(T,z,St,$t,_e,ae),be=new Nb(T,je),Ce=new xb,re=new vb(St),k=new NE(T,z,Ae,xe,p,c),we=new Ab(T,xe,$t),$e=new Bb(Z,un,$t,Ae),oe=new UE(Z,St,un),Te=new JE(Z,St,un),un.programs=ue.programs,T.capabilities=$t,T.extensions=St,T.properties=je,T.renderLists=Ce,T.shadowMap=we,T.state=Ae,T.info=un}x!==Gn&&(R=new nM(x,t.width,t.height,a,s,o));let ye=new hu(T,Z);this.xr=ye,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let O=St.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=St.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(O){O!==void 0&&(de=O,this.setSize(ne,fe,!1))},this.getSize=function(O){return O.set(ne,fe)},this.setSize=function(O,Y,ie=!0){if(ye.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=O,fe=Y,t.width=Math.floor(O*de),t.height=Math.floor(Y*de),ie===!0&&(t.style.width=O+"px",t.style.height=Y+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,O,Y)},this.getDrawingBufferSize=function(O){return O.set(ne*de,fe*de).floor()},this.setDrawingBufferSize=function(O,Y,ie){ne=O,fe=Y,de=ie,t.width=Math.floor(O*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,O,Y)},this.setEffects=function(O){if(x===Gn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let Y=0;Y<O.length;Y++)if(O[Y].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(G)},this.getViewport=function(O){return O.copy(nt)},this.setViewport=function(O,Y,ie,j){O.isVector4?nt.set(O.x,O.y,O.z,O.w):nt.set(O,Y,ie,j),Ae.viewport(G.copy(nt).multiplyScalar(Gt()).round())},this.getScissor=function(O){return O.copy(vt)},this.setScissor=function(O,Y,ie,j){O.isVector4?vt.set(O.x,O.y,O.z,O.w):vt.set(O,Y,ie,j),Ae.scissor(q.copy(vt).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(O){Ae.setScissorTest(Rt=O)},this.setOpaqueSort=function(O){Be=O},this.setTransparentSort=function(O){_t=O},this.getClearColor=function(O){return O.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(O=!0,Y=!0,ie=!0){let j=0;if(O){let ee=!1;if(F!==null){let Pe=F.texture.format;ee=m.has(Pe)}if(ee){let Pe=F.texture.type,ze=g.has(Pe),Re=k.getClearColor(),Ne=k.getClearAlpha(),We=Re.r,ft=Re.g,Ht=Re.b;ze?(y[0]=We,y[1]=ft,y[2]=Ht,y[3]=Ne,Z.clearBufferuiv(Z.COLOR,0,y)):(b[0]=We,b[1]=ft,b[2]=Ht,b[3]=Ne,Z.clearBufferiv(Z.COLOR,0,b))}else j|=Z.COLOR_BUFFER_BIT}Y&&(j|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(j|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),P=O},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),k.dispose(),Ce.dispose(),re.dispose(),ct.dispose(),je.dispose(),z.dispose(),xe.dispose(),Q.dispose(),_e.dispose(),$e.dispose(),ue.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Sh),ye.removeEventListener("sessionend",Rh),es.stop()};function Je(O){O.preventDefault(),z0("WebGLRenderer: Context Lost."),C=!0}function Et(){z0("WebGLRenderer: Context Restored."),C=!1;let O=un.autoReset,Y=we.enabled,ie=we.autoUpdate,j=we.needsUpdate,ee=we.type;Mt(),un.autoReset=O,we.enabled=Y,we.autoUpdate=ie,we.needsUpdate=j,we.type=ee}function Le(O){at("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Yt(O){let Y=O.target;Y.removeEventListener("dispose",Yt),_n(Y)}function _n(O){Hi(O),je.remove(O)}function Hi(O){let Y=je.get(O).programs;Y!==void 0&&(Y.forEach(function(ie){ue.releaseProgram(ie)}),O.isShaderMaterial&&ue.releaseShaderCache(O))}this.renderBufferDirect=function(O,Y,ie,j,ee,Pe){Y===null&&(Y=At);let ze=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Re=Ag(O,Y,ie,j,ee);Ae.setMaterial(j,ze);let Ne=ie.index,We=1;if(j.wireframe===!0){if(Ne=Q.getWireframeAttribute(ie),Ne===void 0)return;We=2}let ft=ie.drawRange,Ht=ie.attributes.position,Ve=ft.start*We,Lt=(ft.start+ft.count)*We;Pe!==null&&(Ve=Math.max(Ve,Pe.start*We),Lt=Math.min(Lt,(Pe.start+Pe.count)*We)),Ne!==null?(Ve=Math.max(Ve,0),Lt=Math.min(Lt,Ne.count)):Ht!=null&&(Ve=Math.max(Ve,0),Lt=Math.min(Lt,Ht.count));let gn=Lt-Ve;if(gn<0||gn===1/0)return;_e.setup(ee,j,Re,ie,Ne);let jt,Kt=oe;if(Ne!==null&&(jt=B.get(Ne),Kt=Te,Kt.setIndex(jt)),ee.isMesh)j.wireframe===!0?(Ae.setLineWidth(j.wireframeLinewidth*Gt()),Kt.setMode(Z.LINES)):Kt.setMode(Z.TRIANGLES);else if(ee.isLine){let Cn=j.linewidth;Cn===void 0&&(Cn=1),Ae.setLineWidth(Cn*Gt()),ee.isLineSegments?Kt.setMode(Z.LINES):ee.isLineLoop?Kt.setMode(Z.LINE_LOOP):Kt.setMode(Z.LINE_STRIP)}else ee.isPoints?Kt.setMode(Z.POINTS):ee.isSprite&&Kt.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Kt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Cn=ee._multiDrawStarts,ke=ee._multiDrawCounts,Dn=ee._multiDrawCount,Xt=Ne?B.get(Ne).bytesPerElement:1,ts=je.get(j).currentProgram.getUniforms();for(let Pn=0;Pn<Dn;Pn++)ts.setValue(Z,"_gl_DrawID",Pn),Kt.render(Cn[Pn]/Xt,ke[Pn])}else if(ee.isInstancedMesh)Kt.renderInstances(Ve,gn,ee.count);else if(ie.isInstancedBufferGeometry){let Cn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ke=Math.min(ie.instanceCount,Cn);Kt.renderInstances(Ve,gn,ke)}else Kt.render(Ve,gn)};function Th(O,Y,ie,j){P!==null&&O.isNodeMaterial&&P.setObject(j,O),Me===!0&&ae.setState(O,ie,!1),O.transparent===!0&&O.side===Pt&&O.forceSinglePass===!1?(O.side=An,O.needsUpdate=!0,vo(O,Y,j),O.side=Qn,O.needsUpdate=!0,vo(O,Y,j),O.side=Pt):vo(O,Y,j)}this.compile=function(O,Y,ie=null){ie===null&&(ie=O),P!==null&&P.renderStart(O,Y,ie),v=re.get(ie),v.init(Y),w.push(v),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Y.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),O!==ie&&O.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Y.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),v.setupLights(),P!==null&&P.updateLights(v.state.lightsArray),Ue=this.localClippingEnabled,Me=ae.init(this.clippingPlanes,Ue),Me===!0&&ae.setGlobalState(this.clippingPlanes,Y),P!==null&&we.render(v.state.shadowsArray,ie,Y);let j=new Set;return O.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Pe=ee.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Re=Pe[ze];Th(Re,ie,Y,ee),j.add(Re)}else Th(Pe,ie,Y,ee),j.add(Pe)}),v=w.pop(),P!==null&&P.renderEnd(),j},this.compileAsync=function(O,Y,ie=null){let j=this.compile(O,Y,ie);return new Promise(ee=>{function Pe(){if(j.forEach(function(ze){let Ne=je.get(ze).currentProgram;(Ne===void 0||Ne.isReady())&&j.delete(ze)}),j.size===0){ee(O);return}setTimeout(Pe,10)}St.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Bl=null;function Sg(O){Bl&&Bl(O)}function Sh(){es.stop()}function Rh(){es.start()}let es=new Cf;es.setAnimationLoop(Sg),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(O){Bl=O,ye.setAnimationLoop(O),O===null?es.stop():es.start()},ye.addEventListener("sessionstart",Sh),ye.addEventListener("sessionend",Rh),this.render=function(O,Y){if(Y!==void 0&&Y.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(O,Y);let ie=ye.enabled===!0&&ye.isPresenting===!0,j=R!==null&&(F===null||ie)&&R.begin(T,F);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),O.isScene===!0&&O.onBeforeRender(T,O,Y,F),v=re.get(O,w.length),v.init(Y),v.state.textureUnits=ct.getTextureUnits(),w.push(v),He.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ve.setFromArrayCamera(Y):he.setFromProjectionMatrix(He,Kn,Y.reversedDepth),Ue=this.localClippingEnabled,Me=ae.init(this.clippingPlanes,Ue),_=Ce.get(O,M.length),_.init(),M.push(_),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let ze=T.xr.getDepthSensingMesh();ze!==null&&Ul(ze,Y,-1/0,T.sortObjects)}Ul(O,Y,0,T.sortObjects),_.finish(),P!==null&&P.updateLights(v.state.lightsArray),T.sortObjects===!0&&_.sort(Be,_t),It=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,It&&k.addToRenderList(_,O),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ae.beginShadows();let ee=v.state.shadowsArray;if(we.render(ee,O,Y),Me===!0&&ae.endShadows(),(j&&R.hasRenderPass())===!1){let ze=_.opaque,Re=_.transmissive;if(v.setupLights(),Y.isArrayCamera){let Ne=Y.cameras;if(Re.length>0)for(let We=0,ft=Ne.length;We<ft;We++){let Ht=Ne[We];Ch(ze,Re,O,Ht)}It&&k.render(O);for(let We=0,ft=Ne.length;We<ft;We++){let Ht=Ne[We];Ah(_,O,Ht,Ht.viewport)}}else Re.length>0&&Ch(ze,Re,O,Y),It&&k.render(O),Ah(_,O,Y)}F!==null&&D===0&&(ct.updateMultisampleRenderTarget(F),ct.updateRenderTargetMipmap(F)),j&&R.end(T),O.isScene===!0&&O.onAfterRender(T,O,Y),_e.resetDefaultState(),L=-1,U=null,w.pop(),w.length>0?(v=w[w.length-1],ct.setTextureUnits(v.state.textureUnits),Me===!0&&ae.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?_=M[M.length-1]:_=null,P!==null&&P.renderEnd()};function Ul(O,Y,ie,j){if(O.visible===!1)return;if(O.layers.test(Y.layers)){if(O.isGroup)ie=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(Y);else if(O.isLight)v.pushLight(O),O.castShadow&&v.pushShadow(O);else if(O.isSprite){let ze=Y.isArrayCamera?ve:he;if(!O.frustumCulled||O.intersectsFrustum(ze)){j&&Ye.setFromMatrixPosition(O.matrixWorld).applyMatrix4(He);let Re=xe.update(O),Ne=O.material;Ne.visible&&_.push(O,Re,Ne,ie,Ye.z,null,Y)}}else if(O.isMesh||O.isLine||O.isPoints){let ze=Y.isArrayCamera?ve:he;if(!O.frustumCulled||O.intersectsFrustum(ze)){let Re=xe.update(O),Ne=O.material;if(j&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Ye.copy(O.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ye.copy(Re.boundingSphere.center)),Ye.applyMatrix4(O.matrixWorld).applyMatrix4(He)),Array.isArray(Ne)){let We=Re.groups;for(let ft=0,Ht=We.length;ft<Ht;ft++){let Ve=We[ft],Lt=Ne[Ve.materialIndex];Lt&&Lt.visible&&_.push(O,Re,Lt,ie,Ye.z,Ve,Y)}}else Ne.visible&&_.push(O,Re,Ne,ie,Ye.z,null,Y)}}}let Pe=O.children;for(let ze=0,Re=Pe.length;ze<Re;ze++)Ul(Pe[ze],Y,ie,j)}function Ah(O,Y,ie,j){let{opaque:ee,transmissive:Pe,transparent:ze}=O;v.setupLightsView(ie),Me===!0&&ae.setGlobalState(T.clippingPlanes,ie),j&&Ae.viewport(G.copy(j)),ee.length>0&&Yr(ee,Y,ie),Pe.length>0&&Yr(Pe,Y,ie),ze.length>0&&Yr(ze,Y,ie),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ch(O,Y,ie,j){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[j.id]===void 0){let Ve=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[j.id]=new Wn(1,1,{generateMipmaps:!0,type:Ve?hi:Gn,minFilter:Ci,samples:Math.max(4,$t.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Pe=v.state.transmissionRenderTarget[j.id],ze=j.viewport||G;Pe.setSize(ze.z*T.transmissionResolutionScale,ze.w*T.transmissionResolutionScale);let Re=T.getRenderTarget(),Ne=T.getActiveCubeFace(),We=T.getActiveMipmapLevel();T.setRenderTarget(Pe),T.getClearColor(K),te=T.getClearAlpha(),te<1&&T.setClearColor(16777215,.5),T.clear(),It&&k.render(ie);let ft=T.toneMapping;T.toneMapping=gi;let Ht=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),v.setupLightsView(j),Me===!0&&ae.setGlobalState(T.clippingPlanes,j),Yr(O,ie,j),ct.updateMultisampleRenderTarget(Pe),ct.updateRenderTargetMipmap(Pe),St.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Lt=0,gn=Y.length;Lt<gn;Lt++){let jt=Y[Lt],{object:Kt,geometry:Cn,material:ke,group:Dn}=jt;if(ke.side===Pt&&Kt.layers.test(j.layers)){let Xt=ke.side;ke.side=An,ke.needsUpdate=!0,Ph(Kt,ie,j,Cn,ke,Dn),ke.side=Xt,ke.needsUpdate=!0,Ve=!0}}Ve===!0&&(ct.updateMultisampleRenderTarget(Pe),ct.updateRenderTargetMipmap(Pe))}T.setRenderTarget(Re,Ne,We),T.setClearColor(K,te),Ht!==void 0&&(j.viewport=Ht),T.toneMapping=ft}function Yr(O,Y,ie){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let ee=0,Pe=O.length;ee<Pe;ee++){let ze=O[ee],{object:Re,geometry:Ne,group:We}=ze,ft=ze.material;ft.allowOverride===!0&&j!==null&&(ft=j),Re.layers.test(ie.layers)&&Ph(Re,Y,ie,Ne,ft,We)}}function Ph(O,Y,ie,j,ee,Pe){P!==null&&ee.isNodeMaterial&&P.setObject(O,ee),O.onBeforeRender(T,Y,ie,j,ee,Pe),O.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ee.onBeforeRender(T,Y,ie,j,O,Pe),ee.transparent===!0&&ee.side===Pt&&ee.forceSinglePass===!1?(ee.side=An,ee.needsUpdate=!0,T.renderBufferDirect(ie,Y,j,ee,O,Pe),ee.side=Qn,ee.needsUpdate=!0,T.renderBufferDirect(ie,Y,j,ee,O,Pe),ee.side=Pt):T.renderBufferDirect(ie,Y,j,ee,O,Pe),O.onAfterRender(T,Y,ie,j,ee,Pe)}function Ih(O){let Y=0;for(let ie of O)ie.texture!==null&&Y++;return Y}function vo(O,Y,ie){Y.isScene!==!0&&(Y=At);let j=je.get(O),ee=v.state.lights,Pe=v.state.shadowsArray,ze=ee.state.version,Re=ue.getParameters(O,ee.state,Pe,Y,ie,v.state.lightProbeGridArray),Ne=ue.getProgramCacheKey(Re),We=j.programs;j.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?Y.environment:null,j.fog=Y.fog;let ft=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;j.envMap=z.get(O.envMap||j.environment,ft),j.envMapRotation=j.environment!==null&&O.envMap===null?Y.environmentRotation:O.envMapRotation,We===void 0&&(O.addEventListener("dispose",Yt),We=new Map,j.programs=We,j.programVariants=new Map);let Ht=We.get(Ne);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===ze)return Lh(O,Re),Ht}else Re.uniforms=ue.getUniforms(O),P!==null&&O.isNodeMaterial&&P.build(O,ie,Re),O.onBeforeCompile(Re,T),Ht=ue.acquireProgram(Re,Ne),We.set(Ne,Ht),j.uniforms=Re.uniforms;let Ve=j.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ve.clippingPlanes=ae.uniform),Lh(O,Re),j.needsLights=Pg(O),j.lightsStateVersion=ze,j.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.lightProbe.value=ee.state.probe,Ve.sunLights.value=ee.state.sun,Ve.sunLightShadows.value=ee.state.sunShadow,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ve.sunShadowCascade.value=ee.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=Ih(v.state.lightProbeGridArray),j.currentProgram=Ht,j.uniformsList=null,Ht}function Rg(O,Y,ie,j,ee){let Pe=je.get(O),ze=Pe.currentProgram.id+","+j+","+ee,Re=Pe.programVariants.get(ze);return Re===void 0?(Re=vo(O,Y,ie),Pe.programVariants.set(ze,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=j,Pe.toneMapping=ee),Re}function Hh(O){if(O.uniformsList===null){let Y=O.currentProgram.getUniforms();O.uniformsList=co.seqWithValue(Y.seq,O.uniforms)}return O.uniformsList}function Lh(O,Y){let ie=je.get(O);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Ag(O,Y,ie,j,ee){Y.isScene!==!0&&(Y=At),ct.resetTextureUnits();let Pe=Y.fog,ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Y.environment:null,Re=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Dt.workingColorSpace,Ne=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,We=z.get(j.envMap||ze,Ne),ft=j.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ht=!!ie.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!ie.morphAttributes.position,Lt=!!ie.morphAttributes.normal,gn=!!ie.morphAttributes.color,jt=gi;j.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(jt=T.toneMapping);let Kt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Cn=Kt!==void 0?Kt.length:0,ke=je.get(j),Dn=v.state.lights;if(Me===!0&&(Ue===!0||O!==U)){let rn=O===U&&j.id===L;ae.setState(j,O,rn)}let Xt=!1,ts=!1;j.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Dn.state.version||ee.isBatchedMesh&&ke.batching===!1||!ee.isBatchedMesh&&ke.batching===!0||ee.isBatchedMesh&&ke.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&ke.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&ke.instancing===!1||!ee.isInstancedMesh&&ke.instancing===!0||ee.isSkinnedMesh&&ke.skinning===!1||!ee.isSkinnedMesh&&ke.skinning===!0||ee.isInstancedMesh&&ke.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ke.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ke.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ke.instancingMorph===!1&&ee.morphTexture!==null||ke.envMap!==We||j.fog===!0&&ke.fog!==Pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==ft||ke.vertexTangents!==Ht||ke.morphTargets!==Ve||ke.morphNormals!==Lt||ke.morphColors!==gn||ke.morphTargetsCount!==Cn||ke.numLightProbeGrids!==Ih(v.state.lightProbeGridArray)?Xt=!0:(ke.outputColorSpace!==Re||ke.toneMapping!==jt)&&(ts=!0):(Xt=!0,ke.__version=j.version);let Pn=ke.currentProgram;(Xt===!0||ts===!0)&&(Pn=ts===!0?Rg(j,Y,ee,Re,jt):vo(j,Y,ee),P&&j.isNodeMaterial&&P.onUpdateProgram(j,Pn,ke));let Zr=!1,Li=!1,ns=!1,Ut=Pn.getUniforms(),Sn=ke.uniforms;if(Ae.useProgram(Pn.program)&&(Zr=!0,Li=!0,ns=!0),j.id!==L&&(L=j.id,Li=!0),Zr||U!==O){Ae.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Ut.setValue(Z,"projectionMatrix",O.projectionMatrix),Ut.setValue(Z,"viewMatrix",O.matrixWorldInverse);let vn=Ut.map.cameraPosition;vn!==void 0&&vn.setValue(Z,mt.setFromMatrixPosition(O.matrixWorld)),$t.logarithmicDepthBuffer&&Ut.setValue(Z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ut.setValue(Z,"isOrthographic",O.isOrthographicCamera===!0),U!==O&&(U=O,Li=!0,ns=!0)}if(ke.needsLights&&(Dn.state.sunShadowMap.length>0&&Ut.setValue(Z,"sunShadowMap",Dn.state.sunShadowMap,ct),Dn.state.directionalShadowMap.length>0&&Ut.setValue(Z,"directionalShadowMap",Dn.state.directionalShadowMap,ct),Dn.state.spotShadowMap.length>0&&Ut.setValue(Z,"spotShadowMap",Dn.state.spotShadowMap,ct),Dn.state.pointShadowMap.length>0&&Ut.setValue(Z,"pointShadowMap",Dn.state.pointShadowMap,ct)),ee.isSkinnedMesh){Ut.setOptional(Z,ee,"bindMatrix"),Ut.setOptional(Z,ee,"bindMatrixInverse");let rn=ee.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ut.setValue(Z,"boneTexture",rn.boneTexture,ct))}ee.isBatchedMesh&&(Ut.setOptional(Z,ee,"batchingTexture"),Ut.setValue(Z,"batchingTexture",ee._matricesTexture,ct),Ut.setOptional(Z,ee,"batchingIdTexture"),Ut.setValue(Z,"batchingIdTexture",ee._indirectTexture,ct),Ut.setOptional(Z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ut.setValue(Z,"batchingColorTexture",ee._colorsTexture,ct));let oi=ie.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ce.update(ee,ie,Pn),(Li||ke.receiveShadow!==ee.receiveShadow)&&(ke.receiveShadow=ee.receiveShadow,Ut.setValue(Z,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Y.environment!==null&&(Sn.envMapIntensity.value=Y.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=Fb()),Li){if(Ut.setValue(Z,"toneMappingExposure",T.toneMappingExposure),ke.needsLights&&Cg(Sn,ns),Pe&&j.fog===!0&&be.refreshFogUniforms(Sn,Pe),be.refreshMaterialUniforms(Sn,j,de,fe,v.state.transmissionRenderTarget[O.id]),ke.needsLights&&ke.numLightProbeGrids>0){let rn=E,vn=0;for(let Mi of v.state.lightProbeGridArray)Mi.texture!==null&&(rn.textures[vn]=Mi.texture,rn.min[vn]=Mi.boundingBox.min,rn.max[vn]=Mi.boundingBox.max,rn.resolution[vn]=Mi.resolution,vn++);for(let Mi in rn)rn[Mi].length=vn;Sn.probesSH.value=rn.textures,Sn.probesMin.value=rn.min,Sn.probesMax.value=rn.max,Sn.probesResolution.value=rn.resolution}co.upload(Z,Hh(ke),Sn,ct)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(co.upload(Z,Hh(ke),Sn,ct),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ut.setValue(Z,"center",ee.center),Ut.setValue(Z,"modelViewMatrix",ee.modelViewMatrix),Ut.setValue(Z,"normalMatrix",ee.normalMatrix),Ut.setValue(Z,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){let rn=j.uniformsGroups;for(let vn=0,Mi=rn.length;vn<Mi;vn++){let Nh=rn[vn];$e.update(Nh,Pn),$e.bind(Nh,Pn)}}return Pn}function Cg(O,Y){O.ambientLightColor.needsUpdate=Y,O.lightProbe.needsUpdate=Y,O.sunLights.needsUpdate=Y,O.sunLightShadows.needsUpdate=Y,O.directionalLights.needsUpdate=Y,O.directionalLightShadows.needsUpdate=Y,O.pointLights.needsUpdate=Y,O.pointLightShadows.needsUpdate=Y,O.spotLights.needsUpdate=Y,O.spotLightShadows.needsUpdate=Y,O.rectAreaLights.needsUpdate=Y,O.hemisphereLights.needsUpdate=Y}function Pg(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(O,Y,ie){let j=je.get(O);j.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),je.get(O.texture).__webglTexture=Y,je.get(O.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ie,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,Y){let ie=je.get(O);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(O,Y=0,ie=0){F=O,H=Y,D=ie;let j=null,ee=!1,Pe=!1;if(O){let Re=je.get(O);if(Re.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(Z.FRAMEBUFFER,Re.__webglFramebuffer),G.copy(O.viewport),q.copy(O.scissor),J=O.scissorTest,Ae.viewport(G),Ae.scissor(q),Ae.setScissorTest(J),L=-1;return}else if(Re.__webglFramebuffer===void 0)ct.setupRenderTarget(O);else if(Re.__hasExternalTextures)ct.rebindTextures(O,je.get(O.texture).__webglTexture,je.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ft=O.depthTexture;if(Re.__boundDepthTexture!==ft){if(ft!==null&&je.has(ft)&&(O.width!==ft.image.width||O.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(O)}}let Ne=O.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let We=je.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(We[Y])?j=We[Y][ie]:j=We[Y],ee=!0):O.samples>0&&ct.useMultisampledRTT(O)===!1?j=je.get(O).__webglMultisampledFramebuffer:Array.isArray(We)?j=We[ie]:j=We,G.copy(O.viewport),q.copy(O.scissor),J=O.scissorTest}else G.copy(nt).multiplyScalar(de).floor(),q.copy(vt).multiplyScalar(de).floor(),J=Rt;if(ie!==0&&(j=A),Ae.bindFramebuffer(Z.FRAMEBUFFER,j)&&Ae.drawBuffers(O,j),Ae.viewport(G),Ae.scissor(q),Ae.setScissorTest(J),ee){let Re=je.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,ie)}else if(Pe){let Re=Y;for(let Ne=0;Ne<O.textures.length;Ne++){let We=je.get(O.textures[Ne]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ne,We.__webglTexture,ie,Re)}}else if(O!==null&&ie!==0){let Re=je.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Re.__webglTexture,ie)}L=-1};function Dh(O){let Y=je.get(O);return(Y.__readFormat!==O.format||Y.__readType!==O.type)&&(Y.__readFormat=O.format,Y.__readType=O.type,Y.__formatReadable=$t.textureFormatReadable(O.format),Y.__typeReadable=$t.textureTypeReadable(O.type)),Y}this.readRenderTargetPixels=function(O,Y,ie,j,ee,Pe,ze,Re=0){if(!(O&&O.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=je.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ze!==void 0&&(Ne=Ne[ze],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Ae.bindFramebuffer(Z.FRAMEBUFFER,Ne);try{let We=O.textures[Re],ft=We.format,Ht=We.type;O.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Re);let Ve=Dh(We);if(Ve.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=O.width-j&&ie>=0&&ie<=O.height-ee&&Z.readPixels(Y,ie,j,ee,Ee.convert(ft),Ee.convert(Ht),Pe)}finally{let We=F!==null?je.get(F).__webglFramebuffer:null;Ae.bindFramebuffer(Z.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(O,Y,ie,j,ee,Pe,ze,Re=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=je.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ze!==void 0&&(Ne=Ne[ze],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(Y>=0&&Y<=O.width-j&&ie>=0&&ie<=O.height-ee){Ae.bindFramebuffer(Z.FRAMEBUFFER,Ne);let We=O.textures[Re],ft=We.format,Ht=We.type;O.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Re);let Ve=Dh(We);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Lt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Pe.byteLength,Z.STREAM_READ),Z.readPixels(Y,ie,j,ee,Ee.convert(ft),Ee.convert(Ht),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let gn=F!==null?je.get(F).__webglFramebuffer:null;Ae.bindFramebuffer(Z.FRAMEBUFFER,gn);let jt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await $d(Z,jt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Lt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Pe),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Lt),Z.deleteSync(jt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,Y=null,ie=0){let j=Math.pow(2,-ie),ee=Math.floor(O.image.width*j),Pe=Math.floor(O.image.height*j),ze=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;ct.setTexture2D(O,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ie,0,0,ze,Re,ee,Pe),Ae.unbindTexture()},this.copyTextureToTexture=function(O,Y,ie=null,j=null,ee=0,Pe=0){let ze,Re,Ne,We,ft,Ht,Ve,Lt,gn,jt=O.isCompressedTexture?O.mipmaps[Pe]:O.image;if(ie!==null)ze=ie.max.x-ie.min.x,Re=ie.max.y-ie.min.y,Ne=ie.isBox3?ie.max.z-ie.min.z:1,We=ie.min.x,ft=ie.min.y,Ht=ie.isBox3?ie.min.z:0;else{let Ut=Math.pow(2,-ee);ze=Math.floor(jt.width*Ut),Re=Math.floor(jt.height*Ut),O.isDataArrayTexture?Ne=jt.depth:O.isData3DTexture?Ne=Math.floor(jt.depth*Ut):Ne=1,We=0,ft=0,Ht=0}j!==null?(Ve=j.x,Lt=j.y,gn=j.z):(Ve=0,Lt=0,gn=0);let Kt=Ee.convert(Y.format),Cn=Ee.convert(Y.type),ke;Y.isData3DTexture?(ct.setTexture3D(Y,0),ke=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ct.setTexture2DArray(Y,0),ke=Z.TEXTURE_2D_ARRAY):(ct.setTexture2D(Y,0),ke=Z.TEXTURE_2D),Ae.activeTexture(Z.TEXTURE0),Ae.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ae.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ae.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Dn=Ae.getParameter(Z.UNPACK_ROW_LENGTH),Xt=Ae.getParameter(Z.UNPACK_IMAGE_HEIGHT),ts=Ae.getParameter(Z.UNPACK_SKIP_PIXELS),Pn=Ae.getParameter(Z.UNPACK_SKIP_ROWS),Zr=Ae.getParameter(Z.UNPACK_SKIP_IMAGES);Ae.pixelStorei(Z.UNPACK_ROW_LENGTH,jt.width),Ae.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,jt.height),Ae.pixelStorei(Z.UNPACK_SKIP_PIXELS,We),Ae.pixelStorei(Z.UNPACK_SKIP_ROWS,ft),Ae.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ht);let Li=O.isDataArrayTexture||O.isData3DTexture,ns=Y.isDataArrayTexture||Y.isData3DTexture;if(O.isDepthTexture){let Ut=je.get(O),Sn=je.get(Y),oi=je.get(Ut.__renderTarget),rn=je.get(Sn.__renderTarget);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,oi.__webglFramebuffer),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let vn=0;vn<Ne;vn++)Li&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,je.get(O).__webglTexture,ee,Ht+vn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,je.get(Y).__webglTexture,Pe,gn+vn)),Z.blitFramebuffer(We,ft,We+ze,ft+Re,Ve,Lt,Ve+ze,Lt+Re,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||O.isRenderTargetTexture||je.has(O)){let Ut=je.get(O),Sn=je.get(Y);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,S),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,I);for(let oi=0;oi<Ne;oi++)Li?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ut.__webglTexture,ee,Ht+oi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ut.__webglTexture,ee),ns?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Sn.__webglTexture,Pe,gn+oi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Sn.__webglTexture,Pe),ee!==0?Z.blitFramebuffer(We,ft,We+ze,ft+Re,Ve,Lt,Ve+ze,Lt+Re,Z.COLOR_BUFFER_BIT,Z.NEAREST):ns?Z.copyTexSubImage3D(ke,Pe,Ve,Lt,gn+oi,We,ft,ze,Re):Z.copyTexSubImage2D(ke,Pe,Ve,Lt,We,ft,ze,Re);Ae.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ns?O.isDataTexture||O.isData3DTexture?Z.texSubImage3D(ke,Pe,Ve,Lt,gn,ze,Re,Ne,Kt,Cn,jt.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(ke,Pe,Ve,Lt,gn,ze,Re,Ne,Kt,jt.data):Z.texSubImage3D(ke,Pe,Ve,Lt,gn,ze,Re,Ne,Kt,Cn,jt):O.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Pe,Ve,Lt,ze,Re,Kt,Cn,jt.data):O.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Pe,Ve,Lt,jt.width,jt.height,Kt,jt.data):Z.texSubImage2D(Z.TEXTURE_2D,Pe,Ve,Lt,ze,Re,Kt,Cn,jt);Ae.pixelStorei(Z.UNPACK_ROW_LENGTH,Dn),Ae.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Xt),Ae.pixelStorei(Z.UNPACK_SKIP_PIXELS,ts),Ae.pixelStorei(Z.UNPACK_SKIP_ROWS,Pn),Ae.pixelStorei(Z.UNPACK_SKIP_IMAGES,Zr),Pe===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Z.generateMipmap(ke),Ae.unbindTexture()},this.initRenderTarget=function(O){je.get(O).__webglFramebuffer===void 0&&ct.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ct.setTextureCube(O,0):O.isData3DTexture?ct.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ct.setTexture2DArray(O,0):ct.setTexture2D(O,0),Ae.unbindTexture()},this.resetState=function(){H=0,D=0,F=null,Ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var qc=class extends us{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new nn;e.deleteAttribute("uv");let t=new me({side:An}),i=new me,s=new ar(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new N(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new Xo(e,i,6),a=new sn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let c=new N(e,ho(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new N(e,ho(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new N(e,ho(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new N(e,ho(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new N(e,ho(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new N(e,ho(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ho(n){return new ir({color:0,emissive:16777215,emissiveIntensity:n})}function Gf(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d")]}function Vt(n=512,e=1){let[t,i]=Gf(n,n),s=i.createImageData(n,n),o=1337,r=()=>(o=o*16807%2147483647)/2147483647;for(let c=0;c<n*n;c++){let l=128+(r()-.5)*90*e;s.data[c*4]=s.data[c*4+1]=s.data[c*4+2]=l,s.data[c*4+3]=255}i.putImageData(s,0,0),i.filter="blur(0.6px)",i.drawImage(t,0,0);let a=new en(t);return a.wrapS=a.wrapT=On,a.repeat.set(3,3),a.colorSpace=ti,a}function zf(n=512){let[e,t]=Gf(n,n);t.fillStyle="#808080",t.fillRect(0,0,n,n);let i=99,s=()=>(i=i*16807%2147483647)/2147483647;for(let r=0;r<2600;r++){let a=s()*n,c=s()*n,l=2+s()*7,u=t.createRadialGradient(a,c,0,a,c,l),h=s()>.5?255:0;u.addColorStop(0,`rgba(${h},${h},${h},0.16)`),u.addColorStop(1,`rgba(${h},${h},${h},0)`),t.fillStyle=u,t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill()}let o=new en(e);return o.wrapS=o.wrapT=On,o.repeat.set(4,1),o.colorSpace=ti,o}var wr=new V;function ni(n,e,t,i,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;wr.copy(e),wr[i]=0,wr.normalize();let l=.5*r/(r+a),u=1-wr.angleTo(n)/c;return Math.sign(wr[t])===1?u*l:a/(r+a)+l+l*(1-u)}var Tr=class n extends nn{constructor(e=1,t=1,i=1,s=2,o=.1){let r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,u=new V(e,t,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new V,m=.5/r;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*o,h[g+1]=u.y*Math.sign(c.y)+l.y*o,h[g+2]=u.z*Math.sign(c.z)+l.z*o,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[y+0]=ni(x,l,"z","y",o,i),f[y+1]=1-ni(x,l,"y","z",o,t);break;case 1:x.set(-1,0,0),f[y+0]=1-ni(x,l,"z","y",o,i),f[y+1]=1-ni(x,l,"y","z",o,t);break;case 2:x.set(0,1,0),f[y+0]=1-ni(x,l,"x","z",o,e),f[y+1]=ni(x,l,"z","x",o,i);break;case 3:x.set(0,-1,0),f[y+0]=1-ni(x,l,"x","z",o,e),f[y+1]=1-ni(x,l,"z","x",o,i);break;case 4:x.set(0,0,1),f[y+0]=1-ni(x,l,"x","y",o,e),f[y+1]=1-ni(x,l,"y","x",o,t);break;case 5:x.set(0,0,-1),f[y+0]=ni(x,l,"x","y",o,e),f[y+1]=1-ni(x,l,"y","x",o,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Vf=(n,e)=>Math.sign(n)*Math.pow(Math.abs(n),e);function Ob(n,e,t,i){return new se(n*Vf(Math.cos(i),2/t),e*Vf(Math.sin(i),2/t))}function Ot(n,e,t,i,{rings:s=18,seg:o=128,flipU:r=!1}={}){let a=[],c=[],l=[];a.push(0,0,i(0,0)),c.push(.5,.5);for(let h=1;h<=s;h++){let d=h/s;for(let f=0;f<o;f++){let p=Ob(n,e,t,f/o*Math.PI*2).multiplyScalar(d);a.push(p.x,p.y,i(p.x/n,p.y/e)),c.push(r?.5-p.x/(2*n):.5+p.x/(2*n),.5+p.y/(2*e))}}for(let h=0;h<o;h++)l.push(0,1+h,1+(h+1)%o);for(let h=1;h<s;h++){let d=1+(h-1)*o,f=1+h*o;for(let p=0;p<o;p++){let x=(p+1)%o;l.push(d+p,f+p,f+x,d+p,f+x,d+x)}}let u=new zt;return u.setAttribute("position",new Qe(a,3)),u.setAttribute("uv",new Qe(c,2)),u.setIndex(l),u.computeVertexNormals(),u}var iA=Vt(),sA=zf();function kt(n=[22,28]){return new jn({transparent:!0,depthWrite:!1,blending:ur,uniforms:{uTime:{value:0},uColor:{value:new $(5941759)},uHover:{value:new se(-9,-9)},uHoverAmt:{value:0},uRipple:{value:new V(.5,.5,-10)},uSwipe:{value:new Qt(0,0,0,-10)},uEnabled:{value:1},uGrid:{value:new se(n[0],n[1])}},vertexShader:`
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
    `})}var _s={a:.33,b:.45,n:2.25,depth:.2,bevel:.075,bevelSize:.055,taper:.075},oA=_s.a+_s.bevelSize,rA=_s.b+_s.bevelSize,aA=_s.bevel,cA=_s.depth+2*_s.bevel;var vs={},Ie=(n,e)=>vs[n]||(vs[n]=e()),du=()=>Object.keys(vs);function kf(n){let e={},t=[];for(let i of n){let s=vs[i],o={};for(let[r,a]of Object.entries(s.attributes))o[r]={array:a.array,itemSize:a.itemSize,normalized:a.normalized},t.push(a.array.buffer);s.index&&t.push(s.index.array.buffer),e[i]={attrs:o,index:s.index?s.index.array:null,groups:s.groups},delete vs[i]}return{data:e,transfer:t}}function Wf(n){for(let[e,t]of Object.entries(n)){if(vs[e])continue;let i=new zt;for(let[s,o]of Object.entries(t.attrs))i.setAttribute(s,new dn(o.array,o.itemSize,o.normalized));t.index&&i.setIndex(new dn(t.index,1));for(let s of t.groups)i.addGroup(s.start,s.count,s.materialIndex);i.computeBoundingSphere(),i.computeBoundingBox(),vs[e]=i}}var cn=(n,e,t,i)=>(s,o,r)=>Math.hypot(s-n,o-e,r-t)-i,rt=(n,e,t,i,s,o)=>(r,a,c)=>{let l=(r-n)/i,u=(a-e)/s,h=(c-t)/o,d=Math.hypot(l,u,h),f=Math.hypot(l/i,u/s,h/o);return f<1e-9?-Math.min(i,s,o):d*(d-1)/f},Fe=(n,e,t,i,s,o,r)=>(a,c,l)=>{let u=a-n,h=c-e,d=l-t,f=i-n,p=s-e,x=o-t,m=Math.max(0,Math.min(1,(u*f+h*p+d*x)/(f*f+p*p+x*x)));return Math.hypot(u-f*m,h-p*m,d-x*m)-r},zn=(n,e,t,i,s,o)=>(r,a,c)=>{let l=Math.hypot(a-e,c-t)-i+o,u=Math.abs(r-n)-s+o;return Math.min(Math.max(l,u),0)+Math.hypot(Math.max(l,0),Math.max(u,0))-o},ut=(n,e,t,i,s,o,r)=>(a,c,l)=>{let u=Math.abs(a-n)-i+r,h=Math.abs(c-e)-s+r,d=Math.abs(l-t)-o+r;return Math.hypot(Math.max(u,0),Math.max(h,0),Math.max(d,0))+Math.min(Math.max(u,h,d),0)-r};function fu(n,e,t,i,s){let o=Math.abs(n)-t+s,r=Math.abs(e)-i+s;return Math.hypot(Math.max(o,0),Math.max(r,0))+Math.min(Math.max(o,r),0)-s}var tt=(n,e,t,i,s,o)=>(r,a,c)=>{let l=fu(r,c,n,e,t),u=(i+s)/2,h=(s-i)/2,d=l+o,f=Math.abs(a-u)-h+o;return Math.min(Math.max(d,f),0)+Math.hypot(Math.max(d,0),Math.max(f,0))-o};var ge=(n,e,t)=>{if(t<=0)return Math.min(n,e);let i=Math.max(t-Math.abs(n-e),0)/t;return Math.min(n,e)-i*i*t*.25},X=(n,e,t)=>-ge(-n,-e,t),fo=(n,...e)=>(t,i,s)=>e.reduce((o,r,a)=>a===0?r(t,i,s):ge(o,r(t,i,s),n),0);var Gb=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function Se(n,e,t,i,{classify:s=null,mix:o=null,uvScale:r=3}={}){let a=Math.ceil((t[0]-e[0])/i)+1,c=Math.ceil((t[1]-e[1])/i)+1,l=Math.ceil((t[2]-e[2])/i)+1,u=new Float32Array(a*c*l),h=(A,S,I)=>A+a*(S+c*I);for(let A=0;A<l;A++){let S=e[2]+A*i;for(let I=0;I<c;I++){let H=e[1]+I*i;for(let D=0;D<a;D++)u[h(D,I,A)]=n(e[0]+D*i,H,S)}}let d=new Int32Array((a-1)*(c-1)*(l-1)).fill(-1),f=(A,S,I)=>A+(a-1)*(S+(c-1)*I),p=[],x=new Float32Array(8);for(let A=0;A<l-1;A++)for(let S=0;S<c-1;S++)for(let I=0;I<a-1;I++){let H=0;for(let G=0;G<8;G++)x[G]=u[h(I+(G&1),S+(G>>1&1),A+(G>>2&1))],x[G]<0&&(H|=1<<G);if(H===0||H===255)continue;let D=0,F=0,L=0,U=0;for(let[G,q]of Gb){if(x[G]<0==x[q]<0)continue;let J=x[G]/(x[G]-x[q]);D+=(G&1)+((q&1)-(G&1))*J,F+=(G>>1&1)+((q>>1&1)-(G>>1&1))*J,L+=(G>>2&1)+((q>>2&1)-(G>>2&1))*J,U++}d[f(I,S,A)]=p.length/3,p.push(e[0]+(I+D/U)*i,e[1]+(S+F/U)*i,e[2]+(A+L/U)*i)}let m=i*.25,g=(A,S,I,H)=>{H[0]=n(A+m,S,I)-n(A-m,S,I),H[1]=n(A,S+m,I)-n(A,S-m,I),H[2]=n(A,S,I+m)-n(A,S,I-m);let D=Math.hypot(H[0],H[1],H[2])||1;H[0]/=D,H[1]/=D,H[2]/=D},y=[0,0,0],b=new Float32Array(p.length);for(let A=0;A<p.length;A+=3){for(let S=0;S<2;S++){let I=n(p[A],p[A+1],p[A+2]);g(p[A],p[A+1],p[A+2],y);let H=Math.max(-i,Math.min(i,I));p[A]-=y[0]*H,p[A+1]-=y[1]*H,p[A+2]-=y[2]*H}g(p[A],p[A+1],p[A+2],y),b[A]=y[0],b[A+1]=y[1],b[A+2]=y[2]}let E=[],_=(A,S,I)=>{let H=p[A*3],D=p[A*3+1],F=p[A*3+2],L=p[S*3]-H,U=p[S*3+1]-D,G=p[S*3+2]-F,q=p[I*3]-H,J=p[I*3+1]-D,K=p[I*3+2]-F,te=U*K-G*J,ne=G*q-L*K,fe=L*J-U*q,de=b[A*3]+b[S*3]+b[I*3],Be=b[A*3+1]+b[S*3+1]+b[I*3+1],_t=b[A*3+2]+b[S*3+2]+b[I*3+2];te*de+ne*Be+fe*_t<0?E.push(A,I,S):E.push(A,S,I)},v=(A,S,I,H)=>{A<0||S<0||I<0||H<0||(_(A,S,I),_(A,I,H))};for(let A=1;A<l-1;A++)for(let S=1;S<c-1;S++)for(let I=0;I<a-1;I++)u[h(I,S,A)]<0!=u[h(I+1,S,A)]<0&&v(d[f(I,S-1,A-1)],d[f(I,S,A-1)],d[f(I,S,A)],d[f(I,S-1,A)]);for(let A=1;A<l-1;A++)for(let S=0;S<c-1;S++)for(let I=1;I<a-1;I++)u[h(I,S,A)]<0!=u[h(I,S+1,A)]<0&&v(d[f(I-1,S,A-1)],d[f(I,S,A-1)],d[f(I,S,A)],d[f(I-1,S,A)]);for(let A=0;A<l-1;A++)for(let S=1;S<c-1;S++)for(let I=1;I<a-1;I++)u[h(I,S,A)]<0!=u[h(I,S,A+1)]<0&&v(d[f(I-1,S-1,A)],d[f(I,S-1,A)],d[f(I,S,A)],d[f(I-1,S,A)]);let M=new Float32Array(p.length/3*2);for(let A=0,S=0;A<p.length;A+=3,S+=2){let I=Math.abs(b[A]),H=Math.abs(b[A+1]),D=Math.abs(b[A+2]);I>=H&&I>=D?(M[S]=p[A+2]*r,M[S+1]=p[A+1]*r):H>=D?(M[S]=p[A]*r,M[S+1]=p[A+2]*r):(M[S]=p[A]*r,M[S+1]=p[A+1]*r)}let w=new zt;if(w.setAttribute("position",new Qe(p,3)),w.setAttribute("normal",new Qe(b,3)),w.setAttribute("uv",new Qe(M,2)),o){let A=new Float32Array(p.length/3);for(let S=0;S<p.length;S+=3)A[S/3]=o(p[S],p[S+1],p[S+2],b[S],b[S+1],b[S+2]);w.setAttribute("aMix",new Qe(A,1))}if(!s)return w.setIndex(new dn(Uint32Array.from(E),1)),w;let R=[];for(let A=0;A<E.length;A+=3){let S=E[A]*3,I=E[A+1]*3,H=E[A+2]*3,D=s((p[S]+p[I]+p[H])/3,(p[S+1]+p[I+1]+p[H+1])/3,(p[S+2]+p[I+2]+p[H+2])/3,(b[S]+b[I]+b[H])/3,(b[S+1]+b[I+1]+b[H+1])/3,(b[S+2]+b[I+2]+b[H+2])/3)||0;(R[D]||=[]).push(E[A],E[A+1],E[A+2])}let T=R.reduce((A,S)=>A+(S?S.length:0),0),C=new Uint32Array(T),P=0;return R.forEach((A,S)=>{!A||!A.length||(w.addGroup(P,A.length,S),C.set(A,P),P+=A.length)}),w.setIndex(new dn(C,1)),w}function et(n,e,t,i=1){let s=e.clone(),o=0;for(let r=0;r<200&&o<i;r++){let a=n(s.x,s.y,s.z);if(a>-1e-4&&a<1e-4)break;let c=Math.max(Math.abs(a)*.7,1e-4)*Math.sign(-a);s.addScaledVector(t,c),o+=Math.abs(c)}return s}var zb=Vt(512,.7),Yn=(n,e,t)=>new V(n,e,t),Vb=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function kb(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-liberty",t}function Wb(){let n=new pe({color:2829619,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.08});return{bud:kb(n,{color:1316120,roughness:.6,metalness:0,clearcoat:.1}),silicone:new pe({side:Pt,color:1908258,roughness:.48,sheen:.5,sheenColor:new $(7041152),sheenRoughness:.5}),nozzleMesh:new me({color:328966,roughness:.9}),case:new pe({color:1447706,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,bumpMap:zb,bumpScale:.05,sheen:.08,sheenColor:new $(5264476),sheenRoughness:.8}),inner:new pe({color:526603,roughness:.38,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.45}),dark:new me({color:197380,roughness:1}),gold:new pe({color:14264671,metalness:1,roughness:.25}),glass:new pe({color:855568,roughness:.08,clearcoat:1,transparent:!0,opacity:.85}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}var pn={top:.1,bottom:-.5,wTop:.074,wBot:.064,t:.052,rr:.03},Yc={c:Yn(-.105,.035,-.01),r:.138},Ei={a:Yn(-.15,.01,.01),b:Yn(-.215,-.02,.05),r:.056};function Xb(){let n=(r,a,c)=>{let l=Math.max(pn.bottom,Math.min(pn.top,a)),u=(l-pn.bottom)/(pn.top-pn.bottom),h=pn.wBot+(pn.wTop-pn.wBot)*u,f=Math.hypot(a-l,c)-h+pn.rr,p=Math.abs(r)-pn.t+pn.rr;return Math.min(Math.max(f,p),0)+Math.hypot(Math.max(f,0),Math.max(p,0))-pn.rr},e=cn(Yc.c.x,Yc.c.y,Yc.c.z,Yc.r),t=Fe(Ei.a.x,Ei.a.y,Ei.a.z,Ei.b.x,Ei.b.y,Ei.b.z,Ei.r),i=ut(pn.t,pn.bottom+.075,0,.012,.018,.008,.007);return{f:(r,a,c)=>{let l=ge(n(r,a,c),e(r,a,c),.07);return l=ge(l,t(r,a,c),.05),l=X(l,-i(r,a,c),.003),l},mix:r=>Vb(-.045,-.075,r)}}function qb(n,e){let t=new W,i=[new se(.03,0)];for(let r=0;r<=24;r++){let a=r/24;i.push(new se(.044+.062*Math.sin(Math.min(1,(1-a)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,a*5)),a*.12))}let s=e(new N(new ot(i,48).rotateZ(Math.PI/2),n.silicone),"tips");s.scale.set(1,1,1.12);let o=new N(new dt(.036,28).rotateY(-Math.PI/2),n.nozzleMesh);return o.position.x=-.118,t.add(s,o),t}function Yb(n,e,t){let i=Xb(),s=Ie("liberty-bud",()=>Se(i.f,[-.33,-.6,-.2],[.09,.22,.2],.0056,{mix:y=>i.mix(y)})),o=new W,r=t(new N(s,e.bud),"mics"),a=new W;a.add(qb(e,t));let c=new V().subVectors(Ei.b,Ei.a).normalize();a.position.copy(Ei.b).addScaledVector(c,.01),a.quaternion.setFromUnitVectors(Yn(-1,0,0),c);let l=a.position.x,u=new W,h=[];for(let y=0;y<=16;y++)h.push(new se(.012+y/16*.1,-.018*Math.pow(1-y/16,1.5)));u.add(t(new N(new ot(h,48).rotateZ(Math.PI/2),e.driver),"driver"));let d=t(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),e.magnet),"driver");d.position.x=.03,u.add(d),u.position.set(-.12,.03,0),u.visible=!1;let f=u.position.x,p=new N(Ot(.052,.17,4,()=>0,{rings:10,seg:64}),kt([7,26]));p.rotation.y=Math.PI/2,p.position.set(pn.t+.0015,-.06,0),p.userData.part="touch",p.userData.side=n==="R"?1:0,p.renderOrder=2;let x=new me({color:131586,roughness:1,emissive:new $(0)}),m=t(new N(new st(.006,.02,4,10),x),"mics");m.position.set(pn.t-.004,pn.bottom+.075,0);let g=t(new N(new st(.004,.024,4,10).rotateX(Math.PI/2),x),"mics");return g.position.set(0,pn.top+pn.wTop-.006,0),o.add(r,a,u,p,m,g),o.rotation.set(.1,0,-.08),o.position.y=.16,{group:o,head:r,tipGroup:a,driverGroup:u,touch:p,micMat:x,tipBase:l,drvBase:f}}var pu={hw:.6,hd:.47,r:.36,H:.9,LH:.34,rr:.24},Xf=.0105;function Zb(){let{hw:n,hd:e,r:t,H:i,LH:s,rr:o}=pu,r=i-s,a=.03,c=.005,l=tt(n,e,t,0,i,o),u=(y,b,E)=>{let _=1+.045*Math.max(0,Math.min(1,(r-b)/r))-.02*Math.max(0,(b-r)/s),v=.04*Math.max(0,Math.min(1,(b-r)/s))*Math.max(0,1-(y/n)**2-(E/e)**2*.5);return l(y/_,b,E/_)*_-v},h=tt(n-a,e-a,t-a,r-.2,i-a-.01,Math.max(.03,o-a)),d=tt(n-a,e-a,t-a,r-.035,r+.2,.012),f=[-.26,.26].map(y=>{let b=rt(y,r-.08,-.17,.16,.14,.17),E=Fe(y,r-.12,-.08,y,r-.2,.24,.085);return(_,v,M)=>ge(b(_,v,M),E(_,v,M),.05)}),p=ut(0,r-.085,e+.02,.12,.024,.06,.022),x=ut(0,.1,e+.04,.05,.016,.06,.014);return{HB:r,outer:u,base:(y,b,E)=>{let _=X(u(y,b,E),b-(r-c),.008);return _=X(_,-d(y,b,E),.01),_=X(_,-Math.min(f[0](y,b,E),f[1](y,b,E)),.025),_=X(_,-p(y,b,E),.004),_=X(_,-x(y,b,E),.003),_},lid:(y,b,E)=>X(X(u(y,b,E),r+c-b,.008),-h(y,b,E),.012)}}function $b(n,e){let t=Zb(),{hw:i,hd:s,H:o}=pu,r=t.HB,a=(y,b,E)=>t.outer(y,b,E)<-.012?1:0,c=.06,l=Ie("liberty-case",()=>Se(t.base,[-i-c,-c,-s-c],[i+c,r+.02,s+c],Xf,{classify:a})),u=Ie("liberty-lid",()=>Se(t.lid,[-i-c,r-.02,-s-c],[i+c,o+.08,s+c],Xf,{classify:a}).translate(0,-r,s)),h=new W;h.position.y=-1.02,h.add(e(new N(l,[n.case,n.inner]),"case"));let d=new W;d.position.set(0,r,-s),d.add(e(new N(u,[n.case,n.inner]),"case")),d.rotation.x=-1.9,h.add(d);for(let y of[-.26,.26])for(let b of[-.022,.022]){let E=new N(new le(.009,.009,.012,14),n.gold);E.position.set(y+b,r-.2-.085+.012,.2),h.add(E)}let f=et(t.base,Yn(0,r-.085,0),Yn(0,0,1),1).z,p=new N(new st(.018,.2,6,16).rotateZ(Math.PI/2),n.glass);p.scale.z=.4,p.position.set(0,r-.085,f+.004),p.userData.part="case",h.add(p);let x=[-.07,0,.07].map(y=>{let b=new N(new st(.008,.052,4,10).rotateZ(Math.PI/2),new gt({color:0,toneMapped:!1}));return b.scale.z=.4,b.position.set(y,r-.085,f+.001),b.userData.part="case",h.add(b),b}),m=et(t.base,Yn(0,.1,0),Yn(0,0,1),1).z,g=new N(new st(.011,.07,4,12).rotateZ(Math.PI/2),n.dark);return g.scale.z=.3,g.position.set(0,.1,m-.004),h.add(g),{caseGroup:h,lidPivot:d,leds:x,HB:r}}function Yf(){let n=Wb(),e={},t=new W;t.name="earbuds";let i=(M,w)=>{M.userData.part=w,M.castShadow=!0;let R=T=>{let C=T.clone();return T.onBeforeCompile!==Tt.prototype.onBeforeCompile&&(C.onBeforeCompile=T.onBeforeCompile,C.customProgramCacheKey=T.customProgramCacheKey),C};M.material=Array.isArray(M.material)?M.material.map(R):R(M.material);for(let T of[M.material].flat())(e[w]||=new Set).add(T);return M},{caseGroup:s,lidPivot:o,leds:r,HB:a}=$b(n,i);t.add(s);let c={};for(let M of["L","R"]){let w=M==="R"?1:-1,R=new W;R.position.set(w*.6,.12,.05);let T=new W,C=Yb(M,n,i);C.group.scale.x=w,T.add(C.group),T.rotation.y=-w*.4,R.add(T),t.add(R),c[M]={...C,sideGroup:R,mount:T}}t.position.y=.1,t.scale.setScalar(1.12);let l=new $,u={},h=0,d=0,f=1,p=1,x="off",m=new $(16777215),g=0,y=0,b=0,E=[c.L.touch,c.R.touch],_=new Set([c.L.micMat,c.R.micMat]),v={root:t,sides:c,parts:e,touchPanel:c.R.touch,touchPanels:E,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.36,.5,.44],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.25,polar:1.35,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.4,maxR:12},anchors:{touch:()=>c.R.touch.localToWorld(Yn(0,.06,0)),mics:()=>c.L.head.localToWorld(Yn(pn.t,pn.bottom+.075,0)),tips:()=>c.R.tipGroup.localToWorld(Yn(-.13,0,0)),case:()=>s.localToWorld(Yn(.42,a*.6,pu.hd)),driver:()=>c.R.driverGroup.localToWorld(Yn(0,.09,0))},setExplode(M){d=M?1:0},toggleSwivel(){p=p?0:1},setExtend(){},setLed(M,w){x=M,w&&m.set(w)},setMicGlow(M){y=M?1:0},thump(M=1){b=Math.max(b,M)},ripple(M,w,R){(R||v.touchPanel).material.uniforms.uRipple.value.set(M.x,M.y,w)},swipe(M,w,R){v.touchPanel.material.uniforms.uSwipe.value.set(M,w,0,R)},get exploded(){return h},update(M,w,R){let T=1-Math.pow(.0015,M);h+=(d-h)*T*.9;let C=qf(h);f+=(Math.max(p,C)-f)*T*.7,o.rotation.x=-1.9*qf(f);for(let I of["L","R"]){let H=c[I],D=I==="R"?1:-1,F=Math.sin(w*1.1+(D>0?0:1.7))*.03;H.sideGroup.position.set(D*(.6+.3*C),.12+.3*C+F,.05),H.tipGroup.position.x=H.tipBase-.28*C,H.driverGroup.visible=C>.02,H.driverGroup.position.x=H.drvBase-.16*C;let L=1+b*.02;H.group.scale.set(D*L,L,L)}b*=Math.pow(.02,M);for(let[I,H]of Object.entries(e)){u[I]=(u[I]||0)+((v.hover===I?1:0)-(u[I]||0))*T,l.copy(v.accent).multiplyScalar(.13*u[I]);for(let D of H)D.emissive&&!_.has(D)&&D.emissive.copy(l)}for(let I of E){let H=I.material.uniforms;H.uTime.value=w,H.uColor.value.copy(v.accent),H.uHoverAmt.value+=((v.hover==="touch"?1:0)-H.uHoverAmt.value)*T,H.uEnabled.value+=((R.touchPanel?1:.15)-H.uEnabled.value)*T}g+=(y-g)*T;let P=g*(.55+.45*Math.sin(w*5));for(let I of _)I.emissive.copy(v.accent).multiplyScalar(P*1.6+.13*(u.mics||0));let A=R.caseBattery,S=A==null||A>=4?3:A>=2?2:1;r.forEach((I,H)=>{let D=0;x==="connected"?D=H<S?.9:0:x==="pairing"?D=Math.sin(w*12)>0?1:0:x==="charging"&&(D=H<S?.4+.6*(.5+.5*Math.sin(w*2-H*.6)):0),I.material.color.copy(m).multiplyScalar(D*3)})}};return t.traverse(M=>{M.isMesh&&M.userData.part&&v.pickables.push(M)}),v.pickables.push(...E.filter(M=>!v.pickables.includes(M))),v}var qf=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var Jf=Vt(512,.7);function Kb(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new en(t);return i.colorSpace=Nt,i.anisotropy=4,i}var Zf=(n,e,t=9)=>Kb(128,(i,s)=>{i.fillStyle=n,i.fillRect(0,0,s,s),i.fillStyle=e;for(let o=0,r=t/2;r<s;r+=t*.87,o++)for(let a=(o%2?t/2:0)+t/2;a<s;a+=t)i.beginPath(),i.arc(a,r,t*.28,0,Math.PI*2),i.fill()}),jf={wfxm5:{body:{color:1052947,roughness:.16,clearcoat:1,clearcoatRoughness:.06},face:{color:1513499,roughness:.72,bump:.1},case:{color:1710878,roughness:.8,bump:.22},tip:"foam"},wfxm4:{body:{color:1316120,roughness:.58,clearcoat:.2,clearcoatRoughness:.5,bump:.08},face:{color:1052947,roughness:.45,clearcoat:.5},case:{color:1513499,roughness:.62,bump:.12},tip:"foam"},linkbuds:{body:{color:3421754,roughness:.82,bump:.2},face:{color:3421754,roughness:.82,bump:.2},case:{color:3619133,roughness:.82,bump:.22},tip:"silicone"}};function Zc(n){return new pe({color:n.color,roughness:n.roughness,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?Jf:null,bumpScale:n.bump||0,sheen:.1,sheenColor:new $(5922408),sheenRoughness:.7})}var Kc=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function Jb(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function jb(n){let e=jf[n];return{body:Zc(e.body),face:Zc(e.face),shell:Jb(Zc(e.body),e.face),case:Zc(e.case),inner:new me({color:526346,roughness:.85}),foam:new me({color:1842464,roughness:1,bumpMap:Jf,bumpScale:.9}),silicone:new pe({color:2303016,roughness:.5,sheen:.5,sheenColor:new $(7041152)}),sleeve:new me({color:2002802,roughness:.45}),copper:new pe({color:13145208,metalness:.9,roughness:.32}),roseGrille:new pe({map:Zf("#d7a894","#5a3b30",8),metalness:.7,roughness:.4}),darkGrille:new me({map:Zf("#2c2e32","#060607",7),roughness:.7}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function mu(n,e,t){let i=new W,s=t(new N(new le(.05,.06,.12,32).rotateZ(Math.PI/2),e.inner),"tips");s.position.x=-.04,i.add(s);let o=[];if(n==="foam")for(let l=0;l<=24;l++){let u=l/24,h=.072+.014*Math.sin(Math.min(1,u/.7)*Math.PI*.5),d=u<.7?1:Math.sqrt(Math.max(0,1-((u-.7)/.3)**2));o.push(new se(Math.max(.036,h*(.45+.55*d)),u*.17))}else for(let l=0;l<=24;l++){let u=l/24;o.push(new se(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let r=t(new N(new ot(o,48).rotateZ(Math.PI/2),n==="foam"?e.foam:e.silicone),"tips");r.position.x=-.06,i.add(r);let a=new N(new le(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),e.sleeve);a.position.x=n==="foam"?-.215:-.185;let c=new N(new dt(.03,24).rotateY(-Math.PI/2),e.inner);return c.position.x=a.position.x-.02,i.add(a,c),i}function gu(n,e,t,i){let s=new N(Ot(n,e,2.2,(o,r)=>t*(1-Math.min(1,o*o+r*r)),{rings:12,seg:72}),kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=i==="R"?1:0,s.renderOrder=2,s}function xu(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var hn=(n,e,t)=>new V(n,e,t),yu=.0058,Sr=(n,e)=>(n.quaternion.setFromUnitVectors(hn(0,1,0),e),n),Qb=(n,e,t,i,s=.004)=>(o,r,a)=>{let c=o-n.x,l=r-n.y,u=a-n.z,h=c*e.x+l*e.y+u*e.z,f=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-i+s;return Math.min(Math.max(f,p),0)+Math.hypot(Math.max(f,0),Math.max(p,0))-s};function e_(n){let e=hn(0,1,0).addScaledVector(n,-n.y).normalize(),t=new V().crossVectors(n,e).normalize();return{up:e,fwd:t}}function Eu(n,e,t){let i=new V().subVectors(t,e).normalize();n.position.copy(t),n.quaternion.setFromUnitVectors(hn(-1,0,0),i)}function t_(){let n=hn(.93,.1,.36).normalize(),e=.112,t=rt(0,0,0,.2,.214,.232),i=rt(-.09,.025,-.045,.15,.158,.158),s=hn(-.1,.04,-.06),o=hn(-.212,.074,-.112),r=Fe(s.x,s.y,s.z,o.x,o.y,o.z,.05),{up:a,fwd:c}=e_(n),l=n.clone().multiplyScalar(e),u=l.clone().addScaledVector(a,-.072).addScaledVector(c,.072),h=hn(.015,.212,-.03),d=Fe(h.x-.022,h.y,h.z,h.x+.022,h.y,h.z,.007);return{f:(p,x,m)=>{let g=ge(t(p,x,m),i(p,x,m),.06);return g=ge(g,r(p,x,m),.05),g=X(g,p*n.x+x*n.y+m*n.z-e,.024),g=X(g,-d(p,x,m),.004),g},n,D:e,c0:l,up:a,fwd:c,micAt:u,topMic:h,sA:s,sB:o}}function n_(n,e,t){let i=t_(),s=Ie("xm5",()=>Se(i.f,[-.3,-.24,-.29],[.17,.25,.26],yu,{mix:(x,m,g,y,b,E)=>Kc(.84,.95,y*i.n.x+b*i.n.y+E*i.n.z)*Kc(i.D-.014,i.D-.004,x*i.n.x+m*i.n.y+g*i.n.z)})),o=new W,r=t(new N(s,e.shell),"mics"),a=new W;a.quaternion.setFromUnitVectors(hn(1,0,0),i.n),a.position.copy(i.c0).addScaledVector(i.n,.0015);let c=gu(.15,.158,0,n);a.add(c);let l=e.roseGrille.clone();l.emissive=new $(0);let u=t(Sr(new N(new le(.031,.031,.006,48),l),i.n),"mics");u.position.copy(i.micAt).addScaledVector(i.n,.0018);let h=Sr(new N(new Ft(.032,.0025,8,48).rotateX(Math.PI/2),e.copper),i.n);h.position.copy(i.micAt).addScaledVector(i.n,.0018);let d=new N(new st(.0045,.04,4,12).rotateZ(Math.PI/2),e.inner);d.position.copy(i.topMic).add(hn(0,-.004,0));let f=mu("foam",e,t);Eu(f,i.sA,i.sB);let p=xu(e,t);return p.position.set(-.08,.02,-.02),o.add(r,a,u,h,d,f,p),{group:o,head:r,tipGroup:f,driverGroup:p,stemGroup:new W,touch:c,micMat:u.material,tipBase:f.position.x,drvBase:p.position.x}}function i_(){let n=zn(.02,0,0,.228,.095,.05),e=rt(-.09,-.03,.02,.15,.17,.17),t=hn(.3,.42,.86).normalize(),i=hn(0,.11,.1),s=i.clone().addScaledVector(t,.1),o=Fe(i.x,i.y,i.z,s.x,s.y,s.z,.048),r=hn(-.12,-.06,.03),a=hn(-.232,-.08,.066),c=Fe(r.x,r.y,r.z,a.x,a.y,a.z,.052),l=hn(.115,-.15,.09),u=Fe(l.x,l.y-.008,l.z-.02,l.x,l.y+.008,l.z+.02,.011);return{f:(d,f,p)=>{let x=ge(n(d,f,p),e(d,f,p),.07);return x=ge(x,X(o(d,f,p),d*t.x+f*t.y+p*t.z-(s.x*t.x+s.y*t.y+s.z*t.z),.012),.04),x=ge(x,c(d,f,p),.05),x=X(x,-u(d,f,p),.003),x},L:t,P1:s,sA:r,sB:a,pillAt:l}}function s_(n,e,t){let i=i_(),s=Ie("xm4",()=>Se(i.f,[-.31,-.26,-.26],[.16,.27,.27],yu,{mix:(x,m,g,y)=>Kc(.9,.97,y)*Kc(.095,.108,x)})),o=new W,r=t(new N(s,e.shell),"mics"),a=new N(new Ft(.2,.0028,8,160).rotateY(Math.PI/2),e.inner);a.position.x=.1135,o.add(a);let c=gu(.19,.19,0,n);c.position.x=.1165;let l=e.copper.clone();l.emissive=new $(0);let u=t(Sr(new N(new Ft(.033,.009,12,48).rotateX(Math.PI/2),l),i.L),"mics");u.position.copy(i.P1).addScaledVector(i.L,.046);let h=Sr(new N(new le(.026,.026,.004,32),e.darkGrille),i.L);h.position.copy(u.position).addScaledVector(i.L,-.002);let d=t(new N(new st(.008,.04,4,12),l),"mics");d.material=u.material,d.position.copy(i.pillAt).add(hn(-.004,0,0)),d.rotation.x=Math.atan2(.04,.016);let f=mu("foam",e,t);Eu(f,i.sA,i.sB);let p=xu(e,t);return p.position.set(-.08,0,0),o.add(r,c,u,h,d,f,p),{group:o,head:r,tipGroup:f,driverGroup:p,stemGroup:new W,touch:c,micMat:u.material,tipBase:f.position.x,drvBase:p.position.x}}function o_(){let n=hn(.04,.06,-.04),e=.19,t=cn(n.x,n.y,n.z,e),i=hn(-.07,-.075,.085),s=rt(i.x,i.y,i.z,.14,.125,.145),o=hn(-.13,-.08,.1),r=hn(-.232,-.085,.122),a=Fe(o.x,o.y,o.z,r.x,r.y,r.z,.05),c=(f,p,x)=>ge(ge(t(f,p,x),s(f,p,x),.028),a(f,p,x),.045),l=hn(.42,.05,.9).normalize(),u=et(c,i.clone(),l,.3),h=Qb(u,l,.046,.009);return{f:(f,p,x)=>X(c(f,p,x),-h(f,p,x),.005),BC:n,RB:e,G:u,gDir:l,sA:o,sB:r}}function r_(n,e,t){let i=o_(),s=Ie("linkbuds",()=>Se(i.f,[-.3,-.23,-.26],[.26,.28,.27],yu)),o=new W,r=t(new N(s,e.body),"touch"),a=hn(1,.15,-.05).normalize(),c=gu(.14,.14,i.RB-Math.sqrt(i.RB*i.RB-.14*.14),n),l=new W;l.quaternion.setFromUnitVectors(hn(1,0,0),a),l.position.copy(i.BC).addScaledVector(a,Math.sqrt(i.RB*i.RB-.14*.14)+.0015),l.add(c);let u=e.darkGrille.clone();u.emissive=new $(0);let h=t(Sr(new N(new le(.044,.044,.004,48),u),i.gDir),"mics");h.position.copy(i.G).addScaledVector(i.gDir,-.008);let d=mu("silicone",e,t);Eu(d,i.sA,i.sB);let f=xu(e,t);return f.position.set(-.1,-.08,.1),o.add(r,l,h,d,f),{group:o,head:r,tipGroup:d,driverGroup:f,stemGroup:new W,touch:c,micMat:h.material,tipBase:d.position.x,drvBase:f.position.x}}var a_={wfxm5:n_,wfxm4:s_,linkbuds:r_},$c={wfxm5:{hw:.61,hd:.31,r:.29,rr:.19,H:.66,LH:.25,dome:.025,well:[.26,.15,.17,.14],notch:!1},wfxm4:{hw:.67,hd:.36,r:.33,rr:.16,H:.62,LH:.22,dome:.05,well:[.29,.17,.18,.16],notch:!0},linkbuds:{hw:.62,hd:.3,r:.17,rr:.12,H:.74,LH:.27,dome:0,well:[.27,.16,.2,.15],notch:!0}},$f=.0105;function c_(n){let e=$c[n],{hw:t,hd:i,r:s,rr:o,H:r,LH:a,dome:c}=e,l=r-a,u=.028,h=.005,d=tt(t,i,s,0,r,o),f=(T,C,P)=>d(T,C,P)-(c?c*Math.max(0,Math.min(1,(C-l)/a))*Math.max(0,1-(T/t)**2):0),p=tt(t-u,i-u,s-u,l-.2,r-u-.01,Math.max(.02,o-u)),x=tt(t-u,i-u,s-u,l-.03,l+.2,.01),[m,g,y,b]=e.well,E=rt(-m,l-.03,0,g,y,b),_=rt(m,l-.03,0,g,y,b),v=ut(0,l*.42,-i,.048,.015,.03,.013),M=ut(0,l-h,i,.075,.011,.03,.009);return{C:e,HB:l,outer:f,base:(T,C,P)=>{let A=X(f(T,C,P),C-(l-h),.008);return A=X(A,-x(T,C,P),.008),A=X(A,-Math.min(E(T,C,P),_(T,C,P)),.02),A=X(A,-v(T,C,P),.003),e.notch&&(A=X(A,-M(T,C,P),.004)),A},lid:(T,C,P)=>X(X(f(T,C,P),l+h-C,.008),-p(T,C,P),.01)}}function l_(n,e,t){let i=c_(n),{hw:s,hd:o,H:r}=i.C,a=i.HB,c=(y,b,E)=>i.outer(y,b,E)<-.012?1:0,l=.03,u=Ie(`case-${n}`,()=>Se(i.base,[-s-l,-l,-o-l],[s+l,a+.02,o+l],$f,{classify:c})),h=Ie(`lid-${n}`,()=>Se(i.lid,[-s-l,a-.02,-o-l],[s+l,r+.08,o+l],$f,{classify:c}).translate(0,-a,o)),d=new W;d.position.y=-1;let f=t(new N(u,[e.case,e.inner]),"case"),p=t(new N(h,[e.case,e.inner]),"case");d.add(f);for(let y of[-$c[n].well[0],$c[n].well[0]])for(let b of[-.025,.025]){let E=new N(new le(.008,.008,.01,12),e.copper);E.position.set(y,a-.03-$c[n].well[2]+.012,b),d.add(E)}let x=new W;x.position.set(0,a,-o),x.add(p),x.rotation.x=-1.9,d.add(x);let m=[],g=new gt({color:0,toneMapped:!1});if(n==="wfxm4"){let y=new N(new st(.006,.12,4,12).rotateZ(Math.PI/2),g);y.position.set(0,a-.045,o+.001),d.add(y),m.push(y)}else{let y=new N(new Ct(.011,14,10),g);y.scale.z=.4,y.position.set(0,a*.6,o+.001),d.add(y),m.push(y)}for(let y of m)y.userData.part="case";return{caseGroup:d,lidPivot:x,leds:m,HB:a,D:o*2}}function Jc(n="wfxm5"){jf[n]||(n="wfxm5");let e=jb(n),t={},i=new W;i.name="sony-buds-"+n;let s=(T,C)=>{T.userData.part=C,T.castShadow=!0;let P=A=>{let S=A.clone();return A.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(S.onBeforeCompile=A.onBeforeCompile,S.customProgramCacheKey=A.customProgramCacheKey),S};T.material=Array.isArray(T.material)?T.material.map(P):P(T.material);for(let A of[T.material].flat())(t[C]||=new Set).add(A);return T},{caseGroup:o,lidPivot:r,leds:a,HB:c,D:l}=l_(n,e,s);i.add(o);let u={};for(let T of["L","R"]){let C=T==="R"?1:-1,P=new W;P.position.set(C*.62,.12,.05);let A=new W,S=a_[n](T,e,s);S.group.scale.x=C,A.add(S.group),A.rotation.y=-C*.35,P.add(A),i.add(P),u[T]={...S,sideGroup:P,mount:A}}i.position.y=.1,i.scale.setScalar(1.15);let h=new $,d={},f=0,p=0,x=1,m=1,g="off",y=new $(16777215),b=0,E=0,_=0,v=(T,C,P)=>new V(T,C,P),M=[u.L.touch,u.R.touch],w=new Set([u.L.micMat,u.R.micMat]),R={root:i,sides:u,parts:t,touchPanel:u.R.touch,touchPanels:M,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>u.R.touch.localToWorld(v(0,.06,0)),mics:()=>u.L.head.localToWorld(v(.12,.2,0)),tips:()=>u.R.tipGroup.localToWorld(v(-.22,0,0)),case:()=>o.localToWorld(v(.42,c*.6,l/2)),driver:()=>u.R.driverGroup.localToWorld(v(0,.09,0))},setExplode(T){p=T?1:0},toggleSwivel(){m=m?0:1},setExtend(){},setLed(T,C){g=T,C&&y.set(C)},setMicGlow(T){E=T?1:0},thump(T=1){_=Math.max(_,T)},ripple(T,C,P){(P||R.touchPanel).material.uniforms.uRipple.value.set(T.x,T.y,C)},swipe(T,C,P){R.touchPanel.material.uniforms.uSwipe.value.set(T,C,0,P)},get exploded(){return f},update(T,C,P){let A=1-Math.pow(.0015,T);f+=(p-f)*A*.9;let S=Kf(f);x+=(Math.max(m,S)-x)*A*.7,r.rotation.x=-1.9*Kf(x);for(let H of["L","R"]){let D=u[H],F=H==="R"?1:-1,L=Math.sin(C*1.1+(F>0?0:1.7))*.03;D.sideGroup.position.set(F*(.62+.3*S),.12+.3*S+L,.05),D.tipGroup.position.x=D.tipBase-.3*S,D.driverGroup.visible=S>.02,D.driverGroup.position.x=D.drvBase-.16*S;let U=1+_*.02;D.group.scale.set(F*U,U,U)}_*=Math.pow(.02,T);for(let[H,D]of Object.entries(t)){d[H]=(d[H]||0)+((R.hover===H?1:0)-(d[H]||0))*A,h.copy(R.accent).multiplyScalar(.13*d[H]);for(let F of D)F.emissive&&!w.has(F)&&F.emissive.copy(h)}for(let H of M){let D=H.material.uniforms;D.uTime.value=C,D.uColor.value.copy(R.accent),D.uHoverAmt.value+=((R.hover==="touch"?1:0)-D.uHoverAmt.value)*A,D.uEnabled.value+=((P.touchPanel?1:.15)-D.uEnabled.value)*A}b+=(E-b)*A;let I=b*(.55+.45*Math.sin(C*5));for(let H of w)H.emissive.copy(R.accent).multiplyScalar(I*1.2+.13*(d.mics||0));a.forEach(H=>{let D=0;g==="connected"?D=.9:g==="pairing"?D=Math.sin(C*12)>0?1:0:g==="charging"&&(D=.4+.6*(.5+.5*Math.sin(C*2))),H.material.color.copy(y).multiplyScalar(D*3)})}};return i.traverse(T=>{T.isMesh&&T.userData.part&&R.pickables.push(T)}),R.pickables.push(...M.filter(T=>!R.pickables.includes(T))),R}var Kf=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var np=Vt(512,.7),on=(n,e,t)=>new V(n,e,t),bu=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Qf=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function ip(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new en(i);return s.colorSpace=Nt,s.anisotropy=4,s}var u_=(n,e,t=8)=>ip(128,128,(i,s)=>{i.fillStyle=n,i.fillRect(0,0,s,s),i.fillStyle=e;for(let o=0,r=t/2;r<s;r+=t*.87,o++)for(let a=(o%2?t/2:0)+t/2;a<s;a+=t)i.beginPath(),i.arc(a,r,t*.28,0,Math.PI*2),i.fill()}),h_=n=>ip(64,64,(t,i)=>{t.clearRect(0,0,i,i),t.fillStyle="rgba(200,204,212,0.8)",t.font="600 46px 'Segoe UI', Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(n,i/2,i/2+2)}),Rr={buds:{body:{color:1776670,roughness:.62,bump:.18},gloss:{color:657932,roughness:.07,clearcoat:1},case:{color:1842463,roughness:.66,bump:.1},cap:{rv:.045,rr:.07,rot:.35,D:.105,t:.009},dome:.012,mics:1},budsplus:{body:{color:1381912,roughness:.56,bump:.16},gloss:{color:526346,roughness:.06,clearcoat:1},case:{color:1513498,roughness:.56,bump:.16},cap:{rv:.058,rr:.066,rot:.55,D:.1,t:.009},dome:.03,mics:2}};function jc(n){return new pe({color:n.color,roughness:n.roughness,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.4,bumpMap:n.bump?np:null,bumpScale:n.bump||0,sheen:.12,sheenColor:new $(5198684),sheenRoughness:.7})}function ep(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbcTwoTone",t}function d_(n){let e=Rr[n];return{body:jc(e.body),shell:ep(jc({...e.body,clearcoat:0}),e.gloss),case:jc(e.case),caseShell:ep(jc(e.case),{color:789518,roughness:.8,clearcoat:0}),inner:new me({color:723725,roughness:.78,bumpMap:np,bumpScale:.1}),silicone:new pe({color:1710878,roughness:.5,sheen:.1,sheenColor:new $(3158842),side:Pt}),hole:new me({color:131587,roughness:.9}),gold:new pe({color:14201438,metalness:1,roughness:.28}),grille:new me({map:u_("#34363b","#050506",6),roughness:.6,metalness:.4}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1}),metal:new me({color:2763824,roughness:.38,metalness:.85})}}var f_=(n,e,t,i)=>{let s=e.x-n.x,o=e.y-n.y,r=e.z-n.z,a=s*s+o*o+r*r,c=t-i,l=a-c*c,u=1/a;return(h,d,f)=>{let p=h-n.x,x=d-n.y,m=f-n.z,g=p*s+x*o+m*r,y=g-a,b=p*a-s*g,E=x*a-o*g,_=m*a-r*g,v=b*b+E*E+_*_,M=g*g*a,w=y*y*a,R=Math.sign(c)*c*c*v;return Math.sign(y)*l*w>R?Math.sqrt(v+w)*u-i:Math.sign(g)*l*M<R?Math.sqrt(v+M)*u-t:(Math.sqrt(v*l*u)+g*c)*u-t}};function p_(n,e,t,i,s){let o=i[0]-t[0],r=i[1]-t[1],a=s[0]-i[0],c=s[1]-i[1],l=t[0]-s[0],u=t[1]-s[1],h=n-t[0],d=e-t[1],f=n-i[0],p=e-i[1],x=n-s[0],m=e-s[1],g=Math.max(0,Math.min(1,(h*o+d*r)/(o*o+r*r))),y=Math.max(0,Math.min(1,(f*a+p*c)/(a*a+c*c))),b=Math.max(0,Math.min(1,(x*l+m*u)/(l*l+u*u))),E=h-o*g,_=d-r*g,v=f-a*y,M=p-c*y,w=x-l*b,R=m-u*b,T=Math.sign(o*u-r*l),C=Math.min(E*E+_*_,v*v+M*M,w*w+R*R),P=Math.min(T*(h*r-d*o),T*(f*c-p*a),T*(x*u-m*l));return-Math.sqrt(C)*Math.sign(P)}function m_(n){let e=Math.abs(n.y)>.95?on(0,0,1):on(0,1,0),t=e.clone().addScaledVector(n,-e.dot(n)).normalize(),i=new V().crossVectors(n,t).normalize();return{up:t,fwd:i}}var _u=(n,e)=>(n.quaternion.setFromUnitVectors(on(0,1,0),e),n),g_=.0058,Qc=on(-.1,-.004,.012),el=on(-.165,-.01,.02),x_=on(-.42,.66,-.62).normalize(),y_=on(-.2,.9,-.08).normalize(),vu=(()=>{let n=x_,e=on(0,1,0).addScaledVector(n,-n.y).normalize(),t=new V().crossVectors(n,e).normalize();return new Ze().makeBasis(n,e,t)})(),E_=y_.clone().applyMatrix4(new Ze().copy(vu).transpose()).normalize();function sp(n){let e=Rr[n].cap,t=E_.clone(),i=e.D,{up:s,fwd:o}=m_(t),r=Fe(0,0,-.012,0,0,.014,.172),a=f_(on(-.01,0,0),Qc,.162,.115),c=Fe(Qc.x,Qc.y,Qc.z,el.x,el.y,el.z,.06),l=[0,1,2].map(f=>[e.rv*Math.cos(e.rot+f*2*Math.PI/3),e.rv*Math.sin(e.rot+f*2*Math.PI/3)]),u=(f,p,x)=>{let m=ge(r(f,p,x),a(f,p,x),.07);return m=ge(m,c(f,p,x),.04),X(m,f*t.x+p*t.y+x*t.z-i,.03)};return{f:u,body:u,capMix:(f,p,x)=>{let m=f*t.x+p*t.y+x*t.z-i,g=f*s.x+p*s.y+x*s.z,y=f*o.x+p*o.y+x*o.z;return(1-bu(-.004,.0015,p_(g,y,l[0],l[1],l[2])-e.rr))*bu(-.012,-.004,m)},n:t,D:i,up:s,fwd:o,tri:l,P:e}}function M_(n,e){let t=new W,i=e(new N(new le(.062,.07,.03,32).rotateZ(Math.PI/2),n.silicone),"tips");i.position.x=-.012,t.add(i);let s=.1,o=[];for(let l=0;l<=20;l++){let u=l/20;o.push(new se(.07+.05*Math.sin(Math.min(1,u*1.12)*Math.PI*.68)*(1-.28*u*u),u*s))}for(let l=1;l<=8;l++){let u=l/8;o.push(new se(.115-u*.075,s-Math.sin(u*Math.PI)*.01-u*.012))}let r=e(new N(new ot(o,56).rotateZ(Math.PI/2),n.silicone),"tips");r.position.x=-.03,r.scale.z=.8,t.add(r);let a=new N(new dt(.036,28).rotateY(-Math.PI/2),n.grille);a.position.x=-.03-s+.018;let c=new N(new le(.04,.04,.05,28,1,!0).rotateZ(Math.PI/2),n.inner);return c.position.x=a.position.x+.025,t.add(a,c),t}function b_(n,e,t,i,s,o){let r=new V().crossVectors(i,s).normalize(),a=new V().crossVectors(r,i).normalize(),c=28,l=12,u=[],h=[];for(let f=0;f<=c;f++){let p=f/c,x=p*o,m=i.clone().multiplyScalar(Math.cos(x)).addScaledVector(a,Math.sin(x)),g=et(t,on(0,0,0),m,.4).length(),y=(.016+.05*Math.sin(Math.PI*Math.pow(p,.7)))*.5,b=.012*(.5+.5*Math.sin(Math.PI*p));for(let E=0;E<l;E++){let _=E/l*Math.PI*2,v=m.clone().multiplyScalar(g+.003+.004*Math.sin(Math.PI*p)+b*(.55+.45*Math.sin(_))).addScaledVector(r,Math.cos(_)*y);u.push(v.x,v.y,v.z)}}for(let f=0;f<c;f++)for(let p=0;p<l;p++){let x=f*l+p,m=f*l+(p+1)%l,g=(f+1)*l+p,y=(f+1)*l+(p+1)%l;h.push(x,g,m,m,g,y)}let d=new zt;return d.setAttribute("position",new Qe(u,3)),d.setIndex(h),d.computeVertexNormals(),e(new N(d,n.silicone),"tips")}function __(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.09,-.016*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.038,.038,.032,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}function v_(n,e,t){let{tri:i,P:s,n:o,up:r,fwd:a}=n,c=[],l=72;for(let E=0;E<l;E++){let _=E/l*Math.PI*2,v=Math.cos(_),M=Math.sin(_),w=i[0],R=-1e9;for(let T of i){let C=T[0]*v+T[1]*M;C>R&&(R=C,w=T)}c.push([w[0]+s.rr*v,w[1]+s.rr*M])}let u=(s.rv+s.rr)*1.18,h=[0,0,0],d=[.5,.5],f=[];for(let[E,_]of c)h.push(0,E,_),d.push(.5+E/(2*u),.5+_/(2*u));for(let E=0;E<l;E++)f.push(0,1+E,1+(E+1)%l);let p=new zt;p.setAttribute("position",new Qe(h,3)),p.setAttribute("uv",new Qe(d,2)),p.setIndex(f);let x=kt([13,13]);x.side=Pt;let m=new N(p,x);m.userData.part="touch",m.userData.side=e==="R"?1:0,m.renderOrder=2;let g=new W;g.quaternion.setFromRotationMatrix(new Ze().makeBasis(o,r,a)),g.position.copy(o).multiplyScalar(s.D+.0015),g.add(m);let y=c.map(([E,_])=>new V(.0012,E*1,_*1)),b=new N(new Fn(new En(y,!0),160,.0028,6,!0),t.hole);return b.scale.setScalar(1),g.add(b),{holder:g,touch:m}}function w_(n,e,t,i){let s=sp(n),{n:o,D:r,up:a,fwd:c,P:l}=s,u=Ie(`gbc-bud-${n}`,()=>Se(s.f,[-.3,-.26,-.26],[.26,.26,.26],g_,{mix:(D,F,L,U,G,q)=>s.capMix(D,F,L)})),h=new W,d=i(new N(u,t.shell),"mics"),{holder:f,touch:p}=v_(s,e,t),x=t.hole.clone();x.emissive=new $(0);let m=(D,F=on(0,0,0))=>{let L=D.clone().normalize(),U=et(s.body,F,L,.4),G=.004,q=on(s.body(U.x+G,U.y,U.z)-s.body(U.x-G,U.y,U.z),s.body(U.x,U.y+G,U.z)-s.body(U.x,U.y-G,U.z),s.body(U.x,U.y,U.z+G)-s.body(U.x,U.y,U.z-G)).normalize();return{p:U,nrm:q}},g=(D,F,L=6e-4)=>(D.position.copy(F.p).addScaledVector(F.nrm,L),_u(D,F.nrm),D),y=[],b=m(on(-.12,-.1,1));y.push(i(g(new N(new le(.0085,.0085,.004,16),x),b),"mics"));let E=g(new N(new Ft(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),b,5e-4);if(h.add(E),Rr[n].mics===2){let D=m(on(.05,.85,.4));y.push(i(g(new N(new le(.0085,.0085,.004,16),x),D),"mics")),h.add(g(new N(new Ft(.0105,.0016,6,20).rotateX(Math.PI/2),t.inner),D,5e-4))}let _=m(on(-.4,-.55,.78)),v=g(new N(new st(.0075,.038,4,10).rotateZ(Math.PI/2),t.hole),_,5e-4);v.rotation.z+=0;let M=new wt().setFromUnitVectors(on(0,1,0),_.nrm);v.quaternion.copy(M).multiply(new wt().setFromEuler(new yn(Math.PI/2,0,.5))),v.scale.set(1,1,.3),v.position.copy(_.p).addScaledVector(_.nrm,-.001);let w=on(-.5,-.05,-.86).normalize(),R=m(w),T=new W,C=new V().crossVectors(R.nrm,on(0,1,0)).normalize(),P=new V().crossVectors(C,R.nrm).normalize();for(let[D,F]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let L=new N(new le(.0078,.0078,.004,14),t.gold);L.position.copy(R.p).addScaledVector(C,D).addScaledVector(P,F).addScaledVector(R.nrm,4e-4),_u(L,R.nrm),T.add(L)}let A=M_(t,i);A.position.copy(el).add(on(.035,0,0));let S=b_(t,i,s.body,on(-.74,-.2,-.64).normalize(),on(.18,.22,-.96).normalize(),1.2),I=__(t,i);I.position.set(-.04,0,0);let H=new sn;return h.add(d,f,...y,v,T,A,S,I),{group:h,head:d,tipGroup:A,driverGroup:I,stemGroup:new W,touch:p,micMat:x,mics:y,tipBase:A.position.x,drvBase:I.position.x,shieldAnchor:H,S:s,contact:R,cu:C,cv:P}}var op={hw:.675,hd:.373,H:.51,LH:.205,rr:.125},tp=.0105,Mu=on(.335,.3,-.02),rp=()=>new Ze().makeTranslation(Mu.x,Mu.y,Mu.z).multiply(vu);function T_(n){let{hw:e,hd:t,H:i,LH:s,rr:o}=op,r=i-s,a=.028,c=.005,l=Rr[n].dome,u=tt(e,t,t-.002,0,i,o),h=(A,S,I)=>u(A,S,I)-l*Math.max(0,Math.min(1,(S-r)/s))*Math.max(0,1-(A/e)**2),d=tt(e-a,t-a,t-a-.002,r-.2,i-.058,Math.max(.02,o-a)),f=tt(e-a,t-a,t-a-.002,r-.034,r+.2,.012),p=sp(n),x=rp().invert().elements,m=(A,S,I,H)=>{H[0]=x[0]*A+x[4]*S+x[8]*I+x[12],H[1]=x[1]*A+x[5]*S+x[9]*I+x[13],H[2]=x[2]*A+x[6]*S+x[10]*I+x[14]},g=Fe(-.2,-.01,.02,-.3,-.014,.026,.115),y=[0,0,0],b=.012,E=(A,S,I)=>{m(A,S,I,y);let H=p.f(y[0],y[1],y[2])-b,D=g(y[0],y[1],y[2])-b*.4;return ge(H,D,.04)},_=(A,S,I)=>A>=0?E(A,S,I):E(-A,S,I),v=ut(0,r-.042,t*.52,.05,.026,.012,.01),M=ut(0,r-.045,t+.01,.19,.03,.035,.03),w=(A,S,I)=>{let H=X(h(A,S,I),S-(r-c),.008);return H=X(H,-f(A,S,I),.008),H<.1&&S>.02&&(H=X(H,-_(A,S,I),.022)),H=X(H,-v(A,S,I),.004),H=X(H,-M(A,S,I),.01),H},R=A=>{let S=on(A,i-.058,-.03);return(I,H,D)=>{let F=(I-S.x)/.2,L=(H-S.y)/.045,U=(D-S.z)/.21;return(Math.hypot(F,L,U)-1)*.045}},T=R(-.335),C=R(.335);return{HB:r,outer:h,base:w,lid:(A,S,I)=>{let H=X(X(h(A,S,I),r+c-S,.008),-d(A,S,I),.01);return S>i-.1&&(H=X(H,-Math.min(T(A,S,I),C(A,S,I)),.02)),H},S:p,T:a}}function S_(n,e,t,i){let{hw:s,hd:o,H:r}=op,a=T_(n),c=a.HB,l=(M,w,R)=>bu(.004,.016,-a.outer(M,w,R)),u=.03,h=Ie(`gbc-case-${n}`,()=>Se(a.base,[-s-u,-u,-o-u],[s+u,c+.02,o+u],tp,{mix:l})),d=Ie(`gbc-lid-${n}`,()=>Se(a.lid,[-s-u,c-.02,-o-u],[s+u,r+.08,o+u],tp,{mix:l}).translate(0,-c,o)),f=new W;f.position.y=-1;let p=t(new N(h,e.caseShell),"case"),x=t(new N(d,e.caseShell),"case");f.add(p);let m=t(new N(new le(.03,.03,.3,24).rotateZ(Math.PI/2),e.metal),"case");m.position.set(0,c-.004,-o+.012),f.add(m);for(let M of[-1,1]){let w=t(new N(new nn(.07,.05,.05),e.case),"case");w.position.set(M*.19,c-.01,-o+.016),f.add(w)}for(let M of["L","R"]){let w=new W;i(w,M),f.add(w),w.userData.side=M,w.userData.pinsAt=!0}let g=[];for(let[M,w]of[["L",-.13],["R",.13]]){let R=new N(new Un(.06,.06).rotateX(-Math.PI/2),new gt({map:h_(M),transparent:!0,depthWrite:!1,opacity:.85}));R.position.set(w,c-.034+.0012,o*.52),f.add(R),g.push(R)}let y=new W;y.position.set(0,c,-o),y.add(x),y.rotation.x=-1.9,f.add(y);let b=new N(new nn(.16,.012,.045),e.metal);b.position.set(0,.008,.012),y.add(b);let E=[],_=(M,w,R,T,C)=>{let P=new N(new Ct(M,14,10),new gt({color:0,toneMapped:!1}));return P.scale.z=C,P.position.set(w,R,T),P.userData.part="case",f.add(P),E.push(P),P};return _(.0095,0,c-.034+.001,-o*.45,1).scale.set(1,.4,1),_(.011,0,c-.155,o-.004,.4).scale.set(1,1,.4),{caseGroup:f,lidPivot:y,leds:E,HB:c,D:o*2}}function wu(n="buds"){Rr[n]||(n="buds");let e=d_(n),t={},i=new W;i.name="galaxy-buds-"+n;let s=(H,D)=>{H.userData.part=D,H.castShadow=!0;let F=L=>{let U=L.clone();return L.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(U.onBeforeCompile=L.onBeforeCompile,U.customProgramCacheKey=L.customProgramCacheKey),U};H.material=Array.isArray(H.material)?H.material.map(F):F(H.material);for(let L of[H.material].flat())(t[D]||=new Set).add(L);return H},o=rp(),r=new Ze().makeScale(-1,1,1),a=H=>H==="R"?o.clone():r.clone().multiply(o),c={},l=(H,D)=>{c[D]=H},{caseGroup:u,lidPivot:h,leds:d,HB:f,D:p}=S_(n,e,s,l);i.add(u);let x={},m={};for(let H of["L","R"]){let D=H==="R"?1:-1,F=w_(n,H,e,s);m[H]=F;let L=c[H];L.matrixAutoUpdate=!1,L.matrix.copy(a(H)),L.matrixWorldNeedsUpdate=!0;for(let[de,Be]of[[-.017,-.011],[.017,-.011],[-.017,.011],[.017,.011],[0,0]]){let _t=new N(new le(.0085,.0085,.016,14),e.gold);_t.position.copy(F.contact.p).addScaledVector(F.cu,de).addScaledVector(F.cv,Be).addScaledVector(F.contact.nrm,.0105),_u(_t,F.contact.nrm),L.add(_t)}let U=new W,G=new W,q=a(H),J=new V,K=new wt,te=new V;if(q.decompose(J,K,te),te.x<0||te.y<0||te.z<0){let de=r.clone().multiply(vu).multiply(r);K.setFromRotationMatrix(de)}let ne=new W;U.position.copy(J),U.position.y+=u.position.y,G.quaternion.copy(K),F.group.scale.setScalar(1);let fe=new W;fe.scale.x=D,fe.add(F.group),G.add(fe),G.add(F.shieldAnchor),ne.add(G),U.add(ne),i.add(U),x[H]={...F,sideGroup:U,mount:ne,tilt:G,shieldSize:[.37,.38,.38],rest:J.clone()}}i.position.y=.1,i.scale.setScalar(1.3);let g=new $,y={},b=0,E=0,_=1,v=1,M="off",w=new $(16777215),R=0,T=0,C=0,P=[x.L.touch,x.R.touch],A=new Set([x.L.micMat,x.R.micMat]);for(let H of Object.values(x))for(let D of H.mics)D.material.emissive=new $(0),A.add(D.material);let S=on,I={root:i,sides:x,parts:t,touchPanel:x.R.touch,touchPanels:P,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.37,.38,.38],ringScale:.5,views:{home:{az:.45,polar:1.1,r:6},sound:{az:.45,polar:1.1,r:6},controls:{az:1.2,polar:1.2,r:4.8},device:{az:-.3,polar:1,r:5.6},explode:{az:.6,polar:1.05,r:7},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(S(0,.05,0)),mics:()=>x.L.head.localToWorld(S(.05,.12,.12)),tips:()=>x.R.tipGroup.localToWorld(S(-.15,0,0)),case:()=>u.localToWorld(S(.3,f*.5,p/2)),driver:()=>x.R.driverGroup.localToWorld(S(0,.08,0))},setExplode(H){E=H?1:0},toggleSwivel(){v=v?0:1},setExtend(){},setLed(H,D){M=H,D&&w.set(D)},setMicGlow(H){T=H?1:0},thump(H=1){C=Math.max(C,H)},ripple(H,D,F){(F||I.touchPanel).material.uniforms.uRipple.value.set(H.x,H.y,D)},swipe(H,D,F){I.touchPanel.material.uniforms.uSwipe.value.set(H,D,0,F)},get exploded(){return b},update(H,D,F){let L=1-Math.pow(.0015,H);b+=(E-b)*L*.9;let U=Qf(b);_+=(Math.max(v,U)-_)*L*.7,h.rotation.x=-1.9*Qf(_);for(let q of["L","R"]){let J=x[q],K=q==="R"?1:-1,te=U*Math.sin(D*1.1+(K>0?0:1.7))*.02;J.sideGroup.position.set(J.rest.x+K*.34*U,J.rest.y+u.position.y+.4*U+te,J.rest.z+.08*U),J.tipGroup.position.x=J.tipBase-.3*U,J.driverGroup.visible=U>.02,J.driverGroup.position.x=J.drvBase-.16*U;let ne=1+C*.02;J.group.scale.setScalar(ne)}C*=Math.pow(.02,H);for(let[q,J]of Object.entries(t)){y[q]=(y[q]||0)+((I.hover===q?1:0)-(y[q]||0))*L,g.copy(I.accent).multiplyScalar(.13*y[q]);for(let K of J)K.emissive&&!A.has(K)&&K.emissive.copy(g)}for(let q of P){let J=q.material.uniforms;J.uTime.value=D,J.uColor.value.copy(I.accent),J.uHoverAmt.value+=((I.hover==="touch"?1:0)-J.uHoverAmt.value)*L,J.uEnabled.value+=((F.touchPanel?1:.15)-J.uEnabled.value)*L}R+=(T-R)*L;let G=R*(.55+.45*Math.sin(D*5));for(let q of A)q.emissive.copy(I.accent).multiplyScalar(G*1.2+.13*(y.mics||0));d.forEach(q=>{let J=0;M==="connected"?J=.9:M==="pairing"?J=Math.sin(D*12)>0?1:0:M==="charging"&&(J=.4+.6*(.5+.5*Math.sin(D*2))),q.material.color.copy(w).multiplyScalar(J*3)})}};return i.traverse(H=>{H.isMesh&&H.userData.part&&I.pickables.push(H)}),I.pickables.push(...P.filter(H=>!I.pickables.includes(H))),I}var lp=Vt(512,.7),Ge=(n,e,t)=>new V(n,e,t),ws=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},up={pro:{body:{color:1513500,roughness:.5,bump:.12,clearcoat:.15,clearcoatRoughness:.5},plateA:{color:328967,roughness:.07,clearcoat:1,clearcoatRoughness:.03},plateB:{color:3421758,roughness:.13,metalness:.85,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.82,bump:.16},inner:{color:2369066,roughness:.76,bump:.08},tip:1316120},buds2:{body:{color:1974051,roughness:.62,bump:.1},plateA:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04,metalness:.15},plateB:{color:1776672,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:2829617,roughness:.8,bump:.14},inner:{color:2369066,roughness:.76,bump:.07},tip:1447706},buds2pro:{body:{color:2631981,roughness:.74,bump:.16},plateA:{color:2631981,roughness:.74,bump:.16},plateB:{color:2631981,roughness:.74,bump:.16},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.1},tip:1381913},fe:{body:{color:2829360,roughness:.72,bump:.14},plateA:{color:2303015,roughness:.58,bump:.05},plateB:{color:3816257,roughness:.2,clearcoat:.8,clearcoatRoughness:.12},case:{color:2829617,roughness:.84,bump:.16},inner:{color:2369066,roughness:.8,bump:.08},tip:1381913}};function tl(n){return new pe({color:n.color,roughness:n.roughness,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?lp:null,bumpScale:n.bump||0,sheen:n.bump?.08:0,sheenColor:new $(5592405),sheenRoughness:.7})}function R_(n,e,t){let i=tl({...n,clearcoat:Math.max(n.clearcoat||0,.001)}),s=new $(e.color),o=new $(t.color);return i.onBeforeCompile=r=>{r.uniforms.uCA={value:s},r.uniforms.uCB={value:o},r.uniforms.uRA={value:[e.roughness,t.roughness]},r.uniforms.uMA={value:[e.metalness||0,t.metalness||0]},r.uniforms.uCC={value:[e.clearcoat||0,t.clearcoat||0]},r.uniforms.uCCR={value:[e.clearcoatRoughness??.1,t.clearcoatRoughness??.1]},r.vertexShader=`attribute float aP;
attribute float aB;
varying float vP;
varying float vB;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = aP; vB = aB;`);let a=xt.normal_fragment_maps.replace(/dHdxy_fwd\(\)/g,"dHdxy_fwd() * (1.0 - vP)");r.fragmentShader=`uniform vec3 uCA;
uniform vec3 uCB;
uniform float uRA[2];
uniform float uMA[2];
uniform float uCC[2];
uniform float uCCR[2];
varying float vP;
varying float vB;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, mix(uCA, uCB, vB), vP);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, mix(uRA[0], uRA[1], vB), vP);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, mix(uMA[0], uMA[1], vB), vP);`).replace("#include <normal_fragment_maps>",a).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, mix(uCC[0], uCC[1], vB), vP);
material.clearcoatRoughness = mix(material.clearcoatRoughness, mix(uCCR[0], uCCR[1], vB), vP);
#endif`)},i.customProgramCacheKey=()=>"gbpBlend3",i}function A_(n){let e=up[n];return{body:tl(e.body),shell:R_(e.body,e.plateA,e.plateB),case:tl(e.case),inner:tl(e.inner),dark:new me({color:394759,roughness:.85}),silicone:new pe({color:e.tip,roughness:.5,sheen:.5,sheenColor:new $(7041152)}),sleeve:new me({color:855568,roughness:.5}),gold:new pe({color:14266970,metalness:1,roughness:.28}),grille:new me({color:1381914,roughness:.75,bumpMap:lp,bumpScale:.6}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1}),hinge:new me({color:855568,roughness:.45,metalness:.4})}}var Yi=(n,e,t,i)=>{let s=Math.min(e,t,i);return(o,r,a)=>(Math.hypot((o-n.x)/e,(r-n.y)/t,(a-n.z)/i)-1)*s};function C_(n,e,t,i){let s=e.x-n.x,o=e.y-n.y,r=e.z-n.z,a=s*s+o*o+r*r,c=t-i,l=a-c*c,u=1/a;return(h,d,f)=>{let p=h-n.x,x=d-n.y,m=f-n.z,g=p*s+x*o+m*r,y=g-a,b=p*a-s*g,E=x*a-o*g,_=m*a-r*g,v=b*b+E*E+_*_,M=g*g*a,w=y*y*a,R=Math.sign(c)*c*c*v;return Math.sign(y)*l*w>R?Math.sqrt(v+w)*u-i:Math.sign(g)*l*M<R?Math.sqrt(v+M)*u-t:(Math.sqrt(v*l*u)+g*c)*u-t}}function Su(n,e,t){let i=new Ze().makeRotationFromQuaternion(e.clone().invert()).elements;return(s,o,r)=>{let a=s-t.x,c=o-t.y,l=r-t.z;return n(t.x+i[0]*a+i[4]*c+i[8]*l,t.y+i[1]*a+i[5]*c+i[9]*l,t.z+i[2]*a+i[6]*c+i[10]*l)}}function nl(n,e=0){n=n.clone().normalize();let t=Ge(0,1,0).addScaledVector(n,-n.y).normalize(),i=new V().crossVectors(n,t).normalize(),s=Math.cos(e),o=Math.sin(e),r=t.clone().multiplyScalar(s).addScaledVector(i,o),a=new V().crossVectors(n,r).normalize();return{n,up:r,side:a}}var P_=(n,e,t,i,s)=>{let o=Math.min(i,s);return(r,a,c)=>{let l=r-n.x,u=a-n.y,h=c-n.z,d=(l*e.x+u*e.y+h*e.z)/i,f=(l*t.x+u*t.y+h*t.z)/s;return(Math.hypot(d,f)-1)*o}},I_=(n,e,t,i=.004)=>(s,o,r)=>{let a=n(s,o,r),c=Math.max(e(s,o,r),-(a+t));return X(a,-c,i)},Ts=(n,e,t,i)=>{let s=n.clone().addScaledVector(e,t-i);return cn(s.x,s.y,s.z,t)},H_=(n,e,t,i,s)=>{let o=i-s,r=n.clone().addScaledVector(t,o),a=e.clone().addScaledVector(t,o);return Fe(r.x,r.y,r.z,a.x,a.y,a.z,i)};function L_(n,e){let t=n.attributes.position.array,i=n.attributes.normal.array,s=t.length/3,o=new Float32Array(s),r=new Float32Array(s);for(let a=0;a<s;a++){let c=e(t[a*3],t[a*3+1],t[a*3+2],i[a*3],i[a*3+1],i[a*3+2]);o[a]=c[0],r[a]=c[1]}return n.setAttribute("aP",new dn(o,1)),n.setAttribute("aB",new dn(r,1)),n}var Ru=(n,e,t,i)=>(s,o,r)=>X(n(s,o,r),-(s*e.x+o*e.y+r*e.z)-t,i),ii=(n,e,t,i=.4)=>et(n,e,t,i);function D_(n,e,{r0:t=.055,dome:i=.088,len:s=.12,oval:o=1}={}){let r=new W,a=e(new N(new le(t*.95,t,.1,32).rotateZ(Math.PI/2),n.silicone),"tips");a.position.x=-.03,a.scale.z=o,r.add(a);let c=[],l=t*.72;for(let f=0;f<=32;f++){let p=f/32,x=p<.6?t*.95+(i-t*.95)*Math.sin(p/.6*Math.PI*.5):l+(i-l)*Math.sqrt(Math.max(0,1-((p-.6)/.4)**2));c.push(new se(x,p*s))}let u=e(new N(new ot(c,48).rotateZ(Math.PI/2),n.silicone),"tips");u.position.x=-.05,u.scale.z=o,r.add(u);let h=new N(new le(t*.75,t*.75,.05,28,1,!0).rotateZ(Math.PI/2),n.sleeve);h.position.x=-.05-s+0,h.scale.z=o;let d=new N(new dt(t*.6,24).rotateY(-Math.PI/2),n.dark);return d.position.x=h.position.x-.022,d.scale.z=o,r.add(h,d),r}function N_(n,e,t){n.position.copy(e),n.quaternion.setFromUnitVectors(Ge(-1,0,0),t)}function Tu(n,e,t,i,s){let o=s||((a,c)=>t*(1-Math.min(1,a*a+c*c))),r=new N(Ot(n,e,2.2,o,{rings:12,seg:72}),kt([12,12]));return r.rotation.y=Math.PI/2,r.userData.part="touch",r.userData.side=i==="R"?1:0,r.renderOrder=2,r}function B_(n,e){let t=new W;return t.quaternion.setFromRotationMatrix(new Ze().makeBasis(n.n,n.up,n.side)),t.position.copy(e),t}function U_(n,e,t){let i=new W,s=[];for(let r=0;r<=16;r++)s.push(new se(.01+r/16*.085,-.016*Math.pow(1-r/16,1.5)));i.add(e(new N(new ot(s,48).rotateZ(Math.PI/2),n.driver),"driver"));let o=e(new N(new le(.036,.036,.03,32).rotateZ(Math.PI/2),n.magnet),"driver");return o.position.x=.026,i.add(o),i.quaternion.setFromUnitVectors(Ge(1,0,0),t),i.visible=!1,i}var F_=.007,O_=[-.3,-.27,-.27],G_=[.17,.27,.27];function il(n,e,t,i,s,o,r=0){let a=[Fe(n.x,n.y,n.z,s.x,s.y,s.z,o)];return r&&a.push(Fe(n.x,n.y,n.z+r,s.x,s.y,s.z+r,o),Fe(n.x,n.y,n.z-r,s.x,s.y,s.z-r,o)),(c,l,u)=>{let h=a[0](c,l,u);for(let d of a.slice(1))h=ge(h,d(c,l,u),.012);return h}}function z_(){let n=nl(Ge(.9,.22,-.26),.5),e=new wt().setFromUnitVectors(Ge(1,0,0),n.n),t=Ru(Su(Yi(Ge(0,0,0),.155,.2,.19),e,Ge(0,0,0)),n.n,.118,.03),i=Ge(-.06,-.06,.05),s=Ge(-.13,-.09,.08),o=Ge(-.16,-.105,.09),r=il(i,s,.1,.07,o,.068,.016),a=fo(.05,t,r),c=.17,l=.108,u=n.n.clone().multiplyScalar(Math.cos(c)).addScaledVector(n.side,Math.sin(c)),h=n.n.clone().multiplyScalar(Math.cos(c)).addScaledVector(n.side,-Math.sin(c)),d=(v,M,w)=>v*u.x+M*u.y+w*u.z-l,f=(v,M,w)=>v*h.x+M*h.y+w*h.z-l,p=(v,M,w)=>X(d(v,M,w),f(v,M,w),.004);{let v=a;a=(M,w,R)=>X(v(M,w,R),p(M,w,R),.016)}let x=ii(a,Ge(0,0,0),n.n.clone().multiplyScalar(.55).addScaledVector(n.up,.82).normalize(),.5),m=ii(a,Ge(0,0,0),n.n.clone().multiplyScalar(.55).addScaledVector(n.up,-.82).addScaledVector(n.side,.1).normalize(),.5),g=Ts(x,n.n.clone().multiplyScalar(.5).addScaledVector(n.up,.85).normalize(),.0075,.016),y=Ts(m,n.n.clone().multiplyScalar(.5).addScaledVector(n.up,-.85).normalize(),.0065,.014),b=(v,M,w)=>X(X(a(v,M,w),-g(v,M,w),.002),-y(v,M,w),.002),E=(v,M,w)=>{let R=d(v,M,w),T=f(v,M,w);return[ws(-.0042,-.0012,Math.max(R,T)),ws(-.0035,.0035,T-R)]},_=n.n.clone().multiplyScalar(l/Math.cos(c));return{f:b,weights:E,F:n,tOrigin:_,A:i,B:s,E:o,topMic:x,lowMic:m,touch:{a:.115,b:.135,zFn:(v,M)=>-Math.tan(c)*Math.abs(v)*.115+Math.tan(c)*0+0},micPos:x,tipDir:o.clone().sub(s).normalize(),tipAt:o,tipOpts:{r0:.07,dome:.11,len:.04,oval:1.1},drvAt:Ge(-.07,-.04,.03),drvN:n.n,pins:[],sensor:null}}function V_(){let n=nl(Ge(.92,.12,-.3),-.35),e=Ge(0,-.035,.03),t=Ge(.015,.05,-.04),i=C_(e,t,.165,.138),s=Yi(Ge(-.06,-.03,.03),.11,.15,.15),o=Ge(-.08,-.065,.055),r=Ge(-.13,-.09,.08),a=Ge(-.16,-.105,.09),c=il(o,r,.085,.068,a,.068),l=fo(.045,fo(.06,i,s),c),u=(y,b,E)=>y*n.n.x+b*n.n.y+E*n.n.z-.002,h=ii(l,Ge(0,0,0),n.n.clone().addScaledVector(n.up,.62).addScaledVector(n.side,.12).normalize(),.5),d=ii(l,Ge(0,0,0),n.n.clone().addScaledVector(n.up,-.62).addScaledVector(n.side,.05).normalize(),.5),f=Ts(h,n.n.clone().addScaledVector(n.up,.62).normalize(),.0072,.015),p=Ts(d,n.n.clone().addScaledVector(n.up,-.62).normalize(),.0064,.013),x=(y,b,E)=>X(X(l(y,b,E),-f(y,b,E),.002),-p(y,b,E),.002),m=(y,b,E)=>[ws(-7e-4,7e-4,u(y,b,E)),0],g=ii(l,Ge(0,0,0),n.n,.5);return{f:x,weights:m,F:n,tOrigin:g,A:e,B:r,E:a,mic1:h,mic2:d,touch:{a:.115,b:.13,dome:.03},micPos:h,tipDir:a.clone().sub(r).normalize(),tipAt:a,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ge(-.04,-.03,.02),drvN:n.n}}function k_(){let n=nl(Ge(.95,.14,-.27),-.55),e=new wt().setFromUnitVectors(Ge(1,0,0),n.n),t=Ru(Su(Yi(Ge(.005,0,0),.155,.188,.178),e,Ge(0,0,0)),n.n,.118,.03),i=Ge(-.06,-.055,.045),s=Ge(-.13,-.09,.08),o=Ge(-.16,-.105,.09),r=il(i,s,.095,.068,o,.068),a=fo(.045,t,r),c=ii(a,Ge(0,0,0),n.n.clone().multiplyScalar(.7).addScaledVector(n.up,.55).addScaledVector(n.side,.42).normalize(),.5),l=ii(a,Ge(0,0,0),n.n.clone().multiplyScalar(.7).addScaledVector(n.up,.8).addScaledVector(n.side,-.1).normalize(),.5),u=H_(c,l,n.n.clone().multiplyScalar(.8).addScaledVector(n.up,.45).normalize(),.0125,.012),h=ii(a,Ge(0,0,0),n.n.clone().multiplyScalar(.75).addScaledVector(n.up,-.45).addScaledVector(n.side,-.4).normalize(),.5),d=Ts(h,n.n.clone().multiplyScalar(.85).addScaledVector(n.up,-.3).normalize(),.0068,.014),f=(x,m,g)=>X(X(a(x,m,g),-u(x,m,g),.003),-d(x,m,g),.002),p=ii(a,Ge(0,0,0),n.n,.5);return{f,weights:null,F:n,tOrigin:p,A:i,B:s,E:o,slotA:c,slotB:l,pinP:h,touch:{a:.115,b:.13,dome:.03},micPos:c.clone().lerp(l,.5),tipDir:o.clone().sub(s).normalize(),tipAt:o,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ge(-.05,-.03,.025),drvN:n.n}}function W_(){let n=nl(Ge(.95,.12,-.28),-.4),e=new wt().setFromUnitVectors(Ge(1,0,0),n.n),t=Ru(Su(Yi(Ge(.005,0,0),.155,.188,.18),e,Ge(0,0,0)),n.n,.118,.03),i=Ge(-.06,-.055,.045),s=Ge(-.13,-.09,.08),o=Ge(-.16,-.105,.09),r=il(i,s,.095,.07,o,.068),a=fo(.042,t,r),c=ii(a,Ge(0,0,0),n.n,.5),l=c.clone(),u=P_(l,n.side,n.up,.098,.122),h=(_,v,M)=>Math.max(u(_,v,M),-((_-l.x)*n.n.x+(v-l.y)*n.n.y+(M-l.z)*n.n.z+.03)),d=.01,f=I_(a,h,d,.006),p=ii(a,Ge(0,0,0),n.n.clone().multiplyScalar(.62).addScaledVector(n.up,.1).addScaledVector(n.side,.78).normalize(),.5),x=ii(a,Ge(0,0,0),n.n.clone().multiplyScalar(.55).addScaledVector(n.up,-.82).addScaledVector(n.side,.1).normalize(),.5),m=Ts(p,n.n.clone().multiplyScalar(.6).addScaledVector(n.side,.8).normalize(),.0062,.013),g=Ts(x,n.n.clone().multiplyScalar(.5).addScaledVector(n.up,-.85).normalize(),.006,.013),y=(_,v,M)=>X(X(f(_,v,M),-m(_,v,M),.002),-g(_,v,M),.002),b=n.up.clone().multiplyScalar(.8).addScaledVector(n.side,.6).normalize();return{f:y,weights:(_,v,M)=>{let w=ws(-.03,-.012,(_-l.x)*n.n.x+(v-l.y)*n.n.y+(M-l.z)*n.n.z),R=(1-ws(-.008,-.001,h(_,v,M)))*w,T=1-ws(-.006,-.002,a(_,v,M)),C=(_-l.x)*b.x+(v-l.y)*b.y+(M-l.z)*b.z,P=(_-l.x)*n.side.x+(v-l.y)*n.side.y+(M-l.z)*n.side.z;return[R*T,ws(-.004,.004,C+.45*P)]},F:n,tOrigin:c.clone().addScaledVector(n.n,-d),A:i,B:s,E:o,mic1:p,mic2:x,touch:{a:.09,b:.114,dome:.016},micPos:p,tipDir:o.clone().sub(s).normalize(),tipAt:o,tipOpts:{r0:.07,dome:.11,len:.04,oval:1},drvAt:Ge(-.05,-.03,.025),drvN:n.n,panelC:l,recessDepth:d,wing:[Ge(-.035,.1,-.1),Ge(-.055,.155,-.135),Ge(-.03,.205,-.155)]}}var X_={pro:z_,buds2:V_,buds2pro:k_,fe:W_};function q_(n,e,t,i){let s=X_[n](),o=Ie(`gbp-${n}-bud`,()=>{let E=Se(s.f,O_,G_,F_);return s.weights?L_(E,s.weights):E}),r=new W,a=i(new N(o,s.weights?t.shell:t.body),"touch");if(r.add(a),s.wing){let E=new En(s.wing,!1,"centripetal"),_=new N(new Fn(E,28,.014,8,!1),t.silicone);_.scale.set(.72,1,.72),r.add(_)}let c=s.touch,l=B_(s.F,Ge(0,0,0)),u;n==="pro"?(u=Tu(c.a,c.b,0,e,E=>-Math.tan(.17)*Math.abs(E)*c.a),l.position.copy(s.tOrigin).addScaledVector(s.F.n,.0018)):n==="fe"?(u=Tu(c.a,c.b,0,e,(E,_)=>c.dome*(1-Math.min(1,E*E+_*_))-c.dome),l.position.copy(s.tOrigin).addScaledVector(s.F.n,.0016)):(u=Tu(c.a,c.b,c.dome,e),l.position.copy(s.tOrigin).addScaledVector(s.F.n,-c.dome+.0016)),l.add(u),r.add(l);let h=t.dark.clone();h.emissive=new $(0);let d=[],f=(E,_,v)=>{let M=i(new N(new le(v,v,.004,20),h),"mics");return d.push(M.material),M.quaternion.setFromUnitVectors(Ge(0,1,0),_),M.position.copy(E).addScaledVector(_,-.012),r.add(M),M},p=s.F;if(n==="pro")f(s.topMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,.85).normalize(),.0062),f(s.lowMic,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0055);else if(n==="buds2")f(s.mic1,p.n.clone().addScaledVector(p.up,.62).normalize(),.006),f(s.mic2,p.n.clone().addScaledVector(p.up,-.62).normalize(),.0054);else if(n==="buds2pro"){let E=i(new N(new st(.0095,s.slotA.distanceTo(s.slotB),6,14),h),"mics");d.push(E.material);let _=s.slotB.clone().sub(s.slotA).normalize(),v=p.n.clone().multiplyScalar(.8).addScaledVector(p.up,.45).normalize();E.quaternion.setFromUnitVectors(Ge(0,1,0),_),E.scale.setScalar(1),E.position.copy(s.slotA).lerp(s.slotB,.5).addScaledVector(v,-.0125),r.add(E),f(s.pinP,p.n.clone().multiplyScalar(.85).addScaledVector(p.up,-.3).normalize(),.0055)}else f(s.mic1,p.n.clone().multiplyScalar(.6).addScaledVector(p.side,.8).normalize(),.005),f(s.mic2,p.n.clone().multiplyScalar(.5).addScaledVector(p.up,-.85).normalize(),.0048);let x=(E,_)=>{let v=_.clone().normalize(),M=et(s.f,E,v,.5),w=.004,R=Ge(s.f(M.x+w,M.y,M.z)-s.f(M.x-w,M.y,M.z),s.f(M.x,M.y+w,M.z)-s.f(M.x,M.y-w,M.z),s.f(M.x,M.y,M.z+w)-s.f(M.x,M.y,M.z-w)).normalize();return{p:M,n:R}},m=(E,_,v,M=8e-4)=>{let w=new N(E,_);return w.quaternion.setFromUnitVectors(Ge(0,1,0),v.n),w.position.copy(v.p).addScaledVector(v.n,M),r.add(w),w},g=s.inner||{sensor:Ge(-.3,0,-.02),pins:[Ge(-.3,.07,-.07),Ge(-.3,.07,-.025)]};m(new le(.0125,.0125,.003,24),t.dark,x(Ge(-.02,g.sensor.y,g.sensor.z),Ge(-1,0,0)));for(let E of g.pins)m(new le(.0085,.0085,.004,16),t.gold,x(Ge(-.02,E.y,E.z),Ge(-1,-.1,0)));let y=D_(t,i,s.tipOpts);N_(y,s.tipAt,s.tipDir);let b=U_(t,i,s.drvN);return b.position.copy(s.drvAt),r.add(y,b),{group:r,head:a,tipGroup:y,driverGroup:b,stemGroup:new W,touch:u,micMats:d,tipBase:y.position.clone(),tipDir:s.tipDir,drvBase:b.position.clone(),drvDir:s.drvN.clone().negate(),micPos:s.micPos,S:s}}var Y_={pro:{hw:.5,hd:.5,r:.24,rr:.2,H:.58,LH:.23,dome:.03,well:{x:.2,rx:.17,ry:.19,rz:.28,z:.06},ledOut:!0},buds2:{hw:.5,hd:.5,r:.21,rr:.18,H:.55,LH:.21,dome:.02,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},buds2pro:{hw:.5,hd:.5,r:.2,rr:.16,H:.54,LH:.21,dome:.012,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1},fe:{hw:.5,hd:.5,r:.2,rr:.15,H:.54,LH:.2,dome:0,well:{x:.2,rx:.17,ry:.19,rz:.285,z:.06},ledOut:!1}},ap=.014;function Z_(n){let e=Y_[n],{hw:t,hd:i,r:s,rr:o,H:r,LH:a,dome:c}=e,l=r-a,u=.03,h=.005,d=tt(t,i,s,0,r,o),f=(R,T,C)=>d(R,T,C)-(c?c*Math.max(0,Math.min(1,(T-l)/a))*Math.max(0,1-(R/t)**2):0),p=tt(t-u,i-u,s-u,l-.2,r-u-.01,Math.max(.02,o-u)),x=tt(t-u,i-u,s-u,l-.035,l+.2,.012),m=e.well,g=Yi(Ge(-m.x,l-.035,m.z),m.rx,m.ry,m.rz),y=Yi(Ge(m.x,l-.035,m.z),m.rx,m.ry,m.rz),b=ut(0,l-.035,-i+u+.1,t-u-.07,.022,.1,.015),E=ut(0,l*.42,-i,.05,.016,.03,.014),_=ut(0,l-h,i,.08,.012,.03,.009),v=(R,T,C)=>{let P=X(f(R,T,C),T-(l-h),.008);return P=X(P,-x(R,T,C),.008),P=ge(P,X(b(R,T,C),f(R,T,C),.004),.012),P=X(P,-Math.min(g(R,T,C),y(R,T,C)),.03),P=X(P,-E(R,T,C),.003),P=X(P,-_(R,T,C),.004),P},M=[Yi(Ge(-m.x,r-u-.005,m.z),m.rx*.82,.02,m.rz*.8),Yi(Ge(m.x,r-u-.005,m.z),m.rx*.82,.02,m.rz*.8)];return{C:e,HB:l,outer:f,base:v,lid:(R,T,C)=>{let P=X(X(f(R,T,C),l+h-T,.008),-p(R,T,C),.01);return P=X(P,-Math.min(M[0](R,T,C),M[1](R,T,C)),.012),P},W:m}}function $_(n,e,t){let i=Z_(n),{hw:s,hd:o,H:r}=i.C,a=i.HB,c=(E,_,v)=>i.outer(E,_,v)<-.012?1:0,l=.03,u=Ie(`gbp-${n}-case`,()=>Se(i.base,[-s-l,-l,-o-l],[s+l,a+.045,o+l],ap,{classify:c})),h=Ie(`gbp-${n}-lid`,()=>Se(i.lid,[-s-l,a-.02,-o-l],[s+l,r+.08,o+l],ap,{classify:c}).translate(0,-a,o)),d=new W;d.position.y=-1;let f=t(new N(u,[e.case,e.inner]),"case"),p=t(new N(h,[e.case,e.inner]),"case");d.add(f);let x=i.W;for(let E of[-1,1])for(let _ of[-.032,.032]){let v=a-.035-x.ry*Math.sqrt(Math.max(0,1-((E*x.x+_-E*x.x)/x.rx)**2-(-.215/x.rz)**2)),M=new N(new le(.009,.009,.01,14),e.gold);M.position.set(E*x.x+_,v+.004,x.z-.215),d.add(M)}let m=new W;m.position.set(0,a,-o),m.add(p),m.rotation.x=-1.9,d.add(m);let g=new N(new le(.03,.03,.3,24).rotateZ(Math.PI/2),e.hinge);g.position.set(0,a-.002,-o+.012),d.add(g);let y=new gt({color:0,toneMapped:!1}),b=new N(new Ct(.0085,14,10),y);return i.C.ledOut?(b.scale.z=.4,b.position.set(0,a*.55,o+.001)):(b.scale.y=.4,b.position.set(0,a-.033,o-.1)),d.add(b),b.userData.part="case",{caseGroup:d,lidPivot:m,leds:[b],HB:a,D:o*2,hd:o}}var cp=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function Ar(n="pro"){up[n]||(n="pro");let e=A_(n),t={},i=new W;i.name="galaxy-buds-"+n;let s=(C,P)=>{C.userData.part=P,C.castShadow=!0;let A=S=>{let I=S.clone();return S.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(I.onBeforeCompile=S.onBeforeCompile,I.customProgramCacheKey=S.customProgramCacheKey),I};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let S of[C.material].flat())(t[P]||=new Set).add(S);return C},{caseGroup:o,lidPivot:r,leds:a,HB:c,D:l}=$_(n,e,s);i.add(o);let u=.6,h={};for(let C of["L","R"]){let P=C==="R"?1:-1,A=new W;A.position.set(P*u,.12,.05);let S=new W,I=q_(n,C,e,s);I.group.scale.x=P,S.add(I.group),S.rotation.y=-P*.35,A.add(S),i.add(A),h[C]={...I,sideGroup:A,mount:S}}i.position.y=.1,i.scale.setScalar(1.3);let d=new $,f={},p=0,x=0,m=1,g=1,y="off",b=new $(16777215),E=0,_=0,v=0,M=(C,P,A)=>new V(C,P,A),w=[h.L.touch,h.R.touch],R=new Set([...h.L.micMats,...h.R.micMats]),T={root:i,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.32,.35,.35],ringScale:.55,views:{home:{az:.45,polar:1.28,r:6.4},sound:{az:.45,polar:1.28,r:6.4},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6},explode:{az:.6,polar:1.15,r:7.4},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(M(0,.06,0)),mics:()=>h.L.head.localToWorld(h.L.micPos.clone()),tips:()=>h.R.tipGroup.localToWorld(M(-.2,0,0)),case:()=>o.localToWorld(M(.38,c*.6,l/2)),driver:()=>h.R.driverGroup.localToWorld(M(0,.09,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,P){y=C,P&&b.set(P)},setMicGlow(C){_=C?1:0},thump(C=1){v=Math.max(v,C)},ripple(C,P,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,P)},swipe(C,P,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,P,0,A)},get exploded(){return p},update(C,P,A){let S=1-Math.pow(.0015,C);p+=(x-p)*S*.9;let I=cp(p);m+=(Math.max(g,I)-m)*S*.7,r.rotation.x=-1.9*cp(m);for(let D of["L","R"]){let F=h[D],L=D==="R"?1:-1,U=Math.sin(P*1.1+(L>0?0:1.7))*.03;F.sideGroup.position.set(L*(u+.3*I),.12+.3*I+U,.05),F.tipGroup.position.copy(F.tipBase).addScaledVector(F.tipDir,.3*I),F.driverGroup.visible=I>.02,F.driverGroup.position.copy(F.drvBase).addScaledVector(F.drvDir,.16*I);let G=1+v*.02;F.group.scale.set(L*G,G,G)}v*=Math.pow(.02,C);for(let[D,F]of Object.entries(t)){f[D]=(f[D]||0)+((T.hover===D?1:0)-(f[D]||0))*S,d.copy(T.accent).multiplyScalar(.13*f[D]);for(let L of F)L.emissive&&!R.has(L)&&L.emissive.copy(d)}for(let D of w){let F=D.material.uniforms;F.uTime.value=P,F.uColor.value.copy(T.accent),F.uHoverAmt.value+=((T.hover==="touch"?1:0)-F.uHoverAmt.value)*S,F.uEnabled.value+=((A.touchPanel?1:.15)-F.uEnabled.value)*S}E+=(_-E)*S;let H=E*(.55+.45*Math.sin(P*5));for(let D of R)D.emissive.copy(T.accent).multiplyScalar(H*1.2+.13*(f.mics||0));a.forEach(D=>{let F=0;y==="connected"?F=.9:y==="pairing"?F=Math.sin(P*12)>0?1:0:y==="charging"&&(F=.4+.6*(.5+.5*Math.sin(P*2))),D.material.color.copy(b).multiplyScalar(F*3)})}};return i.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...w.filter(C=>!T.pickables.includes(C))),T}var XA=Vt(512,.7),Zt=(n,e,t)=>new V(n,e,t),Cr=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function K_(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new en(t);return i.colorSpace=Nt,i.anisotropy=4,i}var J_=(n,e,t=9)=>K_(128,(i,s)=>{i.fillStyle=n,i.fillRect(0,0,s,s),i.fillStyle=e;for(let o=0,r=t/2;r<s;r+=t*.87,o++)for(let a=(o%2?t/2:0)+t/2;a<s;a+=t)i.beginPath(),i.arc(a,r,t*.28,0,Math.PI*2),i.fill()}),Pr={buds3pro:{pro:!0,hasTip:!0,glass:{roughness:.03,transmission:1,tint:15002094,attDist:.55},tab:[2907391,16742958]},buds3:{pro:!1,hasTip:!1,glass:{roughness:.16,transmission:1,tint:14015200,attDist:.4},tab:[2907391,16742958]}};function hp(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness??0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-gb3",t}function j_(n){let e=Pr[n],t=new pe({color:11844033,metalness:1,roughness:.3,clearcoat:.35,clearcoatRoughness:.18,envMapIntensity:1});return{bud:e.pro?hp(t,{color:723983,roughness:.1,metalness:.2,clearcoat:1}):t,case:hp(new pe({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),{color:460552,roughness:.7,metalness:0,clearcoat:0}),metal:new pe({color:11449275,metalness:1,roughness:.34,clearcoat:.3,clearcoatRoughness:.24,envMapIntensity:1}),insert:new pe({color:9278363,metalness:.28,roughness:.48,clearcoat:.18,clearcoatRoughness:.32}),glass:new pe({color:10266806,metalness:0,roughness:.28,transparent:!0,opacity:.26,transmission:.46,ior:1.45,thickness:.035,attenuationColor:new $(6714246),attenuationDistance:1.2,specularIntensity:.16,envMapIntensity:.1,clearcoat:0,depthWrite:!1,side:Qn}),dark:new me({color:328966,roughness:.9}),silicone:new pe({side:Pt,color:2434602,roughness:.5,sheen:.5,sheenColor:new $(7041152),sheenRoughness:.5}),grille:new me({map:J_("#2a2c30","#050506",7),roughness:.75,metalness:.2}),copper:new pe({color:13145208,metalness:.9,roughness:.32}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function fp(n,e,t,i){let s=e.x-n.x,o=e.y-n.y,r=e.z-n.z,a=s*s+o*o+r*r,c=t-i,l=a-c*c,u=1/a;return(h,d,f)=>{let p=h-n.x,x=d-n.y,m=f-n.z,g=p*s+x*o+m*r,y=g-a,b=p*a-s*g,E=x*a-o*g,_=m*a-r*g,v=b*b+E*E+_*_,M=g*g*a,w=y*y*a,R=Math.sign(c)*c*c*v;return Math.sign(y)*l*w>R?Math.sqrt(v+w)*u-i:Math.sign(g)*l*M<R?Math.sqrt(v+M)*u-t:(Math.sqrt(v*l*u)+g*c)*u-t}}function Q_(n,e,t,i,s,o,r,a){return(c,l,u)=>{let h=c-n.x,d=l-n.y,f=u-n.z,p=Math.abs(h*e.x+d*e.y+f*e.z)-s+a,x=Math.abs(h*t.x+d*t.y+f*t.z)-o+a,m=Math.abs(h*i.x+d*i.y+f*i.z)-r+a;return Math.hypot(Math.max(p,0),Math.max(x,0),Math.max(m,0))+Math.min(Math.max(p,x,m),0)-a}}function dp(n,e,t,i,s,o,r,a=.004){return(c,l,u)=>{let h=c-n.x,d=l-n.y,f=u-n.z,p=(h*e.x+d*e.y+f*e.z)/s,x=(h*t.x+d*t.y+f*t.z)/o,m=Math.abs(h*i.x+d*i.y+f*i.z),y=(Math.hypot(p,x)-1)*Math.min(s,o)+a,b=m-r+a;return Math.min(Math.max(y,b),0)+Math.hypot(Math.max(y,0),Math.max(b,0))-a}}function ev(n,e,t=.002){return Zt(n(e.x+t,e.y,e.z)-n(e.x-t,e.y,e.z),n(e.x,e.y+t,e.z)-n(e.x,e.y-t,e.z),n(e.x,e.y,e.z+t)-n(e.x,e.y,e.z-t)).normalize()}function Pu(n,e,t,i=Zt(1,0,0)){let s=et(n,e,t.clone().normalize(),1),o=ev(n,s),r=i.clone().addScaledVector(o,-i.dot(o)).normalize(),a=new V().crossVectors(o,r).normalize();return{p:s,n:o,u:r,v:a}}var sl=(n,e,t)=>new wt().setFromRotationMatrix(new Ze().makeBasis(n,e,t)),tv=.0052,Iu={buds3pro:{tx:.095,tz:.1,top:.06,bot:-.54},buds3:{tx:.088,tz:.094,top:.06,bot:-.5}};function pp(n){let{tx:e,tz:t,top:i,bot:s}=Iu[n],o=ut(0,(i+s)/2,0,e,(i-s)/2,t,.022),r=.034,a=Math.SQRT1_2,c=Math.hypot(.11,.065),l=Math.hypot(.07,.06),u=[.11/c,-.065/c],h=[.07/l,-.06/l],d=u[0]*e+u[1]*(s+.11),f=h[0]*t+h[1]*(s+.07);return(p,x,m)=>{let g=o(p,x,m),y=Math.abs(p),b=Math.abs(m);return g=X(g,(y+b)*a-(e+t-r)*a,.01),g=X(g,u[0]*y+u[1]*x-d,.007),g=X(g,h[0]*b+h[1]*x-f,.007),g}}function nv(){let{tx:n,tz:e,top:t,bot:i}=Iu.buds3pro,s=pp("buds3pro"),o=Zt(0,.05,0),r=Zt(.2,.034,.01),a=fp(o,r,.2,.092),c=Fe(.2,.034,.01,.28,.028,.013,.066),l=(b,E,_)=>X(ge(a(b,E,_),c(b,E,_),.03),-b-n,.012),u=(b,E,_)=>ge(s(b,E,_),l(b,E,_),.011),h=Pu(u,Zt(.03,.05,0),Zt(.2,.78,.6),Zt(1,0,0)),d=Q_(h.p,h.u,h.v,h.n,.034,.024,.011,.008),f=-.023,p=-.46,x=-.01,m=Fe(f,p,e,f,x,e,.0125);return{f:(b,E,_)=>{let v=X(u(b,E,_),-d(b,E,_),.004);return v=X(v,-m(b,E,_),.003),v},base:u,mix:(b,E,_,v,M,w)=>Cr(.8,.95,w)*Cr(-.01,-.003,b)*(1-Cr(.044,.056,b))*(1-Cr(0,.03,E))*Cr(i+.04,i+.07,E),V0:h,sx:f,sy0:p,sy1:x,tx:n,tz:e,top:t,bot:i,tipAt:Zt(.255,.03,.012)}}function iv(){let{tx:n,tz:e,top:t,bot:i}=Iu.buds3,s=pp("buds3"),o=fp(Zt(.035,.07,0),Zt(.15,.1,.004),.2,.158),r=(f,p,x)=>X(o(f,p,x),-f-n,.014),a=(f,p,x)=>ge(s(f,p,x),r(f,p,x),.011),c=Pu(a,Zt(.07,.05,0),Zt(1,-.12,.2),Zt(0,1,0)),l=dp(c.p,c.u,c.v,c.n,.115,.082,.014),u=Pu(a,Zt(0,.1,0),Zt(-.42,.5,.75),Zt(0,1,0)),h=dp(u.p,u.u,u.v,u.n,.022,.022,.012,.003);return{f:(f,p,x)=>X(X(a(f,p,x),-l(f,p,x),.005),-h(f,p,x),.003),base:a,Vt:c,M0:u,tx:n,tz:e,top:t,bot:i}}function sv(n,e){let t=new W,i=[new se(.03,0)],s=.17;for(let a=0;a<=26;a++){let c=a/26;i.push(new se(.056+.068*Math.sin(Math.min(1,c*1.05)*Math.PI*.56)*(.65+.35*Math.min(1,c*4)),c*s))}for(let a=1;a<=8;a++){let c=a/8*Math.PI*.5;i.push(new se(.118-.032*Math.sin(c)-.026*(a/8),s+.012*Math.sin(c)-.004))}let o=e(new N(new ot(i,56).rotateZ(-Math.PI/2),n.silicone),"tips");o.scale.set(1,1,.9);let r=new N(new dt(.056,28).rotateY(Math.PI/2),n.grille);return r.position.x=s-.01,t.add(o,r),t}function ov(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.095,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.04,.04,.034,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.rotation.y=Math.PI,t.visible=!1,t}function rv(n,e,t,i){let s=Pr[n],o=s.pro?nv():iv(),{tx:r,tz:a,bot:c}=o,l=Ie(`gb3-${n}-bud`,()=>Se(o.f,[-.17,c-.04,-.25],[.34,.31,.25],tv,s.pro?{mix:o.mix}:{})),u=new W,h=i(new N(l,t.bud),"mics");u.add(h);let d=new me({color:328966,roughness:.9,emissive:new $(0)});d.map=t.grille.map;let f=[],p=w=>(w.userData.part="mics",u.add(w),f.push(w),w),x=Zt(0,-.65,.76).normalize(),m=Zt(0,c+.036,a-.012),g=et(o.f,m.clone().addScaledVector(x,-.04),x,.2),y=sl(Zt(1,0,0),new V().crossVectors(x,Zt(1,0,0)).normalize(),x),b=new N(new nn(.05,.026,.006),new me({color:Pr[n].tab[e==="R"?1:0],roughness:.45}));b.quaternion.copy(y),b.position.copy(g).addScaledVector(x,5e-4),u.add(b);for(let w of[-.052,.052]){let R=new N(new dt(.0075,12),d);R.quaternion.copy(y),R.position.copy(g).add(Zt(w*.5,.012,.004)).addScaledVector(x,8e-4),p(R)}let E=null,_;if(s.pro){let w=new N(new Un(.056,.04),d);w.quaternion.copy(sl(o.V0.u,o.V0.v,o.V0.n)),w.position.copy(o.V0.p).addScaledVector(o.V0.n,-.0075),p(w);let R=o.sy1-o.sy0;E=new N(new st(.0085,R-.017,4,10),new gt({color:16777215,toneMapped:!1})),E.scale.z=.5,E.position.set(o.sx,(o.sy0+o.sy1)/2,a-.0065),u.add(E),_=new W;let T=sv(t,i);_.add(T),_.position.copy(o.tipAt)}else{_=new W;let w=i(new N(new dt(1,40),t.grille.clone()),"tips");w.scale.set(.098,.067,1),w.quaternion.copy(sl(o.Vt.u,o.Vt.v,o.Vt.n)),w.position.copy(o.Vt.p).addScaledVector(o.Vt.n,-.0125),_.add(w);let R=new N(new dt(.02,20),d);R.quaternion.copy(sl(o.M0.u,o.M0.v,o.M0.n)),R.position.copy(o.M0.p).addScaledVector(o.M0.n,-.0105),p(R)}u.add(_);let v=new N(Ot(r*.62,.2,4,()=>0,{rings:10,seg:64}),kt([4,22]));v.position.set(0,-.22,a+.0015),v.userData.part="touch",v.userData.side=e==="R"?1:0,v.renderOrder=2,u.add(v);let M=ov(t,i);return M.position.set(.12,.03,.01),u.add(M),{group:u,head:h,tipGroup:_,driverGroup:M,touch:v,micMat:d,strip:E,tipBase:_.position.x,drvBase:M.position.x}}var mp={buds3pro:{hw:.72,hd:.6,r:.34,rr:.26,H:1.14,LH:.58,bx:.165},buds3:{hw:.72,hd:.58,r:.32,rr:.26,H:1.1,LH:.54,bx:.17}},Au=.0085,Zi=.036;function av(n){let e=mp[n],{hw:t,hd:i,r:s,rr:o,H:r,LH:a}=e,c=r-a,l=.005,u=tt(t,i,s,0,r,o),h=(x,m,g)=>{let y=1-.03*Math.max(0,Math.min(1,(c-m)/c));return u(x/y,m,g/y)*y},d=tt(t-Zi,i-Zi,s-Zi,c-.2,r-Zi-.01,Math.max(.03,o-Zi));return{C:e,HB:c,outer:h,base:(x,m,g)=>X(h(x,m,g),m-(c-l),.008),lid:(x,m,g)=>X(X(h(x,m,g),c+l-m,.008),-d(x,m,g),.01)}}function cv(n){let{hw:e,hd:t,r:i}=n.C,s=n.HB-.04,o=n.HB+.075,r=tt(e-Zi-.024,t-Zi-.024,i-Zi-.024,s,o,.075),a=[-1,1].map(l=>{let u=l*.245,h=ut(u,o+.002,.15,.19,.075,.19,.075),d=Fe(u,o+.003,.04,l*.46,o+.003,-.28,.088);return(f,p,x)=>ge(h(f,p,x),d(f,p,x),.045)});return{f:(l,u,h)=>X(r(l,u,h),-Math.min(a[0](l,u,h),a[1](l,u,h)),.018),y1:o}}function lv(n,e,t){let i=av(n),{hw:s,hd:o,H:r,r:a}=i.C,c=i.HB,l=.03,u=Ie(`gb3-${n}-case`,()=>Se(i.base,[-s-l,-l,-o-l],[s+l,c+.12,o+l],Au)),h=cv(i),d=Ie(`gb3-${n}-tray`,()=>Se(h.f,[-s,c-.04,-o],[s,h.y1+.03,o],Au)),f=c+.07,p=Ie(`gb3-${n}-lid`,()=>Se(i.lid,[-s-l,c-.02,-o-l],[s+l,r+.08,o+l],Au,{classify:(w,R,T)=>R<f?1:0}).translate(0,-c,o)),x=new W;x.position.y=-1;let m=t(new N(u,e.metal),"case"),g=t(new N(d,e.insert),"case"),y=t(new N(p,[e.glass,e.metal]),"case");x.add(m,g);let b=new W;b.position.set(0,c,-o),b.add(y),b.rotation.x=-1.9,x.add(b);for(let w of[-1,1])for(let R of[-.02,.02]){let T=new N(new le(.008,.008,.01,12),e.copper);T.position.set(w*.43,h.y1+.008,-.24+R),x.add(T)}let E=new gt({color:0,toneMapped:!1}),_=c*.46,v=et(i.base,Zt(0,_,0),Zt(0,0,1),1).z,M=new N(new Ct(.0105,16,10),E);return M.scale.z=.35,M.position.set(0,_,v+5e-4),M.userData.part="case",x.add(M),{caseGroup:x,lidPivot:b,leds:[M],HB:c,D:o*2}}function Hu(n="buds3pro"){Pr[n]||(n="buds3pro");let e=Pr[n],t=j_(n),i={},s=new W;s.name="galaxy-"+n;let o=(F,L)=>{F.userData.part=L,F.castShadow=!0;let U=G=>{let q=G.clone();return G.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(q.onBeforeCompile=G.onBeforeCompile,q.customProgramCacheKey=G.customProgramCacheKey),q};F.material=Array.isArray(F.material)?F.material.map(U):U(F.material);for(let G of[F.material].flat())(i[L]||=new Set).add(G);return F},{caseGroup:r,lidPivot:a,leds:c,HB:l,D:u}=lv(n,t,o);s.add(r);let h=mp[n].bx,d=-1+l+.13,f={};for(let F of["L","R"]){let L=F==="R"?1:-1,U=new W;U.position.set(L*.245,d,.15);let G=new W,q=rv(n,F,t,o);q.group.scale.x=L,G.add(q.group);let J=new sn;J.position.set(L*.15,-.13,0),G.add(J),U.add(G),s.add(U),f[F]={...q,sideGroup:U,mount:G,shieldAnchor:J,shieldSize:[.5,.56,.4]}}s.position.y=.1,s.scale.setScalar(1);let p=new $,x={},m=0,g=0,y=0,b=0,E=1,_=1,v="off",M=new $(16777215),w=0,R=0,T=0,C=[f.L.touch,f.R.touch],P=new Set([f.L.micMat,f.R.micMat]),A=new $(15397375),S=new $,I=new $(16773336),H=new $(14412031),D={root:s,sides:f,parts:i,touchPanel:f.R.touch,touchPanels:C,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.5,.56,.4],ringScale:.8,views:{home:{az:.45,polar:1.28,r:7.4},sound:{az:.45,polar:1.28,r:7.4},controls:{az:.3,polar:1.3,r:5.2},device:{az:-.35,polar:1.12,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>f.R.touch.localToWorld(Zt(0,.05,.01)),mics:()=>f.L.head.localToWorld(Zt(0,-.46,.1)),tips:()=>f.R.tipGroup.localToWorld(Zt(.12,0,0)),case:()=>r.localToWorld(Zt(.42,l*.46,u/2)),driver:()=>f.R.driverGroup.localToWorld(Zt(0,.09,0))},setExplode(F){g=F?1:0},toggleSwivel(){_=_?0:1},setExtend(){},setShowcase(F){b=F?1:0},setLed(F,L){v=F,L&&M.set(L)},setMicGlow(F){R=F?1:0},thump(F=1){T=Math.max(T,F)},ripple(F,L,U){(U||D.touchPanel).material.uniforms.uRipple.value.set(F.x,F.y,L)},swipe(F,L,U){for(let G of C)G.material.uniforms.uSwipe.value.set(F,L,0,U)},get exploded(){return m},update(F,L,U){let G=1-Math.pow(.0015,F);m+=(g-m)*G*.9,y+=(b-y)*G*.9;let q=Cu(m),J=Math.max(q,Cu(y)*.8);E+=(Math.max(_,J)-E)*G*.7,a.rotation.x=-1.9*Cu(E);for(let te of["L","R"]){let ne=f[te],fe=te==="R"?1:-1,de=J*Math.sin(L*1.1+(fe>0?0:1.7))*.03;ne.sideGroup.position.set(fe*(.245+.42*J),d+.62*J+de,.15+.1*J),ne.mount.rotation.set(1.08*(1-q),-fe*.95*J,0),ne.tipGroup.position.x=ne.tipBase+(e.pro?.3:.1)*q,ne.driverGroup.visible=q>.02,ne.driverGroup.position.x=ne.drvBase+.2*q;let Be=1+T*.02;ne.group.scale.set(fe*Be,Be,Be)}T*=Math.pow(.02,F);for(let[te,ne]of Object.entries(i)){x[te]=(x[te]||0)+((D.hover===te?1:0)-(x[te]||0))*G,p.copy(D.accent).multiplyScalar(.13*x[te]);for(let fe of ne)fe.emissive&&!P.has(fe)&&fe.emissive.copy(p)}for(let te of C){let ne=te.material.uniforms;ne.uTime.value=L,ne.uColor.value.copy(D.accent),ne.uHoverAmt.value+=((D.hover==="touch"?1:0)-ne.uHoverAmt.value)*G,ne.uEnabled.value+=((U.touchPanel?1:.15)-ne.uEnabled.value)*G}w+=(R-w)*G;let K=w*(.55+.45*Math.sin(L*5));for(let te of P)te.emissive.copy(D.accent).multiplyScalar(K*1.4+.13*(x.mics||0));if(c.forEach(te=>{let ne=0;v==="connected"?ne=.9:v==="pairing"?ne=Math.sin(L*12)>0?1:0:v==="charging"&&(ne=.4+.6*(.5+.5*Math.sin(L*2))),te.material.color.copy(M).multiplyScalar(ne*3)}),e.pro){let te=U.noiseMode;S.copy(A).lerp(te==="ambient"?I:H,te==="off"?0:.5);let ne=te==="off"?1.1:1.8+.2*Math.sin(L*1.4);v==="pairing"?ne=Math.sin(L*12)>0?3:.3:v==="charging"?ne=1+1.4*(.5+.5*Math.sin(L*2)):v==="connected"&&S.lerp(M,.25);for(let fe of["L","R"])f[fe].strip.material.color.copy(S).multiplyScalar(ne)}}};return s.traverse(F=>{F.isMesh&&F.userData.part&&D.pickables.push(F)}),D.pickables.push(...C.filter(F=>!D.pickables.includes(F))),D}var Cu=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var Fu=(n,e)=>Ie(n,()=>{let t=performance.now(),i=e();return console.log(n,Math.round(performance.now()-t),"ms"),i}),Ke=1/40,uv=Vt(512,.7),Ki=(n,e,t)=>new V(n,e,t),ol=n=>Math.max(0,Math.min(1,n)),hv=(n,e,t)=>{let i=ol((t-n)/(e-n));return i*i*(3-2*i)};function Ep(n,e,t,{repeat:i=!1,aniso:s=4}={}){let o=document.createElement("canvas");o.width=n,o.height=e,t(o.getContext("2d"),n,e);let r=new en(o);return r.colorSpace=Nt,r.anisotropy=s,i&&(r.wrapS=r.wrapT=On),r}var dv=()=>Ep(64,64,(n,e,t)=>{n.fillStyle="#050607",n.fillRect(0,0,e,t),n.strokeStyle="#252a30",n.lineWidth=5;for(let i=-t;i<=e+t;i+=16)n.beginPath(),n.moveTo(i,0),n.lineTo(i+t,t),n.stroke(),n.beginPath(),n.moveTo(i+t,0),n.lineTo(i,t),n.stroke()},{repeat:!0,aniso:8}),fv=n=>Ep(128,128,(e,t,i)=>{e.clearRect(0,0,t,i),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.arc(t/2,i/2,t*.46,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.beginPath(),e.arc(t/2,i/2,t*.45,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,0.55)",e.font="bold 70px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,i/2+4)}),Mp={black:{shell:{color:855569,metalness:.18,roughness:.2,clearcoat:1,clearcoatRoughness:.12},matte:{color:1908258,metalness:0,roughness:.5,bump:.12},caseOuter:{color:987155,metalness:.25,roughness:.16,clearcoat:1,clearcoatRoughness:.05},caseIn:{color:723982,metalness:0,roughness:.92,bump:.1},gold:13214298},bronze:{shell:{color:12944488,metalness:.9,roughness:.14,clearcoat:1,clearcoatRoughness:.05},matte:{color:8212293,metalness:0,roughness:.55,bump:.12},caseOuter:{color:10907228,metalness:.5,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},caseIn:{color:9330517,metalness:0,roughness:.6,bump:.2},gold:14726250}};function Lu(n){return new pe({color:n.color,roughness:n.roughness,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?uv:null,bumpScale:n.bump||0})}function pv(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uMetal2={value:e.metalness||0},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"gbl-twoTone",t}function mv(n){let e=Mp[n];return{shell:pv(Lu(e.shell),e.matte),case:Lu(e.caseOuter),inner:Lu(e.caseIn),dark:new gt({color:329223,side:Pt,toneMapped:!1}),mesh:new gt({color:1975080,map:dv(),side:Pt,toneMapped:!1}),mic:new me({color:460809,roughness:.82,metalness:.1,emissive:0,side:Pt}),gold:new pe({color:e.gold,metalness:1,roughness:.25}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1}),hinge:new pe({color:e.caseOuter.color,metalness:.7,roughness:.3,clearcoat:.6})}}var Du={y:1.6,z:22,r:18.5};function bp(n,e){let t=n+5.4,i=e-.15,s=10.9,o=-.8,r=ol((t*s+i*o)/(s*s+o*o)),a=Math.hypot(t-s*r,i-o*r)-8.1,c=Math.hypot(n-Du.y,e-Du.z)-Du.r;return X(a,-c,.85)}var _p=(n,e,t,i,s,o,r)=>{let a=s-t,c=o-i,l=n-t,u=e-i,h=ol((l*a+u*c)/(a*a+c*c||1));return Math.hypot(l-a*h,u-c*h)-r},Zn={grille:[-6,3.9,-1.2,3.7,1.35],mic:[8.6,.6,.8],duct:[-8.6,-4.4,.4,-6.3,.7],ductHole:[-9.4,-4,1]},Ss={vent:[-6.4,-.9,-1.4,-.9,1.3],mic:[-3.4,3.4,.7],pad:[-9.4,-.9,-9.4,1.6,2.3],pins:[[-9.4,-.55],[-9.4,1.25]]},Uu={dir:Ki(-1,.22,-.08).normalize(),base:Ki(-4.8,5.4,-1.2),len:3.6,end:3.35,r:2.15,holeR:1.4},Nu=null;function vp(){if(Nu)return Nu;let{dir:n,base:e,len:t,end:i,r:s}=Uu,o=Fe(e.x,e.y-1,e.z,e.x+n.x*t,e.y-1+n.y*t,e.z+n.z*t,s),r=Fe(e.x,e.y+1,e.z,e.x+n.x*t,e.y+1+n.y*t,e.z+n.z*t,s),a=e.clone().addScaledVector(n,i),c=cn(0,-5.25,.45,7.35),l=cn(0,5.45,-.5,7.25),u=Fe(0,-5.25,.45,0,5.45,-.5,7.08),h=Fe(-48,1.4,43,48,1.4,43,36),d=(p,x,m)=>{let g=ge(ge(u(p,x,m),c(p,x,m),1.35),l(p,x,m),1.35);g=X(g,-h(p,x,m),.9);let y=ge(o(p,x,m),r(p,x,m),1.5);return y=X(y,(p-e.x)*n.x+(x-e.y)*n.y+(m-e.z)*n.z-i,.75),g=ge(g,y,1.55),g};return Nu={f:(p,x,m)=>{let g=d(p,x,m);if(g>2.5||g<-3.5)return g;let y=g,b=p-a.x,E=x-a.y,_=m-a.z,v=b*n.x+E*n.y+_*n.z,M=Math.hypot(b-n.x*v,E-n.y*v,_-n.z*v);return y=X(y,-Math.max(M-Uu.holeR,-1-v),.2),y},base:d}}function gv(n,e,t,i){let s=0,o=20*i;if(n(s,e,t)>0)return null;for(let r=0;r<30;r++){let a=(s+o)/2;n(a,e,t)<0?s=a:o=a}return(s+o)/2}function xv(n,e,t,i,s=.05){let o=Ki(n(e+s,t,i)-n(e-s,t,i),n(e,t+s,i)-n(e,t-s,i),n(e,t,i+s)-n(e,t,i-s));return o.length()?o.normalize():Ki(1,0,0)}function rl(n,e,t,{side:i=1,depth:s=.5,rings:o=6,seg:r=40,uvFn:a,reach:c=30}){let l=[],u=[],h=[],d=(g,y)=>{let b=gv(n,g,y,i);if(b===null)return null;let E=xv(n,b,g,y);return Ki(b,g,y).addScaledVector(E,-s)},f=(g,y)=>{let b=d(g,y)||Ki(i*5,g,y);l.push(b.x*Ke,b.y*Ke,b.z*Ke);let E=a(g,y);u.push(E[0],E[1])};f(t[0],t[1]);for(let g=0;g<r;g++){let y=g/r*Math.PI*2,b=Math.cos(y),E=Math.sin(y),_=0;for(;_<c&&e(t[0]+b*(_+.15),t[1]+E*(_+.15))<0;)_+=.15;for(let v=1;v<=o;v++)f(t[0]+b*_*(v/o),t[1]+E*_*(v/o))}let p=(g,y)=>1+g%r*o+(y-1);for(let g=0;g<r;g++){h.push(0,p(g,1),p(g+1,1));for(let y=1;y<o;y++)h.push(p(g,y),p(g,y+1),p(g+1,y+1),p(g,y),p(g+1,y+1),p(g+1,y))}let x=new zt;if(x.setAttribute("position",new Qe(l,3)),x.setAttribute("uv",new Qe(u,2)),x.setIndex(h),x.computeVertexNormals(),x.attributes.normal.getX(0)*i<0){let g=x.index.array;for(let y=0;y<g.length;y+=3){let b=g[y+1];g[y+1]=g[y+2],g[y+2]=b}x.computeVertexNormals()}return x}var gp={min:[-14,-14.5,-9.5],max:[9.5,16,9.5]};function yv(){return Fu("gbl-bud",()=>{let n=vp();return Se(n.f,gp.min,gp.max,.21,{uvScale:3*Ke,mix:t=>1-hv(-5.8,-2.4,t)}).scale(Ke,Ke,Ke)})}var Ev=(n,e=1/.55)=>(t,i)=>[(t-n[0])*e,(i-n[1])*e],al=(n,e)=>Fu(n,()=>e(vp()));var Mv=()=>al("gbl-grille-in",n=>rl(n.f,(e,t)=>_p(e,t,...Ss.vent)+.12,[(Ss.vent[0]+Ss.vent[2])/2,Ss.vent[1]],{side:-1,depth:.55,uvFn:Ev([0,0]),rings:5,seg:36})),Ou=(n,e,t)=>al(n,i=>rl(i.f,(s,o)=>Math.hypot(s-e[0],o-e[1])-e[2],[e[0],e[1]],{side:t,depth:1.3,uvFn:()=>[0,0],rings:2,seg:20})),bv=()=>Ou("gbl-mic-out",Zn.mic,1),_v=()=>Ou("gbl-duct-hole",Zn.ductHole,1),vv=()=>Ou("gbl-mic-in",Ss.mic,-1),wv=()=>al("gbl-duct",n=>rl(n.f,(e,t)=>_p(e,t,Zn.duct[0],Zn.duct[1],Zn.duct[2],Zn.duct[3],Zn.duct[4]),[(Zn.duct[0]+Zn.duct[2])/2,(Zn.duct[1]+Zn.duct[3])/2],{depth:.6,uvFn:()=>[0,0],rings:3,seg:30})),po={y:[-11.5,11],z:[-6.5,6.6]};function Tv(){return al("gbl-touch",n=>rl(n.f,(e,t)=>bp(e,t)+2.2,[-1,-.6],{depth:-.12,rings:14,seg:72,uvFn:(e,t)=>[(po.z[1]-t)/(po.z[1]-po.z[0]),(e-po.y[0])/(po.y[1]-po.y[0])]}))}function Sv(n,e,t,i){let s=new W,o=t(new N(yv(),e.shell),"mics");s.add(o);let r=new N(Tv(),kt([8,14]));r.userData.part="touch",r.userData.side=n==="R"?1:0,r.renderOrder=2,s.add(r);let a=e.mic,c=(_,v,M)=>{let w=new N(_,M);return w.userData.part=v,s.add(w),w};c(bv(),"mics",e.mic),c(_v(),"mics",e.mic),c(wv(),"mics",e.dark),c(vv(),"mics",e.dark);let l=new W,u=t(new N(Mv(),e.mesh),"tips");l.add(u);let{dir:h,base:d,end:f,holeR:p}=Uu,x=d.clone().addScaledVector(h,f),m=t(new N(new dt(p*Ke*.98,32),e.dark),"tips");m.quaternion.setFromUnitVectors(Ki(0,0,1),h),m.position.copy(x).addScaledVector(h,-.55).multiplyScalar(Ke);let g=new N(new dt(p*Ke*.8,24),e.mesh);g.quaternion.copy(m.quaternion),g.position.copy(x).addScaledVector(h,-.45).multiplyScalar(Ke),l.add(m,g),s.add(l);for(let[_,v]of Ss.pins){let M=new N(new le(.62*Ke,.62*Ke,.7*Ke,14).rotateZ(Math.PI/2),e.gold);M.position.set(-7.35*Ke,_*Ke,v*Ke),s.add(M)}let y=new W,b=[];for(let _=0;_<=16;_++)b.push(new se(.012+_/16*.138,-.02*Math.pow(1-_/16,1.5)));y.add(t(new N(new ot(b,48).rotateZ(Math.PI/2),e.driver),"driver"));let E=t(new N(new le(.095,.095,.04,32).rotateZ(Math.PI/2),e.magnet),"driver");return E.position.x=.035,y.add(E),y.position.set(-.04,-.02,.01),y.visible=!1,s.add(y),{group:s,head:o,tipGroup:l,driverGroup:y,stemGroup:new W,touch:r,micMat:a,tipBase:0,drvBase:y.position.x}}var $i={hw:25,hd:25,r:10.5,rr:4.6,H:27.8,LH:9.6,dome:.7,wall:2.6,deck:4.4};$i.HB=$i.H-$i.LH;var Bu=.25,Ir={x:10.4,z:-1.5,depth:9.6},mo=$i.HB-$i.deck;function Rv(n,e,t,i){let s=Ir.x-i,o=mo+e,r=Ir.z-t;return Ki(n==="R"?s:-s,o,r)}var Av=(n,e,t)=>bp(Ir.z-e,Ir.x-Math.abs(n))-t,Cv=(n,e,t,i)=>(s,o,r)=>{let a=Av(s,r,n)+i,c=Math.abs(o-(e+t)/2)-(t-e)/2+i;return Math.min(Math.max(a,c),0)+Math.hypot(Math.max(a,0),Math.max(c,0))-i};function Pv(){let{hw:n,hd:e,r:t,rr:i,H:s,LH:o,dome:r,wall:a,HB:c}=$i,l=tt(n,e,t,0,s,i),u=(y,b,E)=>l(y,b,E)-r*ol((b-c)/o)*Math.max(0,1-(y/n)**2)*Math.max(0,1-(E/e)**2)*1.6,h=tt(n-a,e-a,t-a,mo,c+6,1.3),d=Cv(.9,mo-Ir.depth,mo+8,3.2),f=ut(0,c+Bu,-e+8.4,11.6,1.1,1.7,.8),p=ut(0,6.2,-e,4.3,1.55,3,1.4),x=ut(0,c,-e+1.6,10.8,3.6,3.2,1);return{outer:u,base:(y,b,E)=>{let _=u(y,b,E);if(_>3)return _;let v=X(_,b-(c-Bu),.4);return v=X(v,-h(y,b,E),.6),v=X(v,-d(y,b,E),.8),v=X(v,-p(y,b,E),.2),v=X(v,-x(y,b,E),.3),v},lid:(y,b,E)=>{let _=u(y,b,E);if(_>3)return _;let v=X(_,c+Bu-b,.4);return v=X(v,-f(y,b,E),.3),v=X(v,-x(y,b,E),.3),v}}}function xp(n){let{hw:e,hd:t,H:i,HB:s}=$i,o=1.2;return Fu(`gbl-case-${n}`,()=>{let r=Pv(),a=(u,h,d)=>r.outer(u,h,d)<-.5?1:0,c=.4;return(n==="base"?Se(r.base,[-e-o,-o,-t-o],[e+o,s+.8,t+o],c,{classify:a,uvScale:3*Ke}):Se(r.lid,[-e-o,s-.8,-t-o],[e+o,i+1.6,t+o],c,{classify:a,uvScale:3*Ke}).translate(0,-s,t)).scale(Ke,Ke,Ke)})}function Iv(n,e){let{hd:t,HB:i}=$i,s=e(new N(xp("base"),[n.case,n.inner]),"case"),o=e(new N(xp("lid"),[n.case,n.inner]),"case"),r=new W;r.position.y=-1,r.add(s);for(let d of["L","R"])for(let[f,p]of Ss.pins){let x=Rv(d,-8.6,f,p),m=new N(new le(.6*Ke,.6*Ke,.5*Ke,14),n.gold);m.position.set(x.x*Ke,(x.y-.25)*Ke,x.z*Ke),r.add(m)}for(let[d,f]of[["L",-9.8],["R",9.8]]){let p=new N(new Un(4.6*Ke,4.6*Ke).rotateX(-Math.PI/2),new gt({map:fv(d),transparent:!0,depthWrite:!1,toneMapped:!1}));p.position.set(f*Ke,(mo+.05)*Ke,17.6*Ke),p.renderOrder=1,r.add(p)}let a=new N(new dt(.45*Ke,14).rotateX(-Math.PI/2),n.dark);a.position.set(0,(mo+.06)*Ke,14*Ke),r.add(a);let c=new W;c.position.set(0,i*Ke,-t*Ke),c.add(o);let l=new N(new nn(21*Ke,1.2*Ke,8.5*Ke),n.hinge);l.position.set(0,.55*Ke,-1.4*Ke),l.userData.part="case",c.add(l),c.rotation.x=-1.9,r.add(c);let u=new gt({color:0,toneMapped:!1}),h=new N(new Ct(.62*Ke,14,10),u);return h.scale.z=.4,h.position.set(0,i*.5*Ke,(t+.02)*Ke),h.userData.part="case",r.add(h),{caseGroup:r,lidPivot:c,leds:[h],HB:i*Ke,D:t*2*Ke}}function wp(n="black"){Mp[n]||(n="black");let e=mv(n),t={},i=new W;i.name="galaxy-buds-live";let s=(C,P)=>{C.userData.part=P,C.castShadow=!0;let A=S=>{let I=S.clone();return S.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(I.onBeforeCompile=S.onBeforeCompile,I.customProgramCacheKey=S.customProgramCacheKey),I};C.material=Array.isArray(C.material)?C.material.map(A):A(C.material);for(let S of[C.material].flat())(t[P]||=new Set).add(S);return C},{caseGroup:o,lidPivot:r,leds:a,HB:c,D:l}=Iv(e,s);i.add(o);let u=.7,h={};for(let C of["L","R"]){let P=C==="R"?1:-1,A=new W;A.position.set(P*u,.12,.05);let S=new W,I=Sv(C,e,s,n);I.group.scale.x=P,S.add(I.group),S.rotation.y=-P*.35,A.add(S),i.add(A),h[C]={...I,sideGroup:A,mount:S}}i.position.y=.1,i.scale.setScalar(1.12);let d=new $,f={},p=0,x=0,m=1,g=1,y="off",b=new $(16777215),E=0,_=0,v=0,M=(C,P,A)=>new V(C,P,A),w=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T={root:i,sides:h,parts:t,touchPanel:h.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.3,.5,.34],ringScale:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>h.R.touch.localToWorld(M(7.4*Ke,0,0)),mics:()=>h.L.head.localToWorld(M(7*Ke,Zn.mic[0]*Ke,Zn.mic[1]*Ke)),tips:()=>h.R.group.localToWorld(M(-8.6*Ke,-3.7*Ke,-.9*Ke)),case:()=>o.localToWorld(M(.35,c*.5,l/2)),driver:()=>h.R.driverGroup.localToWorld(M(0,.1,0))},setExplode(C){x=C?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(C,P){y=C,P&&b.set(P)},setMicGlow(C){_=C?1:0},thump(C=1){v=Math.max(v,C)},ripple(C,P,A){(A||T.touchPanel).material.uniforms.uRipple.value.set(C.x,C.y,P)},swipe(C,P,A){T.touchPanel.material.uniforms.uSwipe.value.set(C,P,0,A)},get exploded(){return p},update(C,P,A){let S=1-Math.pow(.0015,C);p+=(x-p)*S*.9;let I=yp(p);m+=(Math.max(g,I)-m)*S*.7,r.rotation.x=-1.9*yp(m);for(let D of["L","R"]){let F=h[D],L=D==="R"?1:-1,U=Math.sin(P*1.1+(L>0?0:1.7))*.03;F.sideGroup.position.set(L*(u+.3*I),.12+.3*I+U,.05),F.tipGroup.position.x=F.tipBase-.32*I,F.driverGroup.visible=I>.02,F.driverGroup.position.x=F.drvBase-.2*I;let G=1+v*.02;F.group.scale.set(L*G,G,G)}v*=Math.pow(.02,C);for(let[D,F]of Object.entries(t)){f[D]=(f[D]||0)+((T.hover===D?1:0)-(f[D]||0))*S,d.copy(T.accent).multiplyScalar(.13*f[D]);for(let L of F)L.emissive&&!R.has(L)&&L.emissive.copy(d)}for(let D of w){let F=D.material.uniforms;F.uTime.value=P,F.uColor.value.copy(T.accent),F.uHoverAmt.value+=((T.hover==="touch"?1:0)-F.uHoverAmt.value)*S,F.uEnabled.value+=((A.touchPanel?1:.15)-F.uEnabled.value)*S}E+=(_-E)*S;let H=E*(.55+.45*Math.sin(P*5));for(let D of R)D.emissive.copy(T.accent).multiplyScalar(H*1.2+.13*(f.mics||0));a.forEach(D=>{let F=0;y==="connected"?F=.9:y==="pairing"?F=Math.sin(P*12)>0?1:0:y==="charging"&&(F=.4+.6*(.5+.5*Math.sin(P*2))),D.material.color.copy(b).multiplyScalar(F*3)})}};return i.traverse(C=>{C.isMesh&&C.userData.part&&T.pickables.push(C)}),T.pickables.push(...w.filter(C=>!T.pickables.includes(C))),T}var yp=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var yt=(n,e,t)=>new V(n,e,t),cl=.0056,Tp=.0105,Rs=(n,e)=>(n.quaternion.setFromUnitVectors(yt(0,1,0),e.clone().normalize()),n),Sp=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function ll(n,e,t,{srgb:i=!0}={}){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let o=new en(s);return i&&(o.colorSpace=Nt),o.anisotropy=4,o}var Gu=(n,e,t,i,s,o)=>{n.beginPath(),n.moveTo(e+o,t),n.arcTo(e+i,t,e+i,t+s,o),n.arcTo(e+i,t+s,e,t+s,o),n.arcTo(e,t+s,e,t,o),n.arcTo(e,t,e+i,t,o),n.closePath()};function Hv(n){return ll(160,640,(e,t,i)=>{e.fillStyle="#42464e",e.fillRect(0,0,t,i);let s=e.createLinearGradient(0,0,t,0);if(s.addColorStop(0,"rgba(255,255,255,0.10)"),s.addColorStop(.5,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=s,e.fillRect(0,0,t,i),n==="grille"){e.fillStyle="#08090a";for(let[o,r]of[[34,96],[i-96,i-34]])for(let a=o,c=0;a<r;a+=9,c++)for(let l=40+c%2*6;l<t-36;l+=12)e.beginPath(),e.arc(l,a,2.6,0,7),e.fill();return}e.save(),n==="oval"?(e.beginPath(),e.ellipse(t/2,i*.42,t*.38,i*.34,0,0,7),e.clip()):(Gu(e,14,14,t-28,i*.66,46),e.clip()),e.strokeStyle="rgba(235,240,250,0.78)",e.lineWidth=4;for(let o=-i;o<i*1.2;o+=12)e.beginPath(),e.moveTo(-10,o+60),e.lineTo(t+10,o-70),e.stroke();e.restore()})}var Rp=(n,e)=>ll(128,128,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i),t.fillStyle=e;for(let s=0,o=4;o<i;o+=7,s++)for(let r=s%2*4+3;r<i;r+=8)t.beginPath(),t.arc(r,o,2.3,0,7),t.fill()}),Lv=()=>ll(512,128,(n,e,t)=>{n.fillStyle="#000",n.fillRect(0,0,e,t),n.strokeStyle="#fff",n.lineWidth=3;for(let i=-t;i<e+t;i+=8)n.beginPath(),n.moveTo(i,t),n.lineTo(i+t*.7,0),n.stroke()},{srgb:!1}),Ap=()=>ll(512,384,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#0c1126"),i.addColorStop(1,"#1b2347"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=n.createRadialGradient(e*.72,t*.2,0,e*.72,t*.2,e*.55);s.addColorStop(0,"rgba(90,140,255,0.45)"),s.addColorStop(1,"rgba(90,140,255,0)"),n.fillStyle=s,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,255,0.55)";for(let r=0;r<4;r++)n.beginPath(),n.arc(30+r*22,28,5,0,7),n.fill();n.fillStyle="rgba(190,210,255,0.5)",Gu(n,e*.22,t*.22,e*.56,t*.16,16),n.fill(),n.fillStyle="rgba(190,210,255,0.22)",Gu(n,e*.3,t*.44,e*.4,t*.05,8),n.fill();let o=[[.27,"#6fe3a1",.85],[.5,"#8fb6ff",.55],[.73,"#6fe3a1",1]];for(let[r,a,c]of o)n.lineWidth=12,n.strokeStyle="rgba(255,255,255,0.14)",n.beginPath(),n.arc(e*r,t*.68,44,0,7),n.stroke(),n.strokeStyle=a,n.lineCap="round",n.beginPath(),n.arc(e*r,t*.68,44,-Math.PI/2,-Math.PI/2+Math.PI*2*c),n.stroke();n.fillStyle="rgba(255,255,255,0.3)";for(let r=0;r<5;r++)n.beginPath(),n.arc(e/2+(r-2)*16,t-24,r===2?5:3.5,0,7),n.fill()}),zu={"jbl-tour-pro":{black:{label:"Black",body:1513499,case:1710878,inner:855311,tip:1776671},latte:{label:"Latte",body:11905433,case:12365984,inner:10129281,tip:13616824}},"jbl-live-beam":{black:{label:"Black",body:3026997,case:2961204,inner:1710878,tip:2303016},green:{label:"Green",body:2058840,case:2254166,inner:1722944,tip:1920322},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-buds":{black:{label:"Black",body:3158583,case:3092790,inner:1776672,tip:2829360},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692},sand:{label:"Sand",body:12562072,case:12759711,inner:13681587,tip:14471876}},"jbl-live-flex":{black:{label:"Black",body:723982,case:2961204,inner:1710878,tip:2303016},sand:{label:"Sand",body:11574404,case:12759711,inner:13681587,tip:14471876},blue:{label:"Blue",body:3096736,case:3030940,inner:2832515,tip:3095692}}},Dv={"jbl-tour-pro":{metalness:.25,roughness:.5,clearcoat:.1,clearcoatRoughness:.5,bump:.1},"jbl-live-beam":{metalness:.5,roughness:.5,clearcoat:.2,clearcoatRoughness:.4,bump:.12},"jbl-live-buds":{metalness:.55,roughness:.4,clearcoat:.25,clearcoatRoughness:.35,bump:.12},"jbl-live-flex":{metalness:0,roughness:.12,clearcoat:1,clearcoatRoughness:.05,bump:0}};function Nv(n){let e=zu[n].black,t=Dv[n],i=Vt(512,.7),s=(r,a)=>(r.userData.role=a,r),o=n==="jbl-tour-pro";return{body:s(new pe({color:e.body,metalness:t.metalness,roughness:t.roughness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,bumpMap:t.bump?i:null,bumpScale:t.bump}),"body"),plate:new pe({color:16777215,map:Hv(o?"grille":n==="jbl-live-buds"?"oval":"pill"),metalness:o?.3:.55,roughness:o?.4:.16,clearcoat:1,clearcoatRoughness:.05}),case:s(new pe({color:zu[n].black.case,metalness:o?.35:.6,roughness:o?.5:.38,clearcoat:o?.05:.2,clearcoatRoughness:.4,bumpMap:i,bumpScale:.1}),"case"),inner:s(new pe({color:e.inner,roughness:o?.7:.55,clearcoat:.1,bumpMap:i,bumpScale:.2}),"inner"),silicone:s(new pe({side:Pt,color:e.tip,roughness:.5,sheen:.5,sheenColor:new $(7041152),sheenRoughness:.5}),"tip"),dark:new me({color:328966,roughness:.9}),mic:new me({color:657932,roughness:.8,emissive:new $(0)}),steel:new pe({color:12172742,metalness:1,roughness:.28}),copper:new pe({color:12946274,metalness:1,roughness:.28}),gold:new pe({color:14264671,metalness:1,roughness:.25}),seam:new pe({color:13225172,metalness:1,roughness:.18}),speaker:new me({map:Rp("#8f939b","#23252a"),metalness:.6,roughness:.45}),micMesh:new me({map:Rp("#9ea2aa","#1a1b1e"),metalness:.6,roughness:.5}),glass:new pe({color:329224,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03}),screen:new pe({color:658452,map:Ap(),emissive:16777215,emissiveMap:Ap(),emissiveIntensity:.42,roughness:.08,clearcoat:1,clearcoatRoughness:.03,metalness:.1}),ribs:new me({color:0,alphaMap:Lv(),opacity:.5,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function Cp(n,e,t,i){let s=new Vi;s.moveTo(-n+t,-e),s.lineTo(n-t,-e),s.absarc(n-t,-e+t,t,-Math.PI/2,0),s.lineTo(n,e-t),s.absarc(n-t,e-t,t,0,Math.PI/2),s.lineTo(-n+t,e),s.absarc(-n+t,e-t,t,Math.PI/2,Math.PI),s.lineTo(-n,-e+t),s.absarc(-n+t,-e+t,t,Math.PI,Math.PI*1.5);let o=new ps(s,{depth:i,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:16});return o.translate(0,0,-i/2),o}function Vu(n,e,t=1){let i=new W,s=[new se(.03*t,0)];for(let a=0;a<=24;a++){let c=a/24;s.push(new se((.046+.062*Math.sin(Math.min(1,(1-c)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,c*5)))*t,c*.12*t))}let o=e(new N(new ot(s,48).rotateZ(Math.PI/2),n.silicone),"tips");o.scale.set(1,1,1.1);let r=new N(new dt(.036*t,28).rotateY(-Math.PI/2),n.micMesh);return r.position.x=-.118*t,i.add(o,r),i}function ku(n,e,t,i=.01){let s=new V().subVectors(t,e).normalize();n.position.copy(t).addScaledVector(s,i),n.quaternion.setFromUnitVectors(yt(-1,0,0),s)}function ul(n,e,t){let i=new W,s=[];for(let r=0;r<=16;r++)s.push(new se(.012+r/16*.1,-.018*Math.pow(1-r/16,1.5)));i.add(e(new N(new ot(s,48).rotateZ(Math.PI/2),n.driver),"driver"));let o=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return o.position.x=.03,i.add(o),i.position.copy(t),i.visible=!1,i}function hl(n,e,{hw:t,hl:i,n:s,px:o,py:r,pz:a=0,raise:c=.005}){let l=Ot(t,i,s,(h,d)=>c*(1-Math.min(1,Math.pow(Math.abs(h),4)+Math.pow(Math.abs(d),4)))**.35,{rings:10,seg:72}),u=e(new N(l,n.plate),"touch");return u.rotation.y=Math.PI/2,u.position.set(o,r,a),u}function dl(n,e,t,i,s,o,r=0){let a=new N(Ot(n,e,t,()=>0,{rings:10,seg:64}),kt([6,24]));return a.rotation.y=Math.PI/2,a.position.set(s,o,r),a.userData.part="touch",a.userData.side=i==="R"?1:0,a.renderOrder=2,a}function Wu({top:n,bottom:e,wTop:t,wBot:i,t:s,rr:o,cx:r=0,zc:a=0}){return(c,l,u)=>{let h=Math.max(e,Math.min(n,l)),d=(h-e)/(n-e),f=i+(t-i)*d,x=Math.hypot(l-h,u-a)-f+o,m=Math.abs(c-r)-s+o;return Math.min(Math.max(x,m),0)+Math.hypot(Math.max(x,0),Math.max(m,0))-o}}function Nr(n,e,t){let i=et(n,e,t.clone().normalize(),.8),s=.004,o=yt(n(i.x+s,i.y,i.z)-n(i.x-s,i.y,i.z),n(i.x,i.y+s,i.z)-n(i.x,i.y-s,i.z),n(i.x,i.y,i.z+s)-n(i.x,i.y,i.z-s)).normalize();return{p:i,n:o}}var go={stem:{top:.06,bottom:-.3,wTop:.092,wBot:.078,t:.07,rr:.036},headA:{c:yt(-.07,.13,0),r:.15},headB:{c:yt(-.05,.17,-.015),r:.125},noz:{a:yt(-.17,.15,.005),b:yt(-.27,.19,.02),r:.07},plane:.072};function Bv(){let{stem:n,headA:e,headB:t,noz:i,plane:s}=go,o=Wu(n),r=cn(e.c.x,e.c.y,e.c.z,e.r),a=cn(t.c.x,t.c.y,t.c.z,t.r),c=Fe(i.a.x,i.a.y,i.a.z,i.b.x,i.b.y,i.b.z,i.r);return{f:(u,h,d)=>{let f=ge(ge(r(u,h,d),a(u,h,d),.07),o(u,h,d),.06);return f=X(f,u-s,.03),ge(f,c(u,h,d),.05)}}}function Uv(n,e,t,i){let s=Bv(),o=Ie("jbll-beam-bud",()=>Se(s.f,[-.4,-.36,-.2],[.12,.32,.2],cl)),r=new W,a=t(new N(o,e.body),"mics"),c=hl(e,t,{hw:.062,hl:.22,n:3.4,px:go.plane+8e-4,py:-.04}),l=dl(.062,.22,3.4,n,go.plane+.0065,-.04),u=e.mic.clone(),h=[],d=[[yt(-.13,.22,.075),yt(-.25,.95,.4),.014,"steel"],[yt(-.15,.2,-.045),yt(-.3,.95,-.12),.012,"steel"],[yt(-.12,.24,0),yt(-.3,.9,.12),.026,"dark"]];for(let[b,E,_,v]of d){let{p:M,n:w}=Nr(s.f,b,E),R=Rs(new N(new le(_,_,.006,20),v==="dark"?u:e.steel),w);R.position.copy(M).addScaledVector(w,-6e-4),h.push(R)}let f=new N(new Ct(1,20,12),e.dark);f.scale.set(.004,.028,.02),f.position.set(-go.stem.t+5e-4,-.12,0);let p=Nr(s.f,yt(-.01,-.22,0),yt(-.15,-1,.1)),x=Rs(new N(new le(.03,.03,.008,24),e.steel),p.n);x.position.copy(p.p).addScaledVector(p.n,-.001);let m=Rs(new N(new le(.016,.016,.01,16),e.dark),p.n);m.position.copy(p.p).addScaledVector(p.n,5e-4);let g=Vu(e,t,1.12);ku(g,go.noz.a,go.noz.b,0);let y=ul(e,t,yt(-.12,.15,0));return r.add(a,c,l,...h,f,x,m,g,y),r.rotation.set(.1,0,-.08),{group:r,head:a,tipGroup:g,driverGroup:y,touch:l,micMat:h[2].material,tipBase:g.position.x,drvBase:y.position.x}}var Hr={head:{c:yt(-.07,.085,0),r:.148,h:.115,rr:.06},stem:{top:.04,bottom:-.3,wTop:.085,wBot:.068,t:.058,rr:.03,cx:0},noz:{a:yt(-.17,.09,0),b:yt(-.26,.115,.025),r:.058},plane:.055};function Fv(){let{head:n,stem:e,noz:t,plane:i}=Hr,s=Wu(e),o=zn(n.c.x,n.c.y,n.c.z,n.r,n.h,n.rr),r=Fe(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(c,l,u)=>{let h=Math.abs(c-n.c.x)<n.h-.02?.0022*(.5+.5*Math.cos((c-n.c.x)/.022*Math.PI*2)):0,d=ge(o(c,l,u)-h,s(c,l,u),.045);return d=X(d,c-i,.02),ge(d,r(c,l,u),.05)}}}function Ov(n,e,t){let i=Fv(),s=Ie("jbll-tourpro-bud",()=>Se(i.f,[-.36,-.36,-.2],[.1,.26,.2],cl)),o=new W,r=t(new N(s,e.body),"mics"),a=hl(e,t,{hw:.052,hl:.235,n:5,px:Hr.plane+8e-4,py:-.04,raise:.004}),c=dl(.052,.235,5,n,Hr.plane+.0055,-.04),l=e.mic.clone(),u=Nr(i.f,yt(-.07,.1,0),yt(0,1,0)),h=t(Rs(new N(new le(.014,.014,.006,16),l),u.n),"mics");h.position.copy(u.p);let d=t(new N(new Ct(1,18,12),e.copper),"driver");d.scale.set(.02,.012,.03),d.position.set(-.025,-.3,0),d.userData.part="case";let f=Vu(e,t);ku(f,Hr.noz.a,Hr.noz.b,.012);let p=ul(e,t,yt(-.1,.085,0));return o.add(r,a,c,h,d,f,p),o.rotation.set(.1,0,-.08),{group:o,head:r,tipGroup:f,driverGroup:p,touch:c,micMat:h.material,tipBase:f.position.x,drvBase:p.position.x}}var Lr={a:{p:yt(-.02,-.04,0),q:yt(-.02,.06,0),r:.16},b:{c:yt(-.1,-.02,.03),r:.15},noz:{a:yt(-.17,-.01,.035),b:yt(-.23,.01,.05),r:.07},plane:.118};function Gv(){let{a:n,b:e,noz:t,plane:i}=Lr,s=Fe(n.p.x,n.p.y,n.p.z,n.q.x,n.q.y,n.q.z,n.r),o=cn(e.c.x,e.c.y,e.c.z,e.r),r=Fe(t.a.x,t.a.y,t.a.z,t.b.x,t.b.y,t.b.z,t.r);return{f:(c,l,u)=>{let h=ge(s(c,l,u),o(c,l,u),.09);return h=X(h,c-i,.035),ge(h,r(c,l,u),.05)}}}function zv(n,e,t){let i=Gv(),s=Ie("jbll-buds-bud",()=>Se(i.f,[-.38,-.26,-.22],[.14,.3,.22],cl)),o=new W,r=t(new N(s,e.body),"mics"),a=hl(e,t,{hw:.092,hl:.14,n:2.3,px:Lr.plane+8e-4,py:.01,raise:.006}),c=dl(.092,.14,2.3,n,Lr.plane+.0075,.01),l=e.mic.clone(),u=[],h=[[yt(-.12,.1,.1),yt(-.3,.7,.9),.028,"micMesh"],[yt(-.14,.18,-.02),yt(-.3,.95,-.1),.012,"dark"],[yt(-.1,-.12,.1),yt(-.3,-.7,.8),.01,"steel"]];for(let[p,x,m,g]of h){let{p:y,n:b}=Nr(i.f,p,x),E=Rs(new N(new le(m,m,.006,20),g==="dark"?l:e[g]),b);E.position.copy(y).addScaledVector(b,-8e-4),u.push(E)}let d=Vu(e,t,1.1);ku(d,Lr.noz.a,Lr.noz.b,0);let f=ul(e,t,yt(-.1,0,0));return o.add(r,a,c,...u,d,f),o.rotation.set(.05,0,-.1),{group:o,head:r,tipGroup:d,driverGroup:f,touch:c,micMat:u[1].material,tipBase:d.position.x,drvBase:f.position.x}}var Dr={head:{p:yt(-.06,.12,.02),q:yt(-.04,.2,-.01),r:.158},stem:{top:.06,bottom:-.4,wTop:.088,wBot:.064,t:.062,rr:.034,cx:0},plane:.064,dish:{dir:yt(-.95,.16,.28),r:.085}};function Vv(){let{head:n,stem:e,plane:t,dish:i}=Dr,s=Wu(e),o=Fe(n.p.x,n.p.y,n.p.z,n.q.x,n.q.y,n.q.z,n.r),r=(h,d,f)=>X(ge(o(h,d,f),s(h,d,f),.07),h-t,.03),a=et(r,yt(-.05,.15,.02),i.dir.clone().normalize(),.5),c=i.dir.clone().normalize(),l=(h,d,f)=>{let p=h-a.x,x=d-a.y,m=f-a.z,g=p*c.x+x*c.y+m*c.z,b=Math.hypot(p-c.x*g,x-c.y*g,m-c.z*g)-i.r+.006,E=Math.abs(g)-.012+.006;return Math.min(Math.max(b,E),0)+Math.hypot(Math.max(b,0),Math.max(E,0))-.006};return{f:(h,d,f)=>X(r(h,d,f),-l(h,d,f),.006),G:a,dn:c}}function kv(n,e,t){let i=Vv(),s=Ie("jbll-flex-bud",()=>Se(i.f,[-.3,-.46,-.22],[.1,.38,.22],cl)),o=new W,r=t(new N(s,e.body),"mics"),a=hl(e,t,{hw:.05,hl:.27,n:4.2,px:Dr.plane+8e-4,py:-.07,raise:.004}),c=dl(.05,.27,4.2,n,Dr.plane+.0055,-.07),l=new W,u=t(new N(new dt(Dr.dish.r-.006,36),e.speaker),"tips");u.material.side=Pt,u.quaternion.setFromUnitVectors(yt(0,0,1),i.dn),l.add(u),l.position.copy(i.G).addScaledVector(i.dn,.004);let h=e.mic.clone(),d=Nr(i.f,yt(-.005,-.3,0),yt(0,-1,.25)),f=t(Rs(new N(new le(.036,.036,.008,24),e.micMesh),d.n),"mics");f.material=h,f.position.copy(d.p).addScaledVector(d.n,-.002);let p=Rs(new N(new Ft(.038,.004,8,32).rotateX(Math.PI/2),e.steel),d.n);p.position.copy(d.p).addScaledVector(d.n,5e-4);let x=[-.07,-.015].map(g=>{let y=new N(new dt(.011,14).rotateY(-Math.PI/2),e.dark);return y.position.set(-Dr.stem.t-8e-4,g-.12,0),y}),m=ul(e,t,yt(-.07,.14,.02));return o.add(r,a,c,l,f,p,...x,m),o.rotation.set(.1,0,-.08),{group:o,head:r,tipGroup:l,driverGroup:m,touch:c,micMat:f.material,tipBase:l.position.x,drvBase:m.position.x}}var Pp={"jbl-tour-pro":Ov,"jbl-live-beam":Uv,"jbl-live-buds":zv,"jbl-live-flex":kv},Wv={"jbl-tour-pro":{hw:.51,hd:.27,r:.13,rr:.075,H:1.11,LH:.32,wells:"tour",screen:"front",pad:!1},"jbl-live-beam":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0},"jbl-live-buds":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"bean",screen:"top",pad:!0},"jbl-live-flex":{hw:.5,hd:.43,r:.26,rr:.16,swell:.06,H:.66,LH:.28,wells:"stem",screen:"top",pad:!0}};function Ip(n,e,t){if(n.wells==="bean")return rt(t*.24,e-.07,.02,.19,.13,.27);if(n.wells==="tour"){let o=rt(t*.21,e-.1,0,.15,.16,.17),r=Fe(t*.21,e-.16,0,t*.21,e-.5,0,.085);return(a,c,l)=>ge(o(a,c,l),r(a,c,l),.05)}let i=rt(t*.2,e-.06,-.12,.15,.12,.16),s=Fe(t*.2,e-.09,-.08,t*.32,e-.12,.26,.07);return(o,r,a)=>ge(i(o,r,a),s(o,r,a),.06)}function Xv(n){let e=Wv[n],{hw:t,hd:i,r:s,rr:o,H:r,LH:a}=e,c=r-a,l=.03,u=.005,h=tt(t,i,s,0,r,o),d=e.swell||0,f=(v,M,w)=>{let R=(M-c)/(r*.6),T=1+d*Math.max(0,1-R*R);return h(v/T,M,w/T)*T},p=r-l-.01,x=tt(t-l,i-l,Math.max(.04,s-l),c-.2,p,Math.max(.02,o-l));if(e.pad){let v=tt(t*.6,i*.55,.1,p-.045,p+.2,.025),M=x;x=(w,R,T)=>X(M(w,R,T),-v(w,R,T),.012)}let m=tt(t-l,i-l,Math.max(.04,s-l),c-.03,c+.2,.012),g=Ip(e,c,-1),y=Ip(e,c,1),b=ut(0,c*.36,-i,.05,.017,.03,.014);return{C:e,HB:c,outer:f,base:(v,M,w)=>{let R=X(f(v,M,w),M-(c-u),.008);return R=X(R,-m(v,M,w),.01),R=X(R,-Math.min(g(v,M,w),y(v,M,w)),.02),R=X(R,-b(v,M,w),.003),R},lid:(v,M,w)=>X(X(f(v,M,w),c+u-M,.008),-x(v,M,w),.012)}}function qv(n,e,t){let i=Xv(n),{hw:s,hd:o,H:r,r:a,rr:c}=i.C,{HB:l}=i,u=i.C.LH,h=(R,T,C)=>i.outer(R,T,C)<-.012?1:0,d=.03,f=Ie(`jbll-${n}-case`,()=>Se(i.base,[-s-d,-d,-o-d],[s+d,l+.02,o+d],Tp,{classify:h})),p=Ie(`jbll-${n}-lid`,()=>Se(i.lid,[-s-d,l-.02,-o-d],[s+d,r+.08,o+d],Tp,{classify:h}).translate(0,-l,o)),x=new W,m=n==="jbl-tour-pro";x.position.y=m?-1.2:-.95,x.add(t(new N(f,[e.case,e.inner]),"case"));let g=new W;g.position.set(0,l,-o),g.add(t(new N(p,[e.case,e.inner]),"case")),g.rotation.x=-1.9,x.add(g);let y=new N(new Tr(m?.4:.34,.05,.05,3,.012),e.steel);y.position.set(0,l+.002,-o+.022),x.add(y);let b=m?{x:.21,y:l-.58,z:0}:i.C.wells==="bean"?{x:.24,y:l-.195,z:.02}:{x:.2,y:l-.172,z:-.1};for(let R of[-1,1])for(let T of[-.022,.022]){let C=new N(new le(.008,.008,.012,12),e.gold);C.position.set(R*b.x+T,b.y,b.z),x.add(C)}if(!m){let R=new N(new Un(s*2-.34,.15).rotateX(-Math.PI/2),e.ribs);R.position.set(0,l-.03+.001,-o+.16),x.add(R);for(let T of[-1,1]){let C=new N(new dt(.018,18).rotateX(-Math.PI/2),e.dark);C.position.set(T*(s-.1),l-.03+.001,.12),x.add(C)}}let E=new W,_;if(i.C.screen==="top"){let R=s-.13,T=o-.12,C=new N(Cp(R,T,.085,.012).rotateX(-Math.PI/2),e.glass);C.position.set(0,u-.004,o),_=new N(Ot(R-.07,T-.07,7,()=>0,{rings:4,seg:48}),e.screen),_.rotation.x=-Math.PI/2,_.position.set(0,u+.0075,o),E.add(C,_),g.add(E)}else{let R=s-.06,T=.33,C=new N(Cp(R,T,.05,.012),e.glass);C.position.set(0,.07+T,o-.003),_=new N(Ot(R-.045,T-.045,7,()=>0,{rings:4,seg:48}),e.screen),_.position.set(0,.07+T,o+.0085),E.add(C,_),x.add(E);let P=new Vi,A=(F,L,U,G)=>{F.moveTo(-L+G,-U),F.lineTo(L-G,-U),F.absarc(L-G,-U+G,G,-Math.PI/2,0),F.lineTo(L,U-G),F.absarc(L-G,U-G,G,0,Math.PI/2),F.lineTo(-L+G,U),F.absarc(-L+G,U-G,G,Math.PI/2,Math.PI),F.lineTo(-L,-U+G),F.absarc(-L+G,-U+G,G,Math.PI,Math.PI*1.5)};A(P,s+.001,o+.001,a);let S=new ds;A(S,s-.02,o-.02,a-.02),P.holes.push(S);let I=new ps(P,{depth:.014,bevelEnabled:!1,curveSegments:12});I.rotateX(-Math.PI/2);let H=new N(I,e.seam);H.position.y=l-.007,H.scale.set(1,1,-1),x.add(H);let D=new N(new Tr(s*1.5,.5,.02,3,.01),e.inner);D.position.set(0,l*.5,-o-.003),x.add(D)}_.userData.part="case";let v=new gt({color:0,toneMapped:!1}),M=new N(new Ct(.011,14,10),v);M.scale.z=.4,M.position.set(0,m?.03:l*.4,o+.001),M.userData.part="case",x.add(M);let w=new N(new st(.011,.07,4,12).rotateZ(Math.PI/2),e.dark);return w.scale.z=.3,w.position.set(0,l*.36,-o+.004),x.add(w),{caseGroup:x,lidPivot:g,leds:[M],HB:l,D:o*2,screenMesh:_}}var Yv={"jbl-tour-pro":{sideX:.62,sideY:.1,sideZ:.1,rotY:.35,scale:1,rootY:.55,views:{home:{az:.5,polar:1.28,r:7.4},controls:{az:1.2,polar:1.32,r:5.4},device:{az:-.25,polar:1.12,r:6.6},explode:{az:.6,polar:1.15,r:8.2}}},"jbl-live-beam":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-buds":{sideX:.62,sideY:.12,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}},"jbl-live-flex":{sideX:.62,sideY:.2,sideZ:.05,rotY:.35,scale:1.05,rootY:.1,views:{home:{az:.45,polar:1.28,r:6.8},controls:{az:1.2,polar:1.32,r:5.2},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6}}}};function Br(n="jbl-live-beam"){Pp[n]||(n="jbl-live-beam");let e=Nv(n),t=Yv[n],i={},s=new W;s.name=n;let o=(P,A)=>{P.userData.part=A,P.castShadow=!0;let S=I=>{let H=I.clone();return I.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(H.onBeforeCompile=I.onBeforeCompile,H.customProgramCacheKey=I.customProgramCacheKey),H};P.material=Array.isArray(P.material)?P.material.map(S):S(P.material);for(let I of[P.material].flat())(i[A]||=new Set).add(I);return P},{caseGroup:r,lidPivot:a,leds:c,HB:l,D:u}=qv(n,e,o);s.add(r);let h={};for(let P of["L","R"]){let A=P==="R"?1:-1,S=new W;S.position.set(A*t.sideX,t.sideY,t.sideZ);let I=new W,H=Pp[n](P,e,o);H.group.scale.x=A,I.add(H.group),I.rotation.y=-A*t.rotY,S.add(I),s.add(S),h[P]={...H,sideGroup:S,mount:I}}s.position.y=t.rootY,s.scale.setScalar(t.scale);let d=new $,f={},p=0,x=0,m=1,g=1,y="off",b=new $(16777215),E=0,_=0,v=0,M=(P,A,S)=>new V(P,A,S),w=[h.L.touch,h.R.touch],R=new Set([h.L.micMat,h.R.micMat]),T=zu[n],C={root:s,sides:h,parts:i,touchPanel:h.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:t.rootY,shieldScale:[.36,.4,.4],ringScale:.64,finishes:Object.keys(T),finish:"black",views:{...t.views,sound:t.views.home,minR:3.2,maxR:13},anchors:{touch:()=>h.R.touch.localToWorld(M(0,.08,0)),mics:()=>h.L.head.localToWorld(M(0,.2,0)),tips:()=>h.R.tipGroup.localToWorld(M(-.2,0,0)),case:()=>r.localToWorld(M(.42,l*.6,u/2)),driver:()=>h.R.driverGroup.localToWorld(M(0,.09,0))},setExplode(P){x=P?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(P,A){y=P,A&&b.set(A)},setMicGlow(P){_=P?1:0},thump(P=1){v=Math.max(v,P)},ripple(P,A,S){(S||C.touchPanel).material.uniforms.uRipple.value.set(P.x,P.y,A)},swipe(P,A,S){C.touchPanel.material.uniforms.uSwipe.value.set(P,A,0,S)},get exploded(){return p},setFinish(P){let A=T[P]||T.black;C.finish=T[P]?P:"black";for(let S of Object.values(i))for(let I of S){let H=I.userData&&I.userData.role;H&&A[H]!=null&&I.color.set(A[H])}},update(P,A,S){let I=1-Math.pow(.0015,P);p+=(x-p)*I*.9;let H=Sp(p);m+=(Math.max(g,H)-m)*I*.7,a.rotation.x=-1.9*Sp(m);for(let F of["L","R"]){let L=h[F],U=F==="R"?1:-1,G=Math.sin(A*1.1+(U>0?0:1.7))*.03;L.sideGroup.position.set(U*(t.sideX+.3*H),t.sideY+.3*H+G,t.sideZ),L.tipGroup.position.x=L.tipBase-.3*H,L.driverGroup.visible=H>.02,L.driverGroup.position.x=L.drvBase-.16*H;let q=1+v*.02;L.group.scale.set(U*q,q,q)}v*=Math.pow(.02,P);for(let[F,L]of Object.entries(i)){f[F]=(f[F]||0)+((C.hover===F?1:0)-(f[F]||0))*I,d.copy(C.accent).multiplyScalar(.13*f[F]);for(let U of L)U.emissive&&!R.has(U)&&!U.emissiveMap&&U.emissive.copy(d)}for(let F of w){let L=F.material.uniforms;L.uTime.value=A,L.uColor.value.copy(C.accent),L.uHoverAmt.value+=((C.hover==="touch"?1:0)-L.uHoverAmt.value)*I,L.uEnabled.value+=((S.touchPanel?1:.15)-L.uEnabled.value)*I}E+=(_-E)*I;let D=E*(.55+.45*Math.sin(A*5));for(let F of R)F.emissive.copy(C.accent).multiplyScalar(D*1.4+.13*(f.mics||0));c.forEach(F=>{let L=0;y==="connected"?L=.9:y==="pairing"?L=Math.sin(A*12)>0?1:0:y==="charging"&&(L=.4+.6*(.5+.5*Math.sin(A*2))),F.material.color.copy(b).multiplyScalar(L*3)})}};return s.traverse(P=>{P.isMesh&&P.userData.part&&C.pickables.push(P)}),C.pickables.push(...w.filter(P=>!C.pickables.includes(P))),C}var Zu=Vt(512,.7),qe=(n,e,t)=>new V(n,e,t),Hp=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Xu=(n,e,t)=>n+(e-n)*t,$u=n=>Math.max(0,Math.min(1,n)),Ku={"jbl-tune-beam":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}},"jbl-tune-buds":{black:{label:"Black",body:1250326,rim:1513499,inner:526602},white:{label:"White",body:14474458,rim:15658734,inner:7105904},blue:{label:"Blue",body:4280445,rim:5596570,inner:988196}},"jbl-tune-flex":{black:{label:"Black",body:1250326,rim:1776671,inner:526602},white:{label:"White",body:14474458,rim:15263974,inner:7105904},blue:{label:"Blue",body:4280445,rim:5070220,inner:988196}}},Zv={"jbl-tune-beam":"beam","jbl-tune-buds":"buds","jbl-tune-flex":"flex"},xo={beam:"jbl-tune-beam",buds:"jbl-tune-buds",flex:"jbl-tune-flex"};function qu(n){return new pe({color:n.color,roughness:n.roughness,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?Zu:null,bumpScale:n.bump||0,sheen:n.sheen??.12,sheenColor:new $(5922408),sheenRoughness:.7})}function $v(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone-jbl",t}function Kv(n,e){let t=Ku[xo[n]][e],i=e==="white",s={color:t.body,roughness:i?.6:.66,bump:i?.1:.16};return{body:qu({...s,clearcoat:.08,clearcoatRoughness:.5}),shell:$v(qu({color:t.rim,roughness:.4,clearcoat:.3,clearcoatRoughness:.3,sheen:.04}),{color:t.body,roughness:.68,clearcoat:.04}),case:qu({color:t.body,roughness:i?.62:.7,bump:i?.12:.2,clearcoat:.04}),inner:new pe({color:t.inner,roughness:.8,clearcoat:.05,clearcoatRoughness:.6,envMapIntensity:.2,bumpMap:Zu,bumpScale:.08}),dark:new me({color:328966,roughness:.9}),silicone:new pe({color:i?12171703:t.body,roughness:.58,sheen:.2,sheenColor:new $(4869720),side:Pt}),mesh:new me({color:657932,roughness:.9,bumpMap:Zu,bumpScale:.5}),gold:new pe({color:13806434,metalness:1,roughness:.28}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}var As=(n,e,t,i)=>{let s=Math.min(e,t,i);return(o,r,a)=>(Math.hypot((o-n.x)/e,(r-n.y)/t,(a-n.z)/i)-1)*s},Up=(n,e)=>(n.quaternion.setFromUnitVectors(qe(0,1,0),e),n),Ju=(n,e,t,i)=>{let s=n.clone().addScaledVector(e,t-i);return cn(s.x,s.y,s.z,t)},Lp=(n,e,t,i,s)=>{let o=i-s,r=n.clone().addScaledVector(t,o),a=e.clone().addScaledVector(t,o);return Fe(r.x,r.y,r.z,a.x,a.y,a.z,i)},Fp=(n,e)=>qe(n(e.x+.004,e.y,e.z)-n(e.x-.004,e.y,e.z),n(e.x,e.y+.004,e.z)-n(e.x,e.y-.004,e.z),n(e.x,e.y,e.z+.004)-n(e.x,e.y,e.z-.004)).normalize();function Op(n,e,{r0:t=.06,dome:i=.09,len:s=.12,oval:o=1,mouth:r=.72}={}){let a=new W,c=e(new N(new le(t*.95,t,.1,32).rotateZ(Math.PI/2),n.silicone),"tips");c.position.x=-.03,c.scale.z=o,a.add(c);let l=[],u=t*r;for(let p=0;p<=32;p++){let x=p/32,m=x<.6?t*.95+(i-t*.95)*Math.sin(x/.6*Math.PI*.5):u+(i-u)*Math.sqrt(Math.max(0,1-((x-.6)/.4)**2));l.push(new se(m,x*s))}let h=e(new N(new ot(l,48).rotateZ(Math.PI/2),n.silicone),"tips");h.position.x=-.05,h.scale.z=o,a.add(h);let d=new N(new le(t*.7,t*.7,.05,28,1,!0).rotateZ(Math.PI/2),n.mesh);d.position.x=-.05-s+.012,d.scale.z=o;let f=new N(new dt(t*.58,24).rotateY(-Math.PI/2),n.mesh);return f.position.x=d.position.x-.014,f.scale.z=o,a.add(d,f),a}function Gp(n,e,t){n.position.copy(e),n.quaternion.setFromUnitVectors(qe(-1,0,0),t)}function zp(n,e,t,i=()=>0){let s=new N(Ot(n,e,2.4,i,{rings:12,seg:72}),kt([8,14]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=t==="R"?1:0,s.renderOrder=2,s}function Vp(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.09,-.016*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.038,.038,.032,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}var Dp=.0058,Jv={beam:{cx:.03,top:.02,bottom:-.5,hx0:.066,hx1:.084,hz0:.096,hz1:.122,rr:.056},flex:{cx:.02,top:0,bottom:-.62,hx0:.05,hx1:.066,hz0:.066,hz1:.09,rr:.043}};function jv(n){let e=Jv[n],t=n==="flex",i=(e.top+e.bottom)/2,s=(e.top-e.bottom)/2,o=(w,R,T)=>{let C=$u((R-e.bottom)/(e.top-e.bottom)),P=Xu(e.hx0,e.hx1,C),A=Xu(e.hz0,e.hz1,C),S=Math.abs(w-e.cx)-P+e.rr,I=Math.abs(R-i)-s+e.rr,H=Math.abs(T)-A+e.rr;return Math.hypot(Math.max(S,0),Math.max(I,0),Math.max(H,0))+Math.min(Math.max(S,I,H),0)-e.rr},r=t?As(qe(-.005,.035,0),.135,.16,.165):As(qe(0,.06,0),.158,.172,.18),a=t?As(qe(.008,-.07,0),.088,.18,.115):As(qe(.02,-.02,0),.11,.15,.14),c=t?qe(-.09,.02,0):qe(-.095,.035,.028),l=t?qe(-.2,0,.012):qe(-.2,.01,.045),u=t?(()=>{let w=Fe(c.x,c.y,c.z+.036,l.x,l.y,l.z+.036,.06),R=Fe(c.x,c.y,c.z-.036,l.x,l.y,l.z-.036,.06);return(T,C,P)=>X(ge(w(T,C,P),R(T,C,P),.045),l.x-.025-T,.012)})():Fe(c.x,c.y,c.z,l.x,l.y,l.z,.072),h=(w,R,T)=>{let C=ge(r(w,R,T),a(w,R,T),.07);return C=ge(C,o(w,R,T),.05),C=ge(C,u(w,R,T),.05),X(C,w-(e.cx+e.hx1+.004),.03)},d=qe(.45,.78,-.42).normalize(),f=et(h,qe(0,.05,0),d,.5),p=qe(0,.5,.85).normalize(),x=Lp(f.clone().addScaledVector(p,-.034),f.clone().addScaledVector(p,.034),d,.0115,.02),m=e.cx+Xu(e.hx0,e.hx1,.6),g=qe(m,t?-.2:-.15,0),y=qe(m,t?-.42:-.31,0),b=Lp(g,y,qe(1,0,0),t?.03:.034,.0065),E=qe(.35,-1,0).normalize(),_=et(h,qe(e.cx,e.bottom+.15,0),qe(.35,-1,0).normalize(),.5),v=Ju(_,E,.0105,.018);return{f:(w,R,T)=>X(X(X(h(w,R,T),-x(w,R,T),.003),-b(w,R,T),.004),-v(w,R,T),.002),S:e,nA:c,nB:l,hP:f,hn:d,tangent:p,fx:m,pillA:g,pillB:y,footP:_,footN:E,base:h}}var kp={},ju=n=>kp[n]||=jv(n),Qu=()=>kp.buds||=n2();function eh(n){if(n==="buds"){let t=Qu();return Ie("jblt-jbl-tune-buds-bud",()=>Se(t.f,[-.3,-.22,-.28],[.17,.22,.28],Dp*.95,{mix:(i,s,o)=>t.mix(i,s,o)}))}let e=ju(n);return Ie(`jblt-${xo[n]}-bud`,()=>Se(e.f,[-.3,e.S.bottom-.03,-.26],[.2,.3,.26],Dp))}function Qv(n,e){let t=new W,i=e(new N(new dt(.052,32).rotateY(-Math.PI/2),n.mesh),"tips");i.scale.z=1.75,i.position.x=-.0015;let s=e(new N(new Ft(.052,.0055,8,48).rotateY(Math.PI/2),n.body),"tips");return s.scale.z=1.75,t.add(i,s),t}function e2(n,e,t,i){let s=ju(n),o=s.S,r=eh(n),a=new W,c=i(new N(r,t.body),"touch"),l=new W;l.position.set(s.fx+.0012,(s.pillA.y+s.pillB.y)/2,0),l.add(zp(.06,.11,e));let u=l.children[0],h=t.dark.clone();h.emissive=new $(0);let d=i(new N(new st(.0075,.058,4,12),h),"mics");d.quaternion.setFromUnitVectors(qe(0,1,0),s.tangent),d.position.copy(s.hP).addScaledVector(s.hn,-.012);let f=i(Up(new N(new le(.0075,.0075,.004,18),h),s.footN),"mics");f.position.copy(s.footP).addScaledVector(s.footN,-.014);let p=s.pillA.distanceTo(s.pillB),x=new N(new st(t2(n)*.8,p,6,16),t.inner);x.scale.x=.12,x.position.set(s.fx-.0058,(s.pillA.y+s.pillB.y)/2,0);let m=s.nB.clone().sub(s.nA).normalize(),g;n==="flex"?(g=Qv(t,i),g.position.set(s.nB.x-.025,s.nB.y,s.nB.z)):(g=Op(t,i,{r0:.066,dome:.1,len:.11,oval:1.1}),Gp(g,s.nB.clone().addScaledVector(m,.045),m));let y=Vp(t,i);y.position.set(-.08,.04,0);let b=(E,_)=>{let v=et(s.base,E,_.clone().normalize(),.5);return{p:v,n:Fp(s.base,v)}};for(let E of[-.04,.04]){let _=b(qe(0,-.3,E),qe(-1,0,0)),v=new N(new le(.0085,.0085,.004,16),t.gold);v.quaternion.setFromUnitVectors(qe(0,1,0),_.n),v.position.copy(_.p).addScaledVector(_.n,6e-4),a.add(v)}return a.add(c,l,x,d,f,g,y),{group:a,head:c,tipGroup:g,driverGroup:y,stemGroup:new W,touch:u,micMats:[h],micPos:s.hP.clone(),tipBase:g.position.x,drvBase:y.position.x,bottom:o.bottom}}var t2=n=>n==="flex"?.03:.034;function n2(){let i=zn(0,0,0,.215,.1,.062),s=(w,R,T)=>i(w,R/.8,T)*.8,o=As(qe(-.1,-.015,0),.14,.15,.185),r=qe(-.14,-.025,0),a=qe(-.21,-.035,0),c=Fe(r.x,r.y,r.z,a.x,a.y,a.z,.08),l={a:.158,b:.118,depth:.007},u=(w,R,T)=>(Math.hypot(T/l.a,R/l.b)-1)*l.b,h=(w,R,T)=>Math.max(u(w,R,T),-(w-(.1-l.depth))),d=(w,R,T)=>ge(ge(s(w,R,T),o(w,R,T),.07),c(w,R,T),.05),f=(w,R,T)=>X(d(w,R,T),-h(w,R,T),.007),p=qe(.02,.17,.06),x=qe(0,-.17,-.05),m=qe(.12,1,.1).normalize(),g=qe(.12,-1,-.1).normalize(),y=et(d,qe(0,0,.06),m,.5),b=et(d,qe(0,0,-.05),g,.5),E=Ju(y,m,.0075,.016),_=Ju(b,g,.0075,.016);return{f:(w,R,T)=>X(X(f(w,R,T),-E(w,R,T),.002),-_(w,R,T),.002),D:.1,plate:l,nA:r,nB:a,tP:y,tN:m,lP:b,lN:g,mix:(w,R,T)=>(1-Hp(-.012,-.002,u(w,R,T)))*Hp(.1-l.depth-.004,.1-l.depth+.0015,w),base0:d,top:p,low:x}}function i2(n,e,t){let i=Qu(),s=eh("buds"),o=new W,r=t(new N(s,e.shell),"touch"),a=new W;a.position.set(i.D-i.plate.depth+.0012,0,0);let c=zp(i.plate.a*.92,i.plate.b*.92,n);a.add(c);let l=e.dark.clone();l.emissive=new $(0);let u=(m,g)=>{let y=t(Up(new N(new le(.0055,.0055,.004,18),l),g),"mics");return y.position.copy(m).addScaledVector(g,-.012),y},h=i.nB.clone().sub(i.nA).normalize(),d=Op(e,t,{r0:.068,dome:.105,len:.115,oval:1.12});Gp(d,i.nB.clone().addScaledVector(h,.04),h);let f=Vp(e,t);f.position.set(-.07,0,0);let p=(m,g)=>{let y=et(i.base0,m,g.clone().normalize(),.5);return{p:y,n:Fp(i.base0,y)}},x=(m,g,y,b=6e-4)=>{let E=new N(m,g);E.quaternion.setFromUnitVectors(qe(0,1,0),y.n),E.position.copy(y.p).addScaledVector(y.n,b),o.add(E)};for(let m of[-.055,.055])x(new le(.0085,.0085,.004,16),e.gold,p(qe(-.05,-.075,m),qe(-.4,-1,0)));return x(new le(.0135,.0135,.003,24),e.dark,p(qe(-.05,.07,0),qe(-.5,1,0))),o.add(r,a,u(i.tP,i.tN),u(i.lP,i.lN),d,f),{group:o,head:r,tipGroup:d,driverGroup:f,stemGroup:new W,touch:c,micMats:[l],micPos:i.tP.clone(),tipBase:d.position.x,drvBase:f.position.x,bottom:-.17}}var th={beam:{hw:.62,hd:.5,r:.4,rr:.26,H:.66,LH:.25,dome:.03,stem:!0},flex:{hw:.52,hd:.5,r:.36,rr:.26,H:.64,LH:.25,dome:.045,stem:!0},buds:{hw:.62,hd:.5,r:.36,rr:.25,H:.68,LH:.25,dome:.03,stem:!1}},Np=.0088,Wp=-.85,s2={beam:{tip:qe(-.93,.3,.12),up:qe(0,.28,-.96),yaw:-.14,wx:.31,show:.13},flex:{tip:qe(-.92,.36,.12),up:qe(0,.34,-.94),yaw:-.2,wx:.25,show:.13,dz:.03},buds:{out:qe(.8,.52,-.28),wx:.31,show:.14}},Yu={};function Xp(n){if(Yu[n])return Yu[n];let e=s2[n],t=th[n],i=t.H-t.LH,s,o;n==="buds"?(s=e.out.clone().normalize(),o=qe(0,.3,1),o.addScaledVector(s,-o.dot(s)).normalize()):(s=e.tip.clone().applyAxisAngle(qe(0,1,0),e.yaw).negate().normalize(),o=e.up.clone().applyAxisAngle(qe(0,1,0),e.yaw),o.addScaledVector(s,-o.dot(s)).normalize());let r=new V().crossVectors(s,o),a=new Ze().makeBasis(s,o,r),c=eh(n).attributes.position.array,l=qe(1e9,1e9,1e9),u=qe(-1e9,-1e9,-1e9),h=qe(0,0,0);for(let E=0;E<c.length;E+=9)h.set(c[E],c[E+1],c[E+2]).applyMatrix4(a),l.min(h),u.max(h);let d=n==="buds"?Qu():ju(n),f=d.nB.clone().sub(d.nA).normalize(),p=d.nB.clone().addScaledVector(f,n==="flex"?.03:.16),x=n==="flex"?[p]:[p,p.clone().add(qe(0,.08,0)),p.clone().add(qe(0,-.08,0)),p.clone().add(qe(0,0,.1))],m=l.clone(),g=u.clone();for(let E of x)h.copy(E).applyMatrix4(a),m.min(h),g.max(h);let y=qe(e.wx-(l.x+u.x)/2,i+e.show-g.y,-(l.z+u.z)/2+(e.dz??-.03)),b={R:a,T:y,minY:y.y+m.y,maxY:y.y+g.y,minX:y.x+m.x,maxX:y.x+g.x,SH:d,dir:f,bodyLo:l.clone().add(y),bodyHi:u.clone().add(y)};return Yu[n]=b,b}function o2(n){let e=Xp(n),t=e.SH,i=e.R.clone().transpose().elements,s=n==="buds"?t.base0:t.base,o=Fe(t.nB.x,t.nB.y,t.nB.z,t.nB.x+e.dir.x*.26,t.nB.y+e.dir.y*.26,t.nB.z+e.dir.z*.26,n==="flex"?.09:.11),r=e.bodyLo.clone().add(e.bodyHi).multiplyScalar(.5),a=e.bodyLo.distanceTo(e.bodyHi)/2+.3,c=.014,l=(u,h,d)=>{let f=Math.hypot(u-r.x,h-r.y,d-r.z)-a;if(f>.04)return f;let p=u-e.T.x,x=h-e.T.y,m=d-e.T.z,g=i[0]*p+i[4]*x+i[8]*m,y=i[1]*p+i[5]*x+i[9]*m,b=i[2]*p+i[6]*x+i[10]*m;return Math.min(s(g,y,b),o(g,y,b))-c};return(u,h,d)=>Math.min(l(u,h,d),l(-u,h,d))}function r2(n){let e=th[n],{hw:t,hd:i,r:s,rr:o,H:r,LH:a,dome:c}=e,l=r-a,u=.028,h=.005,d=tt(t,i,s,0,r,o),f=(v,M,w)=>{let R=1+.04*Math.sin(Math.PI*$u(M/r)),T=c?c*$u((M-l)/a)*Math.max(0,1-(v/t)**2-(w/i)**2*.4):0;return d(v/R,M,w/R)*R-T},p=tt(t-u,i-u,s-u,l-.2,r-u-.01,Math.max(.02,o-u)),x=tt(t-u,i-u,s-u,l-.035,l+.2,.012),m=o2(n),g=As(qe(0,l-.02,i+.03),.27,.125,.17),y=As(qe(0,l-.01,i-.04),.245,.1,.075),b=ut(0,l*.38,-i,.05,.015,.03,.013);return{C:e,HB:l,outer:f,base:(v,M,w)=>{let R=X(f(v,M,w),M-(l-h),.008);return R=X(R,-x(v,M,w),.008),R=X(R,-m(v,M,w),.02),R=ge(R,X(X(y(v,M,w),f(v,M,w),.01),l-.03-M,.008),.012),R=X(R,-b(v,M,w),.003),R},lid:(v,M,w)=>X(X(X(f(v,M,w),l+h-M,.008),-p(v,M,w),.01),-g(v,M,w),.01),deck:x,cavity:p,well:m}}function a2(n,e,t){let i=r2(n),{hw:s,hd:o,H:r}=i.C,a=i.HB,c=(w,R,T)=>i.deck(w,R,T)<.006||i.well(w,R,T)<.012?1:0,l=(w,R,T)=>i.cavity(w,R,T)<.012?1:0,u=.03,h=Ie(`jblt-${xo[n]}-case`,()=>Se(i.base,[-s-u,-u,-o-u],[s+u,a+.16,o+u],Np,{classify:c})),d=Ie(`jblt-${xo[n]}-lid`,()=>Se(i.lid,[-s-u,a-.02,-o-u],[s+u,r+.08,o+u],Np,{classify:l}).translate(0,-a,o)),f=new W;f.position.y=Wp;let p=t(new N(h,[e.case,e.inner]),"case"),x=t(new N(d,[e.case,e.inner]),"case");f.add(p);let m=new W;m.position.set(0,a,-o),m.add(x),m.rotation.x=-1.9,f.add(m);let g=new N(new le(.026,.026,.26,24).rotateZ(Math.PI/2),e.inner);g.position.set(0,a-.004,-o+.012),f.add(g);let y=et(i.base,qe(0,a*.38,0),qe(0,0,-1),1).z,b=new N(new st(.0105,.07,4,12).rotateZ(Math.PI/2),e.dark);b.scale.z=.3,b.position.set(0,a*.38,y+.004),f.add(b);let E=[],_=a+.03,v=et(i.base,qe(0,_,o-.2),qe(0,0,1),.4).z+.001,M=()=>new gt({color:0,toneMapped:!1});for(let w of[-.065,0,.065]){let R=new N(new st(.0062,.036,4,10),M());R.rotation.z=-.42,R.scale.z=.4,R.position.set(w,_,v),R.userData.part="case",f.add(R),E.push(R)}return{caseGroup:f,lidPivot:m,leds:E,HB:a,D:o*2,hd:o}}var Bp=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function fl(n="jbl-tune-beam",e="black"){let t=Zv[n]||(xo[n]?n:"beam"),i=xo[t];Ku[i][e]||(e="black");let s=Kv(t,e),o={},r=new W;r.name=i;let a=(L,U)=>{L.userData.part=U,L.castShadow=!0;let G=q=>{let J=q.clone();return q.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(J.onBeforeCompile=q.onBeforeCompile,J.customProgramCacheKey=q.customProgramCacheKey),J};L.material=Array.isArray(L.material)?L.material.map(G):G(L.material);for(let q of[L.material].flat())(o[U]||=new Set).add(q);return L},{caseGroup:c,lidPivot:l,leds:u,HB:h,D:d}=a2(t,s,a);r.add(c);let p=th[t].stem,x={},m=Xp(t),g=new Ze().makeScale(-1,1,1),y=new wt().setFromRotationMatrix(m.R),b=new wt().setFromRotationMatrix(g.clone().multiply(m.R).multiply(g));for(let L of["L","R"]){let U=L==="R"?1:-1,G=new W,q=new W,J=p?e2(t,L,s,a):i2(L,s,a);J.group.scale.x=U,q.add(J.group),G.add(q),G.quaternion.copy(U>0?y:b),G.userData.y0=m.T.y+Wp,G.position.set(U*m.T.x,G.userData.y0,m.T.z),r.add(G),x[L]={...J,sideGroup:G,mount:q}}r.position.y=0,r.scale.setScalar(1.2);let E=new $,_={},v=0,M=0,w=1,R=1,T="off",C=new $(16777215),P=0,A=0,S=0,I=(L,U,G)=>new V(L,U,G),H=[x.L.touch,x.R.touch],D=new Set([...x.L.micMats,...x.R.micMats]),F={root:r,sides:x,parts:o,touchPanel:x.R.touch,touchPanels:H,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:0,shieldScale:p?[.36,.52,.34]:[.34,.36,.38],ringScale:p?.66:.62,views:{home:{az:.45,polar:1.28,r:6.6},sound:{az:.45,polar:1.28,r:6.6},controls:{az:1.2,polar:1.32,r:5},device:{az:-.25,polar:1.12,r:6.2},explode:{az:.6,polar:1.15,r:7.6},minR:3.2,maxR:12},anchors:{touch:()=>x.R.touch.localToWorld(I(0,.06,0)),mics:()=>x.L.head.localToWorld(x.L.micPos.clone()),tips:()=>x.R.tipGroup.localToWorld(I(-.2,0,0)),case:()=>c.localToWorld(I(.3,h*.9,d/2)),driver:()=>x.R.driverGroup.localToWorld(I(0,.09,0))},finishes:Ku[i],finish:e,setExplode(L){M=L?1:0},toggleSwivel(){R=R?0:1},setExtend(){},setLed(L,U){T=L,U&&C.set(U)},setMicGlow(L){A=L?1:0},thump(L=1){S=Math.max(S,L)},ripple(L,U,G){(G||F.touchPanel).material.uniforms.uRipple.value.set(L.x,L.y,U)},swipe(L,U,G){F.touchPanel.material.uniforms.uSwipe.value.set(L,U,0,G)},get exploded(){return v},update(L,U,G){let q=1-Math.pow(.0015,L);v+=(M-v)*q*.9;let J=Bp(v);w+=(Math.max(R,J)-w)*q*.7;let K=Bp(w);l.rotation.x=-1.9*K;for(let ne of["L","R"]){let fe=x[ne],de=ne==="R"?1:-1,Be=Math.sin(U*1.1+(de>0?0:1.7))*.03;fe.sideGroup.position.set(de*(m.T.x+.4*J),fe.sideGroup.userData.y0+.65*J+Be*J,m.T.z),fe.tipGroup.position.x=fe.tipBase-.3*J,fe.driverGroup.visible=J>.02,fe.driverGroup.position.x=fe.drvBase-.16*J;let _t=1+S*.02;fe.group.scale.set(de*_t,_t,_t)}S*=Math.pow(.02,L);for(let[ne,fe]of Object.entries(o)){_[ne]=(_[ne]||0)+((F.hover===ne?1:0)-(_[ne]||0))*q,E.copy(F.accent).multiplyScalar(.13*_[ne]);for(let de of fe)de.emissive&&!D.has(de)&&de.emissive.copy(E)}for(let ne of H){let fe=ne.material.uniforms;fe.uTime.value=U,fe.uColor.value.copy(F.accent),fe.uHoverAmt.value+=((F.hover==="touch"?1:0)-fe.uHoverAmt.value)*q,fe.uEnabled.value+=((G.touchPanel?1:.15)-fe.uEnabled.value)*q}P+=(A-P)*q;let te=P*(.55+.45*Math.sin(U*5));for(let ne of D)ne.emissive.copy(F.accent).multiplyScalar(te*1.2+.13*(_.mics||0));u.forEach((ne,fe)=>{let de=0;T==="connected"?de=.9:T==="pairing"?de=Math.sin(U*12)>0?1:0:T==="charging"&&(de=.4+.6*(.5+.5*Math.sin(U*2-fe*.6))),ne.material.color.copy(C).multiplyScalar(de*3)})}};return r.traverse(L=>{L.isMesh&&L.userData.part&&F.pickables.push(L)}),F.pickables.push(...H.filter(L=>!F.pickables.includes(L))),F}var Kp=Vt(512,.7),si=(n,e,t)=>new V(n,e,t),Fr=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},ht=(n,e,t={})=>({color:n,roughness:e,bump:.1,...t}),qp={"bw-pi5-s2":{shape:"nub",default:"storm",finishes:{storm:{body:ht(2829617,.52,{clearcoat:.15,clearcoatRoughness:.45}),face:ht(3026996,.42,{clearcoat:.3,clearcoatRoughness:.3,bump:.05}),accent:{color:7040629,metalness:.9,roughness:.34},case:ht(2763824,.6,{bump:.14}),band:{color:7040629,metalness:.9,roughness:.34},tip:1842464},cloud:{body:ht(12172223,.5,{clearcoat:.15}),face:ht(12632774,.4,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:ht(12172223,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:9343124},forest:{body:ht(3099196,.52,{clearcoat:.15}),face:ht(3362880,.42,{clearcoat:.3,bump:.05}),accent:{color:11901556,metalness:.9,roughness:.34},case:ht(3099196,.6,{bump:.14}),band:{color:11901556,metalness:.9,roughness:.34},tip:1845794}},nubScale:1,caseBand:null},"bw-pi7-s2":{shape:"nub",default:"black",finishes:{black:{body:ht(1316119,.36,{clearcoat:.3,clearcoatRoughness:.3}),face:ht(1513498,.3,{clearcoat:.5,clearcoatRoughness:.2,bump:.04}),accent:{color:9146005,metalness:1,roughness:.28},case:ht(1513498,.5,{bump:.12}),band:{color:9146005,metalness:1,roughness:.3},tip:1776671},white:{body:ht(14276819,.38,{clearcoat:.3}),face:ht(14539991,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:ht(14276819,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:12171443},blue:{body:ht(1911882,.36,{clearcoat:.3}),face:ht(2043984,.3,{clearcoat:.5,bump:.04}),accent:{color:13150575,metalness:1,roughness:.22},case:ht(1911882,.5,{bump:.12}),band:{color:13150575,metalness:1,roughness:.24},tip:1449779}},nubScale:1,caseBand:{half:.04,at:0}},"bw-pi6":{shape:"slot",default:"storm",finishes:{storm:{body:ht(3882306,.34,{clearcoat:.45,clearcoatRoughness:.22}),face:ht(4145478,.28,{clearcoat:.55,clearcoatRoughness:.15,bump:.03}),accent:{color:3882306,metalness:.2,roughness:.34},case:ht(3882306,.46,{clearcoat:.25,bump:.08}),band:ht(6974835,.4,{clearcoat:.25,bump:.05}),tip:1974050},cloud:{body:ht(13027532,.34,{clearcoat:.45}),face:ht(13356497,.28,{clearcoat:.55,bump:.03}),accent:{color:13027532,metalness:.2,roughness:.34},case:ht(13027532,.46,{clearcoat:.25,bump:.08}),band:ht(5922147,.4,{clearcoat:.25,bump:.05}),tip:10198433},forest:{body:ht(3099196,.34,{clearcoat:.45}),face:ht(3362880,.28,{clearcoat:.55,bump:.03}),accent:{color:3099196,metalness:.2,roughness:.34},case:ht(3099196,.46,{clearcoat:.25,bump:.08}),band:ht(10334372,.4,{clearcoat:.25,bump:.05}),tip:1845794},glacier:{body:ht(9415101,.34,{clearcoat:.45}),face:ht(9809602,.28,{clearcoat:.55,bump:.03}),accent:{color:9415101,metalness:.2,roughness:.34},case:ht(9415101,.46,{clearcoat:.25,bump:.08}),band:ht(4016728,.4,{clearcoat:.25,bump:.05}),tip:7176852}},nubScale:1,caseBand:{half:.085,at:-.015}},"bw-pi8":{shape:"slot",ceramic:!0,default:"anthracite",finishes:{anthracite:{body:ht(1710877,.62,{bump:.14}),face:ht(1316119,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:5790561,metalness:1,roughness:.26},case:ht(1579291,.66,{bump:.16}),band:{color:3421754,metalness:.7,roughness:.34},tip:1776671},dove:{body:ht(14473940,.6,{bump:.14}),face:ht(15131870,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:ht(14473940,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:12236978},jade:{body:ht(3495754,.6,{bump:.14}),face:ht(3825746,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:ht(3495754,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:2044458},midnight:{body:ht(1911882,.6,{bump:.14}),face:ht(2241626,.2,{clearcoat:.85,clearcoatRoughness:.08,bump:0}),accent:{color:13150575,metalness:1,roughness:.24},case:ht(1911882,.66,{bump:.16}),band:{color:13150575,metalness:1,roughness:.3},tip:1449779}},nubScale:1,caseBand:{half:.085,at:-.015}}};function pl(n){return new pe({color:n.color,roughness:n.roughness,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?Kp:null,bumpScale:n.bump||0,sheen:n.bump?.08:0,sheenColor:new $(5922408),sheenRoughness:.7})}function Yp(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.uniforms.uMetal2={value:e.metalness??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"bwTwoTone",t}function c2(n){return{body:pl(n.body),shell:Yp(pl({...n.body,clearcoat:Math.max(n.body.clearcoat||0,.001)}),n.face),case:Yp(pl({...n.case,clearcoat:Math.max(n.case.clearcoat||0,.001)}),n.band),accent:pl(n.accent),inner:new me({color:460554,roughness:.85}),caseInner:new me({color:1052947,roughness:.78,bumpMap:Kp,bumpScale:.1}),vent:new me({color:328966,roughness:.8}),silicone:new pe({color:n.tip,roughness:.5,sheen:.5,sheenColor:new $(7041152)}),mesh:new me({color:2763567,roughness:.7,metalness:.4}),pin:new pe({color:13214826,metalness:.9,roughness:.32}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function Jp(n,e,{reach:t=.1,base:i=.048,flare:s=.03}={}){let o=new W,r=[];for(let u=0;u<=28;u++){let h=u/28,d=Math.sin(Math.min(1,h*1.12)*Math.PI*.62);r.push(new se(i+s*d*(1-.15*h),h*t))}let a=e(new N(new ot(r,56).rotateZ(Math.PI/2).scale(1,.9,1.18),n.silicone),"tips");a.position.x=-.06,o.add(a);let c=e(new N(new le(i*.98,i*1.04,.07,40).rotateZ(Math.PI/2).scale(1,.9,1.18),n.inner),"tips");c.position.x=-.035,o.add(c);let l=new N(new dt(i*.7,28).rotateY(-Math.PI/2).scale(1,.9,1.18),n.mesh);return l.position.x=-.06-t-.002,o.add(l),o}function jp(n,e,t){let i=new V().subVectors(t,e).normalize();n.position.copy(t),n.quaternion.setFromUnitVectors(si(-1,0,0),i)}function Qp(n,e,t,i){let s=new N(Ot(n,e,2.2,(o,r)=>t*(1-Math.min(1,o*o+r*r)),{rings:12,seg:72}),kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=i==="R"?1:0,s.renderOrder=2,s}function em(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var tm=(n,e,t,i,s,o,r=.003)=>(a,c,l)=>{let u=Math.hypot(c-n,l-e),h=Math.abs(u-t)-i+r,d=(s+o)/2,f=(s-o)/2,p=Math.abs(a-d)-f+r;return Math.min(Math.max(h,p),0)+Math.hypot(Math.max(h,0),Math.max(p,0))-r},nm=.0048;function l2(){let e=rt(0,0,0,.17,.29,.228),t=rt(-.07,-.05,.02,.12,.24,.19),i=si(-.1,-.06,.08),s=si(-.185,-.08,.118),o=Fe(i.x,i.y,i.z,s.x,s.y,s.z,.056),r=[-.045,0,.045].map(l=>Fe(-.03,.283,l,.035,.283,l,.0065)),a=.108-.052;return{f:(l,u,h)=>{let d=ge(e(l,u,h),t(l,u,h),.07);d=ge(d,o(l,u,h),.05),d=X(d,l-.108,.032),d=X(d,-X(Math.abs(l-a)-.0032,-(d+.011),.002),.002);for(let f of r)d=X(d,-f(l,u,h),.003);return d},D:.108,sA:i,sB:s,nubAt:si(.108,.02,.005),micAt:si(0,.285,0),tipReach:.14}}function u2(n,e){return Ie(`bwpi-${e}-nub`,()=>{let s=n.D+.022-.012,o=zn(s,n.nubAt.y,n.nubAt.z,.1,.022,.014),r=tm(n.nubAt.y,n.nubAt.z,.068,.0035,s+.022+.01,s+.022-.006,.002),a=(l,u,h)=>Math.hypot(l-(s+.022+.6),u-n.nubAt.y,h-n.nubAt.z)-(.6+.0025);return Se((l,u,h)=>X(X(o(l,u,h),-r(l,u,h),.002),-a(l,u,h),.003),[n.D-.03,n.nubAt.y-.13,n.nubAt.z-.13],[n.D+.07,n.nubAt.y+.13,n.nubAt.z+.13],.0032)})}function h2(n,e,t,i,s){let o=l2(),r=Ie(`bwpi-${i}-bud`,()=>Se(o.f,[-.26,-.33,-.27],[.16,.33,.27],nm,{mix:(m,g,y,b)=>Fr(.8,.96,b)*Fr(o.D-.05,o.D-.012,m)})),a=new W,c=t(new N(r,e.shell),"mics"),l=t(new N(u2(o,i),e.accent),"touch"),u=Qp(.086,.086,0,n);u.position.set(o.D+.034-.0025,o.nubAt.y,o.nubAt.z);let h=e.vent.clone();h.emissive=new $(0);let d=new W;for(let m of[-.045,0,.045]){let g=t(new N(new st(.0052,.05,4,10).rotateZ(Math.PI/2),h),"mics");g.position.set(0,.2825,m),g.scale.set(1,.45,1),d.add(g)}let f=t(new N(new Ct(.008,10,8),h),"mics");f.position.set(o.D-.035,-.248,.09),f.scale.set(.4,1,1);let p=Jp(e,t);jp(p,o.sA,o.sB);let x=em(e,t);return x.position.set(-.07,0,0),a.add(c,l,u,d,f,p,x),{group:a,head:c,tipGroup:p,driverGroup:x,stemGroup:new W,touch:u,micMat:h,tipBase:p.position.x,drvBase:x.position.x,micAt:o.micAt}}var Ur=.75;function d2(n){let t=rt(0,0,0,.16,.25,.235),i=rt(-.07,-.03,0,.12,.215,.2),s=Fe(-.03,-.17,-.19,-.04,.1,-.205,.034),o=si(-.09,-.04,.07),r=si(-.19,-.06,.108),a=Fe(o.x,o.y,o.z,r.x,r.y,r.z,.056),c=(p,x,m)=>Math.hypot(p-(.122-Ur),x,m)-Ur,l=.16,u=.0105,h=tm(0,0,l,u,.122+.05,.122-.05,.003);return{f:(p,x,m)=>{let g=ge(t(p,x,m),i(p,x,m),.07);return g=ge(g,s(p,x,m),.045),g=ge(g,a(p,x,m),.05),g=X(g,c(p,x,m),.035),g=X(g,-h(p,x,m),.004),g},D:.122,sA:o,sB:r,slotR:l,slotW:u,sag:p=>Ur-Math.sqrt(Ur*Ur-p*p),micAt:si(.122-.03,.155,0),ceramic:n}}function f2(n,e,t,i,s){let o=d2(s.ceramic),r=Ie(`bwpi-${i}-bud`,()=>Se(o.f,[-.26,-.3,-.28],[.16,.3,.28],nm,{mix:(m,g,y,b)=>{let E=Math.hypot(g,y);return Fr(o.slotR-.004,o.slotR-.013,E)*Fr(o.D-.06,o.D-.03,m)}})),a=new W,c=t(new N(r,e.shell),"mics"),l=e.vent.clone();l.emissive=new $(0);let u=t(new N(new Ft(o.slotR,o.slotW*.8,8,120).rotateY(Math.PI/2),l),"mics");u.position.x=o.D-.036,a.add(u);let h=o.slotR+o.slotW+.006,d=t(new N(new Ft(h,s.ceramic?.0034:.0028,8,160).rotateY(Math.PI/2),e.accent),"mics");d.position.x=o.D-o.sag(h)+4e-4,a.add(d);let f=Qp(.14,.14,0,n);f.position.x=o.D+.0012;let p=Jp(e,t);jp(p,o.sA,o.sB);let x=em(e,t);return x.position.set(-.07,0,0),a.add(c,f,p,x),{group:a,head:c,tipGroup:p,driverGroup:x,stemGroup:new W,touch:f,micMat:l,tipBase:p.position.x,drvBase:x.position.x,micAt:o.micAt}}var p2={nub:h2,slot:f2},m2={"bw-pi5-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245]},"bw-pi7-s2":{hw:.61,hd:.28,r:.17,rr:.1,H:1.12,LH:.42,well:[.3,.28,.4,.245],usb:!0},"bw-pi6":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0},"bw-pi8":{hw:.6,hd:.29,r:.29,rr:.2,H:1.02,LH:.4,well:[.3,.27,.38,.25],usb:!0}},Zp=.0085;function g2(n,e){let t=m2[n],{hw:i,hd:s,r:o,rr:r,H:a,LH:c}=t,l=a-c,u=.03,h=.0045,d=tt(i,s,o,0,a,r),f=tt(i-u,s-u,Math.max(.03,o-u),l-.2,a-u-.01,Math.max(.02,r-u)),p=tt(i-u,s-u,Math.max(.03,o-u),l-.03,l+.2,.01),[x,m,g,y]=t.well,b=rt(-x,l-.02,0,m,g,y),E=rt(x,l-.02,0,m,g,y),_=ut(0,0,0,.06,.02,.026,.012),v=ut(0,l-h,s,.075,.011,.03,.009);return{C:t,HB:l,outer:d,base:(R,T,C)=>{let P=X(d(R,T,C),T-(l-h),.008);return P=X(P,-p(R,T,C),.008),P=X(P,-Math.min(b(R,T,C),E(R,T,C)),.03),t.usb&&(P=X(P,-_(R,T,C),.003)),P=X(P,-v(R,T,C),.004),P},lid:(R,T,C)=>X(X(d(R,T,C),l+h-T,.008),-f(R,T,C),.01),g:h}}function x2(n,e,t,i){let s=g2(n,e),{hw:o,hd:r,H:a}=s.C,c=s.HB,l=e.caseBand,u=c+(l?l.at:0),h=(R,T,C)=>s.outer(R,T,C)<-.012?1:0,d=(R,T,C)=>l?Fr(l.half+.0015,l.half-.0015,Math.abs(T-u)):0,f=.03,p=Ie(`bwpi-${n}-case`,()=>Se(s.base,[-o-f,-f,-r-f],[o+f,c+.02,r+f],Zp,{classify:h,mix:d})),x=Ie(`bwpi-${n}-lid`,()=>Se(s.lid,[-o-f,c-.02,-r-f],[o+f,a+.08,r+f],Zp,{classify:h,mix:d}).translate(0,-c,r)),m=new W;m.position.y=-1.08;let g=[t.case,t.caseInner],y=i(new N(p,g),"case"),b=i(new N(x,g),"case");m.add(y);let[E,,_]=s.C.well;for(let R of[-E,E])for(let T of[-.03,.03]){let C=new N(new le(.009,.009,.012,12),t.pin);C.position.set(R+T,c-.02-_+.016,0),m.add(C)}if(n==="bw-pi7-s2"){let R=new N(new le(.03,.03,.46,32).rotateZ(Math.PI/2),t.accent);R.position.set(0,c,-r+.004),m.add(R)}let v=new W;v.position.set(0,c,-r),v.add(b),v.rotation.x=-1.9,m.add(v);let M=new gt({color:0,toneMapped:!1}),w=new N(new Ct(.011,14,10),M);return w.scale.z=.4,w.position.set(0,c-.17,r+.001),w.userData.part="case",m.add(w),{caseGroup:m,lidPivot:v,leds:[w],HB:c,D:r*2}}function Or(n="bw-pi7-s2",e=null){qp[n]||(n="bw-pi7-s2");let t=qp[n],i=t.finishes[e]||t.finishes[t.default],s=c2(i),o={},r=new W;r.name=n;let a=(A,S)=>{A.userData.part=S,A.castShadow=!0;let I=H=>{let D=H.clone();return H.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(D.onBeforeCompile=H.onBeforeCompile,D.customProgramCacheKey=H.customProgramCacheKey),D};A.material=Array.isArray(A.material)?A.material.map(I):I(A.material);for(let H of[A.material].flat())(o[S]||=new Set).add(H);return A},{caseGroup:c,lidPivot:l,leds:u,HB:h,D:d}=x2(n,t,s,a);r.add(c);let f=.66,p={};for(let A of["L","R"]){let S=A==="R"?1:-1,I=new W,H=new W,D=p2[t.shape](A,s,a,n,t);D.group.scale.x=S,H.add(D.group),H.rotation.set(.1,-S*.75,S*.4,"XYZ"),I.add(H),I.position.set(S*f,.44,.05),r.add(I),p[A]={...D,sideGroup:I,mount:H}}r.position.y=.1,r.scale.setScalar(1.05);let x=new $,m={},g=0,y=0,b=1,E=1,_="off",v=new $(16777215),M=0,w=0,R=0,T=[p.L.touch,p.R.touch],C=new Set([p.L.micMat,p.R.micMat]),P={root:r,sides:p,parts:o,touchPanel:p.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:Object.keys(t.finishes).find(A=>t.finishes[A]===i),finishes:Object.keys(t.finishes),views:{home:{az:.45,polar:1.3,r:7.4},sound:{az:.45,polar:1.3,r:7.4},controls:{az:1,polar:1,r:5.6},device:{az:-.25,polar:1.18,r:6.8},explode:{az:.6,polar:1.15,r:8.4},minR:3.4,maxR:13},anchors:{touch:()=>p.R.touch.localToWorld(si(0,.06,0)),mics:()=>p.L.head.localToWorld(p.L.micAt.clone()),tips:()=>p.R.tipGroup.localToWorld(si(-.2,0,0)),case:()=>c.localToWorld(si(.42,h*.6,d/2)),driver:()=>p.R.driverGroup.localToWorld(si(0,.09,0))},setExplode(A){y=A?1:0},toggleSwivel(){E=E?0:1},setExtend(){},setLed(A,S){_=A,S&&v.set(S)},setMicGlow(A){w=A?1:0},thump(A=1){R=Math.max(R,A)},ripple(A,S,I){(I||P.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,S)},swipe(A,S,I){P.touchPanel.material.uniforms.uSwipe.value.set(A,S,0,I)},get exploded(){return g},update(A,S,I){let H=1-Math.pow(.0015,A);g+=(y-g)*H*.9;let D=$p(g);b+=(Math.max(E,D)-b)*H*.7,l.rotation.x=-1.9*$p(b);for(let L of["L","R"]){let U=p[L],G=L==="R"?1:-1,q=Math.sin(S*1.1+(G>0?0:1.7))*.03;U.sideGroup.position.set(G*(f+.3*D),.44+.3*D+q,.05),U.tipGroup.position.x=U.tipBase-.3*D,U.driverGroup.visible=D>.02,U.driverGroup.position.x=U.drvBase-.16*D;let J=1+R*.02;U.group.scale.set(G*J,J,J)}R*=Math.pow(.02,A);for(let[L,U]of Object.entries(o)){m[L]=(m[L]||0)+((P.hover===L?1:0)-(m[L]||0))*H,x.copy(P.accent).multiplyScalar(.13*m[L]);for(let G of U)G.emissive&&!C.has(G)&&G.emissive.copy(x)}for(let L of T){let U=L.material.uniforms;U.uTime.value=S,U.uColor.value.copy(P.accent),U.uHoverAmt.value+=((P.hover==="touch"?1:0)-U.uHoverAmt.value)*H,U.uEnabled.value+=((I.touchPanel?1:.15)-U.uEnabled.value)*H}M+=(w-M)*H;let F=M*(.55+.45*Math.sin(S*5));for(let L of C)L.emissive.copy(P.accent).multiplyScalar(F*1.2+.13*(m.mics||0));u.forEach(L=>{let U=0;_==="connected"?U=.9:_==="pairing"?U=Math.sin(S*12)>0?1:0:_==="charging"&&(U=.4+.6*(.5+.5*Math.sin(S*2))),L.material.color.copy(v).multiplyScalar(U*3)})}};return r.traverse(A=>{A.isMesh&&A.userData.part&&P.pickables.push(A)}),P.pickables.push(...T.filter(A=>!P.pickables.includes(A))),P}var $p=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var y2=Vt(512,.7),Wt=(n,e,t)=>new V(n,e,t),nh=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},ih={"google-pixel-buds-pro":{charcoal:{label:"Charcoal",body:2961203,face:3421755,case:12763064,lid:13092029,tip:2303015,inner:1316119},carbon:{label:"Carbon",body:2961203,face:3421755,case:2763567,lid:3158582,tip:2303015},fog:{label:"Fog",body:12172480,face:12896203,case:11777722,lid:12369859,tip:10132897},lemongrass:{label:"Lemongrass",body:13225836,face:13817976,case:12765286,lid:13357168,tip:10857298},coral:{label:"Coral",body:15302765,face:15633529,case:14842472,lid:15369329,tip:12869967}},"google-pixel-buds-pro2":{hazel:{label:"Hazel",body:7170655,face:7697002,case:6775898,lid:7236449,tip:5065539},porcelain:{label:"Porcelain",body:15131612,face:15657956,case:14736854,lid:15263198,tip:13223615},wintergreen:{label:"Wintergreen",body:9744543,face:10468265,case:9284504,lid:9941922,tip:7769986},peony:{label:"Peony",body:14921912,face:15382977,case:14460848,lid:14987705,tip:12552851}}};ih["google-pixel-buds-pro2"]={charcoal:{label:"Charcoal",body:2763824,face:3158582,case:12763064,lid:13092029,tip:2105636,inner:1316119},carbon:{label:"Carbon",body:2763824,face:3158582,case:2566188,lid:2960946,tip:2105636},...ih["google-pixel-buds-pro2"]};var rm={"google-pixel-buds-pro":{body:{roughness:.62,bump:.12},face:{roughness:.34,clearcoat:.45,clearcoatRoughness:.3},case:{roughness:.74,bump:.2},lid:{roughness:.74,bump:.2},fin:!1},"google-pixel-buds-pro2":{body:{roughness:.6,bump:.1},face:{roughness:.38,clearcoat:.3,clearcoatRoughness:.35},case:{roughness:.7,bump:.18},lid:{roughness:.58,bump:.12,clearcoat:.12,clearcoatRoughness:.5},fin:!0}};function ml(n,e){return new pe({color:e,roughness:n.roughness,metalness:0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?y2:null,bumpScale:n.bump||0,sheen:.1,sheenColor:new $(5922408),sheenRoughness:.7})}function E2(n,e){let t=n.clone(),i=new $(e.color);return t.userData.alt=i,t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"pixelTwoTone",t}var sh=n=>n.inner??new $(n.case).multiplyScalar(.72).getHex();function M2(n,e){let t=rm[n];return{body:ml(t.body,e.body),shell:E2(ml(t.body,e.body),{color:e.face,roughness:t.face.roughness,clearcoat:t.face.clearcoat}),case:ml(t.case,e.case),caseLid:ml(t.lid,e.lid),inner:new me({color:526346,roughness:.85}),well:new me({color:sh(e),roughness:.85}),collar:new me({color:e.inner??new $(e.case).multiplyScalar(.55).getHex(),roughness:.7}),silicone:new pe({color:e.tip,roughness:.5,sheen:.25,sheenColor:new $(4869720)}),fin:new pe({color:e.tip,roughness:.55,sheen:.3,sheenColor:new $(4869720),side:Pt}),sleeve:new me({color:2829360,roughness:.5}),mesh:new me({color:328966,roughness:.8}),pin:new me({color:12165470,roughness:.32,metalness:.95}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function b2(n,e,t){let i=new W,s=e(new N(new le(.05,.06,.12,32).rotateZ(Math.PI/2),n.inner),"tips");s.position.x=-.04,i.add(s);let o=[];for(let l=0;l<=24;l++){let u=l/24;o.push(new se(.05+.055*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let r=e(new N(new ot(o,48).rotateZ(Math.PI/2),n.silicone),"tips");r.position.x=-.06,r.scale.set(1,1,t.tipOval),i.add(r);let a=new N(new le(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),n.sleeve);a.position.x=-.185,a.scale.set(1,1,t.tipOval);let c=new N(new dt(.03,24).rotateY(-Math.PI/2),n.inner);return c.position.x=a.position.x-.02,i.add(a,c),i}function _2(n,e,t){let i=new V().subVectors(t,e).normalize();n.position.copy(t),n.quaternion.setFromUnitVectors(Wt(-1,0,0),i)}function v2(n,e,t,i){let s=typeof t=="function"?t:(r,a)=>t*(1-Math.min(1,r*r+a*a)),o=new N(Ot(n,e,2.2,s,{rings:12,seg:72}),kt([12,12]));return o.rotation.y=Math.PI/2,o.userData.part="touch",o.userData.side=i==="R"?1:0,o.renderOrder=2,o}function w2(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var im=(n,e)=>(n.quaternion.setFromUnitVectors(Wt(0,1,0),e),n);var Gr=(n,e,t)=>Fe(n.x,n.y,n.z,e.x,e.y,e.z,t);function T2(n,e,t,i=40,s=16){let o=new En(n,!1,"centripetal"),r=o.computeFrenetFrames(i,!1),a=[],c=[];for(let m=0;m<=i;m++){let g=m/i,y=o.getPointAt(g),b=r.normals[m],E=r.binormals[m],_=e+(t-e)*g;for(let v=0;v<s;v++){let M=v/s*Math.PI*2;a.push(y.x+(b.x*Math.cos(M)+E.x*Math.sin(M))*_,y.y+(b.y*Math.cos(M)+E.y*Math.sin(M))*_,y.z+(b.z*Math.cos(M)+E.z*Math.sin(M))*_)}}for(let m=0;m<i;m++)for(let g=0;g<s;g++){let y=m*s+g,b=m*s+(g+1)%s,E=(m+1)*s+g,_=(m+1)*s+(g+1)%s;c.push(y,b,E,b,_,E)}let l=o.getPointAt(1),u=o.getTangentAt(1),h=r.normals[i],d=r.binormals[i],f=i*s;for(let m of[.5,1,1.35]){let g=t*Math.cos(m),y=t*Math.sin(m),b=a.length/3;for(let E=0;E<s;E++){let _=E/s*Math.PI*2;a.push(l.x+u.x*y+(h.x*Math.cos(_)+d.x*Math.sin(_))*g,l.y+u.y*y+(h.y*Math.cos(_)+d.y*Math.sin(_))*g,l.z+u.z*y+(h.z*Math.cos(_)+d.z*Math.sin(_))*g)}for(let E=0;E<s;E++){let _=(E+1)%s;c.push(f+E,f+_,b+E,f+_,b+_,b+E)}f=b}let p=a.length/3;a.push(l.x+u.x*t,l.y+u.y*t,l.z+u.z*t);for(let m=0;m<s;m++)c.push(f+m,f+(m+1)%s,p);let x=new zt;return x.setAttribute("position",new Qe(a,3)),x.setIndex(c),x.computeVertexNormals(),x}var S2=.0058,xl=(n,e,t)=>n-e+Math.sqrt(Math.max(0,e*e-t*t)),am=(n,e,t)=>(i,s,o)=>Math.hypot(i-(n-e),s,o-t)-e;function R2(){let i=rt(0,.012,-.01,.2,.2,.21),s=rt(-.085,.02,-.045,.15,.165,.165),o=Wt(-.09,-.06,.1),r=rt(o.x,o.y,o.z,.12,.11,.125),a=Wt(-.13,-.075,.11),c=Wt(-.235,-.088,.14),l=Gr(a,c,.052),u=am(.13,.42,-.012),h=(v,M,w)=>{let R=ge(ge(i(v,M,w),s(v,M,w),.07),r(v,M,w),.045);return R=ge(R,l(v,M,w),.045),X(R,u(v,M,w),.05)},d=Wt(0,.05,-.1),f=Wt(0,.1,-.03),p=v=>Wt(xl(.13,.42,Math.hypot(v.y,v.z- -.012))+.002,v.y,v.z),x=p(d),m=p(f),g=Fe(x.x,x.y,x.z,m.x,m.y,m.z,.0085),y=(v,M,w)=>X(h(v,M,w),-g(v,M,w),.003),b=c.clone().sub(a).normalize(),E=Gr(c,c.clone().addScaledVector(b,.26),.1);return{f:y,cut:(v,M,w)=>Math.min(y(v,M,w),E(v,M,w)),D:.13,CZ:-.012,Rd:.42,padR:.128,sA:a,sB:c,micAt:m.clone(),tipOval:.84,fin:null,grille:null,ventAt:Wt(-.07,-.168,.08),min:[-.34,-.3,-.34],max:[.18,.28,.34]}}function A2(){let i=rt(0,0,-.01,.17,.185,.2),s=rt(-.07,.015,-.05,.13,.15,.15),o=Wt(-.075,-.055,.1),r=rt(o.x,o.y,o.z,.105,.1,.115),a=Wt(-.11,-.07,.11),c=Wt(-.205,-.082,.135),l=Gr(a,c,.048),u=am(.108,.36,-.01),h=(E,_,v)=>{let M=ge(ge(i(E,_,v),s(E,_,v),.06),r(E,_,v),.04);return M=ge(M,l(E,_,v),.04),X(M,u(E,_,v),.05)},d=Wt(0,-.07,-.07),f=xl(.108,.36,Math.hypot(d.y,d.z- -.01)),p=h,x=[[-.1,.12,-.15],[-.09,.17,-.1],[-.08,.19,-.04],[-.07,.185,.03],[-.065,.165,.09]].map(E=>Wt(...E)),m=[];for(let E=1;E<x.length;E++)m.push(Gr(x[E-1],x[E],.04));let g=c.clone().sub(a).normalize(),y=Gr(c,c.clone().addScaledVector(g,.26),.095);return{f:p,cut:(E,_,v)=>{let M=Math.min(p(E,_,v),y(E,_,v));for(let w of m)M=Math.min(M,w(E,_,v)-.006);return M},D:.108,CZ:-.01,Rd:.36,padR:.115,sA:a,sB:c,micAt:Wt(f,d.y,d.z),tipOval:.9,fin:{pts:x},grille:{at:Wt(f,d.y,d.z),ry:.034,rz:.052,n:Wt(1,0,0)},ventAt:Wt(-.06,-.15,.085),min:[-.3,-.26,-.34],max:[.16,.42,.3]}}var C2={"google-pixel-buds-pro":R2,"google-pixel-buds-pro2":A2};function P2(n,e,t,i,s){let o=Ie(`pixel-${s}-bud`,()=>Se(i.f,i.min,i.max,S2,{mix:(g,y,b,E)=>nh(.9,.97,E)*nh(i.D-.016,i.D-.006,g)*nh(i.padR+.004,i.padR-.01,Math.hypot(y,b-i.CZ))})),r=new W,a=t(new N(o,e.shell),"touch"),c=v2(i.padR,i.padR,(g,y)=>xl(i.D,i.Rd,Math.min(1,Math.hypot(g,y))*i.padR)-i.D,n);c.position.set(i.D+.0012,0,i.CZ);let l=e.inner.clone();l.emissive=new $(0);let u;if(i.grille){let g=i.grille,y=Ot(g.rz,g.ry,2,(b,E)=>xl(i.D,i.Rd,Math.hypot(g.at.y+E*g.ry,g.at.z-b*g.rz-i.CZ))-g.at.x,{rings:8,seg:96}).rotateY(Math.PI/2);u=t(new N(y,l),"mics"),u.position.copy(g.at).add(Wt(.0015,0,0))}else u=t(new N(new st(.0072,.05,4,10).rotateX(Math.PI/2),l),"mics"),u.position.copy(i.micAt).add(Wt(0,-.025,.033).multiplyScalar(0)),u.visible=!1;let h=t(new N(new st(.0065,.04,4,10).rotateX(Math.PI/2).rotateZ(Math.PI/2),e.mesh),"mics"),d=et(i.f,Wt(i.ventAt.x,i.ventAt.y+.08,i.ventAt.z),Wt(0,-1,0),.4);h.position.copy(d).add(Wt(0,.003,0)),im(h,Wt(0,-1,0));let f=[];for(let g of[-.04,0]){let y=et(i.f,Wt(-.12,-.05,g-.09),Wt(0,-.7,-.7).normalize(),.4),b=new N(new le(.011,.011,.005,16),e.pin);b.position.copy(y),im(b,Wt(0,-.7,-.7).normalize()),f.push(b)}let p=b2(e,t,i);_2(p,i.sA,i.sB);let x=w2(e,t);x.position.set(-.08,0,0),r.add(a,c,h,...f,p,x),u.visible&&r.add(u);let m=null;return i.fin&&(m=t(new N(T2(i.fin.pts,.045,.036),e.fin),"tips"),r.add(m)),{group:r,head:a,tipGroup:p,driverGroup:x,stemGroup:new W,touch:c,micMat:u.material,micAt:i.micAt,tipBase:p.position.clone(),tipDir:i.sB.clone().sub(i.sA).normalize(),drvBase:x.position.x,fin:m}}var I2={"google-pixel-buds-pro":{hw:.55,egg:.09,hd:.232,r:.37,rr:.14,H:.91,LH:.3,notch:!0,margin:.012,T:.022,bs:.93,pose:{x:.285,y:.12,z:-.02,rot:[["x",.55],["z",-.16],["y",-Math.PI/2+.25],["z",Math.PI/2]]},view:7},"google-pixel-buds-pro2":{hw:.57,egg:.04,hd:.232,r:.25,rr:.1,H:.9,LH:.3,notch:!0,margin:.012,T:.022,bs:.93,pose:{x:.285,y:.12,z:0,rot:[["x",.55],["z",-.14],["y",-Math.PI/2],["z",Math.PI/2]]},view:7}},gl=.006,cm=-1,H2=.03;function lm(n,e,t){let i=t==="R"?1:-1,s=new wt;for(let[r,a]of n.pose.rot)s.multiply(new wt().setFromAxisAngle(r==="x"?Wt(1,0,0):r==="y"?Wt(0,1,0):Wt(0,0,1),r==="x"?a:i*a));let o=Wt(i*n.pose.x,e-H2+n.pose.y,n.pose.z);return{dir:i,pos:o,quat:s,matrix:new Ze().compose(o,s,Wt(i*n.bs,n.bs,n.bs))}}function L2(n,e,t,i){let s=a=>{let c=lm(t,i,a).matrix.clone().invert().elements,[l,u,h,d,f,p,x,m,g,y,b,E,_,v,M]=c,w=_,R=v,T=M;return(C,P,A)=>{let S=l*C+f*P+g*A+w,I=u*C+p*P+y*A+R,H=h*C+x*P+b*A+T,D=Math.hypot(S,I,H);return D>.7?D-.66:e.cut(S,I,H)}},o=s("L"),r=s("R");return(a,c,l)=>Math.min(o(a,c,l),r(a,c,l))-t.margin}var sm=(n,e,t,i,s,o,r=0)=>(a,c,l)=>{let u=1+r*(o-c)/e,d=fu(a/u,c-o,n,e,i)*Math.min(1,u)+s,f=Math.abs(l)-t+s;return Math.min(Math.max(d,f),0)+Math.hypot(Math.max(d,0),Math.max(f,0))-s};function D2(n,e){let t=I2[n],{hw:i,hd:s,r:o,rr:r,H:a,LH:c,T:l}=t,u=a-c,h=.005,d=sm(i,a/2,s,o,r,a/2,t.egg),f=sm(i-l,a/2-l,s-l,Math.max(.03,o-l),Math.max(.02,r-l),a/2,t.egg),p=L2(n,e,t,u),x=ut(0,u-h,s,.07,.012,.03,.009);return{C:t,HB:u,outer:d,base:(y,b,E)=>{let _=X(d(y,b,E),b-(u-h),.02);return _=X(_,-Math.max(p(y,b,E),d(y,b,E)+.03),.01),t.notch&&(_=X(_,-x(y,b,E),.004)),_},lid:(y,b,E)=>X(X(d(y,b,E),u+h-b,.02),-f(y,b,E),.022)}}function N2(n,e,t,i){let s=D2(n,e),{hw:o,hd:r,H:a}=s.C,c=s.HB,l=(v,M,w)=>s.outer(v,M,w)<-.027?1:0,u=.03,h=-u+Math.round((c-.06+u)/gl)*gl+1e-5,d=(v,M,w)=>s.outer(v,M,w)<-.027?1:M>h?2:0,f=Ie(`pixel-${n}-case2`,()=>Se(s.base,[-o-u,-u,-r-u],[o+u,c+.02,r+u],gl,{classify:d})),p=Ie(`pixel-${n}-lid`,()=>Se(s.lid,[-o-u,c-.02,-r-u],[o+u,a+.08,r+u],gl,{classify:l}).translate(0,-c,r)),x=new W;x.position.y=cm;let m=i(new N(f,[t.case,t.well,t.collar]),"case"),g=i(new N(p,[t.caseLid,t.well]),"case");x.add(m);let y=new W;y.position.set(0,c,-r),y.add(g),y.rotation.x=-1.9,x.add(y);let b=new N(new le(.036,.036,.012,28).rotateX(Math.PI/2),t.inner);b.position.set(0,c*.55,-r+.002),b.userData.part="case",x.add(b);let E=new gt({color:0,toneMapped:!1}),_=new N(new Ct(.012,14,10),E);return _.scale.z=.4,_.position.set(0,c-.075,r+.001),_.userData.part="case",x.add(_),{caseGroup:x,lidPivot:y,leds:[_],HB:c,D:r*2,C:s.C,caseMats:[m,g]}}function oh(n="google-pixel-buds-pro",e){rm[n]||(n="google-pixel-buds-pro");let t=ih[n],i=Object.keys(t),s=t[e]||t[i[0]],o=M2(n,s),r=C2[n](),a={},c=new W;c.name=n;let l=(L,U)=>{L.userData.part=U,L.castShadow=!0;let G=q=>{let J=q.clone();return q.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(J.onBeforeCompile=q.onBeforeCompile,J.customProgramCacheKey=q.customProgramCacheKey),J.userData=q.userData,J};L.material=Array.isArray(L.material)?L.material.map(G):G(L.material);for(let q of[L.material].flat())(a[U]||=new Set).add(q);return L},{caseGroup:u,lidPivot:h,leds:d,HB:f,D:p,C:x,caseMats:m}=N2(n,r,o,l);c.add(u);let g={},y={};for(let L of["L","R"]){let U=lm(x,f,L),G=new W,q=new W,J=P2(L,o,l,r,n);J.group.scale.set(U.dir*x.bs,x.bs,x.bs),q.add(J.group),q.quaternion.copy(U.quat),G.add(q),G.position.set(U.pos.x,cm+U.pos.y,U.pos.z),y[L]=G.position.clone(),c.add(G),g[L]={...J,sideGroup:G,mount:q}}c.position.y=.1,c.scale.setScalar(1.15);let b=new $,E={},_=0,v=0,M=1,w=1,R="off",T=new $(16777215),C=0,P=0,A=0,S=(L,U,G)=>new V(L,U,G),I=[g.L.touch,g.R.touch],H=new Set([g.L.micMat,g.R.micMat]);function D(L){let U=t[L]||t[i[0]];F.finish=t[L]?L:i[0];for(let J of a.touch||[])J.color.setHex(U.body),J.userData.alt&&J.userData.alt.setHex(U.face);for(let J of a.tips||[])J.color&&J.color.getHex()!==526346&&J.color.setHex(U.tip);let[G,q]=m;G.material[0].color.setHex(U.case),q.material[0].color.setHex(U.lid),G.material[1].color.setHex(sh(U)),q.material[1].color.setHex(sh(U)),G.material[2].color.setHex(U.inner??new $(U.case).multiplyScalar(.55).getHex())}let F={root:c,sides:g,parts:a,touchPanel:g.R.touch,touchPanels:I,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finishes:i,finish:i[0],finishLabels:Object.fromEntries(i.map(L=>[L,t[L].label])),setFinish:D,views:{home:{az:.45,polar:1.28,r:x.view},sound:{az:.45,polar:1.28,r:x.view},controls:{az:1.2,polar:1.32,r:x.view-1.4},device:{az:-.25,polar:1.12,r:x.view-.4},explode:{az:.6,polar:1.15,r:x.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>g.R.touch.localToWorld(S(0,.06,0)),mics:()=>g.L.head.localToWorld(g.L.micAt.clone()),tips:()=>g.R.tipGroup.localToWorld(S(-.22,0,0)),case:()=>u.localToWorld(S(.42,f*.6,p/2)),driver:()=>g.R.driverGroup.localToWorld(S(0,.09,0))},setExplode(L){v=L?1:0},toggleSwivel(){w=w?0:1},setExtend(){},setLed(L,U){R=L,U&&T.set(U)},setMicGlow(L){P=L?1:0},thump(L=1){A=Math.max(A,L)},ripple(L,U,G){(G||F.touchPanel).material.uniforms.uRipple.value.set(L.x,L.y,U)},swipe(L,U,G){F.touchPanel.material.uniforms.uSwipe.value.set(L,U,0,G)},get exploded(){return _},update(L,U,G){let q=1-Math.pow(.0015,L);_+=(v-_)*q*.9;let J=om(_);M+=(Math.max(w,J)-M)*q*.7,h.rotation.x=-1.9*om(M);for(let te of["L","R"]){let ne=g[te],fe=te==="R"?1:-1,de=Math.sin(U*1.1+(fe>0?0:1.7))*.03*J,Be=y[te];ne.sideGroup.position.set(Be.x+fe*.3*J,Be.y+.45*J+de,Be.z),ne.tipGroup.position.copy(ne.tipBase).addScaledVector(ne.tipDir,.22*J),ne.driverGroup.visible=J>.02,ne.driverGroup.position.x=ne.drvBase-.16*J;let _t=1+A*.02;ne.group.scale.set(fe*_t*x.bs,_t*x.bs,_t*x.bs)}A*=Math.pow(.02,L);for(let[te,ne]of Object.entries(a)){E[te]=(E[te]||0)+((F.hover===te?1:0)-(E[te]||0))*q,b.copy(F.accent).multiplyScalar(.13*E[te]);for(let fe of ne)fe.emissive&&!H.has(fe)&&fe.emissive.copy(b)}for(let te of I){let ne=te.material.uniforms;ne.uTime.value=U,ne.uColor.value.copy(F.accent),ne.uHoverAmt.value+=((F.hover==="touch"?1:0)-ne.uHoverAmt.value)*q,ne.uEnabled.value+=((G.touchPanel?1:.15)-ne.uEnabled.value)*q}C+=(P-C)*q;let K=C*(.55+.45*Math.sin(U*5));for(let te of H)te.emissive.copy(F.accent).multiplyScalar(K*1.2+.13*(E.mics||0));d.forEach(te=>{let ne=0;R==="connected"?ne=.9:R==="pairing"?ne=Math.sin(U*12)>0?1:0:R==="charging"&&(ne=.4+.6*(.5+.5*Math.sin(U*2))),te.material.color.copy(T).multiplyScalar(ne*3)})}};return c.traverse(L=>{L.isMesh&&L.userData.part&&F.pickables.push(L)}),F.pickables.push(...I.filter(L=>!F.pickables.includes(L))),F}var om=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var B2=Vt(512,.7),Xe=(n,e,t)=>new V(n,e,t);function U2(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new en(t);return i.colorSpace=Nt,i.anisotropy=4,i}var F2=(n,e,t=9)=>U2(128,(i,s)=>{i.fillStyle=n,i.fillRect(0,0,s,s),i.fillStyle=e;for(let o=0,r=t/2;r<s;r+=t*.87,o++)for(let a=(o%2?t/2:0)+t/2;a<s;a+=t)i.beginPath(),i.arc(a,r,t*.28,0,Math.PI*2),i.fill()}),um={roughness:.2,clearcoat:1,clearcoatRoughness:.07},fm={"huawei-freebuds-pro":{body:{color:1447706,...um},face:{color:921361,roughness:.14,clearcoat:1,clearcoatRoughness:.05},case:{color:1579549,roughness:.24,clearcoat:.9,clearcoatRoughness:.1},caseLid:{color:1579549,roughness:.24,clearcoat:.9,clearcoatRoughness:.1},metal:9277591,tipColor:2039844,sleeve:2829360},"huawei-freebuds5":{body:{color:1776671,roughness:.16,clearcoat:1,clearcoatRoughness:.05,metalness:.12},face:{color:1250327,roughness:.12,clearcoat:1,clearcoatRoughness:.04},case:{color:1776671,roughness:.2,clearcoat:.9,clearcoatRoughness:.08,metalness:.1},caseLid:{color:1776671,roughness:.2,clearcoat:.9,clearcoatRoughness:.08,metalness:.1},metal:10132900,tipColor:1316122,sleeve:2829360},"huawei-freebuds-i":{body:{color:1513499,...um},face:{color:987154,roughness:.16,clearcoat:1,clearcoatRoughness:.06},case:{color:1711135,roughness:.74,bump:.2},caseLid:{color:1711135,roughness:.74,bump:.2},metal:8224903,tipColor:2171431,sleeve:2829360},"huawei-freeclip":{body:{color:1513499,roughness:.2,clearcoat:.9,clearcoatRoughness:.08},face:{color:987154,roughness:.16,clearcoat:1,clearcoatRoughness:.06},bridge:{color:1908258,roughness:.62,bump:.16},case:{color:1842721,roughness:.7,bump:.2},caseLid:{color:1842721,roughness:.7,bump:.2},metal:9080211,tipColor:2039844,sleeve:2829360}};function zr(n){return new pe({color:n.color,roughness:n.roughness,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?B2:null,bumpScale:n.bump||0,sheen:n.clearcoat?0:.1,sheenColor:new $(5922408),sheenRoughness:.7})}function O2(n){let e=fm[n];return{body:zr(e.body),face:zr(e.face),bridge:zr(e.bridge||e.body),case:zr(e.case),caseLid:zr(e.caseLid),inner:new me({color:526346,roughness:.85}),silicone:new pe({color:e.tipColor,roughness:.52,sheen:.25,sheenColor:new $(4869720)}),sleeve:new me({color:e.sleeve,roughness:.5}),metal:new pe({color:e.metal,metalness:.9,roughness:.28,clearcoat:.4}),darkGrille:new me({map:F2("#2c2e32","#060607",7),roughness:.7}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function pm(n,e){let t=new W,i=e(new N(new le(.05,.06,.12,32).rotateZ(Math.PI/2),n.inner),"tips");i.position.x=-.04,t.add(i);let s=[];for(let c=0;c<=24;c++){let l=c/24;s.push(new se(.05+.055*Math.sin(Math.min(1,l*1.15)*Math.PI*.62),l*.14))}let o=e(new N(new ot(s,48).rotateZ(Math.PI/2),n.silicone),"tips");o.position.x=-.06,t.add(o);let r=new N(new le(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),n.sleeve);r.position.x=-.185;let a=new N(new dt(.03,24).rotateY(-Math.PI/2),n.inner);return a.position.x=r.position.x-.02,t.add(r,a),t}function mm(n,e,t){let i=new V().subVectors(t,e).normalize();n.position.copy(t),n.quaternion.setFromUnitVectors(Xe(-1,0,0),i)}function El(n,e,t,i){let s=new N(Ot(n,e,2.2,(o,r)=>t*(1-Math.min(1,o*o+r*r)),{rings:12,seg:72}),kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=i==="R"?1:0,s.renderOrder=2,s}function Ml(n,e,t,i=0,s=0){let o=new W;return o.quaternion.setFromUnitVectors(Xe(1,0,0),t),o.position.copy(e).addScaledVector(t,.0015-i),s&&(n.rotation.x=s),o.add(n),o}function bl(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var yl=(n,e)=>(n.quaternion.setFromUnitVectors(Xe(0,1,0),e),n),G2=(n,e,t,i,s=.004)=>(o,r,a)=>{let c=o-n.x,l=r-n.y,u=a-n.z,h=c*e.x+l*e.y+u*e.z,f=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-i+s;return Math.min(Math.max(f,p),0)+Math.hypot(Math.max(f,0),Math.max(p,0))-s},Cs=(n,e,t)=>Fe(n.x,n.y,n.z,e.x,e.y,e.z,t);function z2(n,e,t,i=.04){let s=n.length,o=n.map((r,a)=>cn(r.x,r.y,r.z,e+(t-e)*(a/(s-1))));return(r,a,c)=>{let l=o[0](r,a,c);for(let u=1;u<s;u++)l=ge(l,o[u](r,a,c),i);return l}}function V2(n,e,t,i){return(s,o,r)=>{let a=1e9;for(let u=1;u<n.length;u++){let h=n[u-1],d=n[u],f=d.x-h.x,p=d.y-h.y,x=s-h.x,m=o-h.y,g=Math.max(0,Math.min(1,(x*f+m*p)/(f*f+p*p)));a=Math.min(a,Math.hypot(x-f*g,m-p*g))}let c=a-(e-i),l=Math.abs(r)-(t-i);return Math.min(Math.max(c,l),0)+Math.hypot(Math.max(c,0),Math.max(l,0))-i}}var k2=(n,e,t,i,s,o)=>Array.from({length:o+1},(r,a)=>{let c=i+(s-i)*(a/o);return Xe(n+t*Math.cos(c),e+t*Math.sin(c),0)}),_l=.0056;function W2(){let n=(f,p,x)=>X(rt(-.02,.06,0,.155,.165,.17)(f,p,x),f-.115,.06),e=Xe(.04,-.15,.03),t=ut(e.x,e.y,e.z,.075,.15,.075,.04),i=Xe(-.1,.03,.04),s=Xe(-.2,0,.05),o=Cs(i,s,.05),r=(f,p,x)=>ge(ge(n(f,p,x),t(f,p,x),.06),o(f,p,x),.045),a=Xe(e.x+.075+.02,0,e.z),c=Cs(Xe(a.x,-.25,a.z),Xe(a.x,-.08,a.z),.034),l=(f,p,x)=>X(r(f,p,x),-c(f,p,x),.012),u=s.clone().sub(i).normalize(),h=Cs(s,s.clone().addScaledVector(u,.12),.085);return{f:l,cut:(f,p,x)=>Math.min(l(f,p,x),h(f,p,x)),sA:i,sB:s,dimAt:Xe(e.x+.075-.003,-.165,e.z),micAt:Xe(.04,-.3,.03),dimLen:.085,ventAt:Xe(.113,.12,0),min:[-.34,-.42,-.3],max:[.2,.3,.3]}}function X2(){let n=rt(0,.1,0,.16,.19,.2),e=z2([Xe(0,.05,.02),Xe(.005,-.04,.045),Xe(.012,-.13,.07),Xe(.02,-.21,.085),Xe(.025,-.28,.09)],.12,.034,.05),t=(a,c,l)=>{let u=ge(n(a,c,l),e(a,c,l),.09);return u=X(u,a-.125,.07),u=X(u,-a-.1,.05),u},i=Xe(-.1,.1,.03),s=Xe(-1,0,0),o=G2(i,s,.075,.01),r=(a,c,l)=>X(t(a,c,l),-o(a,c,l),.005);return{f:r,cut:r,G:i,gDir:s,micAt:Xe(.03,-.27,.095),min:[-.26,-.4,-.3],max:[.2,.34,.32]}}function q2(){let n=(p,x,m)=>X(rt(-.02,.05,0,.17,.17,.185)(p,x,m),p-.12,.08),e=Xe(.02,-.03,.03),t=Xe(.03,-.17,.05),i=Cs(e,t,.075),s=Xe(-.1,.03,.04),o=Xe(-.2,0,.05),r=Cs(s,o,.052),a=(p,x,m)=>ge(ge(n(p,x,m),i(p,x,m),.08),r(p,x,m),.05),c=Xe(.1,-.09,.045),l=Cs(Xe(c.x,-.13,c.z),Xe(c.x,-.05,c.z),.026),u=(p,x,m)=>X(a(p,x,m),-l(p,x,m),.01),h=o.clone().sub(s).normalize(),d=Cs(o,o.clone().addScaledVector(h,.12),.085);return{f:u,cut:(p,x,m)=>Math.min(u(p,x,m),d(p,x,m)),sA:s,sB:o,dimAt:Xe(.09,-.09,.045),micAt:Xe(.03,-.25,.05),ventAt:Xe(.117,.14,.03),min:[-.32,-.38,-.3],max:[.2,.3,.3]}}var gm={ballC:Xe(.135,0,0),ballR:.11,beanC:Xe(-.135,0,0),beanRx:.13,beanRy:.14,beanRz:.138};function Y2(){let{ballC:n,ballR:e,beanC:t,beanRx:i,beanRy:s,beanRz:o}=gm,r=(x,m,g)=>X(rt(n.x,n.y,n.z,e,e,e)(x,m,g),n.x-.092-x,.04),a=rt(t.x,t.y,t.z,i,s,o),c=n.x-.012,l=t.x+.025,u=(c+l)/2,h=(c-l)/2,d=.2,f=[Xe(c,.04,0),...k2(u,d,h,0,Math.PI,32).map(x=>Xe(x.x,x.y,0)),Xe(l,.04,0)],p=V2(f,.027,.032,.025);return{ballF:r,beanF:a,bridge:p,bridgePts:f,top:d+h+.027}}function Z2(){let{ballF:n,beanF:e,bridge:t,bridgePts:i,top:s}=Y2(),o=(r,a,c)=>ge(ge(n(r,a,c),e(r,a,c),.03),t(r,a,c),.02);return{f:o,cut:o,ballF:n,beanF:e,bridge:t,bridgePts:i,top:s,...gm,micAt:Xe(-.135,-.04,.136),min:[-.3,-.2,-.18],max:[.3,.4,.18]}}var $2={"huawei-freebuds-pro":W2,"huawei-freebuds5":X2,"huawei-freebuds-i":q2,"huawei-freeclip":Z2};function yo(n,e=.011){let t=n.inner.clone();return t.emissive=new $(0),new N(new le(e,e,.004,18),t)}function K2(n,e,t,i,s){let o=Ie(`huawei-${s}-bud`,()=>Se(i.f,i.min,i.max,_l)),r=new W,a=t(new N(o,e.body),"touch"),c=El(.03,i.dimLen,0,n),l=Ml(c,Xe(i.dimAt.x-.003,i.dimAt.y,i.dimAt.z),Xe(1,0,0),0),u=t(new N(new Ft(.056,.006,10,40).rotateY(Math.PI/2),e.metal),"tips"),h=i.sB.clone().sub(i.sA).normalize();u.position.copy(i.sA).addScaledVector(h,.07),u.quaternion.setFromUnitVectors(Xe(1,0,0),h);let d=yo(e,.012);d.position.copy(i.micAt),d.position.y+=.002,t(d,"mics");let f=yo(e,.0075);f.rotation.z=Math.PI/2,f.position.copy(i.ventAt),t(f,"mics");let p=pm(e,t);mm(p,i.sA,i.sB),p.scale.setScalar(.75);let x=bl(e,t);return x.position.set(-.08,.04,0),r.add(a,l,u,d,f,p,x),{group:r,head:a,tipGroup:p,driverGroup:x,stemGroup:new W,touch:c,micMat:d.material,micAt:i.micAt,tipBase:p.position.x,drvBase:x.position.x}}function J2(n,e,t,i,s){let o=Ie(`huawei-${s}-bud`,()=>Se(i.f,i.min,i.max,_l)),r=new W,a=t(new N(o,e.body),"touch"),c=El(.09,.12,0,n),l=et(i.f,Xe(0,.1,0),Xe(1,0,0),.4),u=Ml(c,l,Xe(1,0,0),0),h=new W,d=t(yl(new N(new le(.07,.07,.006,40),e.darkGrille),i.gDir),"tips");d.position.set(0,0,0);let f=t(yl(new N(new Ft(.073,.005,10,48).rotateX(Math.PI/2),e.metal),i.gDir),"tips");h.add(d,f),h.position.copy(i.G).addScaledVector(i.gDir,-.004);let p=yo(e,.01);p.rotation.z=Math.PI/2,p.position.set(i.micAt.x+0,i.micAt.y,i.micAt.z),p.quaternion.setFromUnitVectors(Xe(0,1,0),Xe(.2,-.95,.2).normalize()),p.position.copy(i.micAt),t(p,"mics");let x=bl(e,t);return x.position.set(-.04,.1,.03),r.add(a,u,h,p,x),{group:r,head:a,tipGroup:h,driverGroup:x,stemGroup:new W,touch:c,micMat:p.material,micAt:i.micAt,tipBase:h.position.x,drvBase:x.position.x}}function j2(n,e,t,i,s){let o=Ie(`huawei-${s}-bud`,()=>Se(i.f,i.min,i.max,_l)),r=new W,a=t(new N(o,e.body),"touch"),c=El(.026,.075,0,n),l=Ml(c,Xe(i.dimAt.x-.004,i.dimAt.y,i.dimAt.z),Xe(1,0,0),0),u=yo(e,.011);u.position.copy(i.micAt),u.position.y+=.003,t(u,"mics");let h=yo(e,.007);h.rotation.z=Math.PI/2,h.position.copy(i.ventAt),t(h,"mics");let d=pm(e,t);mm(d,i.sA,i.sB),d.scale.setScalar(.75);let f=bl(e,t);return f.position.set(-.08,.04,0),r.add(a,l,u,h,d,f),{group:r,head:a,tipGroup:d,driverGroup:f,stemGroup:new W,touch:c,micMat:u.material,micAt:i.micAt,tipBase:d.position.x,drvBase:f.position.x}}function Q2(n,e,t,i,s){let o=(b,E,_)=>i.bridge(b,E,_)<Math.min(i.ballF(b,E,_),i.beanF(b,E,_))-.004?1:0,r=Ie(`huawei-${s}-bud`,()=>Se(i.f,i.min,i.max,_l,{classify:o})),a=new W,c=t(new N(r,[e.body,e.bridge]),"touch"),l=El(.07,.07,0,n),u=et(i.f,Xe(i.ballC.x,i.ballC.y,i.ballC.z),Xe(1,0,0),.4),h=Ml(l,u,Xe(1,0,0),.004),d=new W,f=et(i.f,Xe(i.ballC.x,i.ballC.y,i.ballC.z),Xe(-1,0,0),.4),p=t(yl(new N(new le(.05,.05,.006,36),e.darkGrille),Xe(1,0,0)),"tips"),x=t(yl(new N(new Ft(.052,.005,10,40).rotateX(Math.PI/2),e.metal),Xe(1,0,0)),"tips");d.add(p,x),d.position.copy(f);let m=yo(e,.008);m.position.copy(i.micAt),m.quaternion.setFromUnitVectors(Xe(0,1,0),Xe(0,0,1)),t(m,"mics");let g=[];for(let b of[-.03,.03]){let E=t(new N(new le(.014,.014,.006,20),e.metal),"tips"),_=-i.beanRy*Math.sqrt(Math.max(0,1-(b/i.beanRx)**2))+.002;E.position.set(i.beanC.x+b,_,0),g.push(E)}let y=bl(e,t);return y.position.set(i.ballC.x-.05,i.ballC.y,0),a.add(c,h,d,m,y,...g),{group:a,head:c,tipGroup:d,driverGroup:y,stemGroup:new W,touch:l,micMat:m.material,micAt:i.micAt,tipBase:d.position.x,drvBase:y.position.x}}var ew={"huawei-freebuds-pro":K2,"huawei-freebuds5":J2,"huawei-freebuds-i":j2,"huawei-freeclip":Q2},tw={"huawei-freebuds-pro":{hw:.599,hd:.223,r:.223,rr:.17,H:.853,LH:.34,dome:.03,notch:!0,led:"dot",margin:.016,button:!0,pose:{x:.18,y:-.03,z:0,face:[-.93,-.25,.12],down:[0,-1,.1]},view:7.2},"huawei-freebuds5":{hw:.62,hd:.33,r:.33,rr:.3,H:1,LH:.36,dome:.09,notch:!0,led:"dot",margin:.016,button:!1,pose:{x:.27,y:.14,z:0,face:[.45,.3,.84],down:[0,-.9,.3]},view:7.4},"huawei-freebuds-i":{hw:.562,hd:.245,r:.245,rr:.225,H:.876,LH:.3,dome:.05,notch:!0,led:"dot",margin:.016,button:!0,pose:{x:.15,y:.02,z:0,face:[-.93,-.15,.12],down:[0,-1,.1]},view:7},"huawei-freeclip":{hw:.543,hd:.249,r:.249,rr:.235,H:.945,LH:.4,dome:.03,notch:!0,led:"dot",margin:.014,button:!1,pose:{x:.255,y:.02,z:0,face:[1,0,0],down:[0,-1,0]},view:7.2}},hm=.0078,xm=-1,ym=.03;function nw(n,e){let t=Xe(...n.pose.face).normalize(),s=Xe(...n.pose.down).clone().negate();s.addScaledVector(t,-s.dot(t)).normalize();let o=new V().crossVectors(t,s),r=new Ze().makeBasis(t,s,o);if(e<0){let a=new Ze().makeScale(-1,1,1);r.premultiply(a).multiply(a)}return new wt().setFromRotationMatrix(r)}function Em(n,e,t){let i=t==="R"?1:-1,s=Xe(i*n.pose.x,e-ym+n.pose.y,n.pose.z),o=nw(n,i);return{dir:i,pos:s,quat:o,matrix:new Ze().compose(s,o,Xe(i,1,1))}}function iw(n,e,t,i){let s=a=>{let c=Em(t,i,a).matrix.clone().invert().elements,[l,u,h,,d,f,p,,x,m,g,,y,b,E]=c;return(_,v,M)=>{let w=l*_+d*v+x*M+y,R=u*_+f*v+m*M+b,T=h*_+p*v+g*M+E,C=Math.hypot(w,R,T);return C>.7?C-.66:e.cut(w,R,T)}},o=s("L"),r=s("R");return(a,c,l)=>Math.min(o(a,c,l),r(a,c,l))-t.margin}function sw(n,e){let t=tw[n],{hw:i,hd:s,r:o,rr:r,H:a,LH:c,dome:l}=t,u=a-c,h=.036,d=.005,f=tt(i,s,o,0,a,r),p=(_,v,M)=>f(_,v,M)-(l?l*Math.max(0,Math.min(1,(v-u)/c))*Math.max(0,1-(_/i)**2):0),x=tt(i-h,s-h,Math.max(.03,o-h),u-.2,a-h-.01,Math.max(.02,r-h)),m=tt(i-h,s-h,Math.max(.03,o-h),u-ym,u+.2,.01),g=iw(n,e,t,u),y=ut(0,u-d,s,.075,.011,.03,.009);return{C:t,HB:u,outer:p,base:(_,v,M)=>{let w=X(p(_,v,M),v-(u-d),.022);return w=X(w,-m(_,v,M),.022),w=X(w,-Math.max(g(_,v,M),p(_,v,M)+.045),.012),t.notch&&(w=X(w,-y(_,v,M),.004)),w},lid:(_,v,M)=>X(X(p(_,v,M),u+d-v,.024),-x(_,v,M),.026)}}function ow(n,e,t,i){let s=sw(n,e),{hw:o,hd:r,H:a}=s.C,c=s.HB,l=(b,E,_)=>s.outer(b,E,_)<-.027?1:0,u=.03,h=Ie(`huawei-${n}-case`,()=>Se(s.base,[-o-u,-u,-r-u],[o+u,c+.02,r+u],hm,{classify:l})),d=Ie(`huawei-${n}-lid`,()=>Se(s.lid,[-o-u,c-.02,-r-u],[o+u,a+s.C.dome+.05,r+u],hm,{classify:l}).translate(0,-c,r)),f=new W;f.position.y=xm;let p=i(new N(h,[t.case,t.inner]),"case"),x=i(new N(d,[t.caseLid,t.inner]),"case");f.add(p);let m=new W;m.position.set(0,c,-r),m.add(x),m.rotation.x=-1.9,f.add(m);let g=new gt({color:0,toneMapped:!1}),y=new N(new Ct(.011,14,10),g);if(y.scale.z=.4,y.position.set(0,c*.62,r+.001),y.userData.part="case",f.add(y),s.C.button){let b=new N(new le(.016,.016,.01,20).rotateZ(Math.PI/2),t.metal.clone());b.position.set(o-.002,c*.4,0),b.userData.part="case",f.add(b)}return{caseGroup:f,lidPivot:m,leds:[y],HB:c,D:r*2,C:s.C}}function Vr(n="huawei-freebuds-pro"){fm[n]||(n="huawei-freebuds-pro");let e=O2(n),t=$2[n](),i={},s=new W;s.name=n;let o=(S,I)=>{S.userData.part=I,S.castShadow=!0;let H=D=>{let F=D.clone();return D.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(F.onBeforeCompile=D.onBeforeCompile,F.customProgramCacheKey=D.customProgramCacheKey),F};S.material=Array.isArray(S.material)?S.material.map(H):H(S.material);for(let D of[S.material].flat())(i[I]||=new Set).add(D);return S},{caseGroup:r,lidPivot:a,leds:c,HB:l,D:u,C:h}=ow(n,t,e,o);s.add(r);let d={},f={};for(let S of["L","R"]){let I=Em(h,l,S),H=new W,D=new W,F=ew[n](S,e,o,t,n);F.group.scale.x=I.dir,D.add(F.group),D.quaternion.copy(I.quat),H.add(D),H.position.set(I.pos.x,xm+I.pos.y,I.pos.z),f[S]=H.position.clone(),s.add(H),d[S]={...F,sideGroup:H,mount:D}}s.position.y=.1,s.scale.setScalar(1.15);let p=n==="huawei-freeclip"||n==="huawei-freebuds5"?.3:.12,x=new $,m={},g=0,y=0,b=1,E=1,_="off",v=new $(16777215),M=0,w=0,R=0,T=(S,I,H)=>new V(S,I,H),C=[d.L.touch,d.R.touch],P=new Set([d.L.micMat,d.R.micMat]),A={root:s,sides:d,parts:i,touchPanel:d.R.touch,touchPanels:C,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>d.R.touch.localToWorld(T(0,.06,0)),mics:()=>d.L.head.localToWorld(d.L.micAt.clone()),tips:()=>d.R.tipGroup.localToWorld(T(-.22,0,0)),case:()=>r.localToWorld(T(.42,l*.6,u/2)),driver:()=>d.R.driverGroup.localToWorld(T(0,.09,0))},setExplode(S){y=S?1:0},toggleSwivel(){E=E?0:1},setExtend(){},setLed(S,I){_=S,I&&v.set(I)},setMicGlow(S){w=S?1:0},thump(S=1){R=Math.max(R,S)},ripple(S,I,H){(H||A.touchPanel).material.uniforms.uRipple.value.set(S.x,S.y,I)},swipe(S,I,H){A.touchPanel.material.uniforms.uSwipe.value.set(S,I,0,H)},get exploded(){return g},update(S,I,H){let D=1-Math.pow(.0015,S);g+=(y-g)*D*.9;let F=dm(g);b+=(Math.max(E,F)-b)*D*.7,a.rotation.x=-1.9*dm(b);for(let U of["L","R"]){let G=d[U],q=U==="R"?1:-1,J=Math.sin(I*1.1+(q>0?0:1.7))*.03*F,K=f[U];G.sideGroup.position.set(K.x+q*.3*F,K.y+.45*F+J,K.z),G.tipGroup.position.x=G.tipBase-p*F,G.driverGroup.visible=F>.02,G.driverGroup.position.x=G.drvBase-.16*F;let te=1+R*.02;G.group.scale.set(q*te,te,te)}R*=Math.pow(.02,S);for(let[U,G]of Object.entries(i)){m[U]=(m[U]||0)+((A.hover===U?1:0)-(m[U]||0))*D,x.copy(A.accent).multiplyScalar(.13*m[U]);for(let q of G)q.emissive&&!P.has(q)&&q.emissive.copy(x)}for(let U of C){let G=U.material.uniforms;G.uTime.value=I,G.uColor.value.copy(A.accent),G.uHoverAmt.value+=((A.hover==="touch"?1:0)-G.uHoverAmt.value)*D,G.uEnabled.value+=((H.touchPanel?1:.15)-G.uEnabled.value)*D}M+=(w-M)*D;let L=M*(.55+.45*Math.sin(I*5));for(let U of P)U.emissive.copy(A.accent).multiplyScalar(L*1.2+.13*(m.mics||0));c.forEach(U=>{let G=0;_==="connected"?G=.9:_==="pairing"?G=Math.sin(I*12)>0?1:0:_==="charging"&&(G=.4+.6*(.5+.5*Math.sin(I*2))),U.material.color.copy(v).multiplyScalar(G*3)})}};return s.traverse(S=>{S.isMesh&&S.userData.part&&A.pickables.push(S)}),A.pickables.push(...C.filter(S=>!A.pickables.includes(S))),A}var dm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var ah=Vt(512,.7),Oe=(n,e,t)=>new V(n,e,t),kr=(n,e,t)=>n+(e-n)*t,vl=n=>Math.max(0,Math.min(1,n));var Mm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function wm(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let o=new en(s);return i&&(o.colorSpace=Nt),o.wrapS=o.wrapT=On,o.anisotropy=4,o}function bm(n="#17181c",e="#8d909a"){let t=7,i=()=>(t=t*16807%2147483647)/2147483647;return wm(256,256,(s,o,r)=>{s.fillStyle=n,s.fillRect(0,0,o,r),s.filter="blur(1.4px)";for(let a=0;a<16;a++){let c=i()*o,l=i()*r,u=i()*Math.PI*2;s.strokeStyle=e,s.globalAlpha=.25+i()*.5,s.lineWidth=1.2+i()*3,s.beginPath(),s.moveTo(c,l);for(let h=0;h<14;h++)u+=(i()-.5)*1.1,c+=Math.cos(u)*14,l+=Math.sin(u)*14,s.lineTo(c,l);s.stroke()}s.globalAlpha=1,s.filter="none"})}var rw=(n="#0b0b0d",e="#3b3d43")=>wm(64,64,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i),t.fillStyle=e;for(let s=4;s<i;s+=8)for(let o=s/8%2?8:4;o<i;o+=8)t.beginPath(),t.arc(o,s,1.9,0,Math.PI*2),t.fill()});function Ii(n){let e=new pe({color:n.color,roughness:n.roughness??.6,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.4,bumpMap:n.bump?ah:null,bumpScale:n.bump||0,sheen:n.sheen??.1,sheenColor:new $(5922408),sheenRoughness:.7,envMapIntensity:n.env??1});return n.map&&(e.map=typeof n.map=="function"?n.map():n.map),n.opacity!=null&&(e.transparent=!0,e.opacity=n.opacity,e.depthWrite=n.opacity>.9),e}var wl=(n,e,t,i)=>{let s=Math.min(e,t,i);return(o,r,a)=>(Math.hypot((o-n.x)/e,(r-n.y)/t,(a-n.z)/i)-1)*s},aw=(n,e)=>(n.quaternion.setFromUnitVectors(Oe(0,1,0),e),n),cw=(n,e,t,i)=>{let s=n.clone().addScaledVector(e,t-i);return cn(s.x,s.y,s.z,t)},_m=(n,e,t,i,s)=>{let o=i-s,r=n.clone().addScaledVector(t,o),a=e.clone().addScaledVector(t,o);return Fe(r.x,r.y,r.z,a.x,a.y,a.z,i)},lw=(n,e)=>Oe(n(e.x+.004,e.y,e.z)-n(e.x-.004,e.y,e.z),n(e.x,e.y+.004,e.z)-n(e.x,e.y-.004,e.z),n(e.x,e.y,e.z+.004)-n(e.x,e.y,e.z-.004)).normalize();function uw(n,e,{r0:t=.06,dome:i=.09,len:s=.12,oval:o=1,mouth:r=.72}={}){let a=new W,c=e(new N(new le(t*.95,t,.1,32).rotateZ(Math.PI/2),n.silicone),"tips");c.position.x=-.03,c.scale.z=o,a.add(c);let l=[],u=t*r;for(let p=0;p<=32;p++){let x=p/32,m=x<.6?t*.95+(i-t*.95)*Math.sin(x/.6*Math.PI*.5):u+(i-u)*Math.sqrt(Math.max(0,1-((x-.6)/.4)**2));l.push(new se(m,x*s))}let h=e(new N(new ot(l,48).rotateZ(Math.PI/2),n.silicone),"tips");h.position.x=-.05,h.scale.z=o,a.add(h);let d=new N(new le(t*.7,t*.7,.05,28,1,!0).rotateZ(Math.PI/2),n.mesh);d.position.x=-.05-s+.012,d.scale.z=o;let f=new N(new dt(t*.58,24).rotateY(-Math.PI/2),n.mesh);return f.position.x=d.position.x-.014,f.scale.z=o,a.add(d,f),a}function hw(n,e,t=.05,i=1.5){let s=new W,o=e(new N(new dt(t,32).rotateY(-Math.PI/2),n.mesh),"tips");o.scale.z=i,o.position.x=-.0015;let r=e(new N(new Ft(t,.0055,8,48).rotateY(Math.PI/2),n.body),"tips");return r.scale.z=i,s.add(o,r),s}function dw(n,e,t){let i=new N(Ot(n,e,2.4,()=>0,{rings:12,seg:72}),kt([8,14]));return i.rotation.y=Math.PI/2,i.userData.part="touch",i.userData.side=t==="R"?1:0,i.renderOrder=2,i}function lh(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.09,-.016*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.038,.038,.032,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.028,t.add(s),t.visible=!1,t}function uh(n){return{body:Ii(n.body),alt:Ii(n.alt||n.body),case:Ii(n.case),caseLid:Ii(n.lid||n.case),inner:new pe({color:n.inner??526602,roughness:.8,clearcoat:.05,clearcoatRoughness:.6,envMapIntensity:.2,bumpMap:ah,bumpScale:.08}),dark:new me({color:328966,roughness:.9}),silicone:new pe({color:n.tip??1447706,roughness:.58,sheen:.2,sheenColor:new $(4869720),side:Pt}),mesh:new me({color:16777215,map:rw(),roughness:.85,bumpMap:ah,bumpScale:.4}),gold:new pe({color:13806434,metalness:1,roughness:.28}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function fw(n){let e=n.stem,t=e.lean||0,i=e.sweep||0,s=Oe(Math.cos(t),-Math.sin(t),0),o=Oe(-Math.sin(t),-Math.cos(t),0),r=Oe(e.cx,e.top,0),a=e.top-e.bottom,c=(I,H,D)=>{let F=I-r.x,L=H-r.y,U=F*o.x+L*o.y,G=F*s.x+L*s.y,q=D-Math.sin(i)*U,J=vl(U/a),K=kr(e.hxT,e.hxB,J),te=kr(e.hzT,e.hzB,J),ne=Math.abs(G)-K+e.rr,fe=Math.abs(U-a/2)-a/2+e.rr,de=Math.abs(q)-te+e.rr;return Math.hypot(Math.max(ne,0),Math.max(fe,0),Math.max(de,0))+Math.min(Math.max(ne,fe,de),0)-e.rr},l=wl(Oe(...n.head.c),...n.head.r),u=n.low?wl(Oe(...n.low.c),...n.low.r):null,h=Oe(...n.noz.a),d=Oe(...n.noz.b),f=d.clone().sub(h).normalize(),p;if(n.noz.bean){let I=n.noz.bean,H=Fe(h.x,h.y,h.z+I,d.x,d.y,d.z+I,n.noz.r),D=Fe(h.x,h.y,h.z-I,d.x,d.y,d.z-I,n.noz.r);p=(F,L,U)=>X(ge(H(F,L,U),D(F,L,U),.045),d.x-.025-F,.012)}else p=Fe(h.x,h.y,h.z,d.x,d.y,d.z,n.noz.r);let x=s.x*r.x+s.y*r.y+n.faceD,m=(I,H,D)=>{let F=l(I,H,D);return u&&(F=ge(F,u(I,H,D),n.blendLow??.07)),F=ge(F,c(I,H,D),n.blendStem??.05),F=ge(F,p(I,H,D),.05),X(F,I*s.x+H*s.y-x,n.faceSoft??.03)},g=I=>r.clone().addScaledVector(o,I),y=et(m,g(n.pill.u0),s.clone(),.6),b=et(m,g(n.pill.u1),s.clone(),.6),E=_m(y,b,s,n.pill.r,n.pill.depth),_=(I,H,D)=>X(m(I,H,D),-E(I,H,D),.004),v=null,M=null,w=null;if(n.vent){M=Oe(...n.vent.n).normalize(),v=et(m,Oe(...n.vent.from),M,.6),w=Oe(...n.vent.t).normalize();let I=_m(v.clone().addScaledVector(w,-n.vent.len),v.clone().addScaledVector(w,n.vent.len),M,.0115,.02),H=_;_=(D,F,L)=>X(H(D,F,L),-I(D,F,L),.003)}let R=Oe(.3,-1,0).normalize(),T=r.clone().addScaledVector(o,a-.1);T.z+=Math.sin(i)*(a-.1);let C=et(m,T,R.clone(),.6),P=cw(C,R,n.foot??.0105,.018),A=_;_=(I,H,D)=>X(A(I,H,D),-P(I,H,D),.002);let S=y.clone().add(b).multiplyScalar(.5);return{f:_,base:m,n:s,ax:o,T0:r,nA:h,nB:d,dir:f,pA:y,pB:b,pillMid:S,hP:v,hn:M,tangent:w,footP:C,footN:R,P:n}}var pw=.0058,Tm=(n,e)=>Ie(`${n.cachePrefix}-bud`,()=>Se(e.f,e.P.box.min,e.P.box.max,pw,{classify:e.P.classify?(t,i,s,o,r,a)=>e.P.classify(e,t,i,s,o,r,a):null}));function mw(n,e,t,i,s){let o=e.P,r=Tm(n,e),a=new W,c=s(new N(r,[i.body,i.alt]),"touch"),l=new W;l.quaternion.setFromUnitVectors(Oe(1,0,0),e.n),l.position.copy(e.pillMid).addScaledVector(e.n,.0012-o.pill.depth);let u=dw(o.pill.r*1.7,e.pA.distanceTo(e.pB)/2+o.pill.r*1.05,t);l.add(u);let h=i.dark.clone();h.emissive=new $(0);let d=[];if(e.hP){let y=s(new N(new st(.0075,o.vent.len*1.7,4,12),h),"mics");y.quaternion.setFromUnitVectors(Oe(0,1,0),e.tangent),y.position.copy(e.hP).addScaledVector(e.hn,-.012),d.push(y)}let f=s(aw(new N(new le(.0075,.0075,.004,18),h),e.footN),"mics");f.position.copy(e.footP).addScaledVector(e.footN,-.014),d.push(f);let p=new N(new st(o.pill.r*.8,e.pA.distanceTo(e.pB),6,16),i.inner);p.scale.x=.12,p.quaternion.setFromUnitVectors(Oe(0,1,0),e.ax.clone().negate()),p.position.copy(e.pillMid).addScaledVector(e.n,-o.pill.depth+.0012-5e-4);let x;o.hardNozzle?(x=hw(i,s,o.hardNozzle.r,o.hardNozzle.oval),x.position.set(e.nB.x-.025,e.nB.y,e.nB.z)):(x=uw(i,s,o.tip),x.position.copy(e.nB).addScaledVector(e.dir,.045),x.quaternion.setFromUnitVectors(Oe(-1,0,0),e.dir));let m=lh(i,s);m.position.set(-.08,o.head.c[1]-.02,o.head.c[2]);let g=(y,b)=>{let E=et(e.base,y,b.clone().normalize(),.6);return{p:E,n:lw(e.base,E)}};for(let y of[-.04,.04]){let b=g(Oe(0,o.pads,y+Math.sin(o.stem.sweep||0)*(o.stem.top-o.pads)),Oe(-1,0,0)),E=new N(new le(.0085,.0085,.004,16),i.gold);E.quaternion.setFromUnitVectors(Oe(0,1,0),b.n),E.position.copy(b.p).addScaledVector(b.n,6e-4),a.add(E)}return a.add(c,l,p,...d,x,m),{group:a,head:c,tipGroup:x,driverGroup:m,stemGroup:new W,touch:u,micMats:[h],micPos:(e.hP||e.footP).clone(),tipBase:x.position.x,drvBase:m.position.x}}var vm=.0088,Sm=-.85,rh={};function Rm(n,e){if(rh[n.id])return rh[n.id];let t=n.orient,i=n.case,s=i.H-i.LH,o=t.face.clone().normalize().applyAxisAngle(Oe(0,1,0),t.yaw||0),r=t.up.clone().applyAxisAngle(Oe(0,1,0),t.yaw||0);r.addScaledVector(o,-r.dot(o)).normalize();let a=new V().crossVectors(o,r),c=new Ze().makeBasis(o,r,a),l=Tm(n,e).attributes.position.array,u=Oe(1e9,1e9,1e9),h=Oe(-1e9,-1e9,-1e9),d=Oe(0,0,0);for(let E=0;E<l.length;E+=9)d.set(l[E],l[E+1],l[E+2]).applyMatrix4(c),u.min(d),h.max(d);let f=e.nB.clone().addScaledVector(e.dir,e.P.hardNozzle?.03:.16),p=e.P.hardNozzle?[f]:[f,f.clone().add(Oe(0,.08,0)),f.clone().add(Oe(0,-.08,0)),f.clone().add(Oe(0,0,.1))],x=u.clone(),m=h.clone();for(let E of p)d.copy(E).applyMatrix4(c),x.min(d),m.max(d);let g=i.hw-(t.margin??.11)-m.x;g=Math.max(g,(t.gap??.014)-x.x);let y=Oe(t.wx??g,s+t.show-m.y,-(u.z+h.z)/2+(t.dz??-.03)),b={R:c,T:y,bodyLo:u.clone().add(y),bodyHi:h.clone().add(y)};return rh[n.id]=b,b}function gw(n,e){let t=Rm(n,e),i=t.R.clone().transpose().elements,s=Fe(e.nB.x,e.nB.y,e.nB.z,e.nB.x+e.dir.x*.2,e.nB.y+e.dir.y*.2,e.nB.z+e.dir.z*.2,e.P.hardNozzle?.09:.11),o=t.bodyLo.clone().add(t.bodyHi).multiplyScalar(.5),r=t.bodyLo.distanceTo(t.bodyHi)/2+.3,a=n.case.clear??.014,c=(l,u,h)=>{let d=Math.hypot(l-o.x,u-o.y,h-o.z)-r;if(d>.04)return d;let f=l-t.T.x,p=u-t.T.y,x=h-t.T.z,m=i[0]*f+i[4]*p+i[8]*x,g=i[1]*f+i[5]*p+i[9]*x,y=i[2]*f+i[6]*p+i[10]*x;return Math.min(e.base(m,g,y),s(m,g,y))-a};return(l,u,h)=>Math.min(c(l,u,h),c(-l,u,h))}function xw(n,e){let t=n.case,{hw:i,hd:s,r:o,rr:r,H:a,LH:c,dome:l}=t,u=a-c,h=.028,d=.005,f=tt(i,s,o,0,a,r),p=(w,R,T)=>{let C=(1+(t.belly??.04)*Math.sin(Math.PI*vl(R/a)))*(t.taper?1-t.taper*Math.pow(1-vl(R/(a*.75)),2):1),P=l?l*vl((R-u)/c)*Math.max(0,1-(w/i)**2-(T/s)**2*.4):0;return f(w/C,R,T/C)*C-P},x=tt(i-h,s-h,o-h,u-.2,a-h-.01,Math.max(.02,r-h)),m=tt(i-h,s-h,o-h,u-.035,u+.2,.012),g=gw(n,e),y=t.thumb?wl(Oe(0,u-.02,s+.03),.27,.125,.17):null,b=t.thumb?wl(Oe(0,u-.01,s-.04),.245,.1,.075):null,E=t.notch?ut(0,u-d,s,t.notch,.011,.03,.009):null,_=ut(0,u*.38,-s,.05,.015,.03,.013);return{C:t,HB:u,outer:p,base:(w,R,T)=>{let C=X(p(w,R,T),R-(u-d),.008);return C=X(C,-m(w,R,T),.008),C=X(C,-Math.max(g(w,R,T),p(w,R,T)+(t.guard??.035)),.02),b&&(C=ge(C,X(X(b(w,R,T),p(w,R,T),.01),u-.03-R,.008),.012)),E&&(C=X(C,-E(w,R,T),.004)),C=X(C,-_(w,R,T),.003),C},lid:(w,R,T)=>{let C=X(X(p(w,R,T),u+d-R,.008),-x(w,R,T),.01);return y&&(C=X(C,-y(w,R,T),.01)),C},deck:m,cavity:x,well:g}}function yw(n,e,t,i){let s=xw(n,e),{hw:o,hd:r,H:a}=s.C,c=s.HB,l=(R,T,C)=>(s.deck(R,T,C)<.006||s.well(R,T,C)<.012)&&s.outer(R,T,C)<-.022?1:0,u=(R,T,C)=>s.cavity(R,T,C)<.012?1:0,h=.03+(s.C.belly??.04)*Math.max(o,r),d=Ie(`${n.cachePrefix}-case`,()=>Se(s.base,[-o-h,-h,-r-h],[o+h,c+.16,r+h],vm,{classify:l})),f=Ie(`${n.cachePrefix}-lid`,()=>Se(s.lid,[-o-h,c-.02,-r-h],[o+h,a+.08,r+h],vm,{classify:u}).translate(0,-c,r)),p=new W;p.position.y=n.caseY??Sm;let x=i(new N(d,[t.case,t.inner]),"case"),m=i(new N(f,[t.caseLid,t.inner]),"case");p.add(x);let g=new W;g.position.set(0,c,-r),g.add(m),g.rotation.x=-1.9,p.add(g),n.case.transLid&&(m.renderOrder=3);let y=new N(new le(.026,.026,s.C.hinge??.26,24).rotateZ(Math.PI/2),t.inner);y.position.set(0,c-.004,-r+.012),p.add(y);let b=et(s.base,Oe(0,c*.38,0),Oe(0,0,-1),1).z,E=new N(new st(.0105,.07,4,12).rotateZ(Math.PI/2),t.dark);if(E.scale.z=.3,E.position.set(0,c*.38,b+.004),p.add(E),s.C.button){let R=new N(new le(.02,.02,.012,20).rotateX(Math.PI/2),s.C.buttonMat==="alt"?t.alt:t.case);R.position.set(0,c+.02,-r+.032),p.add(R)}let _=[],v=()=>new gt({color:0,toneMapped:!1}),M=(R,T,C,P,A=0)=>{let S=new N(R,v());S.rotation.z=A,S.scale.z=.4,S.position.set(T,C,P),S.userData.part="case",p.add(S),_.push(S)},w=s.C.led||"dot";if(w==="slashes"){let R=c+.03,T=et(s.base,Oe(0,R,r-.2),Oe(0,0,1),.4).z+.001;for(let C of[-.065,0,.065])M(new st(.0062,.036,4,10),C,R,T,-.42)}else{let R=c-(s.C.ledDrop??.075),T=et(s.base,Oe(0,R,r-.2),Oe(0,0,1),.5).z+.001;M(w==="bar"?new st(.0072,.07,4,10).rotateZ(Math.PI/2):new Ct(.0115,14,10),0,R,T)}return{caseGroup:p,lidPivot:g,leds:_,HB:c,D:r*2}}function hh(n,e="black"){n.finishes[e]||(e=Object.keys(n.finishes)[0]);let t=uh(n.finishes[e]),i=n.memo||=fw(n.shape),s={},o=new W;o.name=n.id;let r=(g,y)=>{g.userData.part=y,g.castShadow=!0;let b=E=>{let _=E.clone();return E.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(_.onBeforeCompile=E.onBeforeCompile,_.customProgramCacheKey=E.customProgramCacheKey),_};g.material=Array.isArray(g.material)?g.material.map(b):b(g.material);for(let E of[g.material].flat())(s[y]||=new Set).add(E);return g},{caseGroup:a,lidPivot:c,leds:l,HB:u,D:h}=yw(n,i,t,r);o.add(a);let d={},f=Rm(n,i),p=new Ze().makeScale(-1,1,1),x=new wt().setFromRotationMatrix(f.R),m=new wt().setFromRotationMatrix(p.clone().multiply(f.R).multiply(p));for(let g of["L","R"]){let y=g==="R"?1:-1,b=new W,E=new W,_=mw(n,i,g,t,r);_.group.scale.x=y,E.add(_.group),b.add(E),b.quaternion.copy(y>0?x:m),b.userData.y0=f.T.y+(n.caseY??Sm),b.position.set(y*f.T.x,b.userData.y0,f.T.z),o.add(b),d[g]={..._,sideGroup:b,mount:E}}return o.position.y=0,o.scale.setScalar(n.scale??1.2),dh(n,e,{root:o,sides:d,partMats:s,caseGroup:a,lidPivot:c,leds:l,HB:u,D:h,P:f})}function dh(n,e,t){let{root:i,sides:s,partMats:o,caseGroup:r,lidPivot:a,leds:c,HB:l,D:u,P:h}=t,d=new $,f={},p=0,x=0,m=t.lidStart??1,g=t.lidStart??1,y="off",b=new $(16777215),E=0,_=0,v=0,M=(P,A,S)=>new V(P,A,S),w=[s.L.touch,s.R.touch],R=new Set([...s.L.micMats,...s.R.micMats]),T=n.shield||[.36,.52,.34],C={root:i,sides:s,parts:o,touchPanel:s.R.touch,touchPanels:w,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:0,shieldScale:T,ringScale:n.ring??.66,views:{home:{az:.45,polar:1.28,r:n.view},sound:{az:.45,polar:1.28,r:n.view},controls:{az:1.2,polar:1.32,r:n.view-1.6},device:{az:-.25,polar:1.12,r:n.view-.4},explode:{az:.6,polar:1.15,r:n.view+1},minR:3.2,maxR:12},anchors:{touch:()=>s.R.touch.localToWorld(M(0,.06,0)),mics:()=>s.L.head.localToWorld(s.L.micPos.clone()),tips:()=>s.R.tipGroup.localToWorld(M(-.2,0,0)),case:()=>r.localToWorld(M(.3,l*.9,u/2)),driver:()=>s.R.driverGroup.localToWorld(M(0,.09,0))},finishes:n.finishes,finish:e,setExplode(P){x=P?1:0},toggleSwivel(){g=g?0:1},setExtend(){},setLed(P,A){y=P,A&&b.set(A)},setMicGlow(P){_=P?1:0},thump(P=1){v=Math.max(v,P)},ripple(P,A,S){(S||C.touchPanel).material.uniforms.uRipple.value.set(P.x,P.y,A)},swipe(P,A,S){C.touchPanel.material.uniforms.uSwipe.value.set(P,A,0,S)},get exploded(){return p},update(P,A,S){let I=1-Math.pow(.0015,P);p+=(x-p)*I*.9;let H=Mm(p);m+=(Math.max(g,H)-m)*I*.7;let D=Mm(m);t.onLid?t.onLid(D,H,A):a.rotation.x=-1.9*D;for(let L of["L","R"]){let U=s[L],G=L==="R"?1:-1,q=Math.sin(A*1.1+(G>0?0:1.7))*.03;t.explodePose?t.explodePose(L,U,H,q):U.sideGroup.position.set(G*(h.T.x+.4*H),U.sideGroup.userData.y0+.65*H+q*H,h.T.z),U.tipGroup.position.x=U.tipBase-.3*H,U.driverGroup.visible=H>.02,U.driverGroup.position.x=U.drvBase-.16*H;let J=1+v*.02;U.group.scale.set(G*J,J,J)}v*=Math.pow(.02,P);for(let[L,U]of Object.entries(o)){f[L]=(f[L]||0)+((C.hover===L?1:0)-(f[L]||0))*I,d.copy(C.accent).multiplyScalar(.13*f[L]);for(let G of U)G.emissive&&!R.has(G)&&G.emissive.copy(d)}for(let L of w){let U=L.material.uniforms;U.uTime.value=A,U.uColor.value.copy(C.accent),U.uHoverAmt.value+=((C.hover==="touch"?1:0)-U.uHoverAmt.value)*I,U.uEnabled.value+=((S.touchPanel?1:.15)-U.uEnabled.value)*I}E+=(_-E)*I;let F=E*(.55+.45*Math.sin(A*5));for(let L of R)L.emissive.copy(C.accent).multiplyScalar(F*1.2+.13*(f.mics||0));c.forEach((L,U)=>{let G=0;y==="connected"?G=.9:y==="pairing"?G=Math.sin(A*12)>0?1:0:y==="charging"&&(G=.4+.6*(.5+.5*Math.sin(A*2-U*.6))),L.material.color.copy(b).multiplyScalar(G*3)})}};return i.traverse(P=>{P.isMesh&&P.userData.part&&C.pickables.push(P)}),C.pickables.push(...w.filter(P=>!C.pickables.includes(P))),C}var ch={"xiaomi-redmi-buds-pro":{id:"xiaomi-redmi-buds-pro",cachePrefix:"xiaomi-redmi-buds-pro",finishes:{black:{label:"Midnight Black",body:{color:1250327,roughness:.52,bump:.1,clearcoat:.2,clearcoatRoughness:.4},alt:{color:16777215,roughness:.34,clearcoat:.55,clearcoatRoughness:.25,map:()=>bm("#16171b","#9a9ea8")},case:{color:1513499,roughness:.88,bump:.5,sheen:.05},lid:{color:1316120,roughness:.42,bump:.05,clearcoat:.3,clearcoatRoughness:.35},inner:658189,tip:1513499},white:{label:"Moon White",body:{color:14935009,roughness:.5,bump:.08,clearcoat:.2,clearcoatRoughness:.4},alt:{color:16777215,roughness:.34,clearcoat:.55,clearcoatRoughness:.25,map:()=>bm("#e6e6e4","#8b8f98")},case:{color:15198181,roughness:.55,bump:.2},lid:{color:15329767,roughness:.4,clearcoat:.3,clearcoatRoughness:.35},inner:7105904,tip:14606044}},shape:{head:{c:[0,.06,0],r:[.158,.172,.18]},low:{c:[.02,-.02,0],r:[.11,.15,.14]},stem:{cx:.03,top:.02,bottom:-.52,hxT:.078,hxB:.064,hzT:.118,hzB:.094,rr:.052,lean:0,sweep:0},noz:{a:[-.095,.035,.03],b:[-.17,.01,.105],r:.072},faceD:.084,faceSoft:.03,pill:{u0:.2,u1:.4,r:.034,depth:.0065},vent:{from:[0,.05,0],n:[.45,.78,-.42],t:[0,.5,.85],len:.034},tip:{r0:.066,dome:.1,len:.11,oval:1.1},pads:-.3,box:{min:[-.3,-.58,-.26],max:[.2,.3,.26]},classify:(n,e,t,i,s)=>t<-.1&&s>-.35?1:0},case:{hw:.61,hd:.36,r:.3,rr:.22,H:.9,LH:.3,dome:.03,belly:.03,thumb:!0,led:"bar",ledDrop:.1,hinge:.3},caseY:-.5,orient:{face:Oe(.1,.1,-1),up:Oe(0,1,.25),yaw:0,show:.2,dz:0},view:6.6,shield:[.36,.52,.34],ring:.66},"xiaomi-redmi-buds-lite":{id:"xiaomi-redmi-buds-lite",cachePrefix:"xiaomi-redmi-buds-lite",finishes:{black:{label:"Midnight Black",body:{color:1513499,roughness:.42,clearcoat:.45,clearcoatRoughness:.2},alt:{color:855568,roughness:.2,clearcoat:.8,clearcoatRoughness:.1},case:{color:1842464,roughness:.9,bump:.7,sheen:.12},lid:{color:1645085,roughness:.6,bump:.12},inner:658189,tip:1513499},white:{label:"Ivory White",body:{color:15132387,roughness:.42,clearcoat:.45,clearcoatRoughness:.2},alt:{color:1710878,roughness:.2,clearcoat:.8,clearcoatRoughness:.1},case:{color:15000801,roughness:.85,bump:.5},lid:{color:15329766,roughness:.55,bump:.1},inner:7830144,tip:14606044},pink:{label:"Rose Pink",body:{color:15189711,roughness:.42,clearcoat:.45,clearcoatRoughness:.2},alt:{color:1710878,roughness:.2,clearcoat:.8,clearcoatRoughness:.1},case:{color:14926283,roughness:.85,bump:.5},lid:{color:15519189,roughness:.5,bump:.1,clearcoat:.2},inner:9071476,tip:14334145}},shape:{head:{c:[0,.05,0],r:[.13,.145,.15]},stem:{cx:.02,top:0,bottom:-.5,hxT:.056,hxB:.05,hzT:.085,hzB:.075,rr:.032,lean:.1,sweep:0},noz:{a:[-.07,.03,.03],b:[-.145,.02,.07],r:.06,bean:.025},hardNozzle:{r:.05,oval:1.55},faceD:.066,faceSoft:.02,blendLow:.05,blendStem:.07,pill:{u0:.14,u1:.3,r:.03,depth:.006},vent:{from:[0,.04,0],n:[.3,.9,-.3],t:[0,.3,1],len:.03},pads:-.3,box:{min:[-.3,-.58,-.26],max:[.2,.26,.26]},classify:(n,e,t,i,s)=>s>.7&&t<-.05&&Math.abs(i)<.07?1:0},case:{hw:.5,hd:.485,r:.3,rr:.2,H:.72,LH:.25,dome:0,belly:.015,notch:.07,led:"bar",ledDrop:.07,button:!0,hinge:.24},caseY:-.5,orient:{face:Oe(0,.4,-.92),up:Oe(0,.92,.4),yaw:0,show:.26,dz:0,margin:.17},view:6,shield:[.34,.5,.34],ring:.64},"xiaomi-buds-pro":{id:"xiaomi-buds-pro",cachePrefix:"xiaomi-buds-pro",finishes:{gray:{label:"Titanium Gray",body:{color:2829617,roughness:.3,clearcoat:.7,clearcoatRoughness:.15,metalness:.25},alt:{color:10133158,roughness:.24,metalness:.95,env:1.1},case:{color:2961203,roughness:.32,clearcoat:.6,clearcoatRoughness:.18,metalness:.3},lid:{color:2105893,roughness:.14,clearcoat:1,clearcoatRoughness:.06,metalness:.3},inner:723982,tip:1776672},white:{label:"Ceramic White",body:{color:15329249,roughness:.28,clearcoat:.7,clearcoatRoughness:.15},alt:{color:14208952,roughness:.16,metalness:1,env:1.6},case:{color:15131612,roughness:.3,clearcoat:.6,clearcoatRoughness:.18},lid:{color:15657956,roughness:.14,clearcoat:1,clearcoatRoughness:.06},inner:9078655,tip:15000026}},shape:{head:{c:[0,.05,0],r:[.14,.15,.158]},low:{c:[.015,-.03,0],r:[.085,.13,.11]},stem:{cx:.02,top:0,bottom:-.5,hxT:.046,hxB:.038,hzT:.085,hzB:.07,rr:.03,lean:0,sweep:-.3},noz:{a:[-.09,.035,.03],b:[-.16,.01,.105],r:.066},faceD:.056,faceSoft:.02,blendLow:.05,blendStem:.045,pill:{u0:.32,u1:.42,r:.03,depth:.0055},vent:{from:[0,.05,0],n:[.45,.8,-.4],t:[0,.5,.85],len:.03},tip:{r0:.064,dome:.095,len:.11,oval:1.08},pads:-.32,box:{min:[-.3,-.58,-.26],max:[.2,.28,.26]},classify:(n,e,t,i,s)=>s>.78&&t<-.1?1:0},case:{hw:.6,hd:.4,r:.34,rr:.26,H:.82,LH:.34,dome:.05,belly:.05,thumb:!1,notch:.09,led:"dot",ledDrop:.09,hinge:.3},caseY:-.5,orient:{face:Oe(0,.1,1),up:Oe(.05,-1,0),yaw:0,show:.34,dz:0},view:6.4,shield:[.36,.5,.34],ring:.66}},BC=Object.fromEntries(Object.entries(ch).map(([n,e])=>[n,e.finishes]));function Tl(n="xiaomi-redmi-buds-pro",e){let t=ch[n]||ch["xiaomi-redmi-buds-pro"];return hh(t,e)}var fh={"realme-air":{id:"realme-air",cachePrefix:"realme-air",finishes:{black:{label:"Black",body:{color:1513499,roughness:.62,bump:.1},alt:{color:723982,roughness:.12,clearcoat:1,clearcoatRoughness:.05},case:{color:1842464,roughness:.58,bump:.14},lid:{color:1974308,roughness:.12,clearcoat:1,clearcoatRoughness:.06},inner:658189,tip:1513499},lavender:{label:"Lavender Purple",body:{color:13352934,roughness:.6,bump:.08},alt:{color:1381658,roughness:.12,clearcoat:1,clearcoatRoughness:.05},case:{color:14011372,roughness:.56,bump:.1},lid:{color:13221354,roughness:.08,clearcoat:1,clearcoatRoughness:.05,opacity:.58},inner:9339574,tip:13550570,transLid:!0},green:{label:"Moss Green",body:{color:10336416,roughness:.6,bump:.08},alt:{color:1382170,roughness:.12,clearcoat:1,clearcoatRoughness:.05},case:{color:10862504,roughness:.56,bump:.1},lid:{color:10534052,roughness:.08,clearcoat:1,clearcoatRoughness:.05,opacity:.58},inner:6257251,tip:10928296,transLid:!0}},shape:{head:{c:[0,.05,0],r:[.15,.16,.17]},low:{c:[.01,-.06,0],r:[.085,.17,.11]},stem:{cx:.02,top:.02,bottom:-.56,hxT:.05,hxB:.042,hzT:.108,hzB:.092,rr:.04,lean:0,sweep:0},noz:{a:[-.1,.04,-.03],b:[-.17,.01,-.105],r:.07},faceD:.056,faceSoft:.025,blendLow:.06,blendStem:.05,pill:{u0:.22,u1:.4,r:.028,depth:.005},vent:{from:[0,.05,0],n:[.45,.8,.4],t:[0,.5,-.85],len:.032},tip:{r0:.068,dome:.1,len:.11,oval:1.1},pads:-.32,box:{min:[-.3,-.62,-.26],max:[.2,.3,.26]},classify:(n,e,t,i,s)=>s>.75&&t<-.08&&Math.abs(i)<.045?1:0},case:{hw:.615,hd:.485,r:.17,rr:.13,H:.6,LH:.22,dome:0,belly:0,notch:.09,led:"bar",ledDrop:.075,button:!0,hinge:.4,transLid:!0},caseY:-.5,orient:{face:Oe(.05,.83,.55),up:Oe(0,.55,-.83),yaw:0,show:.2,dz:0},view:6.4,shield:[.34,.5,.34],ring:.64},"realme-t-series":{id:"realme-t-series",cachePrefix:"realme-t-series",finishes:{black:{label:"Black",body:{color:1513499,roughness:.5,clearcoat:.25,bump:.06},alt:{color:10132899,roughness:.28,metalness:.9},case:{color:1908257,roughness:.64,bump:.16},lid:{color:1776671,roughness:.5,clearcoat:.2},inner:2763567,tip:1513499},yellow:{label:"Black and Yellow",body:{color:1513499,roughness:.5,clearcoat:.25,bump:.06},alt:{color:10132899,roughness:.28,metalness:.9},case:{color:1908257,roughness:.64,bump:.16},lid:{color:1776671,roughness:.5,clearcoat:.2},inner:14721818,tip:1513499},purple:{label:"Violet",body:{color:13221872,roughness:.46,clearcoat:.3,bump:.05},alt:{color:11843261,roughness:.28,metalness:.9},case:{color:13155823,roughness:.4,clearcoat:.35},lid:{color:13155823,roughness:.4,clearcoat:.35},inner:5983664,tip:13551090},white:{label:"White",body:{color:15263974,roughness:.46,clearcoat:.3,bump:.05},alt:{color:12764362,roughness:.28,metalness:.9},case:{color:15000802,roughness:.42,clearcoat:.3},lid:{color:15263974,roughness:.42,clearcoat:.3},inner:11119536,tip:15132388}},shape:{head:{c:[0,.07,0],r:[.165,.178,.18]},stem:{cx:.025,top:.02,bottom:-.3,hxT:.054,hxB:.046,hzT:.066,hzB:.056,rr:.042,lean:.12,sweep:0},noz:{a:[-.1,.055,.03],b:[-.18,.025,.1],r:.074},faceD:.058,faceSoft:.03,blendStem:.06,pill:{u0:.07,u1:.19,r:.03,depth:.006},vent:{from:[0,.07,0],n:[.4,.82,-.4],t:[0,.5,.85],len:.03},tip:{r0:.07,dome:.105,len:.115,oval:1.1},pads:-.2,box:{min:[-.32,-.36,-.28],max:[.2,.32,.28]},classify:(n,e,t,i,s,o)=>t<-.17&&o<-.3?1:0},case:{hw:.635,hd:.34,r:.33,rr:.25,H:.76,LH:.27,dome:.04,belly:.03,notch:.11,led:"dot",ledDrop:.09,hinge:.34},caseY:-.5,orient:{face:Oe(.1,.1,-1),up:Oe(0,1,.2),yaw:0,show:.16,dz:0},view:6.2,shield:[.36,.44,.34],ring:.64},"oneplus-buds4":{id:"oneplus-buds4",cachePrefix:"oneplus-buds4",finishes:{gray:{label:"Storm Gray",body:{color:4474700,roughness:.42,metalness:.55,bump:.05,env:1.2},alt:{color:1710878,roughness:.18,clearcoat:.9,clearcoatRoughness:.08},case:{color:4672079,roughness:.46,metalness:.5,bump:.12,env:1.1},lid:{color:3816770,roughness:.3,metalness:.6,clearcoat:.3,clearcoatRoughness:.25},inner:723982,tip:1710878},green:{label:"Zen Green",body:{color:6717547,roughness:.42,metalness:.45,bump:.05,env:1.2},alt:{color:1710878,roughness:.18,clearcoat:.9,clearcoatRoughness:.08},case:{color:7112303,roughness:.46,metalness:.4,bump:.12,env:1.1},lid:{color:6124897,roughness:.3,metalness:.5,clearcoat:.3,clearcoatRoughness:.25},inner:856078,tip:1843229}},shape:{head:{c:[0,.06,0],r:[.15,.162,.165]},stem:{cx:.02,top:.02,bottom:-.36,hxT:.058,hxB:.052,hzT:.072,hzB:.064,rr:.048,lean:.08,sweep:0},noz:{a:[-.095,.045,.03],b:[-.17,.015,.1],r:.072},faceD:.062,faceSoft:.03,blendStem:.06,pill:{u0:.1,u1:.25,r:.03,depth:.006},vent:{from:[0,.06,0],n:[.4,.82,-.4],t:[0,.5,.85],len:.03},tip:{r0:.068,dome:.102,len:.11,oval:1.1},pads:-.24,box:{min:[-.3,-.42,-.26],max:[.2,.3,.26]},classify:(n,e,t,i,s)=>s>.8&&t>.1?1:0},case:{hw:.58,hd:.46,r:.44,rr:.3,H:.68,LH:.2,dome:.05,belly:.1,taper:.38,led:"dot",ledDrop:.08,hinge:.3,clear:.016,guard:.1},caseY:-.5,orient:{face:Oe(.1,.1,-1),up:Oe(0,1,.3),yaw:0,show:.22,dz:0,margin:.2,gap:0},view:6.2,shield:[.34,.42,.34],ring:.62}},Ew={...Object.fromEntries(Object.entries(fh).map(([n,e])=>[n,e.finishes])),"realme-neckband":{black:{label:"Midnight Black"},silver:{label:"Dawn Silver"},purple:{label:"Twilight Purple"}}},Am={black:{band:{color:1381912,roughness:.62,bump:.1},pod:{color:1710878,roughness:.5,bump:.06,clearcoat:.15},key:{color:2434602,roughness:.5},bud:{color:1710878,roughness:.4,metalness:.5},accent:15241530,tip:1513499},silver:{band:{color:11908793,roughness:.6,bump:.1},pod:{color:12829895,roughness:.5,bump:.06,clearcoat:.15},key:{color:11119278,roughness:.5},bud:{color:10987692,roughness:.38,metalness:.55},accent:15241530,tip:13093067},purple:{band:{color:7297704,roughness:.6,bump:.1},pod:{color:8021428,roughness:.5,bump:.06,clearcoat:.15},key:{color:6640027,roughness:.5},bud:{color:6113939,roughness:.38,metalness:.5},accent:15774810,tip:6968994}};function Mw(n,e){let t=new W,i=[];for(let r=0;r<=28;r++){let a=r/28,c=a<.5?.04+(.088-.04)*Math.sin(a/.5*Math.PI*.5):.04+(.088-.04)*Math.sqrt(Math.max(0,1-((a-.5)/.5)**2))*.9+0;i.push(new se(c,a*.12))}let s=e(new N(new ot(i,40).rotateZ(Math.PI/2),n.silicone),"tips");s.position.x=-.04,t.add(s);let o=new N(new dt(.028,24).rotateY(-Math.PI/2),n.mesh);return o.position.x=-.158,t.add(o),t}function bw(n,e,t,i){let s=new W,o=[],r=[[0,.17],[.06,.168],[.09,.162],[.1,.15],[.105,.11],[.09,.06],[.078,0],[.07,-.05],[.058,-.1],[.05,-.12],[0,-.12]];for(let[m,g]of r)o.push(new se(m,g));let a=t(new N(new ot(o.map(m=>new se(m.x,m.y)),56).rotateZ(-Math.PI/2),e.body),"touch");s.add(a);let c=t(new N(new Ft(.0905,.007,10,56).rotateY(Math.PI/2),e.alt),"touch");c.position.x=0,s.add(c);let l=t(new N(new le(.095,.095,.014,48).rotateZ(Math.PI/2),e.alt),"touch");l.position.x=.172,s.add(l);let u=new N(new le(.02,.026,.07,18).rotateZ(Math.PI/2),e.dark);u.position.x=.215,s.add(u);let h=Mw(e,t);h.position.x=-.115,s.add(h);let d=new N(Ot(.06,.06,2.2,()=>0,{rings:10,seg:48}),kt([8,8]));d.rotation.y=Math.PI/2,d.userData.part="touch",d.userData.side=n==="R"?1:0,d.renderOrder=2,d.position.x=.1;let f=e.dark.clone();f.emissive=new $(0);let p=t(new N(new le(.012,.012,.006,16),f),"mics");p.position.set(.04,.104,0),s.add(d,p);let x=lh(e,t);return x.position.set(-.02,0,0),s.add(x),{group:s,head:a,tipGroup:h,driverGroup:x,stemGroup:new W,touch:d,micMats:[f],micPos:p.position.clone(),tipBase:h.position.x,drvBase:x.position.x}}function _w(n){let e=Am[n]||Am.black,t=uh({body:e.bud,alt:{color:5592925,roughness:.32,metalness:.85},case:e.pod,tip:e.tip,inner:658189}),i={},s=new W;s.name="realme-neckband";let o=(P,A)=>{P.userData.part=A,P.castShadow=!0,P.material=Array.isArray(P.material)?P.material.map(S=>S.clone()):P.material.clone();for(let S of[P.material].flat())(i[A]||=new Set).add(S);return P},r=new W;r.rotation.x=-1.3,s.add(r);let a=new En([Oe(-.98,0,.78),Oe(-1.08,0,.3),Oe(-.9,0,-.35),Oe(-.42,0,-.78),Oe(0,0,-.86),Oe(.42,0,-.78),Oe(.9,0,-.35),Oe(1.08,0,.3),Oe(.98,0,.78)],!1,"centripetal",.5),c=Ii(e.band);r.add(o(new N(new Fn(a,160,.062,18,!1),c),"case"));let l=Ii(e.pod),u=Ii(e.key),h=(P,A,S)=>{let I=a.getPointAt(P),H=a.getTangentAt(P),D=o(new N(new st(.1,A,12,28).rotateZ(Math.PI/2),l),"case");return D.scale.set(1,.82,1),D.position.copy(I),D.quaternion.setFromUnitVectors(Oe(1,0,0),H),r.add(D),{m:D,p:I,d:H}},d=h(.86,.62),f=h(.14,.36);for(let[P,A]of[[-.22,.05],[.04,.12],[.2,.05],[.36,.05]]){let S=o(new N(new st(.018,A*1,6,14).rotateZ(Math.PI/2),u),"controls");S.position.set(P,.082,0),d.m.add(S)}let p=new N(new Ct(.012,12,8),new gt({color:0,toneMapped:!1}));p.position.set(-.36,.08,0),p.userData.part="case",d.m.add(p);let x=[p],m={},g=a.getPointAt(1),y=a.getPointAt(0),b=P=>P==="R"?1:-1,E={R:Oe(.7,0,1.95),L:Oe(-.7,0,1.95)},_={R:Oe(.12,0,1.25),L:Oe(-.12,0,1.25)};for(let P of["L","R"]){let A=new W,S=new W,I=bw(P,t,o,e.accent);I.group.scale.x=b(P),S.scale.setScalar(1.35),S.add(I.group),A.add(S),r.add(A),m[P]={...I,sideGroup:A,mount:S}}let v=Ii({color:e.band.color,roughness:.55}),M={};for(let P of["L","R"])M[P]=o(new N(new zt,v),"case"),r.add(M[P]);let w=Oe(0,1,0),R=-9,T=-9,C=(P,A)=>{if(!(Math.abs(P-R)<.001&&Math.abs(A-T)<.001)){R=P,T=A;for(let S of["L","R"]){let I=b(S),H=m[S],D=E[S].clone().lerp(_[S],1-P);D.x+=I*.5*A,D.z+=.35*A;let F=S==="R"?kr(Math.PI,Math.PI*.5,P):kr(Math.PI,Math.PI*1.5,P);H.sideGroup.position.copy(D),H.sideGroup.rotation.set(0,F,0);let L=(S==="R"?g:y).clone(),U=Oe(.32*I,0,0).applyAxisAngle(w,F).add(D),G=L.clone().lerp(U,.35);G.x+=I*(.07+.2*P);let q=L.clone().lerp(U,.72);q.x+=I*(.04+.1*P);let J=new En([L,G,q,U],!1,"centripetal");M[S].geometry.dispose(),M[S].geometry=new Fn(J,48,.017,8,!1)}}};return C(0,0),s.position.y=-.12,s.scale.setScalar(.78),dh({view:7.6,shield:[.4,.4,.4],ring:.62,finishes:Ew["realme-neckband"]},n,{root:s,sides:m,partMats:i,caseGroup:d.m,lidPivot:new W,leds:x,HB:.1,D:.3,P:{T:Oe(0,0,0)},lidStart:0,onLid:(P,A)=>C(P,A),explodePose:()=>{}})}function Wr(n="realme-air",e){if(n==="realme-neckband")return _w(e||"black");let t=fh[n]||fh["realme-air"];return hh(t,e)}var vw=Vt(512,.7),ln=(n,e,t)=>new V(n,e,t),Sl=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Nm=(n,e,t)=>Math.max(e,Math.min(t,n));function ww(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new en(t);return i.colorSpace=Nt,i.anisotropy=4,i}var Tw=(n,e,t=9)=>ww(128,(i,s)=>{i.fillStyle=n,i.fillRect(0,0,s,s),i.fillStyle=e;for(let o=0,r=t/2;r<s;r+=t*.87,o++)for(let a=(o%2?t/2:0)+t/2;a<s;a+=t)i.beginPath(),i.arc(a,r,t*.28,0,Math.PI*2),i.fill()}),Bm={"sc-liberty4":{body:{color:1513499,roughness:.3,clearcoat:1,clearcoatRoughness:.1},glass:{color:723982,roughness:.06,clearcoat:1,clearcoatRoughness:.03,metalness:.25},caseBase:{color:1908258,roughness:.62,bump:.12},caseLid:{color:1776672,roughness:.66,bump:.14},trim:{color:658190,roughness:.16,clearcoat:1,clearcoatRoughness:.06},tray:{color:592397,roughness:.2,clearcoat:1,clearcoatRoughness:.08},tip:{color:7633279,roughness:.55},tipSheen:5857388},"sc-liberty4-pro":{body:{color:2105895,roughness:.55,clearcoat:.25,clearcoatRoughness:.5},glass:{color:1908517,roughness:.14,clearcoat:1,clearcoatRoughness:.05,metalness:.5},caseBase:{color:855569,roughness:.14,clearcoat:1,clearcoatRoughness:.06},caseLid:{color:1382429,roughness:.08,clearcoat:1,clearcoatRoughness:.04,opacity:.74},trim:{color:658190,roughness:.12,clearcoat:1,clearcoatRoughness:.05},tray:{color:460810,roughness:.22,clearcoat:1,clearcoatRoughness:.1},tip:{color:1381914,roughness:.5},tipSheen:4869720},"sc-liberty3-pro":{body:{color:1710879,roughness:.5,clearcoat:.3,clearcoatRoughness:.5,bump:.08},glass:{color:13225171,roughness:.32,metalness:.9},plate:{color:1382172,roughness:.26,metalness:.35,clearcoat:1,clearcoatRoughness:.05},caseBase:{color:3816514,roughness:.36,metalness:.75},caseLid:{color:2105895,roughness:.42,metalness:.55,bump:.06},trim:{color:10132902,roughness:.28,metalness:.9},tray:{color:1052948,roughness:.3,clearcoat:.8,clearcoatRoughness:.15},tip:{color:6712179,roughness:.55},tipSheen:5922924}};function Ji(n){return new pe({color:n.color,roughness:n.roughness,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?vw:null,bumpScale:n.bump||0,sheen:.1,sheenColor:new $(5922408),sheenRoughness:.7,transparent:n.opacity!=null,opacity:n.opacity??1,side:n.opacity!=null?Pt:Qn})}function Sw(n,e,t){let i=n.clone(),s=new $(e.color);return i.onBeforeCompile=o=>{o.uniforms.uColor2={value:s},o.uniforms.uRough2={value:e.roughness},o.uniforms.uMetal2={value:e.metalness??0},o.uniforms.uCoat2={value:e.clearcoat??0},o.vertexShader=`attribute float aMix;
varying float vMix;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),o.fragmentShader=`uniform vec3 uColor2;
uniform float uRough2;
uniform float uMetal2;
uniform float uCoat2;
varying float vMix;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uColor2, vMix);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, uRough2, vMix);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, uMetal2, vMix);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat = mix(material.clearcoat, uCoat2, vMix);
#endif`)},i.customProgramCacheKey=()=>"twoTone-sc-"+t,i}function Rw(n){let e=Bm[n];return{shell:Sw(Ji(e.body),e.glass,n),body:Ji(e.body),plate:e.plate?Ji(e.plate):Ji(e.glass),caseBase:Ji(e.caseBase),caseLid:Ji(e.caseLid),trim:Ji(e.trim),tray:Ji(e.tray),inner:new me({color:328967,roughness:.9}),tip:new pe({side:Pt,color:e.tip.color,roughness:e.tip.roughness,sheen:.2,sheenColor:new $(e.tipSheen),sheenRoughness:.6}),nozzleMesh:new me({color:328966,roughness:.9}),chrome:new pe({color:13620186,metalness:1,roughness:.22}),gold:new pe({color:14264671,metalness:1,roughness:.25}),glass:new pe({color:855568,roughness:.08,clearcoat:1,transparent:!0,opacity:.88}),screen:new pe({color:131587,roughness:.1,clearcoat:1,clearcoatRoughness:.05}),darkGrille:new me({map:Tw("#3a3d43","#060607",7),roughness:.4,metalness:.6}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function Um(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}function Fm(n,e,{w:t=.062,len:i=.12,r0:s=.044,oval:o=1.12,mouth:r=.036}={}){let a=new W,c=[new se(.03,0)];for(let h=0;h<=24;h++){let d=h/24;c.push(new se(s+t*Math.sin(Math.min(1,(1-d)/.75)*Math.PI*.5)*(.8+.2*Math.min(1,d*5)),d*i))}let l=e(new N(new ot(c,48).rotateZ(Math.PI/2),n.tip),"tips");l.scale.set(1,1,o);let u=new N(new dt(r,28).rotateY(-Math.PI/2),n.nozzleMesh);return u.position.x=-i-.002,a.add(l,u),a}function Om(n,e,t,i=.01){let s=new V().subVectors(t,e).normalize();n.position.copy(t).addScaledVector(s,i),n.quaternion.setFromUnitVectors(ln(-1,0,0),s)}function Gm(n,e,t,i,s){let o=new N(Ot(n,e,2.6,(r,a)=>i*(1-Math.min(1,r*r+a*a)),{rings:12,seg:72}),kt(t));return o.rotation.y=Math.PI/2,o.userData.part="touch",o.userData.side=s==="R"?1:0,o.renderOrder=2,o}var Rl=(n,e,t)=>Fe(n.x,n.y,n.z,e.x,e.y,e.z,t),zm=.0046;function Aw(n){let e=(i,s)=>{let o=Nm(i,n.bottom,n.top),r=(o-n.bottom)/(n.top-n.bottom);return Math.hypot(i-o,s)-(n.wBot+(n.wTop-n.wBot)*r)};return{f:(i,s,o)=>{let a=e(s,o)+n.rr,c=Math.abs(i)-n.t+n.rr;return Math.min(Math.max(a,c),0)+Math.hypot(Math.max(a,0),Math.max(c,0))-n.rr},d2:e}}function Cm(n){let e=Aw(n),t=cn(n.head.x,n.head.y,n.head.z,n.head.r),i=ln(...n.noz.a),s=ln(...n.noz.b),o=Rl(i,s,n.noz.r),r=n.inset||.016,a=(m,g,y)=>Math.max(e.d2(g,y)+r,n.t-n.depth-m),c=n.grooves?[-1,1].map(m=>Fe(n.t-.002,n.grooves.y0,m*n.grooves.z,n.t-.002,n.grooves.y1,m*n.grooves.z,.0045)):[],l=ut(n.t,n.bottom+.07,0,.012,.018,.008,.007),u=n.micTop?Fe(0,n.top+n.wTop-.01,-.012,0,n.top+n.wTop-.01,.012,.0045):null,h=(m,g,y)=>{let b=ge(e.f(m,g,y),t(m,g,y),.07);b=ge(b,o(m,g,y),.05),n.plate&&(b=X(b,-a(m,g,y),.012));for(let E of c)b=X(b,-E(m,g,y),.002);return b=X(b,-l(m,g,y),.003),u&&(b=X(b,-u(m,g,y),.002)),b},d=s.clone().sub(i).normalize(),f=Rl(s,s.clone().addScaledVector(d,.15),.1);return{f:h,cut:(m,g,y)=>Math.min(h(m,g,y),f(m,g,y)),mix:(m,g,y)=>n.plate?Sl(-r+.003,-r-.01,e.d2(g,y))*Sl(n.t-.016,n.t-n.depth-.002,m):0,...n,nA:i,nB:s,dir:d,stem:e,R:.95,min:[-.34,n.bottom-.08,-.2],max:[.1,n.top+.14,.2]}}var Cw={top:.1,bottom:-.52,wTop:.08,wBot:.046,t:.05,rr:.027,plate:!0,depth:.008,inset:.017,head:{x:-.1,y:.03,z:-.01,r:.135},noz:{a:[-.15,.01,.01],b:[-.215,-.02,.05],r:.055}},Pw={top:.12,bottom:-.58,wTop:.087,wBot:.05,t:.066,rr:.058,plate:!1,depth:0,head:{x:-.115,y:.05,z:0,r:.142},noz:{a:[-.16,.03,0],b:[-.23,0,.04],r:.058},grooves:{y0:-.04,y1:-.4,z:.032},micTop:!0};function Iw(){let s=(g,y,b)=>{let E=Nm((.04-g)/.17,0,1),_=1-.34*Math.pow(E,1.25),v=.215*_,M=.178*_,w=(Math.hypot(y/v,b/M)-1)*Math.min(v,M),R=.035+.06*E,T=w+R,C=Math.max(g-.04,-.13-g)+R;return Math.min(Math.max(T,C),0)+Math.hypot(Math.max(T,0),Math.max(C,0))-R},o=ln(-.1,-.07,.02),r=ln(-.225,-.1,.035),a=Rl(o,r,.066),c=r.clone().sub(o).normalize(),l=o.clone().addScaledVector(c,0),u=ln(0,1,0).sub(c.clone().multiplyScalar(c.y)).normalize(),h=new V().crossVectors(c,u).normalize(),d=(g,y,b)=>{let E=g-l.x,_=y-l.y,v=b-l.z,M=E*c.x+_*c.y+v*c.z,w=E*u.x+_*u.y+v*u.z,R=E*h.x+_*h.y+v*h.z,T=Math.hypot(w,R),C=Math.atan2(R,w),P=.5+.5*Math.cos(C+.9),A=.04+.12*Math.pow(P,1.4),S=.1+.95*Math.max(0,M),I=Math.abs(T-S)*.8-.02,H=Math.max(-M-.02,M-A),D=-Math.cos(C-.2)*.2-.03;return X(X(I,H,.02),D,.03)},f=(g,y,b)=>{let E=ge(s(g,y,b),a(g,y,b),.04);return E=ge(E,d(g,y,b),.02),E},p=Rl(r,r.clone().addScaledVector(c,.12),.09);return{f,cut:(g,y,b)=>Math.min(f(g,y,b),p(g,y,b)),mix:(g,y,b)=>Sl(.04-.022,.04-.006,g)*Sl(.7,.88,Math.hypot(y/.215,b/.178)),H:.04,A:.215,B:.178,nA:o,nB:r,dir:c,R:.95,min:[-.36,-.3,-.26],max:[.09,.28,.26]}}var Hw={"sc-liberty4":()=>Cm(Cw),"sc-liberty4-pro":()=>Cm(Pw),"sc-liberty3-pro":Iw};function Pm(n,e,t,i,s){let o=Ie(`scmore-${s}-bud`,()=>Se(i.f,i.min,i.max,zm,{mix:i.mix})),r=new W,a=t(new N(o,e.shell),"mics"),c=new W,l=s==="sc-liberty4-pro";c.add(Fm(e,t,l?{w:.058,len:.11,oval:1.08}:{w:.064,len:.125,oval:1.12})),Om(c,i.nA,i.nB);let u=c.position.x,h=Um(e,t);h.position.set(i.head.x-.02,i.head.y,i.head.z);let d=h.position.x,f=(i.top+i.bottom)/2+.05,p=(i.top-i.bottom)*.36,x=Gm(i.wBot*.9,p,l?[7,22]:[7,24],0,n);x.position.set(i.t+.0015,f,0);let m=new me({color:131586,roughness:1,emissive:new $(0)}),g=t(new N(new st(.006,.02,4,10),m),"mics");if(g.position.set(i.t-.004,i.bottom+.07,0),r.add(a,c,h,x,g),i.micTop){let y=t(new N(new st(.0042,.022,4,10).rotateX(Math.PI/2),m),"mics");y.position.set(0,i.top+i.wTop-.01,0),r.add(y)}return{group:r,head:a,tipGroup:c,driverGroup:h,stemGroup:new W,touch:x,micMat:m,micAt:ln(i.t,i.bottom+.07,0),tipBase:u,drvBase:d}}function Lw(n,e,t,i,s){let o=Ie(`scmore-${s}-bud`,()=>Se(i.f,i.min,i.max,zm,{mix:i.mix})),r=new W,a=t(new N(o,e.shell),"mics"),c=t(new N(Ot(i.A-.022,i.B-.022,2.2,(E,_)=>.003+.007*(1-Math.min(1,E*E+_*_)),{rings:12,seg:72}),e.plate),"touch");c.rotation.y=Math.PI/2,c.position.x=i.H+5e-4;let l=Gm(i.A-.03,i.B-.03,[16,14],.011,n);l.position.x=i.H+.0015;let u=e.darkGrille.clone();u.emissive=new $(0);let h=t(new N(new st(.014,.036,4,12).rotateZ(Math.PI/2).rotateX(0),u),"mics");h.scale.x=.3,h.position.set(i.H+.012,.115,-.075),h.rotation.set(0,0,0),new W().add(h),h.rotation.x=Math.PI/2,h.rotation.z=.3;let f=t(new N(new le(.0715,.0715,.04,48,1,!0).rotateZ(Math.PI/2),e.chrome),"tips"),p=i.nA.clone().addScaledVector(i.dir,.075);f.position.copy(p),f.quaternion.setFromUnitVectors(ln(1,0,0),i.dir.clone().multiplyScalar(-1).negate()),f.quaternion.setFromUnitVectors(ln(1,0,0),i.dir),f.material.side=Pt;let x=new W;x.add(Fm(e,t,{w:.032,len:.085,r0:.046,oval:1.05,mouth:.034})),Om(x,i.nA,i.nB,.015);let m=x.position.x,g=Um(e,t);g.position.set(-.09,-.01,0);let y=g.position.x,b=t(new N(new st(.012,.03,4,10).rotateY(Math.PI/2),e.inner),"mics");return b.position.set(-.19,-.14,.05),b.visible=!1,r.add(a,c,l,h,f,x,g),{group:r,head:a,tipGroup:x,driverGroup:g,stemGroup:new W,touch:l,micMat:u,micAt:ln(i.H+.012,.115,-.075),tipBase:m,drvBase:y,ring:f}}var Dw={"sc-liberty4":Pm,"sc-liberty4-pro":Pm,"sc-liberty3-pro":Lw};function Nw({roll:n=0,pitch:e=0,yaw:t=0,lie:i}){let s,o,r;if(i==="stem")s=ln(Math.sin(n),Math.cos(n),0),o=ln(0,0,-1),r=new V().crossVectors(s,o);else{s=ln(0,Math.cos(e),-Math.sin(e)),o=ln(1,0,0),r=new V().crossVectors(s,o);let a=s.clone().multiplyScalar(-1);for(let c of[s,o,r])c.applyAxisAngle(a,n)}for(let a of[s,o,r])a.applyAxisAngle(ln(0,1,0),t);return new yn().setFromRotationMatrix(new Ze().makeBasis(s,o,r),"XYZ")}var ph=n=>{let e=Nw(n);return[e.x,e.y,e.z]},Bw={"sc-liberty4":{hw:.54,hd:.5,n:4.2,rr:.2,H:.64,LH:.24,dome:.05,lid:{type:"flip",ang:1.3,slide:0},led:"strip",margin:.016,band:!0,pose:{x:.25,y:.03,z:-.14,rot:ph({lie:"stem",roll:-.6,yaw:-.2})},view:7},"sc-liberty4-pro":{hw:.6,hd:.54,n:3.6,rr:.21,H:.78,LH:.3,dome:.05,lid:{type:"slide",dz:.7,dy:.04,tilt:0},led:"display",margin:.016,pose:{x:.25,y:0,z:-.14,rot:ph({lie:"stem",roll:-.75,yaw:-.14})},view:7.2},"sc-liberty3-pro":{hw:.66,hd:.5,n:2.5,rr:.18,H:.74,LH:.3,dome:.1,lid:{type:"slide",dz:.5,dy:.006,tilt:.05},led:"dots",margin:.016,band:!0,pose:{x:.27,y:.1,z:-0,rot:ph({lie:"axis",pitch:.7,roll:0,yaw:0})},view:7.2}},Im=.0072,Vm=-1,Eo=.03;function km(n,e,t){let i=t==="R"?1:-1,[s,o,r]=n.pose.rot,a=ln(i*n.pose.x,e-Eo+n.pose.y,n.pose.z),c=new yn(s,i*o,i*r,"XYZ");return{dir:i,pos:a,euler:c,matrix:new Ze().compose(a,new wt().setFromEuler(c),ln(i,1,1))}}function Uw(n,e,t){let i=r=>{let a=km(e,t,r).matrix.clone().invert().elements,[c,l,u,,h,d,f,,p,x,m,,g,y,b]=a;return(E,_,v)=>{let M=c*E+h*_+p*v+g,w=l*E+d*_+x*v+y,R=u*E+f*_+m*v+b,T=Math.hypot(M,w,R);return T>n.R?T-n.R+.04:n.cut(M,w,R)}},s=i("L"),o=i("R");return(r,a,c)=>Math.min(s(r,a,c),o(r,a,c))-e.margin}var Hm=(n,e,t)=>(i,s)=>(Math.pow(Math.pow(Math.abs(i)/n,t)+Math.pow(Math.abs(s)/e,t),1/t)-1)*Math.min(n,e)*.82,mh=(n,e,t,i)=>(s,o,r)=>{let a=n(s,r),c=(e+t)/2,l=(t-e)/2,u=a+i,h=Math.abs(o-c)-l+i;return Math.min(Math.max(u,h),0)+Math.hypot(Math.max(u,0),Math.max(h,0))-i};function Fw(n,e){let t=Bw[n],{hw:i,hd:s,n:o,rr:r,H:a,LH:c,dome:l}=t,u=a-c,h=.036,d=.005,f=Hm(i,s,o),p=mh(f,0,a,r),x=(R,T,C)=>p(R,T,C)-(l?l*Math.max(0,Math.min(1,(T-u)/c))*Math.max(0,1-(R/i)**2-(C/s)**2*.4):0),m=Hm(i-h,s-h,o),g=mh(m,u-.2,a-h-.01,Math.max(.02,r-h)),y=mh(m,u-Eo,u+.2,.01),b=Uw(e,t,u),E=ut(0,u*.42,-s,.048,.015,.03,.013),_=t.led==="display"?ut(0,u-.1,s,.19,.018,.04,.016):null,v=t.led==="display"?ut(0,u-Eo,s-.2,.15,.03,.07,.012):null;return{C:t,HB:u,outer:x,base:(R,T,C)=>{let P=X(x(R,T,C),T-(u-d),.02);return P=X(P,-y(R,T,C),.02),P=X(P,-Math.max(b(R,T,C),x(R,T,C)+.045),.012),P=X(P,-E(R,T,C),.003),_&&(P=X(P,-_(R,T,C),.004)),v&&(P=X(P,-v(R,T,C),.003)),P},lid:(R,T,C)=>X(X(x(R,T,C),u+d-T,.022),-g(R,T,C),.024),cavity:g,deck:y,wells:b}}function Ow(n,e,t,i){let s=Fw(n,e),{hw:o,hd:r,H:a}=s.C,c=s.HB,l=s.C,u=l.dome||0,h=(R,T,C)=>s.cavity(R,T,C)<.007?1:0,d=(R,T,C,P,A,S)=>s.deck(R,T,C)<.007||s.wells(R,T,C)<.012?1:l.band&&T>c-.075?2:0,f=.03,p=Ie(`scmore-${n}-case`,()=>Se(s.base,[-o-f,-f,-r-f],[o+f,c+.02,r+f],Im,{classify:d})),x=Ie(`scmore-${n}-lid`,()=>Se(s.lid,[-o-f,c-.02,-r-f],[o+f,a+u+.05,r+f],Im,{classify:h}).translate(0,-c,r)),m=new W;m.position.y=Vm;let g=i(new N(p,[t.caseBase,t.tray,t.trim]),"case"),y=n==="sc-liberty4-pro"?[t.caseLid,t.caseLid]:[t.caseLid,t.tray],b=i(new N(x,y),"case");m.add(g);let E=new W;E.position.set(0,c,-r),E.add(b),m.add(E);let _=[],v=()=>new gt({color:0,toneMapped:!1});if(l.led==="strip")for(let R of[-.07,0,.07]){let T=new N(new st(.007,.052,4,10).rotateZ(Math.PI/2),v());T.scale.z=.4,T.position.set(R,c-.045,et(s.base,ln(0,c-.045,0),ln(0,0,1),2).z+.001),T.userData.part="case",m.add(T),_.push(T)}else if(l.led==="display"){let R=et(s.base,ln(0,c-.2,0),ln(0,0,1),2).z,T=new N(new Un(.3,.14).rotateX(-Math.PI/2),t.screen);T.position.set(0,c-Eo-.012,r-.2),T.userData.part="case",m.add(T);for(let P of[-.07,0,.07]){let A=new N(new st(.008,.05,4,10).rotateZ(Math.PI/2),v());A.rotation.x=-Math.PI/2,A.scale.set(1,1,.4),A.position.set(P,c-Eo-.01,r-.2),A.userData.part="case",m.add(A),_.push(A)}let C=new N(new st(.014,.34,6,16).rotateZ(Math.PI/2),t.glass);C.scale.z=.4,C.position.set(0,c-.1,R+.003),C.userData.part="case",m.add(C)}else for(let R of[-.19,.19]){let T=new N(new Ct(.012,14,10),v());T.position.set(R,c-Eo+.002,r-.17),T.scale.y=.4,T.userData.part="case",m.add(T),_.push(T)}let M=et(s.base,ln(0,c*.42,0),ln(0,0,-1),2).z,w=new N(new st(.011,.07,4,12).rotateZ(Math.PI/2),t.inner);return w.scale.z=.3,w.position.set(0,c*.42,M+.004),m.add(w),{caseGroup:m,lidPivot:E,leds:_,HB:c,D:r*2,C:l}}function Lm(n,e,t,i,s){let o=n.lid;o.type==="flip"?(i.rotation.x=-o.ang*s,i.position.set(0,e+.02*s,-t-o.slide*s)):(i.rotation.x=-o.tilt*s,i.position.set(0,e+o.dy*s,-t-o.dz*s))}function Al(n="sc-liberty4"){Bm[n]||(n="sc-liberty4");let e=Rw(n),t=Hw[n](),i={},s=new W;s.name=n;let o=(A,S)=>{A.userData.part=S,A.castShadow=!0;let I=H=>{let D=H.clone();return H.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(D.onBeforeCompile=H.onBeforeCompile,D.customProgramCacheKey=H.customProgramCacheKey),D};A.material=Array.isArray(A.material)?A.material.map(I):I(A.material);for(let H of[A.material].flat())(i[S]||=new Set).add(H);return A},{caseGroup:r,lidPivot:a,leds:c,HB:l,D:u,C:h}=Ow(n,t,e,o);s.add(r);let d={},f={};for(let A of["L","R"]){let S=km(h,l,A),I=new W,H=new W,D=Dw[n](A,e,o,t,n);D.group.scale.x=S.dir,H.add(D.group),H.rotation.copy(S.euler),I.add(H),I.position.set(S.pos.x,Vm+S.pos.y,S.pos.z),f[A]=I.position.clone(),s.add(I),d[A]={...D,sideGroup:I,mount:H}}s.position.y=.1,s.scale.setScalar(1.15);let p=new $,x={},m=0,g=0,y=1,b=1,E="off",_=new $(16777215),v=0,M=0,w=0,R=(A,S,I)=>new V(A,S,I),T=[d.L.touch,d.R.touch],C=new Set([d.L.micMat,d.R.micMat]);Lm(h,l,u/2,a,1);let P={root:s,sides:d,parts:i,touchPanel:d.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.34,.4,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>d.R.touch.localToWorld(R(0,.06,0)),mics:()=>d.L.head.localToWorld(d.L.micAt.clone()),tips:()=>d.R.tipGroup.localToWorld(R(-.22,0,0)),case:()=>r.localToWorld(R(.42,l*.6,u/2)),driver:()=>d.R.driverGroup.localToWorld(R(0,.09,0))},setExplode(A){g=A?1:0},toggleSwivel(){b=b?0:1},setExtend(){},setLed(A,S){E=A,S&&_.set(S)},setMicGlow(A){M=A?1:0},thump(A=1){w=Math.max(w,A)},ripple(A,S,I){(I||P.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,S)},swipe(A,S,I){P.touchPanel.material.uniforms.uSwipe.value.set(A,S,0,I)},get exploded(){return m},update(A,S,I){let H=1-Math.pow(.0015,A);m+=(g-m)*H*.9;let D=Dm(m);y+=(Math.max(b,D)-y)*H*.7,Lm(h,l,u/2,a,Dm(y));for(let G of["L","R"]){let q=d[G],J=G==="R"?1:-1,K=Math.sin(S*1.1+(J>0?0:1.7))*.03*D,te=f[G];q.sideGroup.position.set(te.x+J*.3*D,te.y+.45*D+K,te.z),q.tipGroup.position.x=q.tipBase-.3*D,q.driverGroup.visible=D>.02,q.driverGroup.position.x=q.drvBase-.16*D;let ne=1+w*.02;q.group.scale.set(J*ne,ne,ne)}w*=Math.pow(.02,A);for(let[G,q]of Object.entries(i)){x[G]=(x[G]||0)+((P.hover===G?1:0)-(x[G]||0))*H,p.copy(P.accent).multiplyScalar(.13*x[G]);for(let J of q)J.emissive&&!C.has(J)&&J.emissive.copy(p)}for(let G of T){let q=G.material.uniforms;q.uTime.value=S,q.uColor.value.copy(P.accent),q.uHoverAmt.value+=((P.hover==="touch"?1:0)-q.uHoverAmt.value)*H,q.uEnabled.value+=((I.touchPanel?1:.15)-q.uEnabled.value)*H}v+=(M-v)*H;let F=v*(.55+.45*Math.sin(S*5));for(let G of C)G.emissive.copy(P.accent).multiplyScalar(F*1.2+.13*(x.mics||0));let L=I.caseBattery,U=L==null||L>=4?c.length:L>=2?Math.min(c.length,2):1;c.forEach((G,q)=>{let J=0;E==="connected"?J=q<U?.9:0:E==="pairing"?J=Math.sin(S*12)>0?1:0:E==="charging"&&(J=q<U?.4+.6*(.5+.5*Math.sin(S*2-q*.6)):0),G.material.color.copy(_).multiplyScalar(J*3)})}};return s.traverse(A=>{A.isMesh&&A.userData.part&&P.pickables.push(A)}),P.pickables.push(...T.filter(A=>!P.pickables.includes(A))),P}var Dm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var Ym=Vt(512,.7),Bt=(n,e,t)=>new V(n,e,t),gh=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function Zm(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new en(t);return i.colorSpace=Nt,i.anisotropy=4,i}var Gw=(n,e,t=9)=>Zm(128,(i,s)=>{i.fillStyle=n,i.fillRect(0,0,s,s),i.fillStyle=e;for(let o=0,r=t/2;r<s;r+=t*.87,o++)for(let a=(o%2?t/2:0)+t/2;a<s;a+=t)i.beginPath(),i.arc(a,r,t*.28,0,Math.PI*2),i.fill()}),zw=()=>Zm(128,(n,e)=>{n.fillStyle="#26272b",n.fillRect(0,0,e,e),n.strokeStyle="#1b1c1f",n.lineWidth=1.4;for(let t=6;t<e/2;t+=7)n.beginPath(),n.arc(e/2,e/2,t,0,Math.PI*2),n.stroke()}),Vw={color:12946274,metalness:.9,roughness:.3},$m={"sony-wfxm3":{body:{color:1710878,roughness:.6,bump:.12},face:{color:855568,roughness:.22,clearcoat:.9,clearcoatRoughness:.1},case:{color:1776671,roughness:.66,bump:.2},caseLid:{color:7031350,roughness:.4,metalness:.75},tip:"silicone",sleeve:2829360,tipColor:1908257},"sony-linkbuds-ring":{body:{color:2895153,roughness:.78,bump:.22},face:{color:2895153,roughness:.78,bump:.22},case:{color:3158325,roughness:.78,bump:.24},tip:"support",tipColor:2303015},"sony-linkbuds-open":{body:{color:2434602,roughness:.72,bump:.18},face:{color:2434602,roughness:.72,bump:.18},case:{color:2763567,roughness:.74,bump:.22},tip:"support",tipColor:2039843},"sony-linkbuds-fit":{body:{color:1908257,roughness:.74,bump:.16},face:{color:1908257,roughness:.74,bump:.16},case:{color:2105636,roughness:.8,bump:.2},caseLid:{color:1250327,roughness:.3,clearcoat:.7,clearcoatRoughness:.22},tip:"silicone",sleeve:2829360,tipColor:2303016},"sony-wfc700n":{body:{color:1842464,roughness:.7,bump:.18},face:{color:1842464,roughness:.7,bump:.18},case:{color:1908257,roughness:.82,bump:.34},tip:"silicone",sleeve:2829360,tipColor:2237223}};function Mo(n){return new pe({color:n.color,roughness:n.roughness,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?Ym:null,bumpScale:n.bump||0,sheen:.1,sheenColor:new $(5922408),sheenRoughness:.7})}function kw(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function Ww(n){let e=$m[n];return{body:Mo(e.body),face:Mo(e.face),shell:kw(Mo(e.body),e.face),case:Mo(e.case),caseLid:e.caseLid?Mo(e.caseLid):Mo(e.case),inner:new me({color:526346,roughness:.85}),silicone:new pe({color:e.tipColor,roughness:.52,sheen:.25,sheenColor:new $(4869720)}),support:new me({color:e.tipColor,roughness:.78}),sleeve:new me({color:e.sleeve||2829360,roughness:.5}),copper:new pe({...Vw}),darkGrille:new me({map:Gw("#2c2e32","#060607",7),roughness:.7}),button:new me({map:zw(),roughness:.62,bumpMap:Ym,bumpScale:.1}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1})}}function xh(n,e){let t=new W,i=e(new N(new le(.05,.06,.12,32).rotateZ(Math.PI/2),n.inner),"tips");i.position.x=-.04,t.add(i);let s=[];for(let c=0;c<=24;c++){let l=c/24;s.push(new se(.05+.055*Math.sin(Math.min(1,l*1.15)*Math.PI*.62),l*.14))}let o=e(new N(new ot(s,48).rotateZ(Math.PI/2),n.silicone),"tips");o.position.x=-.06,t.add(o);let r=new N(new le(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),n.sleeve);r.position.x=-.185;let a=new N(new dt(.03,24).rotateY(-Math.PI/2),n.inner);return a.position.x=r.position.x-.02,t.add(r,a),t}function yh(n,e,t){let i=new V().subVectors(t,e).normalize();n.position.copy(t),n.quaternion.setFromUnitVectors(Bt(-1,0,0),i)}function Pl(n,e,t,i){let s=new N(Ot(n,e,2.2,(o,r)=>t*(1-Math.min(1,o*o+r*r)),{rings:12,seg:72}),kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=i==="R"?1:0,s.renderOrder=2,s}function Km(n,e,t,i=0){let s=new W;return s.quaternion.setFromUnitVectors(Bt(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-i),s.add(n),s}function Il(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var Xw=(n,e)=>(n.quaternion.setFromUnitVectors(Bt(0,1,0),e),n),qw=(n,e,t,i,s=.004)=>(o,r,a)=>{let c=o-n.x,l=r-n.y,u=a-n.z,h=c*e.x+l*e.y+u*e.z,f=Math.hypot(c-e.x*h,l-e.y*h,u-e.z*h)-t+s,p=Math.abs(h)-i+s;return Math.min(Math.max(f,p),0)+Math.hypot(Math.max(f,0),Math.max(p,0))-s},Wm=(n,e,t,i,s,o)=>(r,a,c)=>{let l=Math.hypot(a-e,c-t)-i;return(Math.hypot(l/s,(r-n)/o)-1)*Math.min(s,o)};function Jm(n,e,t,i=!1,s=64){let o=new En(n.map(r=>Bt(...r)),i,"centripetal");return new N(new Fn(o,s,e,14,i),t)}var ji=(n,e,t)=>Fe(n.x,n.y,n.z,e.x,e.y,e.z,t),Xr=.0058,Yw=(n,e,t,i,s=0)=>(o,r,a)=>{let l=(Math.hypot(r/e,(a-s)/t)-1)*Math.min(e,t)+i,u=Math.abs(o)-n+i;return Math.min(Math.max(l,u),0)+Math.hypot(Math.max(l,0),Math.max(u,0))-i};function Zw(){let t=Yw(.1,.165,.25,.05,-.02),i=rt(-.11,-.02,-.04,.15,.15,.23),s=rt(-.1,-.07,.17,.11,.1,.11),o=Bt(-.13,-.075,.17),r=Bt(-.245,-.095,.2),a=ji(o,r,.052),c=(d,f,p)=>ge(ge(ge(t(d,f,p),i(d,f,p),.07),s(d,f,p),.05),a(d,f,p),.05),l=r.clone().sub(o).normalize(),u=ji(r,r.clone().addScaledVector(l,.15),.1);return{f:c,cut:(d,f,p)=>Math.min(c(d,f,p),u(d,f,p)),D:.1,CZ:-.02,padR:.15,sA:o,sB:r,micAt:Bt(.1,.03,-.2),min:[-.34,-.3,-.36],max:[.16,.26,.38]}}function jm(n){let e=Wm(n.rc.x,n.rc.y,n.rc.z,n.R,n.a,n.b),t=rt(n.bulb[0],n.bulb[1],n.bulb[2],n.bulb[3],n.bulb[4],n.bulb[5]),i=(r,a,c)=>ge(e(r,a,c),t(r,a,c),n.blend),s=Wm(n.rc.x+n.loopDx,n.rc.y,n.rc.z,n.R+n.a-.005,.04,.045);return{f:i,cut:(r,a,c)=>Math.min(i(r,a,c),s(r,a,c)),...n}}var $w={rc:Bt(-.03,-.06,.075),R:.118,a:.062,b:.072,bulb:[.03,.125,-.095,.135,.15,.125],blend:.05,loopDx:-.045};function Kw(){return{...jm($w),micAt:Bt(.15,.2,-.1),min:[-.2,-.3,-.32],max:[.22,.34,.3]}}var Cl={rc:Bt(-.05,-.1,.1),R:.098,a:.05,b:.062,bulb:[.03,.06,-.05,.115,.2,.115],blend:.05,loopDx:-.04},Qm=n=>[[n[0]-.02,n[1]+.1,n[2]-.07],[n[0]-.05,n[1]+.2,n[2]-.12],[n[0]-.09,n[1]+.3,n[2]-.05],[n[0]-.1,n[1]+.33,n[2]+.07],[n[0]-.07,n[1]+.27,n[2]+.17]];function Jw(){let n=jm(Cl),e=Qm(Cl.bulb).map(c=>Bt(...c)),t=e.slice(1).map((c,l)=>ji(e[l],c,.034)),i=n.cut;n.cut=(c,l,u)=>{let h=i(c,l,u);for(let d of t)h=Math.min(h,d(c,l,u));return h};let s=rt(...Cl.bulb),o=Cl.bulb,r=rt(o[0],o[1],o[2],o[3]+.016,o[4]+.016,o[5]+.016);return{...n,sleeve:(c,l,u)=>X(X(r(c,l,u),l-(o[1]-.02),.012),-s(c,l,u),.002),micAt:Bt(.13,.2,-.05),min:[-.2,-.3,-.26],max:[.2,.36,.26]}}function jw(){let e=Bt(1,.04,0).normalize(),t=rt(0,.02,-.01,.2,.2,.21),i=rt(-.09,.03,-.04,.15,.16,.16),s=Bt(-.08,-.08,.1),o=rt(s.x,s.y,s.z,.13,.12,.14),r=Bt(-.13,-.085,.11),a=Bt(-.238,-.09,.132),c=ji(r,a,.05),l=(b,E,_)=>{let v=ge(t(b,E,_),i(b,E,_),.06);return v=ge(v,o(b,E,_),.04),v=ge(v,c(b,E,_),.045),X(v,b*e.x+E*e.y+_*e.z-.135,.03)},u=Bt(.35,0,.94).normalize(),h=et(l,s.clone(),u,.3),d=qw(h,u,.042,.009),f=(b,E,_)=>X(l(b,E,_),-d(b,E,_),.005),p=a.clone().sub(r).normalize(),x=ji(a,a.clone().addScaledVector(p,.14),.1),m=[];for(let b=0;b<=12;b++){let E=b/12,_=-.45+E*2.75,v=.2+.06*Math.sin(Math.PI*E)**1.2;m.push([-.075,.02+v*Math.cos(_),-.015-v*Math.sin(_)])}let g=[];for(let b=1;b<m.length;b++)g.push(ji(Bt(...m[b-1]),Bt(...m[b]),.036));return{f,cut:(b,E,_)=>{let v=Math.min(f(b,E,_),x(b,E,_));for(let M of g)v=Math.min(v,M(b,E,_));return v},D:.135,n:e,G:h,gDir:u,sA:r,sB:a,wingPts:m,micAt:Bt(.135-.01,.12,-.08),min:[-.3,-.26,-.28],max:[.2,.28,.28]}}function Qw(){let e=rt(0,0,0,.19,.2,.22),t=rt(-.09,.015,-.03,.15,.16,.17),i=Bt(-.1,-.05,.08),s=Bt(-.212,-.07,.118),o=ji(i,s,.05),r=.124,a=.014,c=Bt(.07,.19,-.04),l=Fe(c.x-.02,c.y,c.z,c.x+.02,c.y,c.z,.0065),u=(y,b,E)=>{let _=ge(ge(e(y,b,E),t(y,b,E),.07),o(y,b,E),.05);return _=X(_,y-.108,.03),_},h=r+.016,d=(y,b,E)=>{let _=Math.hypot(b,E),v=Math.abs(_-h)-.005,M=Math.abs(y-.108)-.012;return Math.max(v,M)},f=(y,b,E)=>{let v=Math.hypot(b,E)-r+.012,M=Math.abs(y-(.108+a/2-.004))-(a/2+.004)+.012;return Math.min(Math.max(v,M),0)+Math.hypot(Math.max(v,0),Math.max(M,0))-.012},p=(y,b,E)=>{let _=X(u(y,b,E),-d(y,b,E),.004);return _=X(_,-l(y,b,E),.004),ge(_,f(y,b,E),.004)},x=s.clone().sub(i).normalize(),m=ji(s,s.clone().addScaledVector(x,.14),.1);return{f:p,cut:(y,b,E)=>Math.min(p(y,b,E),m(y,b,E)),D:.108,BR:r,BH:a,sA:i,sB:s,slotAt:c,micAt:c.clone(),min:[-.3,-.26,-.28],max:[.16,.26,.28]}}var eT={"sony-wfxm3":Zw,"sony-linkbuds-ring":Kw,"sony-linkbuds-open":Jw,"sony-linkbuds-fit":jw,"sony-wfc700n":Qw};function tT(n,e,t,i,s){let o=Ie(`sonymore-${s}-bud`,()=>Se(i.f,i.min,i.max,Xr,{mix:(p,x,m,g)=>gh(.9,.97,g)*gh(i.D-.012,i.D-.004,p)*gh(i.padR+.004,i.padR-.008,Math.hypot(x,m-i.CZ))})),r=new W,a=t(new N(o,e.shell),"mics"),c=e.copper.clone();c.emissive=new $(0);let l=t(new N(new Ft(.026,.0075,12,48).rotateY(Math.PI/2),c),"mics");l.position.set(i.D,i.micAt.y,i.micAt.z);let u=new N(new le(.019,.019,.004,28).rotateZ(Math.PI/2),e.inner);u.position.set(i.D,i.micAt.y,i.micAt.z);let h=Pl(i.padR,i.padR,0,n);h.position.set(i.D+.0015,0,i.CZ);let d=xh(e,t);yh(d,i.sA,i.sB);let f=Il(e,t);return f.position.set(-.08,0,0),r.add(a,l,u,h,d,f),{group:r,head:a,tipGroup:d,driverGroup:f,stemGroup:new W,touch:h,micMat:l.material,micAt:i.micAt,tipBase:d.position.x,drvBase:f.position.x}}function eg(n,e,t,i,s,o){let r=Ie(`sonymore-${s}-bud`,()=>Se(i.f,i.min,i.max,Xr)),a=new W,c=t(new N(r,e.body),"touch"),l=i.bulb,u=et(i.f,Bt(l[0],l[1],l[2]),Bt(1,.12,0).normalize(),.4),h=Pl(.075,.095,0,n),d=Km(h,u,Bt(1,.12,0).normalize(),.012),f=e.darkGrille.clone();f.emissive=new $(0);let p=[];for(let g of[-.06,.05]){let y=t(new N(new le(.014,.014,.004,20).rotateZ(Math.PI/2),f),"mics"),b=et(i.f,Bt(l[0],l[1]+.09,l[2]+g),Bt(.4,.9,0).normalize(),.4);y.position.copy(b),y.quaternion.setFromUnitVectors(Bt(1,0,0),Bt(.4,.9,0).normalize()),p.push(y)}let x=Il(e,t);x.position.set(i.rc.x-.03,i.rc.y,i.rc.z);let m=o.support(e,t);return a.add(c,d,...p,m,x),{group:a,head:c,tipGroup:m,driverGroup:x,stemGroup:new W,touch:h,micMat:p[0].material,micAt:i.micAt,tipBase:m.position.x,drvBase:x.position.x}}function nT(n,e,t,i,s){return eg(n,e,t,i,s,{support(o,r){let a=new W,c=r(new N(new Ft(i.R+i.a-.012,.03,18,96).rotateY(Math.PI/2),o.support),"tips");return c.position.set(i.rc.x+i.loopDx,i.rc.y,i.rc.z),a.add(c),a}})}function iT(n,e,t,i,s){return eg(n,e,t,i,s,{support(r,a){let c=new W,l=Ie(`sonymore-${s}-sleeve`,()=>Se(i.sleeve,[-.2,-.26,-.24],[.2,.14,.2],Xr));c.add(a(new N(l,r.support),"tips"));let u=i.bulb,h=a(Jm(Qm(u),.026,r.support,!1,48),"tips");return c.add(h),c}})}function sT(n,e,t,i,s){let o=Ie(`sonymore-${s}-bud`,()=>Se(i.f,i.min,i.max,Xr)),r=new W,a=t(new N(o,e.body),"touch"),c=Pl(.13,.13,0,n),l=Km(c,Bt(i.D,0,-.01),i.n);l.position.x-=.0012;let u=e.darkGrille.clone();u.emissive=new $(0);let h=t(Xw(new N(new le(.04,.04,.004,48),u),i.gDir),"mics");h.position.copy(i.G).addScaledVector(i.gDir,-.008);let d=t(new N(new le(.0085,.0085,.004,16).rotateZ(Math.PI/2),e.inner),"mics");d.position.set(i.D-.003,.12,-.08);let f=xh(e,t);yh(f,i.sA,i.sB);let p=t(Jm(i.wingPts,.024,e.support,!1,120),"tips"),x=Il(e,t);return x.position.set(-.08,0,0),r.add(a,l,h,d,p,f,x),{group:r,head:a,tipGroup:f,driverGroup:x,stemGroup:new W,touch:c,micMat:h.material,micAt:i.micAt,tipBase:f.position.x,drvBase:x.position.x}}function oT(n,e,t,i,s){let o=Ie(`sonymore-${s}-bud`,()=>Se(i.f,i.min,i.max,Xr)),r=new W,a=t(new N(o,e.body),"touch"),c=i.D+i.BH-.002,l=t(new N(new le(i.BR-.012,i.BR-.012,.003,64).rotateZ(-Math.PI/2),e.button),"touch");l.position.x=c;let u=Pl(i.BR-.012,i.BR-.012,0,n);u.position.x=c+.002;let h=e.inner.clone();h.emissive=new $(0);let d=t(new N(new st(.0055,.034,4,10).rotateZ(Math.PI/2),h),"mics");d.position.copy(i.slotAt).add(Bt(0,.004,0));let f=xh(e,t);yh(f,i.sA,i.sB);let p=Il(e,t);return p.position.set(-.08,0,0),r.add(a,l,u,d,f,p),{group:r,head:a,tipGroup:f,driverGroup:p,stemGroup:new W,touch:u,micMat:d.material,micAt:i.micAt,tipBase:f.position.x,drvBase:p.position.x}}var rT={"sony-wfxm3":tT,"sony-linkbuds-ring":nT,"sony-linkbuds-open":iT,"sony-linkbuds-fit":sT,"sony-wfc700n":oT},aT={"sony-wfxm3":{hw:.84,hd:.52,r:.46,rr:.3,H:.86,LH:.3,dome:.03,notch:!1,usb:!0,led:"dot",margin:.016,pose:{x:.36,y:.07,z:0,rot:[0,0,Math.PI/2+.3]},view:7.4},"sony-linkbuds-ring":{hw:.64,hd:.44,r:.42,rr:.16,H:.64,LH:.24,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.29,y:.08,z:-.02,rot:[0,0,Math.PI/2]},view:6.4},"sony-linkbuds-open":{hw:.58,hd:.4,r:.38,rr:.15,H:.6,LH:.22,dome:.03,notch:!1,usb:!0,led:"dot",margin:.014,pose:{x:.26,y:.07,z:-.02,rot:[0,0,Math.PI/2]},view:6},"sony-linkbuds-fit":{hw:.58,hd:.46,r:.42,rr:.17,H:.68,LH:.26,dome:.03,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.28,y:.14,z:-.03,rot:[0,0,Math.PI/2]},view:6.4},"sony-wfc700n":{hw:.6,hd:.36,r:.36,rr:.2,H:.84,LH:.28,dome:0,notch:!0,usb:!0,led:"dot",margin:.014,pose:{x:.3,y:.02,z:-.06,rot:[0,0,Math.PI/2-.3]},view:6.6}},Xm=.0078,tg=-1,ng=.03;function ig(n,e,t){let i=t==="R"?1:-1,[s,o,r]=n.pose.rot,a=Bt(i*n.pose.x,e-ng+n.pose.y,n.pose.z),c=new yn(s,i*o,i*r,"XYZ");return{dir:i,pos:a,euler:c,matrix:new Ze().compose(a,new wt().setFromEuler(c),Bt(i,1,1))}}function cT(n,e,t,i){let s=a=>{let c=ig(t,i,a).matrix.clone().invert().elements,[l,u,h,d,f,p,x,m,g,y,b,E,_,v,M]=c,w=_,R=v,T=M;return(C,P,A)=>{let S=l*C+f*P+g*A+w,I=u*C+p*P+y*A+R,H=h*C+x*P+b*A+T,D=Math.hypot(S,I,H);return D>.62?D-.58:e.cut(S,I,H)}},o=s("L"),r=s("R");return(a,c,l)=>Math.min(o(a,c,l),r(a,c,l))-t.margin}function lT(n,e){let t=aT[n],{hw:i,hd:s,r:o,rr:r,H:a,LH:c,dome:l}=t,u=a-c,h=.036,d=.005,f=tt(i,s,o,0,a,r),p=(v,M,w)=>f(v,M,w)-(l?l*Math.max(0,Math.min(1,(M-u)/c))*Math.max(0,1-(v/i)**2):0),x=tt(i-h,s-h,Math.max(.03,o-h),u-.2,a-h-.01,Math.max(.02,r-h)),m=tt(i-h,s-h,Math.max(.03,o-h),u-ng,u+.2,.01),g=cT(n,e,t,u),y=ut(0,u*.42,-s,.048,.015,.03,.013),b=ut(0,u-d,s,.075,.011,.03,.009);return{C:t,HB:u,outer:p,base:(v,M,w)=>{let R=X(p(v,M,w),M-(u-d),.022);return R=X(R,-m(v,M,w),.022),R=X(R,-Math.max(g(v,M,w),p(v,M,w)+.045),.012),t.usb&&(R=X(R,-y(v,M,w),.003)),t.notch&&(R=X(R,-b(v,M,w),.004)),R},lid:(v,M,w)=>X(X(p(v,M,w),u+d-M,.024),-x(v,M,w),.026)}}function uT(n,e,t,i){let s=lT(n,e),{hw:o,hd:r,H:a}=s.C,c=s.HB,l=(b,E,_)=>s.outer(b,E,_)<-.027?1:0,u=.03,h=Ie(`sonymore-${n}-case`,()=>Se(s.base,[-o-u,-u,-r-u],[o+u,c+.02,r+u],Xm,{classify:l})),d=Ie(`sonymore-${n}-lid`,()=>Se(s.lid,[-o-u,c-.02,-r-u],[o+u,a+.08,r+u],Xm,{classify:l}).translate(0,-c,r)),f=new W;f.position.y=tg;let p=i(new N(h,[t.case,t.inner]),"case"),x=i(new N(d,[t.caseLid,t.inner]),"case");f.add(p);let m=new W;m.position.set(0,c,-r),m.add(x),m.rotation.x=-1.9,f.add(m);let g=new gt({color:0,toneMapped:!1}),y=new N(new Ct(.011,14,10),g);return y.scale.z=.4,y.position.set(0,c*.62,r+.001),y.userData.part="case",f.add(y),{caseGroup:f,lidPivot:m,leds:[y],HB:c,D:r*2,C:s.C}}function bo(n="sony-wfxm3"){$m[n]||(n="sony-wfxm3");let e=Ww(n),t=eT[n](),i={},s=new W;s.name=n;let o=(A,S)=>{A.userData.part=S,A.castShadow=!0;let I=H=>{let D=H.clone();return H.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(D.onBeforeCompile=H.onBeforeCompile,D.customProgramCacheKey=H.customProgramCacheKey),D};A.material=Array.isArray(A.material)?A.material.map(I):I(A.material);for(let H of[A.material].flat())(i[S]||=new Set).add(H);return A},{caseGroup:r,lidPivot:a,leds:c,HB:l,D:u,C:h}=uT(n,t,e,o);s.add(r);let d={},f={};for(let A of["L","R"]){let S=ig(h,l,A),I=new W,H=new W,D=rT[n](A,e,o,t,n);D.group.scale.x=S.dir,H.add(D.group),H.rotation.copy(S.euler),I.add(H),I.position.set(S.pos.x,tg+S.pos.y,S.pos.z),f[A]=I.position.clone(),s.add(I),d[A]={...D,sideGroup:I,mount:H}}s.position.y=.1,s.scale.setScalar(1.15);let p=new $,x={},m=0,g=0,y=1,b=1,E="off",_=new $(16777215),v=0,M=0,w=0,R=(A,S,I)=>new V(A,S,I),T=[d.L.touch,d.R.touch],C=new Set([d.L.micMat,d.R.micMat]),P={root:s,sides:d,parts:i,touchPanel:d.R.touch,touchPanels:T,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,views:{home:{az:.45,polar:1.28,r:h.view},sound:{az:.45,polar:1.28,r:h.view},controls:{az:1.2,polar:1.32,r:h.view-1.4},device:{az:-.25,polar:1.12,r:h.view-.4},explode:{az:.6,polar:1.15,r:h.view+1.4},minR:3.2,maxR:12},anchors:{touch:()=>d.R.touch.localToWorld(R(0,.06,0)),mics:()=>d.L.head.localToWorld(d.L.micAt.clone()),tips:()=>d.R.tipGroup.localToWorld(R(-.22,0,0)),case:()=>r.localToWorld(R(.42,l*.6,u/2)),driver:()=>d.R.driverGroup.localToWorld(R(0,.09,0))},setExplode(A){g=A?1:0},toggleSwivel(){b=b?0:1},setExtend(){},setLed(A,S){E=A,S&&_.set(S)},setMicGlow(A){M=A?1:0},thump(A=1){w=Math.max(w,A)},ripple(A,S,I){(I||P.touchPanel).material.uniforms.uRipple.value.set(A.x,A.y,S)},swipe(A,S,I){P.touchPanel.material.uniforms.uSwipe.value.set(A,S,0,I)},get exploded(){return m},update(A,S,I){let H=1-Math.pow(.0015,A);m+=(g-m)*H*.9;let D=qm(m);y+=(Math.max(b,D)-y)*H*.7,a.rotation.x=-1.9*qm(y);for(let L of["L","R"]){let U=d[L],G=L==="R"?1:-1,q=Math.sin(S*1.1+(G>0?0:1.7))*.03*D,J=f[L];U.sideGroup.position.set(J.x+G*.3*D,J.y+.45*D+q,J.z),U.tipGroup.position.x=U.tipBase-.3*D,U.driverGroup.visible=D>.02,U.driverGroup.position.x=U.drvBase-.16*D;let K=1+w*.02;U.group.scale.set(G*K,K,K)}w*=Math.pow(.02,A);for(let[L,U]of Object.entries(i)){x[L]=(x[L]||0)+((P.hover===L?1:0)-(x[L]||0))*H,p.copy(P.accent).multiplyScalar(.13*x[L]);for(let G of U)G.emissive&&!C.has(G)&&G.emissive.copy(p)}for(let L of T){let U=L.material.uniforms;U.uTime.value=S,U.uColor.value.copy(P.accent),U.uHoverAmt.value+=((P.hover==="touch"?1:0)-U.uHoverAmt.value)*H,U.uEnabled.value+=((I.touchPanel?1:.15)-U.uEnabled.value)*H}v+=(M-v)*H;let F=v*(.55+.45*Math.sin(S*5));for(let L of C)L.emissive.copy(P.accent).multiplyScalar(F*1.2+.13*(x.mics||0));c.forEach(L=>{let U=0;E==="connected"?U=.9:E==="pairing"?U=Math.sin(S*12)>0?1:0:E==="charging"&&(U=.4+.6*(.5+.5*Math.sin(S*2))),L.material.color.copy(_).multiplyScalar(U*3)})}};return s.traverse(A=>{A.isMesh&&A.userData.part&&P.pickables.push(A)}),P.pickables.push(...T.filter(A=>!P.pickables.includes(A))),P}var qm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var lg=Vt(512,.7),pt=(n,e,t)=>new V(n,e,t),hT=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Ps=(n,e,t)=>n+(e-n)*t,Ll=n=>Math.max(0,Math.min(1,n));function ug(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new en(t);return i.colorSpace=Nt,i.anisotropy=4,i}var sg=(n,e,t=9)=>ug(128,(i,s)=>{i.fillStyle=n,i.fillRect(0,0,s,s),i.fillStyle=e;for(let o=0,r=t/2;r<s;r+=t*.87,o++)for(let a=(o%2?t/2:0)+t/2;a<s;a+=t)i.beginPath(),i.arc(a,r,t*.28,0,Math.PI*2),i.fill()}),dT=()=>{let n=ug(128,(e,t)=>{e.fillStyle="#9a9da2",e.fillRect(0,0,t,t),e.fillStyle="#7d8086";for(let i=0;i<t;i+=4)e.fillRect(i,0,2,t)});return n.wrapS=n.wrapT=On,n.repeat.set(6,1),n},og={"nothing-ear1":["white","black"],"nothing-ear":["black","white"],"nothing-ear-a":["yellow","black","white"],"nothing-ear-stick":["white"],"nothing-ear-open":["white"],"cmf-buds":["orange","black","green"],"cmf-buds-pro":["grey","orange","light grey"]},fT={black:{body:1710878,rough:.58,case:1776671,tip:1513498,stem:1710878,accent:2763567},white:{body:12171958,rough:.55,case:11777200,tip:12566716,stem:12171958,accent:10395547},yellow:{body:14397474,rough:.5,case:14200354,tip:14397474,stem:14397474,accent:12161562},orange:{body:15750431,rough:.42,case:15223832,tip:15750431,stem:15750431,accent:16742979},green:{body:10996128,rough:.42,case:10404247,tip:10996128,stem:10996128,accent:12836029},grey:{body:3882305,rough:.46,case:3816512,tip:3026995,stem:3882305,accent:5592924},"light grey":{body:10790567,rough:.46,case:10593188,tip:10264223,stem:10790567,accent:12369342}},hg=14951198,Eh=(n=.3,e=15660022)=>new pe({color:e,roughness:.07,metalness:0,clearcoat:.6,clearcoatRoughness:.05,transparent:!0,opacity:n,side:Pt,depthWrite:!1,envMapIntensity:.8});function Mh(n,e=.5,t=.3){return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      float fe = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
      diffuseColor.a = min(1.0, diffuseColor.a + fe * ${e.toFixed(2)});
      outgoingLight += vec3(fe * ${t.toFixed(2)});
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>`glassEdge${e}${t}`,n}function Is(n){return new pe({color:n.color,roughness:n.roughness,metalness:n.metalness||0,clearcoat:n.clearcoat||0,clearcoatRoughness:n.clearcoatRoughness??.5,bumpMap:n.bump?lg:null,bumpScale:n.bump||0,sheen:.1,sheenColor:new $(5922408),sheenRoughness:.7})}function pT(n,e){let t=n.clone(),i=new $(e.color);return t.onBeforeCompile=s=>{s.uniforms.uColor2={value:i},s.uniforms.uRough2={value:e.roughness},s.uniforms.uCoat2={value:e.clearcoat??0},s.vertexShader=`attribute float aMix;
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
#endif`)},t.customProgramCacheKey=()=>"twoTone",t}function mT(n,e){let t=fT[e],i=n.startsWith("cmf"),s=i,o=Is({color:t.body,roughness:t.rough,bump:i?.06:.14});return{P:t,body:o,shell:s?pT(Is({color:t.body,roughness:.2,clearcoat:.8,clearcoatRoughness:.1}),{color:t.stem,roughness:.62,clearcoat:0}):o,case:Is({color:t.case,roughness:n==="cmf-buds"?.62:.66,bump:i?.34:.16}),caseLidSolid:Is({color:t.case,roughness:n==="cmf-buds"?.62:.55,bump:i?.34:.16}),clear:Mh(Eh(.2,14015970),.3,.12),clearLid:Mh(Eh(.1,13621470),.55,.3),clearDeep:Mh(Eh(.07,13621470),.5,.25),rim:new pe({color:16777215,roughness:.25,transparent:!0,opacity:.45,depthWrite:!1,clearcoat:.5}),inner:new me({color:526346,roughness:.85}),tray:e==="black"?new me({color:526346,roughness:.85}):new me({color:new $(t.case).multiplyScalar(.82),roughness:.7}),silicone:new pe({color:t.tip,roughness:.5,sheen:.25,sheenColor:new $(4869720)}),sleeve:new me({color:2829360,roughness:.5}),darkGrille:new me({map:sg("#2c2e32","#060607",7),roughness:.7}),headGrille:new me({map:sg(`#${t.body.toString(16).padStart(6,"0")}`,"#2a2b2e",7),roughness:.6}),driver:new pe({color:10133675,roughness:.35,metalness:.6,clearcoat:.6,iridescence:.3}),magnet:new me({color:5593183,roughness:.3,metalness:1}),pcb:new me({color:1908514,roughness:.6}),copper:new me({color:13205839,roughness:.3,metalness:.9}),cell:new me({color:12172740,roughness:.35,metalness:.85}),chip:new me({color:1118740,roughness:.4}),white:new me({color:14211284,roughness:.55}),redDot:new me({color:hg,roughness:.45}),metal:new pe({color:10791085,roughness:.32,metalness:1,clearcoat:.3,bumpMap:lg,bumpScale:.05}),dial:new me({map:dT(),roughness:.38,metalness:.8}),button:new pe({color:12896204,roughness:.3,metalness:.9})}}function gT(n,e,t=.055){let i=new W,s=e(new N(new le(.05,.06,.12,32).rotateZ(Math.PI/2),n.inner),"tips");s.position.x=-.04,i.add(s);let o=[];for(let l=0;l<=24;l++){let u=l/24;o.push(new se(.05+t*Math.sin(Math.min(1,u*1.15)*Math.PI*.62),u*.14))}let r=e(new N(new ot(o,48).rotateZ(Math.PI/2),n.silicone),"tips");r.position.x=-.06,i.add(r);let a=new N(new le(.038,.038,.05,28,1,!0).rotateZ(Math.PI/2),n.sleeve);a.position.x=-.185;let c=new N(new dt(.03,24).rotateY(-Math.PI/2),n.inner);return c.position.x=a.position.x-.02,i.add(a,c),i}function xT(n,e,t){let i=new V().subVectors(t,e).normalize();n.position.copy(t),n.quaternion.setFromUnitVectors(pt(-1,0,0),i)}function dg(n,e,t,i){let s=new N(Ot(n,e,2.2,(o,r)=>t*(1-Math.min(1,o*o+r*r)),{rings:12,seg:72}),kt([12,12]));return s.rotation.y=Math.PI/2,s.userData.part="touch",s.userData.side=i==="R"?1:0,s.renderOrder=4,s}function fg(n,e,t,i=0){let s=new W;return s.quaternion.setFromUnitVectors(pt(1,0,0),t),s.position.copy(e).addScaledVector(t,.0015-i),s.add(n),s}function pg(n,e){let t=new W,i=[];for(let o=0;o<=16;o++)i.push(new se(.012+o/16*.1,-.018*Math.pow(1-o/16,1.5)));t.add(e(new N(new ot(i,48).rotateZ(Math.PI/2),n.driver),"driver"));let s=e(new N(new le(.042,.042,.035,32).rotateZ(Math.PI/2),n.magnet),"driver");return s.position.x=.03,t.add(s),t.visible=!1,t}var yT=(n,e,t)=>Fe(n.x,n.y,n.z,e.x,e.y,e.z,t),_h=(n,e,t)=>new N(new le(n,n,e,32).rotateZ(-Math.PI/2),t),Hl=(n,e,t,i,s,o,r,a,c)=>(l,u,h)=>{let d=Ll((i-u)/(i-t)),f=Ps(s,r,d),p=Ps(o,a,d),x=Math.abs(l-n)-f+c,m=Math.abs(h-e)-p+c,g=Math.abs(u-(t+i)/2)-(i-t)/2+c;return Math.hypot(Math.max(x,0),Math.max(g,0),Math.max(m,0))+Math.min(Math.max(x,g,m),0)-c},Dl=.0058,ET={"nothing-ear1":{head:[0,.07,0,.15,.165,.175],housing:[-.1,.075,.045,.1,.1,.11],D:.14,sA:pt(-.14,.075,.05),sB:pt(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.36,hx0:.1,hz0:.082,hx1:.082,hz1:.068,rr:.04},clearTop:-.075,plug:.045,dotY:-.24,dotR:.021,touchY:-.035,touch:[.06,.07],tipBulb:.05,micHead:pt(.1,.19,-.09)},"nothing-ear":{head:[0,.075,0,.14,.15,.165],housing:[-.09,.08,.04,.095,.095,.105],D:.125,sA:pt(-.13,.08,.045),sB:pt(-.235,.085,.052),stem:{cx:.035,cz:.02,y1:0,y0:-.38,hx0:.088,hz0:.07,hx1:.062,hz1:.052,rr:.035},clearTop:-.15,plug:.05,dotY:-.29,dotR:.018,touchY:-.07,touch:[.045,.075],tipBulb:.05,micHead:pt(.1,.17,-.08),metalPlug:!0},"nothing-ear-a":{head:[0,.06,0,.15,.155,.175],housing:[-.1,.065,.045,.105,.1,.115],D:.14,sA:pt(-.14,.065,.05),sB:pt(-.245,.07,.058),stem:{cx:.03,cz:.02,y1:-.01,y0:-.285,hx0:.108,hz0:.092,hx1:.098,hz1:.085,rr:.05},clearTop:-.06,plug:.04,dotY:-.18,dotR:.022,touchY:-.03,touch:[.062,.05],tipBulb:.052,micHead:pt(.1,.18,-.09)},"nothing-ear-stick":{head:[-.02,.08,0,.118,.145,.145],housing:null,D:.14,noTip:!0,blend:.09,stem:{cx:-.01,cz:0,y1:0,y0:-.34,hx0:.08,hz0:.092,hx1:.07,hz1:.08,rr:.062},clearTop:-.1,plug:.045,dotY:-.24,dotR:.019,touchY:-.15,touch:[.04,.05],micHead:pt(.1,.2,-.08),grille:!0},"cmf-buds":{head:[0,.07,0,.15,.16,.175],housing:[-.1,.075,.045,.105,.105,.115],D:.14,sA:pt(-.14,.075,.05),sB:pt(-.245,.08,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.285,hx0:.098,hz0:.082,hx1:.078,hz1:.066,rr:.045},dotY:-.2,touchY:-.03,touch:[.058,.058],circle:.056,matte:!0,tipBulb:.05,micHead:pt(.1,.18,-.09)},"cmf-buds-pro":{head:[0,.075,0,.145,.158,.17],housing:[-.095,.08,.045,.1,.1,.11],D:.135,sA:pt(-.135,.08,.05),sB:pt(-.24,.085,.058),stem:{cx:.03,cz:.02,y1:0,y0:-.37,hx0:.09,hz0:.072,hx1:.062,hz1:.054,rr:.04},dotY:-.26,touchY:-.035,touch:[.05,.05],circle:.048,matte:!0,tipBulb:.05,micHead:pt(.1,.18,-.08)}};function _o(n){let e=ET[n],t=rt(...e.head),i=e.housing?rt(...e.housing):null,s=e.stem,o=Hl(s.cx,s.cz,s.y0,s.y1,s.hx0,s.hz0,s.hx1,s.hz1,s.rr),r=m=>Ps(s.hx0,s.hx1,Ll((s.y1-m)/(s.y1-s.y0))),a=e.clearTop!=null,c=a?Hl(s.cx,s.cz,e.clearTop,s.y1+.02,s.hx0,s.hz0,r(e.clearTop),Ps(s.hz0,s.hz1,Ll((s.y1-e.clearTop)/(s.y1-s.y0))),s.rr):o,l=a?Hl(s.cx,s.cz,s.y0,s.y0+e.plug,r(s.y0+e.plug),Ps(s.hz0,s.hz1,1-e.plug/(s.y1-s.y0)),s.hx1,s.hz1,s.rr):null,u=e.D,h=(m,g,y)=>{let b=t(m,g,y);return i&&(b=ge(b,i(m,g,y),.05)),b=ge(b,c(m,g,y),e.blend||.045),b=X(b,m-u,.03),l&&(b=Math.min(b,l(m,g,y))),b},d=a?Hl(s.cx,s.cz,s.y0+.004,e.clearTop+.01,r(e.clearTop+.01)+.004,Ps(s.hz0,s.hz1,Ll((s.y1-e.clearTop)/(s.y1-s.y0)))+.004,r(s.y0)+.004,s.hz1+.004,s.rr):null,f=h,p=()=>1;if(e.sA){let m=e.sB.clone().sub(e.sA).normalize();p=yT(e.sB,e.sB.clone().addScaledVector(m,.14),.1)}return f=(m,g,y)=>Math.min(h(m,g,y),p(m,g,y),a?d(m,g,y):9),{P:e,f:h,cut:f,shell:d,clear:a,D:u,S:s,faceX:m=>s.cx+r(m),hxAt:r,min:[-.34,-.42,-.28],max:[.2,.3,.3]}}var MT=[pt(0,-.14,.1),pt(0,-.01,.07),pt(0,.12,0),pt(0,.23,-.11),pt(0,.28,-.24),pt(0,.24,-.35),pt(0,.13,-.41),pt(0,.02,-.39)];function rg(n,e,t,i,s=0){let o=pt(1e9,1e9,1e9),r=pt(-1e9,-1e9,-1e9);for(let l=t;l<=i;l++)o.min(n[l]),r.max(n[l]);let a=Math.max(...e)+s+.06,c=[];for(let l=t;l<i;l++){let u=n[l],d=n[l+1].clone().sub(u);c.push({ax:u.x,ay:u.y,az:u.z,dx:d.x,dy:d.y,dz:d.z,l2:d.lengthSq(),ra:e[l]+s,rb:e[l+1]+s})}return(l,u,h)=>{let d=Math.max(o.x-a-l,0,l-r.x-a),f=Math.max(o.y-a-u,0,u-r.y-a),p=Math.max(o.z-a-h,0,h-r.z-a);if(d>0||f>0||p>0)return Math.hypot(d,f,p)+.05;let x=1e9;for(let m of c){let g=l-m.ax,y=u-m.ay,b=h-m.az,E=Math.max(0,Math.min(1,(g*m.dx+y*m.dy+b*m.dz)/m.l2)),_=Math.hypot(g-m.dx*E,y-m.dy*E,b-m.dz*E)-(m.ra+(m.rb-m.ra)*E);_<x&&(x=_)}return x}}function bT(){let n=pt(0,-.3,.1),e=zn(n.x,n.y,n.z,.19,.11,.065),t=rt(-.06,n.y,n.z-.01,.1,.16,.17),i=MT,s=64,o=new En(i,!1,"centripetal").getSpacedPoints(s),r=.05,a=.027,c=o.map((E,_)=>Ps(r,a,_/s)),l=0,u=1e9;o.forEach((E,_)=>{let v=E.distanceTo(i[2]);v<u&&(u=v,l=_)});let h=rg(o,c,l,s),d=o[s],f=o[s-4],p=d.clone().sub(f).normalize(),x=d.clone().addScaledVector(p,-.005),m=rt(x.x,x.y,x.z,.043,.048,.048),g=(E,_,v)=>ge(h(E,_,v),m(E,_,v),.07),y=(E,_,v)=>ge(ge(e(E,_,v),t(E,_,v),.05),g(E,_,v),.03),b=rg(o,c,0,l+1,.006);return{body:y,f:y,neckPts:i,neckR:r,neckClear:b,cut:(E,_,v)=>Math.min(y(E,_,v),b(E,_,v)),POD:n,min:[-.2,-.52,-.58],max:[.22,.42,.34]}}var ag={"nothing-ear1":()=>_o("nothing-ear1"),"nothing-ear":()=>_o("nothing-ear"),"nothing-ear-a":()=>_o("nothing-ear-a"),"nothing-ear-stick":()=>_o("nothing-ear-stick"),"nothing-ear-open":bT,"cmf-buds":()=>_o("cmf-buds"),"cmf-buds-pro":()=>_o("cmf-buds-pro")};function _T(n,e){let t=e.P,i=e.S,s=new W,o=t.clearTop,r=i.y0+t.plug,a=o-r,c=(o+r)/2,l=i.cx,u=i.cz,h=new N(new nn(.012,a*.78,i.hz1*1.35),n.pcb);h.position.set(l-.012,c-a*.04,u);let d=new N(new nn(.014,.03,.026),n.chip);d.position.set(l-0,c+a*.18,u-.014);let f=new N(new nn(.014,.022,.034),n.chip);f.position.set(l-0,c-a*.12,u+.012);let p=new N(new le(.024,.024,Math.min(.1,a*.45),24),n.cell);p.position.set(l-.04,c+a*.16,u);let x=[];for(let b=0;b<=14;b++)x.push(pt(l+.028,r+a*.08+b/14*a*.5,u+(b%2?.026:-.026)));let m=new N(new Fn(new En(x),40,.0035,6),n.copper),g=new N(new le(.016,.016,.016,20).rotateZ(Math.PI/2),n.cell);g.position.set(l+.02,o-.02,u);let y=(b,E,_,v,M)=>{let w=new N(new nn(.016,_,v),M);return w.position.set(l+.002,c+b,u+E),w};return s.add(h,d,f,p,m,g,y(a*.02,.018,.016,.012,n.cell),y(-a*.28,-.012,.012,.016,n.copper),y(a*.3,.016,.01,.01,n.copper)),s}function vT(n,e,t,i,s){let o=i.P,r=i.S,a=Ie(`nothing-${s}-bud`,()=>Se(i.f,i.min,i.max,Dl,o.matte?{mix:(_,v)=>hT(-.02,-.07,v)}:{})),c=new W,l=t(new N(a,o.matte?e.shell:e.body),"mics");if(c.add(l),i.clear){let _=Ie(`nothing-${s}-clear`,()=>Se(i.shell,[-.2,r.y0-.04,-.2],[.24,o.clearTop+.06,.2],Dl)),v=t(new N(_,e.clear),"touch");v.renderOrder=3,c.add(v,_T(e,i))}let u=n==="R"?e.redDot:e.white,h=o.dotY;if(!o.matte){let _=_h(o.dotR,.006,u);_.position.set(i.faceX(h)+.001,h,r.cz),_.renderOrder=5,c.add(_)}let d=dg(o.touch[0],o.touch[1],0,n),f=pt(i.faceX(o.touchY)-.001,o.touchY,r.cz),p=fg(d,f,pt(1,0,0));if(c.add(p),o.circle){let _=_h(o.circle,.004,Is({color:e.P.accent,roughness:.5}));_.position.set(i.faceX(o.touchY)+3e-4,o.touchY,r.cz),c.add(_)}let x=e.inner.clone();x.emissive=new $(0);let m=t(new N(new le(.011,.011,.006,16).rotateZ(Math.PI/2),x),"mics"),g=et(i.f,pt(o.micHead.x-.1,o.micHead.y,o.micHead.z),pt(1,.15,0).normalize(),.5);m.position.copy(g),m.quaternion.setFromUnitVectors(pt(1,0,0),pt(1,.15,0).normalize()),c.add(m);let y=new N(new le(.012,.012,.006,16),e.inner);if(y.position.set(r.cx,r.y0+.001,r.cz+0),c.add(y),o.metalPlug){let _=new N(new Ft(r.hx1*.98,.006,8,40).rotateX(Math.PI/2),e.metal);_.position.set(r.cx,r.y0+o.plug+.002,r.cz),_.scale.set(1,1,r.hz1/r.hx1),c.add(_)}let b;if(o.sA)b=gT(e,t,o.tipBulb),xT(b,o.sA,o.sB),b.scale.setScalar(.85);else{b=new W;let[_,v,M,w,R,T]=o.head,C=new Ct(1,56,20,0,Math.PI*2,0,.62).rotateZ(Math.PI/2).scale(w+.0025,R+.0025,T+.0025),P=C.attributes.uv,A=C.attributes.position;for(let I=0;I<P.count;I++)P.setXY(I,.5+A.getZ(I)/.17,.5+A.getY(I)/.17);let S=t(new N(C,e.headGrille),"tips");S.position.set(_,v,M),e.headGrille.map.wrapS=e.headGrille.map.wrapT=On,b.add(S)}let E=pg(e,t);return E.position.set(-.08,o.head[1],0),c.add(b,E),{group:c,head:l,tipGroup:b,driverGroup:E,stemGroup:new W,touch:d,micMat:m.material,micAt:g.clone(),tipBase:b.position.x,drvBase:E.position.x}}function wT(n,e,t,i,s){let o=Ie(`nothing-${s}-bud`,()=>Se(i.body,i.min,i.max,Dl)),r=new W,a=t(new N(o,e.body),"mics");r.add(a);let c=Ie(`nothing-${s}-clear`,()=>Se(i.neckClear,[-.1,-.22,-.12],[.1,.18,.22],Dl)),l=t(new N(c,e.clear),"touch");l.renderOrder=3,r.add(l);let[u,h,d]=i.neckPts,f=(M,w,R,T)=>{let C=w.clone().lerp(R,T);return M.position.copy(C),M.quaternion.setFromUnitVectors(pt(0,1,0),R.clone().sub(w).normalize()),M};r.add(f(new N(new nn(.012,.2,.05),e.pcb),u,d,.5));let p=f(new N(new le(.018,.018,.07,20),e.cell),u,h,.5);p.position.x-=.02,r.add(p),r.add(f(new N(new nn(.014,.03,.024),e.chip),h,d,.5));let x=_h(.022,.006,n==="R"?e.redDot:e.white);x.position.set(i.POD.x+.115,i.POD.y-.1,i.POD.z+.06),r.add(x);let m=t(new N(new le(.12,.12,.008,48).rotateZ(Math.PI/2),e.darkGrille),"tips");m.position.set(i.POD.x-.115,i.POD.y,i.POD.z);let g=new W;g.add(m);let y=dg(.1,.1,0,n),b=fg(y,pt(i.POD.x+.113,i.POD.y+.02,i.POD.z),pt(1,0,0));r.add(b);let E=e.inner.clone();E.emissive=new $(0);let _=t(new N(new le(.01,.01,.006,16).rotateZ(Math.PI/2),E),"mics");_.position.set(i.POD.x+.1,i.POD.y+.16,i.POD.z-.04),r.add(_,g);let v=pg(e,t);return v.position.set(-.07,i.POD.y,i.POD.z),r.add(v),{group:r,head:a,tipGroup:g,driverGroup:v,stemGroup:new W,touch:y,micMat:_.material,micAt:_.position.clone(),tipBase:g.position.x,drvBase:v.position.x}}var qr=[-Math.PI/2,0,0],TT={"nothing-ear1":{hw:.53,hd:.5,r:.17,rr:.15,H:.54,LH:.27,dome:0,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[qr[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0,dimple:{x:.13,z:.2,R:.1}},"nothing-ear":{hw:.57,hd:.46,r:.3,rr:.15,H:.54,LH:.27,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.27,y:0,z:-.1,rot:[qr[0],0,-.5]},view:6.5,button:{side:"R",y:.45},hinge:!0,dimple:{x:.14,z:.17,R:.1}},"nothing-ear-a":{hw:.63,hd:.43,r:.43,rr:.15,H:.5,LH:.25,dome:.03,lid:"clear",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.3,y:0,z:-.08,rot:[qr[0],0,-.5]},view:6.4,button:{side:"R",y:.45},hinge:!0},"nothing-ear-open":{hw:1.16,hd:.42,r:.42,rr:.12,H:.4,LH:.2,dome:.02,lid:"clear",usb:!0,led:!0,margin:.014,pose:{x:.5,y:0,z:.06,rot:[0,0,Math.PI/2]},view:8.6,button:null,hinge:!0},"cmf-buds":{hw:.53,hd:.5,r:.2,rr:.15,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,diag:!0,budScale:.88,pose:{x:.25,y:0,z:-.1,rot:[qr[0],0,-.5]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.125,clear:!0}},"cmf-buds-pro":{hw:.53,hd:.5,r:.15,rr:.12,H:.52,LH:.26,dome:0,lid:"solid",usb:!0,led:!0,margin:.014,pose:{x:.31,y:0,z:-.02,rot:[qr[0],0,.3]},view:6.4,button:{side:"front",y:.4},hinge:!1,dial:{x:-.23,z:-.22,R:.13,clear:!1}}},cg=.0078,mg=-1,Nl=.03;function gg(n,e,t){let i=t==="R"?1:-1,[s,o,r]=n.pose.rot,a=n.budScale||1,c=pt(i*n.pose.x,e-Nl+n.pose.y,n.pose.z),l=new wt().setFromEuler(new yn(s,i*o,i*r,"XYZ")),u=pt(i*a,a,a);return n.diag&&i<0&&(c=pt(-n.pose.x,c.y,-n.pose.z),l=new wt().setFromAxisAngle(pt(0,1,0),Math.PI).multiply(new wt().setFromEuler(new yn(s,o,r,"XYZ"))),u=pt(a,a,-a)),{dir:i,pos:c,quat:l,scale:a,scl:u,matrix:new Ze().compose(c,l,u)}}function xg(n,e,t){let i=r=>{let a=gg(e,t,r).matrix.clone().invert().elements,[c,l,u,,h,d,f,,p,x,m,,g,y,b]=a;return(E,_,v)=>{let M=c*E+h*_+p*v+g,w=l*E+d*_+x*v+y,R=u*E+f*_+m*v+b,T=Math.hypot(M,w,R);return T>.9?T-.86:n.cut(M,w,R)}},s=i("L"),o=i("R");return(r,a,c)=>Math.min(s(r,a,c),o(r,a,c))-e.margin}function ST(n,e){let t=TT[n],{hw:i,hd:s,r:o,rr:r,H:a,LH:c,dome:l}=t,u=a-c,h=.036,d=.005,f=tt(i,s,o,0,a,r),p=(w,R,T)=>f(w,R,T)-(l?l*Math.max(0,Math.min(1,(R-u)/c))*Math.max(0,1-(w/i)**2):0),x=tt(i-h,s-h,Math.max(.03,o-h),u-.2,a-h-.01,Math.max(.02,r-h)),m=tt(i-h,s-h,Math.max(.03,o-h),u-Nl,u+.2,.01),g=xg(e,t,u),y=ut(0,u*.42,-s,.048,.015,.03,.013),b=(w,R,T)=>{let C=X(p(w,R,T),R-(u-d),.022);return C=X(C,-m(w,R,T),.022),C=X(C,-Math.max(g(w,R,T),p(w,R,T)+.045),.012),t.usb&&(C=X(C,-y(w,R,T),.003)),C},E=t.dimple,_=w=>a+(l?l*Math.max(0,1-(w/i)**2):0),v=E?cn(E.x,_(E.x)+.22-.024,E.z,.22):null;return{C:t,HB:u,outer:p,base:b,lid:(w,R,T)=>{let C=X(X(p(w,R,T),u+d-R,.024),-x(w,R,T),.026);return v&&(C=X(C,-v(w,R,T),.012)),C},roofAt:_}}function RT(n,e,t,i){let s=ST(n,e),{hw:o,hd:r,H:a}=s.C,c=s.C,l=s.HB,u=(_,v,M)=>s.outer(_,v,M)<-.027?1:0,h=.03,d=Ie(`nothing-${n}-case`,()=>Se(s.base,[-o-h,-h,-r-h],[o+h,l+.02,r+h],cg,{classify:u})),f=Ie(`nothing-${n}-lid`,()=>Se(s.lid,[-o-h,l-.02,-r-h],[o+h,a+.08,r+h],cg,{classify:u}).translate(0,-l,r)),p=new W;p.position.y=mg;let x=i(new N(d,[t.case,t.tray]),"case"),m=c.lid==="clear",g=i(new N(f,m?[t.clearLid,t.clearDeep]:[t.caseLidSolid,t.tray]),"case");m&&(g.renderOrder=2),p.add(x);let y=new W;if(y.position.set(0,l,-r),y.add(g),y.rotation.x=-1.9,p.add(y),c.dimple){let _=c.dimple,v=new N(new Ft(_.R,.0045,10,72).rotateX(Math.PI/2),t.rim);v.position.set(_.x,s.roofAt(_.x)-l+.001,_.z+r),v.renderOrder=3,y.add(v)}if(c.hinge){let _=new N(new le(.03,.03,o*.9,24).rotateZ(Math.PI/2),t.metal);_.position.set(0,l+.005,-r+.015),p.add(_)}if(c.button){let _=new N(new le(.03,.03,.012,24),t.button);c.button.side==="front"?(_.rotation.x=Math.PI/2,_.position.set(0,l*c.button.y+.02,r-.004)):(_.rotation.z=Math.PI/2,_.position.set(o-.004,l*c.button.y+.02,r*.3)),p.add(_)}if(c.dial){let _=c.dial,v=new W,M=.034,w=_.clear?t.clearLid.clone():t.metal;_.clear&&(w.opacity=.55,w.color.set(15331057));let R=_.clear?t.clearLid.clone():t.dial;_.clear&&(R.opacity=.35,R.color.set(14936556));let T=new N(new le(_.R*.9,_.R*.9,M,56),_.clear?R:[t.dial,t.metal,t.metal]);T.position.y=M/2-.004;let C=new N(new Ft(_.R*.94,_.R*.075,14,72).rotateX(Math.PI/2),w);C.position.y=M-.004-_.R*.02;let P=new N(new nn(_.R*.7,.004,.014),_.clear?t.cell:t.inner);P.position.set(_.R*.22,M-.0015,0),v.add(T,C,P),_.clear&&(T.renderOrder=3,C.renderOrder=3),v.position.set(_.x,a-l,_.z+r),v.userData.part="case",T.userData.part=C.userData.part="case",y.add(v)}let b=new gt({color:0,toneMapped:!1}),E=new N(new Ct(.011,14,10),b);return E.scale.z=.4,E.position.set(0,l*.62,r+.001),E.userData.part="case",p.add(E),{caseGroup:p,lidPivot:y,leds:[E],HB:l,D:r*2,C:s.C}}var yg={R:.29,L:.835,red:.116};function AT(n){let{R:e,L:t}=yg,i=t-.12,s={hw:t,hd:e,H:e*2,LH:e,budScale:.78,margin:.012,view:7.8,pose:{x:.33,y:.15,z:-.02,rot:[0,-Math.PI/2+.3,Math.PI/2]}},o=zn(0,0,0,.245,i,.05),r=xg(n,s,Nl),a=(p,x,m)=>{let g=X(o(p,x,m),x-.07,.012);return g=X(g,-Math.max(r(p,x,m),o(p,x,m)+.04),.01),g},c=zn(0,0,0,e,i,.03),l=zn(0,0,0,e-.024,i+.1,0),u=.66,h=.25,d=(p,x,m)=>Math.max(Math.hypot(Math.max(Math.abs(p)-(u-h),0),m)-h,.02-x);return{C:s,tray:a,sleeve:(p,x,m)=>X(X(c(p,x,m),-l(p,x,m),.006),-d(p,x,m),.012),Ls:i}}function CT(n,e,t){let{R:i,L:s}=yg,o=AT(n),{Ls:r}=o,a=Ie("nothing-nothing-ear-stick-tray",()=>Se(o.tray,[-r-.04,-.27,-.27],[r+.04,.27,.27],.0065)),c=Ie("nothing-nothing-ear-stick-sleeve",()=>Se(o.sleeve,[-r-.04,-i-.03,-i-.03],[r+.04,i+.03,i+.03],.0065)),l=Ie("nothing-nothing-ear-stick-cap",()=>Se(zn(0,0,0,i,.056,.03),[-.08,-i-.03,-i-.03],[.08,i+.03,i+.03],.0065)),u=new W;u.position.y=mg+i,u.add(t(new N(a,Is({color:e.P.accent,roughness:.6,bump:.1})),"case"));let h=t(new N(new le(i-.028,i-.028,r*2,72,1,!0).rotateZ(Math.PI/2),e.clear),"case");h.renderOrder=2,u.add(h);let d=new W;d.add(t(new N(c,e.case),"case")),u.add(d);let f=t(new N(l,e.case),"case");f.position.x=-(s-.06);let p=t(new N(l,Is({color:hg,roughness:.4})),"case");p.position.x=s-.06,u.add(f,p);let x=new gt({color:0,toneMapped:!1}),m=new N(new Ct(.011,14,10),x);return m.scale.x=.4,m.position.set(s-.004,0,0),m.userData.part="case",u.add(m),{caseGroup:u,lidPivot:d,leds:[m],HB:Nl,D:i*2,C:o.C}}function Qi(n="nothing-ear",e=null){ag[n]||(n="nothing-ear"),og[n].includes(e)||(e=og[n][0]);let t=mT(n,e),i=ag[n](),s=n==="nothing-ear-stick",o={},r=new W;r.name=n;let a=(F,L)=>{F.userData.part=L,F.castShadow=!0;let U=G=>{let q=G.clone();return G.customProgramCacheKey!==Tt.prototype.customProgramCacheKey&&(q.onBeforeCompile=G.onBeforeCompile,q.customProgramCacheKey=G.customProgramCacheKey),q};F.material=Array.isArray(F.material)?F.material.map(U):U(F.material);for(let G of[F.material].flat())(o[L]||=new Set).add(G);return F},c=s?CT(i,t,a):RT(n,i,t,a),{caseGroup:l,lidPivot:u,leds:h,HB:d,D:f,C:p}=c;r.add(l);let x=n==="nothing-ear-open"?wT:vT,m={},g={};for(let F of["L","R"]){let L=gg(p,d,F),U=new W,G=new W,q=x(F,t,a,i,n);q.group.scale.copy(L.scl),G.add(q.group),G.quaternion.copy(L.quat),U.add(G),U.position.set(L.pos.x,l.position.y+L.pos.y,L.pos.z),g[F]=U.position.clone(),r.add(U),m[F]={...q,sideGroup:U,mount:G,scl:L.scl}}r.position.y=.1,r.scale.setScalar(n==="nothing-ear-open"?.92:1.15);let y=new $,b={},E=0,_=0,v=1,M=1,w="off",R=new $(16777215),T=0,C=0,P=0,A=(F,L,U)=>new V(F,L,U),S=[m.L.touch,m.R.touch],I=new Set([m.L.micMat,m.R.micMat]),H=1.9,D={root:r,sides:m,parts:o,touchPanel:m.R.touch,touchPanels:S,gestureMode:"tap",pickables:[],accent:new $(5941759),hover:null,baseY:.1,shieldScale:[.34,.36,.38],ringScale:.62,finish:e,views:{home:{az:.45,polar:1.28,r:p.view},sound:{az:.45,polar:1.28,r:p.view},controls:{az:1.2,polar:1.32,r:p.view-1.4},device:{az:-.25,polar:1.12,r:p.view-.4},explode:{az:.6,polar:1.15,r:p.view+1.4},minR:3.2,maxR:13},anchors:{touch:()=>m.R.touch.localToWorld(A(0,.06,0)),mics:()=>m.L.head.localToWorld(m.L.micAt.clone()),tips:()=>m.R.tipGroup.localToWorld(A(-.22,0,0)),case:()=>l.localToWorld(A(.42,d*.6,f/2)),driver:()=>m.R.driverGroup.localToWorld(A(0,.09,0))},setExplode(F){_=F?1:0},toggleSwivel(){M=M?0:1},setExtend(){},setLed(F,L){w=F,L&&R.set(L)},setMicGlow(F){C=F?1:0},thump(F=1){P=Math.max(P,F)},ripple(F,L,U){(U||D.touchPanel).material.uniforms.uRipple.value.set(F.x,F.y,L)},swipe(F,L,U){D.touchPanel.material.uniforms.uSwipe.value.set(F,L,0,U)},get exploded(){return E},update(F,L,U){let G=1-Math.pow(.0015,F);E+=(_-E)*G*.9;let q=bh(E);v+=(Math.max(M,q)-v)*G*.7,u.rotation.x=s?Math.PI*(1-bh(v)):-H*bh(v);for(let K of["L","R"]){let te=m[K],ne=K==="R"?1:-1,fe=Math.sin(L*1.1+(ne>0?0:1.7))*.03*q,de=g[K];te.sideGroup.position.set(de.x+ne*.3*q,de.y+.45*q+fe,de.z),te.tipGroup.position.x=te.tipBase-.3*q,te.driverGroup.visible=q>.02,te.driverGroup.position.x=te.drvBase-.16*q;let Be=1+P*.02;te.group.scale.set(te.scl.x*Be,te.scl.y*Be,te.scl.z*Be)}P*=Math.pow(.02,F);for(let[K,te]of Object.entries(o)){b[K]=(b[K]||0)+((D.hover===K?1:0)-(b[K]||0))*G,y.copy(D.accent).multiplyScalar(.13*b[K]);for(let ne of te)ne.emissive&&!I.has(ne)&&ne.emissive.copy(y)}for(let K of S){let te=K.material.uniforms;te.uTime.value=L,te.uColor.value.copy(D.accent),te.uHoverAmt.value+=((D.hover==="touch"?1:0)-te.uHoverAmt.value)*G,te.uEnabled.value+=((U.touchPanel?1:.15)-te.uEnabled.value)*G}T+=(C-T)*G;let J=T*(.55+.45*Math.sin(L*5));for(let K of I)K.emissive.copy(D.accent).multiplyScalar(J*1.2+.13*(b.mics||0));h.forEach(K=>{let te=0;w==="connected"?te=.9:w==="pairing"?te=Math.sin(L*12)>0?1:0:w==="charging"&&(te=.4+.6*(.5+.5*Math.sin(L*2))),K.material.color.copy(R).multiplyScalar(te*3)})}};return r.traverse(F=>{F.isMesh&&F.userData.part&&D.pickables.push(F)}),D.pickables.push(...S.filter(F=>!D.pickables.includes(F))),D}var bh=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var vh={earbuds:Yf,"sony-wfxm5":()=>Jc("wfxm5"),"sony-wfxm4":()=>Jc("wfxm4"),"sony-linkbuds":()=>Jc("linkbuds"),"galaxy-buds":()=>wu("buds"),"galaxy-budsplus":()=>wu("budsplus"),"galaxy-buds-live":wp,"galaxy-buds-pro":()=>Ar("pro"),"galaxy-buds2":()=>Ar("buds2"),"galaxy-buds2-pro":()=>Ar("buds2pro"),"galaxy-buds-fe":()=>Ar("fe"),"galaxy-buds3":()=>Hu("buds3"),"galaxy-buds3-pro":()=>Hu("buds3pro"),"jbl-tour-pro":()=>Br("jbl-tour-pro"),"jbl-live-beam":()=>Br("jbl-live-beam"),"jbl-live-buds":()=>Br("jbl-live-buds"),"jbl-live-flex":()=>Br("jbl-live-flex"),"jbl-tune-beam":()=>fl("jbl-tune-beam"),"jbl-tune-buds":()=>fl("jbl-tune-buds"),"jbl-tune-flex":()=>fl("jbl-tune-flex"),"bw-pi5-s2":()=>Or("bw-pi5-s2"),"bw-pi7-s2":()=>Or("bw-pi7-s2"),"bw-pi6":()=>Or("bw-pi6"),"bw-pi8":()=>Or("bw-pi8"),"sony-wfxm3":()=>bo("sony-wfxm3"),"sony-linkbuds-ring":()=>bo("sony-linkbuds-ring"),"sony-linkbuds-open":()=>bo("sony-linkbuds-open"),"sony-linkbuds-fit":()=>bo("sony-linkbuds-fit"),"sony-wfc700n":()=>bo("sony-wfc700n"),"google-pixel-buds-pro":()=>oh("google-pixel-buds-pro"),"google-pixel-buds-pro2":()=>oh("google-pixel-buds-pro2"),"huawei-freebuds-pro":()=>Vr("huawei-freebuds-pro"),"huawei-freebuds5":()=>Vr("huawei-freebuds5"),"huawei-freebuds-i":()=>Vr("huawei-freebuds-i"),"huawei-freeclip":()=>Vr("huawei-freeclip"),"xiaomi-redmi-buds-pro":()=>Tl("xiaomi-redmi-buds-pro"),"xiaomi-redmi-buds-lite":()=>Tl("xiaomi-redmi-buds-lite"),"xiaomi-buds-pro":()=>Tl("xiaomi-buds-pro"),"realme-air":()=>Wr("realme-air"),"realme-t-series":()=>Wr("realme-t-series"),"oneplus-buds4":()=>Wr("oneplus-buds4"),"realme-neckband":()=>Wr("realme-neckband"),"sc-liberty4":()=>Al("sc-liberty4"),"sc-liberty4-pro":()=>Al("sc-liberty4-pro"),"sc-liberty3-pro":()=>Al("sc-liberty3-pro"),"nothing-ear1":()=>Qi("nothing-ear1"),"nothing-ear":()=>Qi("nothing-ear"),"nothing-ear-a":()=>Qi("nothing-ear-a"),"nothing-ear-stick":()=>Qi("nothing-ear-stick"),"nothing-ear-open":()=>Qi("nothing-ear-open"),"cmf-buds":()=>Qi("cmf-buds"),"cmf-buds-pro":()=>Qi("cmf-buds-pro")};var PT=(n,e,t)=>{let i=new Uint16Array(t),s=0;for(let o=0;o<t;o++)i[o]=s=s+n[e+o]+(n[e+t+o]<<8)&65535;return i};var Eg={Float32Array,Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array};function Mg(n){let e=new DataView(n.buffer,n.byteOffset).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(n.subarray(4,4+e))),i=4+e,s=r=>{let a=PT(n,i,r);return i+=r*2,a},o={};for(let[r,a]of Object.entries(t)){let c={};for(let[u,h]of Object.entries(a.attrs)){let d;h.parts?(d=new Float32Array(h.n),h.parts.forEach(([f,p],x)=>{let m=s(h.n/h.size);for(let g=0,y=x;g<m.length;g++,y+=h.size)d[y]=f+m[g]*p})):(d=new Eg[h.type](n.slice(i,i+h.raw).buffer),i+=h.raw),c[u]={array:d,itemSize:h.size,normalized:h.normalized}}let l=null;if(a.index){let u=s(a.index.n),h=a.index.wide?s(a.index.n):null;l=new Eg[a.index.type](a.index.n);let d=0;for(let f=0;f<l.length;f++){let p=u[f]+(h?h[f]*65536:0);d+=p&1?-(p+1)/2:p/2,l[f]=d}}o[r]={attrs:c,index:l,groups:a.groups}}return o}async function bg(n){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}var wh=null;function IT(n){if(!wh){let p=new OffscreenCanvas(560,400),x=new kc({canvas:p,antialias:!0,alpha:!0});x.setPixelRatio(1),x.setSize(560,400,!1),x.toneMapping=hr,x.toneMappingExposure=1.15,x.outputColorSpace=Nt,x.setClearColor(0,0);let m=new us;m.environment=new lo(x).fromScene(new qc,.04).texture,m.environmentIntensity=.6,m.add(new or(12175615,526346,.5));let g=new no(16777215,2);g.position.set(3,5,4.5);let y=new no(14673663,.5);y.position.set(-4,1,3);let b=new to(5941759,60,14,.6,.8,1.6);b.position.set(-4.2,2.4,-3.6);let E=new to(10148095,50,14,.6,.8,1.6);E.position.set(4.4,3,-3.2),m.add(g,y,b,E,b.target,E.target),wh={canvas:p,r:x,sc:m}}let{canvas:i,r:s,sc:o}=wh,r=n.root;o.add(r),r.visible=!0,r.position.set(0,0,0),r.rotation.set(0,0,0),r.updateMatrixWorld(!0);let a=new Jn;r.traverseVisible(p=>{!p.isMesh||!p.geometry||(p.geometry.boundingBox||p.geometry.computeBoundingBox(),a.union(p.geometry.boundingBox.clone().applyMatrix4(p.matrixWorld)))});let c=a.getCenter(new V),l=a.getSize(new V).length()/2,u=n.views?.home||{az:.62,polar:1.3},h=new Rn(26,560/400,.05,100),d=l/Math.sin(X0.degToRad(h.fov/2)),f=d/Math.min(1,h.aspect);return h.position.copy(c).add(new V().setFromSphericalCoords(Math.max(d,f)*.92,Math.min(u.polar,1.25),u.az)),h.lookAt(c),s.render(o,h),o.remove(r),i.transferToImageBitmap()}self.postMessage({jobs:Object.keys(vh)});var HT="headset-meshes",Hs="scenes",LT=null,_g=!1;function Tg(){return LT||=new Promise((n,e)=>{let t=indexedDB.open(HT,1);t.onupgradeneeded=()=>t.result.createObjectStore(Hs),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}var vg=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});async function DT(n,e){let t=await Tg();if(!_g){_g=!0;let i=t.transaction(Hs,"readwrite"),s=i.objectStore(Hs);for(let o of await vg(s.getAllKeys()))String(o).startsWith(n+"|")||s.delete(o)}return vg(t.transaction(Hs).objectStore(Hs).get(`${n}|${e}`))}async function NT(n,e,t){let s=(await Tg()).transaction(Hs,"readwrite");return s.objectStore(Hs).put(t,`${n}|${e}`),s}var wg=n=>Object.values(n).flatMap(e=>[...Object.values(e.attrs).map(t=>t.array.buffer),...e.index?[e.index.buffer]:[]]);self.onmessage=async({data:n})=>{let{scene:e,thumbnail:t,cache:i,packed:s}=typeof n=="string"?{scene:n,thumbnail:!1}:n;try{let o=s?await bg(s).then(Mg).catch(h=>(console.warn("packed mesh:",e,h),null)):null;if(o&&!t){self.postMessage({scene:e,data:o,image:null},wg(o));return}if(!o&&i&&!t&&"indexedDB"in self){let h=await DT(i,e).catch(()=>null);if(h&&Object.keys(h).length){self.postMessage({scene:e,data:h,image:null},wg(h));return}}let r=new Set(du());o&&Wf(o);let a=vh[e](),c=null;if(t)try{c=IT(a)}catch(h){console.warn("thumbnail worker:",h)}let{data:l,transfer:u}=kf(du().filter(h=>!r.has(h)));!o&&i&&"indexedDB"in self&&await NT(i,e,l).catch(h=>console.warn("mesh cache:",h)),c&&u.push(c),self.postMessage({scene:e,data:l,image:c},u)}catch(o){self.postMessage({scene:e,error:String(o)})}};})();
