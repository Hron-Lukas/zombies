(()=>{var Jh=0,nc=1,Kh=2;var $n=1,$h=2,Os=3,Nn=0,ai=1,hi=2,Qn=0,Un=1,Ji=2,sc=3,rc=4,Qh=5;var jn=100,jh=101,tu=102,eu=103,iu=104,nu=200,su=201,ru=202,au=203,ac=204,oc=205,ou=206,lu=207,cu=208,hu=209,uu=210,du=211,fu=212,pu=213,mu=214,Ta=0,Aa=1,Ra=2,ws=3,Ca=4,Ia=5,Pa=6,La=7,lc=0,gu=1,_u=2,Ii=0,cc=1,hc=2,uc=3,Rr=4,dc=5,fc=6,pc=7;var mc=300,ts=301,Bs=302,zs=303,no=304,Es=1e3,qi=1001,Da=1002,Be=1003,xu=1004;var Cr=1005;var ei=1006,so=1007;var fn=1008;var ui=1009,gc=1010,_c=1011,ks=1012,ro=1013,Hi=1014,Pi=1015,vi=1016,ao=1017,oo=1018,es=1020,xc=35902,vc=35899,yc=1021,Mc=1022,yi=1023,on=1026,pn=1027,lo=1028,co=1029,Fn=1030,ho=1031;var uo=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,xo=37492,vo=37496,yo=37488,Mo=37489,Nr=37490,So=37491,bo=37808,wo=37809,Eo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,Io=37815,Po=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,zo=36495,ko=36283,Ho=36284,Ur=36285,Go=36286;var rr=2300,Na=2301,wa=2302,Yl=2303,Zl=2400,Jl=2401,Kl=2402;var vu=3200;var Vo=0,yu=1,mn="",we="srgb",ar="srgb-linear",or="linear",ie="srgb";var Ea=7680;var Mu=519,Su=512,bu=513,wu=514,Sc=515,Eu=516,Tu=517,bc=518,wc=519,Au=35044,di=35048;var Ec="300 es",Ai=2e3,Ts=2001;function Xd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function qd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ru(){let s=lr("canvas");return s.style.display="block",s}var xh={},As=null;function Tc(...s){let t="THREE."+s.shift();As?As("log",t,...s):console.log(t,...s)}function Cu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Lt(...s){s=Cu(s);let t="THREE."+s.shift();if(As)As("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ut(...s){s=Cu(s);let t="THREE."+s.shift();if(As)As("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function sr(...s){let t=s.join(" ");t in xh||(xh[t]=!0,Lt(...s))}function Iu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Pu={[Ta]:Ta,[Ra]:Pa,[Ca]:Ca,[ws]:Ia,[Aa]:Aa,[Pa]:Ra,[La]:La,[Ia]:ws},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wl=Math.PI/180,cr=180/Math.PI;function Fr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Yd(s,t){return(s%t+t)%t}function El(s,t,e){return(1-e)*s+e*t}function Lu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ac(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(s,t){if(t.constructor===Float32Array)return s;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Jd(s,t){if(t.constructor===Float32Array)return s;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Lc=class Lc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lc.prototype.isVector2=!0;var Gt=Lc,ii=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],u=i[n+2],c=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(c!==x||l!==d||h!==f||u!==p){let g=l*d+h*f+u*p+c*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,l=l*m+d*o,h=h*m+f*o,u=u*m+p*o,c=c*m+x*o}else{l=l*m+d*o,h=h*m+f*o,u=u*m+p*o,c=c*m+x*o;let M=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=M,h*=M,u*=M,c*=M}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],u=i[n+3],c=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*c+l*f-h*d,t[e+1]=l*p+u*d+h*c-o*f,t[e+2]=h*p+u*f+o*d-l*c,t[e+3]=u*p-o*c-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(n/2),c=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*c+h*f*p,this._y=h*f*c-d*u*p,this._z=h*u*p+d*f*c,this._w=h*u*c-d*f*p;break;case"YXZ":this._x=d*u*c+h*f*p,this._y=h*f*c-d*u*p,this._z=h*u*p-d*f*c,this._w=h*u*c+d*f*p;break;case"ZXY":this._x=d*u*c-h*f*p,this._y=h*f*c+d*u*p,this._z=h*u*p+d*f*c,this._w=h*u*c-d*f*p;break;case"ZYX":this._x=d*u*c-h*f*p,this._y=h*f*c+d*u*p,this._z=h*u*p-d*f*c,this._w=h*u*c+d*f*p;break;case"YZX":this._x=d*u*c+h*f*p,this._y=h*f*c+d*u*p,this._z=h*u*p-d*f*c,this._w=h*u*c-d*f*p;break;case"XZY":this._x=d*u*c-h*f*p,this._y=h*f*c-d*u*p,this._z=h*u*p+d*f*c,this._w=h*u*c+d*f*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],c=e[10],d=i+o+c;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>c){let f=2*Math.sqrt(1+i-o-c);this._w=(u-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>c){let f=2*Math.sqrt(1+o-i-c);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+c-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+n*h-r*l,this._y=n*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-n*o,this._w=a*u-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dc=class Dc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),u=2*(o*e-r*n),c=2*(r*i-a*e);return this.x=e+l*h+a*c-o*u,this.y=i+l*u+o*h-r*c,this.z=n+l*c+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dc.prototype.isVector3=!0;var N=Dc,Tl=new N,vh=new ii,Nc=class Nc{constructor(t,e,i,n,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],f=i[5],p=i[8],x=n[0],g=n[3],m=n[6],M=n[1],T=n[4],b=n[7],A=n[2],w=n[5],_=n[8];return r[0]=a*x+o*M+l*A,r[3]=a*g+o*T+l*w,r[6]=a*m+o*b+l*_,r[1]=h*x+u*M+c*A,r[4]=h*g+u*T+c*w,r[7]=h*m+u*b+c*_,r[2]=d*x+f*M+p*A,r[5]=d*g+f*T+p*w,r[8]=d*m+f*b+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*l+n*r*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*a-o*h,d=o*l-u*r,f=h*r-a*l,p=e*c+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=c*x,t[1]=(n*h-u*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(u*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(t,e)),this}rotate(t){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nc.prototype.isMatrix3=!0;var Ft=Nc,Al=new Ft,yh=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let s={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(n.r=an(n.r),n.g=an(n.g),n.b=an(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(n.r=bs(n.r),n.g=bs(n.g),n.b=bs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mn?or:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ar]:{primaries:t,whitePoint:i,transfer:or,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),s}var Jt=Kd();function an(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cs,Ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=lr("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=an(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$d=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Rl(n[a].image)):r.push(Rl(n[a]))}else r=Rl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Qd=0,Cl=new N,ni=class s extends Yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=qi,n=qi,r=ei,a=fn,o=yi,l=ui,h=s.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Fr(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=mc;ni.DEFAULT_ANISOTROPY=1;var Uc=class Uc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],u=l[4],c=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(c-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(c+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(h+1)/2,b=(f+1)/2,A=(m+1)/2,w=(u+d)/4,_=(c+x)/4,S=(p+g)/4;return T>b&&T>A?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=w/i,r=_/i):b>A?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=w/n,r=S/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=_/r,n=S/r),this.set(i,n,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(c-x)*(c-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(c-x)/M,this.z=(d-u)/M,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;var ye=Uc,Fa=class extends Yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ni({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Fa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},hr=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var io=class io{constructor(t,e,i,n,r,a,o,l,h,u,c,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,u,c,d,f,p,x,g)}set(t,e,i,n,r,a,o,l,h,u,c,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new io().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*c,p=o*u,x=o*c;e[0]=l*u,e[4]=-l*c,e[8]=h,e[1]=f+p*h,e[5]=d-x*h,e[9]=-o*l,e[2]=x-d*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*c,p=h*u,x=h*c;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*c,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*c,p=h*u,x=h*c;e[0]=d-x*o,e[4]=-a*c,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*c,p=o*u,x=o*c;e[0]=l*u,e[4]=p*h-f,e[8]=d*h+x,e[1]=l*c,e[5]=x*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*h,p=o*l,x=o*h;e[0]=l*u,e[4]=x-d*c,e[8]=p*c+f,e[1]=c,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=f*c+p,e[10]=d-x*c}else if(t.order==="XZY"){let d=a*l,f=a*h,p=o*l,x=o*h;e[0]=l*u,e[4]=-c,e[8]=h*u,e[1]=d*c+x,e[5]=a*u,e[9]=f*c-p,e[2]=p*c-f,e[6]=o*u,e[10]=x*c+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,tf)}lookAt(t,e,i){let n=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),bn.crossVectors(i,pi),bn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),bn.crossVectors(i,pi)),bn.normalize(),ea.crossVectors(pi,bn),n[0]=bn.x,n[4]=ea.x,n[8]=pi.x,n[1]=bn.y,n[5]=ea.y,n[9]=pi.y,n[2]=bn.z,n[6]=ea.z,n[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],T=i[7],b=i[11],A=i[15],w=n[0],_=n[4],S=n[8],U=n[12],R=n[1],I=n[5],L=n[9],O=n[13],C=n[2],z=n[6],G=n[10],W=n[14],tt=n[3],q=n[7],Q=n[11],et=n[15];return r[0]=a*w+o*R+l*C+h*tt,r[4]=a*_+o*I+l*z+h*q,r[8]=a*S+o*L+l*G+h*Q,r[12]=a*U+o*O+l*W+h*et,r[1]=u*w+c*R+d*C+f*tt,r[5]=u*_+c*I+d*z+f*q,r[9]=u*S+c*L+d*G+f*Q,r[13]=u*U+c*O+d*W+f*et,r[2]=p*w+x*R+g*C+m*tt,r[6]=p*_+x*I+g*z+m*q,r[10]=p*S+x*L+g*G+m*Q,r[14]=p*U+x*O+g*W+m*et,r[3]=M*w+T*R+b*C+A*tt,r[7]=M*_+T*I+b*z+A*q,r[11]=M*S+T*L+b*G+A*Q,r[15]=M*U+T*O+b*W+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],M=l*f-h*d,T=o*f-h*c,b=o*d-l*c,A=a*f-h*u,w=a*d-l*u,_=a*c-o*u;return e*(x*M-g*T+m*b)-i*(p*M-g*A+m*w)+n*(p*T-x*A+m*_)-r*(p*b-x*w+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-i*(r*u-o*l)+n*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=e*o-i*a,T=e*l-n*a,b=e*h-r*a,A=i*l-n*o,w=i*h-r*o,_=n*h-r*l,S=u*x-c*p,U=u*g-d*p,R=u*m-f*p,I=c*g-d*x,L=c*m-f*x,O=d*m-f*g,C=M*O-T*L+b*I+A*R-w*U+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*O-l*L+h*I)*z,t[1]=(n*L-i*O-r*I)*z,t[2]=(x*_-g*w+m*A)*z,t[3]=(d*w-c*_-f*A)*z,t[4]=(l*R-a*O-h*U)*z,t[5]=(e*O-n*R+r*U)*z,t[6]=(g*b-p*_-m*T)*z,t[7]=(u*_-d*b+f*T)*z,t[8]=(a*L-o*R+h*S)*z,t[9]=(i*R-e*L-r*S)*z,t[10]=(p*w-x*b+m*M)*z,t[11]=(c*b-u*w-f*M)*z,t[12]=(o*U-a*I-l*S)*z,t[13]=(e*I-i*U+n*S)*z,t[14]=(x*T-p*A-g*M)*z,t[15]=(u*A-c*T+d*M)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,u*o+i,u*l-n*a,0,h*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,c=o+o,d=r*h,f=r*u,p=r*c,x=a*u,g=a*c,m=o*c,M=l*h,T=l*u,b=l*c,A=i.x,w=i.y,_=i.z;return n[0]=(1-(x+m))*A,n[1]=(f+b)*A,n[2]=(p-T)*A,n[3]=0,n[4]=(f-b)*w,n[5]=(1-(d+m))*w,n[6]=(g+M)*w,n[7]=0,n[8]=(p+T)*_,n[9]=(g-M)*_,n[10]=(1-(d+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=hs.set(n[0],n[1],n[2]).length(),o=hs.set(n[4],n[5],n[6]).length(),l=hs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Oi.copy(this);let h=1/a,u=1/o,c=1/l;return Oi.elements[0]*=h,Oi.elements[1]*=h,Oi.elements[2]*=h,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=c,Oi.elements[9]*=c,Oi.elements[10]*=c,e.setFromRotationMatrix(Oi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ai,l=!1){let h=this.elements,u=2*r/(e-t),c=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ts)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ai,l=!1){let h=this.elements,u=2/(e-t),c=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ts)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};io.prototype.isMatrix4=!0;var Ht=io,hs=new N,Oi=new Ht,jd=new N(0,0,0),tf=new N(1,1,1),bn=new N,ea=new N,pi=new N,Sh=new Ht,bh=new ii,gi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],u=n[9],c=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ef=0,wh=new N,us=new ii,tn=new Ht,ia=new N,$s=new N,nf=new N,sf=new ii,Eh=new N(1,0,0),Th=new N(0,1,0),Ah=new N(0,0,1),Rh={type:"added"},rf={type:"removed"},ds={type:"childadded",child:null},Il={type:"childremoved",child:null},te=class s extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new gi,i=new ii,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Ft}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt($s,ia,this.up):tn.lookAt(ia,$s,this.up),this.quaternion.setFromRotationMatrix(tn),n&&(tn.extractRotation(n.matrixWorld),us.setFromRotationMatrix(tn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),ds.child=t,this.dispatchEvent(ds),ds.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),c=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};te.DEFAULT_UP=new N(0,1,0);te.DEFAULT_MATRIX_AUTO_UPDATE=!0;te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=class extends te{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(af)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},na={h:0,s:0,l:0};function Pl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Jt.workingColorSpace){if(t=Yd(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Pl(a,r,t+1/3),this.g=Pl(a,r,t),this.b=Pl(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,n),this}setStyle(t,e=we){function i(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let i=Du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Jt.workingToColorSpace($e.copy(this),t),Math.round($t($e.r*255,0,255))*65536+Math.round($t($e.g*255,0,255))*256+Math.round($t($e.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace($e.copy(this),e);let i=$e.r,n=$e.g,r=$e.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(n-r)/c+(n<r?6:0);break;case n:l=(r-i)/c+2;break;case r:l=(i-n)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=we){Jt.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,n=$e.b;return t!==we?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(na);let i=El(wn.h,na.h,e),n=El(wn.s,na.s,e),r=El(wn.l,na.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new xt;xt.NAMES=Du;var ur=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zn=class extends te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new N,en=new N,Ll=new N,nn=new N,fs=new N,ps=new N,Ch=new N,Dl=new N,Nl=new N,Ul=new N,Fl=new ye,Ol=new ye,Bl=new ye,Rn=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Bi.subVectors(t,e),n.cross(Bi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Bi.subVectors(n,e),en.subVectors(i,e),Ll.subVectors(t,e);let a=Bi.dot(Bi),o=Bi.dot(en),l=Bi.dot(Ll),h=en.dot(en),u=en.dot(Ll),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let d=1/c,f=(h*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,nn.x),l.addScaledVector(a,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,i),Bl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(t,e,i,n){return Bi.subVectors(i,e),en.subVectors(t,e),Bi.cross(en).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),en.subVectors(this.a,this.b),Bi.cross(en).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;fs.subVectors(n,i),ps.subVectors(r,i),Dl.subVectors(t,i);let l=fs.dot(Dl),h=ps.dot(Dl);if(l<=0&&h<=0)return e.copy(i);Nl.subVectors(t,n);let u=fs.dot(Nl),c=ps.dot(Nl);if(u>=0&&c<=u)return e.copy(n);let d=l*c-u*h;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(fs,a);Ul.subVectors(t,r);let f=fs.dot(Ul),p=ps.dot(Ul);if(p>=0&&f<=p)return e.copy(r);let x=f*h-l*p;if(x<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(ps,o);let g=u*p-f*c;if(g<=0&&c-u>=0&&f-p>=0)return Ch.subVectors(r,n),o=(c-u)/(c-u+(f-p)),e.copy(n).addScaledVector(Ch,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),ra.subVectors(this.max,Qs),ms.subVectors(t.a,Qs),gs.subVectors(t.b,Qs),_s.subVectors(t.c,Qs),En.subVectors(gs,ms),Tn.subVectors(_s,gs),Wn.subVectors(ms,_s);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Wn.z,Wn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Wn.z,0,-Wn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Wn.y,Wn.x,0];return!zl(e,ms,gs,_s,ra)||(e=[1,0,0,0,1,0,0,0,1],!zl(e,ms,gs,_s,ra))?!1:(aa.crossVectors(En,Tn),e=[aa.x,aa.y,aa.z],zl(e,ms,gs,_s,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sn=[new N,new N,new N,new N,new N,new N,new N,new N],zi=new N,sa=new Zi,ms=new N,gs=new N,_s=new N,En=new N,Tn=new N,Wn=new N,Qs=new N,ra=new N,aa=new N,Xn=new N;function zl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Xn.fromArray(s,r);let o=n.x*Math.abs(Xn.x)+n.y*Math.abs(Xn.y)+n.z*Math.abs(Xn.z),l=t.dot(Xn),h=e.dot(Xn),u=i.dot(Xn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Ce=new N,oa=new Gt,of=0,Xe=class extends Yi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=t!==void 0?Ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jd(t,this.array)}};var dr=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fr=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},lf=new Zi,js=new N,kl=new N,ri=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(js,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(kl)),this.expandByPoint(js.copy(t.center).sub(kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cf=0,Ti=new Ht,Hl=new te,xs=new N,mi=new Zi,tr=new Zi,Oe=new N,ze=class s extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xd(t)?fr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(mi.min,tr.min),mi.expandByPoint(Oe),Oe.addVectors(mi.max,tr.max),mi.expandByPoint(Oe)):(mi.expandByPoint(tr.min),mi.expandByPoint(tr.max))}mi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Oe.fromBufferAttribute(o,h),l&&(xs.fromBufferAttribute(t,h),Oe.add(xs)),n=Math.max(n,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new N,l[U]=new N;let u=new N,c=new N,d=new N,f=new Gt,p=new Gt,x=new Gt,g=new N,m=new N;function M(U,R,I){h[U]=h[R]=h[I]=1,u.fromBufferAttribute(i,U),c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),c.sub(u),d.sub(u),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(c).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(L),o[U].add(g),o[R].add(g),o[I].add(g),l[U].add(m),l[R].add(m),l[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,R=T.length;U<R;++U){let I=T[U],L=I.start,O=I.count;for(let C=L,z=L+O;C<z;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new N,A=new N,w=new N,_=new N;function S(U){w.fromBufferAttribute(n,U),_.copy(w);let R=o[U];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),A.crossVectors(_,R);let L=A.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,L)}for(let U=0,R=i.count;U<R;++U)h[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new N,r=new N,a=new N,o=new N,l=new N,h=new N,u=new N,c=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),c.subVectors(n,r),u.cross(c),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),c.subVectors(n,r),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=h[f++]}return new Xe(d,u,c)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){let d=h[u],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){let f=h[c];u.push(f.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let u=n[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],c=r[h];for(let d=0,f=c.length;d<f;d++)u.push(c[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new N,hf=new N,uf=new Ft,ki=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Gl.subVectors(i,e).cross(hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||uf.getNormalMatrix(t),n=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},df=0,ln=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Un,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var rn=new N,Vl=new N,la=new N,ca=new N,Ps=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Vl.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(la),o=ca.dot(this.direction),l=-ca.dot(la),h=ca.lengthSq(),u=Math.abs(1-a*a),c,d,f,p;if(u>0)if(c=a*l-o,d=a*o-l,p=r*u,c>=0)if(d>=-p)if(d<=p){let x=1/u;c*=x,d*=x,f=c*(c+a*d+2*o)+d*(a*c+d+2*l)+h}else d=r,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;else d=-r,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;else d<=-p?(c=Math.max(0,-(-a*r+o)),d=c>0?-r:Math.min(Math.max(-r,-l),r),f=-c*c+d*(d+2*l)+h):d<=p?(c=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(c=Math.max(0,-(a*r+o)),d=c>0?r:Math.min(Math.max(-r,-l),r),f=-c*c+d*(d+2*l)+h);else d=a>0?-r:r,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(Vl).addScaledVector(la,d),f}intersectSphere(t,e){if(t.radius<0)return null;rn.subVectors(t.center,this.origin);let i=rn.dot(this.direction),n=rn.dot(rn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),c>=0?(o=(t.min.z-d.z)*c,l=(t.max.z-d.z)*c):(o=(t.max.z-d.z)*c,l=(t.min.z-d.z)*c),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,M=i.y-a.y,T=i.z-a.z,b=Math.abs(l),A=Math.abs(h),w=Math.abs(u),_,S,U,R,I,L,O,C,z,G,W,tt;if(b>=A&&b>=w?(U=l,L=c,z=p,tt=m,l>=0?(_=h,S=u,R=d,I=f,O=x,C=g,G=M,W=T):(_=u,S=h,R=f,I=d,O=g,C=x,G=T,W=M)):A>=w?(U=h,L=d,z=x,tt=M,h>=0?(_=u,S=l,R=f,I=c,O=g,C=p,G=T,W=m):(_=l,S=u,R=c,I=f,O=p,C=g,G=m,W=T)):(U=u,L=f,z=g,tt=T,u>=0?(_=l,S=h,R=c,I=d,O=p,C=x,G=m,W=M):(_=h,S=l,R=d,I=c,O=x,C=p,G=M,W=m)),U===0)return null;let q=_/U,Q=S/U,et=1/U,yt=R-q*L,Nt=I-Q*L,K=O-q*z,mt=C-Q*z,St=G-q*tt,It=W-Q*tt,gt=St*mt-It*K,kt=yt*It-Nt*St,Ae=K*Nt-mt*yt;if(n){if(gt<0||kt<0||Ae<0)return null}else if((gt<0||kt<0||Ae<0)&&(gt>0||kt>0||Ae>0))return null;let Dt=gt+kt+Ae;if(Dt===0)return null;let re=et*(gt*L+kt*z+Ae*tt);return(Dt>0?re<0:re>0)?null:this.at(re/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ih=new Ht,qn=new Ps,ha=new ri,Ph=new N,ua=new N,da=new N,fa=new N,Wl=new N,pa=new N,Lh=new N,ma=new N,oe=class extends te{constructor(t=new ze,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){pa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],c=r[l];u!==0&&(Wl.fromBufferAttribute(c,t),a?pa.addScaledVector(Wl,u):pa.addScaledVector(Wl.sub(e),u))}e.add(pa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),qn.copy(t.ray).recast(t.near),!(ha.containsPoint(qn.origin)===!1&&(qn.intersectSphere(ha,Ph)===null||qn.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),qn.copy(t.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=M,A=T;b<A;b+=3){let w=o.getX(b),_=o.getX(b+1),S=o.getX(b+2);n=ga(this,m,t,i,h,u,c,w,_,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);n=ga(this,a,t,i,h,u,c,M,T,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=M,A=T;b<A;b+=3){let w=b,_=b+1,S=b+2;n=ga(this,m,t,i,h,u,c,w,_,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=g,T=g+1,b=g+2;n=ga(this,a,t,i,h,u,c,M,T,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function ff(s,t,e,i,n,r,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Nn,o),l===null)return null;ma.copy(o),ma.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(ma);return h<e.near||h>e.far?null:{distance:h,point:ma.clone(),object:s}}function ga(s,t,e,i,n,r,a,o,l,h){s.getVertexPosition(o,ua),s.getVertexPosition(l,da),s.getVertexPosition(h,fa);let u=ff(s,t,e,i,ua,da,fa,Lh);if(u){let c=new N;Rn.getBarycoord(Lh,ua,da,fa,c),n&&(u.uv=Rn.getInterpolatedAttribute(n,o,l,h,c,new Gt)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,o,l,h,c,new Gt)),a&&(u.normal=Rn.getInterpolatedAttribute(a,o,l,h,c,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new N,materialIndex:0};Rn.getNormal(ua,da,fa,d.normal),u.face=d,u.barycoord=c}return u}var pr=class extends ni{constructor(t=null,e=1,i=1,n,r,a,o,l,h=Be,u=Be,c,d){super(null,a,o,l,h,u,n,r,c,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends Xe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new Ht,Dh=new Ht,_a=[],Nh=new Zi,pf=new Ht,er=new oe,ir=new ri,ke=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,pf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),Nh.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),ir.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,vs),Dh.multiplyMatrices(i,vs),er.matrixWorld=Dh,er.raycast(t,_a);for(let a=0,o=_a.length;a<o;a++){let l=_a[a];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(n*this.count),n,this.count,lo,Pi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yn=new ri,mf=new Gt(.5,.5),xa=new N,Cn=class{constructor(t=new ki,e=new ki,i=new ki,n=new ki,r=new ki,a=new ki){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],M=r[12],T=r[13],b=r[14],A=r[15];if(n[0].setComponents(h-a,f-u,m-p,A-M).normalize(),n[1].setComponents(h+a,f+u,m+p,A+M).normalize(),n[2].setComponents(h+o,f+c,m+x,A+T).normalize(),n[3].setComponents(h-o,f-c,m-x,A-T).normalize(),i)n[4].setComponents(l,d,g,b).normalize(),n[5].setComponents(h-l,f-d,m-g,A-b).normalize();else if(n[4].setComponents(h-l,f-d,m-g,A-b).normalize(),e===Ai)n[5].setComponents(h+l,f+d,m+g,A+b).normalize();else if(e===Ts)n[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){Yn.center.set(0,0,0);let e=mf.distanceTo(t.center);return Yn.radius=.7071067811865476+e,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(xa.x=n.normal.x>0?t.max.x:t.min.x,xa.y=n.normal.y>0?t.max.y:t.min.y,xa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uh=new Ht,Ba=class s{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Cn),i[n].setFromProjectionMatrix(Uh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Cn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ds=class extends ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},za=new N,ka=new N,Fh=new Ht,nr=new Ps,va=new ri,Xl=new N,Oh=new N,Ha=class extends te{constructor(t=new ze,e=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)za.fromBufferAttribute(e,n-1),ka.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=za.distanceTo(ka);t.setAttribute("lineDistance",new ne(i,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(n),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;Fh.copy(n).invert(),nr.copy(t.ray).applyMatrix4(Fh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=h){let m=u.getX(x),M=u.getX(x+1),T=ya(this,t,nr,l,m,M,x);T&&e.push(T)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=ya(this,t,nr,l,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=h){let m=ya(this,t,nr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=ya(this,t,nr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ya(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(za.fromBufferAttribute(o,n),ka.fromBufferAttribute(o,r),e.distanceSqToSegment(za,ka,Xl,Oh)>i)return;Xl.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Xl);if(!(h<t.near||h>t.far))return{distance:h,point:Oh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Bh=new N,zh=new N,mr=class extends Ha{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Bh.fromBufferAttribute(e,n),zh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Bh.distanceTo(zh);t.setAttribute("lineDistance",new ne(i,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gr=class extends ni{constructor(t=[],e=ts,i,n,r,a,o,l,h,u){super(t,e,i,n,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends ni{constructor(t,e,i,n,r,a,o,l,h){super(t,e,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cn=class extends ni{constructor(t,e,i=Hi,n,r,a,o=Be,l=Be,h,u=on,c=1){if(u!==on&&u!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:c};super(d,n,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends cn{constructor(t,e=Hi,i=ts,n,r,a=Be,o=Be,l,h=on){let u={width:t,height:t,depth:1},c=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},be=class s extends ze{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(c,2));function p(x,g,m,M,T,b,A,w,_,S,U){let R=b/_,I=A/S,L=b/2,O=A/2,C=w/2,z=_+1,G=S+1,W=0,tt=0,q=new N;for(let Q=0;Q<G;Q++){let et=Q*I-O;for(let yt=0;yt<z;yt++){let Nt=yt*R-L;q[x]=Nt*M,q[g]=et*T,q[m]=C,h.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=w>0?1:-1,u.push(q.x,q.y,q.z),c.push(yt/_),c.push(1-Q/S),W+=1}}for(let Q=0;Q<S;Q++)for(let et=0;et<_;et++){let yt=d+et+z*Q,Nt=d+et+z*(Q+1),K=d+(et+1)+z*(Q+1),mt=d+(et+1)+z*Q;l.push(yt,Nt,mt),l.push(Nt,K,mt),tt+=6}o.addGroup(f,tt,U),f+=tt,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vr=class s extends ze{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new N,u=new Gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,d=3;c<=e;c++,d+=3){let f=i+c/e*n;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let c=1;c<=e;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class s extends ze{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let u=[],c=[],d=[],f=[],p=0,x=[],g=i/2,m=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function M(){let b=new N,A=new N,w=0,_=(e-t)/i;for(let S=0;S<=r;S++){let U=[],R=S/r,I=R*(e-t)+t;for(let L=0;L<=n;L++){let O=L/n,C=O*l+o,z=Math.sin(C),G=Math.cos(C);A.x=I*z,A.y=-R*i+g,A.z=I*G,c.push(A.x,A.y,A.z),b.set(z,_,G).normalize(),d.push(b.x,b.y,b.z),f.push(O,1-R),U.push(p++)}x.push(U)}for(let S=0;S<n;S++)for(let U=0;U<r;U++){let R=x[U][S],I=x[U+1][S],L=x[U+1][S+1],O=x[U][S+1];(t>0||U!==0)&&(u.push(R,I,O),w+=3),(e>0||U!==r-1)&&(u.push(I,L,O),w+=3)}h.addGroup(m,w,0),m+=w}function T(b){let A=p,w=new Gt,_=new N,S=0,U=b===!0?t:e,R=b===!0?1:-1;for(let L=1;L<=n;L++)c.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let I=p;for(let L=0;L<=n;L++){let C=L/n*l+o,z=Math.cos(C),G=Math.sin(C);_.x=U*G,_.y=g*R,_.z=U*z,c.push(_.x,_.y,_.z),d.push(0,R,0),w.x=z*.5+.5,w.y=G*.5*R+.5,f.push(w.x,w.y),p++}for(let L=0;L<n;L++){let O=A+L,C=I+L;b===!0?u.push(C,C+1,O):u.push(C+1,C,O),S+=3}h.addGroup(m,S,b===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ri=class s extends ze{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,u=l+1,c=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let M=m*d-a;for(let T=0;T<h;T++){let b=T*c-r;p.push(b,-M,0),x.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let T=M+h*m,b=M+h*(m+1),A=M+1+h*(m+1),w=M+1+h*m;f.push(T,b,w),f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},yr=class s extends ze{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],h=[],u=[],c=t,d=(e-t)/n,f=new N,p=new Gt;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=c*Math.cos(m),f.y=c*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}c+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let M=m+g,T=M,b=M+i+1,A=M+i+2,w=M+1;o.push(T,b,w),o.push(b,A,w)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var un=class s extends ze{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,u=[],c=new N,d=new N,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let M=[],T=m/i,b=a+T*o,A=t*Math.cos(b),w=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let U=S/e,R=n+U*r;c.x=-w*Math.cos(R),c.y=A,c.z=w*Math.sin(R),p.push(c.x,c.y,c.z),d.copy(c).normalize(),x.push(d.x,d.y,d.z),g.push(U+_,1-T),M.push(h++)}u.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let T=u[m][M+1],b=u[m][M],A=u[m+1][M],w=u[m+1][M+1];(m!==0||a>0)&&f.push(T,b,w),(m!==i-1||l<Math.PI)&&f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class s extends ze{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],h=[],u=[],c=[],d=new N,f=new N,p=new N;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let M=m/n*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),h.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),c.push(m/n),c.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,M=(n+1)*(x-1)+g-1,T=(n+1)*(x-1)+g,b=(n+1)*x+g;l.push(m,M,b),l.push(M,T,b)}this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function is(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(kh(n))n.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(kh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let i=is(s[e]);for(let n in i)t[n]=i[n]}return t}function kh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Nu={clone:is,merge:Qe},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends Ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Va=class extends ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ma(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var In=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends In{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,o=2*e-i;break;case Kl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:a=t,l=2*i-e;break;case Kl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*x+.5*p,b=f*g-f*x;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+M*a[h+A]+T*a[l+A]+b*a[c+A];return r}},qa=class extends In{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(i-e)/(n-e),c=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*c+a[l+d]*u;return r}},Ya=class extends In{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends In{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(i-e)/(n-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*x+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[h+p],g=a[l+p],m=f*d+p*2,M=c[m],T=c[m+1],b=t*d+p*2,A=u[b],w=u[b+1],_=yf(i,e,M,A,n);r[p]=Uu(_,x,T,w,g)}return r}};function Uu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function vf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function yf(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Uu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=vf(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ma(t.settings)&&(i.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case Yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ma(this.settings)&&(Hh(this.settings.inTangents,t),Hh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ma(this.settings)&&(Gh(this.settings.inTangents,t),Gh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&qd(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){Ut("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(n)l=!0;else{let c=o*i,d=c-i,f=c+i;for(let p=0;p!==i;++p){let x=e[c+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let c=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[c+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ma(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Hh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Gh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Na;var Pn=class extends xi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=rr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}};Ja.prototype.ValueTypeName="color";var Ka=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}};Ka.prototype.ValueTypeName="number";var $a=class extends In{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let u=h+o;h!==u;h+=4)ii.slerpFlat(r,0,a,h-o,a,h,l);return r}},Mr=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends xi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=rr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}};Qa.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,d=h.length;c<d;c+=2){let f=h[c],p=h[c+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new ja,to=class{constructor(t){this.manager=t!==void 0?t:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dn=class extends te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sr=class extends Dn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ql=new Ht,Vh=new N,Wh=new N,Ns=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cn,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,h=n?n.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new N,ba=new ii,Xi=new N,br=class extends te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,ba,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Sa,ba,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},An=new N,Xh=new Gt,qh=new Gt,We=class extends br{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,Xh,qh),e.subVectors(qh,Xh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$l=class extends Ns{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=cr*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},wr=class extends Dn{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(te.DEFAULT_UP),this.updateMatrix(),this.target=new te,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $l}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ql=class extends Ns{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0}},dn=class extends Dn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Kn=class extends br{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jl=class extends Ns{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Dn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(te.DEFAULT_UP),this.updateMatrix(),this.target=new te,this.shadow=new jl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Er=class extends Dn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ms=-90,Ss=1,Fs=class extends te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new We(Ms,Ss,t,e);n.layers=this.layers,this.add(n);let r=new We(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new We(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new We(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let l=new We(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let h=new We(Ms,Ss,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,c=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(c,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},eo=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Tr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Mf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Mf(){this._document.hidden===!1&&this.reset()}var Cc="\\[\\]\\.:\\/",Sf=new RegExp("["+Cc+"]","g"),Ic="[^"+Cc+"]",bf="[^"+Cc.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",Ic),Ef=/(WCOD+)?/.source.replace("WCOD",bf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Rf=new RegExp("^"+wf+Ef+Tf+Af+"$"),Cf=["material","materials","bones","map"],tc=class{constructor(t,e,i){let n=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(t){let e=Rf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Cf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=tc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gx=new Float32Array(1);var Yh=new Ht,Ar=class{constructor(t,e,i=0,n=1/0){this.ray=new Ps(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,i=[]){return ec(t,this,i,e),i.sort(Zh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)ec(t[n],this,i,e);return i.sort(Zh),i}};function Zh(s,t){return s.distance-t.distance}function ec(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)ec(r[a],t,e,!0)}}var Fc=class Fc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Fc.prototype.isMatrix2=!0;var ic=Fc;function Pc(s,t,e,i){let n=If(i);switch(e){case yc:return s*t;case lo:return s*t/n.components*n.byteLength;case co:return s*t/n.components*n.byteLength;case Fn:return s*t*2/n.components*n.byteLength;case ho:return s*t*2/n.components*n.byteLength;case Mc:return s*t*3/n.components*n.byteLength;case yi:return s*t*4/n.components*n.byteLength;case uo:return s*t*4/n.components*n.byteLength;case Ir:case Pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:case go:return Math.max(s,16)*Math.max(t,8)/4;case fo:case mo:return Math.max(s,8)*Math.max(t,8)/2;case _o:case xo:case yo:case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vo:case Nr:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Po:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Bo:case zo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ko:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ur:case Go:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function If(s){switch(s){case ui:case gc:return{byteLength:1,components:1};case ks:case _c:case vi:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Hi:case ro:case Pi:return{byteLength:4,components:1};case xc:case vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bf(s){let t=new WeakMap;function e(o,l){let h=o.array,u=o.usage,c=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,u),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function i(o,l,h){let u=l.array,c=l.updateRanges;if(s.bindBuffer(h,o),c.length===0)s.bufferSubData(h,0,u);else{c.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<c.length;f++){let p=c[d],x=c[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,c[d]=x)}c.length=d+1;for(let f=0,p=c.length;f<p;f++){let x=c[f];s.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:r,update:a}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Op=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform float backgroundBlurriness;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,u0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,_0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:zf,alphahash_pars_fragment:kf,alphamap_fragment:Hf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:qf,batching_pars_vertex:Yf,batching_vertex:Zf,begin_vertex:Jf,beginnormal_vertex:Kf,bsdfs:$f,iridescence_fragment:Qf,bumpmap_pars_fragment:jf,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:ip,clipping_planes_vertex:np,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:up,emissivemap_fragment:dp,emissivemap_pars_fragment:fp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:_p,envmap_pars_fragment:xp,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Ip,envmap_vertex:yp,fog_vertex:Mp,fog_pars_vertex:Sp,fog_fragment:bp,fog_pars_fragment:wp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Np,lights_physical_fragment:Up,lights_physical_pars_fragment:Fp,lights_fragment_begin:Op,lights_fragment_maps:Bp,lights_fragment_end:zp,lightprobes_pars_fragment:kp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:Zp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:$p,morphcolor_vertex:Qp,morphnormal_vertex:jp,morphtarget_pars_vertex:tm,morphtarget_vertex:em,normal_fragment_begin:im,normal_fragment_maps:nm,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:_m,roughnessmap_fragment:xm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:Mm,shadowmap_vertex:Sm,shadowmask_pars_fragment:bm,skinbase_vertex:wm,skinning_pars_vertex:Em,skinning_vertex:Tm,skinnormal_vertex:Am,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Im,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Nm,uv_pars_vertex:Um,uv_vertex:Fm,worldpos_vertex:Om,background_vert:Bm,background_frag:zm,backgroundCube_vert:km,backgroundCube_frag:Hm,cube_vert:Gm,cube_frag:Vm,depth_vert:Wm,depth_frag:Xm,distance_vert:qm,distance_frag:Ym,equirect_vert:Zm,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:$m,meshbasic_vert:Qm,meshbasic_frag:jm,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:i0,meshmatcap_frag:n0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:d0,points_frag:f0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:_0},pt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},$i={basic:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Qe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Qe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Qe([pt.points,pt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Qe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Qe([pt.common,pt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Qe([pt.sprite,pt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Qe([pt.common,pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Qe([pt.lights,pt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};$i.physical={uniforms:Qe([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Wo={r:0,b:0,g:0},x0=new Ht,rd=new Ft;rd.set(-1,0,0,0,1,0,0,0,1);function v0(s,t,e,i,n,r){let a=new xt(0),o=n===!0?0:1,l,h,u=null,c=0,d=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let b=M.backgroundBlurriness>0;T=t.get(T,b)}return T}function p(M){let T=!1,b=f(M);b===null?g(a,o):b&&b.isColor&&(g(b,1),T=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(M,T){let b=f(T);b&&b.isCubeTexture?(h===void 0&&(h=new oe(new be(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:is($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(rd),h.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ie,(u!==b||c!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,c=b.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new oe(new Ri(2,2),new Ci({name:"BackgroundMaterial",uniforms:is($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||c!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,c=b.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,T){M.getRGB(Wo,Rc(s)),e.buffers.color.setClear(Wo.r,Wo.g,Wo.b,T,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:p,addToRenderList:x,dispose:m}}function y0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(I,L,O,C,z){let G=!1,W=c(I,C,O,L);r!==W&&(r=W,h(r.object)),G=f(I,C,O,z),G&&p(I,C,O,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(I,L,O,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function h(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function c(I,L,O,C){let z=C.wireframe===!0,G=i[L.id];G===void 0&&(G={},i[L.id]=G);let W=I.isInstancedMesh===!0?I.id:0,tt=G[W];tt===void 0&&(tt={},G[W]=tt);let q=tt[O.id];q===void 0&&(q={},tt[O.id]=q);let Q=q[z];return Q===void 0&&(Q=d(l()),q[z]=Q),Q}function d(I){let L=[],O=[],C=[];for(let z=0;z<e;z++)L[z]=0,O[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,L,O,C){let z=r.attributes,G=L.attributes,W=0,tt=O.getAttributes();for(let q in tt)if(tt[q].location>=0){let et=z[q],yt=G[q];if(yt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),et===void 0||et.attribute!==yt||yt&&et.data!==yt.data)return!0;W++}return r.attributesNum!==W||r.index!==C}function p(I,L,O,C){let z={},G=L.attributes,W=0,tt=O.getAttributes();for(let q in tt)if(tt[q].location>=0){let et=G[q];et===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let yt={};yt.attribute=et,et&&et.data&&(yt.data=et.data),z[q]=yt,W++}r.attributes=z,r.attributesNum=W,r.index=C}function x(){let I=r.newAttributes;for(let L=0,O=I.length;L<O;L++)I[L]=0}function g(I){m(I,0)}function m(I,L){let O=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;O[I]=1,C[I]===0&&(s.enableVertexAttribArray(I),C[I]=1),z[I]!==L&&(s.vertexAttribDivisor(I,L),z[I]=L)}function M(){let I=r.newAttributes,L=r.enabledAttributes;for(let O=0,C=L.length;O<C;O++)L[O]!==I[O]&&(s.disableVertexAttribArray(O),L[O]=0)}function T(I,L,O,C,z,G,W){W===!0?s.vertexAttribIPointer(I,L,O,z,G):s.vertexAttribPointer(I,L,O,C,z,G)}function b(I,L,O,C){x();let z=C.attributes,G=O.getAttributes(),W=L.defaultAttributeValues;for(let tt in G){let q=G[tt];if(q.location>=0){let Q=z[tt];if(Q===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let et=Q.normalized,yt=Q.itemSize,Nt=t.get(Q);if(Nt===void 0)continue;let K=Nt.buffer,mt=Nt.type,St=Nt.bytesPerElement,It=mt===s.INT||mt===s.UNSIGNED_INT||Q.gpuType===ro;if(Q.isInterleavedBufferAttribute){let gt=Q.data,kt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Ae=Q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Dt=0;Dt<q.locationSize;Dt++)m(q.location+Dt,gt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)g(q.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Dt=0;Dt<q.locationSize;Dt++)T(q.location+Dt,yt/q.locationSize,mt,et,kt*St,(Ae+yt/q.locationSize*Dt)*St,It)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)m(q.location+gt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let gt=0;gt<q.locationSize;gt++)T(q.location+gt,yt/q.locationSize,mt,et,yt*St,yt/q.locationSize*gt*St,It)}}else if(W!==void 0){let et=W[tt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(q.location,et);break;case 3:s.vertexAttrib3fv(q.location,et);break;case 4:s.vertexAttrib4fv(q.location,et);break;default:s.vertexAttrib1fv(q.location,et)}}}}M()}function A(){U();for(let I in i){let L=i[I];for(let O in L){let C=L[O];for(let z in C){let G=C[z];for(let W in G)u(G[W].object),delete G[W];delete C[z]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let O in L){let C=L[O];for(let z in C){let G=C[z];for(let W in G)u(G[W].object),delete G[W];delete C[z]}}delete i[I.id]}function _(I){for(let L in i){let O=i[L];for(let C in O){let z=O[C];if(z[I.id]===void 0)continue;let G=z[I.id];for(let W in G)u(G[W].object),delete G[W];delete z[I.id]}}}function S(I){for(let L in i){let O=i[L],C=I.isInstancedMesh===!0?I.id:0,z=O[C];if(z!==void 0){for(let G in z){let W=z[G];for(let tt in W)u(W[tt].object),delete W[tt];delete z[G]}delete O[C],Object.keys(O).length===0&&delete i[L]}}}function U(){R(),a=!0,r!==n&&(r=n,h(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function M0(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let f=0;f<u;f++)d+=h[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==yi&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ui&&_!==Pi&&!S&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Lt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:w}}function b0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new ki,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let f=c.length!==0||d||i!==0||n;return n=d,i=c.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){e=u(c,d,0)},this.setState=function(c,d,f){let p=c.clippingPlanes,x=c.clipIntersection,g=c.clipShadows,m=s.get(c);if(!n||p===null||p.length===0||r&&!g)r?u(null):h();else{let M=r?0:i,T=M*4,b=m.clippingState||null;l.value=b,b=u(p,d,T,f);for(let A=0;A!==T;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(c,d,f,p){let x=c!==null?c.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=f;T!==x;++T,b+=4)a.copy(c[T]).applyMatrix4(M,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var zr=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new gr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new be(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Qn});r.uniforms.tEquirect.value=e;let a=new oe(n,r),o=e.minFilter;return e.minFilter===fn&&(e.minFilter=ei),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ou=256,w0=3,E0=20,ad=256,od=16,T0=3,A0=new N,R0=new xt,Gs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new oe(new be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=A0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(R0));let g=new Fs(i,n,u);return g.position.copy(o),g.update(l,t),l.autoClear=c,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ou,Lu(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Bs?this._setSize(t.image.length===0?Ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bu(t,!1,!1),i=Math.log2(t)-w0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C0(),this._integrationMaterial=I0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-T0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Bu(s,t,e){return new zr(s,{minFilter:fn,generateMipmaps:t,type:vi,colorSpace:ar,depthBuffer:e})}function kr(s,t,e){return new Ci({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:ai,blending:Qn,depthTest:!1,depthWrite:!1})}function C0(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function I0(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function P0(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E0}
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
	`)}function zu(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ku(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===zs||f===no)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new zr(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",h),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===zs||f===no,x=f===ts||f===Bs;if(p||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Gs(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new Gs(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===zs?d.mapping=ts:f===no&&(d.mapping=Bs),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:c}}function D0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&sr("WebGLRenderer: "+i+" extension not supported."),n}}}function N0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function c(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=x!==null?x.array.length:g.array.length/3-1,T=g.count>=65535?fr:dr,b=new T(Math.ceil(M/3)*6,1),A=b.array;if(x!==null){let _=x.array;m=x.version;for(let S=0,U=0;S<M;S+=3){let R=_[S+0],I=_[S+1],L=_[S+2];A[U++]=R,A[U++]=I,A[U++]=I,A[U++]=L,A[U++]=L,A[U++]=R}}else{m=g.version;for(let _=0,S=0;_<M;_+=3){let U=_+0,R=_+1,I=_+2;A[S++]=U,A[S++]=R,A[S++]=R,A[S++]=I,A[S++]=I,A[S++]=U}}b.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&c(p)}else c(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:h,update:u,getWireframeAttribute:d,dispose:f}}function U0(s,t,e){let i;function n(c){i=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,d){s.drawElements(i,d,r,c*a),e.update(d,i,1)}function h(c,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,c*a,f),e.update(d,i,f))}function u(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,c,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function F0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function O0(s,t,e){let i=new WeakMap,n=new ye;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==c){let U=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let b=o.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*A*4*c),_=new hr(w,b,A,c);_.type=Pi,_.needsUpdate=!0;let S=T*4;for(let R=0;R<c;R++){let I=g[R],L=m[R],O=M[R],C=b*A*4*R;for(let z=0;z<I.count;z++){let G=z*S;f===!0&&(n.fromBufferAttribute(I,z),w[C+G+0]=n.x,w[C+G+1]=n.y,w[C+G+2]=n.z,w[C+G+3]=0),p===!0&&(n.fromBufferAttribute(L,z),w[C+G+4]=n.x,w[C+G+5]=n.y,w[C+G+6]=n.z,w[C+G+7]=0),x===!0&&(n.fromBufferAttribute(O,z),w[C+G+8]=n.x,w[C+G+9]=n.y,w[C+G+10]=n.z,w[C+G+11]=O.itemSize===4?n.w:1)}}d={count:c,texture:_,size:new Gt(b,A)},i.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function B0(s,t,e,i,n){let r=new WeakMap;function a(h){let u=n.render.frame,c=h.geometry,d=t.get(h,c);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var z0={[cc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[Rr]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function k0(s,t,e,i,n,r){let a=new si(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new ze;u.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ne([0,2,0,0,2,0],2));let c=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(u,c),f=new Kn(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,M=null,T=[],b=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let _=0;_<T.length;_++){let S=T[_];S.setSize&&S.setSize(A,w)}},this.setEffects=function(A){T=A,b=T.length>0&&T[0].isRenderPass===!0;let w=a.width,_=a.height;T.length>0&&o===null&&(o=new si(w,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new si(w,_,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&T.some(U=>U.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&h===null&&(h=new cn(w,_),r===!0&&(h.format=pn,h.type=es)),a.dispose(),a.depthTexture=S?h:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let U=0;U<T.length;U++){let R=T[U];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(h)}},this.begin=function(A,w){if(g||A.toneMapping===Ii&&T.length===0)return!1;if(M=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return b===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Ii,!0},this.hasRenderPass=function(){return b},this.end=function(A,w){A.toneMapping=m,g=!0;let _=a,S=o;for(let U=0;U<T.length;U++){let R=T[U];R.enabled!==!1&&(R.render(A,S,_,w),R.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,c.defines={},Jt.getTransfer(p)===ie&&(c.defines.SRGB_TRANSFER="");let U=z0[x];U&&(c.defines[U]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}var ld=new ni,cd=new cn(1,1),hd=new _r(1),ud=new hr,dd=new Oa,fd=new gr,Hu=[],Gu=[],Vu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function Vs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Hu[n];if(r===void 0&&(r=new Float32Array(n),Hu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Yo(s,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function H0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function W0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function X0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Xu.set(i),s.uniformMatrix2fv(this.addr,!1,Xu),De(e,i)}}function q0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Wu.set(i),s.uniformMatrix3fv(this.addr,!1,Wu),De(e,i)}}function Y0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Vu.set(i),s.uniformMatrix4fv(this.addr,!1,Vu),De(e,i)}}function Z0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function J0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function K0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function Q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function Zo(s){return s.version===0&&(s.compareFunction=wc,s.needsUpdate=!0),s}function ig(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Zo(cd):r=ld,e.setTexture2D(t||r,n)}function ng(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||dd,n)}function sg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Zo(hd):r=fd,e.setTextureCube(t||r,n)}function rg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ud,n)}function ag(s){switch(s){case 5126:return H0;case 35664:return G0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return $0;case 5125:return Q0;case 36294:return j0;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(s,t){s.uniform1fv(this.addr,t)}function lg(s,t){let e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function cg(s,t){let e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function hg(s,t){let e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function ug(s,t){let e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dg(s,t){let e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fg(s,t){let e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pg(s,t){s.uniform1iv(this.addr,t)}function mg(s,t){s.uniform2iv(this.addr,t)}function gg(s,t){s.uniform3iv(this.addr,t)}function _g(s,t){s.uniform4iv(this.addr,t)}function xg(s,t){s.uniform1uiv(this.addr,t)}function vg(s,t){s.uniform2uiv(this.addr,t)}function yg(s,t){s.uniform3uiv(this.addr,t)}function Mg(s,t){s.uniform4uiv(this.addr,t)}function Sg(s,t,e){let i=this.cache,n=t.length,r=Yo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Zo(cd):a=ld;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function bg(s,t,e){let i=this.cache,n=t.length,r=Yo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||dd,r[a])}function wg(s,t,e){let i=this.cache,n=t.length,r=Yo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Zo(hd):a=fd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Eg(s,t,e){let i=this.cache,n=t.length,r=Yo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ud,r[a])}function Tg(s){switch(s){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}var zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function qu(s,t){s.seq.push(t),s.map[t.id]=t}function Ag(s,t,e){let i=s.name,n=i.length;for(Oc.lastIndex=0;;){let r=Oc.exec(i),a=Oc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){qu(e,h===void 0?new zc(o,s,t):new kc(o,s,t));break}else{let c=e.map[o];c===void 0&&(c=new Hc(o),qu(e,c)),e=c}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ag(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Yu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Rg=37297,Cg=0;function Ig(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Zu=new Ft;function Pg(s){Jt._getMatrix(Zu,Jt.workingColorSpace,s);let t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case or:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ju(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ig(s.getShaderSource(t),o)}else return r}function Lg(s,t){let e=Pg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[cc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[Rr]:"ACESFilmic",[fc]:"AgX",[pc]:"Neutral",[dc]:"Custom"};function Ng(s,t){let e=Dg[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xo=new N;function Ug(){Jt.getLuminanceCoefficients(Xo);let s=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Og(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Br(s){return s!==""}function Ku(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $u(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(s){return s.replace(zg,kg)}function kg(s,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gc(e)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(s){return s.replace(Hg,Gg)}function Gg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ju(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vg={[$n]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Wg(s){return Vg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Bs]:"ENVMAP_MODE_REFRACTION"};function qg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yg={[lc]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function Zg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[s.combine]||"ENVMAP_BLENDING_NONE"}function Jg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=qg(e),c=Zg(e),d=Fg(e),f=Og(r),p=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Br).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Br).join(`
`),g.length>0&&(g+=`
`)):(x=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),g=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=Gc(a),a=Ku(a,e),a=$u(a,e),o=Gc(o),o=Ku(o,e),o=$u(o,e),a=Qu(a),o=Qu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+x+a,T=m+g+o,b=Yu(n,n.VERTEX_SHADER,M),A=Yu(n,n.FRAGMENT_SHADER,T);n.attachShader(p,b),n.attachShader(p,A),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(b)||"",O=n.getShaderInfoLog(A)||"",C=I.trim(),z=L.trim(),G=O.trim(),W=!0,tt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,b,A);else{let q=Ju(n,b,"vertex"),Q=Ju(n,A,"fragment");Ut("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+q+`
`+Q)}else C!==""?Lt("WebGLProgram: Program Info Log:",C):(z===""||G==="")&&(tt=!1);tt&&(R.diagnostics={runnable:W,programLog:C,vertexShader:{log:z,prefix:x},fragmentShader:{log:G,prefix:g}})}n.deleteShader(b),n.deleteShader(A),_=new Hs(n,p),S=Bg(n,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=n.getProgramParameter(p,Rg)),U},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}var Kg=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wc(t),e.set(t,i)),i}},Wc=class{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}};function $g(s){return s===Fn||s===Nr||s===Ur}function Qg(s,t,e,i,n,r){let a=new Cs,o=new Vc,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,U,R,I,L){let O=R.fog,C=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||z,G),tt=d[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&Lt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=Q!==void 0?Q.length:0,yt=0;C.morphAttributes.position!==void 0&&(yt=1),C.morphAttributes.normal!==void 0&&(yt=2),C.morphAttributes.color!==void 0&&(yt=3);let Nt,K,mt,St;if(tt){let ft=$i[tt];Nt=ft.vertexShader,K=ft.fragmentShader}else{Nt=_.vertexShader,K=_.fragmentShader;let ft=o.getVertexShaderStage(_),ae=o.getFragmentShaderStage(_);o.update(_,ft,ae),mt=ft.id,St=ae.id}let It=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),kt=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,Dt=!!_.map,re=!!_.matcap,le=!!W,qt=le&&W.isPMREMTexture===!0,Ge=!!_.aoMap,Ie=!!_.lightMap,li=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Wi=!!_.displacementMap,Ne=!!_.emissiveMap,Si=!!_.metalnessMap,bi=!!_.roughnessMap,wi=_.anisotropy>0,F=_.clearcoat>0,Ei=_.diffuseRoughness>0,xe=_.dispersion>0,ve=_.retroreflectivity>0,dt=_.iridescence>0,Pe=_.sheen>0,Pt=_.transmission>0,Ot=wi&&!!_.anisotropyMap,E=F&&!!_.clearcoatMap,v=F&&!!_.clearcoatNormalMap,H=F&&!!_.clearcoatRoughnessMap,it=Ei&&!!_.diffuseRoughnessMap,j=dt&&!!_.iridescenceMap,rt=dt&&!!_.iridescenceThicknessMap,ht=Pe&&!!_.sheenColorMap,Z=Pe&&!!_.sheenRoughnessMap,J=!!_.specularMap,ot=!!_.specularColorMap,P=!!_.specularIntensityMap,$=Pt&&!!_.transmissionMap,Y=Pt&&!!_.thicknessMap,lt=!!_.gradientMap,st=!!_.alphaMap,at=_.alphaTest>0,At=!!_.alphaHash,Wt=!!_.extensions,nt=Ii;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(nt=s.toneMapping);let Rt=qt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Vt={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:K,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:kt,instancingColor:kt&&I.instanceColor!==null,instancingMorph:kt&&I.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:re,envMap:le,envMapMode:le&&W.mapping,envMapPMREM:qt,envMapMaxLod:qt?Rt.length-1:null,envMapSize:qt?Rt[0].width:null,aoMap:Ge,lightMap:Ie,bumpMap:li,normalMap:Me,displacementMap:Wi,emissiveMap:Ne,normalMapObjectSpace:Me&&_.normalMapType===yu,normalMapTangentSpace:Me&&_.normalMapType===Vo,packedNormalMap:Me&&_.normalMapType===Vo&&$g(_.normalMap.format),metalnessMap:Si,roughnessMap:bi,anisotropy:wi,anisotropyMap:Ot,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:Ei,diffuseRoughnessMap:it,dispersion:xe,retroreflection:ve,iridescence:dt,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Pe,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ot,specularIntensityMap:P,transmission:Pt,transmissionMap:$,thicknessMap:Y,gradientMap:lt,opaque:_.transparent===!1&&_.blending===Un&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:at,alphaHash:At,combine:_.combine,mapUv:Dt&&f(_.map.channel),aoMapUv:Ge&&f(_.aoMap.channel),lightMapUv:Ie&&f(_.lightMap.channel),bumpMapUv:li&&f(_.bumpMap.channel),normalMapUv:Me&&f(_.normalMap.channel),displacementMapUv:Wi&&f(_.displacementMap.channel),emissiveMapUv:Ne&&f(_.emissiveMap.channel),metalnessMapUv:Si&&f(_.metalnessMap.channel),roughnessMapUv:bi&&f(_.roughnessMap.channel),anisotropyMapUv:Ot&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:ot&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:$&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:st&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Me||wi),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Dt||st),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&Jt.getTransfer(_.map.colorSpace)===ie,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(_.emissiveMap.colorSpace)===ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hi,flipSided:_.side===ai,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)S.push(U),S.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let S=d[_.type],U;if(S){let R=$i[S];U=Nu.clone(R.uniforms)}else U=_.uniforms;return U}function T(_,S){let U=u.get(S);return U!==void 0?++U.usedTimes:(U=new Jg(s,S,_,n),h.push(U),u.set(S,U)),U}function b(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:w}}function jg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function t_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function td(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ed(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let M=s[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},s[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=g,M.group=m),t++,M}function l(d,f,p,x,g,m,M){M.reversedDepth===!0&&(g=-g);let T=o(d,f,p,x,g,m);p.transmission>0?i.push(T):p.transparent===!0?n.push(T):e.push(T)}function h(d,f,p,x,g,m){let M=o(d,f,p,x,g,m);p.transmission>0?i.unshift(M):p.transparent===!0?n.unshift(M):e.unshift(M)}function u(d,f){e.length>1&&e.sort(d||t_),i.length>1&&i.sort(f||td),n.length>1&&n.sort(f||td)}function c(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:c,sort:u}}function e_(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ed,s.set(i,[a])):n>=r.length?(a=new ed,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function i_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new xt};break;case"SpotLight":e={position:new N,direction:new N,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function n_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var s_=0;function r_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function a_(s){let t=new i_,e=n_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new N);let n=new N,r=new Ht,a=new Ht;function o(h){let u=0,c=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,T=0,b=0,A=0,w=0,_=0,S=0,U=0,R=0;h.sort(r_);for(let L=0,O=h.length;L<O;L++){let C=h[L],z=C.color,G=C.intensity,W=C.distance,tt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fn?tt=C.shadow.map.texture:tt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=z.r*G,c+=z.g*G,d+=z.b*G;else if(C.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(C.sh.coefficients[q],G);R++}else if(C.isSunLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=tt;let yt=Q.getViewportCount();for(let Nt=0;Nt<yt;Nt++)i.sunShadowMatrix[x+Nt]=Q.getMatrix(Nt),i.sunShadowCascade[x+Nt]=Q._cascadeData[Nt];x+=yt,p++}i.sun[f]=q,f++}else if(C.isDirectionalLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=tt,i.directionalShadowMatrix[g]=C.shadow.matrix,A++}i.directional[g]=q,g++}else if(C.isSpotLight){let q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(z).multiplyScalar(G),q.distance=W,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,i.spot[M]=q;let Q=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,Q.updateMatrices(C),C.castShadow&&U++),i.spotLightMatrix[M]=Q.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,i.spotShadow[M]=et,i.spotShadowMap[M]=tt,_++}M++}else if(C.isRectAreaLight){let q=t.get(C);q.color.copy(z).multiplyScalar(G),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),i.rectArea[T]=q,T++}else if(C.isPointLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let Q=C.shadow,et=e.get(C);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=tt,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=q,m++}else if(C.isHemisphereLight){let q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(G),q.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[b]=q,b++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==b||I.numSunShadows!==p||I.numDirectionalShadows!==A||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=M,i.rectArea.length=T,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-U,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=R,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=b,I.numSunShadows=p,I.numDirectionalShadows=A,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=R,i.version=s_++)}function l(h,u){let c=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let M=0,T=h.length;M<T;M++){let b=h[M];if(b.isSunLight){let A=i.sun[c];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),c++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),d++}else if(b.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function id(s){let t=new a_(s),e=[],i=[],n=[];function r(c){u.camera=c,e.length=0,i.length=0,n.length=0}function a(c){c.isLightProbeGrid?n.push(c):e.push(c)}function o(c){i.push(c)}function l(){t.setup(e),n.sort((c,d)=>c.priority-d.priority||c.id-d.id)}function h(c){t.setupView(e,c)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function o_(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new id(s),t.set(n,[o])):r>=a.length?(o=new id(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,h_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],u_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],nd=new Ht,Or=new N,Bc=new N;function d_(s,t,e){let i=new Cn,n=new Gt,r=new Gt,a=new ye,o=new Va,l=new Wa,h={},u=e.maxTextureSize,c={[Nn]:ai,[ai]:Nn,[hi]:hi},d=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$n;let m=this.type;this.render=function(w,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===$h&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$n);let U=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=m!==this.type;O&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let G=w[C],W=G.shadow;if(W===void 0){Lt("WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);let tt=W.getFrameExtents();n.multiply(tt),r.copy(W.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/tt.x),n.x=r.x*tt.x,W.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/tt.y),n.y=r.y*tt.y,W.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Os){if(G.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new si(n.x,n.y,{format:Fn,type:vi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),W.map.texture.name=G.name+".shadowMap",W.map.depthTexture=new cn(n.x,n.y,Pi),W.map.depthTexture.name=G.name+".shadowMapDepth",W.map.depthTexture.format=on,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Be,W.map.depthTexture.magFilter=Be}else G.isPointLight?(W.map=new zr(n.x),W.map.depthTexture=new _r(n.x,Hi)):(W.map=new si(n.x,n.y),W.map.depthTexture=new cn(n.x,n.y,Hi)),W.map.depthTexture.name=G.name+".shadowMap",W.map.depthTexture.format=on,this.type===$n?(W.map.depthTexture.compareFunction=q?bc:Sc,W.map.depthTexture.minFilter=ei,W.map.depthTexture.magFilter=ei):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Be,W.map.depthTexture.magFilter=Be);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==n.x||W.map.height!==n.y)&&W.map.setSize(n.x,n.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();G.isPointLight!==!0&&W.updateMatrices(G,S);let et=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let yt=0;yt<Q;yt++){let Nt=W.getCamera(yt);if(G.isPointLight){let K=W.camera,mt=W.matrix,St=G.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Or.setFromMatrixPosition(G.matrixWorld),K.position.copy(Or),Bc.copy(K.position),Bc.add(h_[yt]),K.up.copy(u_[yt]),K.lookAt(Bc),K.updateMatrixWorld(),mt.makeTranslation(-Or.x,-Or.y,-Or.z),nd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(nd,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,yt),s.clear();else{yt===0&&(s.setRenderTarget(W.map),s.clear());let K=W.getViewport(yt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}i=W.getFrustum(yt),b(_,S,Nt,G,et,this.type)}W.isPointLightShadow!==!0&&this.type===Os&&M(W,S),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(U,R,I)};function M(w,_){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new si(n.x,n.y,{format:Fn,type:vi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,S,f,x,null)}function T(w,_,S,U){let R=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,O=_.uuid,C=h[L];C===void 0&&(C={},h[L]=C);let z=C[O];z===void 0&&(z=R.clone(),C[O]=z,_.addEventListener("dispose",A)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,U===Os?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:c[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=s.properties.get(R);L.light=S}return R}function b(w,_,S,U,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Os)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=t.update(w),z=w.material;if(Array.isArray(z)){let G=C.groups;for(let W=0,tt=G.length;W<tt;W++){let q=G[W],Q=z[q.materialIndex];if(Q&&Q.visible){let et=T(w,Q,U,I);w.onBeforeShadow(s,w,_,S,C,et,q),s.renderBufferDirect(S,null,C,et,w,q),w.onAfterShadow(s,w,_,S,C,et,q)}}}else if(z.visible){let G=T(w,z,U,I);w.onBeforeShadow(s,w,_,S,C,G,null),s.renderBufferDirect(S,null,C,G,w,null),w.onAfterShadow(s,w,_,S,C,G,null)}}let O=w.children;for(let C=0,z=O.length;C<z;C++)b(O[C],_,S,U,R,I)}function A(w){w.target.removeEventListener("dispose",A);for(let S in h){let U=h[S],R=w.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function f_(s,t){function e(){let P=!1,$=new ye,Y=null,lt=new ye(0,0,0,0);return{setMask:function(st){Y!==st&&!P&&(s.colorMask(st,st,st,st),Y=st)},setLocked:function(st){P=st},setClear:function(st,at,At,Wt,nt){nt===!0&&(st*=Wt,at*=Wt,At*=Wt),$.set(st,at,At,Wt),lt.equals($)===!1&&(s.clearColor(st,at,At,Wt),lt.copy($))},reset:function(){P=!1,Y=null,lt.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,Y=null,lt=null,st=null;return{setReversed:function(at){if($!==at){let At=t.get("EXT_clip_control");at?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),$=at;let Wt=st;st=null,this.setClear(Wt)}},getReversed:function(){return $},setTest:function(at){at?gt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(at){Y!==at&&!P&&(s.depthMask(at),Y=at)},setFunc:function(at){if($&&(at=Pu[at]),lt!==at){switch(at){case Ta:s.depthFunc(s.NEVER);break;case Aa:s.depthFunc(s.ALWAYS);break;case Ra:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case Ca:s.depthFunc(s.EQUAL);break;case Ia:s.depthFunc(s.GEQUAL);break;case Pa:s.depthFunc(s.GREATER);break;case La:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=at}},setLocked:function(at){P=at},setClear:function(at){st!==at&&(st=at,$&&(at=1-at),s.clearDepth(at))},reset:function(){P=!1,Y=null,lt=null,st=null,$=!1}}}function n(){let P=!1,$=null,Y=null,lt=null,st=null,at=null,At=null,Wt=null,nt=null;return{setTest:function(Rt){P||(Rt?gt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Rt){$!==Rt&&!P&&(s.stencilMask(Rt),$=Rt)},setFunc:function(Rt,Vt,ft){(Y!==Rt||lt!==Vt||st!==ft)&&(s.stencilFunc(Rt,Vt,ft),Y=Rt,lt=Vt,st=ft)},setOp:function(Rt,Vt,ft){(at!==Rt||At!==Vt||Wt!==ft)&&(s.stencilOp(Rt,Vt,ft),at=Rt,At=Vt,Wt=ft)},setLocked:function(Rt){P=Rt},setClear:function(Rt){nt!==Rt&&(s.clearStencil(Rt),nt=Rt)},reset:function(){P=!1,$=null,Y=null,lt=null,st=null,at=null,At=null,Wt=null,nt=null}}}let r=new e,a=new i,o=new n,l={},h=new WeakMap,u={},c={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,M=null,T=null,b=null,A=null,w=null,_=null,S=new xt(0,0,0),U=0,R=!1,I=null,L=null,O=null,C=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=tt>=2);let Q=null,et={},yt=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),K=new ye().fromArray(yt),mt=new ye().fromArray(Nt);function St(P,$,Y,lt){let st=new Uint8Array(4),at=s.createTexture();s.bindTexture(P,at),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<Y;At++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D($+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return at}let It={};It[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(ws),li(!1),Me(nc),gt(s.CULL_FACE),Ge(Qn);function gt(P){u[P]!==!0&&(s.enable(P),u[P]=!0)}function kt(P){u[P]!==!1&&(s.disable(P),u[P]=!1)}function Ae(P,$){return d[P]!==$?(s.bindFramebuffer(P,$),d[P]=$,P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=$),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=$),!0):!1}function Dt(P,$){let Y=p,lt=!1;if(P){Y=f.get($),Y===void 0&&(Y=[],f.set($,Y));let st=P.textures;if(Y.length!==st.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let at=0,At=st.length;at<At;at++)Y[at]=s.COLOR_ATTACHMENT0+at;Y.length=st.length,lt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,lt=!0);lt&&s.drawBuffers(Y)}function re(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let le={[jn]:s.FUNC_ADD,[jh]:s.FUNC_SUBTRACT,[tu]:s.FUNC_REVERSE_SUBTRACT};le[eu]=s.MIN,le[iu]=s.MAX;let qt={[nu]:s.ZERO,[su]:s.ONE,[ru]:s.SRC_COLOR,[ac]:s.SRC_ALPHA,[uu]:s.SRC_ALPHA_SATURATE,[cu]:s.DST_COLOR,[ou]:s.DST_ALPHA,[au]:s.ONE_MINUS_SRC_COLOR,[oc]:s.ONE_MINUS_SRC_ALPHA,[hu]:s.ONE_MINUS_DST_COLOR,[lu]:s.ONE_MINUS_DST_ALPHA,[du]:s.CONSTANT_COLOR,[fu]:s.ONE_MINUS_CONSTANT_COLOR,[pu]:s.CONSTANT_ALPHA,[mu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ge(P,$,Y,lt,st,at,At,Wt,nt,Rt){if(P===Qn){g===!0&&(kt(s.BLEND),g=!1);return}if(g===!1&&(gt(s.BLEND),g=!0),P!==Qh){if(P!==m||Rt!==R){if((M!==jn||A!==jn)&&(s.blendEquation(s.FUNC_ADD),M=jn,A=jn),Rt)switch(P){case Un:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFunc(s.ONE,s.ONE);break;case sc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",P);break}else switch(P){case Un:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",P);break}T=null,b=null,w=null,_=null,S.set(0,0,0),U=0,m=P,R=Rt}return}st=st||$,at=at||Y,At=At||lt,($!==M||st!==A)&&(s.blendEquationSeparate(le[$],le[st]),M=$,A=st),(Y!==T||lt!==b||at!==w||At!==_)&&(s.blendFuncSeparate(qt[Y],qt[lt],qt[at],qt[At]),T=Y,b=lt,w=at,_=At),(Wt.equals(S)===!1||nt!==U)&&(s.blendColor(Wt.r,Wt.g,Wt.b,nt),S.copy(Wt),U=nt),m=P,R=!1}function Ie(P,$){P.side===hi?kt(s.CULL_FACE):gt(s.CULL_FACE);let Y=P.side===ai;$&&(Y=!Y),li(Y),P.blending===Un&&P.transparent===!1?Ge(Qn):Ge(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function li(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function Me(P){P!==Jh?(gt(s.CULL_FACE),P!==L&&(P===nc?s.cullFace(s.BACK):P===Kh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),L=P}function Wi(P){P!==O&&(W&&s.lineWidth(P),O=P)}function Ne(P,$,Y){P?(gt(s.POLYGON_OFFSET_FILL),(C!==$||z!==Y)&&(C=$,z=Y,a.getReversed()&&($=-$,Y=-Y),s.polygonOffset($,Y))):kt(s.POLYGON_OFFSET_FILL)}function Si(P){P?gt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function bi(P){P===void 0&&(P=s.TEXTURE0+G-1),Q!==P&&(s.activeTexture(P),Q=P)}function wi(P,$,Y){Y===void 0&&(Q===null?Y=s.TEXTURE0+G-1:Y=Q);let lt=et[Y];lt===void 0&&(lt={type:void 0,texture:void 0},et[Y]=lt),(lt.type!==P||lt.texture!==$)&&(Q!==Y&&(s.activeTexture(Y),Q=Y),s.bindTexture(P,$||It[P]),lt.type=P,lt.texture=$)}function F(){let P=et[Q];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ei(){try{s.compressedTexImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ve(){try{s.texSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function dt(){try{s.texSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Pe(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Pt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Ot(){try{s.texStorage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function E(){try{s.texStorage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function v(){try{s.texImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function H(){try{s.texImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function it(P){return c[P]!==void 0?c[P]:s.getParameter(P)}function j(P,$){c[P]!==$&&(s.pixelStorei(P,$),c[P]=$)}function rt(P){K.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function ht(P){mt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function Z(P,$){let Y=h.get($);Y===void 0&&(Y=new WeakMap,h.set($,Y));let lt=Y.get(P);lt===void 0&&(lt=s.getUniformBlockIndex($,P.name),s.uniformBlockBinding($,lt,lt),Y.set(P,lt))}function J(P,$,Y){let st=h.get($).get(P);l[st]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,st,Y),l[st]=Y)}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},c={},Q=null,et={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,M=null,T=null,b=null,A=null,w=null,_=null,S=new xt(0,0,0),U=0,R=!1,I=null,L=null,O=null,C=null,z=null,K.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:kt,bindFramebuffer:Ae,drawBuffers:Dt,useProgram:re,setBlending:Ge,setMaterial:Ie,setFlipSided:li,setCullFace:Me,setLineWidth:Wi,setPolygonOffset:Ne,setScissorTest:Si,activeTexture:bi,bindTexture:wi,unbindTexture:F,compressedTexImage2D:Ei,compressedTexImage3D:xe,texImage2D:v,texImage3D:H,pixelStorei:j,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ot,texStorage3D:E,texSubImage2D:ve,texSubImage3D:dt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Pt,scissor:rt,viewport:ht,reset:ot}}function p_(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,u=new WeakMap,c=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return g?new OffscreenCanvas(E,v):lr("canvas")}function M(E,v,H){let it=1,j=Ot(E);if((j.width>H||j.height>H)&&(it=H/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(it*j.width),ht=Math.floor(it*j.height);d===void 0&&(d=m(rt,ht));let Z=v?m(rt,ht):d;return Z.width=rt,Z.height=ht,Z.getContext("2d").drawImage(E,0,0,rt,ht),Lt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ht+")."),Z}else return"data"in E&&Lt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.generateMipmaps}function b(E){s.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(E,v,H,it,j,rt=!1){if(E!==null){if(s[E]!==void 0)return s[E];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;it&&(ht=t.get("EXT_texture_norm16"),ht||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),H===s.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),v===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),v===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),H===s.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),v===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),v===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),v===s.RGB&&(H===s.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),H===s.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),v===s.RGBA){let J=rt?or:Jt.getTransfer(j);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=J===ie?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),H===s.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(E,v){let H;return E?v===null||v===Hi||v===es?H=s.DEPTH24_STENCIL8:v===Pi?H=s.DEPTH32F_STENCIL8:v===ks&&(H=s.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hi||v===es?H=s.DEPTH_COMPONENT24:v===Pi?H=s.DEPTH_COMPONENT32F:v===ks&&(H=s.DEPTH_COMPONENT16),H}function S(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Be&&E.minFilter!==ei?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function U(E){let v=new WeakRef(E);i.get(E).__ref=v,p.add(v),x.register(E,v,v)}function R(E){let v=i.get(E).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function I(E){O(E.target)}function L(E){C(E.target)}function O(E){E.removeEventListener("dispose",I),R(E),G(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&c.delete(E)}function C(E){E.removeEventListener("dispose",L),R(E),tt(E)}function z(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):O(v))}p.clear(),c.clear()}function G(E){let v=i.get(E);if(v.__webglInit===void 0)return;let H=E.source,it=f.get(H);if(it){let j=it[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(E),Object.keys(it).length===0&&f.delete(H)}i.remove(E)}function W(E){let v=i.get(E);s.deleteTexture(v.__webglTexture);let H=E.source,it=f.get(H);delete it[v.__cacheKey],a.memory.textures--}function tt(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&O(H),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let rt=0;rt<v.__webglFramebuffer[j].length;rt++)s.deleteFramebuffer(v.__webglFramebuffer[j][rt]);else s.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)s.deleteFramebuffer(v.__webglFramebuffer[j]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let it=E.textures;for(let j=0,rt=it.length;j<rt;j++){let ht=i.get(it[j]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(it[j])}i.remove(E)}let q=0;function Q(){q=0}function et(){return q}function yt(E){q=E}function Nt(){let E=q;return E>=n.maxTextures&&Lt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,E}function K(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function mt(E,v){let H=i.get(E);if(E.isVideoTexture&&Pe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let it=E.image;if(it===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(H,E,v);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+v)}function St(E,v){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Ie(H,E,v);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+v)}function It(E,v){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Ie(H,E,v);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+v)}function gt(E,v){let H=i.get(E);if(E.version>0&&H.__version!==E.version){li(H,E,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+v)}let kt={[Es]:s.REPEAT,[qi]:s.CLAMP_TO_EDGE,[Da]:s.MIRRORED_REPEAT},Ae={[Be]:s.NEAREST,[xu]:s.NEAREST_MIPMAP_NEAREST,[Cr]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[so]:s.LINEAR_MIPMAP_NEAREST,[fn]:s.LINEAR_MIPMAP_LINEAR},Dt={[Su]:s.NEVER,[wc]:s.ALWAYS,[bu]:s.LESS,[Sc]:s.LEQUAL,[wu]:s.EQUAL,[bc]:s.GEQUAL,[Eu]:s.GREATER,[Tu]:s.NOTEQUAL};function re(E,v){if(v.type===Pi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ei||v.magFilter===so||v.magFilter===Cr||v.magFilter===fn||v.minFilter===ei||v.minFilter===so||v.minFilter===Cr||v.minFilter===fn)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,kt[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,kt[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,kt[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,Ae[v.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,Ae[v.minFilter]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Dt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Be||v.minFilter!==Cr&&v.minFilter!==fn||v.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function le(E,v){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",I),U(v));let it=v.source,j=f.get(it);j===void 0&&(j={},f.set(it,j));let rt=K(v);if(rt!==E.__cacheKey){j[rt]===void 0&&(j[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[rt].usedTimes++;let ht=j[E.__cacheKey];ht!==void 0&&(j[E.__cacheKey].usedTimes--,ht.usedTimes===0&&W(v)),E.__cacheKey=rt,E.__webglTexture=j[rt].texture}return H}function qt(E,v,H){return Math.floor(Math.floor(E/H)/v)}function Ge(E,v,H,it){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,H,it,v.data);else{rt.sort((P,$)=>P.start-$.start);let ht=0;for(let P=1;P<rt.length;P++){let $=rt[ht],Y=rt[P],lt=$.start+$.count,st=qt(Y.start,v.width,4),at=qt($.start,v.width,4);Y.start<=lt+1&&st===at&&qt(Y.start+Y.count-1,v.width,4)===st?$.count=Math.max($.count,Y.start+Y.count-$.start):(++ht,rt[ht]=Y)}rt.length=ht+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let P=0,$=rt.length;P<$;P++){let Y=rt[P],lt=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),at=lt%v.width,At=Math.floor(lt/v.width),Wt=st,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,at,At,Wt,nt,H,it,v.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function Ie(E,v,H){let it=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(it=s.TEXTURE_3D);let j=le(E,v),rt=v.source;e.bindTexture(it,E.__webglTexture,s.TEXTURE0+H);let ht=i.get(rt);if(rt.version!==ht.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=Jt.getPrimaries(Jt.workingColorSpace),Rt=v.colorSpace===mn?null:Jt.getPrimaries(v.colorSpace),Vt=v.colorSpace===mn||nt===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let J=M(v.image,!1,n.maxTextureSize);J=Pt(v,J);let ot=r.convert(v.format,v.colorSpace),P=r.convert(v.type),$=w(v.internalFormat,ot,P,v.normalized,v.colorSpace,v.isVideoTexture);re(it,v);let Y,lt=v.mipmaps,st=v.isVideoTexture!==!0,at=ht.__version===void 0||j===!0,At=rt.dataReady,Wt=S(v,J);if(v.isDepthTexture)$=_(v.format===pn,v.type),at&&(st?e.texStorage2D(s.TEXTURE_2D,1,$,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,$,J.width,J.height,0,ot,P,null));else if(v.isDataTexture)if(lt.length>0){st&&at&&e.texStorage2D(s.TEXTURE_2D,Wt,$,lt[0].width,lt[0].height);for(let nt=0,Rt=lt.length;nt<Rt;nt++)Y=lt[nt],st?At&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Y.width,Y.height,ot,P,Y.data):e.texImage2D(s.TEXTURE_2D,nt,$,Y.width,Y.height,0,ot,P,Y.data);v.generateMipmaps=!1}else st?(at&&e.texStorage2D(s.TEXTURE_2D,Wt,$,J.width,J.height),At&&Ge(v,J,ot,P)):e.texImage2D(s.TEXTURE_2D,0,$,J.width,J.height,0,ot,P,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,$,lt[0].width,lt[0].height,J.depth);for(let nt=0,Rt=lt.length;nt<Rt;nt++)if(Y=lt[nt],v.format!==yi)if(ot!==null)if(st){if(At)if(v.layerUpdates.size>0){let Vt=Pc(Y.width,Y.height,v.format,v.type);for(let ft of v.layerUpdates){let ae=Y.data.subarray(ft*Vt/Y.data.BYTES_PER_ELEMENT,(ft+1)*Vt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,ft,Y.width,Y.height,1,ot,ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,ot,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,$,Y.width,Y.height,J.depth,0,Y.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,ot,P,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,$,Y.width,Y.height,J.depth,0,ot,P,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&at&&e.texStorage2D(s.TEXTURE_2D,Wt,$,lt[0].width,lt[0].height);for(let nt=0,Rt=lt.length;nt<Rt;nt++)Y=lt[nt],v.format!==yi?ot!==null?st?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,Y.width,Y.height,ot,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,$,Y.width,Y.height,0,Y.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?At&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,Y.width,Y.height,ot,P,Y.data):e.texImage2D(s.TEXTURE_2D,nt,$,Y.width,Y.height,0,ot,P,Y.data)}else if(v.isDataArrayTexture)if(st){if(at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,$,J.width,J.height,J.depth),At)if(v.layerUpdates.size>0){let nt=Pc(J.width,J.height,v.format,v.type);for(let Rt of v.layerUpdates){let Vt=J.data.subarray(Rt*nt/J.data.BYTES_PER_ELEMENT,(Rt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Rt,J.width,J.height,1,ot,P,Vt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,P,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,ot,P,J.data);else if(v.isData3DTexture)st?(at&&e.texStorage3D(s.TEXTURE_3D,Wt,$,J.width,J.height,J.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,P,J.data)):e.texImage3D(s.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,ot,P,J.data);else if(v.isFramebufferTexture){if(at)if(st)e.texStorage2D(s.TEXTURE_2D,Wt,$,J.width,J.height);else{let nt=J.width,Rt=J.height;for(let Vt=0;Vt<Wt;Vt++)e.texImage2D(s.TEXTURE_2D,Vt,$,nt,Rt,0,ot,P,null),nt>>=1,Rt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let nt=s.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),J.parentNode!==nt){nt.appendChild(J),c.add(v),nt.onpaint=Rt=>{let Vt=Rt.changedElements;for(let ft of c)Vt.includes(ft.image)&&(ft.needsUpdate=!0)},nt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let Vt=s.RGBA,ft=s.RGBA,ae=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Vt,ft,ae,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(st&&at){let nt=Ot(lt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,$,nt.width,nt.height)}for(let nt=0,Rt=lt.length;nt<Rt;nt++)Y=lt[nt],st?At&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,ot,P,Y):e.texImage2D(s.TEXTURE_2D,nt,$,ot,P,Y);v.generateMipmaps=!1}else if(st){if(at){let nt=Ot(J);e.texStorage2D(s.TEXTURE_2D,Wt,$,nt.width,nt.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,P,J)}else e.texImage2D(s.TEXTURE_2D,0,$,ot,P,J);T(v)&&v.mipmapsAutoUpdate===!0&&b(it),ht.__version=rt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function li(E,v,H){if(v.image.length!==6)return;let it=le(E,v),j=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+H);let rt=i.get(j);if(j.version!==rt.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let ht=Jt.getPrimaries(Jt.workingColorSpace),Z=v.colorSpace===mn?null:Jt.getPrimaries(v.colorSpace),J=v.colorSpace===mn||ht===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,$=[];for(let ft=0;ft<6;ft++)!ot&&!P?$[ft]=M(v.image[ft],!0,n.maxCubemapSize):$[ft]=P?v.image[ft].image:v.image[ft],$[ft]=Pt(v,$[ft]);let Y=$[0],lt=r.convert(v.format,v.colorSpace),st=r.convert(v.type),at=w(v.internalFormat,lt,st,v.normalized,v.colorSpace),At=v.isVideoTexture!==!0,Wt=rt.__version===void 0||it===!0,nt=j.dataReady,Rt=S(v,Y);re(s.TEXTURE_CUBE_MAP,v);let Vt;if(v.isDepthTexture){if(at=_(v.format===pn,v.type),Wt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,at,Y.width,Y.height);else for(let ft=0;ft<6;ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,at,Y.width,Y.height,0,lt,st,null)}else if(ot){At&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,at,Y.width,Y.height);for(let ft=0;ft<6;ft++){Vt=$[ft].mipmaps;for(let ae=0;ae<Vt.length;ae++){let Ue=Vt[ae];v.format!==yi?lt!==null?At?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,0,0,Ue.width,Ue.height,lt,Ue.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,at,Ue.width,Ue.height,0,Ue.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,0,0,Ue.width,Ue.height,lt,st,Ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae,at,Ue.width,Ue.height,0,lt,st,Ue.data)}}}else{if(Vt=v.mipmaps,At&&Wt){Vt.length>0&&Rt++;let ft=Ot($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,at,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(P){At?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,$[ft].width,$[ft].height,lt,st,$[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,at,$[ft].width,$[ft].height,0,lt,st,$[ft].data);for(let ae=0;ae<Vt.length;ae++){let Mn=Vt[ae].image[ft].image;At?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,0,0,Mn.width,Mn.height,lt,st,Mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,at,Mn.width,Mn.height,0,lt,st,Mn.data)}}else{At?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,lt,st,$[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,at,lt,st,$[ft]);for(let ae=0;ae<Vt.length;ae++){let Ue=Vt[ae];At?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,0,0,lt,st,Ue.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ae+1,at,lt,st,Ue.image[ft])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),rt.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Me(E,v,H,it,j,rt){let ht=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=w(H.internalFormat,ht,Z,H.normalized,H.colorSpace),ot=i.get(v),P=i.get(H);if(P.__renderTarget=v,!ot.__hasExternalTextures){let $=Math.max(1,v.width>>rt),Y=Math.max(1,v.height>>rt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,J,$,Y,v.depth,0,ht,Z,null):e.texImage2D(j,rt,J,$,Y,0,ht,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),dt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,j,P.__webglTexture,0,ve(v)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,j,P.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wi(E,v,H){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){let it=v.depthTexture,j=it&&it.isDepthTexture?it.type:null,rt=_(v.stencilBuffer,j),ht=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve(v),rt,v.width,v.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve(v),rt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,rt,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,E)}else{let it=v.textures;for(let j=0;j<it.length;j++){let rt=it[j],ht=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),J=w(rt.internalFormat,ht,Z,rt.normalized,rt.colorSpace);dt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve(v),J,v.width,v.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve(v),J,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,J,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(E,v,H){let it=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let rt=it?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),it?gt(v.depthTexture,0):mt(v.depthTexture,0);let ht=j.__webglTexture,Z=ve(v),J=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ot=v.depthTexture.format===pn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===on)dt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,J,ht,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,J,ht,0);else if(v.depthTexture.format===pn)dt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,J,ht,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Si(E){let v=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),it){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=it}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ne(v.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?Ne(v.__webglFramebuffer[0],E,0):Ne(v.__webglFramebuffer,E,0);else if(H){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]===void 0)v.__webglDepthbuffer[it]=s.createRenderbuffer(),Wi(v.__webglDepthbuffer[it],E,!1);else{let j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Wi(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function bi(E,v,H){let it=i.get(E);v!==void 0&&Me(it.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Si(E)}function wi(E){let v=E.texture,H=i.get(E),it=i.get(v);E.addEventListener("dispose",L),U(E);let j=E.textures,rt=E.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=v.version,a.memory.textures++),rt){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ht)for(let Z=0,J=j.length;Z<J;Z++){let ot=i.get(j[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&dt(E)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ot=r.convert(J.format,J.colorSpace),P=r.convert(J.type),$=w(J.internalFormat,ot,P,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),Y=ve(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,$,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Wi(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),re(s.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Me(H.__webglFramebuffer[Z][J],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Me(H.__webglFramebuffer[Z],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(v)?b(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,J=j.length;Z<J;Z++){let ot=j[Z],P=i.get(ot),$=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,P.__webglTexture),re($,ot),Me(H.__webglFramebuffer,E,ot,s.COLOR_ATTACHMENT0+Z,$,0),T(ot)&&b($)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),re(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Me(H.__webglFramebuffer[J],E,v,s.COLOR_ATTACHMENT0,Z,J);else Me(H.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,Z,0);T(v)?b(Z):v.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Si(E)}function F(E){let v=E.textures;for(let H=0,it=v.length;H<it;H++){let j=v[H];if(T(j)&&j.mipmapsAutoUpdate===!0){let rt=A(E),ht=i.get(j).__webglTexture;e.bindTexture(rt,ht),b(rt),e.unbindTexture()}}}let Ei=[];function xe(E){if(E.samples>0){if(dt(E)===!1){let v=E.textures,H=E.width,it=E.height,j=s.COLOR_BUFFER_BIT,rt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=i.get(E),Z=v.length>1;if(Z)for(let ot=0;ot<v.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ot=0;ot<v.length;ot++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let P=i.get(v[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,j,s.NEAREST),l===!0&&(Ei.length=0,Ei.push(s.COLOR_ATTACHMENT0+ot),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ei.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ei))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<v.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let P=i.get(v[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function ve(E){return Math.min(n.maxSamples,E.samples)}function dt(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pe(E){let v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Pt(E,v){let H=E.colorSpace,it=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==ar&&H!==mn&&(Jt.getTransfer(H)===ie?(it!==yi||j!==ui)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",H)),v}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=Nt,this.resetTextureUnits=Q,this.getTextureUnits=et,this.setTextureUnits=yt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=It,this.setTextureCube=gt,this.rebindTextures=bi,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Si,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=dt,this.dispose=z}function m_(s,t){function e(i,n=mn){let r,a=Jt.getTransfer(n);if(i===ui)return s.UNSIGNED_BYTE;if(i===ao)return s.UNSIGNED_SHORT_4_4_4_4;if(i===oo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===xc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===vc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===gc)return s.BYTE;if(i===_c)return s.SHORT;if(i===ks)return s.UNSIGNED_SHORT;if(i===ro)return s.INT;if(i===Hi)return s.UNSIGNED_INT;if(i===Pi)return s.FLOAT;if(i===vi)return s.HALF_FLOAT;if(i===yc)return s.ALPHA;if(i===Mc)return s.RGB;if(i===yi)return s.RGBA;if(i===on)return s.DEPTH_COMPONENT;if(i===pn)return s.DEPTH_STENCIL;if(i===lo)return s.RED;if(i===co)return s.RED_INTEGER;if(i===Fn)return s.RG;if(i===ho)return s.RG_INTEGER;if(i===uo)return s.RGBA_INTEGER;if(i===Ir||i===Pr||i===Lr||i===Dr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fo||i===po||i===mo||i===go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_o||i===xo||i===vo||i===yo||i===Mo||i===Nr||i===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_o||i===xo)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yo)return r.COMPRESSED_R11_EAC;if(i===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nr)return r.COMPRESSED_RG11_EAC;if(i===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bo||i===wo||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===Io||i===Po||i===Lo||i===Do||i===No||i===Uo||i===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===To)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Do)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===No)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Bo||i===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oo)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ko||i===Ho||i===Ur||i===Go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ci({vertexShader:g_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Yi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Xc,m={},M=e.getContextAttributes(),T=null,b=null,A=[],w=[],_=new Gt,S=null,U=null,R=new We;R.viewport=new ye;let I=new We;I.viewport=new ye;let L=[R,I],O=new eo,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=A[K];return mt===void 0&&(mt=new Is,A[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=A[K];return mt===void 0&&(mt=new Is,A[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=A[K];return mt===void 0&&(mt=new Is,A[K]=mt),mt.getHandSpace()};function G(K){let mt=w.indexOf(K.inputSource);if(mt===-1)return;let St=A[mt];St!==void 0&&(St.update(K.inputSource,K.frame,h||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",tt);for(let K=0;K<A.length;K++){let mt=w[K];mt!==null&&(w[K]=null,A[K].disconnect(mt))}C=null,z=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(T),f=null,d=null,c=null,n=null,b=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),U!==null){let K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(n,e)),c},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",W),n.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,It=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?pn:on,It=M.stencil?es:Hi);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};c=this.getBinding(),d=c.createProjectionLayer(kt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new si(d.textureWidth,d.textureHeight,{format:yi,type:ui,depthTexture:new cn(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new si(f.framebufferWidth,f.framebufferHeight,{format:yi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(K){for(let mt=0;mt<K.removed.length;mt++){let St=K.removed[mt],It=w.indexOf(St);It>=0&&(w[It]=null,A[It].disconnect(St))}for(let mt=0;mt<K.added.length;mt++){let St=K.added[mt],It=w.indexOf(St);if(It===-1){for(let kt=0;kt<A.length;kt++)if(kt>=w.length){w.push(St),It=kt;break}else if(w[kt]===null){w[kt]=St,It=kt;break}if(It===-1)break}let gt=A[It];gt&&gt.connect(St)}}function q(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let mt=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),O.near=I.near=R.near=mt,O.far=I.far=R.far=St,(C!==O.near||z!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,z=O.far),O.layers.mask=K.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let It=K.parent,gt=O.cameras;q(O,It);for(let kt=0;kt<gt.length;kt++)q(gt[kt],It);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,O,It)};function Q(K,mt,St){St===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=cr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(K){return m[K]};let et=null;function yt(K,mt){if(u=mt.getViewerPose(h||a),p=mt,u!==null){let St=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let It=!1;St.length!==O.cameras.length&&(O.cameras.length=0,It=!0);for(let Dt=0;Dt<St.length;Dt++){let re=St[Dt],le=null;if(f!==null)le=f.getViewport(re);else{let Ge=c.getViewSubImage(d,re);le=Ge.viewport,Dt===0&&(t.setRenderTargetTextures(b,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(b))}let qt=L[Dt];qt===void 0&&(qt=new We,qt.layers.enable(Dt),qt.viewport=new ye,L[Dt]=qt),qt.matrix.fromArray(re.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(re.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(le.x,le.y,le.width,le.height),Dt===0&&(O.matrix.copy(qt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),It===!0&&O.cameras.push(qt)}let gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){c=i.getBinding();let Dt=c.getDepthInformation(St[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,n.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),c=i.getBinding();for(let Dt=0;Dt<St.length;Dt++){let re=St[Dt].camera;if(re){let le=m[re];le||(le=new xr,m[re]=le);let qt=c.getCameraImage(re);le.sourceTexture=qt}}}}for(let St=0;St<A.length;St++){let It=w[St],gt=A[St];It!==null&&gt!==void 0&&gt.update(It,mt,h||a)}et&&et(K,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Nt=new sd;Nt.setAnimationLoop(yt),this.setAnimationLoop=function(K){et=K},this.dispose=function(){}}},x_=new Ht,pd=new Ft;pd.set(-1,0,0,0,1,0,0,0,1);function v_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Rc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,M,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),c(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,T):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ai&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ai&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),T=M.envMap,b=M.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ai&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function y_(s,t,e,i){let n={},r={};function a(M,T){let b=T.program;i.uniformBlockBinding(M,b,n[M.id])}function o(M,T){let b=n[M.id];b===void 0&&(p(M),b=l(M),n[M.id]=b,M.addEventListener("dispose",g));let A=T.program;i.updateUBOMapping(M,A);let w=t.render.frame;r[M.id]!==w&&(h(M),r[M.id]=w)}function l(M){let T=s.createBuffer(),b=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function h(M){let T=n[M.id],b=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,_=b.length;w<_;w++){let S=b[w];if(Array.isArray(S))for(let U=0,R=S.length;U<R;U++)u(S[U],w,U,A);else u(S,w,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,T,b,A){if(d(M,T,b,A)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let U=0;U<_.length;U++){let R=_[U],I=x(R,!0);c(R,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else c(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,M.__data)}}function c(M,T,b){typeof M=="number"||typeof M=="boolean"?T[b]=M:M.isMatrix3?(T[b]=M.elements[0],T[b+1]=M.elements[1],T[b+2]=M.elements[2],T[b+3]=0,T[b+4]=M.elements[3],T[b+5]=M.elements[4],T[b+6]=M.elements[5],T[b+7]=0,T[b+8]=M.elements[6],T[b+9]=M.elements[7],T[b+10]=M.elements[8],T[b+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-b),b):M.toArray(T,b)}function d(M,T,b,A){let w=M.value,_=T+"_"+b;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let S=A[_],U=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(U=!0);return U}return f(w,A,_)}function f(M,T,b){if(T[b]===void 0)return typeof M=="number"||typeof M=="boolean"?T[b]=M:ArrayBuffer.isView(M)?T[b]=M.slice():T[b]=M.clone(),!0;{let A=T[b];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){let T=M.uniforms,b=0,A=16;for(let _=0,S=T.length;_<S;_++){let U=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,I=U.length;R<I;R++){let L=U[R],O=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(T[_])||Array.isArray(L.value),z=b;for(let W=0,tt=O.length;W<tt;W++){let q=O[W],Q=x(q,C),et=b%A,yt=et%Q.boundary,Nt=et+yt;b+=yt,Nt!==0&&A-Nt<Q.storage&&(b+=A-Nt),W===0&&(z=b),b+=Q.storage}let G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((b-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let w=b%A;return w>0&&(b+=A-w),M.__size=b,M.__cache={},this}function x(M,T){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(M){let T=M.target;T.removeEventListener("dispose",g),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function m(){for(let M in n)s.deleteBuffer(n[M]);n={},r={}}return{bind:a,update:o,dispose:m}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function S_(){return Ki===null&&(Ki=new pr(M_,16,16,Fn,vi),Ki.name="DFG_LUT",Ki.minFilter=ei,Ki.magFilter=ei,Ki.wrapS=qi,Ki.wrapT=qi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var qo=class{constructor(t={}){let{canvas:e=Ru(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ui}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([uo,ho,co]),m=new Set([ui,Hi,ks,es,ao,oo]),M=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,w=null,_=[],S=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,O=null,C=null,z=null;this._outputColorSpace=we;let G=0,W=0,tt=null,q=-1,Q=null,et=new ye,yt=new ye,Nt=null,K=new xt(0),mt=0,St=e.width,It=e.height,gt=1,kt=null,Ae=null,Dt=new ye(0,0,St,It),re=new ye(0,0,St,It),le=!1,qt=new Cn,Ge=new Ba,Ie=!1,li=!1,Me=new Ht,Wi=new N,Ne=new ye,Si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bi=!1;function wi(){return tt===null?gt:1}let F=i;function Ei(y,D){return e.getContext(y,D)}let xe,ve,dt,Pe,Pt,Ot,E,v,H,it,j,rt,ht,Z,J,ot,P,$,Y,lt,st,at,At;try{let y={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){let D="webgl2";if(F=Ei(D,y),F===null)throw Ei(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(y){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ut("WebGLRenderer: "+y.message),y}function Wt(){xe=new D0(F),xe.init(),st=new m_(F,xe),ve=new S0(F,xe,t,st),dt=new f_(F,xe),ve.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),O=F.createFramebuffer(),C=F.createFramebuffer(),z=F.createFramebuffer(),Pe=new F0(F),Pt=new jg,Ot=new p_(F,xe,dt,Pt,ve,st,Pe),E=new L0(R),v=new Bf(F),at=new y0(F,v),H=new N0(F,v,Pe,at),it=new B0(F,H,v,at,Pe),$=new O0(F,ve,Ot),J=new b0(Pt),j=new Qg(R,E,xe,ve,at,J),rt=new v_(R,Pt),ht=new e_,Z=new o_(xe),P=new v0(R,E,dt,it,p,l),ot=new d_(R,it,ve),At=new y_(F,Pe,ve,dt),Y=new M0(F,xe,Pe),lt=new U0(F,xe,Pe),Pe.programs=j.programs,R.capabilities=ve,R.extensions=xe,R.properties=Pt,R.renderLists=ht,R.shadowMap=ot,R.state=dt,R.info=Pe}x!==ui&&(U=new k0(x,e.width,e.height,o,n,r));let nt=new qc(R,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=xe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=xe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(y){y!==void 0&&(gt=y,this.setSize(St,It,!1))},this.getSize=function(y){return y.set(St,It)},this.setSize=function(y,D,X=!0){if(nt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=y,It=D,e.width=Math.floor(y*gt),e.height=Math.floor(D*gt),X===!0&&(e.style.width=y+"px",e.style.height=D+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(St*gt,It*gt).floor()},this.setDrawingBufferSize=function(y,D,X){St=y,It=D,gt=X,e.width=Math.floor(y*X),e.height=Math.floor(D*X),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(x===ui){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(Dt)},this.setViewport=function(y,D,X,k){y.isVector4?Dt.set(y.x,y.y,y.z,y.w):Dt.set(y,D,X,k),dt.viewport(et.copy(Dt).multiplyScalar(wi()).round())},this.getScissor=function(y){return y.copy(re)},this.setScissor=function(y,D,X,k){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,D,X,k),dt.scissor(yt.copy(re).multiplyScalar(wi()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(y){dt.setScissorTest(le=y)},this.setOpaqueSort=function(y){kt=y},this.setTransparentSort=function(y){Ae=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,X=!0){let k=0;if(y){let V=!1;if(tt!==null){let ut=tt.texture.format;V=g.has(ut)}if(V){let ut=tt.texture.type,Mt=m.has(ut),ct=P.getClearColor(),_t=P.getClearAlpha(),Tt=ct.r,zt=ct.g,Yt=ct.b;Mt?(M[0]=Tt,M[1]=zt,M[2]=Yt,M[3]=_t,F.clearBufferuiv(F.COLOR,0,M)):(T[0]=Tt,T[1]=zt,T[2]=Yt,T[3]=_t,F.clearBufferiv(F.COLOR,0,T))}else k|=F.COLOR_BUFFER_BIT}D&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),L=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),P.dispose(),ht.dispose(),Z.dispose(),Ot.dispose(),Pt.dispose(),E.dispose(),it.dispose(),H.dispose(),at.dispose(),At.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",lh),nt.removeEventListener("sessionend",ch),Hn.stop()};function Rt(y){y.preventDefault(),Tc("WebGLRenderer: Context Lost."),I=!0}function Vt(){Tc("WebGLRenderer: Context Restored."),I=!1;let y=Pe.autoReset,D=ot.enabled,X=ot.autoUpdate,k=ot.needsUpdate,V=ot.type;Wt(),Pe.autoReset=y,ot.enabled=D,ot.autoUpdate=X,ot.needsUpdate=k,ot.type=V}function ft(y){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ae(y){let D=y.target;D.removeEventListener("dispose",ae),Ue(D)}function Ue(y){Mn(y),Pt.remove(y)}function Mn(y){let D=Pt.get(y).programs;D!==void 0&&(D.forEach(function(X){j.releaseProgram(X)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,X,k,V,ut){D===null&&(D=Si);let Mt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ct=Gd(y,D,X,k,V);dt.setMaterial(k,Mt);let _t=X.index,Tt=1;if(k.wireframe===!0){if(_t=H.getWireframeAttribute(X),_t===void 0)return;Tt=2}let zt=X.drawRange,Yt=X.attributes.position,bt=zt.start*Tt,Zt=(zt.start+zt.count)*Tt;ut!==null&&(bt=Math.max(bt,ut.start*Tt),Zt=Math.min(Zt,(ut.start+ut.count)*Tt)),_t!==null?(bt=Math.max(bt,0),Zt=Math.min(Zt,_t.count)):Yt!=null&&(bt=Math.max(bt,0),Zt=Math.min(Zt,Yt.count));let Re=Zt-bt;if(Re<0||Re===1/0)return;at.setup(V,k,ct,X,_t);let fe,ce=Y;if(_t!==null&&(fe=v.get(_t),ce=lt,ce.setIndex(fe)),V.isMesh)k.wireframe===!0?(dt.setLineWidth(k.wireframeLinewidth*wi()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(V.isLine){let Ze=k.linewidth;Ze===void 0&&(Ze=1),dt.setLineWidth(Ze*wi()),V.isLineSegments?ce.setMode(F.LINES):V.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else V.isPoints?ce.setMode(F.POINTS):V.isSprite&&ce.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ze=V._multiDrawStarts,wt=V._multiDrawCounts,ti=V._multiDrawCount,ee=_t?v.get(_t).bytesPerElement:1,Gn=Pt.get(k).currentProgram.getUniforms();for(let Je=0;Je<ti;Je++)Gn.setValue(F,"_gl_DrawID",Je),ce.render(Ze[Je]/ee,wt[Je])}else if(V.isInstancedMesh)ce.renderInstances(bt,Re,V.count);else if(X.isInstancedBufferGeometry){let Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,Ze);ce.renderInstances(bt,Re,wt)}else ce.render(bt,Re)};function oh(y,D,X,k){L!==null&&y.isNodeMaterial&&L.setObject(k,y),Ie===!0&&J.setState(y,X,!1),y.transparent===!0&&y.side===hi&&y.forceSinglePass===!1?(y.side=ai,y.needsUpdate=!0,Ks(y,D,k),y.side=Nn,y.needsUpdate=!0,Ks(y,D,k),y.side=hi):Ks(y,D,k)}this.compile=function(y,D,X=null){X===null&&(X=y),L!==null&&L.renderStart(y,D,X),w=Z.get(X),w.init(D),S.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),li=this.localClippingEnabled,Ie=J.init(this.clippingPlanes,li),Ie===!0&&J.setGlobalState(this.clippingPlanes,D),L!==null&&ot.render(w.state.shadowsArray,X,D);let k=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ut=V.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){let ct=ut[Mt];oh(ct,X,D,V),k.add(ct)}else oh(ut,X,D,V),k.add(ut)}),w=S.pop(),L!==null&&L.renderEnd(),k},this.compileAsync=function(y,D,X=null){let k=this.compile(y,D,X);return new Promise(V=>{function ut(){if(k.forEach(function(Mt){let _t=Pt.get(Mt).currentProgram;(_t===void 0||_t.isReady())&&k.delete(Mt)}),k.size===0){V(y);return}setTimeout(ut,10)}xe.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Sl=null;function kd(y){Sl&&Sl(y)}function lh(){Hn.stop()}function ch(){Hn.start()}let Hn=new sd;Hn.setAnimationLoop(kd),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(y){Sl=y,nt.setAnimationLoop(y),y===null?Hn.stop():Hn.start()},nt.addEventListener("sessionstart",lh),nt.addEventListener("sessionend",ch),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(y,D);let X=nt.enabled===!0&&nt.isPresenting===!0,k=U!==null&&(tt===null||X)&&U.begin(R,tt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(D),D=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,D,tt),w=Z.get(y,S.length),w.init(D),w.state.textureUnits=Ot.getTextureUnits(),S.push(w),Me.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ge.setFromArrayCamera(D):qt.setFromProjectionMatrix(Me,Ai,D.reversedDepth),li=this.localClippingEnabled,Ie=J.init(this.clippingPlanes,li),A=ht.get(y,_.length),A.init(),_.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Mt=R.xr.getDepthSensingMesh();Mt!==null&&bl(Mt,D,-1/0,R.sortObjects)}bl(y,D,0,R.sortObjects),A.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(kt,Ae),bi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,bi&&P.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&J.beginShadows();let V=w.state.shadowsArray;if(ot.render(V,y,D),Ie===!0&&J.endShadows(),(k&&U.hasRenderPass())===!1){let Mt=A.opaque,ct=A.transmissive;if(w.setupLights(),D.isArrayCamera){let _t=D.cameras;if(ct.length>0)for(let Tt=0,zt=_t.length;Tt<zt;Tt++){let Yt=_t[Tt];uh(Mt,ct,y,Yt)}bi&&P.render(y);for(let Tt=0,zt=_t.length;Tt<zt;Tt++){let Yt=_t[Tt];hh(A,y,Yt,Yt.viewport)}}else ct.length>0&&uh(Mt,ct,y,D),bi&&P.render(y),hh(A,y,D)}tt!==null&&W===0&&(Ot.updateMultisampleRenderTarget(tt),Ot.updateRenderTargetMipmap(tt)),k&&U.end(R),y.isScene===!0&&y.onAfterRender(R,y,D),at.resetDefaultState(),q=-1,Q=null,S.pop(),S.length>0?(w=S[S.length-1],Ot.setTextureUnits(w.state.textureUnits),Ie===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function bl(y,D,X,k){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Mt=D.isArrayCamera?Ge:qt;if(!y.frustumCulled||y.intersectsFrustum(Mt)){k&&Ne.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Me);let ct=it.update(y),_t=y.material;_t.visible&&A.push(y,ct,_t,X,Ne.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Mt=D.isArrayCamera?Ge:qt;if(!y.frustumCulled||y.intersectsFrustum(Mt)){let ct=it.update(y),_t=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ne.copy(y.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ne.copy(ct.boundingSphere.center)),Ne.applyMatrix4(y.matrixWorld).applyMatrix4(Me)),Array.isArray(_t)){let Tt=ct.groups;for(let zt=0,Yt=Tt.length;zt<Yt;zt++){let bt=Tt[zt],Zt=_t[bt.materialIndex];Zt&&Zt.visible&&A.push(y,ct,Zt,X,Ne.z,bt,D)}}else _t.visible&&A.push(y,ct,_t,X,Ne.z,null,D)}}}let ut=y.children;for(let Mt=0,ct=ut.length;Mt<ct;Mt++)bl(ut[Mt],D,X,k)}function hh(y,D,X,k){let{opaque:V,transmissive:ut,transparent:Mt}=y;w.setupLightsView(X),Ie===!0&&J.setGlobalState(R.clippingPlanes,X),k&&dt.viewport(et.copy(k)),V.length>0&&jr(V,D,X),ut.length>0&&jr(ut,D,X),Mt.length>0&&jr(Mt,D,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function uh(y,D,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let bt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new si(1,1,{generateMipmaps:!0,type:bt?vi:ui,minFilter:fn,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let ut=w.state.transmissionRenderTarget[k.id],Mt=k.viewport||et;ut.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),_t=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor(K),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),bi&&P.render(X);let zt=R.toneMapping;R.toneMapping=Ii;let Yt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),Ie===!0&&J.setGlobalState(R.clippingPlanes,k),jr(y,X,k),Ot.updateMultisampleRenderTarget(ut),Ot.updateRenderTargetMipmap(ut),xe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Zt=0,Re=D.length;Zt<Re;Zt++){let fe=D[Zt],{object:ce,geometry:Ze,material:wt,group:ti}=fe;if(wt.side===hi&&ce.layers.test(k.layers)){let ee=wt.side;wt.side=ai,wt.needsUpdate=!0,dh(ce,X,k,Ze,wt,ti),wt.side=ee,wt.needsUpdate=!0,bt=!0}}bt===!0&&(Ot.updateMultisampleRenderTarget(ut),Ot.updateRenderTargetMipmap(ut))}R.setRenderTarget(ct,_t,Tt),R.setClearColor(K,mt),Yt!==void 0&&(k.viewport=Yt),R.toneMapping=zt}function jr(y,D,X){let k=D.isScene===!0?D.overrideMaterial:null;for(let V=0,ut=y.length;V<ut;V++){let Mt=y[V],{object:ct,geometry:_t,group:Tt}=Mt,zt=Mt.material;zt.allowOverride===!0&&k!==null&&(zt=k),ct.layers.test(X.layers)&&dh(ct,D,X,_t,zt,Tt)}}function dh(y,D,X,k,V,ut){L!==null&&V.isNodeMaterial&&L.setObject(y,V),y.onBeforeRender(R,D,X,k,V,ut),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,D,X,k,y,ut),V.transparent===!0&&V.side===hi&&V.forceSinglePass===!1?(V.side=ai,V.needsUpdate=!0,R.renderBufferDirect(X,D,k,V,y,ut),V.side=Nn,V.needsUpdate=!0,R.renderBufferDirect(X,D,k,V,y,ut),V.side=hi):R.renderBufferDirect(X,D,k,V,y,ut),y.onAfterRender(R,D,X,k,V,ut)}function fh(y){let D=0;for(let X of y)X.texture!==null&&D++;return D}function Ks(y,D,X){D.isScene!==!0&&(D=Si);let k=Pt.get(y),V=w.state.lights,ut=w.state.shadowsArray,Mt=V.state.version,ct=j.getParameters(y,V.state,ut,D,X,w.state.lightProbeGridArray),_t=j.getProgramCacheKey(ct),Tt=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let zt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=E.get(y.envMap||k.environment,zt),k.envMapRotation=k.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Tt===void 0&&(y.addEventListener("dispose",ae),Tt=new Map,k.programs=Tt,k.programVariants=new Map);let Yt=Tt.get(_t);if(Yt!==void 0){if(k.currentProgram===Yt&&k.lightsStateVersion===Mt)return mh(y,ct),Yt}else ct.uniforms=j.getUniforms(y),L!==null&&y.isNodeMaterial&&L.build(y,X,ct),y.onBeforeCompile(ct,R),Yt=j.acquireProgram(ct,_t),Tt.set(_t,Yt),k.uniforms=ct.uniforms;let bt=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=J.uniform),mh(y,ct),k.needsLights=Wd(y),k.lightsStateVersion=Mt,k.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.lightProbe.value=V.state.probe,bt.sunLights.value=V.state.sun,bt.sunLightShadows.value=V.state.sunShadow,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.sunShadowMatrix.value=V.state.sunShadowMatrix,bt.sunShadowCascade.value=V.state.sunShadowCascade,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=fh(w.state.lightProbeGridArray),k.currentProgram=Yt,k.uniformsList=null,Yt}function Hd(y,D,X,k,V){let ut=Pt.get(y),Mt=ut.currentProgram.id+","+k+","+V,ct=ut.programVariants.get(Mt);return ct===void 0?(ct=Ks(y,D,X),ut.programVariants.set(Mt,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=k,ut.toneMapping=V),ct}function ph(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Hs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function mh(y,D){let X=Pt.get(y);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Gd(y,D,X,k,V){D.isScene!==!0&&(D=Si),Ot.resetTextureUnits();let ut=D.fog,Mt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,ct=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Jt.workingColorSpace,_t=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Tt=E.get(k.envMap||Mt,_t),zt=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),bt=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,Re=!!X.morphAttributes.color,fe=Ii;k.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(fe=R.toneMapping);let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ze=ce!==void 0?ce.length:0,wt=Pt.get(k),ti=w.state.lights;if(Ie===!0&&(li===!0||y!==Q)){let Se=y===Q&&k.id===q;J.setState(k,y,Se)}let ee=!1,Gn=!1;k.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==ti.state.version||V.isBatchedMesh&&wt.batching===!1||!V.isBatchedMesh&&wt.batching===!0||V.isBatchedMesh&&wt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&wt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&wt.instancing===!1||!V.isInstancedMesh&&wt.instancing===!0||V.isSkinnedMesh&&wt.skinning===!1||!V.isSkinnedMesh&&wt.skinning===!0||V.isInstancedMesh&&wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&wt.instancingMorph===!1&&V.morphTexture!==null||wt.envMap!==Tt||k.fog===!0&&wt.fog!==ut||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==Yt||wt.morphTargets!==bt||wt.morphNormals!==Zt||wt.morphColors!==Re||wt.morphTargetsCount!==Ze||wt.numLightProbeGrids!==fh(w.state.lightProbeGridArray)?ee=!0:(wt.outputColorSpace!==ct||wt.toneMapping!==fe)&&(Gn=!0):(ee=!0,wt.__version=k.version);let Je=wt.currentProgram;(ee===!0||Gn===!0)&&(Je=Gn===!0?Hd(k,D,V,ct,fe):Ks(k,D,V),L&&k.isNodeMaterial&&L.onUpdateProgram(k,Je,wt));let ta=!1,Sn=!1,Vn=!1,jt=Je.getUniforms(),Ve=wt.uniforms;if(dt.useProgram(Je.program)&&(ta=!0,Sn=!0,Vn=!0),k.id!==q&&(q=k.id,Sn=!0),ta||Q!==y){dt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),jt.setValue(F,"projectionMatrix",y.projectionMatrix),jt.setValue(F,"viewMatrix",y.matrixWorldInverse);let Fe=jt.map.cameraPosition;Fe!==void 0&&Fe.setValue(F,Wi.setFromMatrixPosition(y.matrixWorld)),ve.logarithmicDepthBuffer&&jt.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&jt.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Sn=!0,Vn=!0)}if(wt.needsLights&&(ti.state.sunShadowMap.length>0&&jt.setValue(F,"sunShadowMap",ti.state.sunShadowMap,Ot),ti.state.directionalShadowMap.length>0&&jt.setValue(F,"directionalShadowMap",ti.state.directionalShadowMap,Ot),ti.state.spotShadowMap.length>0&&jt.setValue(F,"spotShadowMap",ti.state.spotShadowMap,Ot),ti.state.pointShadowMap.length>0&&jt.setValue(F,"pointShadowMap",ti.state.pointShadowMap,Ot)),V.isSkinnedMesh){jt.setOptional(F,V,"bindMatrix"),jt.setOptional(F,V,"bindMatrixInverse");let Se=V.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),jt.setValue(F,"boneTexture",Se.boneTexture,Ot))}V.isBatchedMesh&&(jt.setOptional(F,V,"batchingTexture"),jt.setValue(F,"batchingTexture",V._matricesTexture,Ot),jt.setOptional(F,V,"batchingIdTexture"),jt.setValue(F,"batchingIdTexture",V._indirectTexture,Ot),jt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&jt.setValue(F,"batchingColorTexture",V._colorsTexture,Ot));let Fi=X.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&$.update(V,X,Je),(Sn||wt.receiveShadow!==V.receiveShadow)&&(wt.receiveShadow=V.receiveShadow,jt.setValue(F,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(Ve.envMapIntensity.value=D.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=S_()),Sn){if(jt.setValue(F,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&Vd(Ve,Vn),ut&&k.fog===!0&&rt.refreshFogUniforms(Ve,ut),rt.refreshMaterialUniforms(Ve,k,gt,It,w.state.transmissionRenderTarget[y.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Se=b,Fe=0;for(let ji of w.state.lightProbeGridArray)ji.texture!==null&&(Se.textures[Fe]=ji.texture,Se.min[Fe]=ji.boundingBox.min,Se.max[Fe]=ji.boundingBox.max,Se.resolution[Fe]=ji.resolution,Fe++);for(let ji in Se)Se[ji].length=Fe;Ve.probesSH.value=Se.textures,Ve.probesMin.value=Se.min,Ve.probesMax.value=Se.max,Ve.probesResolution.value=Se.resolution}Hs.upload(F,ph(wt),Ve,Ot)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Hs.upload(F,ph(wt),Ve,Ot),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&jt.setValue(F,"center",V.center),jt.setValue(F,"modelViewMatrix",V.modelViewMatrix),jt.setValue(F,"normalMatrix",V.normalMatrix),jt.setValue(F,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let Se=k.uniformsGroups;for(let Fe=0,ji=Se.length;Fe<ji;Fe++){let _h=Se[Fe];At.update(_h,Je),At.bind(_h,Je)}}return Je}function Vd(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Wd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(y,D,X){let k=Pt.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Pt.get(y.texture).__webglTexture=D,Pt.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let X=Pt.get(y);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,X=0){tt=y,G=D,W=X;let k=null,V=!1,ut=!1;if(y){let ct=Pt.get(y);if(ct.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),et.copy(y.viewport),yt.copy(y.scissor),Nt=y.scissorTest,dt.viewport(et),dt.scissor(yt),dt.setScissorTest(Nt),q=-1;return}else if(ct.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(ct.__hasExternalTextures)Ot.rebindTextures(y,Pt.get(y.texture).__webglTexture,Pt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let zt=y.depthTexture;if(ct.__boundDepthTexture!==zt){if(zt!==null&&Pt.has(zt)&&(y.width!==zt.image.width||y.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}let _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ut=!0);let Tt=Pt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Tt[D])?k=Tt[D][X]:k=Tt[D],V=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?k=Pt.get(y).__webglMultisampledFramebuffer:Array.isArray(Tt)?k=Tt[X]:k=Tt,et.copy(y.viewport),yt.copy(y.scissor),Nt=y.scissorTest}else et.copy(Dt).multiplyScalar(gt).floor(),yt.copy(re).multiplyScalar(gt).floor(),Nt=le;if(X!==0&&(k=O),dt.bindFramebuffer(F.FRAMEBUFFER,k)&&dt.drawBuffers(y,k),dt.viewport(et),dt.scissor(yt),dt.setScissorTest(Nt),V){let ct=Pt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ct.__webglTexture,X)}else if(ut){let ct=D;for(let _t=0;_t<y.textures.length;_t++){let Tt=Pt.get(y.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,Tt.__webglTexture,X,ct)}}else if(y!==null&&X!==0){let ct=Pt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,X)}q=-1};function gh(y){let D=Pt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=ve.textureFormatReadable(y.format),D.__typeReadable=ve.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,X,k,V,ut,Mt,ct=0){if(!(y&&y.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t){dt.bindFramebuffer(F.FRAMEBUFFER,_t);try{let Tt=y.textures[ct],zt=Tt.format,Yt=Tt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let bt=gh(Tt);if(bt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-k&&X>=0&&X<=y.height-V&&F.readPixels(D,X,k,V,st.convert(zt),st.convert(Yt),ut)}finally{let Tt=tt!==null?Pt.get(tt).__webglFramebuffer:null;dt.bindFramebuffer(F.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,D,X,k,V,ut,Mt,ct=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t)if(D>=0&&D<=y.width-k&&X>=0&&X<=y.height-V){dt.bindFramebuffer(F.FRAMEBUFFER,_t);let Tt=y.textures[ct],zt=Tt.format,Yt=Tt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let bt=gh(Tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.bufferData(F.PIXEL_PACK_BUFFER,ut.byteLength,F.STREAM_READ),F.readPixels(D,X,k,V,st.convert(zt),st.convert(Yt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Re=tt!==null?Pt.get(tt).__webglFramebuffer:null;dt.bindFramebuffer(F.FRAMEBUFFER,Re);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Iu(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ut),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Zt),F.deleteSync(fe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,X=0){let k=Math.pow(2,-X),V=Math.floor(y.image.width*k),ut=Math.floor(y.image.height*k),Mt=D!==null?D.x:0,ct=D!==null?D.y:0;Ot.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Mt,ct,V,ut),dt.unbindTexture()},this.copyTextureToTexture=function(y,D,X=null,k=null,V=0,ut=0){let Mt,ct,_t,Tt,zt,Yt,bt,Zt,Re,fe=y.isCompressedTexture?y.mipmaps[ut]:y.image;if(X!==null)Mt=X.max.x-X.min.x,ct=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,zt=X.min.y,Yt=X.isBox3?X.min.z:0;else{let jt=Math.pow(2,-V);Mt=Math.floor(fe.width*jt),ct=Math.floor(fe.height*jt),y.isDataArrayTexture?_t=fe.depth:y.isData3DTexture?_t=Math.floor(fe.depth*jt):_t=1,Tt=0,zt=0,Yt=0}k!==null?(bt=k.x,Zt=k.y,Re=k.z):(bt=0,Zt=0,Re=0);let ce=st.convert(D.format),Ze=st.convert(D.type),wt;D.isData3DTexture?(Ot.setTexture3D(D,0),wt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ot.setTexture2DArray(D,0),wt=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(D,0),wt=F.TEXTURE_2D),dt.activeTexture(F.TEXTURE0),dt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),dt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),dt.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let ti=dt.getParameter(F.UNPACK_ROW_LENGTH),ee=dt.getParameter(F.UNPACK_IMAGE_HEIGHT),Gn=dt.getParameter(F.UNPACK_SKIP_PIXELS),Je=dt.getParameter(F.UNPACK_SKIP_ROWS),ta=dt.getParameter(F.UNPACK_SKIP_IMAGES);dt.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,Tt),dt.pixelStorei(F.UNPACK_SKIP_ROWS,zt),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let Sn=y.isDataArrayTexture||y.isData3DTexture,Vn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let jt=Pt.get(y),Ve=Pt.get(D),Fi=Pt.get(jt.__renderTarget),Se=Pt.get(Ve.__renderTarget);dt.bindFramebuffer(F.READ_FRAMEBUFFER,Fi.__webglFramebuffer),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Fe=0;Fe<_t;Fe++)Sn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(y).__webglTexture,V,Yt+Fe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(D).__webglTexture,ut,Re+Fe)),F.blitFramebuffer(Tt,zt,Tt+Mt,zt+ct,bt,Zt,bt+Mt,Zt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||Pt.has(y)){let jt=Pt.get(y),Ve=Pt.get(D);dt.bindFramebuffer(F.READ_FRAMEBUFFER,C),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Fi=0;Fi<_t;Fi++)Sn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.__webglTexture,V,Yt+Fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jt.__webglTexture,V),Vn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,ut,Re+Fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ve.__webglTexture,ut),V!==0?F.blitFramebuffer(Tt,zt,Tt+Mt,zt+ct,bt,Zt,bt+Mt,Zt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):Vn?F.copyTexSubImage3D(wt,ut,bt,Zt,Re+Fi,Tt,zt,Mt,ct):F.copyTexSubImage2D(wt,ut,bt,Zt,Tt,zt,Mt,ct);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Vn?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(wt,ut,bt,Zt,Re,Mt,ct,_t,ce,Ze,fe.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,ut,bt,Zt,Re,Mt,ct,_t,ce,fe.data):F.texSubImage3D(wt,ut,bt,Zt,Re,Mt,ct,_t,ce,Ze,fe):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ut,bt,Zt,Mt,ct,ce,Ze,fe.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ut,bt,Zt,fe.width,fe.height,ce,fe.data):F.texSubImage2D(F.TEXTURE_2D,ut,bt,Zt,Mt,ct,ce,Ze,fe);dt.pixelStorei(F.UNPACK_ROW_LENGTH,ti),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ee),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,Gn),dt.pixelStorei(F.UNPACK_SKIP_ROWS,Je),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,ta),ut===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),dt.unbindTexture()},this.initRenderTarget=function(y){Pt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),dt.unbindTexture()},this.resetState=function(){G=0,W=0,tt=null,dt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};function Ws(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=o;let h=0;for(let u=0;u<s.length;++u){let c=s[u],d=0,f=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in c.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(c.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in c.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(c.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,u),h+=p}}if(e){let u=0,c=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)c.push(f.getX(p)+u);u+=s[d].attributes.position.count}l.setIndex(c)}for(let u in r){let c=md(r[u]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,c)}for(let u in a){let c=a[u][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<c;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let p=md(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function md(s){let t,e,i,n=-1,r=0;for(let h=0;h<s.length;++h){let u=s[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=u.gpuType),n!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Xe(a,e,i),l=0;for(let h=0;h<s.length;++h){let u=s[h];if(u.isInterleavedBufferAttribute){let c=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let x=u.getComponent(d,p);o.setComponent(d+c,p,x)}}else a.set(u.array,l);l+=u.count*e}return n!==void 0&&(o.gpuType=n),o}var Bt=(s,t,e)=>s<t?t:s>e?e:s,gn=(s,t,e)=>s+(t-s)*e,pe=(s,t,e,i)=>gn(s,t,1-Math.exp(-e*i)),B=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s),Hr=(s,t)=>Math.floor(B(s,t+1)),Kt=s=>s[Math.random()*s.length|0],Yc=s=>1-Math.pow(1-s,3);function Gr(s,t,e,i){let n=(t-s)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),s+n*(1-Math.exp(-e*i))}function On(s,t,e){for(let i=0;i<e.length;i++){let n=e[i];if(s.x<n.minX-t||s.x>n.maxX+t||s.z<n.minZ-t||s.z>n.maxZ+t)continue;let r=Bt(s.x,n.minX,n.maxX),a=Bt(s.z,n.minZ,n.maxZ),o=s.x-r,l=s.z-a,h=o*o+l*l;if(!(h>=t*t))if(h>1e-8){let u=Math.sqrt(h),c=(t-u)/u;s.x+=o*c,s.z+=l*c}else{let u=s.x-n.minX,c=n.maxX-s.x,d=s.z-n.minZ,f=n.maxZ-s.z,p=Math.min(u,c,d,f);p===u?s.x=n.minX-t:p===c?s.x=n.maxX+t:p===d?s.z=n.minZ-t:s.z=n.maxZ+t}}}function Xs(s,t,e,i=0){for(let n=0;n<e.length;n++){let r=e[n];if(s>r.minX-i&&s<r.maxX+i&&t>r.minZ-i&&t<r.maxZ+i)return!0}return!1}function gd(s){let t=Math.random()*Math.PI*2,e=Math.sqrt(Math.random())*s;return[Math.cos(t)*e,Math.sin(t)*e]}var _n=240,He=100,b_=12,_d=[{id:"centrum",name:"MRTV\xC9 CENTRUM",desc:"V\xFD\u0161kov\xE9 budovy a ostr\xE9 st\xEDny. M\xE1lo \xFAkryt\u016F.",meta:"HUST\xC1 Z\xC1STAVBA",swatch:"#8fa0bd",grid:5,rubbleChance:.12,heightMul:1,layouts:["tower","slabs","lshape","small","tower"],cars:22,barriers:10,debris:90,barrels:30,facades:["#3d3e42","#463a2e","#33363c","#443c30","#3a3b3d"],facadeLit:.13,ground:{asphalt:"#141518",sidewalk:"rgba(64,64,68,0.9)",line:"rgba(190,170,90,0.4)",crosswalk:"rgba(220,215,200,0.16)"},ambience:{background:461328,fog:461328,fogDensity:.011,envIntensity:.34,hemiSky:5203331,hemiGround:2038550,hemi:.95,moonColor:12110056,moon:2.05,fillColor:3955334,fill:.6},lamp:{color:16763268,intensity:40,distance:26,max:7,chance:.55,head:"#3a3428"}},{id:"predmesti",name:"SP\xC1LEN\xC9 P\u0158EDM\u011AST\xCD",desc:"N\xEDzk\xE9 domy, \u0161irok\xE9 ulice a hromady suti.",meta:"\u0160IROK\xC9 ULICE",swatch:"#c2804a",grid:4,rubbleChance:.3,heightMul:.58,layouts:["small","slabs","lshape","small"],cars:28,barriers:8,debris:120,barrels:26,facades:["#4a3a2e","#553c2c","#3f3229","#5a4433","#45392f"],facadeLit:.18,ground:{asphalt:"#191512",sidewalk:"rgba(69,64,58,0.9)",line:"rgba(190,150,80,0.35)",crosswalk:"rgba(220,200,180,0.14)"},ambience:{background:854278,fog:1314055,fogDensity:.017,envIntensity:.28,hemiSky:7033408,hemiGround:2365970,hemi:.9,moonColor:14264439,moon:1.6,fillColor:7031354,fill:.5},lamp:{color:16752974,intensity:34,distance:22,max:6,chance:.5,head:"#443528"}},{id:"sever",name:"PR\u016EMYSLOV\xDD SEVER",desc:"T\u011Bsn\xE9 uli\u010Dky, beton a barely nav\xEDc.",meta:"T\u011ASN\xC9 ULI\u010CKY",swatch:"#5f8f83",grid:6,rubbleChance:.07,heightMul:.8,layouts:["slabs","small","tower","slabs","small"],cars:14,barriers:16,debris:70,barrels:40,facades:["#343b39","#3d423c","#2f3836","#46423a","#343a36"],facadeLit:.08,ground:{asphalt:"#101413",sidewalk:"rgba(56,63,60,0.9)",line:"rgba(170,190,140,0.3)",crosswalk:"rgba(200,220,200,0.13)"},ambience:{background:330250,fog:462863,fogDensity:.014,envIntensity:.3,hemiSky:4151896,hemiGround:1448727,hemi:.85,moonColor:10475728,moon:1.9,fillColor:2907228,fill:.55},lamp:{color:12576984,intensity:30,distance:20,max:8,chance:.45,head:"#2c3a35"}}],Zc="centrum";function Vr(s){return _d.find(t=>t.id===s)||_d[0]}function w_(s){let t=s.grid,e=He*2/t,i=e*.65,n=[];for(let l=0;l<t;l++)for(let h=0;h<t;h++)n.push([(l-(t-1)/2)*e,(h-(t-1)/2)*e]);let r=[];for(let l=0;l<=t;l++)r.push(-He+l*e);let a=Math.max(1,Math.min(t-1,Math.round(t*.6))),o={x:r[a],z:r[a],yaw:s.spawnYaw??Math.PI*.75};return{grid:t,cell:e,block:i,centers:n,streets:r,spawn:o}}function E_(s,t=.13){let n=document.createElement("canvas");n.width=n.height=512;let r=n.getContext("2d"),a=document.createElement("canvas");a.width=a.height=512;let o=a.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,512,512),r.fillStyle=s,r.fillRect(0,0,512,512);for(let u=0;u<1400;u++)r.fillStyle="rgba(0,0,0,"+B(.03,.14).toFixed(2)+")",r.fillRect(B(512),B(512),B(1,4),B(1,4));r.fillStyle="rgba(0,0,0,0.22)";for(let u=0;u<4;u++)r.fillRect(0,u*128+128-3,512,3);for(let u=0;u<4;u++)for(let c=0;c<4;c++){let d=c*128+28,f=u*128+22,p=72,x=78;r.fillStyle="#0b0c0e",r.fillRect(d-4,f-4,p+8,x+8);let g=Math.random()<t,m=!g&&Math.random()<.12;if(g){let M=r.createLinearGradient(d,f,d,f+x);M.addColorStop(0,"#ffc978"),M.addColorStop(1,"#8a4a16"),r.fillStyle=M,r.fillRect(d,f,p,x),o.fillStyle="#ffb85c",o.fillRect(d,f,p,x),o.fillStyle="rgba(255,220,150,0.9)",o.fillRect(d,f,p,x*.45)}else r.fillStyle="#0a0d12",r.fillRect(d,f,p,x),r.fillStyle="rgba(70,90,110,0.25)",r.fillRect(d,f,p*.35,x);m&&(r.fillStyle="#4a3826",r.save(),r.translate(d+p/2,f+x/2),r.rotate(.06*(Math.random()-.5)),r.fillRect(-p/2-6,-x/4,p+12,10),r.rotate(-.35),r.fillRect(-p/2-6,-x/4+14,p+12,10),r.restore()),r.fillStyle="rgba(0,0,0,0.3)",r.fillRect(d-6,f+x+4,p+12,4)}let l=new _i(n),h=new _i(a);for(let u of[l,h])u.colorSpace=we,u.wrapS=u.wrapT=Es,u.anisotropy=4;return{map:l,em:h}}function T_(s,t){let i=document.createElement("canvas");i.width=i.height=2048;let n=i.getContext("2d"),r=u=>(u+_n/2)/_n*2048,a=u=>u/_n*2048,o=s.ground;n.fillStyle=o.asphalt,n.fillRect(0,0,2048,2048);for(let u=0;u<26e3;u++)n.fillStyle=Math.random()<.5?"rgba(255,255,255,0.022)":"rgba(0,0,0,0.05)",n.fillRect(B(2048),B(2048),B(1,3),B(1,3));for(let[u,c]of t.centers){let d=r(u-t.block/2),f=r(c-t.block/2),p=a(t.block);n.fillStyle=o.sidewalk,n.fillRect(d,f,p,p),n.fillStyle="rgba(0,0,0,0.18)",n.fillRect(d,f,p,3),n.fillRect(d,f,3,p),n.strokeStyle="rgba(0,0,0,0.25)",n.lineWidth=1;for(let x=1;x<6;x++)n.beginPath(),n.moveTo(d+p/6*x,f),n.lineTo(d+p/6*x,f+p),n.stroke(),n.beginPath(),n.moveTo(d,f+p/6*x),n.lineTo(d+p,f+p/6*x),n.stroke()}for(let u of t.streets){let c=r(u);n.fillStyle=o.line;for(let d=-He;d<He;d+=7)n.fillRect(c-a(.18),r(d),a(.36),a(3.4)),n.fillRect(r(d),c-a(.18),a(3.4),a(.36))}for(let u of t.streets)for(let c of t.streets){if(Math.random()<.45)continue;let d=r(u),f=r(c);n.fillStyle=o.crosswalk;for(let p=-3;p<=3;p++)n.fillRect(d+a(p*1.1),f-a(9),a(.55),a(3.4)),n.fillRect(d+a(p*1.1),f+a(5.6),a(.55),a(3.4)),n.fillRect(d-a(9),f+a(p*1.1),a(3.4),a(.55)),n.fillRect(d+a(5.6),f+a(p*1.1),a(3.4),a(.55))}for(let u=0;u<130;u++){let c=B(2048),d=B(2048),f=B(8,46);n.fillStyle="rgba(0,0,0,"+B(.08,.2).toFixed(2)+")",n.beginPath(),n.ellipse(c,d,f,f*B(.5,1),B(6.28),0,6.28),n.fill()}n.strokeStyle="rgba(0,0,0,0.28)";for(let u=0;u<60;u++){n.lineWidth=B(1,2);let c=B(2048),d=B(2048);n.beginPath(),n.moveTo(c,d);for(let f=0;f<6;f++)c+=B(-60,60),d+=B(-60,60),n.lineTo(c,d);n.stroke()}let l=n.createRadialGradient(2048/2,2048/2,2048*.32,2048/2,2048/2,2048*.52);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.55)"),n.fillStyle=l,n.fillRect(0,0,2048,2048);let h=new _i(i);return h.colorSpace=we,h.anisotropy=8,h}function A_(s,t,e,i,n){let r=s.attributes.uv,a=[[i,e],[i,e],[t,i],[t,i],[t,e],[t,e]];for(let o=0;o<6;o++){let[l,h]=a[o];for(let u=0;u<4;u++){let c=o*4+u;r.setXY(c,r.getX(c)*(l/n),r.getY(c)*(h/n))}}}function Gi(s,t,e,i,n,r,a,o=0){let l=new be(s,t,e);o&&l.rotateY(o),l.translate(i,n,r);let h=l.attributes.position.count,u=new Float32Array(h*3),c=new xt(a);for(let d=0;d<h;d++)u[d*3]=c.r,u[d*3+1]=c.g,u[d*3+2]=c.b;return l.setAttribute("color",new Xe(u,3)),l}function R_(s,t){let e=w_(t),{block:i,cell:n,streets:r,centers:a,spawn:o}=e,l=[],h=new ci,u=[],c=[],d=(R,I,L)=>Math.hypot(R-o.x,I-o.z)<L,f=T_(t,e),p=new oe(new Ri(_n,_n),new Ee({map:f,bumpMap:f,bumpScale:.05,roughness:.6,metalness:.08,envMapIntensity:.85}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,h.add(p),u.push(p);let x=t.facades.map(R=>E_(R,t.facadeLit)),g=x.map(()=>[]),m=[];for(let[R,I]of a){if(Math.random()<t.rubbleChance){for(let z=0;z<Hr(4,7);z++){let G=B(.6,2);m.push(Gi(G,G*B(.5,.9),G*B(.7,1.3),R+B(-i*.34,i*.34),G*.3,I+B(-i*.34,i*.34),Kt(["#3c3d40","#46423a","#323438"])))}continue}let O=Kt(t.layouts),C=(z,G,W,tt,q,Q)=>{let et=B(q,Q)*t.heightMul,yt=Math.max(3,3*Math.round(et/3)),Nt=new be(W,yt,tt);A_(Nt,W,yt,tt,b_),Nt.translate(z,yt/2,G),g[Hr(0,g.length-1)].push(Nt),l.push({minX:z-W/2,maxX:z+W/2,minZ:G-tt/2,maxZ:G+tt/2})};if(O==="tower")C(R,I,B(.62,.85)*i,B(.62,.85)*i,18,33);else if(O==="slabs"){let z=Math.random()<.5;for(let G of[-.25*i,.25*i])z?C(R+G,I,B(.35,.45)*i,B(.7,.89)*i,9,21):C(R,I+G,B(.7,.89)*i,B(.35,.45)*i,9,21)}else if(O==="lshape")C(R-.19*i,I,B(.42,.5)*i,B(.77,.92)*i,9,18),C(R+.27*i,I-.27*i,B(.3,.42)*i,B(.38,.46)*i,6,14);else{let z=Hr(2,3);for(let G=0;G<z;G++)C(R+B(-.3,.3)*i,I+B(-.3,.3)*i,B(.27,.46)*i,B(.27,.46)*i,6,13)}}for(let R=0;R<g.length;R++){if(!g[R].length)continue;let I=Ws(g[R],!1);g[R].forEach(C=>C.dispose());let L=new Ee({map:x[R].map,bumpMap:x[R].map,bumpScale:.035,emissiveMap:x[R].em,emissive:16777215,emissiveIntensity:.75,roughness:.9,metalness:0,envMapIntensity:.45}),O=new oe(I,L);O.castShadow=!0,O.receiveShadow=!0,h.add(O),u.push(O)}let M=["#5a3a30","#4a4a52","#54503c","#3c4a44","#5a2f2f","#3e4450","#565060"],T=(R,I,L)=>{let O=(L?0:Math.PI/2)+B(-.09,.09),C=Kt(M);m.push(Gi(4.4,1,1.9,R,.62,I,C,O)),m.push(Gi(2.3,.75,1.72,R,1.42,I,"#10141a",O)),m.push(Gi(4.5,.22,2,R,.16,I,"#15161a",O));for(let[W,tt]of[[-1.4,.95],[1.4,.95],[-1.4,-.95],[1.4,-.95]]){let q=Math.cos(O),Q=Math.sin(O);m.push(Gi(.62,.62,.3,R+W*q-tt*Q,.31,I+W*Q+tt*q,"#0c0d10",O))}let z=L?2.6:1.5,G=L?1.5:2.6;l.push({minX:R-z,maxX:R+z,minZ:I-G,maxZ:I+G})};for(let R=0;R<t.cars;R++){let I=Kt(r),L=Math.random()<.5?"h":"v",O=Kt([-3.4,3.4]),C=B(-He+12,He-12),z=L==="h"?C:I+O,G=L==="h"?I+O:C;Math.abs(z)>He-4||Math.abs(G)>He-4||d(z,G,10)||T(z,G,L==="h")}for(let[R,I]of a)if(Math.random()<.35){let L=R+B(-.23,.23)*i,O=I+B(-.23,.23)*i;d(L,O,10)||T(L,O,Math.random()<.5)}let b=Math.min(6,n*.15);for(let R=0;R<t.barriers;R++){let I=Kt(r),L=Kt(r),O=Hr(2,4),C=Math.random()<.5;for(let z=0;z<O;z++){let G=C?I+(z-O/2)*2.15:I+Kt([-b,b]),W=C?L+Kt([-b,b]):L+(z-O/2)*2.15;Math.abs(G)>He||Math.abs(W)>He||d(G,W,9)||(m.push(Gi(2,.85,.5,G,.42,W,"#54565a",C?0:Math.PI/2)),l.push({minX:G-(C?1.05:.35),maxX:G+(C?1.05:.35),minZ:W-(C?.35:1.05),maxZ:W+(C?.35:1.05)}))}}let A=Math.min(6.4,n*.16),w=[];for(let R of r)for(let I of r){if(Math.random()<t.lamp.chance)continue;let L=Kt([-A,A]),O=Kt([-A,A]),C=R+L,z=I+O;Math.abs(C)>He||Math.abs(z)>He||(m.push(Gi(.16,5.2,.16,C,2.6,z,"#24262a")),m.push(Gi(1.4,.1,.12,C-Math.sign(L)*.7,5.15,z,"#24262a")),m.push(Gi(.5,.16,.28,C-Math.sign(L)*1.3,5.05,z,t.lamp.head)),w.push([C-Math.sign(L)*1.3,z]))}for(let R=0;R<t.debris;R++){let I=B(.14,.55),L=B(-He+5,He-5),O=B(-He+5,He-5);d(L,O,3)||m.push(Gi(I,I*.7,I*B(.6,1.4),L,I*.3,O,Kt(["#34352f","#3e3a32","#2c2d30","#453f35"])))}let _=He+12;for(let[R,I,L,O]of[[0,_+2,_n+10,4],[0,-_-2,_n+10,4],[_+2,0,4,_n+10],[-_-2,0,4,_n+10]])m.push(Gi(L,B(2.5,3.4),O,R,1.4,I,"#2c2d31")),l.push({minX:R-L/2,maxX:R+L/2,minZ:I-O/2,maxZ:I+O/2});let S=new oe(Ws(m,!1),new Ee({vertexColors:!0,roughness:.8,metalness:.2,envMapIntensity:.55}));m.forEach(R=>R.dispose()),S.castShadow=!0,S.receiveShadow=!0,h.add(S),u.push(S);let U=w.sort(()=>Math.random()-.5).slice(0,t.lamp.max);for(let[R,I]of U){let L=new dn(t.lamp.color,t.lamp.intensity,t.lamp.distance,2);L.position.set(R,4.95,I),L.userData.base=t.lamp.intensity,L.userData.off=0,L.userData.t=B(10),c.push(L)}return{group:h,colliders:l,hitMeshes:u,lampLights:c,layout:e}}function C_(s){let t=new Set;s.traverse(e=>{e.geometry&&e.geometry.dispose();let i=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let n of i){for(let r of["map","bumpMap","emissiveMap","roughnessMap"])n[r]&&t.add(n[r]);n.dispose()}});for(let e of t)e.dispose()}function xd(s,t,e=Vr(Zc)){let i={map:e,group:null,colliders:[],hitMeshes:[],lampLights:[],streets:[],blockCenters:[],half:He,spawn:{x:20,z:20,yaw:Math.PI*.75},update(n){let r=i.lampLights;for(let a=0;a<r.length;a++){let o=r[a];if(o.userData.t+=n,o.userData.off>0){o.userData.off-=n,o.intensity=0;continue}Math.random()<.004&&(o.userData.off=B(.06,.5)),o.intensity=o.userData.base*(.86+.14*Math.sin(o.userData.t*7.3+a*2.1))}},rebuild(n){let r=n||i.map;if(r===i.map&&i.group)return i;i.group&&(s.remove(i.group),C_(i.group));for(let o of i.lampLights)s.remove(o),o.dispose&&o.dispose();let a=R_(s,r);s.add(a.group),i.group=a.group,i.colliders.length=0,i.colliders.push(...a.colliders),i.hitMeshes.length=0,i.hitMeshes.push(...a.hitMeshes),i.lampLights.length=0;for(let o of a.lampLights)s.add(o),i.lampLights.push(o);return i.streets=a.layout.streets,i.blockCenters=a.layout.centers,i.spawn=a.layout.spawn,i.map=r,i}};return i.rebuild(e)}var I_=16.5,P_=5.6,L_=4.7,vd=7.3,yd=1.66,Jo=class{constructor(t,e){this.city=t,this.audio=e,this.pos=new N(20,0,20),this.vel=new N,this.vy=0,this.grounded=!0,this.yaw=Math.PI*.75,this.pitch=0,this.hp=100,this.maxHp=100,this.speedMul=1,this.healMul=1,this.damageMul=1,this.dead=!1,this.invincible=!1,this.time=0,this.lastDamageAt=-99,this.bobPhase=0,this.bobAmp=0,this.sprintAmt=0,this._stepSign=1,this.deathT=0,this.onDamage=null,this.onDeath=null,this.onHeal=null,this._dir=new N}reset(t){let e=t||{x:20,z:20,yaw:Math.PI*.75};this.pos.set(e.x,0,e.z),this.vel.set(0,0,0),this.vy=0,this.grounded=!0,this.yaw=e.yaw??Math.PI*.75,this.pitch=0,this.maxHp=100,this.hp=this.maxHp,this.speedMul=1,this.healMul=1,this.damageMul=1,this.dead=!1,this.invincible=!1,this.time=0,this.lastDamageAt=-99,this.bobPhase=0,this.bobAmp=0,this.sprintAmt=0,this.deathT=0}update(t,e){if(this.time+=t,this.dead){this.deathT=Math.min(1,this.deathT+t*1.4);return}let i=typeof e.axisX=="number"&&typeof e.axisY=="number",n,r,a=1;if(i){n=e.axisX,r=e.axisY;let p=Math.hypot(n,r);a=Math.min(1,p),p>1e-4&&(n/=p,r/=p)}else n=(e.right?1:0)-(e.left?1:0),r=(e.fwd?1:0)-(e.back?1:0);let o=Math.hypot(n,r),l=0,h=0;if(o>0){i||(n/=o,r/=o);let p=Math.sin(this.yaw),x=Math.cos(this.yaw),g=-p,m=-x,M=x,T=-p,b=(e.sprint&&r>.2?vd:L_)*this.speedMul*a;l=(g*r+M*n)*b,h=(m*r+T*n)*b}this.vel.x=pe(this.vel.x,l,14,t),this.vel.z=pe(this.vel.z,h,14,t);let u=e.sprint&&r>.2&&o>0&&this.grounded&&!this.dead;this.sprintAmt=pe(this.sprintAmt,u?1:0,6,t),this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,e.jumpQueued&&this.grounded&&(this.vy=P_,this.grounded=!1),this.vy-=I_*t,this.pos.y+=this.vy*t,this.pos.y<=0&&(this.pos.y=0,this.vy=0,this.grounded=!0),this.pos.x=Bt(this.pos.x,-108,108),this.pos.z=Bt(this.pos.z,-108,108),On(this.pos,.5,this.city.colliders);let c=Math.hypot(this.vel.x,this.vel.z),d=this.grounded?Math.min(c/vd,1):0;this.bobAmp=pe(this.bobAmp,d,8,t),this.bobPhase+=t*(1.9*c+(c>.1?1.5:0));let f=Math.sin(this.bobPhase*2);this.grounded&&c>1.2&&this._stepSign>0&&f<0&&this.audio.footstep(e.sprint?1.4:.8),this._stepSign=f>=0?1:-1,this.time-this.lastDamageAt>6&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+6*t),this.onHeal&&this.onHeal(this.hp,this.maxHp))}getEyePos(t){t=t||new N;let e=Math.sin(this.bobPhase*2)*.042*this.bobAmp,i=yd-this.deathT*(yd-.35);return t.set(this.pos.x,this.pos.y+i+e,this.pos.z)}damage(t,e){this.dead||this.invincible||(this.hp=Math.max(0,this.hp-t*this.damageMul),this.lastDamageAt=this.time,this.onDamage&&this.onDamage(t,e),this.hp<=0&&(this.dead=!0,this.onDeath&&this.onDeath()))}heal(t){return this.dead||this.hp>=this.maxHp?!1:(this.hp=Math.min(this.maxHp,this.hp+t*this.healMul),this.onHeal&&this.onHeal(this.hp,this.maxHp),!0)}};var Wr=[{id:"pistol",name:"PISTOLE",auto:!1,dmg:34,head:2.5,rate:5.5,magSize:12,reserveStart:1/0,spreadBase:.8,bloom:.5,maxBloom:2.6,kick:.012,reload:1.15,adsFov:60,pellets:1,falloff:null,hip:[.22,-.21,-.42],ads:[0,-.148,-.33]},{id:"rifle",name:"\xDATO\u010CN\xC1 PU\u0160KA",auto:!0,dmg:26,head:2.4,rate:9.5,magSize:30,reserveStart:120,spreadBase:.7,bloom:.42,maxBloom:3.4,kick:.0085,reload:1.7,adsFov:55,pellets:1,falloff:null,hip:[.2,-.185,-.46],ads:[0,-.13,-.31]},{id:"shotgun",name:"BROKOVNICE",auto:!1,dmg:16,head:1.7,rate:1.35,magSize:6,reserveStart:30,spreadBase:3.4,bloom:1,maxBloom:2.2,kick:.05,reload:2.2,adsFov:62,pellets:8,falloff:s=>Bt(1-(s-8)/26,.15,1),hip:[.21,-.2,-.5],ads:[0,-.152,-.38]}],D_=Math.PI/180,Sd=new Ee({color:2829875,roughness:.55,metalness:.55}),Bn=new Ee({color:1513500,roughness:.7,metalness:.3}),Md=new Ee({color:4863268,roughness:.85,metalness:0});function Li(s,t,e,i,n,r,a,o){let l=new oe(new be(t,e,i),o||Sd);return l.position.set(n,r,a),s.add(l),l}function N_(s,t,e,i){let n=new oe(new hn(.017,.021,.085,10),Bn);n.rotation.x=Math.PI/2,n.position.set(t,e,i),s.add(n);let r=new oe(new Jn(.021,.004,6,12),Sd);r.position.set(t,e,i-.044),s.add(r);let a=new qe({color:16774092,toneMapped:!1}),o=new oe(new un(.017,8,6),a);o.position.set(t,e,i-.048),s.add(o);let l=new te;return l.position.set(t,e,i-.052),s.add(l),{mount:l,lens:o}}function U_(s){let t=new ci,e=-.5,i=0,n=-.065,r=-.18;s==="pistol"?(Li(t,.05,.09,.26,0,.02,-.1),Li(t,.044,.05,.3,0,.05,-.12,Bn),Li(t,.045,.13,.06,0,-.06,0,Bn),e=-.28,n=-.055,r=-.17):s==="rifle"?(Li(t,.055,.085,.5,0,0,-.18),Li(t,.04,.04,.34,0,.005,-.55,Bn),Li(t,.05,.16,.07,0,-.11,-.06,Bn),Li(t,.05,.1,.18,0,-.03,.14,Bn),Li(t,.02,.05,.02,0,.07,-.3,Bn),e=-.74,n=-.055,r=-.52):(Li(t,.065,.075,.62,0,.01,-.2),Li(t,.055,.055,.3,0,-.06,-.32,Md),Li(t,.06,.11,.2,0,-.04,.16,Md),Li(t,.07,.07,.12,0,.015,-.02,Bn),e=-.53,n=-.05,r=-.42);let a=new te;a.position.set(0,.02,e),t.add(a);let o=N_(t,i,n,r);return t.traverse(l=>{l.isMesh&&(l.castShadow=!1,l.receiveShadow=!1)}),{group:t,muzzle:a,flash:o}}var Ko=class{constructor({camera:t,scene:e,horde:i,city:n,effects:r,audio:a,hud:o,player:l,barrels:h,drones:u}){this.camera=t,this.scene=e,this.horde=i,this.city=n,this.effects=r,this.audio=a,this.hud=o,this.player=l,this.barrels=h||null,this.drones=u||null,this.state=Wr.map(c=>({mag:c.magSize,reserve:c.reserveStart})),this.cur=1,this.bloom=0,this.recoilP=0,this.recoilY=0,this.nextShotAt=0,this.reloadT=0,this.reloadTotal=0,this.switchT=0,this.switchFrom=-1,this.pendingSwitch=-1,this.wasFiring=!1,this.wantReload=!1,this.wantSwitch=-1,this.adsAmount=0,this.shotsFired=0,this.shotsHit=0,this.damageMul=1,this.headMul=1,this.reloadMul=1,this.ammoMul=1,this.raycaster=new Ar,this.raycaster.far=140,this.root=new ci,t.add(this.root),this.vms=Wr.map(c=>{let d=U_(c.id);return d.group.visible=!1,this.root.add(d.group),d}),this.vms[this.cur].group.visible=!0,this.flashlightOn=!0;try{let c=localStorage.getItem("mm_flash");c!==null&&(this.flashlightOn=c!=="0")}catch{}this.flashlight=new wr(16773586,440,48,.44,.6,1.35),this.flashlight.castShadow=!1,this._attachFlashlight(),this.setFlashlight(this.flashlightOn),this.muzzleLight=new dn(16761963,0,16,2),e.add(this.muzzleLight),this.flashSprite=r.makeFlashSprite(),e.add(this.flashSprite),this.flashT=0,this.refreshTargets(),this._v1=new N,this._v2=new N,this._v3=new N,this._end=new N,this.swayX=0,this.swayY=0,this.time=0,this.updateHud()}get def(){return Wr[this.cur]}get st(){return this.state[this.cur]}_attachFlashlight(){let t=this.vms[this.cur];t.group.add(this.flashlight),t.group.add(this.flashlight.target);let e=t.flash.mount.position;this.flashlight.position.copy(e),this.flashlight.target.position.set(e.x,e.y-.5,e.z-9),this.flashlight.visible=this.flashlightOn}toggleFlashlight(){return this.setFlashlight(!this.flashlightOn),this.audio.flashClick&&this.audio.flashClick(this.flashlightOn),this.flashlightOn}setFlashlight(t){this.flashlightOn=!!t,this.flashlight&&(this.flashlight.visible=this.flashlightOn);for(let e of this.vms)e.flash&&e.flash.lens&&e.flash.lens.material.color.setHex(this.flashlightOn?16774092:2761752);this.hud.setFlash&&this.hud.setFlash(this.flashlightOn);try{localStorage.setItem("mm_flash",this.flashlightOn?"1":"0")}catch{}}reset(){this.state=Wr.map(t=>({mag:t.magSize,reserve:t.reserveStart})),this.cur=1,this.bloom=0,this.recoilP=0,this.recoilY=0,this.nextShotAt=0,this.reloadT=0,this.switchT=0,this.pendingSwitch=-1,this.wasFiring=!1,this.adsAmount=0,this.shotsFired=0,this.shotsHit=0,this.damageMul=1,this.headMul=1,this.reloadMul=1,this.ammoMul=1,this.vms.forEach((t,e)=>t.group.visible=e===this.cur),this._attachFlashlight(),this.updateHud()}updateHud(){let t=this.def,e=this.st;this.hud.setAmmo(e.mag,e.reserve,t.name)}addSway(t,e){this.swayX=Bt(this.swayX+t*4e-4,-.05,.05),this.swayY=Bt(this.swayY+e*4e-4,-.04,.04)}addReserve(t,e){let i=Wr.findIndex(r=>r.id===t);if(i<0)return;let n=this.state[i];n.reserve!==1/0&&(n.reserve=Math.min(999,n.reserve+Math.round(e*this.ammoMul)),this.updateHud())}magLowTotal(){return this.state[1].reserve+this.state[1].mag}refreshTargets(){this.targets=[...this.horde.hitMeshes,...this.city.hitMeshes],this.drones&&this.targets.push(this.drones.hull),this.barrels&&this.targets.push(this.barrels.mesh)}update(t,e,i,n){this.time+=t;let r=this.def,a=this.st,o=i.ads&&this.reloadT<=0&&this.switchT<=0;if(this.adsAmount=pe(this.adsAmount,o?1:0,11,e),this.bloom=Math.max(0,this.bloom-7*t),this.recoilP=pe(this.recoilP,0,10,e),this.recoilY=pe(this.recoilY,0,10,e),this.swayX=pe(this.swayX,0,7,e),this.swayY=pe(this.swayY,0,7,e),this.reloadT>0){if(this.reloadT-=t,this.reloadT<=0){let T=r.magSize-a.mag,b=a.reserve===1/0?T:Math.min(T,a.reserve);a.mag+=b,a.reserve!==1/0&&(a.reserve-=b),this.updateHud()}}else this.wantReload&&a.mag<r.magSize&&(a.reserve>0||a.reserve===1/0)&&this.startReload();this.wantReload=!1,this.wantSwitch>=0&&this.wantSwitch!==this.cur&&(this.pendingSwitch=this.wantSwitch,this.switchT=.42,this.switchFrom=this.cur,this.reloadT=0,this.audio.dryFire()),this.wantSwitch=-1,this.switchT>0&&(this.switchT-=t,this.switchT<=.21&&this.pendingSwitch>=0&&(this.vms[this.cur].group.visible=!1,this.cur=this.pendingSwitch,this.pendingSwitch=-1,this.vms[this.cur].group.visible=!0,this._attachFlashlight(),this.updateHud()),this.switchT<0&&(this.switchT=0));let l=this.reloadT<=0&&this.switchT<=0,h=i.firing&&l,u=h&&!this.wasFiring;if(this.wasFiring=h,h&&a.mag<=0)u&&(this.audio.dryFire(),(a.reserve>0||a.reserve===1/0)&&this.startReload());else if(h&&(r.auto||u)){let T=1/r.rate;this.nextShotAt<n-T&&(this.nextShotAt=n);let b=0;for(;this.nextShotAt<=n&&a.mag>0&&b++<8;)this.fireOne(i),this.nextShotAt+=T}else i.firing||n-this.nextShotAt>.4&&(this.nextShotAt=n);let c=this.vms[this.cur].group,d=r.hip,f=r.ads,p=this.adsAmount,x=gn(d[0],f[0],p),g=gn(d[1],f[1],p),m=gn(d[2],f[2],p),M=this.player.bobAmp;if(x+=Math.cos(this.player.bobPhase)*.011*M*(1-p*.8),g+=Math.sin(this.player.bobPhase*2)*.009*M*(1-p*.8),x+=this.swayX*(1-p*.7),g+=this.swayY*(1-p*.7),this.reloadT>0){let T=1-this.reloadT/Math.max(this.reloadTotal,.001),b=Math.sin(T*Math.PI);g-=b*.12,c.rotation.x=b*.55}else if(this.switchT>0){let T=this.switchT/.42;g-=Math.sin(T*Math.PI)*.22,c.rotation.x=Math.sin(T*Math.PI)*.7}else c.rotation.x=pe(c.rotation.x,0,12,e);c.position.set(x,g+this.recoilP*.6,m+this.recoilP*.35),this.flashT>0&&(this.flashT-=e,this.muzzleLight.intensity=Math.max(0,this.flashT/.05)*55,this.flashSprite.visible=this.flashT>0,this.flashT<=0&&(this.muzzleLight.intensity=0))}startReload(){if(this.reloadT>0||this.switchT>0)return;let t=this.def,e=this.st;e.mag>=t.magSize||e.reserve<=0&&e.reserve!==1/0||(this.reloadT=t.reload*this.reloadMul,this.reloadTotal=this.reloadT,this.audio.reloadSeq(t.id))}muzzleWorld(t){return this.vms[this.cur].muzzle.getWorldPosition(t),t}fireOne(t){let e=this.def,i=this.st;i.mag--,this.shotsFired++,this.updateHud();let n=(e.spreadBase+this.bloom)*(1-this.adsAmount*.65)+t.movement*1.1*(1-this.adsAmount*.5);this.bloom=Math.min(e.maxBloom,this.bloom+e.bloom);let r=n*D_;this.recoilP+=e.kick*B(.85,1.2),this.recoilY+=(Math.random()-.5)*e.kick*.6,this.audio.shot(e.id),this.effects.addTrauma(e.id==="shotgun"?.22:.1);let a=this.muzzleWorld(this._v3);this.muzzleLight.position.copy(a),this.muzzleLight.intensity=55,this.flashT=.05,this.flashSprite.position.copy(a),this.flashSprite.quaternion.copy(this.camera.quaternion),this.flashSprite.rotateZ(B(Math.PI*2));let o=e.id==="shotgun"?.42:.26;this.flashSprite.scale.set(o,o,o),this.flashSprite.visible=!0,this.effects.muzzleSmoke(a,2);let l=this.camera.getWorldPosition(this._v1),h=this.camera.quaternion;this.effects.ejectShell(a,h);let u=!1,c=new Map;for(let d=0;d<e.pellets;d++){let[f,p]=gd(r),x=this._v2.set(f,p,-1).normalize().applyQuaternion(h).normalize();this.raycaster.set(l,x);let g=this.raycaster.intersectObjects(this.targets,!1),m=null,M=null,T=!1;for(let A of g)if(A.object.userData&&A.object.userData.part){let w=this.horde.zombies[A.instanceId];if(w&&w.state!=="dead"&&w.state!=="dying"&&w.state!=="rise"){m=A,M=w,T=A.object.userData.part==="head";break}}else{m=A;break}let b=this._end;if(m){b.copy(m.point);let A=m.distance,w=m.object.userData&&m.object.userData.barrels;if(w)this.effects.sparks(m.point,4),this.audio.impactDirt(Bt(1-A/50,.2,1),0),w.hit(m.instanceId,m.point);else if(m.object.userData&&m.object.userData.drone&&this.drones){let _=this.drones.hit(m.instanceId,e.dmg*this.damageMul,m.point,x);_&&(u=!0,this.effects.sparks(m.point,_==="kill"?9:4),this.audio.impactDirt(Bt(1-A/50,.2,1),0),this.hud.hitmarker(!1,_==="kill"))}else if(M){let _=e.dmg*this.damageMul*(T?e.head*this.headMul:1);e.falloff&&(_*=e.falloff(A)),u=!0;let S=c.get(M);S?(S.dmg+=_,S.head=S.head||T,S.point.copy(m.point)):c.set(M,{dmg:_,head:T,kill:!1,point:m.point.clone()});let U=this.horde.damage(M,_,T,m.point,x);if(this.effects.blood(m.point,T?10:6,x),U==="kill"){let R=c.get(M);R&&(R.kill=!0),this.hud.hitmarker(T,!0),this.effects.hitStop(T?.055:.038,.3)}else this.hud.hitmarker(T,!1);T?this.audio.headshotHit(1,0):this.audio.fleshHit(1,0)}else this.effects.dust(m.point,4),this.effects.sparks(m.point,2),this.audio.impactDirt(Bt(1-A/50,.2,1),0)}else b.copy(l).addScaledVector(x,90);this.effects.tracer(a,b)}u&&this.shotsHit++;for(let d of c.values())this.hud.hitNumber&&this.hud.hitNumber(d.point,d.dmg,{head:d.head,kill:d.kill});i.mag===0&&(i.reserve>0||i.reserve===1/0)&&this.startReload()}};var $o=class{constructor(){this.ctx=null,this.master=null,this.sfx=null,this.ambient=null,this.music=null,this.droneBus=null,this.volume=.8,this.muted=!1,this._threat=-1,this._boss=!1,this._ambientBase=.8}init(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx.createDynamicsCompressor();e.threshold.value=-24,e.ratio.value=4,e.attack.value=.003,e.release.value=.25,e.connect(this.ctx.destination),this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.volume,this.master.connect(e),this.sfx=this.ctx.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.ambient=this.ctx.createGain(),this.ambient.gain.value=this._ambientBase,this.ambient.connect(this.master),this.music=this.ctx.createGain(),this.music.gain.value=1,this.music.connect(this.master),this.droneBus=this.ctx.createGain(),this.droneBus.gain.value=0,this.droneBus.connect(this.music);let i=this.ctx.createConvolver();i.buffer=this._impulse(1.4,2.4);let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=3400;let r=this.ctx.createGain();r.gain.value=.16,this.sfx.connect(r),r.connect(i),i.connect(n),n.connect(this.master);let a=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,a,this.ctx.sampleRate);let o=this.noise.getChannelData(0);for(let l=0;l<a;l++)o[l]=Math.random()*2-1;this._wind(),this._rain(),this._drone()}_impulse(t,e){let i=this.ctx.sampleRate,n=Math.max(1,Math.floor(i*t)),r=this.ctx.createBuffer(2,n,i);for(let a=0;a<2;a++){let o=r.getChannelData(a),l=0;for(let h=0;h<n;h++){let u=h/n;l+=(Math.random()*2-1-l)*.32,o[h]=l*Math.pow(1-u,e)}}return r}setVolume(t){this.volume=t,this.master&&!this.muted&&(this.master.gain.value=t)}toggleMute(){return this.muted=!this.muted,this.master&&(this.master.gain.value=this.muted?0:this.volume),this.muted}duck(t=.4,e=1.2){if(!this.ctx)return;let i=this.ctx.currentTime,n=Bt(t,.05,1);this.ambient.gain.cancelScheduledValues(i),this.music.gain.cancelScheduledValues(i),this.ambient.gain.setTargetAtTime(this._ambientBase*n,i,.05),this.music.gain.setTargetAtTime(n,i,.05),this.ambient.gain.setTargetAtTime(this._ambientBase,i+e,.35),this.music.gain.setTargetAtTime(1,i+e,.35)}setThreat(t,e=!1){if(!this.ctx)return;let n=Bt(t,0,1)*(e?.26:.18),r=this.ctx.currentTime;Math.abs(n-this._threat)>.004&&(this._threat=n,this.droneBus.gain.setTargetAtTime(n,r,.55)),e!==this._boss&&(this._boss=e,this._droneFilter.frequency.setTargetAtTime(e?420:240,r,.6))}_noiseSrc(){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t.playbackRate.value=.8+Math.random()*.4,t}_burst({dur:t=.1,peak:e=.5,filter:i="lowpass",f0:n=3e3,f1:r=300,q:a=1,pan:o=0,when:l=0,lp:h=0,bus:u=null}){if(!this.ctx)return;let c=this.ctx.currentTime+l,d=this._noiseSrc(),f=this.ctx.createBiquadFilter();f.type=i,f.Q.value=a,f.frequency.setValueAtTime(n,c),f.frequency.exponentialRampToValueAtTime(Math.max(r,30),c+t);let p=f;if(h>0){let m=this.ctx.createBiquadFilter();m.type="lowpass",m.frequency.value=h,f.connect(m),p=m}let x=this.ctx.createGain();x.gain.setValueAtTime(1e-4,c),x.gain.exponentialRampToValueAtTime(e,c+.004),x.gain.exponentialRampToValueAtTime(1e-4,c+t);let g=this.ctx.createStereoPanner();g.pan.value=o,d.connect(f),p.connect(x),x.connect(g).connect(u||this.sfx),d.start(c),d.stop(c+t+.05)}_tone({type:t="sine",f0:e=200,f1:i=60,dur:n=.2,peak:r=.3,pan:a=0,when:o=0,lp:l=0,bus:h=null}){if(!this.ctx)return;let u=this.ctx.currentTime+o,c=this.ctx.createOscillator();c.type=t,c.frequency.setValueAtTime(e,u),c.frequency.exponentialRampToValueAtTime(Math.max(i,20),u+n);let d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(r,u+.008),d.gain.exponentialRampToValueAtTime(1e-4,u+n);let f=this.ctx.createStereoPanner();if(f.pan.value=a,l>0){let p=this.ctx.createBiquadFilter();p.type="lowpass",p.frequency.value=l,c.connect(p).connect(d).connect(f).connect(h||this.sfx)}else c.connect(d).connect(f).connect(h||this.sfx);c.start(u),c.stop(u+n+.05)}shot(t){this.ctx&&(t==="pistol"?(this._burst({dur:.09,peak:.55,f0:5200,f1:500}),this._tone({type:"square",f0:320,f1:90,dur:.06,peak:.18})):t==="rifle"?(this._burst({dur:.11,peak:.6,f0:4200,f1:350}),this._tone({type:"square",f0:240,f1:70,dur:.08,peak:.22}),this._burst({dur:.05,peak:.25,f0:8e3,f1:2e3,when:.03})):(this._burst({dur:.28,peak:.75,f0:2400,f1:120}),this._tone({type:"sine",f0:95,f1:38,dur:.3,peak:.5}),this._burst({dur:.06,peak:.3,f0:7e3,f1:2500})))}dryFire(){this._burst({dur:.03,peak:.11,filter:"highpass",f0:2e3,f1:3e3})}grenadeThrow(){this.ctx&&(this._burst({dur:.1,peak:.06,filter:"bandpass",q:1.1,f0:1400,f1:500}),this._tone({type:"sine",f0:260,f1:150,dur:.09,peak:.025}))}reloadSeq(t){if(!this.ctx)return;let e=t==="shotgun"?4:3;for(let i=0;i<e;i++){let n=i/e*.85+.05;this._burst({dur:.035,peak:.09,filter:"bandpass",f0:1800+i*500,f1:900,q:6,when:n}),this._tone({type:"square",f0:700+i*120,f1:300,dur:.03,peak:.03,when:n})}}fleshHit(t=1,e=0){this._burst({dur:.09,peak:.22*t,f0:900,f1:150,pan:e}),this._tone({type:"sine",f0:170,f1:55,dur:.1,peak:.13*t,pan:e})}headshotHit(t=1,e=0){this._burst({dur:.05,peak:.2*t,filter:"highpass",f0:2500,f1:4e3,pan:e}),this._burst({dur:.12,peak:.23*t,f0:700,f1:120,pan:e}),this._tone({type:"sine",f0:140,f1:45,dur:.14,peak:.16*t,pan:e})}impactDirt(t=1,e=0,i=12e3){this._burst({dur:.06,peak:.1*t,f0:1400,f1:300,pan:e,lp:i})}growl(t=1,e=0,i=12e3){if(!this.ctx)return;let n=this.ctx.currentTime,r=.5+Math.random()*.6,a=this.ctx.createOscillator();a.type="sawtooth";let o=55+Math.random()*55;a.frequency.setValueAtTime(o,n),a.frequency.linearRampToValueAtTime(o*(.6+Math.random()*.5),n+r);let l=this.ctx.createOscillator();l.frequency.value=5+Math.random()*6;let h=this.ctx.createGain();h.gain.value=o*.25,l.connect(h).connect(a.frequency);let u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=220+Math.random()*200,u.Q.value=1.4;let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=i;let d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(.18*t,n+.1),d.gain.exponentialRampToValueAtTime(1e-4,n+r);let f=this.ctx.createStereoPanner();f.pan.value=e,a.connect(u),u.connect(c),c.connect(d).connect(f).connect(this.sfx),a.start(n),l.start(n),a.stop(n+r+.05),l.stop(n+r+.05),this._burst({dur:r*.8,peak:.035*t,f0:600,f1:200,pan:e,lp:i})}zombieDeath(t=1,e=0,i=12e3){this._tone({type:"sawtooth",f0:150,f1:40,dur:.55,peak:.16*t,pan:e,lp:i}),this._burst({dur:.4,peak:.1*t,f0:500,f1:100,pan:e,lp:i})}bite(t=1){this._burst({dur:.07,peak:.24*t,f0:1200,f1:200}),this._tone({type:"sawtooth",f0:180,f1:60,dur:.18,peak:.15*t})}playerHurt(){this._tone({type:"sawtooth",f0:150,f1:65,dur:.22,peak:.19}),this._burst({dur:.15,peak:.16,f0:700,f1:150})}playerDeath(){this.duck(.15,2.4),this._tone({type:"sawtooth",f0:120,f1:30,dur:1.4,peak:.22}),this._burst({dur:1,peak:.13,f0:400,f1:60})}heartbeat(){this._tone({type:"sine",f0:62,f1:40,dur:.12,peak:.3}),this._tone({type:"sine",f0:55,f1:35,dur:.12,peak:.22,when:.18})}footstep(t=1){this._burst({dur:.06,peak:.035*t,f0:500,f1:120})}pickup(){this._tone({type:"sine",f0:620,f1:940,dur:.12,peak:.1}),this._tone({type:"sine",f0:940,f1:1240,dur:.1,peak:.06,when:.09})}waveHorn(){this.duck(.45,2),this._tone({type:"sawtooth",f0:52,f1:50,dur:2.4,peak:.12}),this._tone({type:"sawtooth",f0:55.5,f1:53,dur:2.4,peak:.095}),this._burst({dur:2,peak:.05,f0:300,f1:120})}waveClear(){this.duck(.5,1.8),[110,138.6,164.8,220].forEach((t,e)=>{this._tone({type:"sine",f0:t,f1:t*.998,dur:2.3,peak:.05,when:e*.06})}),this._tone({type:"sine",f0:55,f1:50,dur:2.5,peak:.09})}uiStart(){this.duck(.5,1),this._tone({type:"sine",f0:90,f1:220,dur:.5,peak:.1}),this._burst({dur:.5,peak:.065,f0:800,f1:200})}zombieRise(t=1,e=0,i=12e3){this._burst({dur:.5,peak:.13*t,f0:350,f1:70,pan:e,lp:i})}thunder(t=.4){if(!this.ctx)return;let e=.12+t*1.5,i=.2/(1+t*1.6);this._burst({dur:1.4+t,peak:i,f0:300,f1:48,q:.8,when:e}),this._tone({type:"sine",f0:46,f1:26,dur:1.8+t,peak:i*.8,when:e})}bossRoar(){this.duck(.3,1.9),this._tone({type:"sawtooth",f0:72,f1:32,dur:1.5,peak:.22}),this._tone({type:"square",f0:54,f1:29,dur:1.3,peak:.12,when:.04}),this._burst({dur:1.1,peak:.12,f0:520,f1:70})}bossDeath(){this.duck(.2,2.6),this._tone({type:"sawtooth",f0:60,f1:20,dur:1.8,peak:.22}),this._burst({dur:1.5,peak:.16,f0:700,f1:60}),this._tone({type:"sine",f0:40,f1:22,dur:2,peak:.17,when:.1})}explosion(t,e){if(!this.ctx)return;let i=ns(t,e),n=i.vol;this.duck(.42,.9),this._burst({dur:.85,peak:.42*n,f0:1900,f1:42,q:.7,pan:i.pan,lp:i.cutoff}),this._tone({type:"sine",f0:98,f1:26,dur:.78,peak:.36*n,pan:i.pan}),this._burst({dur:.22,peak:.24*n,f0:7200,f1:800,pan:i.pan}),this._burst({dur:.55,peak:.11*n,f0:420,f1:55,pan:i.pan,when:.08})}flashClick(t){this.ctx&&(this._burst({filter:"highpass",dur:.035,peak:.11,f0:t?2800:1900,f1:t?1500:950,q:3}),this._tone({type:"square",f0:t?880:560,f1:t?620:380,dur:.03,peak:.045}))}droneSpawn(t,e){if(!this.ctx)return;let i=ns(t,e);this._tone({type:"sawtooth",f0:540,f1:240,dur:.75,peak:.12*i.vol,pan:i.pan,lp:1300}),this._tone({type:"square",f0:315,f1:165,dur:.55,peak:.06*i.vol,pan:i.pan,lp:950}),this._burst({dur:.5,peak:.09*i.vol,f0:1600,f1:520,q:2,pan:i.pan,lp:i.cutoff})}droneAlertAt(t,e,i=!1){if(!this.ctx)return;let n=ns(t,e);i?this._tone({type:"square",f0:1560,f1:1180,dur:.09,peak:.09*n.vol,pan:n.pan,lp:n.cutoff}):this._tone({type:"sine",f0:790,f1:540,dur:.24,peak:.09*n.vol,pan:n.pan,lp:n.cutoff})}_rain(){let t=this._noiseSrc(),e=this.ctx.createBiquadFilter();e.type="highpass",e.frequency.value=950,e.Q.value=.4;let i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=5200;let n=this.ctx.createGain();n.gain.value=.045,t.connect(e).connect(i).connect(n).connect(this.ambient),t.start()}_wind(){let t=this._noiseSrc(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=320;let i=this.ctx.createGain();i.gain.value=.05;let n=this.ctx.createOscillator();n.frequency.value=.13;let r=this.ctx.createGain();r.gain.value=.025,n.connect(r).connect(i.gain),t.connect(e).connect(i).connect(this.ambient),t.start(),n.start()}_drone(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime,i=t.createGain();i.gain.value=1;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=240,n.Q.value=.8,this._droneFilter=n;let r=t.createGain();r.gain.value=.8,i.connect(n),n.connect(r),r.connect(this.droneBus);let a=(d,f,p,x=0)=>{let g=t.createOscillator();g.type=d,g.frequency.value=f,g.detune.value=x;let m=t.createGain();return m.gain.value=p,g.connect(m),m.connect(i),g.start(e),g};a("sine",41.2,.5),a("sawtooth",82.4,.16,-6),a("sawtooth",123.5,.1,7);let o=this._noiseSrc(),l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=520,l.Q.value=.6;let h=t.createGain();h.gain.value=.05,o.connect(l),l.connect(h),h.connect(i),o.start(e);let u=t.createOscillator();u.frequency.value=.11;let c=t.createGain();c.gain.value=.18,u.connect(c),c.connect(r.gain),u.start(e)}},Jc=new N;function ns(s,t){t.getWorldDirection(Jc);let e=Jc.x,i=Jc.z,n=Math.hypot(e,i)||1,r=s.x-t.position.x,a=s.z-t.position.z,o=Math.hypot(r,a),l=1/(1+o*.09),h=Bt((r*-i+a*e)/(n*(o||1)),-1,1),u=Bt(12e3/(1+o*.16),700,12e3);return{vol:l,pan:h,dist:o,cutoff:u}}var F_={walker:{hp:100,speed:[2,2.8],dmg:12,reach:1.55,attackCd:1.2,scale:1,skin:["#5f7058","#6d7a5e","#57665a","#67795f"]},runner:{hp:60,speed:[4.2,5],dmg:9,reach:1.5,attackCd:.9,scale:.94,skin:["#7a5a4a","#8a6152","#6f4f42"]},brute:{hp:300,speed:[1.7,2],dmg:26,reach:2.15,attackCd:1.7,scale:1.4,skin:["#4a4a42","#55554a"]},boss:{hp:950,speed:[1.55,1.8],dmg:34,reach:2.5,attackCd:2,scale:1.8,skin:["#8a7d68"]}},bd={walker:{torso:[1,1,1],head:[1,1,1],arm:[1,1,1],leg:[1,1,1],lean:.14},runner:{torso:[.88,.94,.9],head:[.92,.94,.92],arm:[.86,1,.86],leg:[.94,1.02,.94],lean:.38},brute:{torso:[1.34,1.1,1.18],head:[1.14,1.08,1.14],arm:[1.34,1.02,1.34],leg:[1.3,1,1.3],lean:.22},boss:{torso:[1.22,1.16,1.12],head:[1.08,1.08,1.08],arm:[1.24,1.1,1.24],leg:[1.22,1.04,1.22],lean:.18}},ss=96,O_=.9,Qo=.42,B_=.55,Kc=.22,qs={torso:new be(.62,.78,.36),head:new be(.34,.36,.34),arm:new be(.18,.72,.18),leg:new be(.22,.84,.22)},jo=class{constructor(t,e,i,n,r){this.scene=t,this.city=e,this.player=i,this.effects=n,this.audio=r,this.zombies=new Array(ss).fill(null),this.free=[];for(let l=ss-1;l>=0;l--)this.free.push(l);let a=new Ee({color:16777215,roughness:.78,metalness:.02});this.meshes={};let o=[["torso",qs.torso],["head",qs.head],["armL",qs.arm],["armR",qs.arm],["legL",qs.leg],["legR",qs.leg]];for(let[l,h]of o){let u=new ke(h,a,ss);u.instanceMatrix.setUsage(di),u.castShadow=!0,u.frustumCulled=!1,u.userData.part=l==="head"?"head":"body",u.userData.horde=this;let c=new xt(1,1,1);for(let d=0;d<ss;d++)u.setColorAt(d,c);t.add(u),u.boundingSphere=new ri(new N(0,2,0),170),this.meshes[l]=u}this.hitMeshes=Object.values(this.meshes),this._base=new Array(ss).fill(null),this._dummy=new te,this._rootM=new Ht,this._partM=new Ht,this._finalM=new Ht,this._col=new xt,this._colFlash=new xt(1.7,.4,.32),this._zero=new Ht().makeScale(0,0,0),this._alive=0,this._growlGate=0,this._list=[],this._grid=new Map,this._cells=[],this._SEP_CELL=3.6,this.onDeath=null,this.hpScale=1,this.dmgScale=1,this.speedScale=1}get alive(){return this._alive}clear(){for(let t=0;t<ss;t++)this.zombies[t]&&this._freeSlot(t);this._alive=0}_freeSlot(t){this.zombies[t]=null,this._base[t]=null,this.free.push(t);for(let e in this.meshes)this.meshes[e].setMatrixAt(t,this._zero)}spawn(t,e,i){if(!this.free.length)return null;let n=F_[t],r=this.free.pop(),a=Kt(n.skin),l=t==="boss"?{head:new xt("#9a8b74"),torso:new xt("#5b2327"),armL:new xt("#7d6f5d"),armR:new xt("#7d6f5d"),legL:new xt("#1c1918"),legR:new xt("#1c1918")}:{head:new xt(a),torso:new xt(Kt(["#3a4048","#4a3a34","#33383a","#424138","#2f3a44","#513f3f"])),armL:new xt(a),armR:new xt(a),legL:new xt(Kt(["#26292e","#2e2a26","#23262b"])),legR:new xt(Kt(["#26292e","#2e2a26","#23262b"]))};this._base[r]=l;for(let h in l)this.meshes[h].setColorAt(r,l[h]);for(let h in this.meshes)this.meshes[h].instanceColor.needsUpdate=!0;return this.zombies[r]={idx:r,type:t,hp:n.hp*this.hpScale,maxHp:n.hp*this.hpScale,speed:B(n.speed[0],n.speed[1])*this.speedScale,dmg:n.dmg*this.dmgScale,reach:n.reach,attackCd:n.attackCd,scale:n.scale,pos:new N(e,0,i),yaw:B(Math.PI*2),state:"rise",t:0,riseFx:!1,phase:B(6.28),armOff:B(6.28),attackT:0,windup:0,staggerT:0,followT:0,dx:0,dz:1,dist:1,flash:0,fallT:0,fallDir:Math.random()<.5?1:-1,deadT:0,sinkY:0,detourT:0,detourDir:1,stuckT:0,lastX:e,lastZ:i,growlT:B(1.5,7)},this._alive++,this.zombies[r]}damage(t,e,i,n,r){if(!t||t.state==="dead"||t.state==="dying")return null;if(t.hp-=e,t.flash=1,t.type!=="brute"&&t.type!=="boss"&&r&&(t.pos.x+=r.x*.1,t.pos.z+=r.z*.1),t.staggerT=Math.max(t.staggerT,t.type==="brute"?.05:.16),t.hp<=0){t.state="dying",t.fallT=0,t.deadT=0,this._alive--,this.effects.blood(n,14,r),this.effects.bloodDecal(t.pos);let a=ns(t.pos,this._cam);return this.audio.zombieDeath(a.vol*1.6,a.pan),this.onDeath&&this.onDeath(t,i),"kill"}return"hit"}set camera(t){this._cam=t}update(t,e){let i=this.player.pos,n=this._cam,r=this._list;r.length=0;for(let c=0;c<ss;c++){let d=this.zombies[c];d&&r.push(d)}let a=this._grid,o=this._cells,l=this._SEP_CELL;for(let c=0;c<o.length;c++)o[c].length=0;a.clear();let h=0;for(let c of r){if(c.state==="dead"||c.state==="dying")continue;let d=(c.pos.x/l+64|0)*256+((c.pos.z/l+64|0)&255),f=a.get(d);f||(f=o[h]||(o[h]=[]),h++,a.set(d,f)),f.push(c)}for(let c of r){let d=i.x-c.pos.x,f=i.z-c.pos.z,p=Math.hypot(d,f)||1e-4;if(c.dx=d,c.dz=f,c.dist=p,c.state==="rise"){if(!c.riseFx){c.riseFx=!0,this.effects.dirtBurst(c.pos,12);let x=ns(c.pos,n);this.audio.zombieRise(x.vol*1.5,x.pan)}c.t+=t/O_,c.t>=1&&(c.t=1,c.state="chase")}else if(c.state==="chase"){c.yaw=Gr(c.yaw,Math.atan2(d,f),7,t),c.staggerT>0&&(c.staggerT-=t),c.followT>0&&(c.followT-=t);let x=d/p,g=f/p;if(c.detourT>0){c.detourT-=t;let R=c.detourDir*1.25,I=Math.cos(R),L=Math.sin(R),O=x*I-g*L,C=x*L+g*I;x=O,g=C}let m=c.speed*(c.staggerT>0?.3:1),M=0,T=0,b=c.pos.x/l+64|0,A=c.pos.z/l+64|0;for(let R=b-1;R<=b+1;R++)for(let I=A-1;I<=A+1;I++){let L=a.get(R*256+(I&255));if(L)for(let O=0;O<L.length;O++){let C=L[O];if(C===c)continue;let z=c.pos.x-C.pos.x,G=c.pos.z-C.pos.z,W=z*z+G*G,tt=.85*(c.scale+C.scale);if(W<tt*tt&&W>1e-6){let q=Math.sqrt(W),Q=(tt-q)/q;M+=z*Q,T+=G*Q}}}let w=x*m+M*3,_=g*m+T*3,S=Math.hypot(w,_),U=c.speed*1.45;S>U&&(w=w/S*U,_=_/S*U),c.pos.x+=w*t,c.pos.z+=_*t,On(c.pos,.4*c.scale,this.city.colliders),c.pos.x=Bt(c.pos.x,-106,106),c.pos.z=Bt(c.pos.z,-106,106),p<.95&&(c.pos.x-=d/p*(.95-p),c.pos.z-=f/p*(.95-p)),c.stuckT+=t,c.stuckT>.8&&(Math.hypot(c.pos.x-c.lastX,c.pos.z-c.lastZ)<.3&&p>c.reach+1.2&&(c.detourT=B(.5,.9),c.detourDir=Math.random()<.5?1:-1),c.stuckT=0,c.lastX=c.pos.x,c.lastZ=c.pos.z),c.phase+=t*c.speed*2.1*(c.staggerT>0?.4:1),c.attackT-=t,p<c.reach&&c.attackT<=0&&!this.player.dead&&(c.state="attack",c.windup=Qo)}else c.state==="attack"?(c.yaw=Gr(c.yaw,Math.atan2(d,f),10,t),c.windup-=t,c.pos.x+=d/p*t*.7,c.pos.z+=f/p*t*.7,c.windup<=0&&(p<c.reach+.5&&!this.player.dead&&(this.player.damage(c.dmg,c.pos),this.audio.bite(1)),c.state="chase",c.attackT=c.attackCd,c.followT=Kc)):c.state==="dying"?(c.fallT+=t/B_,c.fallT>=1&&(c.fallT=1,c.state="dead",c.deadT=0)):c.state==="dead"&&(c.deadT+=t,c.deadT>1.6&&(c.sinkY-=t*.55));if(c.flash>0&&(c.flash=Math.max(0,c.flash-t*6)),c.growlT-=t,c.growlT<=0&&(c.growlT=B(4,11),p<30&&e-this._growlGate>.5)){this._growlGate=e;let x=ns(c.pos,n);this.audio.growl(x.vol*1.3,x.pan)}}let u=!1;for(let c of r){let d=c.scale,f=bd[c.type]||bd.walker,p=0,x=0,g=0;if(c.state==="rise"){let I=Yc(c.t);p=-1.9*(1-I),x=.45*(1-I),g=Math.sin(c.t*9)*.1*(1-I)}else if(c.state==="dying")x=Yc(c.fallT)*1.5*c.fallDir;else if(c.state==="dead")x=1.5*c.fallDir,p=c.sinkY;else{if(x=f.lean,g=Math.sin(c.phase*.5+c.armOff)*.055,c.state==="attack")if(c.windup>.15){let I=Bt((Qo-c.windup)/(Qo-.15),0,1);x=f.lean-.34*I}else{let I=Bt(1-Math.max(c.windup,0)/.15,0,1);x=f.lean+.6*I}else c.followT>0&&(x=f.lean+.45*(c.followT/Kc));c.staggerT>0&&(x-=c.staggerT*1.1,g+=Math.sin(e*42+c.armOff)*c.staggerT*.55)}let m=0,M=0;if(c.state==="chase"||c.state==="attack"){let I=Math.atan2(c.dx,c.dz)-c.yaw;I=Math.atan2(Math.sin(I),Math.cos(I)),m=Bt(I,-.8,.8);let L=1.79*d+p,O=Math.atan2(L-(i.y+1.66),c.dist||1);M=Bt(O-x*.85,-.5,.4)}this._dummy.position.set(c.pos.x,p,c.pos.z),this._dummy.rotation.set(x,c.yaw,g,"YXZ"),this._dummy.scale.setScalar(d),this._dummy.updateMatrix(),this._rootM.copy(this._dummy.matrix);let T=Math.sin(c.phase),b=c.state==="chase"||c.state==="rise",A=-1.3+Math.sin(c.phase*.5+c.armOff)*.12;c.state==="attack"?c.windup>.15?A=gn(A,-2.7,Bt((Qo-c.windup)/.27,0,1)):A=gn(-2.7,-.5,1-Math.max(c.windup,0)/.15):c.followT>0&&(A=gn(-1.15,-.5,c.followT/Kc));let w=b?.55*(c.type==="runner"?1.25:1):.12,_=f.torso,S=f.head,U=f.arm,R=f.leg;if(this._writePart(c,"torso",0,1.24,0,0,Math.sin(c.phase*.5)*.03,0,1.24,Math.sin(c.phase*.5+.7)*.09,_[0],_[1],_[2]),this._writePart(c,"head",0,1.79,.02,M,0,0,1.79,m,S[0],S[1],S[2]),this._writePart(c,"armL",-.4,1.14,0,A+Math.sin(c.phase*.5+.4)*.08,0,-.4,1.5,0,U[0],U[1],U[2]),this._writePart(c,"armR",.4,1.14,0,A+Math.sin(c.phase*.5+2.1)*.08,0,.4,1.5,0,U[0],U[1],U[2]),this._writePart(c,"legL",-.16,.42,0,T*w,0,-.16,.86,0,R[0],R[1],R[2]),this._writePart(c,"legR",.16,.42,0,-T*w,0,.16,.86,0,R[0],R[1],R[2]),c.flash>0){u=!0;for(let I in this._base[c.idx])this._col.copy(this._base[c.idx][I]).lerp(this._colFlash,Math.min(1,c.flash)),this.meshes[I].setColorAt(c.idx,this._col)}}for(let c in this.meshes)this.meshes[c].instanceMatrix.needsUpdate=!0,u&&(this.meshes[c].instanceColor.needsUpdate=!0);for(let c of r)c.state==="dead"&&c.sinkY<-2.3&&this._freeSlot(c.idx)}_writePart(t,e,i,n,r,a,o,l=0,h=0,u=0,c=1,d=1,f=1){let p=i-l,x=n-h,g=r,m=Math.cos(a),M=Math.sin(a),T=Math.cos(u),b=Math.sin(u),A=Math.cos(o),w=Math.sin(o),_=this._partM.elements;_[0]=(T*A+b*M*w)*c,_[1]=m*w*c,_[2]=(T*M*w-b*A)*c,_[3]=0,_[4]=(b*M*A-T*w)*d,_[5]=m*A*d,_[6]=(b*w+T*M*A)*d,_[7]=0,_[8]=b*m*f,_[9]=-M*f,_[10]=T*m*f,_[11]=0,_[12]=l+p,_[13]=h+x*m-g*M,_[14]=x*M+g*m,_[15]=1,this._finalM.multiplyMatrices(this._rootM,this._partM),this.meshes[e].setMatrixAt(t.idx,this._finalM)}};var z_=30,Xr=6.4,k_=300;function H_(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#7d1a13"),i.addColorStop(.5,"#a52c1e"),i.addColorStop(1,"#6d1712"),e.fillStyle=i,e.fillRect(0,0,256,256);for(let r=0;r<170;r++)e.fillStyle="rgba(0,0,0,"+B(.04,.18).toFixed(2)+")",e.fillRect(B(256),B(256),B(1,4),B(5,34));e.fillStyle="#1a1311",e.fillRect(0,16,256,17),e.fillRect(0,221,256,17),e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(0,21,256,3),e.fillRect(0,226,256,3),e.save(),e.translate(0,256*.5-19),e.fillStyle="#e8b73a",e.fillRect(0,0,256,38),e.fillStyle="#171512";for(let r=-48;r<304;r+=38)e.beginPath(),e.moveTo(r,38),e.lineTo(r+20,0),e.lineTo(r+39,0),e.lineTo(r+19,38),e.closePath(),e.fill();e.restore();for(let r=0;r<70;r++){e.strokeStyle="rgba(28, 16, 11, "+B(.18,.5).toFixed(2)+")",e.lineWidth=B(1,2.2);let a=B(256),o=B(256);e.beginPath(),e.moveTo(a,o),e.lineTo(a+B(-22,22),o+B(-22,22)),e.stroke()}for(let r=0;r<26;r++)e.fillStyle="rgba(58, 34, 20, "+B(.15,.35).toFixed(2)+")",e.beginPath(),e.ellipse(B(256),B(256),B(2,9),B(2,7),B(6.28),0,6.28),e.fill();let n=new _i(t);return n.colorSpace=we,n.anisotropy=4,n}var tl=class{constructor(t,e,i,n,r,a,o,l){this.scene=t,this.city=e,this.horde=i,this.player=n,this.effects=r,this.audio=a,this.hud=o,this.camera=l,this.exploded=0,this._fuse=[],this._t=0,this._dummy=new te,this._zero=new Ht().makeScale(0,0,0),this._v=new N,this._v2=new N,this._build()}rebuild(){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.material.map.dispose(),this.material.dispose()),this.exploded=0,this._fuse.length=0,this._build()}_build(){let t=this._pickSpots(this.city.map.barrels||z_),e=new hn(.44,.46,1.05,14);e.translate(0,.525,0);let i=new Ee({map:H_(),roughness:.72,metalness:.24,emissive:9181712,emissiveIntensity:.3});this.material=i,this.mesh=new ke(e,i,Math.max(1,t.length)),this.mesh.instanceMatrix.setUsage(di),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.userData.barrels=this,this.mesh.boundingSphere=new ri(new N(0,2,0),200),this.scene.add(this.mesh),this.list=t.map((n,r)=>{let a={minX:n.x-.46,maxX:n.x+.46,minZ:n.z-.46,maxZ:n.z+.46};this.city.colliders.push(a);let o={i:r,x:n.x,z:n.z,alive:!0,phase:B(6.28),collider:a};return this._write(r,o),o}),this.list.length||this.mesh.setMatrixAt(0,this._zero),this.mesh.instanceMatrix.needsUpdate=!0}_pickSpots(t){let e=[],i=this.city,n=i.spawn||{x:this.player.pos.x,z:this.player.pos.z},r=i.half||100,a=i.blockCenters.length?(i.streets[1]-i.streets[0])*.325:9;for(let o=0;o<t*80&&e.length<t;o++){let l,h;if(Math.random()<.22){let[u,c]=Kt(i.blockCenters);l=u+B(-a,a),h=c+B(-a,a)}else{let u=Kt(i.streets),c=B(-r+14,r-14),d=Kt([-2.2,0,2.2]);Math.random()<.5?(l=c,h=u+d):(l=u+d,h=c)}Math.abs(l)>r-9||Math.abs(h)>r-9||Math.hypot(l-n.x,h-n.z)<10||Xs(l,h,this.city.colliders,1.15)||e.some(u=>Math.hypot(u.x-l,u.z-h)<5)||e.push({x:l,z:h})}return e}_write(t,e){this._dummy.position.set(e.x,0,e.z),this._dummy.rotation.set(0,e.phase,0),this._dummy.scale.setScalar(1),this._dummy.updateMatrix(),this.mesh.setMatrixAt(t,this._dummy.matrix)}_hide(t){this.mesh.setMatrixAt(t,this._zero),this.mesh.instanceMatrix.needsUpdate=!0}hit(t,e){let i=this.list[t];return!i||!i.alive?!1:(this.explode(t),!0)}explode(t){let e=this.list[t];if(!e||!e.alive)return;e.alive=!1,this._hide(t);let i=this.city.colliders.indexOf(e.collider);i>=0&&this.city.colliders.splice(i,1),this.exploded++;let n=this._v.set(e.x,.72,e.z);this.effects.explosion(n,1),this.effects.hitStop(.05,.22),this.audio.explosion&&this.audio.explosion(n,this.camera);let r=this.horde.zombies;for(let h=0;h<r.length;h++){let u=r[h];if(!u||u.state==="dead"||u.state==="dying")continue;let c=u.pos.x-e.x,d=u.pos.z-e.z,f=Math.hypot(c,d);if(f>Xr)continue;let p=1-f/Xr,x=k_*(.35+.65*p),g=f>.001?1/f:0,m=this.horde.damage(u,x,!1,u.pos.clone(),{x:c*g,y:.15,z:d*g});this._v2.set(u.pos.x,1.15*u.scale,u.pos.z),this.hud.hitNumber&&this.hud.hitNumber(this._v2,x,{kill:m==="kill"})}let a=this.player.pos.x-e.x,o=this.player.pos.z-e.z,l=Math.hypot(a,o);if(l<Xr*.92&&!this.player.dead){let h=1-l/(Xr*.92);this.player.damage(14+26*h,n)}for(let h=0;h<this.list.length;h++){if(h===t||!this.list[h].alive)continue;let u=this.list[h];Math.hypot(u.x-e.x,u.z-e.z)<Xr*.86&&(this._fuse.some(c=>c.i===h)||this._fuse.push({i:h,t:B(.06,.16)}))}}reset(){this._fuse.length=0,this.exploded=0;for(let t=0;t<this.list.length;t++){let e=this.list[t];e.alive||(e.alive=!0,this._write(t,e),this.city.colliders.indexOf(e.collider)<0&&this.city.colliders.push(e.collider))}this.mesh.instanceMatrix.needsUpdate=!0}update(t){for(let e=this._fuse.length-1;e>=0;e--){let i=this._fuse[e];i.t-=t,i.t<=0&&(this._fuse.splice(e,1),this.explode(i.i))}this._t+=t,this.material.emissiveIntensity=.28+.055*Math.sin(this._t*2.3)}};var $c={health:{color:4576378,size:.34},rifleAmmo:{color:15123034,size:.28},shells:{color:14709823,size:.28},grenade:{color:9411163,size:.3}},rs=24,el=class{constructor(t,e,i,n,r,a){this.player=e,this.weapons=i,this.audio=n,this.hud=r,this.grenades=a,this.slots=new Array(rs).fill(null),this.mesh=new ke(new be(1,1,1),new qe({color:16777215,toneMapped:!1,fog:!0}),rs),this.mesh.instanceMatrix.setUsage(di),this.mesh.frustumCulled=!1;let o=new xt(1,1,1);for(let l=0;l<rs;l++)this.mesh.setColorAt(l,o);t.add(this.mesh),this._free=[],this._dummy=new te,this._zero=new Ht().makeScale(0,0,0),this._col=new xt,this._dirty=!1;for(let l=rs-1;l>=0;l--)this._free.push(l),this.mesh.setMatrixAt(l,this._zero)}clear(){for(let t=0;t<rs;t++)this.slots[t]&&this._freeSlot(t);this._free=[];for(let t=rs-1;t>=0;t--)this._free.push(t)}_freeSlot(t){this.slots[t]=null,this.mesh.setMatrixAt(t,this._zero),this._free.push(t),this._dirty=!0}spawn(t,e,i){if(!this._free.length||!$c[t])return;let n=this._free.pop();this.slots[n]={type:t,x:e,z:i,life:25,phase:B(6.28)},this.mesh.setColorAt(n,this._col.set($c[t].color)),this.mesh.instanceColor.needsUpdate=!0,this._dirty=!0}update(t,e){let i=this.player.pos,n=!1;for(let r=0;r<rs;r++){let a=this.slots[r];if(!a)continue;if(n=!0,a.life-=t,a.life<=0){this._freeSlot(r);continue}let o=$c[a.type],l=a.life<5?Math.sin(e*12)>0?1:.4:1;this._dummy.position.set(a.x,.55+Math.sin(e*2.2+a.phase)*.12,a.z),this._dummy.rotation.set(.35,e*1.6+a.phase,.2,"YXZ"),this._dummy.scale.setScalar(o.size*l),this._dummy.updateMatrix(),this.mesh.setMatrixAt(r,this._dummy.matrix);let h=i.x-a.x,u=i.z-a.z;if(h*h+u*u<1.5*1.5&&!this.player.dead){let c=!1;a.type==="health"?c=this.player.heal(35):a.type==="rifleAmmo"?(this.weapons.addReserve("rifle",45),c=!0):a.type==="shells"?(this.weapons.addReserve("shotgun",10),c=!0):a.type==="grenade"&&(c=this.grenades.add(1)),c&&(this.audio.pickup(),this._freeSlot(r))}}(n||this._dirty)&&(this.mesh.instanceMatrix.needsUpdate=!0,this._dirty=!1)}};var Qc=[{id:"vitality",name:"OCELOV\xC9 J\xC1DRO",max:4,weight:1,desc:"+25 maxim\xE1ln\xEDho zdrav\xED. Okam\u017Eit\u011B si dopln\xED\u0161 25."},{id:"armor",name:"\u0160T\xCDT Z POPELA",max:3,weight:1,desc:"V\u0161echny z\xE1sahy ti uberou o 12 % m\xE9n\u011B zdrav\xED."},{id:"blood",name:"KRVEPLAVEC",max:2,weight:.9,desc:"V\u0161echno l\xE9\u010Den\xED je o 40 % siln\u011Bj\u0161\xED. Te\u010F +20 zdrav\xED."},{id:"reload",name:"RYCHL\xC9 RUCE",max:3,weight:1,desc:"P\u0159eb\xEDjen\xED je o 18 % rychlej\u0161\xED."},{id:"damage",name:"SMRT\xCDC\xCD Z\xC1SAH",max:3,weight:1,desc:"Ka\u017Ed\xE1 kulka ud\u011Bl\xE1 o 18 % v\u011Bt\u0161\xED po\u0161kozen\xED."},{id:"headshot",name:"LOVEC HLAV",max:2,weight:.9,desc:"St\u0159ely do hlavy ud\u011Blaj\xED o 45 % v\u011Bt\u0161\xED po\u0161kozen\xED."},{id:"speed",name:"LEHK\xC1 NOHA",max:3,weight:.9,desc:"Pohyb a sprint jsou o 8 % rychlej\u0161\xED."},{id:"scavenger",name:"Z\xC1SOBN\xCDK",max:2,weight:.9,desc:"Munice z drop\u016F a z\xE1silek je o 50 % v\u011Bt\u0161\xED."},{id:"supply",name:"POLN\xCD Z\xC1SOBY",max:1/0,weight:.35,desc:"Dopln\xED munici do pu\u0161ky i brokovnice. Opakovateln\xE9."},{id:"bandage",name:"OBVAZ",max:1/0,weight:.3,desc:"Okam\u017Eit\u011B dopln\xED 30 zdrav\xED. Opakovateln\xE9."},{id:"vigor",name:"POSILA",max:1/0,weight:.3,desc:"+5 maxim\xE1ln\xEDho zdrav\xED. Opakovateln\xE9."}],il=class{constructor({player:t,weapons:e}){this.player=t,this.weapons=e,this.stacks={},this.reset()}reset(){for(let t of Qc)this.stacks[t.id]=0}available(){return Qc.filter(t=>this.stacks[t.id]<t.max)}offer(t=3){let e=this.available().slice(),i=[];for(;i.length<t&&e.length>0;){let n=e.reduce((l,h)=>l+(h.weight||1),0),r=Math.random()*n,a=0;for(let l=0;l<e.length;l++){if(r-=e[l].weight||1,r<=0){a=l;break}a=l}let o=e.splice(a,1)[0];i.push({id:o.id,name:o.name,desc:o.desc,max:o.max,stacks:this.stacks[o.id]})}return i}take(t){let e=Qc.find(i=>i.id===t);return!e||this.stacks[t]>=e.max?!1:(this.stacks[t]++,this._apply(e),!0)}_apply(t){let e=this.player,i=this.weapons;switch(t.id){case"vitality":e.maxHp+=25,e.hp=Math.min(e.maxHp,e.hp+25),e.onHeal&&e.onHeal(e.hp,e.maxHp);break;case"armor":e.damageMul*=.88;break;case"blood":e.healMul*=1.4,e.heal(20);break;case"reload":i.reloadMul*=.82;break;case"damage":i.damageMul*=1.18;break;case"headshot":i.headMul*=1.45;break;case"speed":e.speedMul*=1.08;break;case"scavenger":i.ammoMul*=1.5;break;case"supply":i.addReserve("rifle",60),i.addReserve("shotgun",12);break;case"bandage":e.heal(30);break;case"vigor":e.maxHp+=5,e.hp=Math.min(e.maxHp,e.hp+5),e.onHeal&&e.onHeal(e.hp,e.maxHp);break}}};var Ys=new Ht,wd=new ii,Ed=new N,Td=new N,Ad=new xt,sl=class{constructor(t,e,i){this.cap=e,this.mesh=new ke(new Ri(1,1),new qe({blending:i,transparent:!0,depthWrite:!1,side:hi}),e),this.mesh.instanceMatrix.setUsage(di),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5;let n=new xt(1,1,1);for(let r=0;r<e;r++)this.mesh.setColorAt(r,n);this.free=[];for(let r=e-1;r>=0;r--)this.free.push(r),Ys.makeScale(0,0,0),this.mesh.setMatrixAt(r,Ys);this.parts=new Array(e).fill(null),t.add(this.mesh)}spawn(t,e,{life:i=.5,size:n=.1,color:r=16777215,gravity:a=0,drag:o=0,shrink:l=!0}){if(!this.free.length)return;let h=this.free.pop();this.parts[h]={pos:t.clone(),vel:e.clone(),life:i,maxLife:i,size:n,gravity:a,drag:o,shrink:l},this.mesh.setColorAt(h,Ad.set(r)),this._colorsDirty=!0}update(t,e){let i=!1;for(let n=0;n<this.cap;n++){let r=this.parts[n];if(!r)continue;if(i=!0,r.life-=t,r.life<=0){this.parts[n]=null,this.free.push(n),Ys.makeScale(0,0,0),this.mesh.setMatrixAt(n,Ys);continue}r.vel.y-=r.gravity*t,r.drag&&r.vel.multiplyScalar(Math.max(0,1-r.drag*t)),r.pos.addScaledVector(r.vel,t),r.pos.y<.02&&r.vel.y<0&&(r.pos.y=.02,r.vel.y*=-.25,r.vel.x*=.7,r.vel.z*=.7);let a=r.life/r.maxLife,o=r.shrink?r.size*(.35+.65*a):r.size;Td.copy(r.pos),wd.copy(e.quaternion),Ed.set(o,o,o),Ys.compose(Td,wd,Ed),this.mesh.setMatrixAt(n,Ys)}i&&(this.mesh.instanceMatrix.needsUpdate=!0),this._colorsDirty&&(this.mesh.instanceColor.needsUpdate=!0,this._colorsDirty=!1)}},qr=24,nl=40,Yr=48,rl=class{constructor(t){this.scene=t,this.solid=new sl(t,220,Un),this.add=new sl(t,120,Ji),this._dummy=new te,this._euler=new gi,this._qTmp=new ii,this._qYaw=new ii,this._qFlat=new ii().setFromEuler(new gi(-Math.PI/2,0,0)),this._axisY=new N(0,1,0),this._zero=new Ht().makeScale(0,0,0);let e=new be(.02,.02,1),i=new qe({color:16767392,transparent:!0,opacity:.65,blending:Ji,depthWrite:!1});this.tracerMesh=new ke(e,i,qr),this.tracerMesh.instanceMatrix.setUsage(di),this.tracerMesh.frustumCulled=!1,this.tracerMesh.renderOrder=6,this.tracerData=new Array(qr);for(let l=0;l<qr;l++)this.tracerData[l]={life:0},this.tracerMesh.setMatrixAt(l,this._zero);this._tracerNext=0,this._tracerDirty=!1,t.add(this.tracerMesh),this.shellMesh=new ke(new be(.022,.022,.055),new Ee({color:12950085,roughness:.38,metalness:.8}),nl),this.shellMesh.instanceMatrix.setUsage(di),this.shellMesh.frustumCulled=!1,this.shells=new Array(nl).fill(null),this._shellFree=[];for(let l=nl-1;l>=0;l--)this._shellFree.push(l),this.shellMesh.setMatrixAt(l,this._zero);this._shellDirty=!1,this._sR=new N,this._sU=new N,this._sB=new N,t.add(this.shellMesh),this.decalMesh=new ke(new vr(.5,10),new qe({color:16777215,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Yr),this.decalMesh.instanceMatrix.setUsage(di),this.decalMesh.frustumCulled=!1,this.decalMesh.renderOrder=1,this.decalData=new Array(Yr).fill(null);for(let l=0;l<Yr;l++)this.decalMesh.setMatrixAt(l,this._zero);this._decalI=0,this._decalDirty=!1,t.add(this.decalMesh);let n=document.createElement("canvas");n.width=n.height=64;let r=n.getContext("2d"),a=r.createRadialGradient(32,32,2,32,32,30);a.addColorStop(0,"rgba(255,240,200,1)"),a.addColorStop(.35,"rgba(255,170,70,0.85)"),a.addColorStop(1,"rgba(255,120,30,0)"),r.fillStyle=a,r.fillRect(0,0,64,64),this.flashTex=new _i(n),this.flashTex.colorSpace=we,this.trauma=0,this.shakeStrength=.8,this._t=0,this.shakeOffset=new N,this.shakeRoll=0,this._hitStopId=0,this._hitStopUntil=0,this._hitStopScale=1,this.flashLight=new dn(16747068,0,30,2),this.flashLight.visible=!1,t.add(this.flashLight),this._flashT=0,this._flashMax=260,this._shock=[];let o=new yr(.82,1,40);for(let l=0;l<3;l++){let h=new oe(o,new qe({color:16756838,transparent:!0,opacity:.9,blending:Ji,depthWrite:!1,side:hi}));h.rotation.x=-Math.PI/2,h.visible=!1,h.renderOrder=4,t.add(h),this._shock.push({mesh:h,life:0,max:.42,size:11})}this._shockNext=0,this._v1=new N,this._v2=new N}addTrauma(t){this.trauma=Bt(this.trauma+t,0,1)}updateShake(t){this.trauma=Math.max(0,this.trauma-1.35*t);let e=this.trauma*this.trauma*this.shakeStrength;this._t+=t*31;let i=this._t;this.shakeOffset.set(.16*e*Math.sin(i*1.7),.13*e*Math.sin(i*2.3+1.3),0),this.shakeRoll=.035*e*Math.sin(i*1.1+.6),this.trauma===0&&(this.shakeOffset.set(0,0,0),this.shakeRoll=0)}hitStop(t=.05,e=.12){let i=performance.now()/1e3;return i<this._hitStopUntil+.08?this._hitStopId:(this._hitStopId++,this._hitStopUntil=i+t,this._hitStopScale=e,this._hitStopId)}timeScaleNow(t){return t<this._hitStopUntil?this._hitStopScale:1}explosion(t,e=1){this.flashLight.position.set(t.x,t.y+1.1,t.z),this.flashLight.intensity=this._flashMax*e,this.flashLight.visible=!0,this._flashT=.16;let i=this._shock[this._shockNext++%this._shock.length];i.life=i.max,i.size=11*e,i.mesh.position.set(t.x,.06,t.z),i.mesh.scale.setScalar(.4),i.mesh.material.opacity=.92,i.mesh.visible=!0,this.addTrauma(.86*e);for(let n=0;n<34;n++){let r=B(Math.PI*2),a=B(0,1);this.add.spawn(t,this._v1.set(Math.cos(r)*a*6.5,B(1.5,10),Math.sin(r)*a*6.5),{life:B(.22,.62),size:B(.42,1.15),gravity:-2.2,drag:2.4,color:Kt(["#ffd27a","#ff9c3f","#ff5a20","#fff2c8"])})}for(let n=0;n<22;n++)this.solid.spawn(t,this._v1.set(B(-2.4,2.4),B(1,5.2),B(-2.4,2.4)),{life:B(.7,1.7),size:B(.7,1.7),gravity:-1.1,drag:1.7,color:Kt(["#2a2622","#3a3430","#1d1a18"])});for(let n=0;n<18;n++)this.add.spawn(t,this._v1.set(B(-8,8),B(2,11),B(-8,8)),{life:B(.18,.5),size:B(.04,.1),gravity:14,drag:.6,color:Kt(["#ffd27a","#ff9c3f","#fff2c8"])})}_updateExplosion(t){this._flashT>0&&(this._flashT-=t,this.flashLight.intensity=Math.max(0,this._flashT/.16)*this._flashMax,this._flashT<=0&&(this.flashLight.visible=!1,this.flashLight.intensity=0));for(let e=0;e<this._shock.length;e++){let i=this._shock[e];if(i.life<=0)continue;i.life-=t;let n=1-Math.max(0,i.life)/i.max;i.mesh.scale.setScalar(.4+n*i.size),i.mesh.material.opacity=(1-n)*.9,i.life<=0&&(i.mesh.visible=!1)}}blood(t,e=8,i=null){for(let n=0;n<e;n++){let r=this._v1.set(B(-2.4,2.4),B(.5,3.4),B(-2.4,2.4));i&&r.addScaledVector(i,B(1.5,4.5)),this.solid.spawn(t,r,{life:B(.3,.65),size:B(.05,.14),gravity:11,drag:1.2,color:Kt(["#7a1012","#931416","#5c0b0d","#a81a1a"])})}}bloodDecal(t){let e=this._decalI++%Yr;this.decalData[e]={x:t.x+B(-.5,.5),z:t.z+B(-.5,.5),size:B(.55,1.15),yaw:B(Math.PI*2),life:18},this.decalMesh.setColorAt(e,Ad.set(Kt(["#5c0e11","#4a0b0e","#6b1215","#3d0a0c"]))),this.decalMesh.instanceColor.needsUpdate=!0}dust(t,e=6){for(let i=0;i<e;i++)this.solid.spawn(t,this._v1.set(B(-1.2,1.2),B(.4,1.8),B(-1.2,1.2)),{life:B(.35,.8),size:B(.08,.22),gravity:1.4,drag:2.4,color:Kt(["#6a675f","#7a766c","#55534c"])})}sparks(t,e=4){for(let i=0;i<e;i++)this.add.spawn(t,this._v1.set(B(-3.5,3.5),B(.5,3),B(-3.5,3.5)),{life:B(.12,.3),size:B(.03,.07),gravity:9,drag:1,color:Kt(["#ffd27a","#ff9c3f","#fff2c8"])})}dirtBurst(t,e=14){for(let i=0;i<e;i++)this.solid.spawn(t,this._v1.set(B(-2.6,2.6),B(1.5,4.2),B(-2.6,2.6)),{life:B(.4,.9),size:B(.08,.2),gravity:10,drag:1.4,color:Kt(["#4a3b2a","#3a2f22","#564534"])})}muzzleSmoke(t,e=3){for(let i=0;i<e;i++)this.solid.spawn(t,this._v1.set(B(-.4,.4),B(.4,1.1),B(-.4,.4)),{life:B(.3,.6),size:B(.1,.2),gravity:-.6,drag:2,color:"#8a8a88"})}tracer(t,e){let i=this._tracerNext++%qr,n=this.tracerData[i];n.life=.07,this._dummy.position.copy(t).add(e).multiplyScalar(.5),this._dummy.lookAt(e),this._dummy.scale.set(1,1,Math.max(t.distanceTo(e),.1)),this._dummy.updateMatrix(),this.tracerMesh.setMatrixAt(i,this._dummy.matrix),this._tracerDirty=!0}ejectShell(t,e){if(!this._shellFree.length)return;let i=this._shellFree.pop();this._sR.set(1,0,0).applyQuaternion(e),this._sU.set(0,1,0).applyQuaternion(e),this._sB.set(0,0,1).applyQuaternion(e);let n=new N().addScaledVector(this._sR,B(1.6,3.2)).addScaledVector(this._sU,B(1.6,2.9)).addScaledVector(this._sB,B(.2,1));this.shells[i]={pos:t.clone(),vel:n,rot:new gi(B(6.28),B(6.28),B(6.28)),spin:new N(B(-16,16),B(-16,16),B(-16,16)),life:B(1.2,2),rest:!1}}makeFlashSprite(){let t=new oe(new Ri(1,1),new qe({map:this.flashTex,transparent:!0,blending:Ji,depthWrite:!1,side:hi}));return t.renderOrder=6,t.visible=!1,t}update(t,e){this.solid.update(t,e),this.add.update(t,e),this._updateTracers(t),this._updateShells(t),this._updateDecals(t),this._updateExplosion(t)}_updateTracers(t){for(let e=0;e<qr;e++){let i=this.tracerData[e];i.life>0&&(i.life-=t,i.life<=0&&(this.tracerMesh.setMatrixAt(e,this._zero),this._tracerDirty=!0))}this._tracerDirty&&(this.tracerMesh.instanceMatrix.needsUpdate=!0,this._tracerDirty=!1)}_updateShells(t){let e=!1;for(let i=0;i<nl;i++){let n=this.shells[i];if(n){if(e=!0,n.life-=t,n.life<=0){this.shells[i]=null,this._shellFree.push(i),this.shellMesh.setMatrixAt(i,this._zero),this._shellDirty=!0;continue}n.rest||(n.vel.y-=13*t,n.pos.addScaledVector(n.vel,t),n.rot.x+=n.spin.x*t,n.rot.y+=n.spin.y*t,n.rot.z+=n.spin.z*t,n.pos.y<.025&&(n.pos.y=.025,n.vel.y<-1.1?(n.vel.y*=-.32,n.vel.x*=.55,n.vel.z*=.55,n.spin.multiplyScalar(.5)):(n.rest=!0,n.vel.set(0,0,0)))),this._dummy.position.copy(n.pos),this._dummy.rotation.copy(n.rot),this._dummy.scale.setScalar(1),this._dummy.updateMatrix(),this.shellMesh.setMatrixAt(i,this._dummy.matrix)}}(e||this._shellDirty)&&(this.shellMesh.instanceMatrix.needsUpdate=!0,this._shellDirty=!1)}_updateDecals(t){let e=!1;for(let i=0;i<Yr;i++){let n=this.decalData[i];if(!n)continue;if(e=!0,n.life-=t,n.life<=0){this.decalData[i]=null,this.decalMesh.setMatrixAt(i,this._zero),this._decalDirty=!0;continue}let r=Math.min(1,n.life/4),a=n.size*(.25+.75*r);this._dummy.position.set(n.x,.018+i*12e-5,n.z),this._qYaw.setFromAxisAngle(this._axisY,n.yaw),this._qTmp.multiplyQuaternions(this._qYaw,this._qFlat),this._dummy.quaternion.copy(this._qTmp),this._dummy.scale.set(a,a,a),this._dummy.updateMatrix(),this.decalMesh.setMatrixAt(i,this._dummy.matrix)}(e||this._decalDirty)&&(this.decalMesh.instanceMatrix.needsUpdate=!0,this._decalDirty=!1)}};var Rd=[{id:"easy",name:"P\u0158E\u017D\xCDT",meta:"M\xC9N\u011A ZOMB\xCDK\u016E",desc:"M\xE9n\u011B, slab\u0161\xED a pomalej\u0161\xED horda. V\xEDc l\xE9\u010Dby i drop\u016F.",budget:.72,cap:.8,hp:.82,dmg:.78,speed:.94,drops:1.3,heal:1.5,drones:0},{id:"normal",name:"NORM\xC1LN\xCD",meta:"VYV\xC1\u017DEN\xC9",desc:"Vyv\xE1\u017Een\xE1 horda. Tak, jak m\xE1 hra b\u011B\u017Eet.",budget:1,cap:1,hp:1,dmg:1,speed:1,drops:1,heal:1,drones:0},{id:"hard",name:"APOKALYPSA",meta:"HORDA + DRONY",desc:"Hust\u0161\xED horda a sebevra\u017Eedn\xE9 drony. M\xED\u0148 drop\u016F i l\xE9\u010Dby.",budget:1.3,cap:1.15,hp:1.2,dmg:1.15,speed:1.08,drops:.8,heal:.7,drones:1}];function xn(s){return Rd.find(t=>t.id===s)||Rd[1]}var Ct=s=>document.getElementById(s),al=class{constructor(){if(this.el={hud:Ct("hud"),vignette:Ct("vignette"),lowhp:Ct("lowhp"),kills:Ct("kills"),killsVal:Ct("killsVal"),waveVal:Ct("waveVal"),banner:Ct("banner"),bannerText:Ct("bannerText"),bannerSub:Ct("bannerSub"),crosshair:Ct("crosshair"),hitmarker:Ct("hitmarker"),hpFill:Ct("hpFill"),hpVal:Ct("hpVal"),wpnName:Ct("wpnName"),ammoMag:Ct("ammoMag"),ammoRes:Ct("ammoRes"),reloadHint:Ct("reloadHint"),grenadeRow:Ct("grenadeRow"),grenadeVal:Ct("grenadeVal"),flashRow:Ct("flashRow"),flashVal:Ct("flashVal"),bossbar:Ct("bossbar"),bossName:Ct("bossName"),bossFill:Ct("bossFill"),dmgDir:Ct("dmgDir"),menu:Ct("menu"),pause:Ct("pause"),gameover:Ct("gameover"),perk:Ct("perk"),perkCards:Ct("perkCards"),perkTitle:Ct("perkTitle"),perkSub:Ct("perkSub"),bestLine:Ct("bestLine"),bestLineEnd:Ct("bestLineEnd"),setSens:Ct("setSens"),setShake:Ct("setShake"),setVol:Ct("setVol"),diffHint:Ct("diffHint"),pauseDiffName:Ct("pauseDiffName"),goDiffName:Ct("goDiffName")},this._dmg=0,this._low=!1,this._lastCross=-1,this._lastVignette="",this._lastAds=!1,this._lastGrenades=-1,this._lastFlash=null,this._bannerTimer=null,this._hmTimer=null,this._hp=100,this._maxHp=100,this._lastBeat=0,this._bossPct=-1,this._arcIdx=0,this._arcs=Array.from(this.el.dmgDir.children),this._dnWrap=Ct("dmgNumbers"),this._dnPool=[],this._dnActive=[],this._dv=new N,this._dnWrap)for(let e=0;e<28;e++){let i=document.createElement("span");i.className="dn",i.style.opacity="0",this._dnWrap.appendChild(i),this._dnPool.push(i)}if(this._threatWrap=Ct("threat"),this._threatEls=[],this._threatWrap)for(let e=0;e<6;e++){let i=document.createElement("span");i.className="threatMark",this._threatWrap.appendChild(i),this._threatEls.push(i)}let t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.settings={sens:parseFloat(localStorage.getItem("mm_sens")||"1"),shake:parseFloat(localStorage.getItem("mm_shake")||(t?"0":"0.8")),vol:parseFloat(localStorage.getItem("mm_vol")||"0.8")},this.el.setSens.value=String(Math.round(this.settings.sens*100)),this.el.setShake.value=String(Math.round(this.settings.shake*100)),this.el.setVol.value=String(Math.round(this.settings.vol*100)),this._perkChoices=null,this._perkPick=null,this.diffId="normal",this._best=this._loadBest(),this._renderBest(!1),this.onStart=null,this.onResume=null,this.onRestart=null,this.onMenu=null,this._bind()}_bind(){this.el.mapCards=Array.from(document.querySelectorAll("#mapSelect .mapCard")),this.mapId=this.el.mapCards[0]?this.el.mapCards[0].dataset.map:"centrum",this.onMapChange=null;for(let i of this.el.mapCards)i.addEventListener("click",()=>this.setMap(i.dataset.map,!0));let t=localStorage.getItem("mm_map");t&&this.setMap(t),this.el.diffCards=Array.from(document.querySelectorAll("#diffSelect .diffCard")),this.onDiffChange=null;for(let i of this.el.diffCards)i.addEventListener("click",()=>this.setDiff(i.dataset.diff,!0));this.setDiff(localStorage.getItem("mm_diff")||"normal"),Ct("btnStart").addEventListener("click",()=>this.onStart&&this.onStart()),Ct("btnResume").addEventListener("click",()=>this.onResume&&this.onResume()),Ct("btnRestart").addEventListener("click",()=>this.onRestart&&this.onRestart()),Ct("btnRestartPause").addEventListener("click",()=>this.onRestart&&this.onRestart()),Ct("btnMenu").addEventListener("click",()=>this.onMenu&&this.onMenu()),Ct("btnMenuPause").addEventListener("click",()=>this.onMenu&&this.onMenu());let e=()=>{this.settings.sens=this.el.setSens.value/100,this.settings.shake=this.el.setShake.value/100,this.settings.vol=this.el.setVol.value/100,localStorage.setItem("mm_sens",String(this.settings.sens)),localStorage.setItem("mm_shake",String(this.settings.shake)),localStorage.setItem("mm_vol",String(this.settings.vol)),this.onSettings&&this.onSettings(this.settings)};for(let i of["setSens","setShake","setVol"])Ct(i).addEventListener("input",e)}showMenu(){this.el.menu.classList.remove("hidden"),this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.perk.classList.add("hidden"),this.el.hud.classList.add("hidden")}showGame(){this.el.menu.classList.add("hidden"),this.el.pause.classList.add("hidden"),this.el.gameover.classList.add("hidden"),this.el.perk.classList.add("hidden"),this.el.hud.classList.remove("hidden")}showPause(){this.el.pauseDiffName&&(this.el.pauseDiffName.textContent=xn(this.diffId).name),this.el.pause.classList.remove("hidden")}hidePause(){this.el.pause.classList.add("hidden")}setDiff(t,e=!1){let i=xn(t),n=this.el.diffCards,r=n?n.find(a=>a.dataset.diff===i.id):null;if(!r)return!1;this.diffId=i.id;for(let a of n){let o=a===r;a.classList.toggle("on",o),a.setAttribute("aria-checked",o?"true":"false")}this.el.diffHint&&(this.el.diffHint.textContent=i.desc);try{localStorage.setItem("mm_diff",i.id)}catch{}return this._best=this._loadBest(),this._renderBest(!1),e&&this.onDiffChange&&this.onDiffChange(i.id),!0}setMap(t,e=!1){let i=this.el.mapCards?this.el.mapCards.find(n=>n.dataset.map===t):null;if(!i)return!1;this.mapId=t;for(let n of this.el.mapCards){let r=n===i;n.classList.toggle("on",r),n.setAttribute("aria-checked",r?"true":"false")}try{localStorage.setItem("mm_map",t)}catch{}return e&&this.onMapChange&&this.onMapChange(t),!0}showGameOver(t){Ct("stWaves").textContent=String(t.waves),Ct("stKills").textContent=String(t.kills),Ct("stHeads").textContent=String(t.headshots),Ct("stAcc").textContent=Math.round(t.accuracy*100)+" %",this.el.goDiffName&&(this.el.goDiffName.textContent=xn(this.diffId).name);let e=this._best,i=t.waves>e.waves||t.waves===e.waves&&t.kills>e.kills;if(i){this._best={waves:t.waves,kills:t.kills};try{localStorage.setItem("mm_best_"+this.diffId,JSON.stringify(this._best))}catch{}}this._renderBest(i),this.el.gameover.classList.remove("hidden")}_loadBest(){try{let t=localStorage.getItem("mm_best_"+this.diffId);if(!t&&this.diffId==="normal"&&(t=localStorage.getItem("mm_best")),!t)return{waves:0,kills:0};let e=JSON.parse(t);return{waves:Number(e.waves)||0,kills:Number(e.kills)||0}}catch{return{waves:0,kills:0}}}_renderBest(t){let e=this._best,i=xn(this.diffId).name,n=e.waves>0?"NEJLEP\u0160\xCD ("+i+"): "+e.waves+" VLN \xB7 "+e.kills+" ZABIT\xCD":"ZAT\xCDM \u017D\xC1DN\xDD Z\xC1ZNAM";this.el.bestLine.textContent=n,this.el.bestLineEnd.textContent=n;let r=t&&e.waves>0;this.el.bestLine.classList.toggle("record",r),this.el.bestLineEnd.classList.toggle("record",r)}showPerks(t,e,i){this._perkChoices=t,this._perkPick=e,this.el.perkTitle.textContent="VYBER SI V\xDDHODU",this.el.perkSub.textContent="Vlna "+i+" p\u0159e\u017Eita. Jedna v\xFDhoda plat\xED do konce b\u011Bhu.";let n=this.el.perkCards;n.textContent="",t.forEach((a,o)=>{let l=document.createElement("button");l.type="button",l.className="perkCard",l.dataset.index=String(o);let h=document.createElement("span");h.className="pkey",h.textContent=String(o+1);let u=document.createElement("span");u.className="pname",u.textContent=a.name;let c=document.createElement("span");c.className="pdesc",c.textContent=a.desc;let d=document.createElement("span");d.className="pstack",d.textContent=a.max===1/0?"OPAKOVATELN\xC9":"\xDAROVE\u0147 "+(a.stacks+1)+" / "+a.max,l.append(h,u,c,d),l.addEventListener("click",()=>this._choosePerk(o)),n.appendChild(l)}),this.el.perk.classList.remove("hidden");let r=n.querySelector("button");r&&r.focus()}hidePerks(){this.el.perk.classList.add("hidden"),this._perkChoices=null,this._perkPick=null}pickPerk(t){this._choosePerk(t)}_choosePerk(t){if(!this._perkChoices)return;let e=this._perkChoices[t];if(!e)return;let i=this._perkPick;this.hidePerks(),i&&i(e.id)}setHP(t,e){this._hp=t,this._maxHp=e||this._maxHp,this.el.hpFill.style.transform="scaleX("+Math.max(0,t/e).toFixed(3)+")",this.el.hpVal.textContent=String(Math.ceil(t));let i=t>0&&t<30;i!==this._low&&(this._low=i,this.el.lowhp.classList.toggle("on",i)),t<=0&&this.el.lowhp.classList.remove("on")}setAmmo(t,e,i){this.el.ammoMag.textContent=String(t),this.el.ammoRes.textContent=e===1/0?"\u221E":String(e),this.el.wpnName.textContent=i,this.el.ammoMag.classList.toggle("low",t<=Math.max(2,Math.ceil(.2*30))),this.el.reloadHint.classList.toggle("on",t===0)}setGrenades(t){t!==this._lastGrenades&&(this._lastGrenades=t,this.el.grenadeVal.textContent=String(t),this.el.grenadeRow.classList.toggle("empty",t<=0))}setFlash(t){t!==this._lastFlash&&(this._lastFlash=t,this.el.flashRow.classList.toggle("off",!t),this.el.flashVal.textContent=t?"ZAP":"VYP")}setWave(t){this.el.waveVal.textContent=String(t)}showBoss(t,e,i){this.el.bossName.textContent=t,this.el.bossbar.classList.remove("hidden"),this._bossPct=-1,this.setBossHP(e,i)}setBossHP(t,e){let i=Math.max(0,Math.round(t/e*100));i!==this._bossPct&&(this._bossPct=i,this.el.bossFill.style.transform="scaleX("+(i/100).toFixed(3)+")")}hideBoss(){this.el.bossbar.classList.add("hidden"),this._bossPct=-1}damageDirection(t){let e=this._arcs[this._arcIdx++%this._arcs.length];e.style.transform="rotate("+t.toFixed(1)+"deg)",e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}setKills(t){this.el.killsVal.textContent=String(t),this.el.kills.classList.remove("pop"),this.el.kills.offsetWidth,this.el.kills.classList.add("pop")}banner(t,e="",i=2400){this.el.bannerText.textContent=t,this.el.bannerSub.textContent=e,this.el.banner.classList.add("show"),clearTimeout(this._bannerTimer),this._bannerTimer=setTimeout(()=>this.el.banner.classList.remove("show"),i)}hitmarker(t,e){let i=this.el.hitmarker;i.classList.remove("show","head","kill"),i.offsetWidth,t&&i.classList.add("head"),e&&i.classList.add("kill"),i.classList.add("show"),clearTimeout(this._hmTimer),this._hmTimer=setTimeout(()=>i.classList.remove("show"),e?220:180)}hitNumber(t,e,i={}){if(!this._dnPool.length||!t||!isFinite(e)||e<1)return;let n=this._dnPool.pop(),r=!!i.head,a=!!i.kill;n.className="dn"+(r?" head":"")+(a?" kill":""),n.textContent=(a?"\u2715 ":"")+Math.round(e),n.style.opacity="0",this._dnActive.push({el:n,pos:t.clone(),life:.72,max:.72,vx:(Math.random()-.5)*18,rise:10+Math.random()*8,scale:a?1.22:r?1.1:1})}_updateDamageNumbers(t,e){if(!this._dnActive.length)return;if(!e){for(let a of this._dnActive)a.life-=t,a.life<=0&&(a.el.style.opacity="0",this._dnPool.push(a.el));this._dnActive=this._dnActive.filter(a=>a.life>0);return}let i=window.innerWidth,n=window.innerHeight,r=0;for(let a=0;a<this._dnActive.length;a++){let o=this._dnActive[a];if(o.life-=t,o.life<=0){o.el.style.opacity="0",this._dnPool.push(o.el);continue}if(this._dnActive[r++]=o,this._dv.copy(o.pos).project(e),this._dv.z>1||this._dv.z<-1){o.el.style.opacity="0";continue}let l=1-o.life/o.max,h=(this._dv.x*.5+.5)*i+o.vx*l,u=(-this._dv.y*.5+.5)*n-l*o.rise,c=o.pos.distanceTo(e.position),d=Math.max(.62,Math.min(1.1,Math.sqrt(8/Math.max(c,1)))),f=o.scale*d*(1+.22*Math.min(l*3,1)),p=o.life>o.max*.35?1:o.life/(o.max*.35);o.el.style.opacity=p.toFixed(2),o.el.style.transform="translate3d("+h.toFixed(1)+"px,"+u.toFixed(1)+"px,0) translate(-50%,-50%) scale("+f.toFixed(2)+")"}this._dnActive.length=r}setThreatMarks(t){let e=this._threatEls;for(let i=0;i<e.length;i++){let n=t&&t[i];if(!n){e[i].style.opacity="0";continue}let r=n.side==="l";e[i].className="threatMark "+(r?"l":"r"),e[i].style.left=r?"22px":"auto",e[i].style.right=r?"auto":"22px",e[i].style.top=50+n.offset+"%",e[i].style.opacity=n.opacity.toFixed(2),e[i].style.transform="translateY(-50%) scale("+n.scale.toFixed(2)+")"}}clearThreat(){for(let t of this._threatEls)t.style.opacity="0"}damageFlash(t){this._dmg=Math.min(1,this._dmg+t)}update(t,e,i){this._updateDamageNumbers(t,i),this._dmg=Math.max(0,this._dmg-t*1.7);let n=this._dmg*.85;this._low&&(n=Math.max(n,.18));let r=n.toFixed(3);r!==this._lastVignette&&(this._lastVignette=r,this.el.vignette.style.opacity=r);let o=.55+.55*(this._maxHp>0?Math.max(0,this._hp/this._maxHp):1);this._low&&e-this._lastBeat>o&&(this._lastBeat=e,this.onHeartbeat&&this.onHeartbeat())}setCrosshairSpread(t,e){let i=Math.round(t);i!==this._lastCross&&(this._lastCross=i,this.el.crosshair.style.setProperty("--gap",i+"px")),e!==this._lastAds&&(this._lastAds=e,this.el.crosshair.classList.toggle("ads",e))}};var zn=1500,Di=52,Cd=30,ol=class{constructor(t,e){this.scene=t,this.audio=e,this.x=new Float32Array(zn),this.y=new Float32Array(zn),this.z=new Float32Array(zn),this.vy=new Float32Array(zn),this.len=new Float32Array(zn),this.arr=new Float32Array(zn*6);for(let r=0;r<zn;r++)this._respawn(r,0,0,!0);let i=new ze;i.setAttribute("position",new Xe(this.arr,3));let n=new Ds({color:11452372,transparent:!0,opacity:.33,depthWrite:!1,fog:!0});this.mesh=new mr(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.flashLight=new Er(13228287,0),t.add(this.flashLight),this.baseBg=t.background&&t.background.isColor?t.background.clone():new xt(790552),this.baseFog=t.fog?t.fog.color.clone():this.baseBg.clone(),this.flashColor=new xt(13227754),this.windX=2.1,this.windZ=.7,this._flash=0,this._boltT=B(6,13),this.bolts=0,this.reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}_respawn(t,e,i,n){this.x[t]=e+B(-Di,Di),this.z[t]=i+B(-Di,Di),this.y[t]=n?B(0,Cd):Cd-B(0,6),this.vy[t]=B(16,27),this.len[t]=B(.7,1.8)}setBases(t,e){t&&this.baseBg.copy(t),e&&this.baseFog.copy(e)}update(t,e){let i=e.position.x,n=e.position.z,r=this.arr;for(let a=0;a<zn;a++){this.y[a]-=this.vy[a]*t,this.x[a]+=this.windX*t,this.z[a]+=this.windZ*t,this.y[a]<-1.5&&this._respawn(a,i,n,!1),this.x[a]-i>Di?this.x[a]-=Di*2:this.x[a]-i<-Di&&(this.x[a]+=Di*2),this.z[a]-n>Di?this.z[a]-=Di*2:this.z[a]-n<-Di&&(this.z[a]+=Di*2);let o=a*6,l=this.x[a],h=this.y[a],u=this.z[a],c=this.len[a];r[o]=l,r[o+1]=h,r[o+2]=u,r[o+3]=l-this.windX/this.vy[a]*c,r[o+4]=h+c,r[o+5]=u-this.windZ/this.vy[a]*c}if(this.mesh.geometry.attributes.position.needsUpdate=!0,this._boltT-=t,this._boltT<=0&&(this._boltT=B(9,24),this._flash=1,this.bolts++,this.audio.thunder(B(0,1))),this._flash>0){this._flash=Math.max(0,this._flash-t*2.4);let a=this._flash*this._flash,o=this.reduced?.3:1;this.flashLight.intensity=a*2.4*o,this.scene.background&&this.scene.background.isColor&&this.scene.background.lerpColors(this.baseBg,this.flashColor,a*.55*o),this.scene.fog&&this.scene.fog.color.lerpColors(this.baseFog,this.flashColor,a*.6*o)}else this.flashLight.intensity>0&&(this.flashLight.intensity=0,this.scene.background&&this.scene.background.isColor&&this.scene.background.copy(this.baseBg),this.scene.fog&&this.scene.fog.color.copy(this.baseFog))}};var G_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uTime;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;

vec3 rrtAndOdtFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}

vec3 acesFilmic(vec3 color) {
  const mat3 inputMat = mat3(
    0.59719, 0.07600, 0.02840,
    0.35458, 0.90834, 0.13383,
    0.04823, 0.01566, 0.83777
  );
  const mat3 outputMat = mat3(
     1.60475, -0.10208, -0.00327,
    -0.53108,  1.10813, -0.07276,
    -0.07367, -0.00605,  1.07602
  );
  color *= uExposure / 0.6;
  color = inputMat * color;
  color = rrtAndOdtFit(color);
  color = outputMat * color;
  return clamp(color, 0.0, 1.0);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  vec2 d = uv - 0.5;

  // Velmi jemn\xE9 chromatick\xE9 rozost\u0159en\xED \u2013 jen aby kraj obrazu nebyl \u201Edigit\xE1ln\xED\u201C.
  float ca = 0.0011 * dot(d, d);
  vec3 col;
  col.r = texture2D(tDiffuse, uv + d * ca).r;
  col.g = texture2D(tDiffuse, uv).g;
  col.b = texture2D(tDiffuse, uv - d * ca).b;

  col = acesFilmic(max(col, 0.0));

  // sRGB encode \u2013 render target je line\xE1rn\xED. Grading se d\u011Bl\xE1 a\u017E v displejov\xE9m
  // prostoru; kontrast v line\xE1rn\xEDm prostoru by jinak rozdrtil st\xEDny.
  vec3 lo = col * 12.92;
  vec3 hi = 1.055 * pow(col, vec3(1.0 / 2.4)) - 0.055;
  col = mix(lo, hi, step(vec3(0.0031308), col));

  // Split toning: st\xEDny do studen\xE9 modr\xE9, sv\u011Btla do tepl\xE9 \u017Eluti. Dr\u017E\xED no\u010Dn\xED
  // charakter, ale nesm\xED obarvit oblohu do fialova.
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = vec3(0.92, 0.98, 1.08);
  vec3 highTint = vec3(1.05, 1.0, 0.93);
  col *= mix(shadowTint, highTint, smoothstep(0.05, 0.55, luma));

  // Jemn\xE1 gamma k\u0159ivka m\xEDsto line\xE1rn\xEDho kontrastu: zvedne st\xEDny (jinak by je
  // kontrast rozdrtil do \u010Dern\xE9) a m\xEDrn\u011B zplo\u0161t\xED sv\u011Btla.
  col = pow(max(col, 0.0), vec3(0.84));

  // Velmi m\xEDrn\xE1 desaturace \u2013 m\xED\u0148 \u201Evideohern\xEDch\u201C barev.
  float luma2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma2), col, 0.93);

  // Vin\u011Bta jen jako jemn\xE9 or\xE1mov\xE1n\xED, rohy nesm\xED zmizet.
  float vig = 1.0 - smoothstep(0.55, 1.35, length(d) * 1.5);
  col *= mix(1.0, vig, uVignette);

  // Filmov\xE9 zrno (statick\xE9 pro reduced-motion, jinak jemn\u011B pulzuje).
  float n = hash(uv * uResolution + fract(uTime * 0.6) * 137.0) - 0.5;
  col += n * uGrain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,V_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ll=class{constructor(t,e,i,n={}){this.renderer=t,this.scene=e,this.camera=i;let r=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=t.getDrawingBufferSize(new Gt);this.rt=new si(a.x,a.y,{type:vi,format:yi,depthBuffer:!0,stencilBuffer:!1,samples:n.samples??4}),this.rt.texture.name="SceneHDR",this.material=new Ci({name:"PostGrade",uniforms:{tDiffuse:{value:this.rt.texture},uResolution:{value:new Gt(a.x,a.y)},uTime:{value:0},uExposure:{value:t.toneMappingExposure},uVignette:{value:.3},uGrain:{value:r?.01:.03}},vertexShader:V_,fragmentShader:G_,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.postScene=new Zn,this.quad=new oe(new Ri(2,2),this.material),this.quad.frustumCulled=!1,this.postScene.add(this.quad),this.postCamera=new Kn(-1,1,1,-1,0,1),this.exposure=t.toneMappingExposure,t.toneMapping=Ii}setSize(){let t=this.renderer.getDrawingBufferSize(new Gt);this.rt.setSize(t.x,t.y),this.material.uniforms.uResolution.value.set(t.x,t.y)}render(t){let e=this.renderer;this.material.uniforms.uTime.value=t,e.setRenderTarget(this.rt),e.render(this.scene,this.camera),e.setRenderTarget(null),e.render(this.postScene,this.postCamera)}dispose(){this.rt.dispose(),this.quad.geometry.dispose(),this.material.dispose()}};var W_=22,Id=1.9,cl=6.4,X_=150,q_=4,Pd=2,Y_=4,Z_=15.5,J_=.4,K_=new un(.12,10,8),$_=new Jn(.12,.024,6,14);function Q_(){let s=new ci,t=new oe(K_,new Ee({color:4016683,roughness:.78,metalness:.18})),e=new oe($_,new Ee({color:11049580,roughness:.55,metalness:.45}));return e.rotation.x=Math.PI/2,s.add(t,e),s.visible=!1,s.traverse(i=>{i.isMesh&&(i.castShadow=!1)}),{group:s,body:t}}var hl=class{constructor({scene:t,city:e,horde:i,player:n,effects:r,audio:a,hud:o,barrels:l,camera:h}){this.city=e,this.horde=i,this.player=n,this.effects=r,this.audio=a,this.hud=o,this.barrels=l,this.camera=h,this.count=Pd,this.max=q_,this.cooldown=0,this._dir=new N,this._hv=new N,this._expPos=new N,this.slots=[];for(let u=0;u<Y_;u++){let c=Q_();t.add(c.group),this.slots.push({group:c.group,body:c.body,active:!1,fuse:0,trailT:0,pos:new N,vel:new N})}this.hud.setGrenades(this.count,this.max)}throwGrenade(){if(this.cooldown>0)return!1;if(this.count<=0)return this.audio.dryFire(),!1;let t=this.slots.find(e=>!e.active);return t?(this.count--,this.cooldown=J_,this.hud.setGrenades(this.count,this.max),this.camera.getWorldDirection(this._dir),this.camera.getWorldPosition(t.pos),t.pos.addScaledVector(this._dir,.45),t.pos.y-=.1,t.vel.copy(this._dir).multiplyScalar(Z_),t.vel.y+=3.4,t.vel.x+=this.player.vel.x*.35,t.vel.z+=this.player.vel.z*.35,t.fuse=Id,t.trailT=0,t.active=!0,t.group.position.copy(t.pos),t.group.rotation.set(B(6.28),B(6.28),B(6.28)),t.group.visible=!0,this.audio.grenadeThrow(),this.effects.addTrauma(.06),!0):!1}add(t=1){return this.count>=this.max?!1:(this.count=Math.min(this.max,this.count+t),this.hud.setGrenades(this.count,this.max),!0)}reset(){this.count=Pd,this.cooldown=0;for(let t of this.slots)t.active=!1,t.group.visible=!1,t.body.material.emissive.setHex(0);this.hud.setGrenades(this.count,this.max)}update(t,e){this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-t));for(let i of this.slots){if(!i.active)continue;i.fuse-=t,i.trailT-=t,i.vel.y-=W_*t;let n=i.pos.x,r=i.pos.z;if(i.pos.addScaledVector(i.vel,t),i.pos.y<.12&&(i.pos.y=.12,i.vel.y<0&&(i.vel.y=-i.vel.y*.42),i.vel.x*=.68,i.vel.z*=.68),i.pos.y<3.4){On(i.pos,.13,this.city.colliders);let l=i.pos.x-n,h=i.pos.z-r,u=l*l+h*h;if(u>1e-8){let c=1/Math.sqrt(u),d=i.vel.x*l*c+i.vel.z*h*c;d<0&&(i.vel.x-=1.5*d*l*c,i.vel.z-=1.5*d*h*c),i.vel.x*=.7,i.vel.z*=.7}}i.group.position.copy(i.pos),i.group.rotation.x+=t*8,i.group.rotation.z+=t*5;let a=1-i.fuse/Id,o=Math.sin(e*(12+a*34))>0;i.body.material.emissive.setHex(o?16722456:0),i.trailT<=0&&(i.trailT=.09,this.effects.muzzleSmoke(i.pos,1)),i.fuse<=0&&this._explode(i)}}_explode(t){t.active=!1,t.group.visible=!1,t.body.material.emissive.setHex(0);let e=this._expPos.set(t.pos.x,Math.max(.5,t.pos.y),t.pos.z);this.effects.explosion(e,1.05),this.effects.hitStop(.06,.22),this.audio.explosion&&this.audio.explosion(e,this.camera);let i=this.horde.zombies;for(let a=0;a<i.length;a++){let o=i[a];if(!o||o.state==="dead"||o.state==="dying")continue;let l=o.pos.x-e.x,h=o.pos.z-e.z,u=Math.hypot(l,h);if(u>cl)continue;let c=1-u/cl,d=u>.001?1/u:0,f=X_*(.4+.6*c),p=this.horde.damage(o,f,!1,o.pos.clone(),{x:l*d,y:.2,z:h*d});o.pos.x+=l*d*c*.45,o.pos.z+=h*d*c*.45,this.hud.hitNumber&&(this._hv.set(o.pos.x,1.15*o.scale,o.pos.z),this.hud.hitNumber(this._hv,f,{kill:p==="kill"}))}if(this.barrels){let a=this.barrels.list;for(let o=0;o<a.length;o++){let l=a[o];l.alive&&Math.hypot(l.x-e.x,l.z-e.z)<cl*.95&&this.barrels.explode(o)}}let n=Math.hypot(this.player.pos.x-e.x,this.player.pos.z-e.z),r=cl*.62;n<r&&!this.player.dead&&this.player.damage(10+24*(1-n/r),e)}};var Zr={zombie:"#c22b2b",runner:"#e0743f",brute:"#d9a441",boss:"#ff3b30",barrel:"#d97b2a",health:"#45d47a",rifleAmmo:"#e6c25a",shells:"#e0743f",grenade:"#8f9a5b",drone:"#ffb14a"},ul=class{constructor({horde:t,player:e,barrels:i,pickups:n,drones:r}){this.horde=t,this.player=e,this.barrels=i,this.pickups=n,this.drones=r||null,this.canvas=document.getElementById("radarCanvas"),this.ctx=this.canvas?this.canvas.getContext("2d"):null,this.size=this.canvas?this.canvas.width:0,this.t=0}update(t){this.ctx&&(this.t-=t,!(this.t>0)&&(this.t=1/20,this._draw()))}_draw(){let t=this.ctx,e=this.size,i=e/2,n=i,r=i,a=this.player.pos,o=this.player.yaw,l=Math.sin(o),h=Math.cos(o),u=(i-10)/40;t.clearRect(0,0,e,e),t.save(),t.beginPath(),t.arc(n,r,i-2,0,Math.PI*2),t.clip();let c=t.createRadialGradient(n,r,i*.15,n,r,i);c.addColorStop(0,"rgba(18,22,30,0.55)"),c.addColorStop(1,"rgba(4,6,10,0.72)"),t.fillStyle=c,t.fillRect(0,0,e,e),t.strokeStyle="rgba(232,228,216,0.13)",t.lineWidth=2;for(let p of[.34,.67,1])t.beginPath(),t.arc(n,r,(i-8)*p,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(232,228,216,0.07)",t.beginPath(),t.moveTo(n,8),t.lineTo(n,e-8),t.moveTo(8,r),t.lineTo(e-8,r),t.stroke();let d=(p,x,g,m,M)=>{let T=p-a.x,b=x-a.z,A=T*h-b*l,w=-T*l-b*h,_=n+A*u,S=r-w*u,U=_-n,R=S-r,I=Math.hypot(U,R),L=i-10,O=M;I>L&&(_=n+U/I*L,S=r+R/I*L,O*=.5),t.globalAlpha=O,t.fillStyle=g,t.beginPath(),t.arc(_,S,m,0,Math.PI*2),t.fill(),t.globalAlpha=1};if(this.barrels)for(let p of this.barrels.list)p.alive&&d(p.x,p.z,Zr.barrel,2.6,.85);if(this.pickups)for(let p of this.pickups.slots)p&&d(p.x,p.z,Zr[p.type]||"#e8e4d8",2.8,.95);if(this.drones)for(let p of this.drones.pool){if(!p.active)continue;let x=p.state==="arm"||p.state==="dive";d(p.pos.x,p.pos.z,x?"#ff5a20":Zr.drone,x?4.2:3.4,1)}let f=this.horde.zombies;for(let p=0;p<f.length;p++){let x=f[p];if(!x||x.state==="dead"||x.state==="dying")continue;let g=x.type==="boss"?5.6:x.type==="brute"?4.2:3.2;d(x.pos.x,x.pos.z,Zr[x.type]||Zr.zombie,g,1)}t.fillStyle="#e8e4d8",t.beginPath(),t.moveTo(n,r-10),t.lineTo(n-7,r+7),t.lineTo(n,r+3.5),t.lineTo(n+7,r+7),t.closePath(),t.fill(),t.restore()}};var Jr=8,dl=2.95,j_=8.4,tx=7.4,ex=.55,jc=16.5,ix=4.6,Ld=["#3f464e","#343b42","#49515a","#30363c","#525a63"];function nx(){let s=[],t=(e,i,n,r=0,a=0,o=0)=>{let l=new be(e,i,n);l.translate(r,a,o),s.push(l)};t(.36,.16,.46,0,0,0),t(.94,.05,.1,0,.02,0),t(.1,.05,.94,0,.02,0);for(let e of[-1,1])for(let i of[-1,1])t(.13,.1,.13,e*.42,.05,i*.42);return t(.21,.11,.16,0,-.07,-.25),t(.06,.15,.06,0,.13,.02),Ws(s,!1)}function sx(){let s=[];for(let t of[-1,1])for(let e of[-1,1]){let i=new hn(.21,.21,.012,10);i.translate(t*.42,.115,e*.42),s.push(i)}return Ws(s,!1)}function rx(){let s=new un(.075,8,6);return s.translate(0,-.06,-.34),s}var ax=nx(),ox=sx(),lx=rx(),fl=class{constructor({scene:t,city:e,horde:i,player:n,effects:r,audio:a,hud:o,barrels:l,camera:h}){this.scene=t,this.city=e,this.horde=i,this.player=n,this.effects=r,this.audio=a,this.hud=o,this.barrels=l,this.camera=h,this.onKill=null,this.onSpawn=null,this.count=0,this.pool=[],this.free=[],this._wallBuf=[],this._dummy=new te,this._zero=new Ht().makeScale(0,0,0),this._col=new xt,this._hv=new N,this._eyeV=new N;let u=new Ee({color:16777215,roughness:.5,metalness:.68,envMapIntensity:1.15}),c=new qe({color:10467014,transparent:!0,opacity:.2,depthWrite:!1,blending:Ji,toneMapped:!1}),d=new qe({color:16777215,toneMapped:!1});this.hull=new ke(ax,u,Jr),this.rotor=new ke(ox,c,Jr),this.eye=new ke(lx,d,Jr),this.mesh=this.hull,this.hull.userData.drone=!0;for(let f of[this.hull,this.rotor,this.eye])f.instanceMatrix.setUsage(di),f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1,f.boundingSphere=new ri(new N(0,0,0),400),f.visible=!1,t.add(f);for(let f=0;f<Jr;f++)this.pool.push({idx:f,active:!1,state:"hunt",pos:new N,vel:new N,yaw:0,tilt:0,roll:0,phase:B(Math.PI*2),life:0,armT:0,diveT:0,beepT:0,flash:0,hp:1,maxHp:1,speed:1,dmg:1,blastDmg:100,base:new xt}),this.free.push(f),this.hull.setMatrixAt(f,this._zero),this.rotor.setMatrixAt(f,this._zero),this.eye.setMatrixAt(f,this._zero),this.hull.setColorAt(f,this._col.set(Ld[0])),this.eye.setColorAt(f,this._col.setHex(16722456));this._flush()}_flush(){this.hull.instanceMatrix.needsUpdate=!0,this.rotor.instanceMatrix.needsUpdate=!0,this.eye.instanceMatrix.needsUpdate=!0,this.hull.instanceColor&&(this.hull.instanceColor.needsUpdate=!0),this.eye.instanceColor&&(this.eye.instanceColor.needsUpdate=!0)}spawn(t=1){if(!this.free.length)return null;let e=this._spawnPoint();if(!e)return null;let i=this.free.pop(),n=this.pool[i];return n.active=!0,n.state="enter",n.pos.set(e.x,j_,e.z),n.vel.set(0,0,0),n.yaw=B(Math.PI*2),n.tilt=0,n.roll=0,n.phase=B(Math.PI*2),n.life=0,n.armT=0,n.diveT=0,n.beepT=0,n.flash=0,n.hp=n.maxHp=Math.min(38+t*2,72),n.speed=Math.min(6.7+t*.16,9.4),n.dmg=Math.min(22+t*.9,36),n.blastDmg=Math.min(104+t*6,160),n.base.set(Kt(Ld)),this.hull.setColorAt(i,n.base),this.eye.setColorAt(i,this._col.setHex(16722456)),this._flush(),this.count++,this.hull.visible=this.rotor.visible=this.eye.visible=!0,this.audio.droneSpawn&&this.audio.droneSpawn(n.pos,this.camera),this.onSpawn&&this.onSpawn(n),n}_spawnPoint(){let t=this.player.pos,e=this.city.half-3;for(let i=0;i<16;i++){let n=B(Math.PI*2),r=B(26,36),a=Bt(t.x+Math.cos(n)*r,-e,e),o=Bt(t.z+Math.sin(n)*r,-e,e),l=a-t.x,h=o-t.z;if(!(l*l+h*h<400)&&!Xs(a,o,this.city.colliders,1.8))return{x:a,z:o}}return null}hit(t,e,i,n){let r=this.pool[t];return!r||!r.active?null:(r.hp-=e,r.flash=.09,r.hp<=0?(this._detonate(r,!0),"kill"):"hit")}blast(t,e,i,n=0,r=null,a=!1){let o=this.horde.zombies;for(let l=0;l<o.length;l++){let h=o[l];if(!h||h.state==="dead"||h.state==="dying")continue;let u=h.pos.x-t.x,c=h.pos.z-t.z,d=Math.hypot(u,c);if(d>e)continue;let f=1-d/e,p=d>.001?1/d:0,x=i*(.35+.65*f),g=this.horde.damage(h,x,!1,h.pos.clone(),{x:u*p,y:.2,z:c*p});this.hud.hitNumber&&(this._hv.set(h.pos.x,1.15*h.scale,h.pos.z),this.hud.hitNumber(this._hv,x,{kill:g==="kill"}))}for(let l of this.pool){if(!l.active||l===r)continue;let h=l.pos.x-t.x,u=l.pos.z-t.z;Math.hypot(h,u)>e||this._damageDrone(l,i*1.15)}if(n>0&&!this.player.dead){let l=Math.hypot(this.player.pos.x-t.x,this.player.pos.z-t.z),h=e*.92;if(l<h){let u=1-l/h;this.player.damage(n*(.35+.65*u),t)}}if(a&&this.barrels){let l=this.barrels.list;for(let h=0;h<l.length;h++){let u=l[h];u.alive&&Math.hypot(u.x-t.x,u.z-t.z)<e*.9&&this.barrels.explode(h)}}}_damageDrone(t,e){t.active&&(t.hp-=e,t.flash=.09,t.hp<=0&&this._detonate(t,!0))}_detonate(t,e){t.active&&(t.active=!1,this.count--,this.free.push(t.idx),this.hull.setMatrixAt(t.idx,this._zero),this.rotor.setMatrixAt(t.idx,this._zero),this.eye.setMatrixAt(t.idx,this._zero),this._flush(),this.count===0&&(this.hull.visible=this.rotor.visible=this.eye.visible=!1),this.effects.explosion(t.pos,.78),this.effects.hitStop(.05,.2),this.audio.explosion&&this.audio.explosion(t.pos,this.camera),e&&this.onKill&&this.onKill(t),this.blast(t.pos,ix,t.blastDmg,t.dmg,t,!0))}_lowProp(t){return t.maxX-t.minX<7.5&&t.maxZ-t.minZ<7.5}_blockedAt(t,e,i,n){let r=this.city.colliders;for(let a=0;a<r.length;a++){let o=r[a];if(!(i>1.7&&this._lowProp(o))&&t>o.minX-n&&t<o.maxX+n&&e>o.minZ-n&&e<o.maxZ+n)return!0}return!1}_chooseDir(t){let e=this.player.pos,i=e.x-t.pos.x,n=e.z-t.pos.z,r=Math.atan2(i,n);for(let o of[0,.42,-.42,.85,-.85,1.3,-1.3,1.9,-1.9,2.5,-2.5]){let l=r+o,h=Math.sin(l),u=Math.cos(l);if(!this._blockedAt(t.pos.x+h*2.9,t.pos.z+u*2.9,t.pos.y,.5))return{x:h,z:u}}let a=Math.hypot(i,n)||1;return{x:i/a,z:n/a}}_clearLine(t,e){for(let i=1;i<=4;i++){let n=i/5,r=t.pos.x+(e.x-t.pos.x)*n,a=t.pos.z+(e.z-t.pos.z)*n;if(this._blockedAt(r,a,t.pos.y,.1))return!1}return!0}_pushOut(t){let e=this._wallBuf;e.length=0;let i=this.city.colliders;for(let n=0;n<i.length;n++){let r=i[n];t.pos.y>1.7&&this._lowProp(r)||e.push(r)}On(t.pos,.4,e)}_updateMatrices(){let t=this._dummy;for(let e of this.pool){if(!e.active)continue;t.position.copy(e.pos),t.rotation.set(e.tilt,e.yaw,e.roll),t.scale.setScalar(1),t.updateMatrix(),this.hull.setMatrixAt(e.idx,t.matrix),this.rotor.setMatrixAt(e.idx,t.matrix),this.eye.setMatrixAt(e.idx,t.matrix),this.hull.setColorAt(e.idx,e.flash>0?this._col.setHex(14676479):e.base);let i;e.state==="dive"?i=!0:e.state==="arm"?i=Math.sin(e.life*44)>0:i=Math.sin(e.life*5+e.phase)>.25,this.eye.setColorAt(e.idx,this._col.setHex(i?16726558:2754052))}this._flush()}update(t){if(!this.count)return;let e=this.player.pos;for(let i of this.pool){if(!i.active)continue;i.life+=t,i.flash>0&&(i.flash=Math.max(0,i.flash-t));let n=e.x-i.pos.x,r=e.z-i.pos.z,a=Math.hypot(n,r)||.001;if(i.state==="enter"){let h=this._chooseDir(i),u=i.speed*.55;i.vel.x=pe(i.vel.x,h.x*u,2.6,t),i.vel.z=pe(i.vel.z,h.z*u,2.6,t),i.pos.x+=i.vel.x*t,i.pos.z+=i.vel.z*t,i.pos.y=pe(i.pos.y,dl+Math.sin(i.life*2.4+i.phase)*.14,1.8,t),i.pos.y<dl+.55&&(i.state="hunt")}else if(i.state==="hunt"){let h=this._chooseDir(i);i.vel.x=pe(i.vel.x,h.x*i.speed,3.4,t),i.vel.z=pe(i.vel.z,h.z*i.speed,3.4,t),i.pos.x+=i.vel.x*t,i.pos.z+=i.vel.z*t,i.pos.y=pe(i.pos.y,dl+Math.sin(i.life*2.8+i.phase)*.16,3,t),a<tx&&this._clearLine(i,e)&&(i.state="arm",i.armT=ex,i.beepT=0,this.audio.droneAlertAt(i.pos,this.camera,!1))}else if(i.state==="arm")i.vel.x=pe(i.vel.x,0,9,t),i.vel.z=pe(i.vel.z,0,9,t),i.pos.x+=i.vel.x*t,i.pos.z+=i.vel.z*t,i.pos.y=pe(i.pos.y,dl+.5,3.5,t),i.armT-=t,i.beepT-=t,i.beepT<=0&&(i.beepT=.17,this.audio.droneAlertAt(i.pos,this.camera,!0)),i.armT<=0&&(i.state="dive",i.diveT=1.05);else if(i.state==="dive"){this.player.getEyePos(this._eyeV);let h=this._eyeV.x-i.pos.x,u=this._eyeV.y-i.pos.y,c=this._eyeV.z-i.pos.z,d=Math.hypot(h,u,c)||1;if(i.vel.x=pe(i.vel.x,h/d*jc,2.8,t),i.vel.y=pe(i.vel.y,u/d*jc,2.8,t),i.vel.z=pe(i.vel.z,c/d*jc,2.8,t),i.pos.addScaledVector(i.vel,t),i.diveT-=t,Math.hypot(this._eyeV.x-i.pos.x,this._eyeV.y-i.pos.y,this._eyeV.z-i.pos.z)<1.35||i.diveT<=0||i.pos.y<.45){this._detonate(i,!1);continue}}this._pushOut(i),i.pos.y<.4&&(i.pos.y=.4);let o=Math.hypot(i.vel.x,i.vel.z),l;i.state==="arm"||i.state==="dive"?l=Math.atan2(-(e.x-i.pos.x),-(e.z-i.pos.z)):l=o>.2?Math.atan2(-i.vel.x,-i.vel.z):i.yaw,i.yaw=Gr(i.yaw,l,8,t),i.tilt=pe(i.tilt,-o*.016,4,t),i.life>26&&this._detonate(i,!1)}this._updateMatrices()}reset(){for(let t of this.pool)t.active&&(t.active=!1,this.hull.setMatrixAt(t.idx,this._zero),this.rotor.setMatrixAt(t.idx,this._zero),this.eye.setMatrixAt(t.idx,this._zero));this.count=0,this.free.length=0;for(let t=Jr-1;t>=0;t--)this.free.push(t);this.hull.visible=this.rotor.visible=this.eye.visible=!1,this._flush()}};var Ni=s=>document.getElementById(s);function eh(){let t=new URLSearchParams(location.search).get("touch");return t==="1"?!0:t==="0"?!1:!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)}var th=.18,pl=class{constructor(t={}){if(this.enabled=eh(),this.nativeTouch=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),!this.enabled)return;if(this.canvas=Ni("game-canvas"),this.stick=Ni("tStick"),this.knob=Ni("tStickKnob"),this.fireBtn=Ni("tFire"),this.aimBtn=Ni("tAim"),this.reloadBtn=Ni("tReload"),this.grenadeBtn=Ni("tGrenade"),this.flashBtn=Ni("tFlash"),this.switchBtn=Ni("tSwitch"),this.jumpBtn=Ni("tJump"),this.pauseBtn=Ni("tPause"),!this.canvas||!this.stick||!this.knob||!this.fireBtn){this.enabled=!1;return}this.onPause=t.onPause||null,this.onReload=t.onReload||null,this.onGrenade=t.onGrenade||null,this.onFlashlight=t.onFlashlight||null,this.onJump=t.onJump||null,this.onSwitch=t.onSwitch||null,this.getFlashlight=t.getFlashlight||null,this.axisX=0,this.axisY=0,this.stickActive=!1,this.sprint=!1,this.firing=!1,this.ads=!1,this.lookX=0,this.lookY=0,this._stickId=null,this._lookId=null,this._lookLastX=0,this._lookLastY=0,this._fireId=null,this._fireHeld=!1,this._fireLinger=0,this._hapticOk=typeof navigator.vibrate=="function",document.body.classList.add("touch");let e=Ni("reloadHint");e&&(e.textContent="NAB\xCDT"),this.flashBtn&&this.getFlashlight&&this.flashBtn.classList.toggle("on",!!this.getFlashlight()),this._bind()}_bindStick(){let t=n=>{if(this._stickId===null){n.preventDefault(),this._stickId=n.pointerId,this.stickActive=!0;try{this.stick.setPointerCapture(n.pointerId)}catch{}this._updateStick(n)}},e=n=>{n.pointerId===this._stickId&&(n.preventDefault(),this._updateStick(n))},i=n=>{n.pointerId===this._stickId&&(n.preventDefault(),this._releaseStick())};this.stick.addEventListener("pointerdown",t),this.stick.addEventListener("pointermove",e),this.stick.addEventListener("pointerup",i),this.stick.addEventListener("pointercancel",i),this.stick.addEventListener("lostpointercapture",n=>{n.pointerId===this._stickId&&this._releaseStick()})}_updateStick(t){let e=this.stick.getBoundingClientRect(),i=e.left+e.width/2,n=e.top+e.height/2,r=e.width*.34,a=t.clientX-i,o=t.clientY-n,l=Math.hypot(a,o);l>r&&(a=a/l*r,o=o/l*r);let h=a/r,u=-o/r,c=Math.min(1,Math.hypot(h,u));if(c<th){this.axisX=0,this.axisY=0,this.sprint=!1,this.stick.classList.remove("active","sprint"),this.knob.style.transform="translate3d(0,0,0)";return}let d=(c-th)/(1-th)/c;this.axisX=h*d,this.axisY=u*d,this.sprint=c>.86,this.knob.style.transform="translate3d("+a.toFixed(1)+"px,"+o.toFixed(1)+"px,0)",this.stick.classList.add("active"),this.stick.classList.toggle("sprint",this.sprint)}_releaseStick(){this._stickId=null,this.stickActive=!1,this.axisX=0,this.axisY=0,this.sprint=!1,this.stick.classList.remove("active","sprint"),this.knob.style.transform="translate3d(0,0,0)"}_bindLook(){let t=n=>{if(this._lookId===null){n.preventDefault(),this._lookId=n.pointerId,this._lookLastX=n.clientX,this._lookLastY=n.clientY;try{this.canvas.setPointerCapture(n.pointerId)}catch{}}},e=n=>{if(n.pointerId!==this._lookId)return;n.preventDefault();let r=n.clientX-this._lookLastX,a=n.clientY-this._lookLastY;this._lookLastX=n.clientX,this._lookLastY=n.clientY,this.lookX+=Math.max(-120,Math.min(120,r)),this.lookY+=Math.max(-120,Math.min(120,a))},i=n=>{n.pointerId===this._lookId&&(this._lookId=null)};this.canvas.addEventListener("pointerdown",t),this.canvas.addEventListener("pointermove",e),this.canvas.addEventListener("pointerup",i),this.canvas.addEventListener("pointercancel",i)}_tap(t,e){!t||!e||t.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),this._haptic(),e()})}_bindFire(){let t=i=>{if(i.preventDefault(),i.stopPropagation(),this._fireId===null){this._fireId=i.pointerId,this._fireHeld=!0,this._fireLinger=0,this.firing=!0,this.fireBtn.classList.add("on"),this._haptic();try{this.fireBtn.setPointerCapture(i.pointerId)}catch{}}},e=i=>{i.pointerId===this._fireId&&(i.preventDefault(),this._fireId=null,this._fireHeld=!1,this._fireLinger=.14,this.fireBtn.classList.remove("on"))};this.fireBtn.addEventListener("pointerdown",t),this.fireBtn.addEventListener("pointerup",e),this.fireBtn.addEventListener("pointercancel",e),this.fireBtn.addEventListener("lostpointercapture",i=>{i.pointerId===this._fireId&&e(i)})}_bind(){this._bindStick(),this._bindLook(),this._bindFire(),this._tap(this.reloadBtn,()=>this.onReload&&this.onReload()),this._tap(this.grenadeBtn,()=>this.onGrenade&&this.onGrenade()),this._tap(this.jumpBtn,()=>this.onJump&&this.onJump()),this._tap(this.switchBtn,()=>this.onSwitch&&this.onSwitch()),this._tap(this.pauseBtn,()=>this.onPause&&this.onPause()),this._tap(this.flashBtn,()=>{let t=this.onFlashlight?this.onFlashlight():null;t!=null&&this.flashBtn.classList.toggle("on",!!t)}),this._tap(this.aimBtn,()=>{this.ads=!this.ads,this.aimBtn.classList.toggle("on",this.ads)}),window.addEventListener("orientationchange",()=>this.reset()),window.addEventListener("blur",()=>this.reset())}_haptic(){if(this._hapticOk)try{navigator.vibrate(8)}catch{}}update(t){this.enabled&&!this._fireHeld&&this.firing&&(this._fireLinger-=t,this._fireLinger<=0&&(this.firing=!1,this._fireLinger=0))}reset(){this.enabled&&(this._releaseStick(),this._lookId=null,this.lookX=0,this.lookY=0,this._fireId=null,this._fireHeld=!1,this._fireLinger=0,this.firing=!1,this.ads=!1,this.fireBtn&&this.fireBtn.classList.remove("on"),this.aimBtn&&this.aimBtn.classList.remove("on"))}enterFullscreen(){if(!this.enabled||!this.nativeTouch)return;let t=document.documentElement,e=t.requestFullscreen||t.webkitRequestFullscreen;if(e)try{let i=e.call(t);i&&i.then&&i.then(()=>{try{if(screen.orientation&&screen.orientation.lock){let n=screen.orientation.lock("landscape");n&&n.catch&&n.catch(()=>{})}}catch{}}).catch(()=>{})}catch{}}};var Qr=document.getElementById("game-canvas"),Js=eh();function cx(s){let t=document.createElement("div");t.className="overlay",t.innerHTML='<div class="menuCard"><h2>CHYBA</h2><p class="tagline"></p></div>',t.querySelector(".tagline").textContent=s,document.body.appendChild(t)}var Mi;try{Mi=new qo({canvas:Qr,antialias:!Js,powerPreference:"high-performance"})}catch(s){throw cx("Prohl\xED\u017Ee\u010D nedok\xE1zal spustit WebGL. Zkus jin\xFD prohl\xED\u017Ee\u010D nebo zapni hardwarovou akceleraci."),s}Mi.setPixelRatio(Math.min(window.devicePixelRatio,Js?1.25:1.5));Mi.setSize(window.innerWidth,window.innerHeight);Mi.shadowMap.enabled=!0;Mi.shadowMap.type=$n;Mi.toneMapping=Rr;Mi.toneMappingExposure=1.6;var me=new Zn;me.background=new xt(461328);me.fog=new ur(461328,.011);function hx(s){let i=document.createElement("canvas");i.width=512,i.height=256;let n=i.getContext("2d"),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#080f1c"),r.addColorStop(.34,"#131d2d"),r.addColorStop(.48,"#26303f"),r.addColorStop(.52,"#3a3630"),r.addColorStop(.58,"#181613"),r.addColorStop(1,"#0a0908"),n.fillStyle=r,n.fillRect(0,0,512,256);let a=n.createRadialGradient(512*.68,256*.2,2,512*.68,256*.2,46);a.addColorStop(0,"rgba(210, 224, 255, 0.85)"),a.addColorStop(.22,"rgba(150, 175, 220, 0.32)"),a.addColorStop(1,"rgba(80, 110, 160, 0)"),n.fillStyle=a,n.fillRect(0,0,512,256);for(let u=0;u<22;u++){let c=B(512),d=256*.5+B(-5,7),f=B(12,46),p=n.createRadialGradient(c,d,0,c,d,f),x=Math.random()<.7;p.addColorStop(0,x?"rgba(255, 176, 92, 0.16)":"rgba(120, 160, 220, 0.12)"),p.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=p,n.fillRect(c-f,d-f,f*2,f*2)}let o=new _i(i);o.mapping=zs,o.colorSpace=we;let l=new Gs(s),h=l.fromEquirectangular(o);return o.dispose(),l.dispose(),h.texture}me.environment=hx(Mi);me.environmentIntensity=.34;var se=new We(75,window.innerWidth/window.innerHeight,.08,300);se.rotation.order="YXZ";me.add(se);var ml=1.4,gl=new Sr(5203331,2038550,.95);me.add(gl);var Ye=new Us(12110056,2.05);Ye.position.set(18,26,12);Ye.castShadow=!0;Ye.shadow.mapSize.set(Js?1024:2048,Js?1024:2048);Ye.shadow.camera.near=1;Ye.shadow.camera.far=95;Ye.shadow.camera.left=-34;Ye.shadow.camera.right=34;Ye.shadow.camera.top=34;Ye.shadow.camera.bottom=-34;Ye.shadow.bias=-6e-4;Ye.shadow.normalBias=.03;me.add(Ye);me.add(Ye.target);var _l=new Us(3955334,.6);_l.position.set(-22,14,-18);me.add(_l);function Nd(s){let t=s.ambience;me.background.set(t.background),me.fog.color.set(t.fog),me.fog.density=t.fogDensity,me.environmentIntensity=t.envIntensity*Math.min(ml,1.8),gl.color.set(t.hemiSky),gl.groundColor.set(t.hemiGround),gl.intensity=t.hemi*ml,Ye.color.set(t.moonColor),Ye.intensity=t.moon*ml,_l.color.set(t.fillColor),_l.intensity=t.fill*ml,$r&&$r.setBases&&$r.setBases(me.background,me.fog.color)}var sh=new ll(Mi,me,se,{samples:Js?2:4}),de=new $o,rh=Vr(localStorage.getItem("mm_map")||Zc),ue=xd(me,Mi,rh),je=new rl(me),$r=new ol(me,de);Nd(rh);var Et=new al,vt=new Jo(ue,de),Te=new jo(me,ue,vt,je,de);Te.camera=se;var yn=new tl(me,ue,Te,vt,je,de,Et,se),vn=new fl({scene:me,city:ue,horde:Te,player:vt,effects:je,audio:de,hud:Et,barrels:yn,camera:se}),Qt=new Ko({camera:se,scene:me,horde:Te,city:ue,effects:je,audio:de,hud:Et,player:vt,barrels:yn,drones:vn}),kn=new hl({scene:me,city:ue,horde:Te,player:vt,effects:je,audio:de,hud:Et,barrels:yn,camera:se}),Qi=new el(me,vt,Qt,de,Et,kn),Ud=new ul({horde:Te,player:vt,barrels:yn,pickups:Qi,drones:vn}),xl=new il({player:vt,weapons:Qt}),he=new pl({onPause:()=>zd(),onReload:()=>{Qt.wantReload=!0},onGrenade:()=>kn.throwGrenade(),onFlashlight:()=>{let s=Qt.toggleFlashlight();return Et.banner(s?"SV\xCDTILNA ZAPNUTA":"SV\xCDTILNA VYPNUTA","",900),s},onJump:()=>{vl=!0},onSwitch:()=>{Qt.wantSwitch=(Qt.cur+1)%3},getFlashlight:()=>Qt.flashlightOn}),ge="menu",as={kills:0,headshots:0},oi={num:0,phase:"idle",budget:0,cap:0,spawnT:0,interT:0,boss:null,start(){this.phase="intermission",this.interT=2.2},reset(){this.num=0,this.phase="idle",this.budget=0,this.boss=null,Et.hideBoss()},update(s){if(this.phase==="intermission"){if(this.interT-=s,this.interT<=0){this.num++;let t=xn(Et.diffId),e=this.num%5===0;this.budget=Math.max(4,Math.round((8+this.num*4)*t.budget)),e&&(this.budget=Math.max(5,this.budget-10)),this.cap=Math.min(Math.round((12+this.num*3)*t.cap),55),this.spawnT=.4,this.phase="spawning",Te.hpScale=Math.min(1+(this.num-1)*.06,1.8)*t.hp,Te.dmgScale=Math.min(1+this.num*.02,1.5)*t.dmg,Te.speedScale=Math.min(1+this.num*.02,1.25)*t.speed,Et.setWave(this.num);let i=["Sly\u0161\xED\u0161 je, jak se bl\xED\u017E\xED\u2026","C\xEDt\xED tvoji krev.","Z ulic se oz\xFDv\xE1 \u0161kleven\xED.","Nikdy nekon\u010D\xED.","M\u011Bsto je mrtv\xE9. Ty nejsi."],n=t.drones?Math.min(t.drones+Math.floor((this.num-1)/3),3):0;Et.banner("VLNA "+this.num,(e?"\u0158EZN\xCDK SE PROBOJUJE TROSKAMI":i[Math.min(this.num-1,i.length-1)])+(n?" Pozor na drony!":"")),de.waveHorn();for(let r=0;r<n;r++)vn.spawn(this.num);if(e){let r=Dd()||{x:Bt(vt.pos.x+32,-ue.half,ue.half),z:Bt(vt.pos.z+32,-ue.half,ue.half)};this.boss=Te.spawn("boss",r.x,r.z),this.boss&&(Et.showBoss("\u0158EZN\xCDK",this.boss.hp,this.boss.maxHp),de.bossRoar())}}}else if(this.phase==="spawning"){if(this.spawnT-=s,this.spawnT<=0&&this.budget>0&&Te.alive<this.cap){let t=Dd();t&&(Te.spawn(ux(this.num),t.x,t.z),this.budget--),this.spawnT=B(.45,1.15)*Math.max(.5,1.1-this.num*.05)}this.budget<=0&&(this.phase="active")}else this.phase==="active"&&Te.alive===0&&vn.count===0&&(this.phase="intermission",this.interT=7,Et.banner("VLNA VY\u010CI\u0160T\u011ANA","Nabij se. Dal\u0161\xED p\u0159ich\xE1z\xED."),vt.heal(15*xn(Et.diffId).heal),kn.add(1),de.waveClear(),this.onCleared&&this.onCleared())}};oi.onCleared=()=>{if(ge!=="playing")return;ge="perk",os=ls=!1,he.reset(),Et.clearThreat(),de.setThreat(0,!1),document.exitPointerLock&&document.exitPointerLock();let s=xl.offer(3);if(!s.length){ge="playing";return}Et.showPerks(s,t=>{xl.take(t),Et.hidePerks(),ge==="perk"&&(oi.interT=Math.min(oi.interT,3),ge="playing",Ml())},oi.num)};function ux(s){let t=Math.random(),e=s>=4?Math.min(.04+s*.015,.16):0,i=s>=2?Math.min(.1+s*.04,.45):0;return t<e?"brute":t<e+i?"runner":"walker"}function Dd(){let s=vt.pos,t=ue.half;for(let i=0;i<18;i++){let n=Math.random()<.5,r=Kt(ue.streets),a=B(-t+7,t-7),o=Kt([-3.5,0,3.5]),l=n?r+o:a,h=n?a:r+o,u=Math.hypot(l-s.x,h-s.z);if(!(u<22||u>48)&&!Xs(l,h,ue.colliders,.9))return{x:l,z:h}}let e=B(Math.PI*2);return{x:Bt(s.x+Math.cos(e)*30,-t,t),z:Bt(s.z+Math.sin(e)*30,-t,t)}}var ih=0;function dx(){let s=60,t=!1,e=Te.zombies,i=[];for(let c=0;c<e.length;c++){let d=e[c];if(!d||d.state==="dead"||d.state==="dying")continue;d.type==="boss"&&(t=!0);let f=d.pos.x-vt.pos.x,p=d.pos.z-vt.pos.z,x=Math.hypot(f,p);x<s&&(s=x),x<27&&d.state!=="rise"&&i.push({d:x,dx:f,dz:p})}if(de.setThreat(Bt(1-(s-2)/30,0,1),t),ge!=="playing"){Et.clearThreat();return}let n=-Math.sin(vt.yaw),r=-Math.cos(vt.yaw),a=Math.cos(vt.yaw),o=-Math.sin(vt.yaw),l=[];for(let c of i){let d=c.dx*n+c.dz*r,f=c.dx*a+c.dz*o,p=Math.atan2(f,d);Math.abs(p)<.62||l.push({side:p>0?"r":"l",d:c.d})}l.sort((c,d)=>c.d-d.d),l.length=Math.min(l.length,4);let h={l:0,r:0},u=[];for(let c of l){let d=h[c.side]++,f=d===0?0:(d%2?1:-1)*Math.ceil(d/2)*7,p=Bt(1-c.d/27,0,1);u.push({side:c.side,offset:f,opacity:.28+p*.72,scale:.78+p*.5})}Et.setThreatMarks(u)}Te.onDeath=(s,t)=>{as.kills++,t&&as.headshots++,Et.setKills(as.kills);let e=Math.random(),i=xn(Et.diffId).drops;e<.08*i?Qi.spawn("health",s.pos.x,s.pos.z):e<.17*i?Qi.spawn("rifleAmmo",s.pos.x,s.pos.z):e<.21*i?Qi.spawn("shells",s.pos.x,s.pos.z):e<.245*i&&Qi.spawn("grenade",s.pos.x,s.pos.z),s.type==="boss"&&(oi.boss=null,Et.hideBoss(),Et.banner("\u0158EZN\xCDK PORA\u017DEN","M\u011Bsto na chv\xEDli ztichlo."),vt.heal(35),Qi.spawn("health",s.pos.x+1.2,s.pos.z),Qi.spawn("shells",s.pos.x-1.2,s.pos.z),de.bossDeath())};vt.onDamage=(s,t)=>{if(Et.setHP(vt.hp,vt.maxHp),t){let e=t.x-vt.pos.x,i=t.z-vt.pos.z,n=-Math.sin(vt.yaw),r=-Math.cos(vt.yaw),a=Math.cos(vt.yaw),o=-Math.sin(vt.yaw),l=n*e+r*i,h=a*e+o*i;Et.damageDirection(Math.atan2(h,l)*180/Math.PI)}Et.damageFlash(Bt(s/35,.2,1)),je.addTrauma(.42),de.playerHurt()};vt.onDeath=()=>{Et.hideBoss(),Et.clearThreat(),de.setThreat(0,!1),ge="dead",os=ls=!1,he.reset(),document.exitPointerLock&&document.exitPointerLock(),de.playerDeath(),je.addTrauma(1),setTimeout(()=>{let s=Qt.shotsFired>0?Qt.shotsHit/Qt.shotsFired:0;Et.showGameOver({waves:oi.num,kills:as.kills,headshots:as.headshots,accuracy:s})},1300)};vt.onHeal=(s,t)=>Et.setHP(s,t);Et.setHP(vt.hp,vt.maxHp);Et.onHeartbeat=()=>de.heartbeat();Et.onSettings=s=>{je.shakeStrength=s.shake,de.setVolume(s.vol)};je.shakeStrength=Et.settings.shake;Et.onStart=()=>ah();Et.onResume=()=>mx();Et.onRestart=()=>ah();Et.onMenu=()=>px();Et.setMap(rh.id);Et.onMapChange=s=>{ge==="menu"&&Od(Vr(s))};var Ui=new Set,os=!1,ls=!1,vl=!1,yl=!1;window.addEventListener("keydown",s=>{if(!s.repeat){if(Ui.add(s.code),ge==="perk"){(s.code==="Digit1"||s.code==="Digit2"||s.code==="Digit3")&&(Et.pickPerk(Number(s.code.slice(5))-1),s.preventDefault());return}if(ge==="playing"){if(s.code==="KeyR"&&(Qt.wantReload=!0),s.code==="KeyG"&&kn.throwGrenade(),s.code==="KeyF"){let t=Qt.toggleFlashlight();Et.banner(t?"SV\xCDTILNA ZAPNUTA":"SV\xCDTILNA VYPNUTA","",900)}if(s.code==="Digit1"&&(Qt.wantSwitch=0),s.code==="Digit2"&&(Qt.wantSwitch=1),s.code==="Digit3"&&(Qt.wantSwitch=2),s.code==="Space"&&(vl=!0,s.preventDefault()),s.code==="KeyM"){let t=de.toggleMute();Et.banner(t?"ZVUK VYPNUT":"ZVUK ZAPNUT","",900)}}}});window.addEventListener("keyup",s=>Ui.delete(s.code));Qr.addEventListener("mousedown",s=>{if(ge==="playing"){if(!yl){Ml();return}s.button===0&&(os=!0),s.button===2&&(ls=!0),s.button===1&&(kn.throwGrenade(),s.preventDefault())}});window.addEventListener("mouseup",s=>{s.button===0&&(os=!1),s.button===2&&(ls=!1)});Qr.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("mousemove",s=>{!yl||ge!=="playing"||vt.dead||Fd(s.movementX,s.movementY,1)});function Fd(s,t,e=1){let i=.0021*Et.settings.sens*e,n=75*(Math.PI/180),r=Qt.def.adsFov*(Math.PI/180),a=fx(1,Math.tan(r/2)/Math.tan(n/2),Qt.adsAmount),o=i*a;vt.yaw-=s*o,vt.pitch=Bt(vt.pitch-t*o,-1.55,1.55),Qt.addSway(s,t)}window.addEventListener("wheel",s=>{if(ge!=="playing")return;let t=s.deltaY>0?1:-1;Qt.wantSwitch=(Qt.cur+t+3)%3});function fx(s,t,e){return s+(t-s)*e}function Ml(){if(!he.enabled)try{let s=Qr.requestPointerLock();s&&s.catch&&s.catch(()=>{})}catch{}}document.addEventListener("pointerlockchange",()=>{yl=document.pointerLockElement===Qr,!he.enabled&&!yl&&ge==="playing"&&zd()});function Od(s){ue.map.id!==s.id&&(ue.rebuild(s),Nd(s),yn.rebuild(),Qt.refreshTargets(),vt.reset(ue.spawn))}function Bd(){vt.reset(ue.spawn),Te.clear(),Qi.clear(),Qt.reset(),yn.reset(),kn.reset(),vn.reset(),as.kills=0,as.headshots=0,Et.setKills(0),Et.setHP(vt.hp,vt.maxHp)}function ah(){de.init(),de.setVolume(Et.settings.vol),de.uiStart(),de.setThreat(0,!1),Od(Vr(Et.mapId)),Bd(),xl.reset(),Et.hidePerks(),Et.clearThreat(),oi.reset(),oi.start(),ge="playing",Et.showGame(),he.reset(),he.enterFullscreen(),Ml()}function px(){ge!=="menu"&&(ge="menu",os=ls=!1,he.reset(),document.exitPointerLock&&document.exitPointerLock(),Et.clearThreat(),Et.hideBoss(),Et.hidePerks(),de.setThreat(0,!1),Bd(),oi.reset(),Et.showMenu())}function zd(){ge==="playing"&&(ge="paused",os=ls=!1,he.reset(),Et.clearThreat(),de.setThreat(0,!1),Et.showPause())}function mx(){ge==="paused"&&(ge="playing",Et.hidePause(),Ml())}var nh=new Tr;nh.connect(document);var Zs=new N,Vi={fwd:!1,back:!1,left:!1,right:!1,sprint:!1,jumpQueued:!1,axisX:null,axisY:null},Kr={firing:!1,ads:!1,movement:0};Mi.setAnimationLoop(()=>{nh.update();let s=Bt(nh.getDelta(),0,.1),t=performance.now()/1e3,e=je.timeScaleNow(t),i=s*e;if(he.update(s),je.updateShake(s),ue.update(s),ge==="playing"){he.enabled&&he.stickActive?(Vi.axisX=he.axisX,Vi.axisY=he.axisY):(Vi.axisX=null,Vi.axisY=null),Vi.fwd=Ui.has("KeyW")||Ui.has("ArrowUp"),Vi.back=Ui.has("KeyS")||Ui.has("ArrowDown"),Vi.left=Ui.has("KeyA")||Ui.has("ArrowLeft"),Vi.right=Ui.has("KeyD")||Ui.has("ArrowRight"),Vi.sprint=Ui.has("ShiftLeft")||Ui.has("ShiftRight")||he.enabled&&he.sprint,Vi.jumpQueued=vl,vl=!1,he.enabled&&(he.lookX||he.lookY)&&(vt.dead||Fd(he.lookX,he.lookY,1.35),he.lookX=0,he.lookY=0),vt.update(i,Vi),Te.update(i,t),Kr.firing=os||he.enabled&&he.firing,Kr.ads=ls||he.enabled&&he.ads,Kr.movement=Bt(Math.hypot(vt.vel.x,vt.vel.z)/7,0,1),Qt.update(i,s,Kr,t),Qi.update(i,t),yn.update(i),kn.update(i,t),vn.update(i),Ud.update(s),oi.update(i),ih-=s,ih<=0&&(ih=.2,dx()),oi.boss&&Et.setBossHP(oi.boss.hp,oi.boss.maxHp),vt.getEyePos(Zs),se.position.copy(Zs).add(je.shakeOffset),se.rotation.set(vt.pitch+Qt.recoilP,vt.yaw+Qt.recoilY,je.shakeRoll);let a=4.5*vt.sprintAmt*(1-Qt.adsAmount),o=75+(Qt.def.adsFov-75)*Qt.adsAmount+a;Math.abs(se.fov-o)>.05&&(se.fov=o,se.updateProjectionMatrix());let l=(Qt.def.spreadBase+Qt.bloom)*(1-Qt.adsAmount*.65)+Kr.movement*1.1*(1-Qt.adsAmount*.5);Et.setCrosshairSpread(6+l*6.5,Qt.adsAmount>.6),Et.update(s,t,se)}else ge==="perk"?Et.update(s,t,se):ge==="menu"?(vt.yaw+=s*.07,vt.getEyePos(Zs),se.position.copy(Zs),se.rotation.set(-.03,vt.yaw,0),se.fov!==75&&(se.fov=75,se.updateProjectionMatrix())):ge==="dead"&&(vt.getEyePos(Zs),se.position.copy(Zs).add(je.shakeOffset),se.rotation.set(vt.pitch*(1-vt.deathT)-vt.deathT*.15,vt.yaw,vt.deathT*.5),Te.update(i,t),Et.update(s,t,se));let n=se.position.x,r=se.position.z;Ye.position.set(n+18,26,r+12),Ye.target.position.set(n,0,r),$r.update(s,se),je.update(s,se),sh.render(t)});window.addEventListener("resize",()=>{se.aspect=window.innerWidth/window.innerHeight,se.updateProjectionMatrix(),Mi.setSize(window.innerWidth,window.innerHeight),sh.setSize()});window.game={renderer:Mi,scene:me,camera:se,player:vt,horde:Te,barrels:yn,weapons:Qt,pickups:Qi,grenades:kn,radar:Ud,drones:vn,city:ue,hud:Et,effects:je,audio:de,weather:$r,perks:xl,postfx:sh,touch:he,touchDevice:Js,state:()=>ge,wave:oi,start:ah,debug:{spawn:(s="walker",t=10)=>{let e=B(Math.PI*2),i=Bt(vt.pos.x+Math.cos(e)*t,-ue.half,ue.half),n=Bt(vt.pos.z+Math.sin(e)*t,-ue.half,ue.half);return Te.spawn(s,i,n)},spawnMany:(s=10,t="walker")=>{for(let e=0;e<s;e++){let i=B(Math.PI*2),n=B(12,30);Te.spawn(t,Bt(vt.pos.x+Math.cos(i)*n,-ue.half,ue.half),Bt(vt.pos.z+Math.sin(i)*n,-ue.half,ue.half))}},hurt:(s=20)=>vt.damage(s,vt.pos),god:()=>{vt.invincible=!0,vt.hp=vt.maxHp},explode:(s=0)=>yn.explode(s),drone:(s=1)=>{for(let t=0;t<s;t++)vn.spawn(oi.num||1);return vn.count}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
