var Lp=0,Ih=1,Dp=2;var Ph=1,Kl=2,mi=3,rn=0,ln=1,Kt=2,Ni=0,Ar=1,va=2,Lh=3,Dh=4,Up=5,$i=100,Np=101,Fp=102,Op=103,Bp=104,kp=200,zp=201,Hp=202,Vp=203,Tl=204,El=205,Gp=206,Wp=207,Xp=208,qp=209,$p=210,Yp=211,Zp=212,Kp=213,jp=214,jl=0,Jl=1,Ql=2,Cr=3,ec=4,tc=5,nc=6,ic=7,Uh=0,Jp=1,Qp=2,Fi=0,em=1,tm=2,nm=3,im=4,rm=5,sm=6,om=7,mh="attached",am="detached",Nh=300,Wr=301,Xr=302,rc=303,sc=304,_a=306,Yi=1e3,li=1001,Ds=1002,Wt=1003,oc=1004;var qr=1005;var sn=1006,$s=1007;var ei=1008;var An=1009,Fh=1010,Oh=1011,Ys=1012,ac=1013,ir=1014,On=1015,Zs=1016,lc=1017,cc=1018,Ks=1020,Bh=35902,kh=35899,zh=1021,Hh=1022,cn=1023,Us=1026,js=1027,uc=1028,hc=1029,Vh=1030,fc=1031;var dc=1033,Ma=33776,ba=33777,Sa=33778,wa=33779,pc=35840,mc=35841,gc=35842,xc=35843,yc=36196,vc=37492,_c=37496,Mc=37808,bc=37809,Sc=37810,wc=37811,Tc=37812,Ec=37813,Ac=37814,Cc=37815,Rc=37816,Ic=37817,Pc=37818,Lc=37819,Dc=37820,Uc=37821,Nc=36492,Fc=36494,Oc=36495,Bc=36283,kc=36284,zc=36285,Hc=36286;var Rr=2300,Ir=2301,wl=2302,gh=2400,xh=2401,yh=2402,lm=2500;var Gh=0,Ta=1,Js=2,cm=3200,um=3201;var Wh=0,hm=1,ti="",pt="srgb",Xt="srgb-linear",Vo="linear",mt="srgb";var Tr=7680;var vh=519,fm=512,dm=513,pm=514,Xh=515,mm=516,gm=517,xm=518,ym=519,Al=35044,Vc=35048;var qh="300 es",jn=2e3,Go=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,Bo=Math.PI/180,Pr=180/Math.PI;function Nn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function $h(i,e){return(i%e+e)%e}function sx(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ox(i,e,t){return i!==e?(t-i)/(e-i):0}function ko(i,e,t){return(1-t)*i+t*e}function ax(i,e,t,n){return ko(i,e,1-Math.exp(-t*n))}function lx(i,e=1){return e-Math.abs($h(i,e*2)-e)}function cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ux(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fx(i,e){return i+Math.random()*(e-i)}function dx(i){return i*(.5-Math.random())}function px(i){i!==void 0&&(Vd=i);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mx(i){return i*Bo}function gx(i){return i*Pr}function xx(i){return(i&i-1)===0&&i!==0}function yx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _x(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:Bo,RAD2DEG:Pr,generateUUID:Nn,clamp:Je,euclideanModulo:$h,mapLinear:sx,inverseLerp:ox,lerp:ko,damp:ax,pingpong:lx,smoothstep:cx,smootherstep:ux,randInt:hx,randFloat:fx,randFloatSpread:dx,seededRandom:px,degToRad:mx,radToDeg:gx,isPowerOfTwo:xx,ceilPowerOfTwo:yx,floorPowerOfTwo:vx,setQuaternionFromProperEuler:_x,normalize:dt,denormalize:Kn},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*y,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),M=Math.atan2(b,p*v);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let x=a*v;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+y*x,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new O,Gd=new Ht,Ye=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=r[0],m=r[3],p=r[6],v=r[1],_=r[4],x=r[7],b=r[2],M=r[5],T=r[8];return s[0]=o*y+a*v+l*b,s[3]=o*m+a*_+l*M,s[6]=o*p+a*x+l*T,s[1]=c*y+h*v+u*b,s[4]=c*m+h*_+u*M,s[7]=c*p+h*x+u*T,s[2]=f*y+d*v+g*b,s[5]=f*m+d*_+g*M,s[8]=f*p+d*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(r*c-h*n)*y,e[2]=(a*n-r*o)*y,e[3]=f*y,e[4]=(h*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ku.makeScale(e,t)),this}rotate(e){return this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ku=new Ye;function Yh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vm(){let i=Ns("canvas");return i.style.display="block",i}var Wd={};function Fs(i){i in Wd||(Wd[i]=!0,console.warn(i))}function _m(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Xd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mx(){let i={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=Ls(r.r),r.g=Ls(r.g),r.b=Ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ti?Vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xt]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}var Qe=Mx();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ps===void 0&&(ps=Ns("canvas")),ps.width=e.width,ps.height=e.height;let r=ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ai(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bx=0,Os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zu(r[o].image)):s.push(zu(r[o]))}else s=zu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sx=0,Hu=new O,Dt=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,r=li,s=sn,o=ei,a=cn,l=An,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Nn(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Nh;Dt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,b=(p+1)/2,M=(h+f)/4,T=(u+y)/4,E=(g+m)/4;return _>x&&_>b?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=M/n,s=T/n):x>b?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=M/r,s=E/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=T/s,r=E/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Dt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wo=class extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Za.subVectors(this.max,Eo),ms.subVectors(e.a,Eo),gs.subVectors(e.b,Eo),xs.subVectors(e.c,Eo),Hi.subVectors(gs,ms),Vi.subVectors(xs,gs),Mr.subVectors(ms,xs);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-Mr.z,Mr.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,Mr.z,0,-Mr.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-Mr.y,Mr.x,0];return!Vu(t,ms,gs,xs,Za)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,ms,gs,xs,Za))?!1:(Ka.crossVectors(Hi,Vi),t=[Ka.x,Ka.y,Ka.z],Vu(t,ms,gs,xs,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new O,new O,new O,new O,new O,new O,new O,new O],$n=new O,Ya=new Vt,ms=new O,gs=new O,xs=new O,Hi=new O,Vi=new O,Mr=new O,Eo=new O,Za=new O,Ka=new O,br=new O;function Vu(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){br.fromArray(i,s);let a=r.x*Math.abs(br.x)+r.y*Math.abs(br.y)+r.z*Math.abs(br.z),l=e.dot(br),c=t.dot(br),h=n.dot(br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wx=new Vt,Ao=new O,Gu=new O,Zt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wx.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ao,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Gu)),this.expandByPoint(Ao.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new O,Wu=new O,ja=new O,Gi=new O,Xu=new O,Ja=new O,qu=new O,Zi=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wu.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Wu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ja),a=Gi.dot(this.direction),l=-Gi.dot(ja),c=Gi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wu).addScaledVector(ja,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),r=Mi.dot(Mi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,r,s){Xu.subVectors(t,e),Ja.subVectors(n,e),qu.crossVectors(Xu,Ja);let o=this.direction.dot(qu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);let l=a*this.direction.dot(Ja.crossVectors(Gi,Ja));if(l<0)return null;let c=a*this.direction.dot(Xu.cross(Gi));if(c<0||l+c>o)return null;let h=-a*Gi.dot(qu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,f,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,f,d,g,y,m)}set(e,t,n,r,s,o,a,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tx,e,Ex)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Wi.crossVectors(n,bn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Wi.crossVectors(n,bn)),Wi.normalize(),Qa.crossVectors(bn,Wi),r[0]=Wi.x,r[4]=Qa.x,r[8]=bn.x,r[1]=Wi.y,r[5]=Qa.y,r[9]=bn.y,r[2]=Wi.z,r[6]=Qa.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],v=n[3],_=n[7],x=n[11],b=n[15],M=r[0],T=r[4],E=r[8],w=r[12],S=r[1],I=r[5],z=r[9],B=r[13],N=r[2],P=r[6],U=r[10],C=r[14],R=r[3],D=r[7],V=r[11],H=r[15];return s[0]=o*M+a*S+l*N+c*R,s[4]=o*T+a*I+l*P+c*D,s[8]=o*E+a*z+l*U+c*V,s[12]=o*w+a*B+l*C+c*H,s[1]=h*M+u*S+f*N+d*R,s[5]=h*T+u*I+f*P+d*D,s[9]=h*E+u*z+f*U+d*V,s[13]=h*w+u*B+f*C+d*H,s[2]=g*M+y*S+m*N+p*R,s[6]=g*T+y*I+m*P+p*D,s[10]=g*E+y*z+m*U+p*V,s[14]=g*w+y*B+m*C+p*H,s[3]=v*M+_*S+x*N+b*R,s[7]=v*T+_*I+x*P+b*D,s[11]=v*E+_*z+x*U+b*V,s[15]=v*w+_*B+x*C+b*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*d-n*l*d)+y*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-r*a*h-t*l*u+t*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],v=u*m*c-y*f*c+y*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*y*c-g*u*c+g*a*d-o*y*d-h*a*p+o*u*p,b=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,M=t*v+n*_+r*x+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=v*T,e[1]=(y*f*s-u*m*s-y*r*d+n*m*d+u*r*p-n*f*p)*T,e[2]=(a*m*s-y*l*s+y*r*c-n*m*c-a*r*p+n*l*p)*T,e[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*d-n*l*d)*T,e[4]=_*T,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*T,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*T,e[7]=(o*f*s-h*l*s+h*r*c-t*f*c-o*r*d+t*l*d)*T,e[8]=x*T,e[9]=(g*u*s-h*y*s-g*n*d+t*y*d+h*n*p-t*u*p)*T,e[10]=(o*y*s-g*a*s+g*n*c-t*y*c-o*n*p+t*a*p)*T,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=b*T,e[13]=(h*y*r-g*u*r+g*n*f-t*y*f-h*n*m+t*u*m)*T,e[14]=(g*a*r-o*y*r-g*n*l+t*y*l+o*n*m-t*a*m)*T,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,y=o*h,m=o*u,p=a*u,v=l*c,_=l*h,x=l*u,b=n.x,M=n.y,T=n.z;return r[0]=(1-(y+p))*b,r[1]=(d+x)*b,r[2]=(g-_)*b,r[3]=0,r[4]=(d-x)*M,r[5]=(1-(f+p))*M,r[6]=(m+v)*M,r[7]=0,r[8]=(g+_)*T,r[9]=(m-v)*T,r[10]=(1-(f+y))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ys.set(r[0],r[1],r[2]).length(),o=ys.set(r[4],r[5],r[6]).length(),a=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yn.copy(this);let c=1/s,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=jn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===jn)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Go)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===jn)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Go)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ys=new O,Yn=new De,Tx=new O(0,0,0),Ex=new O(1,1,1),Wi=new O,Qa=new O,bn=new O,$d=new De,Yd=new Ht,Jn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ax=0,Zd=new O,vs=new Ht,bi=new De,el=new O,Co=new O,Cx=new O,Rx=new Ht,Kd=new O(1,0,0),jd=new O(0,1,0),Jd=new O(0,0,1),Qd={type:"added"},Ix={type:"removed"},_s={type:"childadded",child:null},$u={type:"childremoved",child:null},Mt=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Jn,n=new Ht,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Ye}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?el.copy(e):el.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Co,el,this.up):bi.lookAt(el,Co,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),vs.setFromRotationMatrix(bi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ix),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,Cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,Rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Mt.DEFAULT_UP=new O(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new O,Si=new O,Yu=new O,wi=new O,Ms=new O,bs=new O,ep=new O,Zu=new O,Ku=new O,ju=new O,Ju=new ct,Qu=new ct,eh=new ct,Ei=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Zn.subVectors(e,t),r.cross(Zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Zn.subVectors(r,t),Si.subVectors(n,t),Yu.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(Si),l=Zn.dot(Yu),c=Si.dot(Si),h=Si.dot(Yu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ju.setScalar(0),Qu.setScalar(0),eh.setScalar(0),Ju.fromBufferAttribute(e,t),Qu.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ju,s.x),o.addScaledVector(Qu,s.y),o.addScaledVector(eh,s.z),o}static isFrontFacing(e,t,n,r){return Zn.subVectors(n,t),Si.subVectors(e,t),Zn.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Zn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ms.subVectors(r,n),bs.subVectors(s,n),Zu.subVectors(e,n);let l=Ms.dot(Zu),c=bs.dot(Zu);if(l<=0&&c<=0)return t.copy(n);Ku.subVectors(e,r);let h=Ms.dot(Ku),u=bs.dot(Ku);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ms,o);ju.subVectors(e,s);let d=Ms.dot(ju),g=bs.dot(ju);if(g>=0&&d<=g)return t.copy(s);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(bs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ep.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(ep,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},tl={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=$h(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=th(o,s,e+1/3),this.g=th(o,s,e),this.b=th(o,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Qe.workingToColorSpace(Yt.copy(this),e),Math.round(Je(Yt.r*255,0,255))*65536+Math.round(Je(Yt.g*255,0,255))*256+Math.round(Je(Yt.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=pt){Qe.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,r=Yt.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(tl);let n=ko(Xi.h,tl.h,t),r=ko(Xi.s,tl.s,t),s=ko(Xi.l,tl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new ke;ke.NAMES=Mm;var Px=0,on=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Ar,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=El,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tl&&(n.blendSrc=this.blendSrc),this.blendDst!==El&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new O,nl=new ye,Lx=0,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var Xo=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dx=0,Un=new De,nh=new Mt,Ss=new O,Sn=new Vt,Ro=new Vt,kt=new O,gt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(Sn.min,Ro.min),Sn.expandByPoint(kt),kt.addVectors(Sn.max,Ro.max),Sn.expandByPoint(kt)):(Sn.expandByPoint(Ro.min),Sn.expandByPoint(Ro.max))}Sn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(e,c),kt.add(Ss)),r=Math.max(r,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new O,l[E]=new O;let c=new O,h=new O,u=new O,f=new ye,d=new ye,g=new ye,y=new O,m=new O;function p(E,w,S){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[E].add(y),a[w].add(y),a[S].add(y),l[E].add(m),l[w].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,w=v.length;E<w;++E){let S=v[E],I=S.start,z=S.count;for(let B=I,N=I+z;B<N;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new O,x=new O,b=new O,M=new O;function T(E){b.fromBufferAttribute(r,E),M.copy(b);let w=a[E];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(M,w);let I=x.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,I)}for(let E=0,w=v.length;E<w;++E){let S=v[E],I=S.start,z=S.count;for(let B=I,N=I+z;B<N;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tp=new De,Sr=new Zi,il=new Zt,np=new O,rl=new O,sl=new O,ol=new O,ih=new O,al=new O,ip=new O,ll=new O,st=class extends Mt{constructor(e=new gt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){al.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(ih.fromBufferAttribute(u,e),o?al.addScaledVector(ih,h):al.addScaledVector(ih.sub(t),h))}t.add(al)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!(il.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(il,np)===null||Sr.origin.distanceToSquared(np)>(e.far-e.near)**2))&&(tp.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(tp),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,b=_;x<b;x+=3){let M=a.getX(x),T=a.getX(x+1),E=a.getX(x+2);r=cl(this,p,e,n,c,h,u,M,T,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);r=cl(this,o,e,n,c,h,u,v,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,b=_;x<b;x+=3){let M=x,T=x+1,E=x+2;r=cl(this,p,e,n,c,h,u,M,T,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=m,_=m+1,x=m+2;r=cl(this,o,e,n,c,h,u,v,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ux(i,e,t,n,r,s,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===rn,a),l===null)return null;ll.copy(a),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,rl),i.getVertexPosition(l,sl),i.getVertexPosition(c,ol);let h=Ux(i,e,t,n,rl,sl,ol,ip);if(h){let u=new O;Ei.getBarycoord(ip,rl,sl,ol,u),r&&(h.uv=Ei.getInterpolatedAttribute(r,a,l,c,u,new ye)),s&&(h.uv1=Ei.getInterpolatedAttribute(s,a,l,c,u,new ye)),o&&(h.normal=Ei.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Ei.getNormal(rl,sl,ol,f.normal),h.face=f,h.barycoord=u}return h}var Ki=class i extends gt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(y,m,p,v,_,x,b,M,T,E,w){let S=x/T,I=b/E,z=x/2,B=b/2,N=M/2,P=T+1,U=E+1,C=0,R=0,D=new O;for(let V=0;V<U;V++){let H=V*I-B;for(let $=0;$<P;$++){let G=$*S-z;D[y]=G*v,D[m]=H*_,D[p]=N,c.push(D.x,D.y,D.z),D[y]=0,D[m]=0,D[p]=M>0?1:-1,h.push(D.x,D.y,D.z),u.push($/T),u.push(1-V/E),C+=1}}for(let V=0;V<E;V++)for(let H=0;H<T;H++){let $=f+H+P*V,G=f+H+P*(V+1),Q=f+(H+1)+P*(V+1),J=f+(H+1)+P*V;l.push($,G,J),l.push(G,Q,J),R+=6}a.addGroup(d,R,w),d+=R,f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=$r(i[t]);for(let r in n)e[r]=n[r]}return e}function Nx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var bm={clone:$r,merge:jt},Fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fx,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$o=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new O,rp=new ye,sp=new ye,zt=class extends $o{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,rp,sp),t.subVectors(sp,rp)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Ts=1,Pl=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(ws,Ts,e,t);r.layers=this.layers,this.add(r);let s=new zt(ws,Ts,e,t);s.layers=this.layers,this.add(s);let o=new zt(ws,Ts,e,t);o.layers=this.layers,this.add(o);let a=new zt(ws,Ts,e,t);a.layers=this.layers,this.add(a);let l=new zt(ws,Ts,e,t);l.layers=this.layers,this.add(l);let c=new zt(ws,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Dt{constructor(e=[],t=Wr,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),s=new wn({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ni});s.uniforms.tEquirect.value=t;let o=new st(r,s),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=sn),new Pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},St=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ri=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new O,ji=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zs=class extends on{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Es,Io=new O,As=new O,Cs=new O,Rs=new ye,Po=new ye,Sm=new De,ul=new O,Lo=new O,hl=new O,op=new ye,rh=new ye,ap=new ye,Zo=class extends Mt{constructor(e=new zs){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lr(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new ji(n,3,0,!1)),Es.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=Es,this.material=e,this.center=new ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),Sm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Cs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;fl(ul.set(-.5,-.5,0),Cs,o,As,r,s),fl(Lo.set(.5,-.5,0),Cs,o,As,r,s),fl(hl.set(.5,.5,0),Cs,o,As,r,s),op.set(0,0),rh.set(1,0),ap.set(1,1);let a=e.ray.intersectTriangle(ul,Lo,hl,!1,Io);if(a===null&&(fl(Lo.set(-.5,.5,0),Cs,o,As,r,s),rh.set(0,1),a=e.ray.intersectTriangle(ul,hl,Lo,!1,Io),a===null))return;let l=e.ray.origin.distanceTo(Io);l<e.near||l>e.far||t.push({distance:l,point:Io.clone(),uv:Ei.getInterpolation(Io,ul,Lo,hl,op,rh,ap,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fl(i,e,t,n,r,s){Rs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Po.x=s*Rs.x-r*Rs.y,Po.y=r*Rs.x+s*Rs.y):Po.copy(Rs),i.copy(e),i.x+=Po.x,i.y+=Po.y,i.applyMatrix4(Sm)}var lp=new O,cp=new ct,up=new ct,kx=new O,hp=new De,dl=new O,sh=new Zt,fp=new De,oh=new Zi,Dr=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dl),this.boundingBox.expandByPoint(dl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dl),this.boundingSphere.expandByPoint(dl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sh.copy(this.boundingSphere),sh.applyMatrix4(r),e.ray.intersectsSphere(sh)!==!1&&(fp.copy(r).invert(),oh.copy(e.ray).applyMatrix4(fp),!(this.boundingBox!==null&&oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cp.fromBufferAttribute(r.attributes.skinIndex,e),up.fromBufferAttribute(r.attributes.skinWeight,e),lp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=up.getComponent(s);if(o!==0){let a=cp.getComponent(s);hp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(kx.copy(lp).applyMatrix4(hp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ji=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ur=class extends Dt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Wt,h=Wt,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dp=new De,zx=new De,Nr=class i{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:zx;dp.multiplyMatrices(a,t[s]),dp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ur(t,e,e,cn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ji),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Qi=class extends rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new De,pp=new De,pl=[],mp=new Vt,Hx=new De,Do=new st,Uo=new Zt,er=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Hx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),mp.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(mp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Uo.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),e.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Is),pp.multiplyMatrices(n,Is),Do.matrixWorld=pp,Do.raycast(e,pl);for(let o=0,a=pl.length;o<a;o++){let l=pl[o];l.instanceId=s,l.object=this,t.push(l)}pl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(r*this.count),r,this.count,uc,On));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ah=new O,Vx=new O,Gx=new Ye,ai=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ah.subVectors(n,t).cross(Vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ah),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gx.getNormalMatrix(e),r=this.coplanarPoint(ah).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Zt,Wx=new ye(.5,.5),ml=new O,Hs=class{constructor(e=new ai,t=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],y=s[9],m=s[10],p=s[11],v=s[12],_=s[13],x=s[14],b=s[15];if(r[0].setComponents(c-o,d-h,p-g,b-v).normalize(),r[1].setComponents(c+o,d+h,p+g,b+v).normalize(),r[2].setComponents(c+a,d+u,p+y,b+_).normalize(),r[3].setComponents(c-a,d-u,p-y,b-_).normalize(),n)r[4].setComponents(l,f,m,x).normalize(),r[5].setComponents(c-l,d-f,p-m,b-x).normalize();else if(r[4].setComponents(c-l,d-f,p-m,b-x).normalize(),t===jn)r[5].setComponents(c+l,d+f,p+m,b+x).normalize();else if(t===Go)r[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=Wx.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ml.x=r.normal.x>0?e.max.x:e.min.x,ml.y=r.normal.y>0?e.max.y:e.min.y,ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vs=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dl=new O,Ul=new O,gp=new De,No=new Zi,gl=new Zt,lh=new O,xp=new O,Fr=class extends Mt{constructor(e=new gt,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Dl.fromBufferAttribute(t,r-1),Ul.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Dl.distanceTo(Ul);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),gl.radius+=s,e.ray.intersectsSphere(gl)===!1)return;gp.copy(r).invert(),No.copy(e.ray).applyMatrix4(gp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),v=h.getX(y+1),_=xl(this,e,No,l,p,v,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=xl(this,e,No,l,y,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=xl(this,e,No,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=xl(this,e,No,l,g-1,d,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function xl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,r),Ul.fromBufferAttribute(a,s),t.distanceSqToSegment(Dl,Ul,lh,xp)>n)return;lh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lh);if(!(c<e.near||c>e.far))return{distance:c,point:xp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var yp=new O,vp=new O,Ko=class extends Fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)yp.fromBufferAttribute(t,r),vp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+yp.distanceTo(vp);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jo=class extends Fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},tr=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_p=new De,_h=new Zi,yl=new Zt,vl=new O,Or=class extends Mt{constructor(e=new gt,t=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=s,e.ray.intersectsSphere(yl)===!1)return;_p.copy(r).invert(),_h.copy(e.ray).applyMatrix4(_p);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);vl.fromBufferAttribute(u,m),Mp(vl,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)vl.fromBufferAttribute(u,g),Mp(vl,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mp(i,e,t,n,r,s,o){let a=_h.distanceSqToPoint(i);if(a<t){let l=new O;_h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qn=class extends Dt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends Dt{constructor(e,t,n=ir,r,s,o,a=Wt,l=Wt,c,h=Us,u=1){if(h!==Us&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jo=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qo=class i extends gt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new O,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ea=class i extends gt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function v(){let x=new O,b=new O,M=0,T=(t-e)/n;for(let E=0;E<=s;E++){let w=[],S=E/s,I=S*(t-e)+e;for(let z=0;z<=r;z++){let B=z/r,N=B*l+a,P=Math.sin(N),U=Math.cos(N);b.x=I*P,b.y=-S*n+m,b.z=I*U,u.push(b.x,b.y,b.z),x.set(P,T,U).normalize(),f.push(x.x,x.y,x.z),d.push(B,1-S),w.push(g++)}y.push(w)}for(let E=0;E<r;E++)for(let w=0;w<s;w++){let S=y[w][E],I=y[w+1][E],z=y[w+1][E+1],B=y[w][E+1];(e>0||w!==0)&&(h.push(S,I,B),M+=3),(t>0||w!==s-1)&&(h.push(I,z,B),M+=3)}c.addGroup(p,M,0),p+=M}function _(x){let b=g,M=new ye,T=new O,E=0,w=x===!0?e:t,S=x===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let I=g;for(let z=0;z<=r;z++){let N=z/r*l+a,P=Math.cos(N),U=Math.sin(N);T.x=w*U,T.y=m*S,T.z=w*P,u.push(T.x,T.y,T.z),f.push(0,S,0),M.x=P*.5+.5,M.y=U*.5*S+.5,d.push(M.x,M.y),g++}for(let z=0;z<r;z++){let B=b+z,N=I+z;x===!0?h.push(N,N+1,B):h.push(N+1,N,B),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nl=class i extends gt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new O,x=new O,b=new O;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],x),d(t[M+2],b),l(_,x,b,v)}function l(v,_,x,b){let M=b+1,T=[];for(let E=0;E<=M;E++){T[E]=[];let w=v.clone().lerp(x,E/M),S=_.clone().lerp(x,E/M),I=M-E;for(let z=0;z<=I;z++)z===0&&E===M?T[E][z]=w:T[E][z]=w.clone().lerp(S,z/I)}for(let E=0;E<M;E++)for(let w=0;w<2*(M-E)-1;w++){let S=Math.floor(w/2);w%2===0?(f(T[E][S+1]),f(T[E+1][S]),f(T[E][S])):(f(T[E][S+1]),f(T[E+1][S+1]),f(T[E+1][S]))}}function c(v){let _=new O;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(v),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){let v=new O;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let x=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(x,1-b)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],x=o[v+2],b=o[v+4],M=Math.max(_,x,b),T=Math.min(_,x,b);M>.9&&T<.1&&(_<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,_){let x=v*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){let v=new O,_=new O,x=new O,b=new O,M=new ye,T=new ye,E=new ye;for(let w=0,S=0;w<s.length;w+=9,S+=6){v.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),M.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),b.copy(v).add(_).add(x).divideScalar(3);let I=m(b);y(M,S+0,v,I),y(T,S+2,_,I),y(E,S+4,x,I)}}function y(v,_,x,b){b<0&&v.x===1&&(o[_]=v.x-1),x.x===0&&x.z===0&&(o[_]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,r=[],s=[],o=[],a=new O,l=new De;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Je(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gs=class extends Tn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fl=class extends Gs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var _l=new O,ch=new Kh,uh=new Kh,hh=new Kh,Ii=class extends Tn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(_l.subVectors(r[0],r[1]).add(r[0]),c=_l);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(_l.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),ch.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),uh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),hh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),uh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),hh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ch.calc(l),uh.calc(l),hh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Xx(i,e){let t=1-i;return t*t*e}function qx(i,e){return 2*(1-i)*i*e}function $x(i,e){return i*i*e}function zo(i,e,t,n){return Xx(i,e)+qx(i,t)+$x(i,n)}function Yx(i,e){let t=1-i;return t*t*t*e}function Zx(i,e){let t=1-i;return 3*t*t*i*e}function Kx(i,e){return 3*(1-i)*i*i*e}function jx(i,e){return i*i*i*e}function Ho(i,e,t,n,r){return Yx(i,e)+Zx(i,t)+Kx(i,n)+jx(i,r)}var ta=class extends Tn{constructor(e=new ye,t=new ye,n=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ho(e,r.x,s.x,o.x,a.x),Ho(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends Tn{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ho(e,r.x,s.x,o.x,a.x),Ho(e,r.y,s.y,o.y,a.y),Ho(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends Tn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Tn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Tn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(zo(e,r.x,s.x,o.x),zo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Tn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(zo(e,r.x,s.x,o.x),zo(e,r.y,s.y,o.y),zo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(bp(a,l.x,c.x,h.x,u.x),bp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Ii,CubicBezierCurve:ta,CubicBezierCurve3:Ol,EllipseCurve:Gs,LineCurve:na,LineCurve3:Bl,QuadraticBezierCurve:ia,QuadraticBezierCurve3:kr,SplineCurve:ra}),zl=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new kl[r.type]().fromJSON(r))}return this}},sa=class extends zl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ia(this.currentPoint.clone(),new ye(e,t),new ye(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new ta(this.currentPoint.clone(),new ye(e,t),new ye(n,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Gs(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ws=class extends sa{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new sa().fromJSON(r))}return this}};function Jx(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=wm(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=i1(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return oa(s,o,t,a,l,c,0),o}function wm(i,e,t,n,r){let s;if(r===p1(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Sp(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Sp(o/n|0,i[o],i[o+1],s);return s&&Xs(s,s.next)&&(la(s),s=s.next),s}function zr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Ct(t.prev,t,t.next)===0)){if(la(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oa(i,e,t,n,r,s,o){if(!i)return;!o&&s&&l1(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?e1(i,n,r,s):Qx(i)){e.push(l.i,i.i,c.i),la(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=t1(zr(i),e),oa(i,e,t,n,r,s,2)):o===2&&n1(i,e,t,n,r,s):oa(zr(i),e,t,n,r,s,1);break}}}function Qx(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Oo(r,a,s,l,o,c,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e1(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ct(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),p=Mh(d,g,e,t,n),v=Mh(y,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Oo(a,h,l,u,c,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Oo(a,h,l,u,c,f,x.x,x.y)&&Ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Oo(a,h,l,u,c,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Oo(a,h,l,u,c,f,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function t1(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Xs(n,r)&&Em(n,t,t.next,r)&&aa(n,r)&&aa(r,n)&&(e.push(n.i,t.i,r.i),la(t),la(t.next),t=i=r),t=t.next}while(t!==i);return zr(t)}function n1(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h1(o,a)){let l=Am(o,a);o=zr(o,o.next),l=zr(l,l.next),oa(o,e,t,n,r,s,0),oa(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function i1(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=wm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(u1(c))}r.sort(r1);for(let s=0;s<r.length;s++)t=s1(r[s],t);return t}function r1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function s1(i,e){let t=o1(i,e);if(!t)return e;let n=Am(t,i);return zr(n,n.next),zr(t,t.next)}function o1(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Tm(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);aa(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&a1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function a1(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function l1(i,e,t,n){let r=i;do r.z===0&&(r.z=Mh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,c1(r)}function c1(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Mh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tm(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Oo(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Tm(i,e,t,n,r,s,o,a)}function h1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f1(i,e)&&(aa(i,e)&&aa(e,i)&&d1(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||Xs(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function Em(i,e,t,n){let r=bl(Ct(i,e,t)),s=bl(Ct(i,e,n)),o=bl(Ct(t,n,i)),a=bl(Ct(t,n,e));return!!(r!==s&&o!==a||r===0&&Ml(i,t,e)||s===0&&Ml(i,n,e)||o===0&&Ml(t,i,n)||a===0&&Ml(t,e,n))}function Ml(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bl(i){return i>0?1:i<0?-1:0}function f1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Em(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function aa(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function d1(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Am(i,e){let t=bh(i.i,i.x,i.y),n=bh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Sp(i,e,t,n){let r=bh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p1(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Sh=class{static triangulate(e,t,n=2){return Jx(e,t,n)}},Er=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];wp(e),Tp(n,e);let o=e.length;t.forEach(wp);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Tp(n,t[l]);let a=Sh.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function wp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ca=class i extends gt{constructor(e=new Ws([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(r,3)),this.setAttribute("uv",new nt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:m1,_,x=!1,b,M,T,E;p&&(_=p.getSpacedPoints(h),x=!0,f=!1,b=p.computeFrenetFrames(h,!1),M=new O,T=new O,E=new O),f||(m=0,d=0,g=0,y=0);let w=a.extractPoints(c),S=w.shape,I=w.holes;if(!Er.isClockWise(S)){S=S.reverse();for(let le=0,ne=I.length;le<ne;le++){let se=I[le];Er.isClockWise(se)&&(I[le]=se.reverse())}}function B(le){let se=10000000000000001e-36,ae=le[0];for(let de=1;de<=le.length;de++){let he=de%le.length,ve=le[he],We=ve.x-ae.x,Ve=ve.y-ae.y,F=We*We+Ve*Ve,A=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ae.x),Math.abs(ae.y)),Z=se*A*A;if(F<=Z){le.splice(he,1),de--;continue}ae=ve}}B(S),I.forEach(B);let N=I.length,P=S;for(let le=0;le<N;le++){let ne=I[le];S=S.concat(ne)}function U(le,ne,se){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ne,se)}let C=S.length;function R(le,ne,se){let ae,de,he,ve=le.x-ne.x,We=le.y-ne.y,Ve=se.x-le.x,F=se.y-le.y,A=ve*ve+We*We,Z=ve*F-We*Ve;if(Math.abs(Z)>Number.EPSILON){let ee=Math.sqrt(A),fe=Math.sqrt(Ve*Ve+F*F),oe=ne.x-We/ee,Le=ne.y+ve/ee,pe=se.x-F/fe,Te=se.y+Ve/fe,Ie=((pe-oe)*F-(Te-Le)*Ve)/(ve*F-We*Ve);ae=oe+ve*Ie-le.x,de=Le+We*Ie-le.y;let xe=ae*ae+de*de;if(xe<=2)return new ye(ae,de);he=Math.sqrt(xe/2)}else{let ee=!1;ve>Number.EPSILON?Ve>Number.EPSILON&&(ee=!0):ve<-Number.EPSILON?Ve<-Number.EPSILON&&(ee=!0):Math.sign(We)===Math.sign(F)&&(ee=!0),ee?(ae=-We,de=ve,he=Math.sqrt(A)):(ae=ve,de=We,he=Math.sqrt(A/2))}return new ye(ae/he,de/he)}let D=[];for(let le=0,ne=P.length,se=ne-1,ae=le+1;le<ne;le++,se++,ae++)se===ne&&(se=0),ae===ne&&(ae=0),D[le]=R(P[le],P[se],P[ae]);let V=[],H,$=D.concat();for(let le=0,ne=N;le<ne;le++){let se=I[le];H=[];for(let ae=0,de=se.length,he=de-1,ve=ae+1;ae<de;ae++,he++,ve++)he===de&&(he=0),ve===de&&(ve=0),H[ae]=R(se[ae],se[he],se[ve]);V.push(H),$=$.concat(H)}let G;if(m===0)G=Er.triangulateShape(P,I);else{let le=[],ne=[];for(let se=0;se<m;se++){let ae=se/m,de=d*Math.cos(ae*Math.PI/2),he=g*Math.sin(ae*Math.PI/2)+y;for(let ve=0,We=P.length;ve<We;ve++){let Ve=U(P[ve],D[ve],he);j(Ve.x,Ve.y,-de),ae===0&&le.push(Ve)}for(let ve=0,We=N;ve<We;ve++){let Ve=I[ve];H=V[ve];let F=[];for(let A=0,Z=Ve.length;A<Z;A++){let ee=U(Ve[A],H[A],he);j(ee.x,ee.y,-de),ae===0&&F.push(ee)}ae===0&&ne.push(F)}}G=Er.triangulateShape(le,ne)}let Q=G.length,J=g+y;for(let le=0;le<C;le++){let ne=f?U(S[le],$[le],J):S[le];x?(T.copy(b.normals[0]).multiplyScalar(ne.x),M.copy(b.binormals[0]).multiplyScalar(ne.y),E.copy(_[0]).add(T).add(M),j(E.x,E.y,E.z)):j(ne.x,ne.y,0)}for(let le=1;le<=h;le++)for(let ne=0;ne<C;ne++){let se=f?U(S[ne],$[ne],J):S[ne];x?(T.copy(b.normals[le]).multiplyScalar(se.x),M.copy(b.binormals[le]).multiplyScalar(se.y),E.copy(_[le]).add(T).add(M),j(E.x,E.y,E.z)):j(se.x,se.y,u/h*le)}for(let le=m-1;le>=0;le--){let ne=le/m,se=d*Math.cos(ne*Math.PI/2),ae=g*Math.sin(ne*Math.PI/2)+y;for(let de=0,he=P.length;de<he;de++){let ve=U(P[de],D[de],ae);j(ve.x,ve.y,u+se)}for(let de=0,he=I.length;de<he;de++){let ve=I[de];H=V[de];for(let We=0,Ve=ve.length;We<Ve;We++){let F=U(ve[We],H[We],ae);x?j(F.x,F.y+_[h-1].y,_[h-1].x+se):j(F.x,F.y,u+se)}}}X(),q();function X(){let le=r.length/3;if(f){let ne=0,se=C*ne;for(let ae=0;ae<Q;ae++){let de=G[ae];ce(de[2]+se,de[1]+se,de[0]+se)}ne=h+m*2,se=C*ne;for(let ae=0;ae<Q;ae++){let de=G[ae];ce(de[0]+se,de[1]+se,de[2]+se)}}else{for(let ne=0;ne<Q;ne++){let se=G[ne];ce(se[2],se[1],se[0])}for(let ne=0;ne<Q;ne++){let se=G[ne];ce(se[0]+C*h,se[1]+C*h,se[2]+C*h)}}n.addGroup(le,r.length/3-le,0)}function q(){let le=r.length/3,ne=0;re(P,ne),ne+=P.length;for(let se=0,ae=I.length;se<ae;se++){let de=I[se];re(de,ne),ne+=de.length}n.addGroup(le,r.length/3-le,1)}function re(le,ne){let se=le.length;for(;--se>=0;){let ae=se,de=se-1;de<0&&(de=le.length-1);for(let he=0,ve=h+m*2;he<ve;he++){let We=C*he,Ve=C*(he+1),F=ne+ae+We,A=ne+de+We,Z=ne+de+Ve,ee=ne+ae+Ve;Se(F,A,Z,ee)}}}function j(le,ne,se){l.push(le),l.push(ne),l.push(se)}function ce(le,ne,se){Ne(le),Ne(ne),Ne(se);let ae=r.length/3,de=v.generateTopUV(n,r,ae-3,ae-2,ae-1);k(de[0]),k(de[1]),k(de[2])}function Se(le,ne,se,ae){Ne(le),Ne(ne),Ne(ae),Ne(ne),Ne(se),Ne(ae);let de=r.length/3,he=v.generateSideWallUV(n,r,de-6,de-3,de-2,de-1);k(he[0]),k(he[1]),k(he[3]),k(he[1]),k(he[2]),k(he[3])}function Ne(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function k(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return g1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new kl[r.type]().fromJSON(r)),new i(n,e.options)}},m1={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],y=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(f,1-g),new ye(y,1-p)]:[new ye(a,1-l),new ye(h,1-u),new ye(d,1-g),new ye(m,1-p)]}};function g1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ua=class i extends Nl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var an=class i extends gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<c;_++){let x=_*u-s;g.push(x,-v,0),y.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,x=v+c*(p+1),b=v+1+c*(p+1),M=v+1+c*p;d.push(_,x,M),d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ui=class i extends gt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(M+x,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],x=h[p][v],b=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&d.push(_,x,M),(p!==n-1||l<Math.PI)&&d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class i extends gt{constructor(e=new kr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new ye,h=new O,u=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function y(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),v(),p()}function m(_){h=e.getPointAt(_/t,h);let x=o.normals[_],b=o.binormals[_];for(let M=0;M<=r;M++){let T=M/r*Math.PI*2,E=Math.sin(T),w=-Math.cos(T);l.x=w*x.x+E*b.x,l.y=w*x.y+E*b.y,l.z=w*x.z+E*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){let b=(r+1)*(_-1)+(x-1),M=(r+1)*_+(x-1),T=(r+1)*_+x,E=(r+1)*(_-1)+x;g.push(b,M,E),g.push(M,T,E)}}function v(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)c.x=_/t,c.y=x/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Nt=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Hl=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vl=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function x1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function y1(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Ep(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function Cm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Pi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Pi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:s=e,a=2*t-n;break;case yh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:o=e,l=2*n-t;break;case yh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+v*o[c+b]+_*o[l+b]+x*o[u+b];return s}},Wl=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Xl=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sl(t,this.TimeBufferType),this.values=Sl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sl(e.times,Array),values:Sl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ir:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&x1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ir;var Li=class extends mn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Rr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};ha.prototype.ValueTypeName="color";var hi=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};hi.prototype.ValueTypeName="number";var ql=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(s,0,o,c-a,o,c,l);return s}},fi=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends mn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Rr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};di.prototype.ValueTypeName="vector";var fa=class{constructor(e="",t=-1,n=[],r=lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(_1(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(mn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=y1(l);l=Ep(l,1,h),c=Ep(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new hi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,y){if(d.length!==0){let m=[],p=[];Cm(d,m,p,g),m.length!==0&&y.push(new u(f,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)d[f[g].morphTargets[y]]=-1;for(let y in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];m.push(_.time),p.push(_.morphTarget===y?1:0)}r.push(new hi(".morphTargetInfluence["+y+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(di,d+".position",f,"pos",r),n(fi,d+".quaternion",f,"rot",r),n(di,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function v1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return ha;case"quaternion":return fi;case"bool":case"boolean":return Li;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=v1(i.type);if(i.times===void 0){let t=[],n=[];Cm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rm=new $l,pi=class{constructor(e){this.manager=e!==void 0?e:Rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},qs=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ci.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:r});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ti[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,y=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:x})=>{if(_)p.close();else{y+=x.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let M=0,T=h.length;M<T;M++){let E=h[M];E.onProgress&&E.onProgress(b)}p.enqueue(x),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ci.add(`file:${e}`,c);let h=Ti[e];delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ps=new WeakMap,Yl=class extends pi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Ps.get(o);u===void 0&&(u=[],Ps.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=Ns("img");function l(){h(),t&&t(this);let u=Ps.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ps.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),ci.remove(`image:${e}`);let f=Ps.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Ps.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var da=class extends pi{constructor(e){super(e)}load(e,t,n,r){let s=new Dt,o=new Yl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Vr=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pa=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fh=new De,Ap=new O,Cp=new O,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cp),t.updateMatrixWorld(),fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Th=class extends ma{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Pr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ga=class extends Vr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rp=new De,Fo=new O,dh=new O,Eh=class extends ma{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fo),dh.copy(n.position),dh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dh),n.updateMatrixWorld(),r.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Rp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rp,n.coordinateSystem,n.reversedDepth)}},Gr=class extends Vr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},En=class extends $o{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends ma{constructor(){super(new En(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ph=new WeakMap,xa=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(ph.has(o)===!0)r&&r(ph.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),ph.set(l,c),ci.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jh="\\[\\]\\.:\\/",M1=new RegExp("["+jh+"]","g"),Jh="[^"+jh+"]",b1="[^"+jh.replace("\\.","")+"]",S1=/((?:WC+[\/:])*)/.source.replace("WC",Jh),w1=/(WCOD+)?/.source.replace("WCOD",b1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),A1=new RegExp("^"+S1+w1+T1+E1+"$"),C1=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let r=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(e){let t=A1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);C1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Ch;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dw=new Float32Array(1);var Ip=new De,ya=class{constructor(e,t,n=0,r=1/0){this.ray=new Zi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ip.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ip),this}intersectObject(e,t=!0,n=[]){return Rh(e,this,n,t),n.sort(Pp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Rh(e[r],this,n,t);return n.sort(Pp),n}};function Pp(i,e){return i.distance-e.distance}function Rh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Rh(s[o],e,t,!0)}}function Qh(i,e,t,n){let r=R1(n);switch(t){case zh:return i*e;case uc:return i*e/r.components*r.byteLength;case hc:return i*e/r.components*r.byteLength;case Vh:return i*e*2/r.components*r.byteLength;case fc:return i*e*2/r.components*r.byteLength;case Hh:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case dc:return i*e*4/r.components*r.byteLength;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R1(i){switch(i){case An:case Fh:return{byteLength:1,components:1};case Ys:case Oh:case Zs:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case ir:case ac:case On:return{byteLength:4,components:1};case Bh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qm(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function P1(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ty=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ny=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,iy=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ly="gl_FragColor = linearToOutputTexel( gl_FragColor );",cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,py=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,my=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,_y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,wy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ry=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Iy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Py=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hy=`#if defined( USE_POINTS_UV )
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
#endif`,Vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ev=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,gv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,Mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lv=`uniform sampler2D t2D;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Bv=`#if DEPTH_PACKING == 3200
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
}`,kv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,Jv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qv=`#define PHONG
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
}`,e_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,t_=`#define STANDARD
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
}`,n_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,i_=`#define TOON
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
}`,r_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,l_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,c_=`uniform float rotation;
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
}`,u_=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:L1,alphahash_pars_fragment:D1,alphamap_fragment:U1,alphamap_pars_fragment:N1,alphatest_fragment:F1,alphatest_pars_fragment:O1,aomap_fragment:B1,aomap_pars_fragment:k1,batching_pars_vertex:z1,batching_vertex:H1,begin_vertex:V1,beginnormal_vertex:G1,bsdfs:W1,iridescence_fragment:X1,bumpmap_pars_fragment:q1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:Y1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:K1,color_fragment:j1,color_pars_fragment:J1,color_pars_vertex:Q1,color_vertex:ey,common:ty,cube_uv_reflection_fragment:ny,defaultnormal_vertex:iy,displacementmap_pars_vertex:ry,displacementmap_vertex:sy,emissivemap_fragment:oy,emissivemap_pars_fragment:ay,colorspace_fragment:ly,colorspace_pars_fragment:cy,envmap_fragment:uy,envmap_common_pars_fragment:hy,envmap_pars_fragment:fy,envmap_pars_vertex:dy,envmap_physical_pars_fragment:wy,envmap_vertex:py,fog_vertex:my,fog_pars_vertex:gy,fog_fragment:xy,fog_pars_fragment:yy,gradientmap_pars_fragment:vy,lightmap_pars_fragment:_y,lights_lambert_fragment:My,lights_lambert_pars_fragment:by,lights_pars_begin:Sy,lights_toon_fragment:Ty,lights_toon_pars_fragment:Ey,lights_phong_fragment:Ay,lights_phong_pars_fragment:Cy,lights_physical_fragment:Ry,lights_physical_pars_fragment:Iy,lights_fragment_begin:Py,lights_fragment_maps:Ly,lights_fragment_end:Dy,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Ny,logdepthbuf_pars_vertex:Fy,logdepthbuf_vertex:Oy,map_fragment:By,map_pars_fragment:ky,map_particle_fragment:zy,map_particle_pars_fragment:Hy,metalnessmap_fragment:Vy,metalnessmap_pars_fragment:Gy,morphinstance_vertex:Wy,morphcolor_vertex:Xy,morphnormal_vertex:qy,morphtarget_pars_vertex:$y,morphtarget_vertex:Yy,normal_fragment_begin:Zy,normal_fragment_maps:Ky,normal_pars_fragment:jy,normal_pars_vertex:Jy,normal_vertex:Qy,normalmap_pars_fragment:ev,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:nv,clearcoat_pars_fragment:iv,iridescence_pars_fragment:rv,opaque_fragment:sv,packing:ov,premultiplied_alpha_fragment:av,project_vertex:lv,dithering_fragment:cv,dithering_pars_fragment:uv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:fv,shadowmap_pars_fragment:dv,shadowmap_pars_vertex:pv,shadowmap_vertex:mv,shadowmask_pars_fragment:gv,skinbase_vertex:xv,skinning_pars_vertex:yv,skinning_vertex:vv,skinnormal_vertex:_v,specularmap_fragment:Mv,specularmap_pars_fragment:bv,tonemapping_fragment:Sv,tonemapping_pars_fragment:wv,transmission_fragment:Tv,transmission_pars_fragment:Ev,uv_pars_fragment:Av,uv_pars_vertex:Cv,uv_vertex:Rv,worldpos_vertex:Iv,background_vert:Pv,background_frag:Lv,backgroundCube_vert:Dv,backgroundCube_frag:Uv,cube_vert:Nv,cube_frag:Fv,depth_vert:Ov,depth_frag:Bv,distanceRGBA_vert:kv,distanceRGBA_frag:zv,equirect_vert:Hv,equirect_frag:Vv,linedashed_vert:Gv,linedashed_frag:Wv,meshbasic_vert:Xv,meshbasic_frag:qv,meshlambert_vert:$v,meshlambert_frag:Yv,meshmatcap_vert:Zv,meshmatcap_frag:Kv,meshnormal_vert:jv,meshnormal_frag:Jv,meshphong_vert:Qv,meshphong_frag:e_,meshphysical_vert:t_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:r_,points_vert:s_,points_frag:o_,shadow_vert:a_,shadow_frag:l_,sprite_vert:c_,sprite_frag:u_},Ee={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},gi={basic:{uniforms:jt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:jt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:jt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:jt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:jt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:jt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:jt([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:jt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:jt([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:jt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:jt([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:jt([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:jt([Ee.lights,Ee.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};gi.physical={uniforms:jt([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Gc={r:0,b:0,g:0},Yr=new Jn,h_=new De;function f_(i,e,t,n,r,s,o){let a=new ke(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1,b=g(_);b===null?p(a,l):b&&b.isColor&&(p(b,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===_a)?(h===void 0&&(h=new st(new Ki(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:$r(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Yr.copy(x.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Yr)),h.material.toneMapped=Qe.getTransfer(b.colorSpace)!==mt,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new st(new an(2,2),new wn({name:"BackgroundMaterial",uniforms:$r(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(Gc,Zh(i)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:y,addToRenderList:m,dispose:v}}function d_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(S,I,z,B,N){let P=!1,U=u(B,z,I);s!==U&&(s=U,c(s.object)),P=d(S,B,z,N),P&&g(S,B,z,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,x(S,I,z,B),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,z){let B=z.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let P=N[I.id];P===void 0&&(P={},N[I.id]=P);let U=P[B];return U===void 0&&(U=f(l()),P[B]=U),U}function f(S){let I=[],z=[],B=[];for(let N=0;N<t;N++)I[N]=0,z[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,I,z,B){let N=s.attributes,P=I.attributes,U=0,C=z.getAttributes();for(let R in C)if(C[R].location>=0){let V=N[R],H=P[R];if(H===void 0&&(R==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),R==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),V===void 0||V.attribute!==H||H&&V.data!==H.data)return!0;U++}return s.attributesNum!==U||s.index!==B}function g(S,I,z,B){let N={},P=I.attributes,U=0,C=z.getAttributes();for(let R in C)if(C[R].location>=0){let V=P[R];V===void 0&&(R==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),R==="instanceColor"&&S.instanceColor&&(V=S.instanceColor));let H={};H.attribute=V,V&&V.data&&(H.data=V.data),N[R]=H,U++}s.attributes=N,s.attributesNum=U,s.index=B}function y(){let S=s.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let z=s.newAttributes,B=s.enabledAttributes,N=s.attributeDivisors;z[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),N[S]!==I&&(i.vertexAttribDivisor(S,I),N[S]=I)}function v(){let S=s.newAttributes,I=s.enabledAttributes;for(let z=0,B=I.length;z<B;z++)I[z]!==S[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function _(S,I,z,B,N,P,U){U===!0?i.vertexAttribIPointer(S,I,z,N,P):i.vertexAttribPointer(S,I,z,B,N,P)}function x(S,I,z,B){y();let N=B.attributes,P=z.getAttributes(),U=I.defaultAttributeValues;for(let C in P){let R=P[C];if(R.location>=0){let D=N[C];if(D===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(D=S.instanceColor)),D!==void 0){let V=D.normalized,H=D.itemSize,$=e.get(D);if($===void 0)continue;let G=$.buffer,Q=$.type,J=$.bytesPerElement,X=Q===i.INT||Q===i.UNSIGNED_INT||D.gpuType===ac;if(D.isInterleavedBufferAttribute){let q=D.data,re=q.stride,j=D.offset;if(q.isInstancedInterleavedBuffer){for(let ce=0;ce<R.locationSize;ce++)p(R.location+ce,q.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ce=0;ce<R.locationSize;ce++)m(R.location+ce);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ce=0;ce<R.locationSize;ce++)_(R.location+ce,H/R.locationSize,Q,V,re*J,(j+H/R.locationSize*ce)*J,X)}else{if(D.isInstancedBufferAttribute){for(let q=0;q<R.locationSize;q++)p(R.location+q,D.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let q=0;q<R.locationSize;q++)m(R.location+q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let q=0;q<R.locationSize;q++)_(R.location+q,H/R.locationSize,Q,V,H*J,H/R.locationSize*q*J,X)}}else if(U!==void 0){let V=U[C];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(R.location,V);break;case 3:i.vertexAttrib3fv(R.location,V);break;case 4:i.vertexAttrib4fv(R.location,V);break;default:i.vertexAttrib1fv(R.location,V)}}}}v()}function b(){E();for(let S in n){let I=n[S];for(let z in I){let B=I[z];for(let N in B)h(B[N].object),delete B[N];delete I[z]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let z in I){let B=I[z];for(let N in B)h(B[N].object),delete B[N];delete I[z]}delete n[S.id]}function T(S){for(let I in n){let z=n[I];if(z[S.id]===void 0)continue;let B=z[S.id];for(let N in B)h(B[N].object),delete B[N];delete z[S.id]}}function E(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function p_(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function m_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==An&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==On&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:b,maxSamples:M}}function g_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ai,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,_=v*4,x=p.clippingState||null;l.value=x,x=h(g,f,_,d);for(let b=0;b!==_;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==y;++_,x+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function x_(i){let e=new WeakMap;function t(o,a){return a===rc?o.mapping=Wr:a===sc&&(o.mapping=Xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rc||a===sc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var eo=4,Im=[.125,.215,.35,.446,.526,.582],jr=20,ef=new En,Pm=new ke,tf=null,nf=0,rf=0,sf=!1,Kr=(1+Math.sqrt(5))/2,Qs=1/Kr,Lm=[new O(-Kr,Qs,0),new O(Kr,Qs,0),new O(-Qs,0,Kr),new O(Qs,0,Kr),new O(0,Kr,-Qs),new O(0,Kr,Qs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],y_=new O,qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=y_}=s;tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tf,nf,rf),this._renderer.xr.enabled=sf,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wr||e.mapping===Xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Zs,format:cn,colorSpace:Xt,depthBuffer:!1},r=Dm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v_(s)),this._blurMaterial=__(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,ef)}_sceneToCubeUV(e,t,n,r,s){let l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Pm),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let y=new Ut({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new st(new Ki,y),p=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,p=!0):(y.color.copy(Pm),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let b=this._cubeSize;Wc(r,x*b,_>2?b:0,b,b),u.setRenderTarget(r),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Wr||e.mapping===Xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Um());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Wc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ef)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lm[(r-s-1)%Lm.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*jr-1),y=s/g,m=isFinite(s)?1+Math.floor(h*y):jr;m>jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jr}`);let p=[],v=0;for(let T=0;T<jr;++T){let E=T/y,w=Math.exp(-E*E/2);p.push(w),T===0?v+=w:T<m&&(v+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[r],b=3*x*(r>_-eo?r-_+eo:0),M=4*(this._cubeSize-x);Wc(t,b,M,3*x,2*x),l.setRenderTarget(t),l.render(u,ef)}};function v_(i){let e=[],t=[],n=[],r=i,s=i-eo+1+Im.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-eo?l=Im[o-i+eo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let M=0;M<d;M++){let T=M%3*2/3-1,E=M>2?0:-1,w=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(w,y*g*M),_.set(f,m*g*M);let S=[M,M,M,M,M,M];x.set(S,p*g*M)}let b=new gt;b.setAttribute("position",new rt(v,y)),b.setAttribute("uv",new rt(_,m)),b.setAttribute("faceIndex",new rt(x,p)),e.push(b),r>eo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dm(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function __(i,e,t){let n=new Float32Array(jr),r=new O(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Um(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Nm(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function mf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function M_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rc||l===sc,h=l===Wr||l===Xr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new qc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new qc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function b_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function S_(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let v=d.array;y=d.version;for(let _=0,x=v.length;_<x;_+=3){let b=v[_+0],M=v[_+1],T=v[_+2];f.push(b,M,M,T,T,b)}}else if(g!==void 0){let v=g.array;y=g.version;for(let _=0,x=v.length/3-1;_<x;_+=3){let b=_+0,M=_+1,T=_+2;f.push(b,M,M,T,T,b)}}else return;let m=new(Yh(f)?qo:Xo)(f,1);m.version=y;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function w_(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,y,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*y[v];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function T_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function E_(i,e,t){let n=new WeakMap,r=new ct;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*b*4*u),T=new Wo(M,x,b,u);T.type=On,T.needsUpdate=!0;let E=_*4;for(let S=0;S<u;S++){let I=m[S],z=p[S],B=v[S],N=x*b*4*S;for(let P=0;P<I.count;P++){let U=P*E;d===!0&&(r.fromBufferAttribute(I,P),M[N+U+0]=r.x,M[N+U+1]=r.y,M[N+U+2]=r.z,M[N+U+3]=0),g===!0&&(r.fromBufferAttribute(z,P),M[N+U+4]=r.x,M[N+U+5]=r.y,M[N+U+6]=r.z,M[N+U+7]=0),y===!0&&(r.fromBufferAttribute(B,P),M[N+U+8]=r.x,M[N+U+9]=r.y,M[N+U+10]=r.z,M[N+U+11]=B.itemSize===4?r.w:1)}}f={count:u,texture:T,size:new ye(x,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function A_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var e0=new Dt,Fm=new Br(1,1),t0=new Wo,n0=new Il,i0=new Yo,Om=[],Bm=[],km=new Float32Array(16),zm=new Float32Array(9),Hm=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Om[r];if(s===void 0&&(s=new Float32Array(r),Om[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yc(i,e){let t=Bm[e];t===void 0&&(t=new Int32Array(e),Bm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function L_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Hm.set(n),i.uniformMatrix2fv(this.addr,!1,Hm),Ot(t,n)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;zm.set(n),i.uniformMatrix3fv(this.addr,!1,zm),Ot(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;km.set(n),i.uniformMatrix4fv(this.addr,!1,km),Ot(t,n)}}function N_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function G_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Fm.compareFunction=Xh,s=Fm):s=e0,t.setTexture2D(e||s,r)}function W_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||n0,r)}function X_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||i0,r)}function q_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||t0,r)}function $_(i){switch(i){case 5126:return C_;case 35664:return R_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return k_;case 36294:return z_;case 36295:return H_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function Y_(i,e){i.uniform1fv(this.addr,e)}function Z_(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function K_(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function J_(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q_(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eM(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tM(i,e){i.uniform1iv(this.addr,e)}function nM(i,e){i.uniform2iv(this.addr,e)}function iM(i,e){i.uniform3iv(this.addr,e)}function rM(i,e){i.uniform4iv(this.addr,e)}function sM(i,e){i.uniform1uiv(this.addr,e)}function oM(i,e){i.uniform2uiv(this.addr,e)}function aM(i,e){i.uniform3uiv(this.addr,e)}function lM(i,e){i.uniform4uiv(this.addr,e)}function cM(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||e0,s[o])}function uM(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||n0,s[o])}function hM(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||i0,s[o])}function fM(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||t0,s[o])}function dM(i){switch(i){case 5126:return Y_;case 35664:return Z_;case 35665:return K_;case 35666:return j_;case 35674:return J_;case 35675:return Q_;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return rM;case 5125:return sM;case 36294:return oM;case 36295:return aM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return fM}}var af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}},lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dM(t.type)}},cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},of=/(\w+)(\])?(\[|\.)?/g;function Vm(i,e){i.seq.push(e),i.map[e.id]=e}function pM(i,e,t){let n=i.name,r=n.length;for(of.lastIndex=0;;){let s=of.exec(n),o=of.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Vm(t,c===void 0?new af(a,i,e):new lf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new cf(a),Vm(t,u)),t=u}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);pM(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Gm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mM=37297,gM=0;function xM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wm=new Ye;function yM(i){Qe._getMatrix(Wm,Qe.workingColorSpace,i);let e=`mat3( ${Wm.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Vo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+xM(i.getShaderSource(e),a)}else return s}function vM(i,e){let t=yM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _M(i,e){let t;switch(e){case em:t="Linear";break;case tm:t="Reinhard";break;case nm:t="Cineon";break;case im:t="ACESFilmic";break;case sm:t="AgX";break;case om:t="Neutral";break;case rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xc=new O;function MM(){Qe.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function SM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ea(i){return i!==""}function qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $m(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(i){return i.replace(TM,AM)}var EM=new Map;function AM(i,e){let t=Ze[e];if(t===void 0){let n=EM.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uf(t)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ym(i){return i.replace(CM,RM)}function RM(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function IM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function PM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wr:case Xr:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xr:e="ENVMAP_MODE_REFRACTION";break}return e}function DM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case Jp:e="ENVMAP_BLENDING_MIX";break;case Qp:e="ENVMAP_BLENDING_ADD";break}return e}function UM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function NM(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=IM(t),c=PM(t),h=LM(t),u=DM(t),f=UM(t),d=bM(t),g=SM(s),y=r.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(m=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Fi?_M("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,vM("linearToOutputTexel",t.outputColorSpace),MM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),o=uf(o),o=qm(o,t),o=$m(o,t),a=uf(a),a=qm(a,t),a=$m(a,t),o=Ym(o),a=Ym(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,x=v+p+a,b=Gm(r,r.VERTEX_SHADER,_),M=Gm(r,r.FRAGMENT_SHADER,x);r.attachShader(y,b),r.attachShader(y,M),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function T(I){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(y)||"",B=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(M)||"",P=z.trim(),U=B.trim(),C=N.trim(),R=!0,D=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,b,M);else{let V=Xm(r,b,"vertex"),H=Xm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+V+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||C==="")&&(D=!1);D&&(I.diagnostics={runnable:R,programLog:P,vertexShader:{log:U,prefix:m},fragmentShader:{log:C,prefix:p}})}r.deleteShader(b),r.deleteShader(M),E=new to(r,y),w=wM(r,y)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(y,mM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=M,this}var FM=0,hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ff(e),t.set(e,n)),n}},ff=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function OM(i,e,t,n,r,s,o){let a=new Bs,l=new hf,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,I,z,B){let N=z.fog,P=B.geometry,U=w.isMeshStandardMaterial?z.environment:null,C=(w.isMeshStandardMaterial?t:e).get(w.envMap||U),R=C&&C.mapping===_a?C.image.height:null,D=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=V!==void 0?V.length:0,$=0;P.morphAttributes.position!==void 0&&($=1),P.morphAttributes.normal!==void 0&&($=2),P.morphAttributes.color!==void 0&&($=3);let G,Q,J,X;if(D){let ft=gi[D];G=ft.vertexShader,Q=ft.fragmentShader}else G=w.vertexShader,Q=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let q=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),j=B.isInstancedMesh===!0,ce=B.isBatchedMesh===!0,Se=!!w.map,Ne=!!w.matcap,k=!!C,le=!!w.aoMap,ne=!!w.lightMap,se=!!w.bumpMap,ae=!!w.normalMap,de=!!w.displacementMap,he=!!w.emissiveMap,ve=!!w.metalnessMap,We=!!w.roughnessMap,Ve=w.anisotropy>0,F=w.clearcoat>0,A=w.dispersion>0,Z=w.iridescence>0,ee=w.sheen>0,fe=w.transmission>0,oe=Ve&&!!w.anisotropyMap,Le=F&&!!w.clearcoatMap,pe=F&&!!w.clearcoatNormalMap,Te=F&&!!w.clearcoatRoughnessMap,Ie=Z&&!!w.iridescenceMap,xe=Z&&!!w.iridescenceThicknessMap,we=ee&&!!w.sheenColorMap,ze=ee&&!!w.sheenRoughnessMap,Ae=!!w.specularMap,_e=!!w.specularColorMap,Ue=!!w.specularIntensityMap,W=fe&&!!w.transmissionMap,me=fe&&!!w.thicknessMap,be=!!w.gradientMap,Pe=!!w.alphaMap,ge=w.alphaTest>0,ue=!!w.alphaHash,Fe=!!w.extensions,$e=Fi;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&($e=i.toneMapping);let ht={shaderID:D,shaderType:w.type,shaderName:w.name,vertexShader:G,fragmentShader:Q,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ce,batchingColor:ce&&B._colorsTexture!==null,instancing:j,instancingColor:j&&B.instanceColor!==null,instancingMorph:j&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Xt,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:Ne,envMap:k,envMapMode:k&&C.mapping,envMapCubeUVHeight:R,aoMap:le,lightMap:ne,bumpMap:se,normalMap:ae,displacementMap:f&&de,emissiveMap:he,normalMapObjectSpace:ae&&w.normalMapType===hm,normalMapTangentSpace:ae&&w.normalMapType===Wh,metalnessMap:ve,roughnessMap:We,anisotropy:Ve,anisotropyMap:oe,clearcoat:F,clearcoatMap:Le,clearcoatNormalMap:pe,clearcoatRoughnessMap:Te,dispersion:A,iridescence:Z,iridescenceMap:Ie,iridescenceThicknessMap:xe,sheen:ee,sheenColorMap:we,sheenRoughnessMap:ze,specularMap:Ae,specularColorMap:_e,specularIntensityMap:Ue,transmission:fe,transmissionMap:W,thicknessMap:me,gradientMap:be,opaque:w.transparent===!1&&w.blending===Ar&&w.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ge,alphaHash:ue,combine:w.combine,mapUv:Se&&y(w.map.channel),aoMapUv:le&&y(w.aoMap.channel),lightMapUv:ne&&y(w.lightMap.channel),bumpMapUv:se&&y(w.bumpMap.channel),normalMapUv:ae&&y(w.normalMap.channel),displacementMapUv:de&&y(w.displacementMap.channel),emissiveMapUv:he&&y(w.emissiveMap.channel),metalnessMapUv:ve&&y(w.metalnessMap.channel),roughnessMapUv:We&&y(w.roughnessMap.channel),anisotropyMapUv:oe&&y(w.anisotropyMap.channel),clearcoatMapUv:Le&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:we&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:ze&&y(w.sheenRoughnessMap.channel),specularMapUv:Ae&&y(w.specularMap.channel),specularColorMapUv:_e&&y(w.specularColorMap.channel),specularIntensityMapUv:Ue&&y(w.specularIntensityMap.channel),transmissionMapUv:W&&y(w.transmissionMap.channel),thicknessMapUv:me&&y(w.thicknessMap.channel),alphaMapUv:Pe&&y(w.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ae||Ve),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(Se||Pe),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:B.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&Qe.getTransfer(w.map.colorSpace)===mt,decodeVideoTextureEmissive:he&&w.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(w.emissiveMap.colorSpace)===mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Kt,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Fe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&w.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(v(S,w),_(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let S=g[w.type],I;if(S){let z=gi[S];I=bm.clone(z.uniforms)}else I=w.uniforms;return I}function b(w,S){let I;for(let z=0,B=h.length;z<B;z++){let N=h[z];if(N.cacheKey===S){I=N,++I.usedTimes;break}}return I===void 0&&(I=new NM(i,S,w,s),h.push(I)),I}function M(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function BM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function kM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Km(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,g,y,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||kM),n.length>1&&n.sort(f||Km),r.length>1&&r.sort(f||Km)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function zM(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new jm,i.set(n,[o])):r>=s.length?(o=new jm,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ke};break;case"SpotLight":t={position:new O,direction:new O,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function VM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var GM=0;function WM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XM(i){let e=new HM,t=VM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new De,o=new De;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,v=0,_=0,x=0,b=0,M=0,T=0;c.sort(WM);for(let w=0,S=c.length;w<S;w++){let I=c[w],z=I.color,B=I.intensity,N=I.distance,P=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*B,u+=z.g*B,f+=z.b*B;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],B);T++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let C=I.shadow,R=t.get(I);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=U,d++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(z).multiplyScalar(B),U.distance=N,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[y]=U;let C=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,C.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[y]=C.matrix,I.castShadow){let R=t.get(I);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,n.spotShadow[y]=R,n.spotShadowMap[y]=P,x++}y++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(z).multiplyScalar(B),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=U,m++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let C=I.shadow,R=t.get(I);R.shadowIntensity=C.intensity,R.shadowBias=C.bias,R.shadowNormalBias=C.normalBias,R.shadowRadius=C.radius,R.shadowMapSize=C.mapSize,R.shadowCameraNear=C.camera.near,R.shadowCameraFar=C.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=U,g++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(B),U.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==_||E.numSpotShadows!==x||E.numSpotMaps!==b||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=_,E.numSpotShadows=x,E.numSpotMaps=b,E.numLightProbes=T,n.version=GM++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Jm(i){let e=new XM(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function qM(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Jm(i),e.set(r,[a])):s>=o.length?(a=new Jm(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ZM(i,e,t){let n=new Hs,r=new ye,s=new ye,o=new ct,a=new Hl({depthPacking:um}),l=new Vl,c={},h=t.maxTextureSize,u={[rn]:ln,[ln]:rn,[Kt]:Kt},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:$M,fragmentShader:YM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(M,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ni),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=p!==mi&&this.type===mi,N=p===mi&&this.type!==mi;for(let P=0,U=M.length;P<U;P++){let C=M[P],R=C.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);let D=R.getFrameExtents();if(r.multiply(D),s.copy(R.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/D.x),r.x=s.x*D.x,R.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/D.y),r.y=s.y*D.y,R.mapSize.y=s.y)),R.map===null||B===!0||N===!0){let H=this.type!==mi?{minFilter:Wt,magFilter:Wt}:{};R.map!==null&&R.map.dispose(),R.map=new Fn(r.x,r.y,H),R.map.texture.name=C.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let V=R.getViewportCount();for(let H=0;H<V;H++){let $=R.getViewport(H);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),z.viewport(o),R.updateMatrices(C,H),n=R.getFrustum(),x(T,E,R.camera,C,this.type)}R.isPointLightShadow!==!0&&this.type===mi&&v(R,E),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,I)};function v(M,T){let E=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Fn(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,E,f,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,E,d,y,null)}function _(M,T,E,w){let S=null,I=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)S=I;else if(S=E.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let z=S.uuid,B=T.uuid,N=c[z];N===void 0&&(N={},c[z]=N);let P=N[B];P===void 0&&(P=S.clone(),N[B]=P,T.addEventListener("dispose",b)),S=P}if(S.visible=T.visible,S.wireframe=T.wireframe,w===mi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=E}return S}function x(M,T,E,w,S){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===mi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let B=e.update(M),N=M.material;if(Array.isArray(N)){let P=B.groups;for(let U=0,C=P.length;U<C;U++){let R=P[U],D=N[R.materialIndex];if(D&&D.visible){let V=_(M,D,w,S);M.onBeforeShadow(i,M,T,E,B,V,R),i.renderBufferDirect(E,null,B,V,M,R),M.onAfterShadow(i,M,T,E,B,V,R)}}}else if(N.visible){let P=_(M,N,w,S);M.onBeforeShadow(i,M,T,E,B,P,null),i.renderBufferDirect(E,null,B,P,M,null),M.onAfterShadow(i,M,T,E,B,P,null)}}let z=M.children;for(let B=0,N=z.length;B<N;B++)x(z[B],T,E,w,S)}function b(M){M.target.removeEventListener("dispose",b);for(let E in c){let w=c[E],S=M.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var KM={[jl]:Jl,[Ql]:nc,[ec]:ic,[Cr]:tc,[Jl]:jl,[nc]:Ql,[ic]:ec,[tc]:Cr};function jM(i,e){function t(){let W=!1,me=new ct,be=null,Pe=new ct(0,0,0,0);return{setMask:function(ge){be!==ge&&!W&&(i.colorMask(ge,ge,ge,ge),be=ge)},setLocked:function(ge){W=ge},setClear:function(ge,ue,Fe,$e,ht){ht===!0&&(ge*=$e,ue*=$e,Fe*=$e),me.set(ge,ue,Fe,$e),Pe.equals(me)===!1&&(i.clearColor(ge,ue,Fe,$e),Pe.copy(me))},reset:function(){W=!1,be=null,Pe.set(-1,0,0,0)}}}function n(){let W=!1,me=!1,be=null,Pe=null,ge=null;return{setReversed:function(ue){if(me!==ue){let Fe=e.get("EXT_clip_control");ue?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),me=ue;let $e=ge;ge=null,this.setClear($e)}},getReversed:function(){return me},setTest:function(ue){ue?q(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ue){be!==ue&&!W&&(i.depthMask(ue),be=ue)},setFunc:function(ue){if(me&&(ue=KM[ue]),Pe!==ue){switch(ue){case jl:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case Ql:i.depthFunc(i.LESS);break;case Cr:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ue}},setLocked:function(ue){W=ue},setClear:function(ue){ge!==ue&&(me&&(ue=1-ue),i.clearDepth(ue),ge=ue)},reset:function(){W=!1,be=null,Pe=null,ge=null,me=!1}}}function r(){let W=!1,me=null,be=null,Pe=null,ge=null,ue=null,Fe=null,$e=null,ht=null;return{setTest:function(ft){W||(ft?q(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(ft){me!==ft&&!W&&(i.stencilMask(ft),me=ft)},setFunc:function(ft,vi,oi){(be!==ft||Pe!==vi||ge!==oi)&&(i.stencilFunc(ft,vi,oi),be=ft,Pe=vi,ge=oi)},setOp:function(ft,vi,oi){(ue!==ft||Fe!==vi||$e!==oi)&&(i.stencilOp(ft,vi,oi),ue=ft,Fe=vi,$e=oi)},setLocked:function(ft){W=ft},setClear:function(ft){ht!==ft&&(i.clearStencil(ft),ht=ft)},reset:function(){W=!1,me=null,be=null,Pe=null,ge=null,ue=null,Fe=null,$e=null,ht=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,v=null,_=null,x=null,b=null,M=null,T=new ke(0,0,0),E=0,w=!1,S=null,I=null,z=null,B=null,N=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,C=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(R)[1]),U=C>=1):R.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),U=C>=2);let D=null,V={},H=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),G=new ct().fromArray(H),Q=new ct().fromArray($);function J(W,me,be,Pe){let ge=new Uint8Array(4),ue=i.createTexture();i.bindTexture(W,ue),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<be;Fe++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(me+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ue}let X={};X[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Cr),se(!1),ae(Ih),q(i.CULL_FACE),le(Ni);function q(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function re(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function j(W,me){return u[W]!==me?(i.bindFramebuffer(W,me),u[W]=me,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ce(W,me){let be=d,Pe=!1;if(W){be=f.get(me),be===void 0&&(be=[],f.set(me,be));let ge=W.textures;if(be.length!==ge.length||be[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Fe=ge.length;ue<Fe;ue++)be[ue]=i.COLOR_ATTACHMENT0+ue;be.length=ge.length,Pe=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(be)}function Se(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let Ne={[$i]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[Fp]:i.FUNC_REVERSE_SUBTRACT};Ne[Op]=i.MIN,Ne[Bp]=i.MAX;let k={[kp]:i.ZERO,[zp]:i.ONE,[Hp]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[$p]:i.SRC_ALPHA_SATURATE,[Xp]:i.DST_COLOR,[Gp]:i.DST_ALPHA,[Vp]:i.ONE_MINUS_SRC_COLOR,[El]:i.ONE_MINUS_SRC_ALPHA,[qp]:i.ONE_MINUS_DST_COLOR,[Wp]:i.ONE_MINUS_DST_ALPHA,[Yp]:i.CONSTANT_COLOR,[Zp]:i.ONE_MINUS_CONSTANT_COLOR,[Kp]:i.CONSTANT_ALPHA,[jp]:i.ONE_MINUS_CONSTANT_ALPHA};function le(W,me,be,Pe,ge,ue,Fe,$e,ht,ft){if(W===Ni){y===!0&&(re(i.BLEND),y=!1);return}if(y===!1&&(q(i.BLEND),y=!0),W!==Up){if(W!==m||ft!==w){if((p!==$i||x!==$i)&&(i.blendEquation(i.FUNC_ADD),p=$i,x=$i),ft)switch(W){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,_=null,b=null,M=null,T.set(0,0,0),E=0,m=W,w=ft}return}ge=ge||me,ue=ue||be,Fe=Fe||Pe,(me!==p||ge!==x)&&(i.blendEquationSeparate(Ne[me],Ne[ge]),p=me,x=ge),(be!==v||Pe!==_||ue!==b||Fe!==M)&&(i.blendFuncSeparate(k[be],k[Pe],k[ue],k[Fe]),v=be,_=Pe,b=ue,M=Fe),($e.equals(T)===!1||ht!==E)&&(i.blendColor($e.r,$e.g,$e.b,ht),T.copy($e),E=ht),m=W,w=!1}function ne(W,me){W.side===Kt?re(i.CULL_FACE):q(i.CULL_FACE);let be=W.side===ln;me&&(be=!be),se(be),W.blending===Ar&&W.transparent===!1?le(Ni):le(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let Pe=W.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),he(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(W){S!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),S=W)}function ae(W){W!==Lp?(q(i.CULL_FACE),W!==I&&(W===Ih?i.cullFace(i.BACK):W===Dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),I=W}function de(W){W!==z&&(U&&i.lineWidth(W),z=W)}function he(W,me,be){W?(q(i.POLYGON_OFFSET_FILL),(B!==me||N!==be)&&(i.polygonOffset(me,be),B=me,N=be)):re(i.POLYGON_OFFSET_FILL)}function ve(W){W?q(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function We(W){W===void 0&&(W=i.TEXTURE0+P-1),D!==W&&(i.activeTexture(W),D=W)}function Ve(W,me,be){be===void 0&&(D===null?be=i.TEXTURE0+P-1:be=D);let Pe=V[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},V[be]=Pe),(Pe.type!==W||Pe.texture!==me)&&(D!==be&&(i.activeTexture(be),D=be),i.bindTexture(W,me||X[W]),Pe.type=W,Pe.texture=me)}function F(){let W=V[D];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ee(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(W){G.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),G.copy(W))}function ze(W){Q.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Q.copy(W))}function Ae(W,me){let be=c.get(me);be===void 0&&(be=new WeakMap,c.set(me,be));let Pe=be.get(W);Pe===void 0&&(Pe=i.getUniformBlockIndex(me,W.name),be.set(W,Pe))}function _e(W,me){let Pe=c.get(me).get(W);l.get(me)!==Pe&&(i.uniformBlockBinding(me,Pe,W.__bindingPointIndex),l.set(me,Pe))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},D=null,V={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,v=null,_=null,x=null,b=null,M=null,T=new ke(0,0,0),E=0,w=!1,S=null,I=null,z=null,B=null,N=null,G.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:re,bindFramebuffer:j,drawBuffers:ce,useProgram:Se,setBlending:le,setMaterial:ne,setFlipSided:se,setCullFace:ae,setLineWidth:de,setPolygonOffset:he,setScissorTest:ve,activeTexture:We,bindTexture:Ve,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:Z,texImage2D:Ie,texImage3D:xe,updateUBOMapping:Ae,uniformBlockBinding:_e,texStorage2D:pe,texStorage3D:Te,texSubImage2D:ee,texSubImage3D:fe,compressedTexSubImage2D:oe,compressedTexSubImage3D:Le,scissor:we,viewport:ze,reset:Ue}}function JM(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return d?new OffscreenCanvas(F,A):Ns("canvas")}function y(F,A,Z){let ee=1,fe=Ve(F);if((fe.width>Z||fe.height>Z)&&(ee=Z/Math.max(fe.width,fe.height)),ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let oe=Math.floor(ee*fe.width),Le=Math.floor(ee*fe.height);u===void 0&&(u=g(oe,Le));let pe=A?g(oe,Le):u;return pe.width=oe,pe.height=Le,pe.getContext("2d").drawImage(F,0,0,oe,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+oe+"x"+Le+")."),pe}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(F,A,Z,ee,fe=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let oe=A;if(A===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),A===i.RGBA){let Le=fe?Vo:Qe.getTransfer(ee);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=Le===mt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(F,A){let Z;return F?A===null||A===ir||A===Ks?Z=i.DEPTH24_STENCIL8:A===On?Z=i.DEPTH32F_STENCIL8:A===Ys&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ir||A===Ks?Z=i.DEPTH_COMPONENT24:A===On?Z=i.DEPTH_COMPONENT32F:A===Ys&&(Z=i.DEPTH_COMPONENT16),Z}function b(F,A){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Wt&&F.minFilter!==sn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function M(F){let A=F.target;A.removeEventListener("dispose",M),E(A),A.isVideoTexture&&h.delete(A)}function T(F){let A=F.target;A.removeEventListener("dispose",T),S(A)}function E(F){let A=n.get(F);if(A.__webglInit===void 0)return;let Z=F.source,ee=f.get(Z);if(ee){let fe=ee[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&w(F),Object.keys(ee).length===0&&f.delete(Z)}n.remove(F)}function w(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let Z=F.source,ee=f.get(Z);delete ee[A.__cacheKey],o.memory.textures--}function S(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let fe=0;fe<A.__webglFramebuffer[ee].length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[ee][fe]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=F.textures;for(let ee=0,fe=Z.length;ee<fe;ee++){let oe=n.get(Z[ee]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(Z[ee])}n.remove(F)}let I=0;function z(){I=0}function B(){let F=I;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),I+=1,F}function N(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function P(F,A){let Z=n.get(F);if(F.isVideoTexture&&ve(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){let ee=F.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,F,A);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function U(F,A){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){X(Z,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function C(F,A){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){X(Z,F,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function R(F,A){let Z=n.get(F);if(F.version>0&&Z.__version!==F.version){q(Z,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let D={[Yi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Ds]:i.MIRRORED_REPEAT},V={[Wt]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[$s]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},H={[fm]:i.NEVER,[ym]:i.ALWAYS,[dm]:i.LESS,[Xh]:i.LEQUAL,[pm]:i.EQUAL,[xm]:i.GEQUAL,[mm]:i.GREATER,[gm]:i.NOTEQUAL};function $(F,A){if(A.type===On&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===sn||A.magFilter===$s||A.magFilter===qr||A.magFilter===ei||A.minFilter===sn||A.minFilter===$s||A.minFilter===qr||A.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,D[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,D[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,D[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,V[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,V[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Wt||A.minFilter!==qr&&A.minFilter!==ei||A.type===On&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function G(F,A){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",M));let ee=A.source,fe=f.get(ee);fe===void 0&&(fe={},f.set(ee,fe));let oe=N(A);if(oe!==F.__cacheKey){fe[oe]===void 0&&(fe[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),fe[oe].usedTimes++;let Le=fe[F.__cacheKey];Le!==void 0&&(fe[F.__cacheKey].usedTimes--,Le.usedTimes===0&&w(A)),F.__cacheKey=oe,F.__webglTexture=fe[oe].texture}return Z}function Q(F,A,Z){return Math.floor(Math.floor(F/Z)/A)}function J(F,A,Z,ee){let oe=F.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,ee,A.data);else{oe.sort((xe,we)=>xe.start-we.start);let Le=0;for(let xe=1;xe<oe.length;xe++){let we=oe[Le],ze=oe[xe],Ae=we.start+we.count,_e=Q(ze.start,A.width,4),Ue=Q(we.start,A.width,4);ze.start<=Ae+1&&_e===Ue&&Q(ze.start+ze.count-1,A.width,4)===_e?we.count=Math.max(we.count,ze.start+ze.count-we.start):(++Le,oe[Le]=ze)}oe.length=Le+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let xe=0,we=oe.length;xe<we;xe++){let ze=oe[xe],Ae=Math.floor(ze.start/4),_e=Math.ceil(ze.count/4),Ue=Ae%A.width,W=Math.floor(Ae/A.width),me=_e,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,Ue,W,me,be,Z,ee,A.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function X(F,A,Z){let ee=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=i.TEXTURE_3D);let fe=G(F,A),oe=A.source;t.bindTexture(ee,F.__webglTexture,i.TEXTURE0+Z);let Le=n.get(oe);if(oe.version!==Le.__version||fe===!0){t.activeTexture(i.TEXTURE0+Z);let pe=Qe.getPrimaries(Qe.workingColorSpace),Te=A.colorSpace===ti?null:Qe.getPrimaries(A.colorSpace),Ie=A.colorSpace===ti||pe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let xe=y(A.image,!1,r.maxTextureSize);xe=We(A,xe);let we=s.convert(A.format,A.colorSpace),ze=s.convert(A.type),Ae=_(A.internalFormat,we,ze,A.colorSpace,A.isVideoTexture);$(ee,A);let _e,Ue=A.mipmaps,W=A.isVideoTexture!==!0,me=Le.__version===void 0||fe===!0,be=oe.dataReady,Pe=b(A,xe);if(A.isDepthTexture)Ae=x(A.format===js,A.type),me&&(W?t.texStorage2D(i.TEXTURE_2D,1,Ae,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Ae,xe.width,xe.height,0,we,ze,null));else if(A.isDataTexture)if(Ue.length>0){W&&me&&t.texStorage2D(i.TEXTURE_2D,Pe,Ae,Ue[0].width,Ue[0].height);for(let ge=0,ue=Ue.length;ge<ue;ge++)_e=Ue[ge],W?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,_e.width,_e.height,we,ze,_e.data):t.texImage2D(i.TEXTURE_2D,ge,Ae,_e.width,_e.height,0,we,ze,_e.data);A.generateMipmaps=!1}else W?(me&&t.texStorage2D(i.TEXTURE_2D,Pe,Ae,xe.width,xe.height),be&&J(A,xe,we,ze)):t.texImage2D(i.TEXTURE_2D,0,Ae,xe.width,xe.height,0,we,ze,xe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){W&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Ae,Ue[0].width,Ue[0].height,xe.depth);for(let ge=0,ue=Ue.length;ge<ue;ge++)if(_e=Ue[ge],A.format!==cn)if(we!==null)if(W){if(be)if(A.layerUpdates.size>0){let Fe=Qh(_e.width,_e.height,A.format,A.type);for(let $e of A.layerUpdates){let ht=_e.data.subarray($e*Fe/_e.data.BYTES_PER_ELEMENT,($e+1)*Fe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,$e,_e.width,_e.height,1,we,ht)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,_e.width,_e.height,xe.depth,we,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ae,_e.width,_e.height,xe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,_e.width,_e.height,xe.depth,we,ze,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ae,_e.width,_e.height,xe.depth,0,we,ze,_e.data)}else{W&&me&&t.texStorage2D(i.TEXTURE_2D,Pe,Ae,Ue[0].width,Ue[0].height);for(let ge=0,ue=Ue.length;ge<ue;ge++)_e=Ue[ge],A.format!==cn?we!==null?W?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,_e.width,_e.height,we,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ae,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,_e.width,_e.height,we,ze,_e.data):t.texImage2D(i.TEXTURE_2D,ge,Ae,_e.width,_e.height,0,we,ze,_e.data)}else if(A.isDataArrayTexture)if(W){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Ae,xe.width,xe.height,xe.depth),be)if(A.layerUpdates.size>0){let ge=Qh(xe.width,xe.height,A.format,A.type);for(let ue of A.layerUpdates){let Fe=xe.data.subarray(ue*ge/xe.data.BYTES_PER_ELEMENT,(ue+1)*ge/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,xe.width,xe.height,1,we,ze,Fe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,we,ze,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,xe.width,xe.height,xe.depth,0,we,ze,xe.data);else if(A.isData3DTexture)W?(me&&t.texStorage3D(i.TEXTURE_3D,Pe,Ae,xe.width,xe.height,xe.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,we,ze,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,xe.width,xe.height,xe.depth,0,we,ze,xe.data);else if(A.isFramebufferTexture){if(me)if(W)t.texStorage2D(i.TEXTURE_2D,Pe,Ae,xe.width,xe.height);else{let ge=xe.width,ue=xe.height;for(let Fe=0;Fe<Pe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Ae,ge,ue,0,we,ze,null),ge>>=1,ue>>=1}}else if(Ue.length>0){if(W&&me){let ge=Ve(Ue[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Ae,ge.width,ge.height)}for(let ge=0,ue=Ue.length;ge<ue;ge++)_e=Ue[ge],W?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,we,ze,_e):t.texImage2D(i.TEXTURE_2D,ge,Ae,we,ze,_e);A.generateMipmaps=!1}else if(W){if(me){let ge=Ve(xe);t.texStorage2D(i.TEXTURE_2D,Pe,Ae,ge.width,ge.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ze,xe)}else t.texImage2D(i.TEXTURE_2D,0,Ae,we,ze,xe);m(A)&&p(ee),Le.__version=oe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function q(F,A,Z){if(A.image.length!==6)return;let ee=G(F,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);let oe=n.get(fe);if(fe.version!==oe.__version||ee===!0){t.activeTexture(i.TEXTURE0+Z);let Le=Qe.getPrimaries(Qe.workingColorSpace),pe=A.colorSpace===ti?null:Qe.getPrimaries(A.colorSpace),Te=A.colorSpace===ti||Le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ie=A.isCompressedTexture||A.image[0].isCompressedTexture,xe=A.image[0]&&A.image[0].isDataTexture,we=[];for(let ue=0;ue<6;ue++)!Ie&&!xe?we[ue]=y(A.image[ue],!0,r.maxCubemapSize):we[ue]=xe?A.image[ue].image:A.image[ue],we[ue]=We(A,we[ue]);let ze=we[0],Ae=s.convert(A.format,A.colorSpace),_e=s.convert(A.type),Ue=_(A.internalFormat,Ae,_e,A.colorSpace),W=A.isVideoTexture!==!0,me=oe.__version===void 0||ee===!0,be=fe.dataReady,Pe=b(A,ze);$(i.TEXTURE_CUBE_MAP,A);let ge;if(Ie){W&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ue,ze.width,ze.height);for(let ue=0;ue<6;ue++){ge=we[ue].mipmaps;for(let Fe=0;Fe<ge.length;Fe++){let $e=ge[Fe];A.format!==cn?Ae!==null?W?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,$e.width,$e.height,Ae,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,Ue,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,$e.width,$e.height,Ae,_e,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,Ue,$e.width,$e.height,0,Ae,_e,$e.data)}}}else{if(ge=A.mipmaps,W&&me){ge.length>0&&Pe++;let ue=Ve(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,Ue,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,we[ue].width,we[ue].height,Ae,_e,we[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ue,we[ue].width,we[ue].height,0,Ae,_e,we[ue].data);for(let Fe=0;Fe<ge.length;Fe++){let ht=ge[Fe].image[ue].image;W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,ht.width,ht.height,Ae,_e,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,Ue,ht.width,ht.height,0,Ae,_e,ht.data)}}else{W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ae,_e,we[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ue,Ae,_e,we[ue]);for(let Fe=0;Fe<ge.length;Fe++){let $e=ge[Fe];W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,Ae,_e,$e.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,Ue,Ae,_e,$e.image[ue])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),oe.__version=fe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function re(F,A,Z,ee,fe,oe){let Le=s.convert(Z.format,Z.colorSpace),pe=s.convert(Z.type),Te=_(Z.internalFormat,Le,pe,Z.colorSpace),Ie=n.get(A),xe=n.get(Z);if(xe.__renderTarget=A,!Ie.__hasExternalTextures){let we=Math.max(1,A.width>>oe),ze=Math.max(1,A.height>>oe);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,oe,Te,we,ze,A.depth,0,Le,pe,null):t.texImage2D(fe,oe,Te,we,ze,0,Le,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,fe,xe.__webglTexture,0,de(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,fe,xe.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(F,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let ee=A.depthTexture,fe=ee&&ee.isDepthTexture?ee.type:null,oe=x(A.stencilBuffer,fe),Le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=de(A);he(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,oe,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,F)}else{let ee=A.textures;for(let fe=0;fe<ee.length;fe++){let oe=ee[fe],Le=s.convert(oe.format,oe.colorSpace),pe=s.convert(oe.type),Te=_(oe.internalFormat,Le,pe,oe.colorSpace),Ie=de(A);Z&&he(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Te,A.width,A.height):he(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Te,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let fe=ee.__webglTexture,oe=de(A);if(A.depthTexture.format===Us)he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(A.depthTexture.format===js)he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Se(F){let A=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ee=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",fe)};ee.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=ee}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ee=F.texture.mipmaps;ee&&ee.length>0?ce(A.__webglFramebuffer[0],F):ce(A.__webglFramebuffer,F)}else if(Z){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=i.createRenderbuffer(),j(A.__webglDepthbuffer[ee],F,!1);else{let fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,oe)}}else{let ee=F.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),j(A.__webglDepthbuffer,F,!1);else{let fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(F,A,Z){let ee=n.get(F);A!==void 0&&re(ee.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Se(F)}function k(F){let A=F.texture,Z=n.get(F),ee=n.get(A);F.addEventListener("dispose",T);let fe=F.textures,oe=F.isWebGLCubeRenderTarget===!0,Le=fe.length>1;if(Le||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=A.version,o.memory.textures++),oe){Z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[pe]=[];for(let Te=0;Te<A.mipmaps.length;Te++)Z.__webglFramebuffer[pe][Te]=i.createFramebuffer()}else Z.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)Z.__webglFramebuffer[pe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Le)for(let pe=0,Te=fe.length;pe<Te;pe++){let Ie=n.get(fe[pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&he(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let pe=0;pe<fe.length;pe++){let Te=fe[pe];Z.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[pe]);let Ie=s.convert(Te.format,Te.colorSpace),xe=s.convert(Te.type),we=_(Te.internalFormat,Ie,xe,Te.colorSpace,F.isXRRenderTarget===!0),ze=de(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,we,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),j(Z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),$(i.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)re(Z.__webglFramebuffer[pe][Te],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te);else re(Z.__webglFramebuffer[pe],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let pe=0,Te=fe.length;pe<Te;pe++){let Ie=fe[pe],xe=n.get(Ie),we=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(we=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,xe.__webglTexture),$(we,Ie),re(Z.__webglFramebuffer,F,Ie,i.COLOR_ATTACHMENT0+pe,we,0),m(Ie)&&p(we)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(pe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ee.__webglTexture),$(pe,A),A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)re(Z.__webglFramebuffer[Te],F,A,i.COLOR_ATTACHMENT0,pe,Te);else re(Z.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,pe,0);m(A)&&p(pe),t.unbindTexture()}F.depthBuffer&&Se(F)}function le(F){let A=F.textures;for(let Z=0,ee=A.length;Z<ee;Z++){let fe=A[Z];if(m(fe)){let oe=v(F),Le=n.get(fe).__webglTexture;t.bindTexture(oe,Le),p(oe),t.unbindTexture()}}}let ne=[],se=[];function ae(F){if(F.samples>0){if(he(F)===!1){let A=F.textures,Z=F.width,ee=F.height,fe=i.COLOR_BUFFER_BIT,oe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(F),pe=A.length>1;if(pe)for(let Ie=0;Ie<A.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Te=F.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ie=0;Ie<A.length;Ie++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let xe=n.get(A[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,Z,ee,0,0,Z,ee,fe,i.NEAREST),l===!0&&(ne.length=0,se.length=0,ne.push(i.COLOR_ATTACHMENT0+Ie),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ne.push(oe),se.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ie=0;Ie<A.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let xe=n.get(A[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function de(F){return Math.min(r.maxSamples,F.samples)}function he(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ve(F){let A=o.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function We(F,A){let Z=F.colorSpace,ee=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==Xt&&Z!==ti&&(Qe.getTransfer(Z)===mt?(ee!==cn||fe!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function Ve(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=C,this.setTextureCube=R,this.rebindTextures=Ne,this.setupRenderTarget=k,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=re,this.useMultisampledRTT=he}function QM(i,e){function t(n,r=ti){let s,o=Qe.getTransfer(r);if(n===An)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Zs)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===cn)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===Vh)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===Ma||n===ba||n===Sa||n===wa)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===vc||n===_c)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yc||n===vc)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_c)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Mc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Fc||n===Oc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Nc)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===kc||n===zc||n===Hc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Bc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:eb,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends Ci{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new df,p={},v=t.getContextAttributes(),_=null,x=null,b=[],M=[],T=new ye,E=null,w=new zt;w.viewport=new ct;let S=new zt;S.viewport=new ct;let I=[w,S],z=new Zl,B=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=b[X];return q===void 0&&(q=new ks,b[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=b[X];return q===void 0&&(q=new ks,b[X]=q),q.getGripSpace()},this.getHand=function(X){let q=b[X];return q===void 0&&(q=new ks,b[X]=q),q.getHandSpace()};function P(X){let q=M.indexOf(X.inputSource);if(q===-1)return;let re=b[q];re!==void 0&&(re.update(X.inputSource,X.frame,c||o),re.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",C);for(let X=0;X<b.length;X++){let q=M[X];q!==null&&(M[X]=null,b[X].disconnect(q))}B=null,N=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(_),d=null,f=null,u=null,r=null,x=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",U),r.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,j=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?js:Us,j=v.stencil?Ks:ir);let Se={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Fn(f.textureWidth,f.textureHeight,{format:cn,type:An,depthTexture:new Br(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Fn(d.framebufferWidth,d.framebufferHeight,{format:cn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(X){for(let q=0;q<X.removed.length;q++){let re=X.removed[q],j=M.indexOf(re);j>=0&&(M[j]=null,b[j].disconnect(re))}for(let q=0;q<X.added.length;q++){let re=X.added[q],j=M.indexOf(re);if(j===-1){for(let Se=0;Se<b.length;Se++)if(Se>=M.length){M.push(re),j=Se;break}else if(M[Se]===null){M[Se]=re,j=Se;break}if(j===-1)break}let ce=b[j];ce&&ce.connect(re)}}let R=new O,D=new O;function V(X,q,re){R.setFromMatrixPosition(q.matrixWorld),D.setFromMatrixPosition(re.matrixWorld);let j=R.distanceTo(D),ce=q.projectionMatrix.elements,Se=re.projectionMatrix.elements,Ne=ce[14]/(ce[10]-1),k=ce[14]/(ce[10]+1),le=(ce[9]+1)/ce[5],ne=(ce[9]-1)/ce[5],se=(ce[8]-1)/ce[0],ae=(Se[8]+1)/Se[0],de=Ne*se,he=Ne*ae,ve=j/(-se+ae),We=ve*-se;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(We),X.translateZ(ve),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ce[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ve=Ne+ve,F=k+ve,A=de-We,Z=he+(j-We),ee=le*k/F*Ve,fe=ne*k/F*Ve;X.projectionMatrix.makePerspective(A,Z,ee,fe,Ve,F),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function H(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let q=X.near,re=X.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(re=m.depthFar)),z.near=S.near=w.near=q,z.far=S.far=w.far=re,(B!==z.near||N!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),B=z.near,N=z.far),z.layers.mask=X.layers.mask|6,w.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let j=X.parent,ce=z.cameras;H(z,j);for(let Se=0;Se<ce.length;Se++)H(ce[Se],j);ce.length===2?V(z,w,S):z.projectionMatrix.copy(w.projectionMatrix),$(X,z,j)};function $(X,q,re){re===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(re.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(X){return p[X]};let G=null;function Q(X,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let j=!1;re.length!==z.cameras.length&&(z.cameras.length=0,j=!0);for(let k=0;k<re.length;k++){let le=re[k],ne=null;if(d!==null)ne=d.getViewport(le);else{let ae=u.getViewSubImage(f,le);ne=ae.viewport,k===0&&(e.setRenderTargetTextures(x,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(x))}let se=I[k];se===void 0&&(se=new zt,se.layers.enable(k),se.viewport=new ct,I[k]=se),se.matrix.fromArray(le.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(le.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ne.x,ne.y,ne.width,ne.height),k===0&&(z.matrix.copy(se.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),j===!0&&z.cameras.push(se)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let k=u.getDepthInformation(re[0]);k&&k.isValid&&k.texture&&m.init(k,r.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<re.length;k++){let le=re[k].camera;if(le){let ne=p[le];ne||(ne=new Jo,p[le]=ne);let se=u.getCameraImage(le);ne.sourceTexture=se}}}}for(let re=0;re<b.length;re++){let j=M[re],ce=b[re];j!==null&&ce!==void 0&&ce.update(j,q,c||o)}G&&G(X,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let J=new Qm;J.setAnimationLoop(Q),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},Zr=new Jn,nb=new De;function ib(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,x=v.envMapRotation;_&&(m.envMap.value=_,Zr.copy(x),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),m.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(Zr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rb(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let x=_.program;n.uniformBlockBinding(v,x)}function c(v,_){let x=r[v.id];x===void 0&&(g(v),x=h(v),r[v.id]=x,v.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(v,b);let M=e.render.frame;s[v.id]!==M&&(f(v),s[v.id]=M)}function h(v){let _=u();v.__bindingPointIndex=_;let x=i.createBuffer(),b=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=r[v.id],x=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,T=x.length;M<T;M++){let E=Array.isArray(x[M])?x[M]:[x[M]];for(let w=0,S=E.length;w<S;w++){let I=E[w];if(d(I,M,w,b)===!0){let z=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],N=0;for(let P=0;P<B.length;P++){let U=B[P],C=y(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,z+N,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,N),N+=C.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,x,b){let M=v.value,T=_+"_"+x;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let E=b[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return b[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(v){let _=v.uniforms,x=0,b=16;for(let T=0,E=_.length;T<E;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,I=w.length;S<I;S++){let z=w[S],B=Array.isArray(z.value)?z.value:[z.value];for(let N=0,P=B.length;N<P;N++){let U=B[N],C=y(U),R=x%b,D=R%C.boundary,V=R+D;x+=D,V!==0&&b-V<C.storage&&(x+=b-V),z.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=C.storage}}}let M=x%b;return M>0&&(x+=b-M),v.__size=x,v.__cache={},this}function y(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var $c=class{constructor(e={}){let{canvas:t=vm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=pt;let M=0,T=0,E=null,w=-1,S=null,I=new ct,z=new ct,B=null,N=new ke(0),P=0,U=t.width,C=t.height,R=1,D=null,V=null,H=new ct(0,0,U,C),$=new ct(0,0,U,C),G=!1,Q=new Hs,J=!1,X=!1,q=new De,re=new O,j=new ct,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ne(){return E===null?R:1}let k=n;function le(L,Y){return t.getContext(L,Y)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),k===null){let Y="webgl2";if(k=le(Y,L),k===null)throw le(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ne,se,ae,de,he,ve,We,Ve,F,A,Z,ee,fe,oe,Le,pe,Te,Ie,xe,we,ze,Ae,_e,Ue;function W(){ne=new b_(k),ne.init(),Ae=new QM(k,ne),se=new m_(k,ne,e,Ae),ae=new jM(k,ne),se.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),de=new T_(k),he=new BM,ve=new JM(k,ne,ae,he,se,Ae,de),We=new x_(x),Ve=new M_(x),F=new P1(k),_e=new d_(k,F),A=new S_(k,F,de,_e),Z=new A_(k,A,F,de),xe=new E_(k,se,ve),pe=new g_(he),ee=new OM(x,We,Ve,ne,se,_e,pe),fe=new ib(x,he),oe=new zM,Le=new qM(ne),Ie=new f_(x,We,Ve,ae,Z,d,l),Te=new ZM(x,Z,se),Ue=new rb(k,de,se,ae),we=new p_(k,ne,de),ze=new w_(k,ne,de),de.programs=ee.programs,x.capabilities=se,x.extensions=ne,x.properties=he,x.renderLists=oe,x.shadowMap=Te,x.state=ae,x.info=de}W();let me=new pf(x,k);this.xr=me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=ne.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ne.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(L){L!==void 0&&(R=L,this.setSize(U,C,!1))},this.getSize=function(L){return L.set(U,C)},this.setSize=function(L,Y,te=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,C=Y,t.width=Math.floor(L*R),t.height=Math.floor(Y*R),te===!0&&(t.style.width=L+"px",t.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(U*R,C*R).floor()},this.setDrawingBufferSize=function(L,Y,te){U=L,C=Y,R=te,t.width=Math.floor(L*te),t.height=Math.floor(Y*te),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(H)},this.setViewport=function(L,Y,te,ie){L.isVector4?H.set(L.x,L.y,L.z,L.w):H.set(L,Y,te,ie),ae.viewport(I.copy(H).multiplyScalar(R).round())},this.getScissor=function(L){return L.copy($)},this.setScissor=function(L,Y,te,ie){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,Y,te,ie),ae.scissor(z.copy($).multiplyScalar(R).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(L){ae.setScissorTest(G=L)},this.setOpaqueSort=function(L){D=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,te=!0){let ie=0;if(L){let K=!1;if(E!==null){let Me=E.texture.format;K=Me===dc||Me===fc||Me===hc}if(K){let Me=E.texture.type,Ce=Me===An||Me===ir||Me===Ys||Me===Ks||Me===lc||Me===cc,Be=Ie.getClearColor(),Oe=Ie.getClearAlpha(),Xe=Be.r,qe=Be.g,He=Be.b;Ce?(g[0]=Xe,g[1]=qe,g[2]=He,g[3]=Oe,k.clearBufferuiv(k.COLOR,0,g)):(y[0]=Xe,y[1]=qe,y[2]=He,y[3]=Oe,k.clearBufferiv(k.COLOR,0,y))}else ie|=k.COLOR_BUFFER_BIT}Y&&(ie|=k.DEPTH_BUFFER_BIT),te&&(ie|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ie.dispose(),oe.dispose(),Le.dispose(),he.dispose(),We.dispose(),Ve.dispose(),Z.dispose(),_e.dispose(),Ue.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",oi),me.removeEventListener("sessionend",Fd),vr.stop()};function be(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=de.autoReset,Y=Te.enabled,te=Te.autoUpdate,ie=Te.needsUpdate,K=Te.type;W(),de.autoReset=L,Te.enabled=Y,Te.autoUpdate=te,Te.needsUpdate=ie,Te.type=K}function ge(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ue(L){let Y=L.target;Y.removeEventListener("dispose",ue),Fe(Y)}function Fe(L){$e(L),he.remove(L)}function $e(L){let Y=he.get(L).programs;Y!==void 0&&(Y.forEach(function(te){ee.releaseProgram(te)}),L.isShaderMaterial&&ee.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,te,ie,K,Me){Y===null&&(Y=ce);let Ce=K.isMesh&&K.matrixWorld.determinant()<0,Be=Qg(L,Y,te,ie,K);ae.setMaterial(ie,Ce);let Oe=te.index,Xe=1;if(ie.wireframe===!0){if(Oe=A.getWireframeAttribute(te),Oe===void 0)return;Xe=2}let qe=te.drawRange,He=te.attributes.position,tt=qe.start*Xe,xt=(qe.start+qe.count)*Xe;Me!==null&&(tt=Math.max(tt,Me.start*Xe),xt=Math.min(xt,(Me.start+Me.count)*Xe)),Oe!==null?(tt=Math.max(tt,0),xt=Math.min(xt,Oe.count)):He!=null&&(tt=Math.max(tt,0),xt=Math.min(xt,He.count));let Rt=xt-tt;if(Rt<0||Rt===1/0)return;_e.setup(K,ie,Be,te,Oe);let bt,vt=we;if(Oe!==null&&(bt=F.get(Oe),vt=ze,vt.setIndex(bt)),K.isMesh)ie.wireframe===!0?(ae.setLineWidth(ie.wireframeLinewidth*Ne()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(K.isLine){let Ge=ie.linewidth;Ge===void 0&&(Ge=1),ae.setLineWidth(Ge*Ne()),K.isLineSegments?vt.setMode(k.LINES):K.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else K.isPoints?vt.setMode(k.POINTS):K.isSprite&&vt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ge=K._multiDrawStarts,Et=K._multiDrawCounts,lt=K._multiDrawCount,_n=Oe?F.get(Oe).bytesPerElement:1,ds=he.get(ie).currentProgram.getUniforms();for(let Mn=0;Mn<lt;Mn++)ds.setValue(k,"_gl_DrawID",Mn),vt.render(Ge[Mn]/_n,Et[Mn])}else if(K.isInstancedMesh)vt.renderInstances(tt,Rt,K.count);else if(te.isInstancedBufferGeometry){let Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Et=Math.min(te.instanceCount,Ge);vt.renderInstances(tt,Rt,Et)}else vt.render(tt,Rt)};function ht(L,Y,te){L.transparent===!0&&L.side===Kt&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,$a(L,Y,te),L.side=rn,L.needsUpdate=!0,$a(L,Y,te),L.side=Kt):$a(L,Y,te)}this.compile=function(L,Y,te=null){te===null&&(te=L),p=Le.get(te),p.init(Y),_.push(p),te.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),L!==te&&L.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ie=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Me=K.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){let Be=Me[Ce];ht(Be,te,K),ie.add(Be)}else ht(Me,te,K),ie.add(Me)}),p=_.pop(),ie},this.compileAsync=function(L,Y,te=null){let ie=this.compile(L,Y,te);return new Promise(K=>{function Me(){if(ie.forEach(function(Ce){he.get(Ce).currentProgram.isReady()&&ie.delete(Ce)}),ie.size===0){K(L);return}setTimeout(Me,10)}ne.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ft=null;function vi(L){ft&&ft(L)}function oi(){vr.stop()}function Fd(){vr.start()}let vr=new Qm;vr.setAnimationLoop(vi),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(L){ft=L,me.setAnimationLoop(L),L===null?vr.stop():vr.start()},me.addEventListener("sessionstart",oi),me.addEventListener("sessionend",Fd),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(Y),Y=me.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,Y,E),p=Le.get(L,_.length),p.init(Y),_.push(p),q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Q.setFromProjectionMatrix(q,jn,Y.reversedDepth),X=this.localClippingEnabled,J=pe.init(this.clippingPlanes,X),m=oe.get(L,v.length),m.init(),v.push(m),me.enabled===!0&&me.isPresenting===!0){let Me=x.xr.getDepthSensingMesh();Me!==null&&Fu(Me,Y,-1/0,x.sortObjects)}Fu(L,Y,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(D,V),Se=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Se&&Ie.addToRenderList(m,L),this.info.render.frame++,J===!0&&pe.beginShadows();let te=p.state.shadowsArray;Te.render(te,L,Y),J===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,K=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let Me=Y.cameras;if(K.length>0)for(let Ce=0,Be=Me.length;Ce<Be;Ce++){let Oe=Me[Ce];Bd(ie,K,L,Oe)}Se&&Ie.render(L);for(let Ce=0,Be=Me.length;Ce<Be;Ce++){let Oe=Me[Ce];Od(m,L,Oe,Oe.viewport)}}else K.length>0&&Bd(ie,K,L,Y),Se&&Ie.render(L),Od(m,L,Y);E!==null&&T===0&&(ve.updateMultisampleRenderTarget(E),ve.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(x,L,Y),_e.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],J===!0&&pe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Fu(L,Y,te,ie){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)te=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Q.intersectsSprite(L)){ie&&j.setFromMatrixPosition(L.matrixWorld).applyMatrix4(q);let Ce=Z.update(L),Be=L.material;Be.visible&&m.push(L,Ce,Be,te,j.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Q.intersectsObject(L))){let Ce=Z.update(L),Be=L.material;if(ie&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),j.copy(L.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),j.copy(Ce.boundingSphere.center)),j.applyMatrix4(L.matrixWorld).applyMatrix4(q)),Array.isArray(Be)){let Oe=Ce.groups;for(let Xe=0,qe=Oe.length;Xe<qe;Xe++){let He=Oe[Xe],tt=Be[He.materialIndex];tt&&tt.visible&&m.push(L,Ce,tt,te,j.z,He)}}else Be.visible&&m.push(L,Ce,Be,te,j.z,null)}}let Me=L.children;for(let Ce=0,Be=Me.length;Ce<Be;Ce++)Fu(Me[Ce],Y,te,ie)}function Od(L,Y,te,ie){let K=L.opaque,Me=L.transmissive,Ce=L.transparent;p.setupLightsView(te),J===!0&&pe.setGlobalState(x.clippingPlanes,te),ie&&ae.viewport(I.copy(ie)),K.length>0&&qa(K,Y,te),Me.length>0&&qa(Me,Y,te),Ce.length>0&&qa(Ce,Y,te),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Bd(L,Y,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Fn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Zs:An,minFilter:ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let Me=p.state.transmissionRenderTarget[ie.id],Ce=ie.viewport||I;Me.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);let Be=x.getRenderTarget(),Oe=x.getActiveCubeFace(),Xe=x.getActiveMipmapLevel();x.setRenderTarget(Me),x.getClearColor(N),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),Se&&Ie.render(te);let qe=x.toneMapping;x.toneMapping=Fi;let He=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),J===!0&&pe.setGlobalState(x.clippingPlanes,ie),qa(L,te,ie),ve.updateMultisampleRenderTarget(Me),ve.updateRenderTargetMipmap(Me),ne.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let xt=0,Rt=Y.length;xt<Rt;xt++){let bt=Y[xt],vt=bt.object,Ge=bt.geometry,Et=bt.material,lt=bt.group;if(Et.side===Kt&&vt.layers.test(ie.layers)){let _n=Et.side;Et.side=ln,Et.needsUpdate=!0,kd(vt,te,ie,Ge,Et,lt),Et.side=_n,Et.needsUpdate=!0,tt=!0}}tt===!0&&(ve.updateMultisampleRenderTarget(Me),ve.updateRenderTargetMipmap(Me))}x.setRenderTarget(Be,Oe,Xe),x.setClearColor(N,P),He!==void 0&&(ie.viewport=He),x.toneMapping=qe}function qa(L,Y,te){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Me=L.length;K<Me;K++){let Ce=L[K],Be=Ce.object,Oe=Ce.geometry,Xe=Ce.group,qe=Ce.material;qe.allowOverride===!0&&ie!==null&&(qe=ie),Be.layers.test(te.layers)&&kd(Be,Y,te,Oe,qe,Xe)}}function kd(L,Y,te,ie,K,Me){L.onBeforeRender(x,Y,te,ie,K,Me),L.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(x,Y,te,ie,L,Me),K.transparent===!0&&K.side===Kt&&K.forceSinglePass===!1?(K.side=ln,K.needsUpdate=!0,x.renderBufferDirect(te,Y,ie,K,L,Me),K.side=rn,K.needsUpdate=!0,x.renderBufferDirect(te,Y,ie,K,L,Me),K.side=Kt):x.renderBufferDirect(te,Y,ie,K,L,Me),L.onAfterRender(x,Y,te,ie,K,Me)}function $a(L,Y,te){Y.isScene!==!0&&(Y=ce);let ie=he.get(L),K=p.state.lights,Me=p.state.shadowsArray,Ce=K.state.version,Be=ee.getParameters(L,K.state,Me,Y,te),Oe=ee.getProgramCacheKey(Be),Xe=ie.programs;ie.environment=L.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(L.isMeshStandardMaterial?Ve:We).get(L.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,Xe===void 0&&(L.addEventListener("dispose",ue),Xe=new Map,ie.programs=Xe);let qe=Xe.get(Oe);if(qe!==void 0){if(ie.currentProgram===qe&&ie.lightsStateVersion===Ce)return Hd(L,Be),qe}else Be.uniforms=ee.getUniforms(L),L.onBeforeCompile(Be,x),qe=ee.acquireProgram(Be,Oe),Xe.set(Oe,qe),ie.uniforms=Be.uniforms;let He=ie.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(He.clippingPlanes=pe.uniform),Hd(L,Be),ie.needsLights=tx(L),ie.lightsStateVersion=Ce,ie.needsLights&&(He.ambientLightColor.value=K.state.ambient,He.lightProbe.value=K.state.probe,He.directionalLights.value=K.state.directional,He.directionalLightShadows.value=K.state.directionalShadow,He.spotLights.value=K.state.spot,He.spotLightShadows.value=K.state.spotShadow,He.rectAreaLights.value=K.state.rectArea,He.ltc_1.value=K.state.rectAreaLTC1,He.ltc_2.value=K.state.rectAreaLTC2,He.pointLights.value=K.state.point,He.pointLightShadows.value=K.state.pointShadow,He.hemisphereLights.value=K.state.hemi,He.directionalShadowMap.value=K.state.directionalShadowMap,He.directionalShadowMatrix.value=K.state.directionalShadowMatrix,He.spotShadowMap.value=K.state.spotShadowMap,He.spotLightMatrix.value=K.state.spotLightMatrix,He.spotLightMap.value=K.state.spotLightMap,He.pointShadowMap.value=K.state.pointShadowMap,He.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=qe,ie.uniformsList=null,qe}function zd(L){if(L.uniformsList===null){let Y=L.currentProgram.getUniforms();L.uniformsList=to.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Hd(L,Y){let te=he.get(L);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function Qg(L,Y,te,ie,K){Y.isScene!==!0&&(Y=ce),ve.resetTextureUnits();let Me=Y.fog,Ce=ie.isMeshStandardMaterial?Y.environment:null,Be=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Xt,Oe=(ie.isMeshStandardMaterial?Ve:We).get(ie.envMap||Ce),Xe=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,qe=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),He=!!te.morphAttributes.position,tt=!!te.morphAttributes.normal,xt=!!te.morphAttributes.color,Rt=Fi;ie.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Rt=x.toneMapping);let bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,vt=bt!==void 0?bt.length:0,Ge=he.get(ie),Et=p.state.lights;if(J===!0&&(X===!0||L!==S)){let tn=L===S&&ie.id===w;pe.setState(ie,L,tn)}let lt=!1;ie.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Et.state.version||Ge.outputColorSpace!==Be||K.isBatchedMesh&&Ge.batching===!1||!K.isBatchedMesh&&Ge.batching===!0||K.isBatchedMesh&&Ge.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ge.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ge.instancing===!1||!K.isInstancedMesh&&Ge.instancing===!0||K.isSkinnedMesh&&Ge.skinning===!1||!K.isSkinnedMesh&&Ge.skinning===!0||K.isInstancedMesh&&Ge.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ge.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ge.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ge.instancingMorph===!1&&K.morphTexture!==null||Ge.envMap!==Oe||ie.fog===!0&&Ge.fog!==Me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==pe.numPlanes||Ge.numIntersection!==pe.numIntersection)||Ge.vertexAlphas!==Xe||Ge.vertexTangents!==qe||Ge.morphTargets!==He||Ge.morphNormals!==tt||Ge.morphColors!==xt||Ge.toneMapping!==Rt||Ge.morphTargetsCount!==vt)&&(lt=!0):(lt=!0,Ge.__version=ie.version);let _n=Ge.currentProgram;lt===!0&&(_n=$a(ie,Y,K));let ds=!1,Mn=!1,To=!1,At=_n.getUniforms(),Ln=Ge.uniforms;if(ae.useProgram(_n.program)&&(ds=!0,Mn=!0,To=!0),ie.id!==w&&(w=ie.id,Mn=!0),ds||S!==L){ae.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",L.projectionMatrix),At.setValue(k,"viewMatrix",L.matrixWorldInverse);let dn=At.map.cameraPosition;dn!==void 0&&dn.setValue(k,re.setFromMatrixPosition(L.matrixWorld)),se.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&At.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Mn=!0,To=!0)}if(K.isSkinnedMesh){At.setOptional(k,K,"bindMatrix"),At.setOptional(k,K,"bindMatrixInverse");let tn=K.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),At.setValue(k,"boneTexture",tn.boneTexture,ve))}K.isBatchedMesh&&(At.setOptional(k,K,"batchingTexture"),At.setValue(k,"batchingTexture",K._matricesTexture,ve),At.setOptional(k,K,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",K._indirectTexture,ve),At.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",K._colorsTexture,ve));let Dn=te.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&xe.update(K,te,_n),(Mn||Ge.receiveShadow!==K.receiveShadow)&&(Ge.receiveShadow=K.receiveShadow,At.setValue(k,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Ln.envMap.value=Oe,Ln.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(Ln.envMapIntensity.value=Y.environmentIntensity),Mn&&(At.setValue(k,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&ex(Ln,To),Me&&ie.fog===!0&&fe.refreshFogUniforms(Ln,Me),fe.refreshMaterialUniforms(Ln,ie,R,C,p.state.transmissionRenderTarget[L.id]),to.upload(k,zd(Ge),Ln,ve)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(to.upload(k,zd(Ge),Ln,ve),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&At.setValue(k,"center",K.center),At.setValue(k,"modelViewMatrix",K.modelViewMatrix),At.setValue(k,"normalMatrix",K.normalMatrix),At.setValue(k,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let tn=ie.uniformsGroups;for(let dn=0,Ou=tn.length;dn<Ou;dn++){let _r=tn[dn];Ue.update(_r,_n),Ue.bind(_r,_n)}}return _n}function ex(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function tx(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,Y,te){let ie=he.get(L);ie.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),he.get(L.texture).__webglTexture=Y,he.get(L.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Y){let te=he.get(L);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0};let nx=k.createFramebuffer();this.setRenderTarget=function(L,Y=0,te=0){E=L,M=Y,T=te;let ie=!0,K=null,Me=!1,Ce=!1;if(L){let Oe=he.get(L);if(Oe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(k.FRAMEBUFFER,null),ie=!1;else if(Oe.__webglFramebuffer===void 0)ve.setupRenderTarget(L);else if(Oe.__hasExternalTextures)ve.rebindTextures(L,he.get(L.texture).__webglTexture,he.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let He=L.depthTexture;if(Oe.__boundDepthTexture!==He){if(He!==null&&he.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(L)}}let Xe=L.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ce=!0);let qe=he.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qe[Y])?K=qe[Y][te]:K=qe[Y],Me=!0):L.samples>0&&ve.useMultisampledRTT(L)===!1?K=he.get(L).__webglMultisampledFramebuffer:Array.isArray(qe)?K=qe[te]:K=qe,I.copy(L.viewport),z.copy(L.scissor),B=L.scissorTest}else I.copy(H).multiplyScalar(R).floor(),z.copy($).multiplyScalar(R).floor(),B=G;if(te!==0&&(K=nx),ae.bindFramebuffer(k.FRAMEBUFFER,K)&&ie&&ae.drawBuffers(L,K),ae.viewport(I),ae.scissor(z),ae.setScissorTest(B),Me){let Oe=he.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,te)}else if(Ce){let Oe=Y;for(let Xe=0;Xe<L.textures.length;Xe++){let qe=he.get(L.textures[Xe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,te,Oe)}}else if(L!==null&&te!==0){let Oe=he.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oe.__webglTexture,te)}w=-1},this.readRenderTargetPixels=function(L,Y,te,ie,K,Me,Ce,Be=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=he.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Oe=Oe[Ce]),Oe){ae.bindFramebuffer(k.FRAMEBUFFER,Oe);try{let Xe=L.textures[Be],qe=Xe.format,He=Xe.type;if(!se.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-ie&&te>=0&&te<=L.height-K&&(L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be),k.readPixels(Y,te,ie,K,Ae.convert(qe),Ae.convert(He),Me))}finally{let Xe=E!==null?he.get(E).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(L,Y,te,ie,K,Me,Ce,Be=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=he.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Oe=Oe[Ce]),Oe)if(Y>=0&&Y<=L.width-ie&&te>=0&&te<=L.height-K){ae.bindFramebuffer(k.FRAMEBUFFER,Oe);let Xe=L.textures[Be],qe=Xe.format,He=Xe.type;if(!se.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be),k.readPixels(Y,te,ie,K,Ae.convert(qe),Ae.convert(He),0);let xt=E!==null?he.get(E).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,xt);let Rt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _m(k,Rt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.deleteBuffer(tt),k.deleteSync(Rt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Y=null,te=0){let ie=Math.pow(2,-te),K=Math.floor(L.image.width*ie),Me=Math.floor(L.image.height*ie),Ce=Y!==null?Y.x:0,Be=Y!==null?Y.y:0;ve.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,Ce,Be,K,Me),ae.unbindTexture()};let ix=k.createFramebuffer(),rx=k.createFramebuffer();this.copyTextureToTexture=function(L,Y,te=null,ie=null,K=0,Me=null){Me===null&&(K!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=K,K=0):Me=0);let Ce,Be,Oe,Xe,qe,He,tt,xt,Rt,bt=L.isCompressedTexture?L.mipmaps[Me]:L.image;if(te!==null)Ce=te.max.x-te.min.x,Be=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,Xe=te.min.x,qe=te.min.y,He=te.isBox3?te.min.z:0;else{let Dn=Math.pow(2,-K);Ce=Math.floor(bt.width*Dn),Be=Math.floor(bt.height*Dn),L.isDataArrayTexture?Oe=bt.depth:L.isData3DTexture?Oe=Math.floor(bt.depth*Dn):Oe=1,Xe=0,qe=0,He=0}ie!==null?(tt=ie.x,xt=ie.y,Rt=ie.z):(tt=0,xt=0,Rt=0);let vt=Ae.convert(Y.format),Ge=Ae.convert(Y.type),Et;Y.isData3DTexture?(ve.setTexture3D(Y,0),Et=k.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ve.setTexture2DArray(Y,0),Et=k.TEXTURE_2D_ARRAY):(ve.setTexture2D(Y,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Y.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Y.unpackAlignment);let lt=k.getParameter(k.UNPACK_ROW_LENGTH),_n=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ds=k.getParameter(k.UNPACK_SKIP_PIXELS),Mn=k.getParameter(k.UNPACK_SKIP_ROWS),To=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),k.pixelStorei(k.UNPACK_SKIP_ROWS,qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,He);let At=L.isDataArrayTexture||L.isData3DTexture,Ln=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){let Dn=he.get(L),tn=he.get(Y),dn=he.get(Dn.__renderTarget),Ou=he.get(tn.__renderTarget);ae.bindFramebuffer(k.READ_FRAMEBUFFER,dn.__webglFramebuffer),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ou.__webglFramebuffer);for(let _r=0;_r<Oe;_r++)At&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,he.get(L).__webglTexture,K,He+_r),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,he.get(Y).__webglTexture,Me,Rt+_r)),k.blitFramebuffer(Xe,qe,Ce,Be,tt,xt,Ce,Be,k.DEPTH_BUFFER_BIT,k.NEAREST);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||he.has(L)){let Dn=he.get(L),tn=he.get(Y);ae.bindFramebuffer(k.READ_FRAMEBUFFER,ix),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,rx);for(let dn=0;dn<Oe;dn++)At?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dn.__webglTexture,K,He+dn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dn.__webglTexture,K),Ln?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,tn.__webglTexture,Me,Rt+dn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,tn.__webglTexture,Me),K!==0?k.blitFramebuffer(Xe,qe,Ce,Be,tt,xt,Ce,Be,k.COLOR_BUFFER_BIT,k.NEAREST):Ln?k.copyTexSubImage3D(Et,Me,tt,xt,Rt+dn,Xe,qe,Ce,Be):k.copyTexSubImage2D(Et,Me,tt,xt,Xe,qe,Ce,Be);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ln?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Et,Me,tt,xt,Rt,Ce,Be,Oe,vt,Ge,bt.data):Y.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,Me,tt,xt,Rt,Ce,Be,Oe,vt,bt.data):k.texSubImage3D(Et,Me,tt,xt,Rt,Ce,Be,Oe,vt,Ge,bt):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,tt,xt,Ce,Be,vt,Ge,bt.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,tt,xt,bt.width,bt.height,vt,bt.data):k.texSubImage2D(k.TEXTURE_2D,Me,tt,xt,Ce,Be,vt,Ge,bt);k.pixelStorei(k.UNPACK_ROW_LENGTH,lt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_n),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ds),k.pixelStorei(k.UNPACK_SKIP_ROWS,Mn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,To),Me===0&&Y.generateMipmaps&&k.generateMipmap(Et),ae.unbindTexture()},this.initRenderTarget=function(L){he.get(L).__webglFramebuffer===void 0&&ve.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ve.setTextureCube(L,0):L.isData3DTexture?ve.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ve.setTexture2DArray(L,0):ve.setTexture2D(L,0),ae.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Aa=new O;function Bn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Aa.copy(e),Aa[n]=0,Aa.normalize();let c=.5*o/(o+a),h=1-Aa.angleTo(i)/l;return Math.sign(Aa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ni=class i extends Ki{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,y=new O,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),d[v+0]=Bn(y,c,"z","y",s,n),d[v+1]=1-Bn(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),d[v+0]=1-Bn(y,c,"z","y",s,n),d[v+1]=1-Bn(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),d[v+0]=1-Bn(y,c,"x","z",s,e),d[v+1]=Bn(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),d[v+0]=1-Bn(y,c,"x","z",s,e),d[v+1]=1-Bn(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),d[v+0]=1-Bn(y,c,"x","y",s,e),d[v+1]=1-Bn(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),d[v+0]=Bn(y,c,"x","y",s,e),d[v+1]=1-Bn(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var o0={qing:null,zhe:[13,98,101],le:[238,116,36],qi:[177,51,103]},sb=[248,240,212],ob=[202,43,46],{abs:yf,min:Qr,max:es,ceil:r0,floor:s0,PI:gf}=Math,xf=i=>Qr(1,es(0,i));function ab(i,e,t){let n=new Uint8Array(e*t),r=i.attributes.position.array,s=i.attributes.uv.array,o=i.index.array;for(let a=0;a<o.length;a+=3){let l=o[a],c=o[a+1],h=o[a+2],u=r[3*l+1],f=r[3*c+1],d=r[3*h+1],g=u<.124;if(!g&&(u<.491||u>.973))continue;let y=s[l*2]*e-.5,m=s[l*2+1]*t-.5,p=s[c*2]*e-.5-y,v=s[c*2+1]*t-.5-m,_=s[h*2]*e-.5-y,x=s[h*2+1]*t-.5-m,b=p*x-v*_;if(yf(b)<1e-9)continue;let M=es(0,r0(y+Qr(0,p,_))),T=Qr(e-1,s0(y+es(0,p,_))),E=es(0,r0(m+Qr(0,v,x))),w=Qr(t-1,s0(m+es(0,v,x))),S=x/b,I=-v/b;for(let z=E;z<=w;z++){let B=((M-y)*x-(z-m)*_)/b,N=(p*(z-m)-v*(M-y))/b;for(let P=M,U=M+z*e;P<=T;P++,U++,B+=S,N+=I){if(B<-1e-7||N<-1e-7||B+N>1.0000001)continue;let C=u+B*(f-u)+N*(d-u);n[U]=g?1:C>.561&&C<.888&&(C-.561)%.06<.022?3:2}}}return n}function lb(i,e,t,n){let r=ab(e,t,n),s=[],o=[-1,1,-t,t,-t-1,-t+1,t-1,t+1,2,-2,2*t,-2*t],a=new Uint8Array(t*64*3),l=new Uint32Array(t*64*2);for(let c=0;c<n;c+=64){let h=Qr(64,n-c),u=i.getImageData(0,c,t,h)?.data;if(!u)break;let f=0,d=0,g=0;for(let y=0,m=c*t;y<u.length;y+=4,m++){let p=u[y],v=u[y+1],_=u[y+2];if(_-p<=7||_-v<=5||p>=175){g=0;continue}let x=r[m];if(!x){for(let b of o)if(r[m+b]){x=r[m+b];break}}if(!x||x!==1&&_-p<=30){g=0;continue}x!==g&&(l[d++]=y+x,l[d++]=y,g=x),l[d-1]=y+4,a[f++]=p,a[f++]=v,a[f++]=_}d&&s.push({y:c,rows:h,colors:a.slice(0,f),runs:l.slice(0,d)})}return s}function cb(i,e,t,n,r,s){let o=e.image.width;for(let a of t){let{y:l,rows:c,runs:h,colors:u}=a,f=i.getImageData(0,l,o,c),d=f.data,g=0;for(let y=0;y<h.length;y+=2){let m=h[y]&3,p=m===1?s?ob:null:m===3&&r?sb:o0[n];for(let v=h[y]-m;v<h[y+1];v+=4){let _=u[g++],x=u[g++],b=u[g++];if(!p){d[v]=_,d[v+1]=x,d[v+2]=b;continue}let M=m===1,T=M?xf((b-_-7)/12)*xf((175-_)/94):xf((b-_-30)/77),E=M?Qr(1.32,.16+(_+x+b)/146):.14+b/158,w=M?es(0,_-56):.48*(x-65*E)+.2*(_-13*E);d[v]=_+T*(p[0]*E+w-_),d[v+1]=x+T*(p[1]*E+w-x),d[v+2]=b+T*(p[2]*E+w-b)}}i.putImageData(f,0,l)}e.needsUpdate=!0}var Jr=(...i)=>new O(...i);function ub(i){let e=i.chest,t=[],n=f=>new Nt({color:f,roughness:.77}),r=n(8410815),s=n(4598113),o=n(12818675),a=n(16760921),l=(f,d,g=0,y=0,m=0)=>{let p=new st(f,d);return p.name="School bag",p.position.set(g,y,m).sub(e.userData.rest),p.receiveShadow=!0,p.userData.loose=!0,p.layers.enable(1),e.add(p),t.push(p),p},c=(f,d,g,y,m,p,v,_)=>l(new ni(y,m,p,4,v),_,f,d,g),h=(f,d,g)=>l(new Hr(new Ii(f),48,d,10,!1),g);c(0,.776,-.143,.242,.292,.105,.041,s),c(0,.776,-.154,.24,.29,.108,.042,r),c(0,.776,-.164,.243,.292,.049,.024,o),c(0,.719,-.205,.184,.116,.046,.022,s),c(0,.714,-.211,.181,.111,.045,.02,r),c(0,.747,-.232,.151,.006,.005,.002,o),c(.053,.736,-.237,.009,.023,.005,.002,a).rotation.z=.19,c(0,.833,-.208,.067,.037,.008,.004,n(16770740)),h([Jr(-.039,.905,-.141),Jr(-.03,.94,-.146),Jr(0,.948,-.146),Jr(.03,.94,-.146),Jr(.039,.905,-.141)],.0065,s);let u=new Ws;for(let f=0;f<10;f++){let d=gf*.5+f*gf*.2,g=f%2?.0068:.014;f?u.lineTo(g*Math.cos(d),g*Math.sin(d)):u.moveTo(0,g)}u.closePath(),l(new ca(u,{depth:.002,bevelEnabled:!1}),a,0,.833,-.215);for(let f of[-1,1]){let d=new Ii([[.079,.887,-.134],[.09,.932,-.085],[.096,.954,-.047],[.096,.952,-.014],[.09,.925,.031],[.084,.89,.056],[.08,.85,.073],[.081,.797,.08],[.093,.754,.077],[.115,.711,.063],[.137,.682,.029],[.14,.67,-.014],[.13,.66,-.063],[.094,.665,-.133]].map(([M,T,E])=>Jr(M*f,T,E))),g=[],y=[],m=[],p=96,v=16;for(let M=0;M<=p;M++){let T=M/p,E=d.getPoint(T),w=d.getTangent(T),S=Jr(.76*E.x,es(0,E.y-.904)*1.63,E.z+.018).cross(w).normalize(),I=w.clone().cross(S),z=.0185-.0075*je.smoothstep(T,.57,.75);m.push(E.clone().addScaledVector(S,f*z*.74).addScaledVector(I,.0056));for(let B=0;B<v;B++){let N=2*gf*B/v,P=Math.cos(N),U=Math.sin(N),C=E.clone().addScaledVector(S,z*Math.sign(P)*Math.sqrt(yf(P))).addScaledVector(I,.006*Math.sign(U)*Math.sqrt(yf(U)));if(g.push(...C.toArray()),M<p){let R=M*v+B,D=M*v+(B+1)%v;y.push(R,D,R+v,D,D+v,R+v)}}}let _=new gt;_.setAttribute("position",new nt(g,3)),_.setIndex(y),_.computeVertexNormals(),l(_,r),h(m,.0018,o);let x=c(f*.092,.756,.082,.04,.024,.012,.004,s);x.rotation.z=f*.27,x.rotation.y=f*.39,c(f*.092,.756,.089,.023,.007,.004,.0018,a).rotation.copy(x.rotation)}return t}var hb=new Set(["Getting into bed","Lying down","Resting","Waking up","Getting up","Climbing the stairs","Getting ready","Sliding"]);function a0(i,e){let t=i.model.material.map,n=i.wearables=ub(i);for(let d of n)d.visible=!1;let r="qing:false:false",s=null,o=!1,a=!1,l="",c=!0,h=!1;function u(d){l=d,l!=="Sitting down"&&l!=="Standing up"&&(h=hb.has(l));let g=o&&(!c||!h);if(g===a)return!1;a=g;for(let y of n)y.visible=g;return!0}function f({who:d="qing",grade:g=2,shoe:y=!1,top:m=!1,bag:p=!1,view:v="room"}={}){let _=1+.05*(je.clamp(g,1,6)-2),x=e.scale.x!==.267*_;e.userData.growth=_,e.scale.setScalar(.267*_),c=v==="room",o=!!p,Object.hasOwn(o0,d)||(d="qing");let b=d+":"+!!m+":"+!!y;if(b!==r){let M=t.image,T=M.getContext?.("2d",{willReadFrequently:!0});T&&T.getImageData&&T.putImageData&&(s??=lb(T,i.model.geometry,M.width,M.height),cb(T,t,s,d,m,y)),r=b,x=!0}return u(l)||x}return{apply:f,sync:u}}var Rn={qing:["\u5C0F\u6674","\u611B\u554F\u70BA\u4EC0\u9EBC","\u6211\u60F3\u77E5\u9053\u9019\u6A23\u505A\u7684\u539F\u56E0\uFF01","#3c7ab7"],zhe:["\u963F\u54F2","\u505A\u4E8B\u5F88\u4ED4\u7D30","\u8B93\u6211\u518D\u6AA2\u67E5\u4E00\u6B21\u3002","#237f7e"],le:["\u6A02\u6A02","\u7E3D\u60F3\u8A66\u8A66\u770B","\u8036\uFF01\u6211\u9084\u60F3\u518D\u8A66\u8A66\uFF01","#dd7333"],qi:["\u5C0F\u9F4A","\u559C\u6B61\u6392\u6574\u9F4A","\u6211\u628A\u6B65\u9A5F\u90FD\u8A18\u4E0B\u4F86\u4E86\u3002","#aa416d"]},rr={shoe:["\u5C0F\u7D05\u978B",10],top:["\u689D\u7D0B\u4E0A\u8863",15],bag:["\u8461\u8404\u66F8\u5305",30]},Jt={place:[1,1,"\u5341\u4F4D\u8207\u500B\u4F4D","\u4E00\u888B\u6709 10 \u500B\u3002\u5148\u7B97\u6574\u888B\uFF0C\u518D\u52A0\u6563\u7684\u3002","\u62FF 23 \u6839\u5438\u7BA1\uFF0C\u6BCF\u5341\u6839\u7D81\u4E00\u6346\uFF0C\u8ACB\u5B69\u5B50\u8AAA\u8AAA\u5269\u4E0B\u5E7E\u6839\u3002"],add:[1,2,"\u9032\u4F4D\u52A0\u6CD5","\u500B\u4F4D\u6EFF\u5341\uFF0C\u5C31\u9032\u4E00\u500B\u5341\u3002","\u4E00\u8D77\u6578\u5169\u628A\u8C46\u5B50\uFF0C\u6E4A\u5230\u5341\u9846\u5C31\u79FB\u9032\u5C0F\u7897\u3002","place"],money:[2,1,"\u9000\u4F4D\u6E1B\u6CD5","\u4E00\u679A\u5341\u5143\u80FD\u63DB\u5341\u679A\u4E00\u5143\u3002","\u628A 52 \u5143\u653E\u5728\u684C\u4E0A\uFF0C\u8F2A\u6D41\u7576\u5E97\u54E1\uFF0C\u8CB7\u4E00\u500B 38 \u5143\u7684\u6771\u897F\u3002","place"],candy:[2,1,"\u7B49\u91CF\u5206\u7D44","\u6BCF\u888B\u64FA\u6210\u4E00\u6392\uFF0C\u518D\u628A\u6BCF\u6392\u52A0\u8D77\u4F86\u3002","\u7528\u7A4D\u6728\u88DD\u4E09\u888B\uFF0C\u6BCF\u888B\u56DB\u500B\uFF0C\u8B93\u5B69\u5B50\u64FA\u4E00\u64FA\uFF0C\u8AAA\u8AAA\u600E\u9EBC\u6578\u3002"],pie:[2,2,"\u5E73\u5206\u8207\u5927\u5C0F","\u9905\u8981\u5E73\u5206\uFF0C\u4EBA\u8D8A\u591A\uFF0C\u6BCF\u4EBA\u62FF\u8D8A\u5C11\u3002","\u628A\u5169\u5F35\u540C\u6A23\u5927\u7684\u7D19\u5206\u5225\u5C0D\u647A\u4E00\u6B21\u548C\u5169\u6B21\uFF0C\u758A\u8D77\u4F86\u6BD4\u4E00\u6BD4\u3002"],fraction:[3,1,"\u540C\u5206\u6BCD\u52A0\u6CD5","\u6BCF\u4EFD\u4E00\u6A23\u5927\uFF0C\u5206\u6BCD\u4E0D\u8B8A\uFF0C\u4EFD\u6578\u76F8\u52A0\u3002","\u628A\u4E00\u5F35\u7D19\u6298\u6210\u56DB\u683C\uFF0C\u5857\u4E00\u683C\u518D\u5857\u5169\u683C\uFF0C\u770B\u770B\u4E00\u5171\u5E7E\u683C\u3002","pie"],equiv:[4,1,"\u7B49\u503C\u5206\u6578","\u5206\u5B50\u5206\u6BCD\u540C\u4E58\u4E00\u500B\u975E\u96F6\u7684\u6578\uFF0C\u5927\u5C0F\u4E0D\u8B8A\u3002","\u628A\u534A\u5F35\u7D19\u518D\u5206\u6210\u5169\u4EFD\uFF0C\u548C\u6574\u5F35\u7D19\u7684\u56DB\u5206\u4E4B\u4E8C\u758A\u8D77\u4F86\u6BD4\u3002","fraction"],unlike:[5,1,"\u7570\u5206\u6BCD\u52A0\u6CD5","\u5148\u901A\u5206\uFF0C\u8B93\u6BCF\u4EFD\u4E00\u6A23\u5927\uFF0C\u518D\u76F8\u52A0\u3002","\u62FF\u5169\u689D\u4E00\u6A23\u9577\u7684\u7D19\u689D\uFF0C\u4E00\u689D\u6298\u6210\u4E8C\u7B49\u4EFD\uFF0C\u4E00\u689D\u6298\u6210\u4E09\u7B49\u4EFD\uFF0C\u518D\u8A66\u8457\u90FD\u6298\u6210\u516D\u7B49\u4EFD\u3002","equiv"],ratio:[6,1,"\u7B49\u6BD4\u653E\u5927","\u679C\u6C41\u548C\u6C34\u90FD\u4E58\u540C\u4E00\u500B\u500D\u6578\uFF0C\u6FC3\u5EA6\u624D\u4E00\u6A23\u3002","\u7528\u540C\u4E00\u652F\u6E6F\u5319\u8ABF\u4E00\u676F\u7CD6\u6C34\uFF0C\u518D\u8ABF\u5169\u500D\u7684\u91CF\u3002\u600E\u9EBC\u8B93\u5169\u676F\u4E00\u6A23\u751C\uFF1F","candy"]},kn=Object.keys(Jt),l0="wonderloft.study.1",Ca=864e5,c0=i=>new Date(i+8*36e5),vf=i=>c0(i).toISOString().slice(0,10);function io(i){let e=c0(i),t=100*(e.getUTCMonth()+1)+e.getUTCDate();return{year:e.getUTCFullYear()-(t<831?1:0),term:t>=211&&t<831?2:1}}var xi=(i,e=1e8)=>Number.isSafeInteger(i)&&i>0&&i<=e?i:0;function u0(i,e=Date.now,t=Math.random){let n=!0,r={};try{i??=window.localStorage,r=JSON.parse(i.getItem(l0)||"{}")||{}}catch{n=!1}let s=v=>Object.hasOwn(Rn,v),o={};for(let v of kn){let _=r.log?.[v]||{};o[v]={done:xi(_.done,3),first:xi(_.first,9e15),review:!!_.review,practice:!!_.practice,seen:!!_.seen,help:!!_.help}}let a={grade:xi(r.grade,6)||2,auto:r.auto!==!1,points:xi(r.points),rewards:r.rewards!==!1,year:xi(r.year,9999)||io(e()).year,who:s(r.who)?r.who:"qing",candidates:[...new Set((Array.isArray(r.candidates)?r.candidates:[]).filter(s))].slice(0,2),picked:!!r.picked,shelf:Array.isArray(r.shelf)?r.shelf.filter(v=>xi(v,5)).slice(-5):[],log:o,owned:{},wear:{},days:{},board:r.board};for(let v of Object.keys(rr))a.owned[v]=!!r.owned?.[v],a.wear[v]=a.owned[v]&&!!r.wear?.[v];for(let v of Object.keys(r.days||{}).sort().slice(-40)){let _=r.days[v];/^\d{4}-\d\d-\d\d$/.test(v)&&_&&(a.days[v]={voice:xi(_.voice,900),tries:xi(_.tries),new:xi(_.new)})}function l(){try{i.setItem(l0,JSON.stringify(a)),n=!0}catch{n=!1}}function c(){let v=io(e()).year;if(!(v<=a.year)){if(a.auto){let _=a.grade;for(;a.year<v&&a.grade<6;)a.shelf.push(a.grade++),a.year++;a.grade!==_&&(a.wear.shoe=!1)}a.year=v,a.shelf=a.shelf.slice(-5),l()}}function h(){let v=vf(e());if(!a.days[v]){a.days[v]={voice:0,tries:0,new:0};for(let _ of Object.keys(a.days))_<vf(e()-39*Ca)&&delete a.days[_]}return a.days[v]}function u(v){let _=o[v];return _.done===3&&!_.review&&e()-_.first>=7*Ca}function f(){let v=kn.find(u);if(v)return v;let _=io(e()).term,x=kn.filter(T=>Jt[T][0]===a.grade&&Jt[T][1]===_),b=kn.filter(T=>Jt[T][0]===a.grade),M=[...x,...b,...kn.filter(T=>Jt[T][0]>a.grade),...kn].find(T=>o[T].done<3);for(;M&&Jt[M][5]&&o[Jt[M][5]].done<3;)M=Jt[M][5];return M}function d(v,_,x=!1){c(),a.board=_;let b=o[v.id],M=0,T=!1;if(x&&v.stage==="result"){let E=h();E.tries++,b.seen=!0,b.practice=!v.result.ok,v.result.ok&&(v.recall&&u(v.id)?(b.review=!0,M=b.help?0:4,T=!0):!v.recall&&v.index===b.done&&(b.done||(b.first=e()),M=b.done===0?3:2,b.done++,T=!0),T&&E.new++,a.rewards||(M=0),a.points+=M)}return l(),{delta:M,learned:T}}function g(v,_){v==="grade"&&xi(_,6)&&(a.grade=_,a.year=io(e()).year),v==="auto"&&(a.auto=!!_,a.year=io(e()).year),v==="rewards"&&(a.rewards=!!_),l()}function y(){let v=Object.keys(Rn);if(a.picked){if(a.points<20||!a.rewards)return!1;v=v.filter(_=>_!==a.who),a.who=v[Math.floor(t()*v.length)],a.points-=20}else{if(a.candidates.length>=2)return!1;v=v.filter(_=>!a.candidates.includes(_)),a.candidates.push(v[Math.floor(t()*v.length)])}return l(),!0}function m(v){return a.picked||!a.candidates.includes(v)?!1:(a.who=v,a.picked=!0,a.candidates=[],l(),!0)}function p(v){if(!Object.hasOwn(rr,v))return!1;if(!a.owned[v]){if(!a.rewards||a.points<rr[v][1])return!1;a.points-=rr[v][1],a.owned[v]=!0}return a.wear[v]=!a.wear[v],l(),!0}return c(),{s:a,sync:c,change:g,due:u,record:d,recommend:f,toggle:p,choose:m,draw:y,get saved(){return n},term:()=>io(e()).term,week:()=>Array.from({length:7},(v,_)=>{let x=vf(e()-(6-_)*Ca);return{date:x,tries:0,new:0,...a.days[x]}}),remaining:()=>900-h().voice,charge:v=>{let _=h();_.voice=Math.min(900,_.voice+Math.ceil(Math.max(v,0))),l()},hint:v=>{u(v)&&(o[v].help=!0,l())},wait:v=>Math.max(0,Math.ceil((o[v].first+7*Ca-e())/Ca))}}var fb='<path d="M22 34 C18 58 18 74 22 86 L128 86 C134 66 112 58 92 48 C82 42 78 36 74 30 Z" fill="#D9482B"/><path d="M22 34 C18 58 18 74 22 86 L62 86 C58 62 46 44 44 32 Z" fill="#A8331B"/><path d="M76 40 L92 32 M84 47 L100 40 M94 53 L109 47" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M16 80 H134 C136 94 132 98 126 98 H26 C18 98 14 94 16 80 Z" fill="#fff"/><path d="M16 90 H134 C134 96 132 98 126 98 H26 C20 98 16 96 16 90 Z" fill="#B7C2C6"/>',db=[{id:"shoe",n:"\u7D05\u7403\u978B",p:10,wear:{shoe:["#D9482B","#A8331B"]},say:"\u8DD1\u8D77\u4F86\u6703\u4E0D\u6703\u66F4\u5FEB\uFF1F",act:"jump",svg:fb},{id:"top",n:"\u689D\u7D0B\u4E0A\u8863",p:15,wear:{top:["#2257A8","#183F7C"],stripe:1},say:"\u9019\u4EF6\u6211\u559C\u6B61\uFF01",act:"laugh",svg:'<path d="M50 14 L22 28 L8 58 L32 68 L38 56 V100 H112 V56 L118 68 L142 58 L128 28 L100 14 C94 28 56 28 50 14 Z" fill="#2257A8"/><path d="M38 50 H112 M38 68 H112 M38 86 H112" stroke="#fff" stroke-width="8"/><path d="M96 20 L128 28 L142 58 L118 68 L112 56 V100 H92 Z" fill="#102F60" fill-opacity="0.45"/>'},{id:"bag",n:"\u65B0\u66F8\u5305",p:30,wear:{bag:["#7A3FB0","#5B2C86"]},say:"\u53EF\u4EE5\u628A\u7A4D\u6728\u90FD\u88DD\u9032\u53BB\u3002",act:"idle",svg:'<path d="M58 20 C58 4 92 4 92 20" fill="none" stroke="#5B2C86" stroke-width="7"/><rect x="34" y="16" width="82" height="86" rx="20" fill="#7A3FB0"/><path d="M92 16 H96 C110 16 116 24 116 36 V84 C116 96 110 102 96 102 H92 Z" fill="#5B2C86"/><rect x="46" y="60" width="58" height="32" rx="8" fill="#9A63CC"/><path d="M46 70 H104" stroke="#5B2C86" stroke-width="4"/><path d="M40 42 H110" stroke="#F2C230" stroke-width="5"/>'},{id:"draw",n:"\u91CD\u62BD\u89D2\u8272",p:20,svg:'<rect x="24" y="16" width="52" height="80" rx="8" fill="#2F7580" transform="rotate(-9 50 56)"/><rect x="56" y="14" width="56" height="84" rx="8" fill="#F2C230" transform="rotate(6 84 56)"/><g transform="rotate(6 84 56)"><circle cx="84" cy="44" r="13" fill="#17343C"/><path d="M62 82 C62 58 106 58 106 82 Z" fill="#17343C"/></g>'}],h0=Object.fromEntries(db.map(i=>[i.id,i.svg]));var Kc=[{id:"place",title:"\u6578\u7A4D\u6728",cards:[[2,3],[4,6],[6,2]],recall:[5,4],choices:{sum:"\u5169\u500B\u6578\u76F8\u52A0",tens:"\u4E00\u888B\u7B97\u5341\u500B",swap:"\u4EA4\u63DB\u4F4D\u7F6E"}},{id:"add",title:"\u6E4A\u6EFF\u5341",cards:[[27,8],[36,15],[48,27]],recall:[58,6],choices:{carry:"\u6EFF\u5341\u9032\u4E00",concat:"\u63A5\u8457\u5BEB"}},{id:"fraction",title:"\u540C\u5206\u6BCD\u52A0\u6CD5",cards:[[1,2,4],[1,1,3],[1,2,5]],recall:[2,3,6],choices:{both:"\u4E0A\u4E0B\u90FD\u52A0",same:"\u53EA\u52A0\u5206\u5B50"}},{id:"equiv",title:"\u7B49\u503C\u5206\u6578",cards:[[1,2,2],[1,2,3],[3,4,2]],recall:[2,3,3],choices:{scale:"\u4E0A\u4E0B\u90FD\u4E58",bottom:"\u53EA\u4E58\u5206\u6BCD"}},{id:"unlike",title:"\u7570\u5206\u6BCD\u52A0\u6CD5",cards:[[1,2,1,3],[1,4,1,6],[1,2,1,6]],recall:[3,4,1,3],choices:{both:"\u4E0A\u4E0B\u90FD\u52A0",common:"\u5148\u901A\u5206"}},{id:"ratio",title:"\u8ABF\u679C\u6C41",cards:[[1,2,3],[2,3,2],[2,5,3]],recall:[3,4,2],choices:{multiply:"\u5169\u908A\u90FD\u4E58",plus:"\u5169\u908A\u90FD\u52A0"}}],Mf=i=>Kc.find(e=>e.id===i),so=i=>Math.floor(i/10),d0=(i,e)=>e===0?i:d0(e,i%e),bf=i=>i.every((e,t)=>e===Mf("unlike").recall[t]);function Sf(i,e){let[t,n,r,s]=e;switch(i){case"place":return`\u6BCF\u888B\u6709 10 \u500B\u7A4D\u6728\uFF0C${t} \u888B\u518D\u52A0 ${n} \u500B\uFF0C\u5171\u6709\u5E7E\u500B\uFF1F`;case"add":return`\u6211\u6709 ${t} \u500B\u7A4D\u6728\uFF0C\u53C8\u62FF\u5230 ${n} \u500B\uFF0C\u73FE\u5728\u6709\u5E7E\u500B\uFF1F`;case"fraction":return`\u540C\u4E00\u5F35\u9905\uFF0C\u5148\u62FF ${t}/${r} \u5F35\uFF0C\u518D\u62FF ${n}/${r} \u5F35\uFF0C\u5171\u62FF\u4E86\u591A\u5C11\uFF1F`;case"equiv":return`\u628A\u9905\u7684\u6BCF\u4E00\u4EFD\u518D\u5E73\u5206\u6210 ${r} \u4EFD\uFF0C${t}/${n} \u5F35\u8B8A\u6210\u5E7E\u4EFD\uFF1F`;case"unlike":return bf(e)?"\u98DF\u8B5C\u8981\u7528 3/4 \u676F\u548C 1/3 \u676F\u725B\u5976\uFF0C\u4E00\u500B\u676F\u5B50\u88DD\u5F97\u4E0B\u55CE\uFF1F":`\u5169\u5F35\u4E00\u6A23\u5927\u7684\u9905\uFF0C\u5404\u5269 ${t}/${n} \u5F35\u548C ${r}/${s} \u5F35\u3002\u5408\u8D77\u4F86\u6709\u591A\u5C11\uFF1F`;case"ratio":return`\u4E00\u58FA\u7528 ${t} \u676F\u679C\u6C41\u548C ${n} \u676F\u6C34\u3002\u8ABF ${r} \u58FA\uFF0C\u5404\u8981\u5E7E\u676F\uFF1F`;default:throw Error("Unknown topic")}}function p0(i,e){if(e.id!==i||!Object.hasOwn(Mf(i)?.choices??{},e.kind))throw Error("Incompatible method")}function wf(i,e){let{id:t,kind:n}=i,[r,s,o]=e;switch(p0(t,i),n){case"tens":return`\u6BCF\u888B\u6578 10 \u500B\uFF0C\u6578\u5B8C ${r} \u888B\uFF0C\u518D\u52A0 ${s} \u500B\u3002`;case"sum":return`\u6211\u628A\u888B\u6578 ${r} \u548C\u6563\u958B\u7684 ${s} \u76F8\u52A0\u3002`;case"swap":return`\u6211\u628A ${s} \u653E\u5728\u5341\u4F4D\uFF0C${r} \u653E\u5728\u500B\u4F4D\u3002`;case"carry":return"\u6211\u5148\u52A0\u500B\u4F4D\uFF0C\u6E4A\u6EFF\u5341\u500B\u5C31\u63DB\u6210\u4E00\u500B\u5341\u3002";case"concat":return"\u6211\u5148\u52A0\u5341\u4F4D\uFF0C\u518D\u628A\u500B\u4F4D\u7684\u548C\u63A5\u5728\u5F8C\u9762\u3002";case"same":return`\u6BCF\u584A\u90FD\u662F 1/${o} \u5F35\uFF0C\u6211\u53EA\u52A0\u5206\u5B50\u3002`;case"both":return"\u6211\u628A\u5169\u500B\u5206\u5B50\u76F8\u52A0\uFF0C\u5169\u500B\u5206\u6BCD\u4E5F\u76F8\u52A0\u3002";case"scale":return`\u6211\u628A\u5206\u5B50\u548C\u5206\u6BCD\u90FD\u4E58\u4EE5 ${o}\u3002`;case"bottom":return`\u6211\u53EA\u628A\u5206\u6BCD\u4E58\u4EE5 ${o}\uFF0C\u5206\u5B50\u7167\u5BEB\u3002`;case"common":return"\u6211\u5148\u901A\u5206\uFF0C\u628A\u6BCF\u4EFD\u8B8A\u6210\u4E00\u6A23\u5927\uFF0C\u518D\u52A0\u5206\u5B50\u3002";case"multiply":return`\u8981\u505A ${o} \u58FA\uFF0C\u679C\u6C41\u548C\u6C34\u7684\u676F\u6578\u90FD\u4E58\u4EE5 ${o}\u3002`;case"plus":return`\u8981\u505A ${o} \u58FA\uFF0C\u679C\u6C41\u548C\u6C34\u90FD\u591A\u52A0 ${o} \u676F\u3002`}}function m0(i,e,t){p0(i,t);let[n,r,s,o]=e,a=t.kind;if(i==="place"){let p=10*n+r,v=a==="tens"?10*n+r:a==="sum"?n+r:10*r+n;return{ok:v===p,value:v,actual:p}}if(i==="add"){let p=n%10+r%10,v=so(n)+so(r),_=a==="carry"?10*(v+so(p))+p%10:Number(String(v)+p);return{ok:_===n+r,value:_,actual:n+r,ones:p,rods:v}}if(i==="ratio"){let p=a==="multiply"?[n*s,r*s]:[n+s,r+s];return{ok:p[0]===n*s&&p[1]===r*s,value:p,actual:[n*s,r*s]}}if(i==="equiv"){let p=[a==="scale"?n*s:n,r*s];return{ok:p[0]*r===p[1]*n,value:p,actual:[n,r]}}let[l,c,h,u]=i==="fraction"?[n,s,r,s]:e,f=c*u/d0(c,u),d=l*(f/c),g=h*(f/u),y=a==="both"?[l+h,c+u]:[d+g,f];return{ok:y[0]*c*u===(l*u+h*c)*y[1],value:y,actual:[d+g,f],first:d,second:g}}var ar="#ffd66f",ts="#81e3d1",_f="#ffafbb",pb="#91d6ff",Tf="#fffceb",sr=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join(""),un=(i,e,t,n=22,r=Tf)=>`<text x="${i}" y="${e}" fill="${r}" font-size="${n}" text-anchor="middle" dominant-baseline="central" font-weight="550">${t}</text>`,or=(i,e,t,n,r,s,o="none")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${r}" fill="${s}" stroke="${o}" stroke-width="1.6"/>`,Zc=(i,e,t,n)=>or(i,e+2,t,t,3,"#153d38")+or(i,e,t,t,3,n)+or(i+2,e+1.5,t-4,2,1,"#ffffff88"),Ia=i=>!i||i.ok?"=":"\u2260",mb=(i,e)=>`<svg viewBox="0 0 480 176" width="100%" height="100%" role="img" aria-label="${e}" xmlns="http://www.w3.org/2000/svg">${i}</svg>`;function g0(i,e,t=ar){let r=240-(i*30+Math.ceil(e/5)*26+12)/2,s=sr(i,a=>{let l=r+30*a;return or(l-2,59,28,79,7,"#ffffff19","#fff8dd99")+or(l,62,24,4,2,t)+sr(10,c=>Zc(l+1+c%2*11,70+Math.floor(c/2)*13,10,t))}),o=sr(e,a=>Zc(r+i*30+16+Math.floor(a/5)*26,67+a%5*14,11,ts));return s+o+un(240,157,`${i} \u888B\u3000${e} \u500B\u6563\u7684`,22)}function gb([i,e],t){return un(240,26,t?`${i} \xD7 10 \uFF0B ${e} ${Ia(t)} ${t.value}`:"\u4E00\u888B 10 \u500B",36,t?Tf:ar)+g0(i,e)}function xb([i,e],t){let n=i%10+e%10,r=so(i)+so(e),s=un(240,24,`${i} \uFF0B ${e} ${Ia(t)} ${t?.value??"\uFF1F"}`,38);if(t)return s+g0(so(i+e),(i+e)%10);let o=240-Math.max(i%10,e%10)*13;return s+un(70,89,"\u500B\u4F4D",22,Tf)+sr(i%10,a=>Zc(o+a*26,59,21,ar))+sr(e%10,a=>Zc(o+a*26,96,21,ts))+un(240,151,`\u5341\u4F4D\u6709 ${r} \u500B\u5341\u3000\u500B\u4F4D\u6709 ${n} \u500B\u4E00`,22)}function Ra(i,e,t,n){let r=Math.max(21,String(t).length*10+6);return un(i,16,e,30,n)+un(i,54,t,30,n)+`<path d="M${i-r} 35h${r*2}" stroke="${n}" stroke-width="3.5" stroke-linecap="round"/>`}function ro(i,e,t,n,r=0,s=ar,o=1){let a=o===1?338:164,l=a/t;return un(60,i+17,e,22)+sr(o,c=>{let h=126+c*(a+10);return or(h,i,a,34,7,"#183d37","#cde3d9")+sr(t,u=>{let f=c*t+u,d=f<n?s:f<n+r?ts:"#ffffff14";return or(h+2+u*l,i+2,l-4,30,4,d)+or(h+4+u*l,i+4,l-8,4,2,"#ffffff2d")})})}function yb(i,e,t){let[n,r,s,o]=e,[a,l,c,h]=i==="fraction"?[n,s,r,s]:e,u=t?.ok&&i==="unlike"?[t.first,t.actual[1],t.second,t.actual[1]]:[a,l,c,h],[f,d,g,y]=u,m=Ra(86,f,d,ar)+un(161,35,"\uFF0B",33)+Ra(234,g,y,ts)+un(310,35,Ia(t),36);m+=t?Ra(393,...t.value,_f):un(393,35,"\uFF1F",43,_f);let p=i==="unlike"&&bf(e);if(!t)return m+ro(82,p?"\u7B2C\u4E00\u676F":"\u7B2C\u4E00\u4EFD",l,a)+ro(133,p?"\u7B2C\u4E8C\u676F":"\u7B2C\u4E8C\u4EFD",h,c,0,ts);let v=Math.ceil(t.actual[0]/t.actual[1]);return m+ro(82,"\u539F\u4F86\u7684",t.actual[1],t.first,t.second,ar,v)+ro(133,"\u6211\u5408\u7684",t.value[1],t.value[0],0,_f,v)}function vb([i,e,t],n){return Ra(145,i,e,ar)+un(239,35,Ia(n),36)+Ra(332,n?n.value[0]:"\uFF1F",e*t,ts)+ro(82,"\u539F\u4F86\u7684",e,i)+ro(133,n?"\u6211\u5207\u7684":"\u518D\u5207\u5206",e*t,n?n.value[0]:0,0,ts)}function f0(i,e,t,n,r){let s=Math.min(31,318/t);return un(51,i+14,e,22)+sr(t,o=>{let a=111+s*o;return`<g transform="translate(${a} ${i}) scale(${Math.min(1,s/28)})">
     <path d="M0 1H24L21 31H3Z" stroke="#fffde3" stroke-width="1.8" fill="#ffffff22"/>
     <path d="M2 8Q8 5 13 8T22 8L20 29H4Z" fill="${n}"/>
     <path d="M6 11l1 11" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity=".68"/>
   </g>`+(r&&o>0&&o%r===0?`<path d="M${a-4} ${i-4}v38" stroke="#ffffffaa" stroke-dasharray="3 4" stroke-width="1.5"/>`:"")})+un(452,i+15,t,26,n)}function _b([i,e,t],n){let[r,s]=n?n.value:[i,e],o=n?`${i} \uFF1A ${e} ${Ia(n)} ${r} \uFF1A ${s}`:`1 \u58FA\u3000\xD7\u3000${t}`;return un(240,25,o,36)+f0(66,"\u679C\u6C41",r,ar,n?.ok?i:0)+f0(126,"\u6C34",s,pb,n?.ok?e:0)}var Mb={place:"\u8001\u5E2B\uFF0C\u6574\u888B\u7684\u548C\u6563\u958B\u7684\u8981\u600E\u9EBC\u6578\uFF1F",add:"\u500B\u4F4D\u52A0\u8D77\u4F86\u8D85\u904E\u5341\u4E86\uFF0C\u8981\u600E\u9EBC\u5BEB\uFF1F",fraction:"\u8001\u5E2B\uFF0C\u5408\u8D77\u4F86\u6642\u6BCF\u4E00\u5C0F\u584A\u6703\u8B8A\u5927\u55CE\uFF1F",equiv:"\u6211\u628A\u6BCF\u4EFD\u5207\u5C0F\uFF0C\u539F\u4F86\u62FF\u7684\u9905\u6703\u8B8A\u5C11\u55CE\uFF1F",unlike:"\u5169\u7A2E\u5927\u5C0F\u7684\u4EFD\u91CF\uFF0C\u600E\u9EBC\u4E00\u8D77\u6578\uFF1F",ratio:"\u8001\u5E2B\uFF0C\u600E\u9EBC\u591A\u8ABF\u5E7E\u58FA\uFF0C\u5473\u9053\u624D\u6703\u4E00\u6A23\uFF1F"};function bb(i,e,t,n){let[r,s,o]=e,a=t.value;return i==="place"?t.ok?`\u6211\u6578\u5230 ${a} \u500B\uFF0C\u4E00\u888B\u525B\u597D\u662F\u5341\u500B\uFF01`:n.kind==="sum"?`\u6211\u6578\u5230 ${a} \u500B\u3002\u4E00\u888B\u5C31\u6709\u5341\u500B\u8036\uFF01`:`\u6211\u5BEB\u6210 ${a}\u3002\u54EA\u500B\u6578\u5B57\u624D\u4EE3\u8868\u888B\u6578\u5462\uFF1F`:i==="add"?t.ok?`\u6211\u628A ${t.ones} \u500B\u4E00\u63DB\u6210 1 \u500B\u5341\u548C ${t.ones%10} \u500B\u4E00\uFF0C\u5F97\u5230 ${a}\u3002`:`\u6211\u5BEB\u6210 ${a} \u500B\u3002\u9019\u4E9B\u7A4D\u6728\u6709\u4E00\u767E\u500B\u55CE\uFF1F`:i==="ratio"?t.ok?`\u6BCF\u4E00\u58FA\u90FD\u6709 ${r} \u676F\u679C\u6C41\u548C ${s} \u676F\u6C34\uFF01`:`\u6211\u52A0\u4E86 ${o} \u676F\uFF0C\u5206\u56DE\u6BCF\u58FA\u5473\u9053\u9084\u4E00\u6A23\u55CE\uFF1F`:i==="equiv"?t.ok?`\u5207\u6210 ${a[1]} \u4EFD\u5F8C\uFF0C\u62FF ${a[0]} \u4EFD\u9084\u662F\u4E00\u6A23\u591A\u3002`:"\u6211\u591A\u5207\u4E86\u5E7E\u5200\uFF0C\u600E\u9EBC\u9905\u53CD\u800C\u8B8A\u5C11\u4E86\uFF1F":i==="unlike"&&bf(e)?t.ok?"\u4E00\u676F\u88DD\u4E0D\u4E0B\uFF0C\u9084\u591A\u4E86\u5341\u4E8C\u5206\u4E4B\u4E00\u676F\uFF01":"\u6211\u7B97\u7684\u91CF\u88DD\u5F97\u4E0B\uFF0C\u5012\u5728\u4E00\u8D77\u537B\u6EFF\u51FA\u4F86\u4E86\uFF01":!t.ok&&i==="unlike"&&r===1&&s===2?"\u6211\u539F\u672C\u5C31\u6709\u534A\u5F35\uFF0C\u600E\u9EBC\u52A0\u5B8C\u53CD\u800C\u66F4\u5C11\uFF1F":t.ok?`\u6211\u628A\u4E00\u6A23\u5927\u7684\u5C0F\u584A\u5408\u8D77\u4F86\uFF0C\u525B\u597D\u662F ${a[1]} \u5206\u4E4B ${a[0]} \u5F35\uFF01`:"\u6211\u5408\u51FA\u4F86\u7684\u6BD4\u8F03\u77ED\u3002\u6BCF\u4E00\u5C0F\u4EFD\u6709\u4E00\u6A23\u5927\u55CE\uFF1F"}function x0(i){let{id:e,card:t,stage:n,rule:r}=i,s=n==="result"?i.result:null,o=s?bb(e,t,s,r):n==="repeat"?"\u8001\u5E2B\uFF0C\u6211\u9019\u6A23\u505A\u55CE\uFF1F":Mb[e],a=e==="place"?gb(t,s):e==="add"?xb(t,s):e==="equiv"?vb(t,s):e==="ratio"?_b(t,s):yb(e,t,s),l=n==="ask"?Object.entries(Mf(e).choices):[],c=n==="repeat"?wf(r,t):s?e==="ratio"?"\u6BCF\u4E00\u58FA\u7684\u5473\u9053\u4E00\u6A23\u55CE\uFF1F":e==="add"||e==="place"?"\u548C\u5716\u4E0A\u7684\u7A4D\u6728\u4E00\u6A23\u591A\u55CE\uFF1F":"\u5169\u6392\u4E00\u6A23\u9577\u55CE\uFF1F":"\u4F60\u6703\u600E\u9EBC\u6559\u6211\uFF1F";return{art:mb(a,Sf(e,t)+" "+o),line:o,buttons:l,prompt:c}}var zn=[{id:"money",title:"\u627E\u96F6\u9322",cards:[[52,38],[43,17],[60,24]],recall:[71,46]},{id:"candy",title:"\u6578\u7CD6\u679C",cards:[[4,3],[5,4],[2,6]],recall:[3,5]},{id:"pie",title:"\u5206\u8525\u6CB9\u9905",cards:[[4],[8],[2,4]],recall:[6]},...Kc];function Sb(i,e){let[t,n]=e;return i==="money"?"\u6211\u6709 "+t+" \u5143\uFF0C\u8CB7\u9905\u4E7E\u82B1\u4E86 "+n+" \u5143\uFF0C\u9084\u5269\u591A\u5C11\u9322\uFF1F":i==="candy"?"\u6BCF\u888B\u6709 "+t+" \u9846\u7CD6\uFF0C"+n+" \u888B\u5171\u6709\u5E7E\u9846\u7CD6\uFF1F":i!=="pie"?Sf(i,e):n?"\u4E00\u6A23\u5927\u7684\u9905\uFF0C\u5206\u7D66 2 \u4EBA\u6216 4 \u4EBA\uFF0C\u54EA\u908A\u6BCF\u4EBA\u62FF\u5F97\u591A\uFF1F":t+" \u500B\u4EBA\u5206\u4E00\u5F35\u9905\uFF0C\u6BCF\u500B\u4EBA\u8981\u4E00\u6A23\u591A\u3002\u600E\u9EBC\u5206\uFF1F"}var y0=(i,e)=>i.perBag??e;function wb(i,e){let[t,n]=e;if(i.id)return wf(i,e);switch(i.kind){case"difference":return"\u5341\u4F4D\u548C\u500B\u4F4D\u90FD\u7528\u5927\u7684\u6E1B\u5C0F\u7684\u3002";case"exchange":return"\u6211\u62FF 1 \u679A\u5341\u5143\u63DB\u6210 "+i.count+" \u679A\u4E00\u5143\uFF0C\u518D\u4ED8\u9322\u3002";case"add":return"\u628A\u6BCF\u888B\u7684\u9846\u6578\u548C\u888B\u6578\u52A0\u8D77\u4F86\u3002";case"groups":return"\u6BCF\u888B\u64FA\u4E00\u6392\uFF0C\u6BCF\u6392\u653E "+y0(i,t)+" \u9846\uFF0C\u64FA "+n+" \u6392\u3002";case"cut":return"\u6BCF\u4EBA\u62FF\u4E00\u584A\uFF0C\u5207\u6210 "+t+" \u584A"+(i.equal?"\uFF0C\u6BCF\u584A\u4E00\u6A23\u5927\u3002":"\uFF0C\u5927\u5C0F\u96A8\u6211\u5207\u3002");case"compare":return"\u4F60\u8AAA\u5206\u7D66 "+i.count+" \u4EBA\u6642\uFF0C\u6BCF\u4EBA\u62FF\u5F97\u591A\u3002";default:throw Error("Unknown board action")}}function Tb(i,e,t){let[n,r]=e;if(Kc.some(s=>s.id===i))return m0(i,e,t);if(i==="money"){let s=Math.floor(n/10),o=n%10,a=Math.floor(r/10),l=r%10;if(t.kind==="exchange"){let c=o+t.count,h=s-1-a,u=c>=l,f=u?10*h+c-l:null,d=u?f+r:(s-1)*10+c;return{tens:s-1,ones:c,costTens:a,costOnes:l,rest:f,total:d,enough:u,ok:u&&d===n}}if(t.kind==="difference"){let c=10*Math.abs(s-a)+Math.abs(o-l);return{rest:c,total:r+c,ok:r+c===n}}}if(i==="candy"&&["add","groups"].includes(t.kind)){let s=t.kind==="add"?n+r:Array.from({length:r},()=>y0(t,n)).reduce((o,a)=>o+a,0);return{total:s,actual:n*r,ok:s===n*r}}if(i==="pie"){if(r&&t.kind==="compare")return{first:n,second:r,pick:t.count,ok:1/t.count===Math.max(1/n,1/r)};if(!r&&t.kind==="cut"){let s=Array.from({length:n},(o,a)=>t.equal?1/n:[1.6,.4,1.25,.75][a%4]/n);return{parts:s,ok:s.every(o=>Math.abs(o-1/n)<1e-6)}}}throw Error("This rule cannot be used on this card")}function v0(i){let e=()=>({index:0,rule:null,stage:"ask",count:0,result:null,passed:0}),t=zn.map(e),n=0;function r(){let a=zn[n],l=t[n],c=l.index===3?a.recall:a.cards[l.index];return{...l,recall:l.index===3,chosen:n,id:a.id,card:c,caption:Sb(a.id,c),completed:t.map(h=>h.passed===3),review:l.rule?wb(l.rule,c):""}}function s(a){let l=t[n],{stage:c,index:h,card:u,id:f,rule:d,result:g}=r();function y(m){l.rule=m,l.result=null,l.stage="repeat"}if(a.startsWith("topic-")){let m=Number(a.slice(6));Number.isInteger(m)&&zn[m]&&(n=m)}else if(a==="reset")t[n]=e();else if(a==="recall")t[n]={...e(),passed:3,index:3};else if(a==="edit")l.stage="ask",l.rule=null,l.result=null;else if(c==="ask")n>=3&&Object.hasOwn(zn[n].choices,a)&&y({id:f,kind:a}),f==="money"&&(a==="difference"&&y({kind:"difference"}),a==="borrow"&&y({kind:"exchange",count:1}),a==="exchange"&&(l.stage="build",l.count=0)),f==="candy"&&(a==="add"&&y({kind:a}),a==="groups"&&(l.stage="line",l.count=0)),f==="pie"&&(h===2?(a==="two"||a==="four")&&y({kind:"compare",count:a==="two"?2:4}):(a==="cut"||a==="equal")&&y({kind:"cut",equal:a==="equal"}));else if(c==="line")a==="more"&&(l.count=Math.min(6,l.count+1)),a==="less"&&(l.count=Math.max(0,l.count-1)),a==="give"&&l.count&&y({kind:"groups",perBag:l.count===u[0]?null:l.count});else if(c==="build"){let m={more:1,less:-1,five:5}[a];m&&(l.count=Math.min(15,Math.max(0,l.count+m))),a==="give"&&l.count&&y({kind:"exchange",count:l.count})}else c==="repeat"&&a==="try"?(l.result=Tb(f,u,d),l.stage=d.kind==="exchange"&&l.result.enough?"pay":"result"):c==="pay"&&a==="pay"?l.stage="result":c==="result"&&a==="next"&&g.ok&&h<2&&(l.index++,l.result=null,f==="pie"&&l.index===2?(l.rule=null,l.stage="ask"):l.stage="repeat");return l.stage==="result"&&l.result.ok&&(l.passed=Math.min(3,Math.max(l.passed,l.index+1))),r()}for(let[a,l]of zn.entries()){let c=i?.pages?.[l.id];if(!c||!Number.isInteger(c.index)||c.index<0||c.index>3)continue;n=a;let h=t[a];h.index=c.index,h.passed=c.passed===h.index+1&&c.passed<=3?c.passed:h.index;let u=Number.isInteger(c.count)&&c.count>=0&&c.count<=15?c.count:0;if(c.stage==="ask"){h.count=u;continue}let f=c.rule,d=f?.kind;if(l.id==="money"&&(c.stage==="build"||d==="exchange")||l.id==="candy"&&(c.stage==="line"||d==="groups")){let g=l.id==="money";s(g?"exchange":"groups");let y=f?g?f.count:f.perBag??r().card[0]:u;Number.isInteger(y)&&y>0&&y<=(g?15:6)&&(h.count=y),f&&s("give")}else d==="cut"?s(f.equal?"equal":"cut"):d==="compare"?s(f.count===2?"two":"four"):typeof d=="string"&&(d==="add"||d==="difference"||Object.hasOwn(l.choices||{},d))&&s(d);(c.stage==="pay"||c.stage==="result")&&s("try"),c.stage==="result"&&s("pay"),["build","line"].includes(h.stage)||(h.count=u)}n=Number.isInteger(i?.chosen)&&zn[i.chosen]?i.chosen:0;function o(){return{chosen:n,pages:Object.fromEntries(t.map(({result:a,...l},c)=>[zn[c].id,l]))}}return{send:s,read:r,snapshot:o}}var Pa=(i,e)=>Array.from({length:i},(t,n)=>e(n)).join(""),ns=(i,e,t="")=>`<svg class="${t}" viewBox="${i}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,_0=ns("0 0 48 48",'<path d="m15 30-4 13m22-13 4 13M24 10V5" stroke="#995022" stroke-width="4"/><rect x="3" y="8" width="42" height="28" rx="4" fill="#f5be71" stroke="#b56f38" stroke-width="2"/><rect x="7" y="12" width="34" height="20" rx="1.5" fill="#245a51"/><path d="M13 21h7m-3.5-3.5v7m9-5h8m-8 4h8" stroke="#fffacc" stroke-width="2.6"/><path d="M26 32h9" stroke="white" stroke-width="2"/>'),Eb=[["#f88e8d","#d64e56"],["#62d9e8","#2396bc"],["#ffd86b","#e98b36"],["#d7a3f9","#9264c3"],["#96e197","#43ab83"]];function La(i=0){let[e,t]=Eb[i%5];return ns("0 0 58 40",`<g transform="rotate(${i%2?12:-13} 29 20)"><path fill="${e}" stroke="${t}" stroke-width="2" d="m16 20-12-9 1 6-3 3 3 4-1 5Zm26 0 12-9-1 6 3 3-3 4 1 5Z"/><circle cx="29" cy="20" r="14" fill="${t}"/><circle cx="29" cy="18.5" r="12.5" fill="${e}"/><path d="M20 27Q26 27 32 7M28 31Q38 23 38 11" stroke="#fffad7" stroke-width="4" fill="none"/><path d="M21 15q1-3 5-4" stroke="white" opacity=".9" stroke-width="3" fill="none"/></g>`,"sweet")}function Ef(i,e,t){return`<div class="sweet-grid" style="--cols:${e};--rows:${t}" aria-label="${i} \u9846\u7CD6">${Pa(i,n=>La(n%e+Math.floor(n/e)))}</div>`}function Af(i,e){return`<div class="bags" style="--bags:${e}">${Pa(e,t=>`<div class="sack" style="--i:${t}"><div>${Pa(i,n=>La(n+t))}</div></div>`)}</div>`}function lr(i,e=0){return`<span aria-hidden="true" class="coin c${i}" style="--i:${e}"><span>${i}</span></span>`}function jc(i,e,t=!1){let n=(s,o)=>`<div class="purse"><div class="coins" style="--cols:${Math.min(Math.max(1,s),s>10?6:5)}">${Pa(s,a=>lr(o,a))||"<b>0</b>"}</div><span>${o===10?"\u5341":"\u4E00"}\u5143 \xD7 ${s}</span></div>`,r=n(i,10)+"<i></i>"+n(e,1);return t?`<button class="money-art" data-do="exchange" aria-label="\u62FF\u4E00\u679A\u5341\u5143\u63DB\u96F6\u9322">${r}</button>`:`<div class="money-art">${r}</div>`}function oo(i,e=-1,t=!1){let n=-Math.PI*.5,r=(a,l)=>[60+l*Math.cos(a),60+l*Math.sin(a)].map(c=>c.toFixed(2)).join(" "),s=n,o=i.map((a,l)=>{let c=s+a*Math.PI*2,h=s;if(s=c,a===1)return"";let u=(h+c)/2,f=`M60 60L${r(h,50)}A50 50 0 ${a>.5?1:0} 1 ${r(c,50)}Z`;return l===e?`<path d="${f}" fill="#f9ba49" fill-opacity=".76" stroke="#fff4ab" stroke-width="2.5" transform="translate(${5*Math.cos(u)},${5*Math.sin(u)})"/>`:`<path d="${f}" fill="${e>=0?"#392b26":"none"}" fill-opacity=".28" stroke="#663d20" stroke-width="1.7"/>`}).join("");return ns("0 0 120 120",`<circle cx="60" cy="61" r="58" fill="#e8eef1"/><circle cx="60" cy="61" r="54.4" fill="#d7e7e7" stroke="#6091a3" stroke-width="1.3"/><circle cx="60" cy="61.5" r="50" fill="#a15728"/><circle cx="60" cy="60" r="49" fill="#f4c779" stroke="#cc8134" stroke-width="3"/><path d="M41 22q33-14 52 16m8 33q-10 31-42 31M20 65q2 25 30 34" fill="none" stroke="#ffe5a0" stroke-width="3"/>${Pa(t?10:48,a=>{let l=2.4*a,c=44*Math.sqrt((a+.33)/(t?10:48)),h=60+Math.sin(l)*c,u=60+Math.cos(l)*c;return`<rect x="${h-3}" y="${u-1.6}" width="${a%3?6.4:9}" height="${a%3?3.5:6}" rx="${a%3?1:3}" fill="${["#d18a42","#578f49","#80ac51","#e7a24c","#719f43"][a%5]}" transform="rotate(${a*43} ${h} ${u})"/>`})}${o}`,"pancake")}var Ab={0:"M20 3C3 0 1 44 14 46S38 2 20 3",1:"M8 14 19 3 16 45M6 45H27",2:"M4 14C8-3 31 0 28 14S7 35 4 45L29 43",3:"M5 9Q27-5 27 9Q28 16 15 22C36 20 29 48 11 45Q6 45 3 41",4:"M20 4 3 32 30 30M24 16 21 46",5:"M29 4 9 5 6 23Q16 16 25 22C36 34 14 56 3 41",6:"M27 5C12-2-7 41 13 45C31 49 36 15 16 21L7 26",7:"M4 5 30 4Q12 30 11 46",8:"M18 22C38 11 27-1 15 4S6 19 18 23C34 30 28 50 10 44S10 23 18 22",9:"M25 22C6 37-1 9 15 4S29 25 12 46","?":"M4 13C7 0 30-2 28 12S15 19 15 31M14 44h.1","\u2212":"M4 25 30 24","+":"M4 25 30 24M18 11 16 38","\xD7":"M6 13 28 36M29 13 6 36","=":"M4 19 29 18M3 31 29 30"};function M0(i){let e=3,t=Array.from(i).map((n,r)=>{if(n===" ")return e+=15,"";let s=`<path d="${Ab[n]}" transform="translate(${e} ${3+r%2}) rotate(${r%2?1:-1.2} 16 24)" stroke="${n==="?"?"#ffdb71":"#fffcec"}" stroke-width="${n==="?"?5.5:4.4}"/>`;return e+=36,s}).join("");return`<div class="chalk-sum" aria-label="${i}">${ns("0 0 "+e+" 56",'<g fill="none">'+t+"</g>")}</div>`}var b0={money:lr(10),candy:La(),pie:oo([1],-1,!0)},Da=ns("0 0 32 32",'<path d="m16 2 4.4 9 9.6 1-7 7 1.8 10-8.8-4.8L7 29l1.6-10L2 12l9.5-1Z" stroke="currentColor" stroke-width="2.4" fill="currentColor"/>'),S0=ns("0 0 102 78",'<g fill="none" stroke="#ffdf82" stroke-width="3.5"><path d="m36 9 7 16 18 .8-14 12 5 19-17-10-15 9 4-17L10 26l18-2z"/><path d="M57 11 66 3m2 16 13-4M68 36l14 5"/></g>',"chalk-star"),Cb={undo:"M9 6 3 11l6 5M3 11h12a6 6 0 0 1 0 12h-4",clear:"M5 7h16M10 3h6M7 7l1 15h10l1-15M11 11v7m4-7v7",erase:"m3 14 11-11 8 8-11 11H9l-6-6zM9 9l8 7m-6 6h11",empty:"M3 4h19v16H3zM7 16h5",sound:"M3 10h5l6-6v17l-6-6H3ZM18 9q3 3 0 7m3-10q6 6 0 13",back:"M15 5 8 12l7 7M8 12h13",pen:"M4 21l2-6L18 3l4 4L10 19zM15 6l4 4"},Jc=i=>ns("-1 -1 28 28",`<path d="${Cb[i]}" stroke="currentColor" fill="none" stroke-width="2"/>`);var E0='<svg viewBox="0 0 32 32" fill="none" stroke="#3c5246" stroke-width="1.8" stroke-linejoin="round"><rect x="5" y="3" width="22" height="26" rx="4" fill="#8fd6b8"/><path d="M10 3v26M3 10h4M3 17h4M3 23h4" stroke-linecap="round"/><path fill="#ffde73" d="m18 8 2.2 4.4 4.7.7-3.5 3.3.9 5-4.3-2.3-4.3 2.3.9-5-3.5-3.3 4.7-.7Z"/></svg>',Rb=["\u5B88\u5247\u672C","\u8863\u6AC3","\u62BD\u89D2\u8272","\u5BB6\u9577"],Cf=i=>"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[i-1]+"\u5E74\u7D1A",Qc=i=>zn.find(e=>e.id===i),w0=i=>`<svg viewBox="0 0 150 112" aria-hidden="true">${h0[i]}</svg>`,qt=(i,e,t="",n=!1)=>`<button data-j="${i}" class="${t}" ${n?"disabled":""}>${e}</button>`,T0=(i,e)=>`<i class="switch ${i?"on":""}"></i>${e}`;function A0(i,e,t,n,r){let s=document.querySelector("#journal"),o=i.s,a=0,l="",c="",h=!1,u="",f=()=>kn.filter(x=>o.log[x].done===3),d=x=>i.due(x)?"\u56DE\u60F3":o.log[x].done===3?"\u518D\u7DF4\u7FD2":o.log[x].done||o.log[x].seen?"\u7E7C\u7E8C\u6559":"\u958B\u59CB\u6559";function g(){let x=i.recommend(),b=o.log[c];if(b){let M=Jt[c],T=i.due(c),E=M[5];return`<div class="story"><div>${qt("back","\u2039 \u6240\u6709\u4E3B\u984C","back")}<h2>${Qc(c).title}</h2></div>
     <h3>${M[2]}\u3000${b.done} / 3</h3>
     ${b.done?`<p class="note">${T&&!b.help?"\u8001\u5E2B\uFF0C\u6211\u60F3\u81EA\u5DF1\u8A66\u4E00\u6B21\u3002\u5148\u628A\u5B88\u5247\u84CB\u8D77\u4F86\u5427\uFF01":M[3]}</p>`:"<p>\u8001\u5E2B\uFF0C\u6559\u6211\u7B2C\u4E00\u500B\u65B9\u6CD5\u5427\uFF01\u6211\u6703\u5148\u8907\u8AA6\uFF0C\u518D\u8A66\u7D66\u4F60\u770B\u3002</p>"}
     ${T&&!b.help?qt("hint","\u7FFB\u958B\u5B88\u5247\uFF0C\u9019\u6B21\u4E0D\u8A08\u56DE\u60F3\u9EDE\u6578","back"):""}
     ${b.done===3&&!T?`<p>${b.review?"\u4E00\u9031\u5F8C\uFF0C\u56DE\u60F3\u984C\u4E5F\u5B8C\u6210\u4E86\uFF01":"\u518D\u904E "+i.wait(c)+" \u5929\uFF0C\u63DB\u4E00\u9053\u65B0\u984C\u76EE\u8003\u8003\u6211\u5427\u3002"}</p>`:""}
     ${!b.done&&E&&o.log[E].done!==3?qt("start-"+E,"\u60F3\u5148\u5F04\u61C2\u300C"+Qc(E).title+"\u300D","back"):""}
     ${qt("start-"+c,d(c)+"\u3000\u203A","solid")}
     ${b.done&&!T?`<h3>\u96E2\u958B\u87A2\u5E55\u8A66\u8A66\u770B</h3><p>${M[4]}</p>`:""}</div>`}return(x?`<div class="suggest"><div><small>${i.due(x)?"\u4E00\u9031\u5F8C\uFF0C\u9084\u8A18\u5F97\u55CE\uFF1F":"\u6211\u60F3\u5148\u5B78\u9019\u500B"}</small><h2>${Qc(x).title}</h2></div>${qt("start-"+x,d(x)+"\u3000\u203A","sun")}</div>`:'<div class="suggest"><h2>\u8B1D\u8B1D\u8001\u5E2B\uFF0C\u4E5D\u500B\u4E3B\u984C\u90FD\u5B78\u6703\u4E86\uFF01</h2></div>')+`<h3>\u6211\u7684\u5B88\u5247 <small>\u3000\u5B78\u6703 ${f().length} / ${kn.length}</small></h3>
     <div class="all-lessons">${kn.map((M,T)=>{let E=o.log[M],w={equiv:"\u628A\u4E00\u4EFD\u518D\u5E73\u5206",fraction:"\u5408\u8D77\u4F86\u6709\u5E7E\u4EFD",unlike:"\u5148\u8B93\u6BCF\u4EFD\u4E00\u6A23\u5927",place:"\u5341\u4F4D\u8207\u500B\u4F4D"}[M]||Jt[M][2],S=i.due(M)?"\u53EF\u4EE5\u56DE\u60F3":E.practice?"\u518D\u8A66\u4E00\u6B21":E.review?"\u56DE\u60F3\u5B8C\u6210":E.done===3?"\u5B78\u6703\u4E86":E.done?"\u7DF4\u7FD2\u4E2D":w;return`<button data-j="detail-${M}"><i class="sticker ${M}">${["10","\uFF0B","$","\xD7","\xBD","\xBC","\uFF1D","\u2153","\u2236"][T]}</i><div>${Qc(M).title}<small>${S}</small></div>
       <span class="jstars" aria-label="\u5B8C\u6210 ${E.done} \u984C">${[0,1,2].map(I=>`<i class="${I<E.done?"lit":""}">${Da}</i>`).join("")}</span><b>\u203A</b></button>`}).join("")}</div><p>\u6559\u6703\u4E00\u500B\u65B9\u6CD5\uFF0C\u518D\u8B93\u6211\u81EA\u5DF1\u8A66\u5169\u984C\uFF0C\u5C31\u80FD\u6536\u96C6\u4E09\u9846\u661F\u3002</p>`}function y(){let x=rr[l],b=x?x[1]-o.points:0;return`<h2>\u6211\u7684\u8863\u6AC3</h2><p>\u9EDE\u4E00\u4E0B\u8A66\u7A7F\uFF0C\u559C\u6B61\u518D\u63DB\u3002</p><div class="shop">${Object.entries(rr).map(([M,[T,E]])=>qt("peek-"+M,`${w0(M)}${T}<small>${o.wear[M]?"\u7A7F\u6234\u4E2D":o.owned[M]?"\u5DF2\u64C1\u6709":E+" \u9EDE"}</small>`,l===M?"picked":"")).join("")}</div>
    ${x?`<div class="tryOn"><b>${o.wear[l]?"\u8A66\u8457\u812B\u4E0B":"\u8A66\u7A7F"}${x[0]}</b>
    ${qt("buy",o.owned[l]?o.wear[l]?"\u812B\u4E0B":"\u7A7F\u4E0A":o.rewards?b>0?"\u9084\u5DEE "+b+" \u9EDE":"\u7528 "+x[1]+" \u9EDE\u514C\u63DB":"\u5546\u5E97\u4F11\u606F\u4E2D","solid",!o.owned[l]&&(b>0||!o.rewards))}</div>`:""}
    <p class="note">${o.rewards?"\u6559\u6703\u65B0\u65B9\u6CD5\u5F97 3 \u9EDE\u3002\u518D\u6559\u6703\u5169\u984C\uFF0C\u5404\u5F97 2 \u9EDE\u3002\u4E00\u9031\u5F8C\u4E0D\u770B\u5B88\u5247\u5B8C\u6210\u56DE\u60F3\uFF0C\u518D\u5F97 4 \u9EDE\u3002":"\u7DF4\u7FD2\u6A21\u5F0F\u4E2D\uFF0C\u5DF2\u7D93\u63DB\u5230\u7684\u7269\u54C1\u4ECD\u7136\u53EF\u4EE5\u7A7F\u6234\u3002"}</p>
    ${o.shelf.length?`<h3>\u9577\u5927\u7684\u7D00\u5FF5</h3><p>${o.shelf.map(Cf).join("\u3001")}\u7684\u978B\u5B50\u6536\u597D\u4E86\u3002\u958B\u5B78\u7A7F\u4E0A\u65B0\u978B\uFF0C\u559C\u6B61\u7684\u978B\u4E5F\u80FD\u518D\u7A7F\u3002</p>`:""}`}function m(){let x=o.picked?o.who:l,b=2-o.candidates.length;return`<div class="drawIntro">${w0("draw")}<div><h2>${o.picked?"\u6211\u7684\u5925\u4F34":"\u62BD\u4E00\u4F4D\u65B0\u540C\u5B78"}</h2><p>\u56DB\u7A2E\u500B\u6027\uFF0C\u6A5F\u6703\u4E00\u6A23\u3002\u63DB\u5925\u4F34\u6703\u7559\u8457\u5B88\u5247\u548C\u8863\u670D\u3002</p></div></div>
     <div class="students">${(o.picked?[o.who]:o.candidates).map(M=>{let[T,E,,w]=Rn[M];return qt("look-"+M,`<i style="background:${w}">${T.at(-1)}</i><div>${T}<small>${E}</small></div>`,x===M?"picked":"")}).join("")}</div>
     ${x?`<p class="note">${Rn[x][0]}\u8AAA\u300C${Rn[x][2]}\u300D</p>`:""}
     ${o.picked?`${qt("redraw",o.rewards?h?"\u78BA\u8A8D\u82B1 20 \u9EDE\u63DB\u5925\u4F34":"\u7528 20 \u9EDE\u91CD\u62BD":"\u5546\u5E97\u4F11\u606F\u4E2D","solid",!o.rewards||o.points<20)}
       ${h?qt("cancel","\u4FDD\u7559\u539F\u4F86\u7684\u5925\u4F34","back"):"<p>\u6703\u62BD\u5230\u53E6\u4E00\u4F4D\u5925\u4F34\uFF0C\u82B1\u8CBB\u7684\u9EDE\u6578\u4E0D\u6703\u9000\u56DE\u3002</p>"}`:(b?qt("draw","\u514D\u8CBB\u62BD\u4E00\u6B21\u3000\u9084\u6709 "+b+" \u6B21","solid"):"")+(x?qt("keep",h?"\u78BA\u5B9A\u7559\u4E0B"+Rn[x][0]+"\uFF0C\u7D50\u675F\u514D\u8CBB\u62BD\u9078":"\u9078\u64C7"+Rn[x][0],h?"solid":"soft"):"")+(h?qt("cancel","\u518D\u60F3\u60F3","back"):"<p>\u514D\u8CBB\u62BD\u5169\u6B21\uFF0C\u9078\u4E00\u4F4D\u7559\u4E0B\u3002\u4EE5\u5F8C\u53EF\u7528 20 \u9EDE\u91CD\u62BD\u3002</p>")}`}function p(){let x=i.week(),b=x.reduce((z,B)=>z+B.tries,0),M=x.filter(z=>z.tries).length,T=Math.max(1,...x.map(z=>z.tries)),E=kn.filter(z=>o.log[z].practice||o.log[z].done>0&&o.log[z].done<3),w=kn.filter(i.due),S=z=>z.map(B=>Jt[B][2]).join("\u3001")||"\u2014",I=E[0]||i.recommend()||"money";return`<h2>\u9019\u4E03\u5929\u7684\u5B78\u7FD2</h2><p>\u7DF4\u7FD2\u4E86 ${M} \u5929\uFF0C\u5171\u8A66\u4E86 ${b} \u6B21\u3002\u5B8C\u6210 ${x.reduce((z,B)=>z+B.new,0)} \u5F35\u65B0\u984C\u5361\u3002</p>
   <div class="week">${x.map(z=>`<div><b>${z.tries}</b><i style="height:${2+36*z.tries/T}px"></i>${z.date.slice(5).replace("-","/")}</div>`).join("")}</div>
   <div class="summary"><p>\u5B78\u6703\u4E86\u3000${S(f())}</p><p>\u7DF4\u7FD2\u4E2D\u3000${S(E)}</p><p>\u53EF\u56DE\u60F3\u3000${S(w)}</p></div>
   <p class="note">${Jt[I][4]}</p>
   <h3>\u5B69\u5B50\u7684\u5E74\u7D1A</h3><div class="grades">${[1,2,3,4,5,6].map(z=>qt("grade-"+z,Cf(z)[0],o.grade===z?"picked":"")).join("")}</div>
   ${qt("auto",T0(o.auto,"\u8DDF\u8457\u5B78\u5E74\u9577\u5927"),"toggle")}
   <p>\u4EE5\u53F0\u7063\u6642\u9593 8 \u6708 31 \u65E5\u5347\u7D1A\uFF0C2 \u6708 11 \u65E5\u9032\u5165\u4E0B\u5B78\u671F\u3002\u5347\u5230\u516D\u5E74\u7D1A\u70BA\u6B62\u3002\u5E74\u7D1A\u53EA\u8ABF\u6574\u89D2\u8272\u8EAB\u9AD8\u8207\u63A8\u85A6\u4E3B\u984C\u3002</p>
   ${qt("rewards",T0(o.rewards,"\u958B\u555F\u9EDE\u6578\u8207\u514C\u63DB"),"toggle")}
   <p>\u95DC\u9589\u5F8C\u53EA\u8A18\u9304\u5B78\u7FD2\uFF0C\u7DF4\u7FD2\u671F\u9593\u5B8C\u6210\u7684\u984C\u76EE\u4E0D\u88DC\u767C\u9EDE\u6578\u3002</p>
   <p>\u8A9E\u97F3\u4ECA\u5929\u9084\u6709 ${Math.floor(i.remaining()/60)} \u5206 ${i.remaining()%60} \u79D2\u3002\u6BCF\u5929\u6700\u591A 15 \u5206\u9418\uFF0C\u6253\u5B57\u548C\u64CD\u4F5C\u4E0D\u9650\u6642\u3002</p>
   <p>\u9032\u5EA6\u5B58\u65BC\u9019\u500B\u700F\u89BD\u5668\uFF0C\u6E05\u9664\u7DB2\u7AD9\u8CC7\u6599\u6703\u79FB\u9664\u7D00\u9304\u3002\u7DB2\u7AD9\u4E0D\u4FDD\u5B58\u9304\u97F3\u3001\u539F\u6587\u6216\u7C89\u7B46\u7B46\u8DE1\u3002</p>`}function v(x=!1){let b=x?0:s.querySelector(".leaves")?.scrollTop||0,M=a===2&&l?l:o.who,T=a===1&&l?{[l]:!o.wear[l]}:{},E=108+o.grade*6;s.innerHTML=`<div class="heightLine"></div><div class="profile"><div class="name">${Rn[M][0]}<small>${Rn[M][1]}</small></div>
    <div>${Cf(o.grade)}${i.term()===1?"\u4E0A":"\u4E0B"}\u5B78\u671F\u3000${E} cm</div>
    <div class="balance">${Da}${o.rewards?o.points+" \u9EDE":"\u7DF4\u7FD2\u6A21\u5F0F"}</div></div>
    <div class="notebook"><nav>${Rb.map((w,S)=>qt("nav-"+S,w,S===a?"active":"")).join("")}</nav>
    <article class="leaves">${i.saved?"":'<p role="alert">\u700F\u89BD\u5668\u7121\u6CD5\u5132\u5B58\uFF0C\u95DC\u9589\u5F8C\u9032\u5EA6\u53EF\u80FD\u6D88\u5931\u3002</p>'}
     <div aria-live="polite">${u?`<p class="notice">${u}</p>`:""}</div>
     ${[g,y,m,p][a]()}</article></div>`,s.querySelector(".leaves").scrollTop=b,e({who:M,...T})}function _(){h=!1,l="",c="",u=""}return s.onclick=x=>{let b=x.target.closest("[data-j]");if(!b||b.disabled)return;let[M,T]=b.dataset.j.split("-");r(),u="";let E=!1,w;if(M==="nav")_(),a=+T,a===2&&(l=o.candidates.at(-1)||""),E=!0;else if(M==="detail")c=T,E=!0;else if(M==="back")c="",E=!0;else if(M==="hint")i.hint(c);else if(M==="start"){let S=o.board?.pages?.[T],I=S?.stage==="result"&&S.passed===3&&o.log[T].done===3&&!o.log[T].practice;return t(T,i.due(T)?"recall":I?"reset":"continue")}else M==="peek"?l=l===T?"":T:M==="buy"&&i.toggle(l)?(u=o.wear[l]?"\u7A7F\u4E0A\u4E86"+rr[l][0]+"\uFF01":"\u6536\u56DE\u8863\u6AC3\u4E86\u3002",l="",w="smile",E=!0):M==="draw"&&i.draw()?(l=o.candidates.at(-1),h=!1,w="wave"):M==="look"?(l=T,h=!1):M==="keep"||M==="redraw"?h?(M==="keep"?i.choose(l):i.draw())&&(_(),w="wave",u="\u8001\u5E2B\u597D\uFF0C\u6211\u662F"+Rn[o.who][0]+"\uFF01"):h=!0:M==="cancel"?h=!1:M==="grade"?i.change("grade",+T):(M==="auto"||M==="rewards")&&i.change(M,!o[M]);v(E),w&&n(w)},{toBook(x){a=0,_(),c=x||""},enter(){a===2&&(l=o.candidates.at(-1)||""),v(!0)},exit(){_(),s.replaceChildren()}}}function C0(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d"),s=4389;t(r,()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);let o=new Qn(n);return o.colorSpace=pt,o.anisotropy=6,o}function Ib(i,e){let t=i.createRadialGradient(545,276,10,490,324,600);t.addColorStop(0,"#265e50"),t.addColorStop(.78,"#184c43"),t.addColorStop(1,"#0b3733"),i.fillStyle=t,i.fillRect(0,0,1024,704),i.lineCap="round",i.lineJoin="round";for(let h=0;h<96;h++){let u=512*e(),f=704*e();i.strokeStyle="rgba(203,232,207,.018)",i.lineWidth=4+47*e(),i.beginPath(),i.moveTo(u-60,f),i.quadraticCurveTo(u+288,f-104*e(),u+576,f+98*e()-32),i.stroke()}function n(h,u,f){i.strokeStyle=h;for(let d=0;d<4;d++)i.save(),i.translate(6*e()-3,5*e()-2.5),i.lineWidth=u*(.82+.18*e()),i.globalAlpha=d?.45:.82,i.beginPath(),f(),i.stroke(),i.restore()}function r(h){i.moveTo(...h[0]);for(let u=1;u<h.length;u++)i.lineTo(...h[u])}function s(h,u,f,d){n(d,12,()=>{let g=[];for(let y=0;y<=10;y++){let m=y*Math.PI/5-1.78,p=f*(y%2?.48:1);g.push([h+Math.cos(m)*p,u+Math.sin(m)*p])}r(g)})}let o="#ffd865",a="#fff8dc",l="#a0efe0",c="#ff997f";s(131,112,59,o),s(902,582,50,c),n(l,12,()=>{r([[827,132],[861,83]]),r([[870,169],[929,140]]),r([[78,533],[78,595]]),r([[46,565],[107,565]])}),n(c,14,()=>{r([[198,111],[250,81]]),r([[211,154],[274,154]])}),n(a,42,()=>{r([[84,309],[158,242],[148,456]]),r([[91,461],[210,456]])}),n(o,38,()=>{r([[263,349],[390,339]]),r([[325,284],[331,406]])}),n(a,42,()=>{i.moveTo(447,284),i.bezierCurveTo(479,192,638,206,580,312),i.quadraticCurveTo(561,350,448,454),i.lineTo(609,440)}),n(o,35,()=>{r([[669,307],[781,301]]),r([[669,381],[778,376]])}),n(a,41,()=>{i.moveTo(832,264),i.bezierCurveTo(879,183,1018,230,930,314),i.quadraticCurveTo(887,345,890,377),r([[887,450],[886,456]])}),n(l,15,()=>{i.moveTo(247,555),i.quadraticCurveTo(465,527,765,535),i.moveTo(396,584),i.quadraticCurveTo(526,565,693,572)});for(let h=0;h<28e3;h++){let u=.3+3.5*e();i.fillStyle=h%2?"rgba(9,46,40,.23)":"rgba(227,251,222,.078)",i.fillRect(1024*e(),704*e(),u,u*.62)}}function Pb(i,e){i.fillStyle="#efbe84",i.fillRect(0,0,512,128);for(let t=0;t<165;t++){let n=e()*135,r=e()*5;i.strokeStyle=t%2?"rgba(118,68,34,.078)":"rgba(255,235,196,.147)",i.lineWidth=.44+1.9*e(),i.beginPath(),i.moveTo(-2,n),i.bezierCurveTo(204,n-2-r,333,n+r-4,515,n+1),i.stroke()}}function R0(i){let e=new St;e.name="Little teacher\u2019s chalkboard",e.position.set(-.647,-.33553,.224),e.rotation.y=.85,i.add(e);let t=C0(512,128,Pb),n=(m,p={})=>new Nt({color:m,roughness:.86,...p}),r=n(16772558,{map:t}),s=n(15847353,{map:t}),o=n(9852720),a=n(15576137,{metalness:.32,roughness:.47}),l=n(3031360),c=n(16774617),h=n(16433991),u=(m,p,v,_,x,b,M)=>{let T=new st(p,v);return T.position.set(_,x,b),T.name=M,T.receiveShadow=!0,T.castShadow=!0,m.add(T),T},f=(m,p,v,_,x,b,M,T,E,w)=>u(m,new ni(x,b,M,3,T),E,p,v,_,w),d=(m,p,v,_,x,b,M,T)=>u(m,new ea(x,x,b,24),M,p,v,_,T);for(let m of[-1,1]){let p=m*.097;for(let _ of[!1,!0]){let x=_?-.035:.035,b=_?-.017:-.004,M=f(e,p,.137,(x+b)*.5,Math.hypot(.267,b-x),.013,.012,.0025,s,"Beech leg");M.rotation.order="XZY",M.rotation.z=Math.PI/2,M.rotation.x=Math.atan2(b-x,.267),f(e,p,.003,x,.0146,.006,.014,.0023,l,"Felt foot")}f(e,p,.052,0,.008,.005,.064,.0015,o,"Folding brace");let v=d(e,p+m*.007,.248,-.009,.0052,.004,a,"Hinge cap");v.rotation.z=Math.PI/2}f(e,0,.065,-.031,.194,.009,.007,.0018,s,"Crossbar");let g=new St;g.position.set(0,.183,.017),g.rotation.x=-.145,e.add(g),f(g,0,0,-.002,.216,.154,.009,.003,o,"Board back");let y=n(16777215,{map:C0(1024,704,Ib),roughness:.96});u(g,new an(.204,.14),y,0,0,.0028,"Chalk illustration");for(let m of[-1,1]){f(g,0,m*.076,.001,.228,.013,.017,.0035,r,"Rounded frame"),f(g,m*.107,0,.001,.14,.013,.016,.0025,r,"Side rail").rotation.z=Math.PI/2;for(let p of[-1,1]){let v=d(g,m*.106,p*.076,.0096,.0023,.0015,a,"Round brass fastener");v.rotation.x=Math.PI/2}}f(g,0,-.079,.018,.219,.006,.024,.002,r,"Chalk ledge"),f(g,0,-.075,.028,.218,.003,.003,.001,s,"Ledge lip");for(let m=0;m<2;m++){let p=d(g,m?-.034:-.074,-.073,.019,.0031,m?.025:.035,m?h:c,"Chalk stick");p.rotation.z=Math.PI/2,p.rotation.y=m?.21:-.055}return f(g,.067,-.073,.018,.041,.006,.016,.0015,l,"Eraser pad"),f(g,.067,-.067,.018,.042,.007,.017,.002,s,"Eraser handle"),{group:e,spot:[-.654,-.045,.218],radius:.108}}var Lb={money:"\u8981\u600E\u9EBC\u62FF\u9322\uFF1F\u5982\u679C\u8981\u63DB\u9322\uFF0C\u4E5F\u8ACB\u544A\u8A34\u6211\u8981\u63DB\u5E7E\u679A\u3002",candy:"\u6211\u8A72\u600E\u9EBC\u64FA\u7CD6\u679C\uFF1F\u8ACB\u544A\u8A34\u6211\u6BCF\u6392\u600E\u9EBC\u653E\u3002",pie:"\u8981\u600E\u9EBC\u5207\uFF1F\u8ACB\u8AAA\u8AAA\u6BCF\u500B\u4EBA\u8981\u62FF\u54EA\u4E00\u4EFD\u3002",place:"\u6211\u8981\u600E\u9EBC\u6578\u6574\u888B\u7684\uFF0C\u9084\u6709\u6563\u958B\u7684\uFF1F",add:"\u500B\u4F4D\u6578\u52A0\u8D77\u4F86\u4EE5\u5F8C\uFF0C\u4E0B\u4E00\u6B65\u600E\u9EBC\u505A\uFF1F",fraction:"\u4E0A\u9762\u548C\u4E0B\u9762\u7684\u6578\u5404\u8981\u600E\u9EBC\u505A\uFF1F",equiv:"\u5206\u5B50\u548C\u5206\u6BCD\u5404\u8981\u600E\u9EBC\u8B8A\uFF1F",unlike:"\u5206\u6BCD\u4E0D\u540C\uFF0C\u6211\u8981\u5148\u505A\u4EC0\u9EBC\uFF1F",ratio:"\u5169\u908A\u7684\u6578\u5404\u8981\u600E\u9EBC\u8B8A\uFF1F"};function eu({id:i,card:e}){return i==="pie"&&e.length>1?"\u8AB0\u62FF\u5F97\u6BD4\u8F03\u591A\uFF1F\u8AAA\u8AAA\u662F\u5E7E\u500B\u4EBA\u5206\u7684\u3002":Lb[i]||"\u6211\u7684\u624B\u8981\u5148\u505A\u4EC0\u9EBC\uFF1F"}function Db(i){let e="\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";return i.normalize("NFKC").replace(/[兩两]/g,"\u4E8C").replace(/○|〇/g,"\u96F6").replace(/塊錢/g,"\u5143").replace(/十位/g,"\u62FE\u4F4D").replace(/颗/g,"\u9846").replace(/[零一二三四五六七八九十]+/g,t=>{let n=/^([一二三四五六七八九]?)十([一二三四五六七八九]?)$/.exec(t);return n?String((n[1]?e.indexOf(n[1]):1)*10+(n[2]?e.indexOf(n[2]):0)):t==="\u96F6"?"\u96F6":t.length===1?String(e.indexOf(t)):t}).replace(/拾位/g,"\u5341\u4F4D").replace(/(\d)[\s,。!、;]+(?=\d)/g,"$1\u548C").replace(/[\s,。!、;]/g,"").replace(/[✕×xX*]/g,"\u4E58").replace(/[＋+]/g,"\u52A0").replace(/[－−-]/g,"\u6E1B")}var It=(...i)=>({actions:i}),Oi=i=>({message:i,actions:[]});function I0(i,e){let t=i==="exchange"?Math.floor(e/5):0;return It(i,...Array(t).fill("five"),...Array(e-5*t).fill("more"),"give")}function cr(i,e,t,n){return new RegExp("(?:^|[^0-9])"+e+t+n+"(?![0-9])").test(i)}function Ub(i,[e,t]){let n=/大(?:的|數|數字)?減小/.test(i)||cr(i,Math.floor(e/10),"\u6E1B",Math.floor(t/10))&&cr(i,t%10,"\u6E1B",e%10),r=/(換|拆|借|退)/.test(i);if(n&&r)return Oi("\u6211\u807D\u5230\u5169\u7A2E\u65B9\u6CD5\u3002\u5148\u6559\u6211\u5176\u4E2D\u4E00\u7A2E\u597D\u55CE\uFF1F");if(n)return It("difference");if(!r)return;let s=i.match(/(\d+)(?:枚|個|張)10(?:元|塊)?/);if(s&&+s[1]!=1)return;let o=i.match(/(?:換|拆|變成|當作|當)(?:成|開成|給我|作|出|來|了)?(\d+)(?:枚|個|塊|張|顆)(?:的)?1(?:元|塊|$)/)||i.match(/(?:換|拆|變成|當作|當)(?:成|開成|出)?(\d+)(?:枚|個|份|張)?$/);if(o){let a=Number(o[1]);return a>=1&&a<=15?I0("exchange",a):Oi("\u9ED1\u677F\u4E0A\u4E00\u6B21\u80FD\u653E 1 \u5230 15 \u679A\u4E00\u5143\u3002\u4F60\u60F3\u653E\u5E7E\u679A\uFF1F")}return/(?:借|退)(?:了|給我|走)?1(?:個|位|枚|元|塊)?$/.test(i)?It("borrow"):Oi("\u63DB\u5B8C\u6703\u62FF\u5230\u5E7E\u679A\u4E00\u5143\u9322\uFF1F\u8ACB\u628A\u6574\u500B\u63DB\u6CD5\u8AAA\u4E00\u6B21\u3002")}function Nb(i,[e,t]){let n=cr(i,e,"\u52A0",t)||cr(i,t,"\u52A0",e)||/(?:袋數|顆數).*(?:顆數|袋數).*(?:相加|加起來)/.test(i)||new RegExp("(?:^|[^0-9])(?:"+e+"\u548C"+t+"|"+t+"\u548C"+e+")(?:\u76F8\u52A0|\u52A0\u8D77\u4F86)").test(i),r=i.match(/(?:排成|擺成|共|擺|排|放)(\d+)排/);if(r&&+r[1]!==t&&!/(?:每|1)袋(?:糖)?(?:擺|排|放)(?:成)?1排/.test(i))return;let s=i.match(/(?:每1?|1)(?:排|袋|行|組)(?:有|放|擺|排|裝|是|要|要放|要擺|放上|擺上|裡有|放了)?(\d+)顆/)||i.match(/(\d+)顆(?:糖果|糖)?(?:擺|排|放)?1(?:排|袋|組)/)||i.match(/(?:排|袋|組)各(?:有|放|擺)?(\d+)顆/),o=i.match(/(\d+)顆(?:糖果|糖)?(?:放|擺|排|加)(\d+)次/),a=i.match(/\d+(?:加\d+){2,}/)?.[0].split("\u52A0");if(a&&!(a.length===t&&a.every(h=>h===a[0]))||o&&+o[2]!==t)return;let l=s?.[1]??o?.[1]??a?.[0],c=/(每|1)袋(?:糖果|糖)?(?:擺成|擺|放|排成|排|當|算)?1排/.test(i)||cr(i,e,"\u4E58",t)||cr(i,t,"\u4E58",e);if(!(n&&(c||l))){if(n)return It("add");if(l||c){let h=Number(l??e);return h>=1&&h<=6?I0("groups",h):Oi("\u9019\u4E00\u6392\u53EF\u4EE5\u653E 1 \u5230 6 \u9846\u3002\u8001\u5E2B\uFF0C\u4F60\u8981\u600E\u9EBC\u64FA\uFF1F")}}}function Fb(i,[e,t]){if(t){let s=i.match(/(\d+)(個)?人/);if(!s||![e,t].includes(+s[1]))return;let o=/(?:多|大)/.test(i),a=/(?:少|小)/.test(i);return o===a?void 0:It(+s[1]===e===o?"two":"four")}let n=i.match(/(?:對半切|對摺|對折)(\d+)次/);if(n&&2**Number(n[1])===e)return It("equal");let r=i.match(/(\d+)(?:個)?(?:等份|等分|份|片|塊|人)/);if(r&&Number(r[1])!==e)return Oi("\u6211\u9084\u4E0D\u78BA\u5B9A\u600E\u9EBC\u7167\u8457\u5207\u3002\u8ACB\u518D\u8AAA\u4E00\u6B21\u8981\u5207\u5E7E\u584A\u3001\u600E\u9EBC\u5207\u3002");if(/隨便切|隨意切|大小不同|不1樣大/.test(i))return It("cut");if(/平分|均分|等分|等份|平均|1樣大|1樣多|大小相同|同樣大/.test(i))return It("equal");if(/分|切/.test(i)&&r)return It("cut")}function Ob(i,{id:e,card:[t,n,r]}){if((e==="equiv"||e==="ratio")&&r){if(/不同的數|不1樣的數/.test(i))return;let a=i.matchAll(/(?:乘以?|加)(\d+)/g);if(Array.from(a).some(l=>Number(l[1])!==r))return}i=i.replace(/上面/g,"\u5206\u5B50").replace(/下面/g,"\u5206\u6BCD").replace(/分母不加/g,"\u5206\u6BCD\u4E0D\u52D5");let s=/(?:分子.*加.*分母.*加|分母.*加.*分子.*加|(?:分子[跟和與]?分母|分母[跟和與]?分子|上下).*(?:都|各|分別|1起).*加)/.test(i),o=/(?:分子[跟和與]?分母|分母[跟和與]?分子|上下|2邊|左右|2個數|果汁[和跟與]?水|水[和跟與]?果汁)/.test(i);if(e==="place"){if(/交換|對調|相反|個位(?:數)?放前/.test(i))return It("swap");if(/10個1(?:組|袋)|(?:每袋|1袋|1組|十位|整袋|1包|每包|1捆).*(?:當|算|有|乘|放|是|數|裝|換成)10(?!\d)|10個10個數/.test(i))return It("tens");if(cr(i,t,"\u52A0",n)||cr(i,n,"\u52A0",t)||/2個數(?:字)?相加|十位(?:數)?加個位|十位(?:數)?(?:跟|和)?個位(?:數)?(?:加|相加)|個位(?:數)?加十位|(?:直接|數字|袋數).*相加/.test(i))return It("sum")}if(e==="add"){if(/先後寫|接著寫|接在|拼起來|接起來|連起來|放在1起寫|並排|直接寫/.test(i))return It("concat");if(/滿10進1|進位|個位.*進1|10個1(?:換成|變成)1個10/.test(i))return It("carry")}if(e==="fraction"||e==="unlike"){if(s)return/通分|分母不動|分母不變/.test(i)?void 0:It("both");if(e==="fraction"&&/分母(?:保持)?(?:不變|照寫|不動)|只加分子|分子(?:相加|加起來|加分子)/.test(i))return It("same");if(e==="unlike"&&/通分|(?:變成|換成|改成|找)(?:相同|同|1樣的)(?:的)?分母|公分母/.test(i))return It("common")}if(e==="equiv"){if(/(?:只|單獨)(?:乘|改|動)分母|分子不變.*分母乘|分母乘.*分子不變/.test(i))return It("bottom");if(o&&/乘/.test(i)&&!/加/.test(i))return It("scale")}if(e==="ratio"&&o){if(/乘/.test(i)&&!/加/.test(i))return It("multiply");if(/加/.test(i)&&!/乘/.test(i))return It("plus")}}function Bb(i,e){let t=Db(String(e??"").trim().slice(0,160));return t?/傷心|難過|想哭|害怕|被欺負/.test(t)?Oi("\u53EF\u4EE5\u5148\u4F11\u606F\u4E00\u4E0B\uFF0C\u8DDF\u8EAB\u908A\u4FE1\u4EFB\u7684\u5927\u4EBA\u8AAA\u8AAA\u3002"):/答案|告訴我|幫我算|怎麼算|有幾|多少|怎麼做|不知道|不要|不能|不可以|不是|不用|不需|不想|不進|不換|別用|或者|還是|嗎|[?？]/.test(t)?Oi("\u8001\u5E2B\uFF0C\u6211\u60F3\u5148\u807D\u4F60\u7684\u505A\u6CD5\u3002"+eu(i)):(i.id==="money"?Ub(t,i.card):i.id==="candy"?Nb(t,i.card):i.id==="pie"?Fb(t,i.card):Ob(t,i))||Oi("\u9019\u4E00\u6B65\u6211\u9084\u4E0D\u61C2\u3002"+eu(i)):Oi(eu(i))}var kb='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/></svg>';function P0({read:i,send:e,budget:t,charge:n}){let r=document.createElement("dialog");r.id="teach-input",r.lang="zh-Hant",r.setAttribute("aria-labelledby","say-title"),r.innerHTML=`<form autocomplete="off">
   <div class="say-head"><h2 id="say-title">\u63DB\u4F60\u8AAA\u8AAA\u770B</h2>
    <button type="button" aria-label="\u95DC\u9589\u8AAA\u8AAA\u770B" class="say-close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
   </div>
   <p class="say-question"></p>
   <label for="say-method">\u8001\u5E2B\uFF0C\u8981\u6211\u600E\u9EBC\u505A\uFF1F</label>
   <textarea id="say-method" maxlength="160" rows="3" placeholder="\u628A\u4F60\u7684\u505A\u6CD5\u5BEB\u5728\u9019\u88E1\u2026" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
   <p role="status" class="say-hint"></p>
   <div class="say-actions"><button type="button" class="say-mic" aria-pressed="false">${kb}<span>\u958B\u53E3\u8AAA</span></button>
   <button type="submit" class="say-send">\u8ACB\u4ED6\u8907\u8AA6</button></div>
   <p class="say-notice"></p>
 </form>`,document.body.append(r);let s=b=>r.querySelector(b),o=s("textarea"),a=s(".say-mic"),l=s(".say-send"),c=s(".say-notice"),h=s(".say-hint"),u=window.SpeechRecognition||window.webkitSpeechRecognition,f=null,d=null,g=()=>Math.max(0,Math.min(900,Math.floor(Number(t())||0)));function y(){let b=g(),M=Math.floor(b/60)+" \u5206 "+b%60+" \u79D2";a.hidden=!u,a.disabled=!b&&!f,a.setAttribute("aria-pressed",String(!!f)),s(".say-mic span").textContent=f?"\u505C\u6B62":"\u958B\u53E3\u8AAA",l.disabled=o.readOnly=!!f,c.textContent=u?b?"\u4ECA\u5929\u9084\u80FD\u8AAA "+M+"\u3002\u8A9E\u97F3\u53EF\u80FD\u4EA4\u7D66\u700F\u89BD\u5668\u7684\u670D\u52D9\u5546\u8FA8\u8B58\u3002\u9019\u88E1\u4E0D\u4FDD\u7559\u9304\u97F3\u548C\u6587\u5B57\u3002":"\u4ECA\u5929\u7684\u8A9E\u97F3\u6642\u9593\u7528\u5B8C\u4E86\uFF0C\u6253\u5B57\u6216\u7528\u9ED1\u677F\u90FD\u53EF\u4EE5\u7E7C\u7E8C\u6559\u3002":"\u9019\u88E1\u53EF\u4EE5\u6253\u5B57\uFF0C\u4E5F\u53EF\u4EE5\u7528\u9375\u76E4\u7684\u8A9E\u97F3\u8F38\u5165\u3002"}function m(b,M,T=!0){if(!(!b||b!==f)){if(f=null,clearTimeout(b.timer),clearTimeout(b.stopTimer),T)try{b.recognition.abort()}catch{}b.since!=null&&n(Math.min(b.limit,Math.max(1,Math.ceil((performance.now()-b.since)/1e3)))),M&&(h.textContent=M),y()}}function p(){if(f){let M=f;if(M.stopTimer)return;if(M.since==null){m(M,"\u8A9E\u97F3\u5DF2\u53D6\u6D88\uFF0C\u53EF\u4EE5\u6253\u5B57\u6559\u6211\u3002");return}M.stopTimer=setTimeout(()=>m(M,"\u770B\u770B\u6709\u6C92\u6709\u807D\u932F\uFF0C\u518D\u8ACB\u6211\u8907\u8AA6\u3002"),1200);try{M.recognition.stop()}catch{m(M,"\u53EF\u4EE5\u6253\u5B57\u544A\u8A34\u6211\u3002");return}return}let b=Math.min(30,g());if(!(!u||!b||!r.open))try{let M=new u,T=f={recognition:M,limit:b,since:null,heard:!1};T.timer=setTimeout(()=>m(T,"\u9019\u6B21\u9023\u4E0D\u4E0A\u9EA5\u514B\u98A8\uFF0C\u53EF\u4EE5\u6253\u5B57\u6559\u6211\u3002"),2e4),y(),h.textContent="\u6B63\u5728\u6E96\u5099\u9EA5\u514B\u98A8\u2026",M.lang="zh-TW",M.continuous=!1,M.interimResults=!0,M.maxAlternatives=1,M.onstart=()=>{f!==T||T.since!=null||(clearTimeout(T.timer),T.since=performance.now(),h.textContent="\u6211\u5728\u807D\uFF0C\u8AAA\u4E00\u53E5\u4F60\u7684\u505A\u6CD5\u3002",T.timer=setTimeout(()=>m(T,"\u9019\u6B21\u5148\u807D\u5230\u9019\u88E1\u3002\u4F60\u53EF\u4EE5\u6539\u4E00\u4E0B\u6587\u5B57\u3002"),1e3*b))},M.onresult=E=>{if(f!==T)return;let w=Array.from(E.results,S=>S[0]?.transcript||"").join("").trim().slice(0,160);w&&(T.heard=!0,o.value=w)},M.onend=()=>m(T,T.heard?"\u770B\u770B\u6709\u6C92\u6709\u807D\u932F\uFF0C\u518D\u8ACB\u6211\u8907\u8AA6\u3002":"\u6211\u6C92\u807D\u6E05\u695A\uFF0C\u53EF\u4EE5\u6253\u5B57\u544A\u8A34\u6211\u3002",!1),M.onerror=()=>m(T,"\u9019\u6B21\u6C92\u807D\u6E05\u695A\u3002\u53EF\u4EE5\u518D\u8A66\u4E00\u6B21\uFF0C\u6216\u6253\u5B57\u6559\u6211\u3002"),M.start()}catch{let M="\u9019\u53F0\u88DD\u7F6E\u66AB\u6642\u4E0D\u80FD\u807D\u3002\u53EF\u4EE5\u6253\u5B57\u6559\u6211\u3002";f?m(f,M):h.textContent=M}}function v(){m(f),o.value="",d=null,h.textContent=""}function _(){v(),r.open&&r.close()}function x(){let b=i();b.stage!=="ask"||r.open||(d=b,o.value="",s(".say-question").textContent=b.caption,h.textContent=eu(b),y(),r.showModal())}return s("form").onsubmit=b=>{if(b.preventDefault(),f||!d)return;let M=i();if(M.id!==d.id||M.caption!==d.caption||M.stage!=="ask"){_();return}let{actions:T,message:E}=Bb(d,o.value);if(!T.length){h.textContent=E;return}_();for(let w of T)e(w)},s(".say-close").onclick=_,a.onclick=p,r.oncancel=()=>v(),r.onclose=()=>{r.open||v()},r.onkeydown=b=>b.stopPropagation(),document.addEventListener("visibilitychange",()=>{document.hidden&&m(f,"\u6211\u5148\u505C\u4E0B\u4F86\u4E86\u3002")}),window.addEventListener("pagehide",_),{open:x,close:_}}var L0={white:"#fffef1",yellow:"#ffe679",pink:"#ffabc2"},tu=(i,e,t)=>Math.max(e,Math.min(t,i));function zb(i){let e=document.createElement("canvas");e.width=e.height=32;let t=e.getContext("2d"),n=197,r=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle=i;for(let s=0;s<32;s++)for(let o=0;o<32;o++){let a=Math.hypot(o-15.5,s-15.5)/8,l=tu((1.17-a)*3.1,0,1),c=a<1.95&&r()<.067?.22:0;t.globalAlpha=l*(.1+.66*r())+c,t.fillRect(o,s,1,1)}return e}function nu(i){let e=i.getContext("2d"),t=new Map,n=[],r=null,s=null,o=null,a=1,l=()=>i.dispatchEvent(new CustomEvent("chalkchange",{detail:{canUndo:n.length>0}}));function c(m,p,v,_){let x=a*m.size*_;if(m.tool==="eraser"){e.beginPath(),e.arc(p,v,x/2,0,Math.PI*2),e.fill();return}let b=()=>(m.seed=m.seed*16807%2147483647)/2147483647-.5,M=x*(2+.21*b());e.drawImage(t.get(m.tool),p-M/2+.16*x*b(),v-M/2+.16*x*b(),M,M)}function h(m,p){let v=m.points,_=v[p]*i.width,x=v[p+1]*i.height,b=v[p+2];if(!p){e.globalCompositeOperation=m.tool==="eraser"?"destination-out":"source-over",m.seed=1697,m.next=0,c(m,_,x,b),c(m,_,x,b);return}let M=v[p-3]*i.width,T=v[p-2]*i.height,E=v[p-1],w=Math.hypot(_-M,x-T),S=Math.max(.6,a*m.size*.19);for(;m.next<w;m.next+=S){let I=m.next/w;c(m,M+(_-M)*I,T+(x-T)*I,E+(b-E)*I)}m.next-=w}function u(){e.clearRect(0,0,i.width,i.height);for(let m of n)for(let p=0;p<m.points.length;p+=3)h(m,p)}function f(){let m=i.clientWidth,p=i.clientHeight;if(!m||!p)return;let v=Math.min(window.devicePixelRatio||1,2.5,Math.sqrt(32e5/(m*p)),4096/Math.max(m,p)),_=Math.max(1,Math.round(m*v)),x=Math.max(1,Math.round(p*v));a=Math.min(_,x),!(i.width===_&&i.height===x)&&(i.width=_,i.height=x,u())}function d(m,p){if(!p.width||!p.height)return;let v=(m.clientX-p.left)/p.width,_=(m.clientY-p.top)/p.height,x=s.points,b=x.length;if(b&&Math.hypot((v-x[b-3])*i.width,(_-x[b-2])*i.height)<.5)return;let M=m.pointerType==="pen"&&r!=="eraser"?.61+.66*Math.sqrt(tu(m.pressure,0,1)):1;x.push(v,_,M),h(s,b)}function g(m){if(!s||m&&m.pointerId!==o)return;m?.type==="pointerup"&&d(m,i.getBoundingClientRect());let p=o;s=o=null,i.hasPointerCapture(p)&&i.releasePointerCapture(p),m?.type==="pointercancel"&&(n.pop(),u()),l()}function y(m){g(),r=m==="eraser"||Object.hasOwn(L0,m)?m:null,i.style.pointerEvents=r?"auto":"none",i.style.touchAction=r?"none":"auto",i.style.cursor=r?"crosshair":"",r&&r!=="eraser"&&!t.has(r)&&t.set(r,zb(L0[r]))}i.addEventListener("pointerdown",m=>{if(!r||s||m.button!==0||r==="eraser"&&!n.length)return;m.preventDefault(),m.stopPropagation(),f();let p=Math.min(i.clientWidth,i.clientHeight);if(!p)return;i.setPointerCapture(m.pointerId),o=m.pointerId;let v=r==="eraser"?tu(p*.08,26,50):tu(p*.008,3.3,5.4);s={tool:r,points:[],size:v/p},n.push(s),d(m,i.getBoundingClientRect())}),i.addEventListener("pointermove",m=>{if(!s||m.pointerId!==o)return;let p=i.getBoundingClientRect(),v=m.getCoalescedEvents?.();if(v?.length)for(let _ of v)d(_,p);d(m,p)});for(let m of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(m,g);return typeof ResizeObserver<"u"&&new ResizeObserver(f).observe(i),window.addEventListener("resize",f),y(null),f(),{setTool:y,resize:f,get count(){return n.length},get canUndo(){return n.length>0},undo(){g(),n.pop()&&(u(),l())},clear(){g(),n.length=0,u(),l()}}}var yt=i=>document.querySelector(i),Gt=(i,e,t="",n=!1)=>`<button data-do="${i}" class="card-action ${t}" ${n?"disabled":""}>${e}</button>`,ur=(i,e,t=!1)=>Gt(i,e,"do-it",t),ao=()=>Gt("edit","\u6539\u6559\u6CD5"),Na=(i,e="\u5143")=>`<strong>${i}</strong> ${e}`,Hn=(i,e,t="")=>`<div class="measure ${t}"><span>${i}</span><b>${e}</b></div>`,lo=(i,e,t="")=>`<div class="match-up">${i}<em>${t}</em>${e}</div>`,iu=i=>oo(Array(i).fill(1/i),0);function Ua(i){let[e,t]=i.card,n=i.id;return n==="money"?M0(e+" \u2212 "+t+" = ?")+jc(Math.floor(e/10),e%10,i.stage==="ask"):n==="candy"?Af(e,t):i.index===2?lo(Hn("2 \u4EBA\u5206",iu(2)),Hn("4 \u4EBA\u5206",iu(4)),"?"):oo([1])}function Hb(i){let{result:e,card:[t,n],rule:r}=i,s=e.ok?"=":"\u2260";if(i.id==="money")return!e.enough&&r.kind==="exchange"?jc(e.tens,e.ones)+lo(Hn("\u73FE\u5728\u6709",Na(e.ones,"\u679A\u4E00\u5143")),Hn("\u8981\u4ED8\u51FA",Na(e.costOnes,"\u679A\u4E00\u5143")),"&lt;"):(r.kind==="difference"?`<div class="column-rule"><span>\u5341\u4F4D\u3000${Math.floor(t/10)} \u2212 ${Math.floor(n/10)} = ${Math.floor(e.rest/10)}</span><span>\u500B\u4F4D\u3000${n%10} \u2212 ${t%10} = ${e.rest%10}</span></div>`:`<div class="remaining">\u5269\u4E0B ${lr(10)} \xD7 ${e.tens-e.costTens}\u3000${lr(1)} \xD7 ${e.ones-e.costOnes}</div>`)+lo(Hn("\u539F\u4F86\u7684\u9322",Na(t)),Hn("\u82B1\u6389\u7684\u9322 \uFF0B \u5269\u4E0B\u7684\u9322",`${n} + ${e.rest} = ${Na(e.total)}`,"check-sum"),s);if(i.id==="candy"){let o=r.perBag??t,a=r.kind==="add"?t+" + "+n+" = "+e.total:Array(n).fill(o).join(" + ")+" = "+e.total,l=r.kind==="add"?t:o,c=Math.max(n,Math.ceil(e.total/l));return`<div class="report">${a}</div>`+lo(Hn("\u888B\u5B50\u88E1\u7684 "+e.actual+" \u9846",Ef(e.actual,t,c)),Hn("\u6211\u64FA\u7684 "+e.total+" \u9846",Ef(e.total,l,c)),s)}return i.index===2?lo(Hn("2 \u4EBA\u5206"+(e.pick===2?" \xB7 \u4F60\u9078\u7684":""),iu(2)),Hn("4 \u4EBA\u5206"+(e.pick===4?" \xB7 \u4F60\u9078\u7684":""),iu(4)),">"):lo(Hn("\u6211\u62FF\u7684",oo(e.parts,0)),Hn("\u53E6\u4E00\u500B\u4EBA\u62FF\u7684",oo(e.parts,1)),s)}function Vb(i){let{stage:e,id:t,index:n,count:r,rule:s,result:o,card:[a,l]}=i,c=(g,y,m,p="",v="think")=>({text:g,work:y,actions:m,prompt:p,act:v}),h=()=>o.ok?n<2?ao()+ur("next","\u63DB\u4E00\u984C\u8A66\u8A66"):Gt("reset","\u91CD\u65B0\u6559")+ur("achievement","\u770B\u6210\u9577\u7D00\u9304"):ur("edit","\u518D\u6559\u4E00\u6B21");if(i.chosen>=3){let{art:g,line:y,buttons:m,prompt:p}=x0(i),v=e==="ask"?m.map(([_,x])=>Gt(_,x)).join(""):e==="repeat"?ao()+ur("try","\u7167\u8457\u505A"):h();return c(y,g,v,p,e==="result"&&o.ok?"smile":"think")}if(e==="ask")return t==="money"?c("\u8001\u5E2B\uFF0C\u5148\u6559\u6211\u600E\u9EBC\u62FF\u9322\u5427\uFF01",Ua(i),Gt("borrow","\u501F 1 \u500B")+Gt("exchange","\u63DB\u96F6\u9322")+Gt("difference","\u5927\u6578\u6E1B\u5C0F\u6578"),"\u4F60\u6703\u600E\u9EBC\u6559\u6211\uFF1F"):t==="candy"?c("\u8001\u5E2B\uFF0C\u9019\u4E9B\u7CD6\u8981\u600E\u9EBC\u64FA\uFF0C\u624D\u77E5\u9053\u4E00\u5171\u6709\u5E7E\u9846\uFF1F",Ua(i),Gt("groups","\u6BCF\u888B\u64FA\u4E00\u6392")+Gt("add","\u628A "+a+" \u548C "+l+" \u76F8\u52A0"),"\u9078\u4E00\u500B\u52D5\u4F5C\u6559\u6211"):n===2?c("\u6211\u628A\u5169\u5F35\u9905\u90FD\u5E73\u5206\u4E86\u3002\u54EA\u4E00\u584A\u6BD4\u8F03\u5927\u5462\uFF1F",Ua(i),Gt("two","2 \u4EBA\u5206\u7684")+Gt("four","4 \u4EBA\u5206\u7684"),"\u6BCF\u500B\u4EBA\u90FD\u62FF\u4E00\u584A"):c("\u8001\u5E2B\uFF0C\u6211\u8A72\u600E\u9EBC\u5207\uFF0C\u5927\u5BB6\u624D\u6703\u5206\u5F97\u4E00\u6A23\u591A\uFF1F",Ua(i),Gt("cut","\u5207\u6210 "+a+" \u584A")+Gt("equal","\u5207\u6210 "+a+" \u584A\u4E00\u6A23\u5927"),"\u6BCF\u500B\u4EBA\u90FD\u62FF\u4E00\u584A");if(e==="line"){let g='<div class="count-pad">'+Gt("less","\u5C11\u4E00\u9846","",!r)+Gt("more","\u591A\u4E00\u9846","",r===6)+"</div>",y='<div class="line-demo">'+Af(a,1)+'<div class="candy-row">'+(Array.from({length:r},(m,p)=>La(p)).join("")||"<span>\u5728\u9019\u88E1\u64FA\u4E00\u6392</span>")+"</div></div>";return c("\u8001\u5E2B\uFF0C\u4F60\u5148\u64FA\u4E00\u6392\u8B93\u6211\u770B\uFF0C\u5269\u4E0B\u7684\u6211\u8DDF\u8457\u64FA\u3002",y+g,ao()+ur("give","\u6BCF\u6392\u9019\u6A23\u64FA",!r),"","idle")}if(e==="build"){let g=`<div class="exchange">${lr(10)}<span>\u63DB\u6210</span>${lr(1)} <span>\xD7</span><b>${r}</b></div>`,y=`<div class="count-pad">${Gt("less","\u22121","",r===0)}${Gt("more","\uFF0B1","",r===15)}${Gt("five","\uFF0B5","",r>10)}</div>`;return c("\u4E00\u679A\u5341\u5143\uFF0C\u53EF\u4EE5\u63DB\u5E7E\u679A\u4E00\u5143\uFF1F\u8ACB\u4F60\u64FA\u7D66\u6211\u770B\u3002",g+`<div class="laid-coins">${Array.from({length:r},(m,p)=>lr(1,p)).join("")||"<span>\u5728\u9019\u88E1\u64FA\u4E00\u5143</span>"}</div>`+y,ao()+ur("give","\u9019\u6A23\u63DB",!r),"","idle")}if(e==="repeat"){let g=n&&s.kind!=="compare"?"\u63DB\u4E00\u984C\uFF0C\u6211\u9084\u662F\u9019\u6A23\u505A\u55CE\uFF1F":"\u8001\u5E2B\uFF0C\u6211\u9019\u6A23\u505A\u55CE\uFF1F";return c(g,Ua(i),ao()+ur("try","\u7167\u8457\u505A"),i.review,"idle")}if(e==="pay")return c("\u6211\u63DB\u597D\u4E86\u3002\u73FE\u5728\u53EF\u4EE5\u4ED8\u9322\u4E86\u55CE\uFF1F",`<div class="report">\u63DB\u597D\u5F8C\u6709 ${Na(o.tens*10+o.ones)}</div>`+jc(o.tens,o.ones),ao()+ur("pay","\u4ED8 "+l+" \u5143"),i.review,"idle");let u=t==="money"?o.rest===null?"\u6211\u9019\u88E1\u53EA\u6709 "+o.ones+" \u679A\u4E00\u5143\uFF0C\u62FF\u4E0D\u51FA "+o.costOnes+" \u679A\u3002":"\u6211\u7167\u8457\u505A\uFF0C\u5269\u4E0B "+o.rest+" \u5143\u3002":t==="candy"?"\u6211\u64FA\u4E86 "+o.total+" \u9846\u7CD6\u3002":n===2?"\u6211\u628A\u5169\u584A\u9905\u653E\u5728\u4E00\u8D77\u6BD4\u3002":"\u6211\u62FF\u4E00\u584A\uFF0C\u53E6\u4E00\u500B\u4EBA\u4E5F\u62FF\u4E00\u584A\u3002",f=h(),d=n===2&&o.ok?"\u6559\u5B8C\u4E09\u984C\u4E86\uFF01":t==="pie"&&n===2?"\u6BD4\u6BD4\u770B\uFF0C\u8AB0\u62FF\u5F97\u591A\uFF1F":t==="money"?"\u5169\u908A\u7684\u9322\u4E00\u6A23\u591A\u55CE\uFF1F":t==="pie"?"\u5169\u584A\u4E00\u6A23\u5927\u55CE\uFF1F":"\u5169\u908A\u4E00\u6A23\u591A\u55CE\uFF1F";return c(u,Hb(i),f,d,o.ok?"smile":"think")}function Gb(i){let e=i.getContext("2d"),t=i.width=1088,n=i.height=738,r=17,s=()=>(r=r*16807%2147483647)/2147483647,o=e.createImageData(t,n);for(let a=0;a<t*n;a++){let l=a*4,c=s()>.4?250:18;o.data[l]=c,o.data[l+1]=c,o.data[l+2]=c,o.data[l+3]=s()**2*19}e.putImageData(o,0,0);for(let a=0;a<620;a++){let l=s()*n,c=s()*t;e.strokeStyle="rgba(244,255,228,"+s()*.017+")",e.lineWidth=s()*27,e.lineCap="round",e.beginPath(),e.moveTo(c,l),e.quadraticCurveTo(c+42,l-21,c+s()*190,l-26+s()*36),e.stroke()}}function D0(i,e,t,n){let r=v0(t.s.board),s=yt("#lesson"),o=yt("#examples"),a=yt("#pupilLine"),l=nu(yt("#writing")),c=nu(yt("#freeWriting")),h=!1,u,f=!1,d=null,g=null,y=null,m=yt("#tallies"),p=nu(yt("#tallies canvas")),v=()=>f?c:l;function _(){let C=r.read().stage==="build",R=C?15:6,D=p.count;yt(".tally-count").textContent=D>R?"\u6700\u591A\u756B "+R+" \u500B\uFF0C\u5148\u5FA9\u539F\u4E00\u7B46\u5427\u3002":C?"\u6211\u770B\u5230 "+D+" \u679A\u4E00\u5143":"\u6211\u770B\u5230\u4E00\u6392 "+D+" \u9846\u7CD6",yt("[data-do=done-tally]").disabled=!D||D>R,yt("[data-do=undo-tally]").disabled=!D}m.addEventListener("chalkchange",_,!0);function x(C){if(p.setTool(null),m.hidden=!C,s.classList.toggle("counting",C),C){let R=r.read().stage==="build";S(null),p.clear(),yt("#tallies b").textContent=R?"\u4E00\u679A\u5341\u5143\u63DB\u5E7E\u679A\u4E00\u5143\uFF1F":"\u4E00\u6392\u8981\u64FA\u5E7E\u9846\u7CD6\uFF1F",N(R?"\u4E00\u7B46\u7576\u4E00\u679A\u4E00\u5143\uFF0C\u756B\u7D66\u6211\u770B\u3002":"\u4E00\u7B46\u7576\u4E00\u9846\u7CD6\uFF0C\u756B\u51FA\u4E00\u6392\u7D66\u6211\u770B\u3002","idle"),p.setTool("yellow"),p.resize()}}Gb(yt("#slateDust"));let b=C=>[...s.querySelectorAll(C)],M=P0({read:r.read,send:U,budget:t.remaining,charge:t.charge}),T='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/></svg>',E=[["white","\u767D\u7C89\u7B46"],["yellow","\u9EC3\u7C89\u7B46"],["pink","\u7C89\u7D05\u7C89\u7B46"],["erase","\u677F\u64E6"],["undo","\u5FA9\u539F"],["clear","\u64E6\u4E7E\u6DE8"]];yt("#chalks").innerHTML=E.map(([C,R],D)=>`<button title="${R}" aria-label="${R}" data-chalk="${C}">${D<3?`<i class="${C}"></i>`:Jc(C)}</button>`).join("")+'<button id="plain" data-chalk="empty">'+Jc("empty")+"<span>\u7A7A\u767D\u677F</span></button>";function w(){b("[data-chalk]").forEach(C=>{let R=C.dataset.chalk;["clear","undo"].includes(R)?C.disabled=!v().canUndo:C.setAttribute("aria-pressed",String(R==="empty"?f:R===d))}),s.dataset.plain=String(f),yt("#plain span").textContent=f?"\u56DE\u984C\u76EE":"\u7A7A\u767D\u677F",yt("#endChalk").hidden=!d||f,yt("#endChalk").textContent="\u756B\u597D\u4E86",yt("#lesson").classList.toggle("writing",!!d)}function S(C){c.setTool(null),l.setTool(null),d=C,v().setTool(d==="erase"?"eraser":d),w()}function I(){y&&(window.speechSynthesis?.cancel(),y=null)}function z(){let C=window.speechSynthesis?.getVoices?.().filter(R=>R.localService&&/^zh[-_]/i.test(R.lang))||[];g=C.find(R=>/TW|Hant/i.test(R.lang))||C.find(R=>/CN|Hans/i.test(R.lang)),yt("#hear").hidden=!g}function B(){if(!g)return;I();let C=(f?"":r.read().caption+" ")+a.textContent;y=new SpeechSynthesisUtterance(C),y.voice=g,y.lang=g.lang,y.rate=.86,y.pitch=1.1,window.speechSynthesis.speak(y)}yt("#hear").innerHTML=Jc("sound"),yt("#hear").onclick=B,window.speechSynthesis?.addEventListener?.("voiceschanged",z);function N(C,R){a.textContent=C,h&&R&&i(R)}function P(C=!0,R=null){clearTimeout(u),I();let D=r.read(),V=Vb(D),H=zn[D.chosen],$=D.stage==="ask",G=["build","line"].includes(D.stage);if(yt("#subjects").innerHTML='<button aria-pressed="true" data-do="book">'+(b0[D.id]||"")+H.title+" \u25BE</button>"+($?'<button data-do="say">'+T+"\u8AAA\u8AAA\u770B</button>":G?'<button data-do="tally">\u756B\u7D66\u6211\u770B</button>':'<button data-do="book">\u9078\u8AB2</button>'),yt("#boardTitle").textContent=D.caption,yt("#progressStars").innerHTML=D.recall?"<b>\u56DE\u60F3\u984C</b>":[0,1,2].map(Q=>`<span class="${Q<D.passed?"earned":Q===D.index?"current":""}">${Da}</span>`).join("")+`<b>${D.index+1} / 3</b>`,yt("#progressStars").setAttribute("aria-label",D.recall?"\u56DE\u60F3\u984C":"\u7B2C "+(D.index+1)+" \u984C\uFF0C\u5171 3 \u984C\uFF0C\u5DF2\u6559\u5B8C "+D.passed+" \u984C"),D.stage==="ask"&&D.recall&&(V.text="\u8001\u5E2B\uFF0C\u904E\u4E86\u4E00\u9031\uFF0C\u9019\u984C\u53EF\u4EE5\u518D\u6559\u6211\u4E00\u6B21\u55CE\uFF1F"),D.stage==="result"&&D.result.ok&&(V.prompt=(D.recall?"\u6211\u53C8\u60F3\u8D77\u4F86\u4E86\uFF01":D.index===2?"\u6211\u5B78\u6703\u4E86"+Jt[D.id][2]+"\uFF01":D.index===1?"\u63DB\u4E00\u984C\uFF0C\u6211\u4E5F\u6703\u4E86\uFF01":"\u6211\u5B78\u5230"+Jt[D.id][2]+"\u7684\u65B9\u6CD5\u4E86\uFF01")+(R?.delta?"\u3000\uFF0B"+R.delta+" \u9EDE":"")),o.className=D.id+" "+D.stage,o.innerHTML=V.work,yt("#boardCaption").textContent=V.prompt,yt("#boardCaption").className=D.stage==="repeat"?"rule-note":"",yt("#instruction").innerHTML=V.actions,w(),f){N("\u8001\u5E2B\uFF0C\u9019\u584A\u9ED1\u677F\u7559\u7D66\u4F60\u756B\u3002\u6211\u5728\u65C1\u908A\u770B\uFF01",C&&"wave");return}N(V.text,C&&V.act),D.stage==="result"&&(u=setTimeout(()=>{let Q=D.result.ok?D.index>=2?"\u8001\u5E2B\uFF0C\u8B1D\u8B1D\u4F60\uFF01\u4E00\u8D77\u53BB\u5B88\u5247\u672C\u770B\u770B\u5427\u3002":D.index===1?Rn[t.s.who][2]:"\u6211\u8A18\u4E0B\u4F86\u4E86\uFF01\u63DB\u4E00\u984C\uFF0C\u6211\u518D\u8A66\u4E00\u6B21\u3002":D.rule.kind==="compare"?"\u6211\u628A\u5169\u584A\u758A\u8D77\u4F86\u770B\uFF0C\u597D\u50CF\u662F\u53E6\u4E00\u584A\u6BD4\u8F03\u5927\u3002":"\u5169\u908A\u4E0D\u4E00\u6A23\u8036\u3002\u8001\u5E2B\uFF0C\u8981\u6539\u54EA\u4E00\u6B65\uFF1F";N(Q,D.result.ok?D.index>=2?"jump":"smile":"think")},5e3))}function U(C){e();let R=r.read();if(C==="achievement"||C==="book"){n(C==="achievement"?R.id:null);return}if(C==="tally"){x(!0);return}if(C==="undo-tally"){p.undo();return}if(C==="cancel-tally"){x(!1),P();return}if(C==="done-tally"){let H=p.count;if(H<1||H>(R.stage==="build"?15:6))return;x(!1);for(let $=0;$<Math.abs(H-R.count);$++)r.send(H>R.count?"more":"less");C="give"}if(C==="say"){I(),M.open();return}if(C.startsWith("topic-")&&Number(C.slice(6))===R.chosen&&!f)return;let D=r.send(C),V=t.record(D,r.snapshot(),D.stage==="result"&&R.stage!=="result");(D.stage!==R.stage||D.chosen!==R.chosen||D.index!==R.index)&&l.clear(),f=!1,S(null),P(!["build","line"].includes(D.stage)||D.stage!==R.stage,V)}return s.addEventListener("chalkchange",w,!0),s.addEventListener("click",C=>{let R=C.target.closest("button");if(!R||R.disabled)return;if(R.dataset.do){U(R.dataset.do);return}let D=R.dataset.chalk;!D||!m.hidden||(e(),D==="undo"?v().undo():D==="clear"?v().clear():D==="empty"?(f=!f,S(f?"white":null),P(),requestAnimationFrame(()=>v().resize())):S(D==="done"||D===d&&!f?null:D))}),s.addEventListener("keydown",C=>{(C.ctrlKey||C.metaKey)&&C.key.toLowerCase()==="z"&&(C.preventDefault(),(m.hidden?v():p).undo())}),yt("#chalkFlourish").innerHTML=S0,{select(C,R){let D=zn.findIndex(H=>H.id===C);if(D<0)return;let V=r.send("topic-"+D);R==="recall"&&!V.recall?r.send("recall"):R==="reset"&&r.send("reset"),t.record(r.read(),r.snapshot()),l.clear()},enter(){h=!0,z(),P(),requestAnimationFrame(()=>v().resize())},exit(){M.close(),x(!1),h=!1,clearTimeout(u),I(),S(null),f=!1},back(){return m.hidden?d&&!f?(S(null),!0):f?(f=!1,S(null),P(),!0):!1:(x(!1),P(),!0)}}}var co=(...i)=>new O(...i);function ru(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d");t(r);let s=new Qn(n);return s.colorSpace=pt,s.anisotropy=4,s}function su(i,e,t,n=0,r=0,s=0){let o=new Nt(t.isTexture?{map:t}:{color:t}),a=new st(e,o);return a.position.set(n,r,s),a.receiveShadow=!0,a.userData.loose=!0,i.add(a),a}function Rf(i,e,t,n,r,s){let o=su(i,new an(t,n),e,0,r,0);return o.rotation.x=s?Math.PI/2:-Math.PI/2,o}function uo(i,e,t,n,r){i.fillStyle=r,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()}function Wb(i){i.fillStyle="#193777",i.fillRect(0,0,384,512);for(let e=0;e<44;e++)uo(i,e*257%384,e*e*729%512,1+e%3,"#ffd064");uo(i,187,238,103,"#ffc959"),uo(i,227,202,94,"#193777"),i.lineWidth=5,i.strokeStyle="#ffc85a",i.strokeRect(17,17,350,478),i.fillStyle="#fff3c8",i.font="bold 51px sans-serif",i.textAlign="center",i.fillText("MOON",192,423)}function U0(i,e){i.fillStyle="#fff4cc",i.fillRect(0,0,384,512),i.fillStyle=e?"#3755a1":"#5182b0",i.fillRect(26,25,332,246),uo(i,196,147,83,e?"#ffcc55":"#81d4df"),uo(i,159,111,19,e?"#f0ae36":"#70bd95"),uo(i,225,148,26,e?"#f0ae36":"#70bd95");for(let t=0;t<6;t++)i.fillStyle=t===0?"#c96035":"#4b6388",i.fillRect(32,305+t*30,t===0?164:280+t*67%36,10)}function Xb(){let i=new St,e=[],t=ru(384,512,Wb);for(let s of[-1,1]){let o=new St;i.add(o),e.push(o);let a=new St;a.position.x=s*.063,o.add(a),su(a,new ni(.126,.007,.18,3,.003),2242679,0,-.006,0),su(a,new ni(.119,.011,.172,3,.003),16773324,0,.002,0),Rf(a,ru(384,512,c=>U0(c,s>0)),.115,.168,.0077,!1);let l=Rf(a,t,.121,.173,-.0097,!0);l.rotation.z=s>0?Math.PI:0}let n=Rf(i,ru(384,512,s=>U0(s,!1)),.116,.167,.008,!1);n.material.side=Kt;let r=new St;return i.add(r),r.add(n),n.position.x=.059,{book:i,open(s,o){let a=.075+.27*s;e[0].rotation.z=-a,e[1].rotation.z=a;let l=o%3.6,c=je.smoothstep(l,2.46,3.36);r.rotation.z=a+c*(Math.PI-a*2),n.visible=s>.95&&l>2.46&&l<3.36}}}function N0(i,e){let t=new St;e.add(t);let{book:n,open:r}=Xb();t.add(n);let s=ru(768,384,v=>{let _=["#ef5937","#ffe4aa","#2099bb","#ffbe39","#ef5937","#ffebbe","#198cb3","#ffb322"];for(let x=0;x<8;x++)v.fillStyle=_[x],v.fillRect(x*96,0,96,384),v.fillStyle="#ffefca",v.fillRect(x*96,0,4,384);for(let x of[0,348])v.fillStyle="#fff7ed",v.fillRect(0,x,768,36)}),o=su(t,new ui(.07,56,40),s);i.loose=[],t.traverse(v=>{v.isMesh&&i.loose.push(v)}),t.visible=!1,i.props=t;let a=new De,l=new De,c=new De,h=new Ht,u=new Ht,f=co(),d=co(),g=new Ht,y=co(0,1,0),m=co(1,0,0);function p(v,_,x,b,M,T,E,w=0){let S=e.scale.x;f.set(Math.sin(_.yaw)*x*S+_.x+Math.cos(_.yaw)*w*S,_.y+b*S,Math.cos(_.yaw)*x*S+_.z-Math.sin(_.yaw)*w*S).applyMatrix4(l),d.copy(M).sub(i.chest.userData.rest).applyMatrix4(c),v.position.lerpVectors(f,d,E),u.setFromAxisAngle(y,_.yaw-e.rotation.y),g.setFromRotationMatrix(c).multiply(h.setFromAxisAngle(m,T)),v.quaternion.slerpQuaternions(u,g,E)}return function(_,x,b){t.visible=!0,i.chest.updateWorldMatrix(!0,!1),l.copy(e.matrixWorld).invert(),c.multiplyMatrices(l,i.chest.matrixWorld);let{read:M=0,play:T=0,reach:E=0,flight:w=0,spinAngle:S=0,time:I=0}=b;r(M,I),p(n,_,.269,.01,co(0,.76,.248),-.68,M,.32),n.position.y+=.055*Math.sin(Math.PI*M),p(o,x,.298,.07,co(0,.766+.154*E,.218+.023*E),0,T),o.position.y+=w,o.rotateZ(.32+S),o.rotateX(.5*S)}}var{PI:hn,sin:gn,cos:qb,atan2:k0,hypot:z0,abs:F0,max:O0,min:$b,round:Yb}=Math,{lerp:ii,smoothstep:it}=je,H0=-.3353,V0=(i,e)=>H0+.0078*(1-it(z0(i+.092,e+.193),.251,.27))+.0033*it(i,-.174,-.124)*(1-it(i,.27,.314))*it(e,.115,.155)*(1-it(e,.47,.52)),Bt=(i,e,t=0,n=V0(i,e))=>({x:i,y:n,z:e,yaw:t}),hr=hn/2,B0=(i,e)=>k0(gn(e-i),qb(e-i)),Vn={rug:Bt(-.12,-.08,.705),west:Bt(-.325,.037),ball:Bt(-.421,.283,.72),foot:Bt(-.495,-.084,-hr),landing:Bt(-.237,-.248,hr),bed:Bt(-.424,-.439,hr),book:Bt(.032,-.29,.53),east:Bt(.286,-.123),canvas:Bt(.645,-.112,.19),desk:Bt(.337,-.469,-2.7),mat:Bt(.366,.124),train:Bt(.36,.385,.96),window:Bt(-.62,.485,-1.54),toys:Bt(-.27,.562,.53)},Zb="rug-west rug-landing rug-book rug-east rug-mat west-foot west-ball west-landing ball-window ball-toys window-toys landing-bed landing-book book-east east-canvas east-desk mat-east mat-train".split(" ").map(i=>i.split("-")),G0=(i,e)=>z0(e.x-i.x,e.z-i.z);function Kb(i,e){let t={[i]:0},n={},r=new Set(Object.keys(Vn));for(;r.size;){let o;for(let a of r)t[a]<(t[o]??1/0)&&(o=a);if(!o)throw Error("No walking route to "+e);if(r.delete(o),o===e)break;for(let a of Zb){if(!a.includes(o))continue;let l=a[0]===o?a[1]:a[0],c=t[o]+G0(Vn[o],Vn[l]);c<(t[l]??1/0)&&(n[l]=o,t[l]=c)}}let s=[];for(let o=e;o!==i;o=n[o])s.unshift(o);return s}var au={walk:"Explore",play:"Play ball",read:"Read",rest:"Lie down",slide:"Slide",home:"Back to rug"},If=[[-.495,H0],[-.563,-.265],[-.624,-.199],[-.687,-.1285],[-.777,-.0605]],Pf=[[-.774,-.034],[-.746,-.038],[-.726,-.046],[-.686,-.08],[-.646,-.113],[-.606,-.145],[-.566,-.177],[-.526,-.209],[-.486,-.239],[-.446,-.269],[-.406,-.299],[-.386,-.309],[-.366,-.315],[-.35,-.329],[-.31,-.333],[-.237,-.3275]];function ou(i){for(let e=1;e<Pf.length;e++){let[t,n]=Pf[e],[r,s]=Pf[e-1];if(i<=t)return ii(s,n,(i-r)/(t-r))}return-.3275}function W0(i,e,t){let n=N0(i,e),r=[],s="rug",o={...Vn.rug},a=0,l=null,c=0,h="home",u="Saying hello",f="",d=!1,g="",y="",m=(C,R,D,V={})=>r.push({title:C,duration:R,run:D,...V});function p(C,R,D,V={},H={}){e.position.set(C.x,C.y,C.z),e.rotation.y=C.yaw,i.move(R,D,a,V),n(Vn.book,Vn.ball,H)}function v(C,R="Looking around"){let D=o,V=B0(D.yaw,C);if(F0(V)<.026)return;let H={...D,yaw:D.yaw+V};m(R,.18+F0(V)*.245,($,G)=>{let Q=ii(D.yaw,H.yaw,it(G,0,1));p({...D,yaw:Q},"walk",$,{stride:2*hn*G,pace:.43*gn(hn*G),amplitude:.021,turn:.2*gn(V*.5)*gn(hn*G)})},{onFloor:!0,end:H,destination:s}),o=H}function _(C){let R=Vn[C];v(k0(R.x-o.x,R.z-o.z),"Walking");let D=o,V={...R,yaw:D.yaw},H=G0(D,V),$=O0(2,Yb(H/.081));m("Walking",H/.238+.18,(G,Q)=>{let q=(Q<.096?Q*Q/.192:Q>.904?.904-(1-Q)**2/.192:Q-.048)/(1-.096),re=ii(D.x,V.x,q),j=ii(D.z,V.z,q),ce=it(Q,0,.104)*(1-it(Q,.891,1));p({x:re,z:j,y:V0(re,j),yaw:D.yaw},"walk",G,{stride:hn*$*q,pace:ce,amplitude:H/(2*e.scale.x*$),turn:.106*gn(1.58*G)})},{onFloor:!0,end:V,destination:C}),o=V,s=C}function x(C){for(let R of Kb(s,C))_(R);v(Vn[C].yaw),s=C}function b(C,R,D=0,V=!1){let H=o;m(C,R,($,G)=>{V?(e.position.set(H.x,H.y,H.z),e.rotation.y=H.yaw,i.pose("wave",$,a*1e3,!1),n(Vn.book,Vn.ball,{})):p(H,"idle",$,{turn:.24*gn($*1.72)*gn(G*hn),look:D*gn(hn*G)})},{onFloor:!0,end:H,destination:s,interruptible:!0})}function M(){x("book");let C=o;m("Sitting down",1.5,(R,D)=>p(C,"sit",R,{fold:it(D,0,1)})),m("Reading",10.2,(R,D)=>{let V=it(R,0,1.2)*(1-it(R,9,10.2));p(C,"read",R,{fold:1,hold:V},{read:V,time:R})},{skipTo:9}),m("Standing up",1.32,(R,D)=>p(C,"sit",R,{fold:1-it(D,0,1)}))}function T(){x("ball");let C=o,R=1.64,D=4;function V(H,$){let G=it($,0,.42)*(1-it($,.55,1)),Q=it($,.04,.43),J=it($,.42,.66);p(C,"toss",H,{pick:G,hold:Q},{play:J})}m("Picking up the ball",1.47,V),m("Playing catch",D*R,(H,$)=>{let G=H%R,Q=$b(D-1,Math.floor(H/R)),J=.59+.061*gn(Q*2),X=je.clamp((G-.35)/J,0,1),q=.5*9.81*J*J*X*(1-X),re=it(G,.08,.35)*(1-it(G,.35+J,.65+J)),j=it(G,.19,.5)*(1-it(G,.35+J,.61+J));p(C,"toss",H,{reach:re,look:j,hold:1},{play:1,reach:re,flight:q,spinAngle:hn*2*(Q+X)})},{cycle:R}),m("Putting the ball down",1.47,(H,$)=>V(H,1-$))}function E(){x("bed");let C=o,R=Bt(-.548,-.448,hr,-.271),D=Bt(-.615,-.5,.047,-.271);function V($,G){let Q=it(G,0,.84),J=it(G,.23,.998),X=w(C,R,J);X.y=ii(C.y,R.y,it(G,.18,.61)),p(X,"sit",$,{fold:Q,turn:-.22*gn(hn*G)})}function H($,G){let Q=w(R,D,it(G,0,.68));p(Q,"rest",$,{fold:1,lie:it(G,.43,1),turn:.12*G})}m("Getting into bed",1.48,V),m("Lying down",2.27,H),m("Resting",t.time==="Night"?13:7.5,($,G)=>p(D,"rest",$,{fold:1,lie:1,turn:.12+.09*gn(hn*G)}),{skipTo:1/0}),m("Waking up",2.24,($,G)=>H($,1-G)),m("Getting up",1.49,($,G)=>V($,1-G))}function w(C,R,D){return{x:ii(C.x,R.x,D),y:ii(C.y,R.y,D),z:ii(C.z,R.z,D),yaw:C.yaw+B0(C.yaw,R.yaw)*D}}function S(){x("foot");for(let V=1;V<If.length;V++){let H=o,$=Bt(If[V][0],H.z,-hr,If[V][1]);m("Climbing the stairs",.784,(G,Q)=>{let J=it(Q,.12,.87),X=it(Q,.37,.88),q=w(H,$,J);q.y=ii(H.y,$.y,X),p(q,"climb",G,{step:{u:Q,advance:J,rise:X,lead:V%2?1:-1,dz:(H.x-$.x)/e.scale.x,dy:($.y-H.y)/e.scale.x}})}),o=$}let C=o,R=Bt(-.765,-.248,hr,ou(-.765));m("Getting ready",2.4,(V,H)=>{let $=it(H,.21,.73),G=w(C,R,$);G.y=ii(C.y,R.y,it(H,.26,.49)),G.yaw=-hr-hn*.5*(it(H,0,.26)+it(H,.673,.98)),p(G,"walk",V,{stride:hn*3*$,amplitude:.105,pace:.96*gn($*hn),turn:-.14*gn(H*hn)})}),m("Sitting down",1.05,(V,H)=>{p(R,"sit",V,{fold:it(H,0,1),turn:.085*H})}),m("Sliding",1.65,(V,H)=>{let $=H<.68?H*H/.68:1-(1-H)**2/.32,G=ii(R.x,Vn.landing.x,$),Q=Math.atan2(ou(G)-ou(G+.115),.115)*it(H,0,.24)*(1-it(H,.76,.99)),J=Bt(G,-.248,hr,ou(G));p(J,"slide",V,{fold:1,grade:Q,turn:.12*gn(H*hn)+.085*(1-it(H,0,.21))})});let D={...Vn.landing};o=D,s="landing",m("Standing up",1.24,(V,H)=>p(D,"sit",V,{fold:1-it(H,0,1)}))}function I(C){if(h=C,C==="walk"){let R=["window","desk","canvas","train","toys"].filter(V=>V!==y),D=y=R[Math.floor(Math.random()*R.length)];x(D),b({desk:"At the desk",window:"Watching the weather",canvas:"Looking at the art",train:"Watching the train",toys:"Exploring the toys"}[D],3.7,D==="window"?-.18:.2)}else C==="play"?T():C==="read"?M():C==="rest"?E():C==="slide"?S():(x("rug"),b("On the rug",2.6,0,!0))}let z=["play","slide","read","walk","rest"];function B(){if(!z.length){z=["walk","read","rest","slide","play"];for(let C=4;C>0;C--){let R=Math.floor(Math.random()*(C+1));[z[C],z[R]]=[z[R],z[C]]}z[0]===g&&z.push(z.shift())}return g=z.shift()}function N(){f&&l?.onFloor&&(r.length=0,o={...l.end},l.destination&&(s=l.destination)),r.length||(I(f||B()),f=""),l=r.shift(),c=0,f&&l.skipTo!=null&&(l.title==="Reading"&&r.length?l=r.shift():c=Math.min(l.duration,l.skipTo)),f&&l.cycle&&(c=l.duration-l.cycle),u=l.title}function P(C){l||N();let R=d?0:C;if(c+=R,a+=R,c>=l.duration){let D=c-l.duration;N(),c=Math.min(c+D,l.duration)}l.run(c,c/l.duration)}function U(C){Object.hasOwn(au,C)&&(f=C,d=!1,l?.interruptible&&(c=l.duration),l?.skipTo!=null&&(l.title==="Reading"&&c<1.2?c=l.duration-c:c=Math.min(l.duration,O0(c,l.skipTo))),l?.cycle&&(l.duration=Math.min(l.duration,(1+Math.floor(c/l.cycle))*l.cycle)))}return b("Saying hello",2.65,0,!0),P(0),{update:P,choose:U,toggle(){d=!d},get paused(){return d},get label(){return u},get task(){return h},get requested(){return f},get phase(){return l.title},get time(){return a}}}var X0=(i,e,t="")=>`<circle cx="24" cy="24" r="19" fill="#ffbc38" stroke="#ee9220" stroke-width="1.4"/><circle cx="24" cy="22.5" r="17.8" fill="#ffda55"/><path d="M12 16q2.5-5 8-6" fill="none" stroke="#fff288" stroke-width="3.5"/><g fill="#543626" stroke="#543626" stroke-width="3.25">${e}${i}</g>${t}`,Lf=(i,e,t="")=>`<g stroke="#345999" stroke-width="5.4" fill="none">${i}</g><circle ${e} r="6" fill="#ffad4b" stroke="#dc7833" stroke-width="1.1"/>${t}`,jb={boy:'<path d="M8 43v-3c0-15 32-15 32 0v3" fill="#397ae0"/><circle cx="24" cy="20" r="15" fill="#ffbd79"/><path fill="#493631" d="M8 23Q3 5 22 4Q43 2 40 24l-8-12-5 5-3-4-9 5-1-4Z"/><path d="M18 21v1m12-1v1m-9 5q3 3 6 0" fill="none" stroke="#5d382c" stroke-width="2.7"/>',room:'<path d="M7 21 24 6l17 15v19H7Z" stroke="#d88831" fill="#ffcc64" stroke-width="2"/><path d="M18 41V26h12v15" fill="#fff"/><path d="M4 23 24 6l20 17" stroke-width="6" stroke="#ee663b" fill="none"/>',idle:Lf('<path d="m12 28 4-10h16l4 10M24 18v10l-6 13m6-13 6 13"/>','cx="24" cy="8"','<path d="M18 17h12l-1 11H19Z" fill="#448dee"/>'),wave:'<g transform="rotate(-27 24 24)" fill="#ffd064" stroke="#d68122" stroke-width="1.9"><path d="M10 27v-9c0-4 6-4 6 0V9c0-4.5 6-4.5 6 0V6c0-4.5 6-4.5 6 0v5c0-4 6-4 6 0v15l2-4c4-7 10-3 7 2l-5 11c-7 17-28 10-28-8Z"/><path d="M16 18v5M22 8v13m6-11v11m6 4q-7 1-7 8" fill="none"/></g><path d="M2 24q-1 8 5 12m22-33q9 1 12 9" stroke="#3a88d7" stroke-width="3" fill="none"/>',jump:Lf('<path d="m7 6 10 13h14L41 6M24 19v9L12 39m12-11 12 11"/>','cx="24" cy="8"','<path d="M17 17h14l-2 11H19Z" fill="#16ab97"/><path d="M8 43h32" stroke="#92c9e3" stroke-width="3"/>'),run:Lf('<path d="m9 21 9-7 10 4-7 10-5 7H6m14-7 11 3 5 10m-8-23 6 6 9-5"/>','cx="32" cy="8"','<path d="m22 13 10 4-7 13-9-4Z" fill="#f76a4d"/><path d="M2 27h8M5 9h8" fill="none" stroke="#54b3ed" stroke-width="3"/>'),think:'<g fill="#ffe279" stroke="#ef9b21" stroke-width="2.25"><path d="M18 34C18 28 10 26 10 17a14 14 0 0 1 28 0c0 9-8 11-8 17Z"/><path d="m19 17 5 5 5-5m-5 5v11M3 11l2 2m40-2-2 2M4 27l2-2m38 2-2-2" fill="none" stroke-width="3"/></g><path d="M18 34h12v5q-6 10-12 0Z" fill="#5274b3"/><path d="M19 37h10" stroke="#9ecdf8" stroke-width="2"/>',smile:X0('<path d="M14 25h20q-1.5 11-10 11T14 25Z" stroke-width="1.4"/><path d="M20 33q4-3 8 0" stroke="#ff7e73"/>','<path d="M13 20q3-7 7 0m8 0q3-7 7 0" fill="none"/>'),sad:X0('<path d="M18 33q6-6 12 0" fill="none"/>','<path d="M13 18q3 0 5-3m12 0q2 3 5 3m-18 5v1m14-1v1" fill="none"/>','<path d="M37 25q-9 11 0 12 8-1 0-12" stroke="#4b9adb" stroke-width="1.3" fill="#90d8ff"/>')},ho=i=>'<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+jb[i]+"</svg>";var q0="#ffce56",lu="#70bff3",Df="#fa8457",Uf="#fff6d6",is=i=>'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+i+"</svg>",Jb={walk:is(`<circle cx="16" cy="16" r="12" fill="${lu}"/><path d="m22 9-3.7 9.3L10 23l3.7-9.3z" fill="${Uf}"/><path d="m22 9-3.7 9.3-4.6-4.6z" fill="${Df}"/>`),play:is(`<circle cx="16" cy="16" r="12" fill="${q0}"/><path d="M5.5 10c8 5 14 11 16.5 16.3A12 12 0 0 1 5.5 10" fill="${lu}"/><path d="M5.5 10Q22 8 27 21M6 10q-2 13 7 17.4" fill="${Df}"/><ellipse cx="8.3" cy="9.5" rx="3.7" ry="3" fill="white"/>`),read:is(`<path d="M3 8q7-4 13 0 6-4 13 0v18q-8-3-13 0-6-3-13 0Z" fill="${lu}"/><path d="M5 6q6-3 11 1 5-4 11-1v16q-6-2-11 1-5-3-11-1Z" fill="${Uf}"/><path d="M16 7v16M9 11l3 1m8 0 3-1M9 16l3 1m8 0 3-1"/>`),rest:is(`<path d="M4 8v18m24-8v8M4 23h24" stroke-width="3"/><rect x="5" y="11" width="10" height="7" rx="3.5" fill="${Uf}"/><path d="M14 18v-7h9q5 0 5 5v2z" fill="${lu}"/><path d="M5 18h23v5H5z" fill="${q0}"/>`),slide:is(`<path d="M4 25V8q0-4 4-4t4 4v17M4 15h8M4 21h8" stroke-width="2.8"/><path d="M8 8h5c6 0 7 13 14 13h2v5h-3C16 26 16 13 11 13H8z" fill="${Df}"/>`),home:ho("room")},Qb=[is('<path d="M11 9v14M21 9v14" stroke-width="5"/>'),is('<path d="M10 7v18l15-9z" fill="currentColor"/>')];function $0(i,e,t){let n=d=>document.getElementById(d),r=n("activityMenu"),s=n("current"),o=n("pause"),a=n("follow"),l=[],c=!1,h="";function u(d){r.hidden=!d,s.setAttribute("aria-expanded",String(d))}function f(){let{paused:d,label:g,requested:y,task:m}=i,p=[d,g,y,m,c].join("/");if(h!==p){h=p,o.innerHTML=Qb[+d],o.setAttribute("aria-label",d?"Resume activities":"Pause activities"),n("now").textContent=d?"Paused":y?"Next \xB7 "+au[y]:g,s.setAttribute("aria-label","Choose activity, "+n("now").textContent);for(let v of l)v.setAttribute("aria-pressed",String(v.dataset.task===(y||m)));a.setAttribute("aria-pressed",String(c)),c&&e.frame(m,g)}}for(let[d,g]of Object.entries(au)){let y=document.createElement("button");y.dataset.task=d,y.innerHTML=Jb[d]+g,y.onclick=()=>{i.choose(d),u(!1),f(),t(),s.focus({preventScroll:!0})},r.insertBefore(y,a),l.push(y)}return s.onclick=()=>u(r.hidden),o.onclick=()=>{i.toggle(),u(!1),f(),t()},a.onclick=()=>{c=!c,u(!1),f(),c||e.frame(""),t(),s.focus({preventScroll:!0})},e.onReset=()=>{c=!1,f()},document.addEventListener("pointerdown",d=>{d.target.closest("#activity")||u(!1)}),document.addEventListener("focusin",d=>{d.target.closest("#activity")||u(!1)}),document.addEventListener("keydown",d=>{d.key==="Escape"&&!r.hidden&&(u(!1),s.focus({preventScroll:!0}))}),f(),{update:f,close(){u(!1)},restore(){h="",f()}}}var eS=Ze.normal_fragment_maps.replace("mapN.xy *= normalScale;",`if (mapN.z < .5 || max(abs(mapN.x), abs(mapN.y)) > .85) {
    mapN = vec3(0., 0., 1.);
  }
  mapN.xy *= normalScale;`),tS=Ze.metalnessmap_fragment.replace("metalnessFactor *= texelMetalness.b;","metalnessFactor *= (texelMetalness.r < .5 || texelMetalness.b > .6) ? 0. : texelMetalness.b;");function cu(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey(),r=Ze.roughnessmap_fragment.replace("roughnessFactor *= texelRoughness.g;",`roughnessFactor *= (texelRoughness.r < .5 || texelRoughness.g < .16 || texelRoughness.g > .85) ? ${e.toFixed(2)} : texelRoughness.g;`);i.onBeforeCompile=function(s,o){t.call(this,s,o),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",eS).replace("#include <roughnessmap_fragment>",r).replace("#include <metalnessmap_fragment>",tS)},i.customProgramCacheKey=()=>n+"|surface-v1-"+e,i.needsUpdate=!0}var{abs:hu,min:po,max:Fa,floor:Nf,sin:nS,cos:uu,exp:iS,atan2:rS,sqrt:sS,PI:oS}=Math,Bi=(i,e,t)=>{let n=Fa(0,po(1,(t-i)/(e-i)));return n*n*(3-2*n)},fo=i=>iS(-i*i),aS=[60,60,60.7,60.7,60.4,60.3,60.2,60.5,61.2,62,61.8,60.7,58.3,55.1,52.7,50.4,48.8,47.8,47.1],lS=[923.6,924.3,926,928.8,932.8,937.5,943,948.7,954.3,959.6,963,964.4,964.7,964,963.2,962.5,962.1,961.9,961.7];function Y0(i,e){let t=po(17,Nf(e)),n=e-t,r=i[hu(t-1)],s=i[t],o=i[t+1],a=i[t===17?17:t+2];return s+.5*n*(o-r+n*(2*r-5*s+4*o-a+n*(3*(s-o)+a-r)))}function cS(i,e,t,n,r){let s=sS(t*t+r*r);if(s<39||s>87)return!1;let o=rS(t,r),a=hu(o)*18/oS,l=s-Y0(aS,a),c=Y0(lS,a)-n;if(c<-14||c>24||l>23)return!1;let h=Bi(11,15,a),u=fo((a-8.5)/3.6),f=(.74+.12*u-.16*h)*l+(.65-.2*u+.15*h)*c,d=l+(.16+.49*h)*c+4.2-2.65*h,g=17-2.8*h;if(d<-18||f>g+3)return!1;let y=Bi(-.4,.4,d),m=Bi(-18,-11,d)*(1-Bi(g+.2,g+3,f)),p=uu(o*196+.16*nS(o*23)+.045*f),v=f-g,_=uu(o*176),x=1+.042*p+.012*uu(2.8*f+o*196)-.175*fo(v/.62)+(.08+.06*_)*fo((v+1.14)/.43)+.12*fo((f-.75)/1.28)-.25*(1-Bi(-2,.25,f)),b=211+8*uu(o*2)-13*u-19*fo((d+.3)/2.8),M=Bi(28,62,i[e]-i[e+2]),T=fo((n-966.7)/1.55)*Bi(7,9,a)*(1-Bi(12,14,a)),E=(1-y)*M*Bi(1,9,-d)*(1-.92*T),w=((Math.imul(e>>2,2654435769)>>>24)/255-.5)*5,S=m*(1-E),I=y*x;return i[e]+=S*((1-y)*b+11*I+w-i[e]),i[e+1]+=S*((1-y)*(b-47)+55*I+w-i[e+1]),i[e+2]+=S*((1-y)*(b-72)+125*I+w-i[e+2]),!0}function uS(i,e,t,n){let r=i.attributes.position.array,s=i.attributes.uv.array,o=i.index.array,a=[];for(let h=0;h<o.length;h+=3){let u=o[h],f=o[h+1],d=o[h+2],g=3*u,y=3*f,m=3*d;if(r[g+1]<.89||r[g+1]>.985||hu(r[g])>.095)continue;let p=s[2*u]*t-.5,v=s[2*u+1]*n-.5,_=s[2*f]*t-.5-p,x=s[2*f+1]*n-.5-v,b=s[2*d]*t-.5-p,M=s[2*d+1]*n-.5-v,T=_*M-x*b;if(hu(T)<1e-8)continue;let E=Fa(0,Math.ceil(p+po(0,_,b))),w=po(t-1,Nf(p+Fa(0,_,b))),S=Fa(0,Math.ceil(v+po(0,x,M))),I=po(n-1,Nf(v+Fa(0,x,M)));for(let z=S;z<=I;z++)for(let B=E;B<=w;B++){let N=((B-p)*M-(z-v)*b)/T,P=(_*(z-v)-x*(B-p))/T,U=1-N-P;if(U<0||N<0||P<0)continue;let C=4*(B+z*t);e[C+3]===255&&cS(e,C,1e3*(U*r[g]+N*r[y]+P*r[m]),1e3*(U*r[g+1]+N*r[y+1]+P*r[m+1]),1e3*(U*r[g+2]+N*r[y+2]+P*r[m+2])+26)&&(e[C+3]=254,a.push(C))}}let l=[-4,4,-4*t,4*t,-4*t-4,-4*t+4,4*t-4,4*t+4],c=e.length-4*t;for(let h of a)if(!(h<4*t||h>=c||h%(4*t)===0||(h+4)%(4*t)===0))for(let u of l){let f=h+u;e[f+3]===255&&(e[f]=e[h],e[f+1]=e[h+1],e[f+2]=e[h+2])}for(let h of a)e[h+3]=255}function Z0(i,e){let t=e.map,n=t?.image;if(!n?.width||!n.height||typeof document>"u")return;let r=document.createElement("canvas");r.width=n.width,r.height=n.height;let s;try{s=r.getContext?.("2d",{willReadFrequently:!0})}catch{return}if(!s?.drawImage||!s.getImageData||!s.putImageData)return;s.drawImage(n,0,0);let o=s.getImageData(0,0,r.width,r.height);o?.data&&(uS(i,o.data,r.width,r.height),s.putImageData(o,0,0),t.image=r,t.needsUpdate=!0)}var{sin:Tt,cos:rs,PI:fn,acos:K0,hypot:Bf,atan2:Ff,abs:EE,max:j0,min:AE}=Math,{clamp:Of,lerp:fr}=je,Qt=(i,e,t)=>je.smoothstep(i,e,t),mo=Bf(.21,.005),go=Bf(.208,.017);function fu(i,e,t,n,r){i.thigh.rotation.x=e-r,i.shin.rotation.x=t-e,i.foot.rotation.x=n-t}function J0(i,e,t,n){let r=.418-t,s=e-.022,o=Of(Bf(s,r),.016,mo+go),a=Ff(-s,r),l=Of((o*o+mo*mo-go*go)/(2*o*mo),-1,1),c=Of((o*o+go*go-mo*mo)/(2*o*go),-1,1);fu(i,a-K0(l)-Ff(.005,.21),a+K0(c)-Ff(.017,.208),n,0)}function Q0(i,e,t,n,r){let{pelvis:s,chest:o,neck:a,head:l,legs:c,hands:h,model:u,shadows:f,eyelid:d}=i,{stride:g=0,pace:y=0,step:m,fold:p=0,lie:v=0,grade:_=0,reach:x=0,pick:b=0,hold:M=0,look:T=0,turn:E=0}=r,w=Tt(n*2.14),S=Tt(n*1.29),I=0,z=0,B=0,N=-.018,P=1,U=0,C=-.1*y*Tt(g),R=.019*y*rs(g),D=.016*y*rs(g),V=-.02,H=.516;if(e==="walk"){let G=(g+fn/2)/(2*fn),Q=r.amplitude??.144,J=y*(.012+.021*Tt(g)**2);H-=J,I=.048*y;for(let X of[-1,1]){let q=G+(X<0?.5:0);q-=Math.floor(q);let re=q<.5,j=re?q*2:q*2-1,ce=(re?-rs(j*fn):1-2*j)*Q*y,Se=re?Tt(j*fn):0,Ne=y*.088*Se*(1.24-.46*j),k=re?y*.34*Tt(j*2*fn)*Se:0;J0(c[X],ce,Ne+J,k)}N=.048*y+.045*Tt(n*1.9),z=-.46*R}else if(e==="climb"){let{u:G,dz:Q,dy:J,advance:X,rise:q,lead:re}=m,j=.048*Tt(fn*G);H-=j,D=.022*re*Tt(2*fn*G-fn)*Tt(fn*G);for(let ce of[-1,1]){let Se=ce===re,Ne=Se?Qt(G,.13,.43):Qt(G,.69,.998),k=Se?Qt(G,.005,.25):Qt(G,.45,.82),le=Se?Qt(G,.01,.23)*(1-Qt(G,.24,.44)):Qt(G,.58,.82)*(1-Qt(G,.82,.998));J0(c[ce],(Ne-X)*Q,(k-q)*J+le*.035+j,.105*le)}I=.125*Tt(G*fn),C=-re*.11*Tt(fn*G),N=.17,P=.63*Tt(fn*G)}else if(p>0||e==="sit"||e==="rest"||e==="slide"||e==="read"){let G=Tt(fn*p),Q=Qt(p,.76,1)*(.079+.183*_),J=-1.709*p**.66-.32*G+_-Q,X=-1.298*p**3+.61*G+_-Q,q=-1.295*p**3+_,re=.006+.21*rs(J)-.005*Tt(J)+.208*rs(X)-.017*Tt(X)+.092*rs(q)-.067*Tt(q);H=fr(j0(.095,re),.094,Qt(p,.94,1)),B=fr(-.452*p,-fn/2+.065,v),H=fr(H,.087,v);for(let j of[-1,1])fu(c[j],fr(J,-1.66,v),fr(X,-1.423,v),fr(q,-1.35,v),B);if(I=fr(.2*G+.08*p-.29*_,-1.24,v),N=fr(.1*p,.17,v),P=p,e==="slide"){let j=Qt(t,0,.31)*(1-Qt(t,1.16,1.65));I-=.11*j,N+=.17*j,R=.05*j*Tt(8*t)}e==="read"&&(I+=.096*M,N+=M*(.48+.032*Tt(t*3.6)),C=.025*Tt(1.6*t)*M,P=M),e==="rest"&&(C=.07*v,N+=.02*v*w)}else if(e==="toss"){let G=1.125*b+.115*M*(1-x),Q=.418*(1-rs(G))+.012*Tt(G);H-=Q,B=.74*b;for(let J of[-1,1])fu(c[J],-G,G,0,B);I=1.312*b-.054*x,N=.13-.22*b-.67*T,P=M}else{for(let G of[-1,1])fu(c[G],0,0,0,0);C=.044*S,R=.017*w,N=-.086+.025*Tt(n*1.53)+T}s.position.set(D,H+U,V),s.rotation.x=B,o.rotation.set(I-B+.009*w,C,R),a.rotation.set(.12*N,0,0),l.rotation.set(N*.88-.014*w,E+.044*S+(e==="read"?.061*Tt(t*2.62):0),z+.017*Tt(n*1.57));let $=n%3.85;d.value=j0(Qt($,2.46,2.54)*(1-Qt($,2.565,2.67)),Qt(v,.77,.96)),u.morphTargetInfluences[0]=e==="slide"?p*.89:e==="toss"?.12+.51*T:e==="read"?.12+.18*M*w:.19,h.pose(e==="climb"?"walk":e,P,t,n,e==="climb"?{stride:m.lead*fn/2,pace:1}:r),f.update(0,0),f.parts[0].material.opacity=.28+p*.14,f.parts[0].scale.y=.42+.54*p,f.parts[0].position.z=-.025-.07*v;for(let G of[-1,1]){let Q=f.parts[G===1?2:1],J=c[G].foot;J.updateWorldMatrix(!0,!1),Q.position.set(0,0,.061).applyMatrix4(J.matrixWorld),Q.parent.worldToLocal(Q.position),Q.material.opacity=.67*(1-Qt(Q.position.y,.093,.16))*(1-p),Q.position.y=.001}}var pu=(i,e,t)=>new O(i,e,t),dr=()=>new Ht,ot=je.smoothstep,du=pu(0,0,1),eg=(i,e)=>dr().setFromAxisAngle(i,e);function kf(i,e){let t=pu(0,0,0).crossVectors(i,e).normalize(),n=pu(0,0,0).crossVectors(t,i);return dr().setFromRotationMatrix(new De().makeBasis(t,i,n))}function tg(i,e,t){let n=(M,T,E)=>pu(t*M,T,E),r=(...M)=>n(...M).normalize(),s=n(.127,.879,-.026),o=n(.248,.763,-.015),a=n(.357,.659,.003),l=i(e,...s),c=i(l,...o),h=i(c,...o.clone().lerp(a,.5)),u=i(h,...a),f=o.clone().sub(s).normalize(),d=a.clone().sub(o).normalize(),g=kf(d,du).invert(),y=i(u,t*.392,.604,.009),m=r(.66,-.79,0).cross(du),p=[[[.402,.654,.02],[.431,.66,.03],[.051,-.007],-.43],[[.439,.612,.013],[.46,.598,.022],[.049,-.036],-.3],[[.424,.592,.01],[.439,.575,.016],[.044,-.052],.036],[[.406,.578,.008],[.417,.562,.014],[.036,-.054],.255],[[.379,.572,.015],[.382,.559,.022],[.015,-.043],.655]].map(([M,T,[E,w],S],I)=>{let z=i(I<2?u:y,...n(...M)),B=i(z,...n(...T));return{bone:z,end:B,inward:S,bend:r(E,w,0).cross(du)}});function v(M,T,E,w=T,S=.122){let I=eg(M,t*S).multiply(dr().setFromUnitVectors(f,M)),z=dr().setFromUnitVectors(d,T.clone().applyQuaternion(I.clone().invert())),B=kf(T,E).multiply(g),N=I.clone().multiply(z).invert().multiply(B);N.w<0&&N.set(-N.x,-N.y,-N.z,-N.w);let P=w===T?dr():B.clone().invert().multiply(kf(w,E)).multiply(g);return[I,z.multiply(dr().slerp(N,.22)),dr().slerp(N,.42),dr().slerp(N,.36).multiply(P)]}let _=[l,c,h,u],x=v(r(.31,-1,.21+.06*t),r(-.134,-.465,.9),r(-.64,-.76,-.25),r(-.47+.06*t,-.24,.84));function b(M,T,E,w,S){let{sin:I,cos:z}=Math,B=Math.min(1,Math.abs(T)),N=M==="wave"&&t<0,P=M==="think"&&t>0,U=2.08*w+t*.72,C=I(U)+.4*I(U*.62),R=v(r(.3+.014*C,-1,-.05+.038*I(U*.75)),r(.126+.016*z(U),-1,.295+.05*C),r(-1,.03,-.19+.075*z(.74*U)),r(.045+.018*C,-1,.13+.058*I(U-.4))),D=R,V=null,H=.4,$=.94,G=.45;if(N){let j=I(12*E);D=v(r(.995,-.15,.35),r(.07+.14*j,.96,.09),r(.15*j,0,1),r(.07+.47*I(12*E-.28),1,.07+.14*z(12*E))),H=.065+.055*z(12*E),$=.07,G=.08}else if(P)D=v(r(.22,-.727,.665),r(-.49,.84,.363),r(-.8,-.03,-.45),r(-.62,.78,-.246)),H=.95,G=.22;else if(M==="jump")D=T<0?v(r(.31,-.95,-.65),r(.2,-.94,-.35),r(-1,0,.18)):v(r(.8,.22,.23),r(.56,.87,.25),r(-.45,0,1),void 0,.29),H=T<0?.31:.075,$=T<0?.76:.2,G=T<0?.31:.1;else if(M==="run"){let j=.22+t*.57*I(10*E);D=v(r(.32,-z(j),-I(j)),r(.03,-z(j-1.02),-I(j-1.02)),r(-1,0,0)),H=.89+.06*I(10*E+t),G=.69}else if(M==="walk"){let j=S.stride??E*5,ce=t*.395*I(j),Se=.21-t*.36*I(j-.26);D=v(r(.31,-z(ce),-I(ce)),r(.125,-z(Se),I(Se)),r(-1,0,-.14-.22*ce),r(.055,-1,.15-t*.41*I(j-.52))),H=.41+.075*t*I(j-.62)}else if(M==="sit")D=x,H=.26,G=.29;else if(M==="slide"){let j=ot(S.grade??.55,.1,.6);V=ot(E,0,.39)*(1-ot(E,1.14,1.65))*(.73+.27*j);let ce=ot(E,.91,1.12);D=v(r(.287+.293*ce,-.74+.08*t,.49),r(.062+.258*ce,-.32,.89+.11*t),r(-.35,-.75,.25),r(.06+.17*ce,-.39+.08*t,.86)),H=.16,$=.38,G=.17}else if(M==="rest")V=S.lie??1,D=t>0?v(r(.33,-1,-.02),r(.124,-1,.14),r(-.63,.05,1),r(.044,-1,.02)):v(r(.27,-1,.25),r(-.82,-.35,.85),r(-.2,-.09,-1),r(-1,.035,.12)),H=t>0?.45:.25,G=.27;else if(M==="read"){V=S.hold??B,D=v(r(.29,-1,.16),r(-.171,-.073,1),r(-.89,.404,-.22),r(-.33,.35,.82));let j=E%3.6,ce=t>0?ot(j,2.25,2.54)*(1-ot(j,2.63,2.98)):0;H=.48-ce*.13,$=.86-ce*.16,G=.86-ce*.38}else if(M==="toss"){let j=je.clamp(S.reach??0,0,1);D=v(r(.32,-1+.21*j,.24+.36*j),r(-.51,-.17+.73*j,.84-.17*j),r(-.7,.71,.15),r(-.32,.02+.36*j,.95)),H=.31-.18*j,G=.2-.1*j,$=.48-.21*j}else M==="sad"?(D=v(r(.29,-1,.16),r(-.15,-.95,.62),r(-.92,0,-.4)),H=.59,G=.5):M==="smile"&&(D=v(r(.34,-1,.02),r(.1,-1,.29),r(-1,0,.28)),H=.34,G=.35);let Q=M==="walk"?B*(S.pace??1):B;if(V!==null){let j=je.clamp(V,0,1);D=D.map((ce,Se)=>x[Se].clone().slerp(ce,j)),H=je.lerp(.26,H,j),$=je.lerp(.94,$,j),G=je.lerp(.29,G,j),Q=je.clamp(S.fold??(M==="read"?1:B),0,1)}_.forEach((j,ce)=>j.quaternion.copy(R[ce]).slerp(D[ce],Q));let J=.42+.055*I(U-.6)+.028*I(3.1*w-t),X=je.lerp(J,H,Q),q=je.lerp(.96,$,Q),re=je.lerp(.44+.05*I(U),G,Q);y.quaternion.setFromAxisAngle(m,X*.6),p.forEach(({bone:j,end:ce,bend:Se,inward:Ne},k)=>{let le=.027*I(U+k*.68)+.014*z(3.3*w+k*.24),ne=P&&k===1?1-Q:1,ae=(k===0?re:X*(.71+.085*k)*ne)+le*ne,de=k===0?Math.min(1.42,re*2):q*ne;j.quaternion.setFromAxisAngle(Se,ae),j.quaternion.premultiply(eg(du,t*Ne*de)),ce.quaternion.setFromAxisAngle(Se,ae*(k===0?.54:.34))})}return{shoulder:l,elbow:c,forearm:h,wrist:u,knuckles:y,fingers:p,pose:b}}function ng(i,e){let t=tg(i,e,1),n=tg(i,e,-1);function r(o,a,l,c,h){let u=Math.abs(a);if(u<.073||l<.48||l>.99)return!1;let f=.126-.053*ot(l,.77,.95)+.032*(1-ot(l,.67,.76)),d=.197-.035*ot(l,.76,.94)+.055*(1-ot(l,.675,.734)),g=je.clamp((u-f)/(d-f),0,1);if(g<=0)return!1;let y=a>0?t:n,{shoulder:m,elbow:p,forearm:v,wrist:_,knuckles:x,fingers:b}=y,M=.695*(u-.125)-.719*(l-.88),T=.719*(u-.125)+.695*(l-.88),E=Math.min(ot(M,.025,.108),ot(u,f,f+.052)),w=1-.79*(1-ot(u,.096,.21))*ot(l,.865,.944),S=Math.max(E,.45*g+.55*ot(g,0,1))*w*ot(l,.48,.54)*(1-ot(l,.94,.99));if(S<1||M<.132)h(o,e,m,S);else if(M<.205)h(o,m,p,ot(M,.132,.205));else if(M<.26)h(o,p,v,ot(M,.205,.26));else if(M<.324)h(o,v,_,ot(M,.26,.324));else{let I=M-.41,z=l>.628&&T>.026&&u>.37?0:T>.027+.065*I?1:T>.005-.15*I?2:T>-.022-.44*I?3:4,{bone:B,end:N}=b[z];if(z===0)if(u>.426&&l>.646)h(o,B,N,ot(u,.426,.446));else{let P=ot(u,.397,.426),U=ot(l,.628+.01*P,.665-.015*P)*ot(M,.324,.348);h(o,_,B,U*ot(T,.026,.047)*ot(u,.37,.42))}else if(M<.406&&!(z===4&&M>=.393)){let P=.024*(1-ot(M,.373,.413)),U=.027+.065*I,C=ot(T,.015,.026)*(1-ot(M,.377,.401)),R=(1-ot(T,U-P,U+P))*(1-C);h(o,_,x,ot(M,.35,.393)*R)}else{let P=z===4?.393:.406,U=z===4?.405:.426;M<U?h(o,z===1?_:x,B,ot(M,P,U)):h(o,B,N,ot(M,U,z===4?.415:.444))}}return!0}function s(o,a,l,c=l,h={}){t.pose(o,a,l,c,h),n.pose(o,a,l,c,h)}return{weight:r,pose:s}}var ig=`
varying vec3 vLidCoord;
varying vec3 vLidNormal;
`,hS=`
#include <begin_vertex>
vLidCoord = vec3(position.x + .00034, 1.066 - position.y, position.z) * 1000.;
float eyeX = (abs(vLidCoord.x) - 31.) / 13.6;
vec3 lidNormal = vec3(sign(vLidCoord.x) * (.18 + .47 * eyeX),
                      -.22 - .064 * vLidCoord.y, 1.);
#ifdef USE_SKINNING
  lidNormal = mat3(skinMatrix) * lidNormal;
#endif
vLidNormal = normalMatrix * lidNormal;
`,fS=`
#include <normal_fragment_maps>
if (uBlink > .001) {
  // x runs from tear duct (-1) to outer corner (+1), y is mm down.
  float x = (abs(vLidCoord.x) - 31.) / 13.6;
  float y = vLidCoord.y;
  float aa = clamp(fwidth(y) * .5, .22, 2.);
  if (vLidCoord.z > 57. && abs(x) < 1.3 && abs(y) < 9.) {
    // Cubics fitted to the upper rim and the closed lash line. The lower
    // rim follows a shallower curve and travels only about a millimeter.
    float top = -4.55 + x * (-.20 + x * (5.67 - 1.73*x));
    float bottom = 4.38 + x * (.47 + x * (-4.46 + x * (-1.76 + 2.16*x)));
    float closed = 3.18 + x * (-.55 + x * (-1.66 - .58*x));
    float upper = mix(top, closed, uBlink);
    float lower = mix(bottom, closed, uBlink);
    float edge = smoothstep(.0, .15, uBlink) * smoothstep(-1.1, -.87, x)
               * (1. - smoothstep(.87, 1.19, x));
    float fade = smoothstep(top - 3.7, top - .38, y)
               * (1. - smoothstep(bottom + .35, bottom + 3.9, y));
    float aperture = smoothstep(-aa, aa, y - upper) * smoothstep(-aa, aa, lower - y)
                   * smoothstep(.0, 2.*aa, lower - upper);
    float cover = edge * fade * (1. - aperture);

    // Sampled skin color in linear RGB. Retain the scene's PBR lighting
    // while attenuating relief and specular highlights of the hidden eye.
    float shade = 1. - .12*x*x - .102*smoothstep(-.5, 3.7, y);
    shade *= 1. - .16 * exp(-abs(y - top + 1.55) * 2.7);
    shade *= 1. - .115 * exp(-abs(y - lower) * 1.1);
    vec3 lid = vec3(.799, .469, .367) * shade;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuse * lid, cover);
    normal = normalize(mix(normal, normalize(vLidNormal), .95 * cover));
    roughnessFactor = mix(roughnessFactor, .79, cover);

    // Taper the lashes at the corners and soften them at room scale.
    float width = .415 * (.78 + .17*x - .28*x*x);
    float d = abs(y - upper);
    float ink = (1. - smoothstep(max(.0, width-aa), width+aa, d)) * min(1., width/aa);
    ink = (.88*ink + .12*exp(-d*1.25)) * edge * smoothstep(-1., -.65, x);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuse * vec3(.025,.006,.004), ink);
  }
}
`;function rg(i){let e={value:0},t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=function(r,s){t.call(this,r,s),r.uniforms.uBlink=e,r.vertexShader=ig+r.vertexShader.replace("#include <begin_vertex>",hS),r.fragmentShader=`uniform float uBlink;
`+ig+r.fragmentShader.replace("#include <normal_fragment_maps>",fS)},i.customProgramCacheKey=()=>n+"|meshy-lids-v1",i.needsUpdate=!0,e}var Lt=(i,e,t)=>je.smoothstep(t,i,e),{sin:ss,cos:Oa,abs:mu,exp:sg}=Math,og={wave:2.55,jump:1.6,think:3.25,run:3.82,smile:2.8,sad:2.86};function ag(i,e){let t=i.geometry,n=i.material;Z0(t,n),n.normalScale.multiplyScalar(.47),n.map.anisotropy=4,n.metalness=0,n.side=rn;let r=rg(n);cu(n,.59);let s=[];function o(B,N,P,U){let C=new Ji;return C.userData.index=s.length,C.userData.rest=new O(N,P,U),C.position.copy(C.userData.rest),B&&(B.add(C),C.position.sub(B.userData.rest)),s.push(C),C}let a=o(null,0,.516,-.02),l=o(a,0,.72,-.017),c=o(l,0,.947,-.034),h=o(c,0,.993,-.02),u=ng(o,l),f={};for(let B of[-1,1]){let N=o(a,B*.069,.51,-.018),P=o(N,B*.09,.3,-.023),U=o(P,B*.124,.092,-.04);f[B]={thigh:N,shin:P,foot:U}}let d=t.attributes.position.array,g=d.length/3,y=new Uint8Array(g*4),m=new Float32Array(g*4),p=new Float32Array(g*3);function v(B,N,P=N,U=0){let C=B*4;y[C]=N.userData.index,y[C+1]=P.userData.index,m[C]=1-U,m[C+1]=U}for(let B=0,N=0;B<g;B++,N+=3){let P=d[N],U=d[N+1],C=d[N+2];if(U>.975&&U<1.055&&C>.04){let R=sg(-(((mu(P)-.024)/.016)**2+((U-1.0062)/.014)**2))*Lt(.04,.066,C),D=sg(-(((mu(P)-.046)/.019)**2+((U-1.032)/.012)**2))*Lt(.04,.066,C);p[N]=je.clamp(P/.009,-1,1)*.0027*R,p[N+1]=.0048*R+.0021*D,p[N+2]=-95e-5*R+.0011*D}if(!u.weight(B,P,U,C,v))if(U>=.968)v(B,c,h,Lt(.968,.992,U));else if(U>=.913)v(B,l,c,Lt(.913,.968,U));else if(U>=.56)v(B,a,l,Lt(.56,.79,U));else{let{thigh:R,shin:D,foot:V}=f[P<0?-1:1];U>.37?v(B,a,R,(1-Lt(.407,.548,U))*Lt(0,.052,mu(P))):U>.18?v(B,D,R,Lt(.244,.356,U)):v(B,V,D,Lt(.095,.158,U))}}t.setAttribute("skinIndex",new rt(y,4)),t.setAttribute("skinWeight",new rt(m,4)),t.morphTargetsRelative=!0,t.morphAttributes.position=[new rt(p,3)];let _=new Dr(t,n);_.name="Apprentice",_.userData.actor=!0,_.frustumCulled=!1,_.add(a),_.bind(new Nr(s)),_.receiveShadow=!0,e.scale.setScalar(.267),e.rotation.y=.927,e.add(_);let x=dS(e),b={pelvis:a,chest:l,neck:c,head:h,legs:f,hands:u,model:_,shadows:x,eyelid:r};function M(B,N,P,U){Q0(b,B,N,P,U)}let T="idle",E=0,w=!1;function S(B="idle",N=0,P=0,U=!1){a.rotation.x=0;let C=P*.001,R=U?0:ss(C*2.22),D=U?0:ss(C*1.47),V=og[B]||1,H=B==="idle"?0:Lt(0,.49,N)*(1-Lt(V-.55,V,N)),$=B==="run"?H:0,G=B==="think"?H:0,Q=B==="wave"?H:0,J=B==="smile"?H:0,X=B==="sad"?H:0,q=N*10,re=0,j=0;if(B==="jump"){let ne=(N-.52)/.412;re=ne>0&&ne<1?.5*9.81*.412*.412*ne*(1-ne):0,j=.61*Lt(.015,.34,N)*(1-Lt(.34,.52,N))+.45*Lt(.932,1.085,N)*(1-Lt(1.085,1.53,N)),H=1.14*Lt(.31,.67,N)*(1-Lt(.76,1.16,N))-.55*j}let ce=(C+.08)%3.8;r.value=Math.max(U?0:Lt(2.55,2.632,ce)*(1-Lt(2.639,2.755,ce)),X*.76),_.morphTargetInfluences[0]=J+.63*Q+.26*$-.84*X;let Se=1/0;for(let k of[-1,1]){let{thigh:le,shin:ne,foot:se}=f[k],ae=k*ss(q),de=-j-.13*(re/.208)-$*(.46*ae+.29),he=j+.23*(re/.208)+$*(.14-.39*ae+.52*Math.max(0,-k*Oa(q)));le.rotation.x=de,ne.rotation.x=he-de,se.rotation.x=-he;let ve=.21*(1-Oa(de))+.005*ss(de)+.208*(1-Oa(he))+.017*ss(he);Se=Math.min(Se,ve)}let Ne=.03*(1-mu(Oa(q)))*$;a.position.set(.008*$*Oa(q),.516+re-Se+Ne,-.02+.012*j),l.rotation.set(.011+R*.009+.46*j+.125*$+.105*X-.025*J,-.115*$*ss(q)+.016*D,-.016*D+.05*Q-.036*G),c.rotation.set(-.015-.12*j,0,0),h.rotation.set(-.152+.181*G+.175*X-.085*$+.035*J*ss(N*7)-.015*R,-.04+.042*D+.075*G+.035*Q,-.018-.056*G-.118*Q+.093*J+.063*X),u.pose(B,H,N,U?0:C,{}),x.update(re,$)}function I(B,N,P){T=B,E=N,w=P,w?S(B,B==="jump"?.72:B==="run"?.78:1.22,0,!0):S(B,0,N)}function z(B){if(w)return!1;let N=(B-E)*.001;return N>=og[T]&&(T="idle"),S(T,N,B),T!=="idle"}return S("idle",0,0,!0),{model:_,move:M,chest:l,head:h,eyelid:r,shadows:x.parts,pose:S,play:I,update:z,get action(){return T},get still(){return w}}}function dS(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=t.createRadialGradient(128,128,0,128,128,128);for(let[o,a]of[[0,.95],[.36,.81],[.68,.28],[1,0]])n.addColorStop(o,"rgba(49,23,14,"+a+")");t.fillStyle=n,t.fillRect(0,0,256,256);let r=new Qn(e);r.colorSpace=pt;let s=[];for(let o of[0,-1,1]){let a=new st(new an(1,1),new Ut({transparent:!0,depthWrite:!1,map:r}));a.rotation.x=-Math.PI/2,a.position.set(.124*o,.001,o?.023:-.028),a.scale.set(o?.157:.74,o?.275:.42,1),a.userData.shadowPatch=!0,i.add(a),s.push(a)}return{parts:s,update(o,a){s[0].scale.y=.42,s[0].position.z=-.028,s[1].position.set(-.124,.001,.023),s[2].position.set(.124,.001,.023),s[0].material.opacity=.33-o*.84;for(let l=1;l<=2;l++)s[l].material.opacity=.69*(1-Lt(0,.07,o))*(1-a*.85)}}}function pS(i,e){let t=0,n=0;for(let r=0;r<i.length;r+=4)i[r+3]<225||(t++,Math.max(i[r],i[r+1],i[r+2])<(e?20:24)&&n++);return t>=64&&n>t*.55}function lg(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d",{willReadFrequently:!0});return(t,n)=>{if(!e)return!1;try{return e.clearRect(0,0,64,64),e.drawImage(t,0,0,64,64),pS(e.getImageData(0,0,64,64).data,n)}catch{return!1}}}function cg(i,e,t,n){e()&&(i&&(t(),!e())||n())}function ug(i,e,t,n){let r=new Fn(1,1,{depthTexture:new Br(1,1)}),s=new ye,o={rgb:{value:r.texture},distanceMap:{value:r.depthTexture},radius:{value:new ye}},a=new wn({uniforms:o,vertexShader:`varying vec2 tc;
     void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 tc;
     uniform sampler2D rgb;
     uniform highp sampler2D distanceMap;
     uniform vec2 radius;
     void main(){
      float z=texture2D(distanceMap,tc).x;
      if(z>=.99999) discard;
      gl_FragDepth=z;
      float w=smoothstep(.008,.055,abs(z-.39394));
      vec4 c=texture2D(rgb,tc);
      if(w>.01){
        vec2 v=vec2(1.,0.);
        for(int i=0;i<16;i++){
          v=mat2(-.73737,.67549,-.67549,-.73737)*v;
          c+=textureLod(rgb,tc+radius*w*v*sqrt((float(i)+.5)/16.),0.);
        }
        c/=17.;
      }
      gl_FragColor=c;
      #include <colorspace_fragment>
     }`}),l=new st(new an(2,2),a);l.frustumCulled=!1,l.layers.set(1),l.renderOrder=-100,e.traverse(f=>{f.isLight&&f.layers.enable(1)}),n.traverse(f=>f.layers.enable(1));let c=new Ri;c.add(l);let h="",u=navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches;return i.autoClear=!0,function(d,g,y){if(!d||u||innerWidth<=740||innerHeight<=490)return h="",i.render(e,t),!1;i.getDrawingBufferSize(s);let m=[g,s.x,s.y,...t.matrixWorld.elements,...t.projectionMatrix.elements].join(",");if(h!==m||y){r.setSize(s.x,s.y),o.radius.value.set(3.4/innerWidth,3.4/innerHeight).multiplyScalar(Math.min(1.6,t.zoom)),n.visible=!1;try{i.setRenderTarget(r),i.render(e,t),h=y?"":m}finally{i.setRenderTarget(null),n.visible=!0}}t.layers.set(1);try{i.render(c,t),i.autoClear=!1,i.render(e,t)}finally{t.layers.set(0),i.autoClear=!0}return!0}}var hg={sha:"ae5f053bdea6373963d7ec8670636826509333f25ca2ca09e58fbac4ed621033",length:52858632,parts:[{name:"boy-0-7e24153a88.bin",at:0,mode:"gzip",stride:0,length:888},{name:"boy-1-248bd189f8.bin",at:2324,mode:"planes",stride:1,length:1515725},{name:"boy-2-319d493e8a.bin",at:7002324,mode:"planes",stride:1,length:281372},{name:"boy-3-4ed53a742b.bin",at:8213108,mode:"planes",stride:3,length:2879528},{name:"boy-4-5646550b74.bin",at:12759464,mode:"planes",stride:2,length:1901354},{name:"boy-5-9268f89c77.bin",at:15790368,mode:"planes",stride:3,length:3469787},{name:"boy-6-984d0e38ff.bin",at:20336724,mode:"raw",stride:0,length:7e6},{name:"boy-7-fe3c65481d.bin",at:27336724,mode:"raw",stride:0,length:6858792},{name:"boy-8-6ea9a2c7b7.bin",at:34195516,mode:"raw",stride:0,length:1043700},{name:"boy-9-0dd44a760d.bin",at:35239216,mode:"raw",stride:0,length:7e6},{name:"boy-10-c8c4dd56a5.bin",at:42239216,mode:"raw",stride:0,length:7e6},{name:"boy-11-c237a46d02.bin",at:49239216,mode:"raw",stride:0,length:3619416}],triangles:684232};function fg(i,e,t,n,r){let s=e.geometry,o=0;if(i.traverseVisible(l=>{l.isMesh&&l.geometry.attributes.position===s.attributes.position&&(o+=l.geometry.index.count/3)}),o!==2054742||s.attributes.position.count!==1169752||s.attributes.ao.count!==s.attributes.position.count)throw Error("Room geometry failed its integrity check.");let a=e.material;if(a.map.image.width!==4096||a.normalMap.image.width!==4096||a.roughnessMap.image.width!==2048)throw Error("Room texture resolution mismatch.");if(r){let l=r.geometry,c=r.material;if(!r.isSkinnedMesh||!r.parent?.visible||!r.visible||!i.getObjectById(r.id)||l.index.count!==684232*3||l.attributes.position.count!==378863||l.attributes.skinWeight.count!==378863||l.attributes.skinIndex.count!==378863)throw Error("Character integrity check failed.");if(c.map.image.width!==4096||c.normalMap.image.width!==4096||c.roughnessMap.image.width!==2048)throw Error("Character texture resolution mismatch.");if(!r.skeleton.bones.every(h=>h.matrixWorld.elements.every(Number.isFinite)))throw Error("Invalid character transform.")}if(t?.getContext().isContextLost())return"Restoring WebGL 2";if(t?.info.programs?.some(l=>l.diagnostics?.runnable===!1))throw Error("A graphics shader could not run on this device.");if(!n.width||!n.height)throw Error("Empty drawing surface.");return"Three.js  \xB7  "+(t?"WebGL 2":"Software rendering")+"  \xB7  "+o.toLocaleString("en-US")+" room triangles"+(r?"  \xB7  684,232 buddy triangles":"")}function zf(i,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Js||e===Ta){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Js)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var gu=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $f(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ui.extractUrlBase(e);o=Ui.resolveURL(c,this.path)}else o=Ui.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xg){try{o[et.KHR_BINARY_GLTF]=new ld(e)}catch(u){r&&r(u);return}s=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new md(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new Xf;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new cd(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new ud;break;case et.KHR_MESH_QUANTIZATION:o[u]=new hd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function gS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wf=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Xt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new nr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gr(h),c.distance=u;break;case"spot":c=new ga(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Xf=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let r=[];e.color=new ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,pt))}return Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},$f=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(a,a)}return Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],Xt),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},ed=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},rd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},sd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},od=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},ad=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let y=new De,m=new O,p=new Ht,v=new O(1,1,1),_=new er(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,y.compose(m,p,v));for(let x in l)if(x==="_COLOR_0"){let b=l[x];_.instanceColor=new Qi(b.array,b.itemSize,b.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Mt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},xg="glTF",Ba=12,dg={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ba),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ba,s=new DataView(e,Ba),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===dg.JSON){let c=new Uint8Array(e,Ba+o,a);this.content=n.decode(c)}else if(l===dg.BIN){let c=Ba+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=dd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=dd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=xo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let y=d.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}u(d)},a,c,Xt,f)})})}},ud=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},hd=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},xu=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=r-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,y=g-c,m=-2*d+3*f,p=d-f,v=1-m,_=p-f+u;for(let x=0;x!==a;x++){let b=o[y+x+a],M=o[y+x+l]*h,T=o[g+x+a],E=o[g+x]*h;s[x]=v*b+_*M+m*T+p*E}return s}},xS=new Ht,fd=class extends xu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return xS.fromArray(s).normalize().toArray(s),s}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pg={9728:Wt,9729:sn,9984:oc,9985:$s,9986:qr,9987:ei},mg={33071:li,33648:Ds,10497:Yi},Hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yS={CUBICSPLINE:void 0,LINEAR:Ir,STEP:Rr},Vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rn})),i.DefaultMaterial}function os(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _S(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function MS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bS(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gf(t.attributes):e=i.indices+":"+Gf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Gf(i.targets[n]);return e}function Gf(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var wS=new De,md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new da(this.options.manager):this.textureLoader=new xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return os(s,a,r),yi(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Ui.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Hf[r.type],a=xo[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new rt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Hf[r.type],c=xo[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,y,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,_=t.cache.get(v);_||(y=new c(a,p*d,r.count*d/h),_=new Lr(y,d/h),t.cache.add(v,_)),m=new ji(_,l,f%d/h,g)}else a===null?y=new c(r.count*l):y=new c(a,f,r.count*l),m=new rt(y,l,g);if(r.sparse!==void 0){let p=Hf.SCALAR,v=xo[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,b=new v(o[1],_,r.sparse.count*p),M=new c(o[2],x,r.sparse.count*l);a!==null&&(m=new rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=b.length;T<E;T++){let w=b[T];if(m.setX(w,M[T*l]),l>=2&&m.setY(w,M[T*l+1]),l>=3&&m.setZ(w,M[T*l+2]),l>=4&&m.setW(w,M[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=pg[f.magFilter]||sn,h.minFilter=pg[f.minFilter]||ei,h.wrapS=mg[f.wrapS]||Yi,h.wrapT=mg[f.wrapT]||Yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==sn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Dt(y);m.needsUpdate=!0,f(m)}),t.load(Ui.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),yi(u,o),u.userData.mimeType=o.mimeType||SS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new tr,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vs,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let u=r[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Kt);let h=s.alphaMode||Vf.OPAQUE;if(h===Vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Vf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ut&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ye(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ut&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ut){let u=s.emissiveFactor;a.emissive=new ke().setRGB(u[0],u[1],u[2],Xt)}return s.emissiveTexture!==void 0&&o!==Ut&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,pt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),yi(u,s),t.associations.set(u,{materials:e}),s.extensions&&os(r,u,s),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return gg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=bS(c),u=r[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=gg(new gt,c,t),r[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?vS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let y=h[d],m=o[d],p,v=c[d];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Dr(y,v):new st(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Gn.TRIANGLE_STRIP?p.geometry=zf(p.geometry,Ta):m.mode===Gn.TRIANGLE_FAN&&(p.geometry=zf(p.geometry,Js));else if(m.mode===Gn.LINES)p=new Ko(y,v);else if(m.mode===Gn.LINE_STRIP)p=new Fr(y,v);else if(m.mode===Gn.LINE_LOOP)p=new jo(y,v);else if(m.mode===Gn.POINTS)p=new Or(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&MS(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),yi(p,s),m.extensions&&os(r,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&os(r,u[0],s),u[0];let f=new St;s.extensions&&os(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(je.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new En(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new De;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Nr(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],g=r.samplers[d.sampler],y=d.target,m=y.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],y=u[3],m=u[4],p=[];for(let _=0,x=f.length;_<x;_++){let b=f[_],M=d[_],T=g[_],E=y[_],w=m[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let S=n._createAnimationTracks(b,M,T,E,w);if(S)for(let I=0;I<S.length;I++)p.push(S[I])}let v=new fa(s,void 0,p);return yi(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,wS)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Ji:c.length>1?h=new St:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),yi(h,s),s.extensions&&os(n,h,s),s.matrix!==void 0){let u=new De;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new St;n.name&&(s.name=r.createUniqueName(n.name)),yi(s,n),n.extensions&&os(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof on||f instanceof Dt)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];pr[s.path]===pr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(pr[s.path]){case pr.weights:c=hi;break;case pr.rotation:c=fi;break;case pr.translation:case pr.scale:c=di;break;default:switch(n.itemSize){case 1:c=hi;break;case 2:case 3:default:c=di;break}break}let h=r.interpolation!==void 0?yS[r.interpolation]:Ir,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+pr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pd(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof fi?fd:xu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function TS(i,e,t){let n=e.attributes,r=new Vt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){let h=pd(xo[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,l=new O;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=pd(xo[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Zt;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function gg(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=dd[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Qe.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),yi(i,e),TS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?_S(i,e.targets,t):i})}var In=Uint8Array,yo=Uint16Array,ES=Int32Array,yg=new In([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vg=new In([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),AS=new In([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_g=function(i,e){for(var t=new yo(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new ES(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Mg=_g(yg,2),bg=Mg.b,CS=Mg.r;bg[28]=258,CS[258]=28;var Sg=_g(vg,0),RS=Sg.b,$E=Sg.r,yd=new yo(32768);for(ut=0;ut<32768;++ut)ki=(ut&43690)>>1|(ut&21845)<<1,ki=(ki&52428)>>2|(ki&13107)<<2,ki=(ki&61680)>>4|(ki&3855)<<4,yd[ut]=((ki&65280)>>8|(ki&255)<<8)>>1;var ki,ut,ka=(function(i,e,t){for(var n=i.length,r=0,s=new yo(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new yo(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new yo(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=e-i[r],u=o[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[yd[u]>>l]=c}else for(a=new yo(n),r=0;r<n;++r)i[r]&&(a[r]=yd[o[i[r]-1]++]>>15-i[r]);return a}),za=new In(288);for(ut=0;ut<144;++ut)za[ut]=8;var ut;for(ut=144;ut<256;++ut)za[ut]=9;var ut;for(ut=256;ut<280;++ut)za[ut]=7;var ut;for(ut=280;ut<288;++ut)za[ut]=8;var ut,wg=new In(32);for(ut=0;ut<32;++ut)wg[ut]=5;var ut;var IS=ka(za,9,1);var PS=ka(wg,5,1),gd=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ri=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},xd=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},LS=function(i){return(i+7)/8|0},DS=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new In(i.subarray(e,t))};var US=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],si=function(i,e,t){var n=new Error(e||US[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,si),!t)throw n;return n},NS=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new In(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new In(r*3));var c=function(Se){var Ne=t.length;if(Se>Ne){var k=new In(Math.max(Ne*2,Se));k.set(t),t=k}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,y=e.m,m=e.n,p=r*8;do{if(!d){h=ri(i,u,1);var v=ri(i,u+1,3);if(u+=3,v)if(v==1)d=IS,g=PS,y=9,m=5;else if(v==2){var M=ri(i,u,31)+257,T=ri(i,u+10,15)+4,E=M+ri(i,u+5,31)+1;u+=14;for(var w=new In(E),S=new In(19),I=0;I<T;++I)S[AS[I]]=ri(i,u+I*3,7);u+=T*3;for(var z=gd(S),B=(1<<z)-1,N=ka(S,z,1),I=0;I<E;){var P=N[ri(i,u,B)];u+=P&15;var _=P>>4;if(_<16)w[I++]=_;else{var U=0,C=0;for(_==16?(C=3+ri(i,u,3),u+=2,U=w[I-1]):_==17?(C=3+ri(i,u,7),u+=3):_==18&&(C=11+ri(i,u,127),u+=7);C--;)w[I++]=U}}var R=w.subarray(0,M),D=w.subarray(M);y=gd(R),m=gd(D),d=ka(R,y,1),g=ka(D,m,1)}else si(1);else{var _=LS(u)+4,x=i[_-4]|i[_-3]<<8,b=_+x;if(b>r){l&&si(0);break}a&&c(f+x),t.set(i.subarray(_,b),f),e.b=f+=x,e.p=u=b*8,e.f=h;continue}if(u>p){l&&si(0);break}}a&&c(f+131072);for(var V=(1<<y)-1,H=(1<<m)-1,$=u;;$=u){var U=d[xd(i,u)&V],G=U>>4;if(u+=U&15,u>p){l&&si(0);break}if(U||si(2),G<256)t[f++]=G;else if(G==256){$=u,d=null;break}else{var Q=G-254;if(G>264){var I=G-257,J=yg[I];Q=ri(i,u,(1<<J)-1)+bg[I],u+=J}var X=g[xd(i,u)&H],q=X>>4;X||si(3),u+=X&15;var D=RS[q];if(q>3){var J=vg[q];D+=xd(i,u)&(1<<J)-1,u+=J}if(u>p){l&&si(0);break}a&&c(f+131072);var re=f+Q;if(f<D){var j=s-D,ce=Math.min(D,re);for(j+f<0&&si(3);f<ce;++f)t[f]=n[j+f]}for(;f<re;++f)t[f]=t[f-D]}}e.l=d,e.p=$,e.b=f,e.f=h,d&&(h=1,e.m=y,e.d=g,e.n=m)}while(!h);return f!=t.length&&o?DS(t,0,f):t.subarray(0,f)};var FS=new In(0);var OS=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&si(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},BS=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Tg(i,e){var t=OS(i);return t+8>i.length&&si(6,"invalid gzip data"),NS(i.subarray(t,-8),{i:2},e&&e.out||new In(BS(i)),e&&e.dictionary)}var kS=typeof TextDecoder<"u"&&new TextDecoder,zS=0;try{kS.decode(FS,{stream:!0}),zS=1}catch{}var vd={sha:"144b66e24a22c6464395d8e2da0e2e9ede17e2516af7b0a0d4ecb2284a09614a",length:99205888,parts:[{name:"loft-0-84a20c3e39.bin",at:0,mode:"gzip",stride:0,length:848},{name:"loft-1-b766b4e656.bin",at:2260,mode:"planes",stride:1,length:1573561},{name:"loft-2-5d885fc7f2.bin",at:7002260,mode:"planes",stride:1,length:1572691},{name:"loft-3-1c5c8494e0.bin",at:14002260,mode:"planes",stride:1,length:1563747},{name:"loft-4-239e95f156.bin",at:21002260,mode:"planes",stride:1,length:862435},{name:"loft-5-689f704aed.bin",at:24659164,mode:"xyz",stride:3,length:2996662},{name:"loft-6-e0b8a334b4.bin",at:31659160,mode:"xyz",stride:3,length:2968245},{name:"loft-7-ad1596741e.bin",at:38659156,mode:"xyz",stride:3,length:12514},{name:"loft-8-da217dcc21.bin",at:38683876,mode:"uv",stride:2,length:3258579},{name:"loft-9-28f42c3f99.bin",at:45683876,mode:"uv",stride:2,length:1086502},{name:"loft-10-d57e7567b0.bin",at:48033684,mode:"planes",stride:3,length:5581474},{name:"loft-11-a0a8967b2f.bin",at:55033680,mode:"planes",stride:3,length:5631001},{name:"loft-12-0ddcd34f8f.bin",at:62033676,mode:"planes",stride:3,length:21322},{name:"loft-13-e957fc3eba.bin",at:62058396,mode:"raw",stride:0,length:7e6},{name:"loft-14-06add17030.bin",at:69058396,mode:"raw",stride:0,length:7e6},{name:"loft-15-e027095861.bin",at:76058396,mode:"raw",stride:0,length:1599940},{name:"loft-16-2759c5e1aa.bin",at:77658336,mode:"raw",stride:0,length:1650380},{name:"loft-17-818f918fae.bin",at:79308716,mode:"raw",stride:0,length:7e6},{name:"loft-18-75e20c30cb.bin",at:86308716,mode:"raw",stride:0,length:7e6},{name:"loft-19-25553c4d0e.bin",at:93308716,mode:"raw",stride:0,length:5897172}],triangles:2054742};function VS(i,e,t=i.colorSpace){let{width:n,height:r}=i.image,s=new Ur(e,n,r,cn,An,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.anisotropy,t);return s.name=i.name,s.generateMipmaps=i.generateMipmaps,s.flipY=i.flipY,s.needsUpdate=!0,s}function Eg(i,e,t,n,r){let s=document.createElement("canvas");s.width=t,s.height=Math.min(n,128);let o=s.getContext("2d",{willReadFrequently:!0});if(!o)return!1;try{for(let a=0;a<n;a+=s.height){let l=Math.min(s.height,n-a);o.clearRect?.(0,0,t,l),o.drawImage(i,0,a,t,l,0,0,t,l);let c=o.getImageData(0,0,t,l).data,h=!1;for(let u=0;u<c.length;u+=388){let f=c[u],d=c[u+1],g=c[u+2];if(r==="map"){if(c[u+3]===255&&f+d+g>96){h=!0;break}}else if(h=r==="normalMap"?g>=192&&f<235&&d<235:f>=240&&d>=40&&d<=220&&g<=150,!h||c[u+3]!==255)return!1}if(!h)return!1;e.set(c,4*a*t)}return!0}finally{s.width=s.height=1}}async function GS(i,e,t,n,r){let s=i.json,o=s.materials[0],a=o.pbrMetallicRoughness,l=e==="map"?a.baseColorTexture:e==="normalMap"?o.normalTexture:a.metallicRoughnessTexture,c=s.images[s.textures[l.index].source],h=await i.getDependency("bufferView",c.bufferView),u=URL.createObjectURL(new Blob([h],{type:c.mimeType}));try{let f=new Image;return f.src=u,await f.decode(),Eg(f,t,n,r,e)}finally{URL.revokeObjectURL(u)}}async function yu(i,e,t="map"){let n=i[t];if(!n||n.isDataTexture)return;let{width:r,height:s}=n.image,o=new Uint8Array(4*r*s),a=!1;try{a=Eg(n.image,o,r,s,t)}catch{}if(!a)try{a=await GS(e,t,o,r,s)}catch(c){if(t==="map")throw c}if(!a){if(t!=="map")return;throw Error("The room color texture could not be decoded.")}let l=VS(n,o,t==="map"?n.colorSpace:ti);i[t]=l,t==="roughnessMap"&&i.metalnessMap===n&&(i.metalnessMap=l),n.image.close?.(),n.dispose()}function Ag(i,e,t){let{mode:n,stride:r,at:s}=e;if(!r){t.set(i,s);return}let o=i.byteLength/(r*4),a=new Uint32Array(t.buffer,s,i.byteLength/4);for(let l=0;l<r;++l){let c=0,h=o*4*l;for(let u=0;u<o;++u,++h){let f=i[h]|i[h+o]<<8|i[h+2*o]<<16|i[h+3*o]<<24;c=c+(f>>>1^-(f&1))>>>0,a[u*r+l]=c}}if(n==="xyz"||n==="uv"){let l=new Float32Array(t.buffer,s,a.length);for(let c=0;c<a.length;c++){let h=a[c]|0;l[c]=h===-2147483648?-0:n==="uv"&&c%2?1-Math.fround(h/1e6):h/1e6}}}async function _d(i,e=vd){let t=0,n=0,r=e.parts.reduce((c,h)=>c+h.length,0),s=new Uint8Array(e.length);async function o(){for(;t<e.parts.length;){let c=e.parts[t++];for(let h=0;;++h)try{let u=await fetch("./art/"+c.name);if(!u.ok)throw new Error("Model transfer failed ("+u.status+")");let f=new Uint8Array(await u.arrayBuffer());if(f.length!==c.length)throw new Error("Incomplete download");Ag(c.mode==="raw"?f:Tg(f),c,s),n+=c.length,i(n/r*.88);break}catch(u){if(h===2)throw u;await new Promise(f=>setTimeout(f,500+h*800))}}}if(await Promise.all(Array.from({length:5},o)),globalThis.crypto?.subtle&&Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",s)),h=>h.toString(16).padStart(2,"0")).join("")!==e.sha)throw new Error("Model integrity check failed.");i(.91);let a=await new gu().parseAsync(s.buffer,""),l=a.scene.getObjectByProperty("isMesh",!0);if(l.geometry.index.count!==e.triangles*3)throw new Error("Incorrect triangle count.");return e===vd&&await yu(l.material,a.parser),await yu(l.material,a.parser,"normalMap"),await yu(l.material,a.parser,"roughnessMap"),i(.97),l}function Cg(i){let e=i.getContext("2d"),t=document.createElement("canvas"),n=t.getContext("2d"),r=t.width=1152,s=t.height=736,o="",a="";function l(u,f,d,g){n.fillStyle=g,n.beginPath(),n.arc(u,f,d,0,Math.PI*2),n.fill()}function c(u){let f=u.time==="Night",d=u.time==="Sunset",g=u.weather==="Rain",y=u.weather==="Snow",m=f?["#152759","#4563a3","#f9c183","#394482","#212f60","#16244d"]:d?["#9093e2","#ffbd91","#fbe4a8","#b690bd","#946893","#6e5778"]:["#69bcff","#b6e8ff","#fffbce","#88c9d0","#5dad9f","#388779"],p=n.createLinearGradient(0,0,0,s);for(let x=0;x<3;x++)p.addColorStop(x*.5,m[x]);n.fillStyle=p,n.fillRect(0,0,r,s);let v=55,_=()=>(v=v*16807%2147483647)/2147483647;if(f)for(let x=0;x<96;x++)l(r*_(),s*_(),1+_()*5,"#ffefc2");if(!g&&!y){let x=d?538:655,b=d?349:200,M=n.createRadialGradient(x,b,33,x,b,252);M.addColorStop(0,f?"#fff8dd66":"#fffcce"),M.addColorStop(1,"#ffffff00"),n.fillStyle=M,n.fillRect(0,0,r,s),l(x,b,f?48:55,f?"#fffbda":"#fffdee")}for(let x=0;x<12;x++){let b=_()*r,M=_()*s*.51+35,T=_()*40+15;for(let E=-2;E<3;E++)l(b+E*T*.85,M,T*(1.1-.21*Math.abs(E)),f?"#8da2d42a":"#ffffffa0")}for(let x=0;x<3;x++){n.fillStyle=m[3+x],n.beginPath(),n.moveTo(0,s);for(let b=0;b<=r;b+=4){let M=s*(.58+x*.126)+Math.sin(b*.009+3*x)*58+Math.cos(b*.017)*13;n.lineTo(b,M)}n.lineTo(r,s),n.fill();for(let b=0;b<78;b++){let M=r*_(),T=s*(.58+x*.126)+Math.sin(M*.009+3*x)*58+Math.cos(M*.017)*13,E=18+_()*37;l(M,T,E,m[3+x]),l(M,T-8,E*.8,y?"#e4f4ffb5":f?"#788cd112":"#fffcb728")}if(x===1)for(let b=0;b<4;b++){let M=130+b*286,T=527+Math.cos(b*2)*50;n.fillStyle=f?"#5a567c":"#ffefc9",n.fillRect(M,T,96,76),n.fillStyle=f?"#342f54":"#d97653",n.beginPath(),n.moveTo(M-16,T),n.lineTo(M+47,T-58),n.lineTo(M+110,T),n.fill(),n.fillStyle=f?"#ffe097":"#6e8aa5",n.fillRect(M+15,T+20,19,27),n.fillRect(M+61,T+20,19,27)}}u.weather!=="Clear"&&(n.fillStyle=g?"#61799385":y?"#dbeeff66":"#bfc4df69",n.fillRect(0,0,r,s)),a=""}function h(u,f){let d=f.time+f.weather,g=Math.min(2,devicePixelRatio),y=innerWidth,m=innerHeight;d!==o&&(c(f),o=d);let p=[y,m,...u.matrixWorld.elements,...u.projectionMatrix.elements].join("|");if(a===p)return;a=p,(i.width!==Math.round(g*y)||i.height!==Math.round(g*m))&&(i.width=Math.round(g*y),i.height=Math.round(g*m));let v=(M,T)=>{let E=new O(-.935,M,T).project(u);return new ye((E.x+1)*y*.5,(1-E.y)*m*.5)},_=v(.259,.692),x=v(.259,.066),b=v(-.154,.692);e.resetTransform(),e.clearRect(0,0,i.width,i.height),e.scale(g,g),e.transform((x.x-_.x)/r,(x.y-_.y)/r,(b.x-_.x)/s,(b.y-_.y)/s,_.x,_.y),e.drawImage(t,0,0)}return h}var WS={Day:["#98d4fb","#c4e9ff","#e9f7ff","#fffcf4","#c2e5fc"],Sunset:["#979fe7","#f3b8bc","#ffe4ba","#fff0d7","#f89a98"],Night:["#142453","#2d4784","#526daf","#8296cb","#3d5490"]},XS=(i,e,t)=>"#"+new ke(i).lerp(new ke(t),e).getHexString();function Rg(i,e,t,n,r,s,o,a){i.save(),i.translate(e,t),i.scale(a?-n:n,n),i.globalAlpha=o;let l=i.createLinearGradient(0,-.45,0,.15);l.addColorStop(0,r),l.addColorStop(.55,r),l.addColorStop(1,s),i.fillStyle=l,i.beginPath(),i.moveTo(-1,.11),i.bezierCurveTo(-1.08,-.03,-.91,-.17,-.73,-.15),i.bezierCurveTo(-.7,-.36,-.52,-.42,-.38,-.38),i.bezierCurveTo(-.28,-.75,.27,-.71,.32,-.3),i.bezierCurveTo(.5,-.43,.71,-.28,.71,-.1),i.bezierCurveTo(.86,-.16,1.06,0,.98,.1),i.bezierCurveTo(.88,.24,.57,.18,.48,.2),i.bezierCurveTo(.29,.31,-.1,.29,-.22,.25),i.bezierCurveTo(-.5,.32,-.85,.23,-1,.11),i.fill(),i.restore()}function qS(i,e,t,n,r){i.save(),i.translate(e,t),i.scale(n*.8,n),i.fillStyle=r,i.beginPath();for(let s=0;s<4;s++)i.moveTo(0,-1),i.quadraticCurveTo(.1,-.09,1,0),i.lineTo(0,0),i.closePath(),i.rotate(Math.PI/2);i.fill(),i.restore()}function Ig(i,e){let t=i.getContext("2d"),n=e.getContext("2d"),r,s,o="",a=!1,l=0,c=0,h=0,u=!1,f=new Ri,d=new En(-1,1,1,-1,.1,20);d.position.z=5,d.updateMatrixWorld();let g=720,y=new Float32Array(g*3),m=[],p=new O,v=198,_=()=>(v=v*16807%2147483647)/2147483647;for(let T=0;T<g;T++)m.push([_(),_(),_(),_()*Math.PI*2]);let x=new Or(new gt().setAttribute("position",new rt(y,3)),new tr({size:2,color:16777215}));f.add(x);function b(T){r=innerWidth,s=innerHeight;let E=Math.min(2,devicePixelRatio||1);for(let R of[i,e])R.width=Math.floor(r*E),R.height=Math.floor(s*E),R.getContext("2d").setTransform(E,0,0,E,0,0);o=T.weather,a=T.time==="Night",l={Clear:0,Cloudy:.58,Rain:.85,Snow:.51}[o],u=o==="Snow";let w=WS[T.time],[S,I,z,B,N]=w.map((R,D)=>XS(R,l,a?["#121c36","#29395c","#536582","#7385a3","#364368"][D]:["#7897b8","#adc5db","#deebfa","#edf4ff","#b5c9dc"][D])),P=t.createLinearGradient(0,0,0,s);P.addColorStop(0,S),P.addColorStop(.53,I),P.addColorStop(1,z),t.fillStyle=P,t.fillRect(0,0,r,s);let U=t.createRadialGradient(.27*r,.19*s,0,.27*r,.19*s,.62*r);U.addColorStop(0,"rgba(255,255,238,"+(a?.08:.37*(1-l))+")"),U.addColorStop(1,"rgba(255,255,251,0)"),t.fillStyle=U,t.fillRect(0,0,r,s);let C=Math.min(r,s*1.66);if(a){for(let R=0;R<155;R++){let[D,V,H]=m[R];t.globalAlpha=(1-l*.85)*(.26+H*.64),t.beginPath(),t.arc(D*r,V*s,.4+H*1.1,0,7),t.fillStyle="#fff9db",t.fill()}t.globalAlpha=1}for(let[R,D,V,H,$]of[[.024,.34,.115,.75,0],[.93,.243,.093,.68,1],[.82,.33,.037,.51,0],[.157,.235,.037,.55,1],[-.034,.704,.17,.49,1],[1,.657,.126,.59,0],[.225,.976,.15,.51,1],[.815,.981,.157,.52,0],[.021,.95,.218,.91,0],[.991,.974,.222,.92,1]])Rg(t,R*r,D*s,C*V,B,N,H,$);if(l>0)for(let[R,D,V]of[[.21,.1,.13],[.56,.11,.2],[.78,.06,.16],[.18,.43,.21],[.84,.53,.19]])Rg(t,R*r,D*s,C*V,B,N,l*.7,!0);t.globalAlpha=.87;for(let[R,D,V]of[[.205,.14,8],[.102,.56,11],[.078,.596,4],[.125,.78,7],[.826,.09,7],[.868,.375,10],[.899,.407,5],[.887,.742,8],[.757,.85,7],[.275,.83,5],[.626,.114,5]])qS(t,R*r,D*s,V*(r<600?.68:1),V===7?"#ffed9f":"white");for(let R=0;R<44;R++){let[D,V,H]=m[311+R];t.beginPath(),t.arc(D*r,V*s,.6+H*1.75,0,7),t.fillStyle="#ffffffb8",t.fill()}t.globalAlpha=1,n.clearRect(0,0,r,s),(o==="Rain"||u)&&M(performance.now(),!0)}function M(T,E=!1){if(!u&&o!=="Rain"||!E&&T-h<32)return;h=T,c=T*.001,n.clearRect(0,0,r,s);let w=Math.min(g,Math.floor(r*s/(u?2450:1750)));n.lineWidth=1.35,n.lineCap="round",n.strokeStyle=a?"#beddff":"#f7fbff",n.fillStyle="#fff";let S=x.geometry.attributes.position;for(let I=0;I<w;I++){let[z,B,N,P]=m[I],U=(B+c*(u?.061:.79)*(.58+N))%1,C=(z+1+(u?.036*Math.sin(P+c*.95):-.09*U))%1;S.setXYZ(I,C*2-1,1.05-2.1*U,.5-N),p.fromBufferAttribute(S,I).project(d);let R=(p.x+1)*r*.5,D=(1-p.y)*s*.5;n.globalAlpha=(u?.45:.23)+N*.47,n.beginPath(),u?(n.arc(R,D,.9+N*2.5,0,7),n.fill()):(n.moveTo(R,D),n.lineTo(R-1.2-N*2.4,D+7+N*15),n.stroke())}}return{draw:b,tick:M}}var as=je.clamp,Pg={tx:.004,ty:-.023,tz:.006,detail:0,box:1,span:1},Md={...Pg,az:.651,el:.46,zoom:1,px:0,py:0},vu={...Pg,az:.895,el:.176,zoom:1,px:0,py:0};function Lg(i,e,t,n,r){let s=new Map,o=new O,a=new O,l=!0,c=!1,h=!1,u="",f={read:{tx:.04,ty:-.19,tz:-.26,az:1.48,el:.45,box:.46,span:.38},play:{tx:-.42,ty:-.158,tz:.3,az:.96,el:.33,box:.49,span:.4},rest:{tx:-.569,ty:-.166,tz:-.503,az:1.334,el:.159,box:.426,span:.46},slide:{tx:-.554,ty:-.041,tz:-.195,az:.62,el:.245,box:.862,span:.82}},d={...vu},g={...vu},y=!1,m,p,v,_=!1,x;function b(){e.userData.portrait=l;let P=!l&&d.detail>.5;e.userData.detail!==P&&(document.body.classList.toggle("close-up",P),e.userData.detail=P);let U=innerWidth,C=innerHeight,R=U<661&&C>490,D=C<=490,V=d.az,H=Math.min(1.49,d.el+(1-d.detail)*(!l&&R?Math.min(.24,Math.max(0,C/U-1.15)*.26):0)),$=Math.sin(V)*Math.cos(H),G=Math.sin(H),Q=Math.cos(V)*Math.cos(H),J=Math.abs(Math.cos(V))*1.93+Math.abs(Math.sin(V))*1.76,X=(Math.abs(Math.sin(V))*1.93+Math.abs(Math.cos(V))*1.76)*Math.sin(H)+.842*Math.cos(H),q=D?78:R?229:Math.min(177,Math.max(156,C*.195)),re=C-(D?128:R?267:Math.max(222,C*.298)),j=l?Math.min(Math.max(C*.42,re)/.33,(U-24)/.257):Math.min((U-(R?20:D?104:Math.max(142,U*.135)))/J,Math.max(96,C-q)/X);if(d.detail){let ne=Math.max(90,C-(D?90:R?C>760?360:304:172)),se=U-Math.min(U*.21,R?36:126);j=je.lerp(j,Math.min(ne/d.box,se/d.span),d.detail)}let ce=U<=740&&C>490,Se=e.userData.growth||1;l&&(j/=Se),c?j=(ce?Math.min(.231*C,.49*U):Math.min(C*.593,U*.456))/(.32*Se):h&&(j=(ce?Math.min(.226*C,(C*.392-62)/1.22,.5*U):Math.min(.52*C,.52*U))/.32),e.left=-U/(2*j),e.right=-e.left,e.top=C/(2*j),e.bottom=-e.top,e.zoom=d.zoom,e.position.set(4*$,4*G,4*Q),e.lookAt(0,0,0);let Ne=a.set(1,0,0).applyQuaternion(e.quaternion),k=o.set(0,1,0).applyQuaternion(e.quaternion),le=l?0:je.lerp(R?31:D?19:Math.min(30,C*.034),R?C>760?14:-13:0,d.detail)/j;if(e.position.addScaledVector(Ne,-d.px).addScaledVector(k,d.py-le/d.zoom).add(new O(d.tx,d.ty,d.tz)),c||h){let ne=h?(ce?.214:.215)*U:ce?.175*U:.835*U,se=h?(ce?.388:.86)*C:ce?C-Math.min(10,C*.016):C*.92;e.position.add(new O(-.124,-.3045,-.086)),e.position.addScaledVector(Ne,(U*.5-ne)/j),e.position.addScaledVector(k,(se-C*.5)/j)}else if(l){let ne=D?-.007:R?.002:-.002,se=.125*Math.min(1,Math.max(0,(d.zoom-1)*.94));e.position.add(new O(-.124,-.144+ne+se+.16*(Se-1),-.086))}e.updateProjectionMatrix(),e.updateMatrixWorld(!0),document.querySelector("#plus").disabled=d.zoom>4.99,document.querySelector("#minus").disabled=d.zoom<.78}function M(P){r&&(clearTimeout(x),Object.assign(d,g),b(),t(P),P&&(x=setTimeout(()=>t(!1),170)))}function T(){g.zoom=as(g.zoom,.77,5),g.az=as(g.az,.015,Math.PI/2-.015),g.el=as(g.el,l?.09:.1,l?.9:1.49);let P=(l?.35:1.45)*Math.max(0,1-1/g.zoom);g.px=as(g.px,-P,P),g.py=as(g.py,-P,P)}function E(P=!1){if(T(),r){M(P);return}if(_)return;_=!0;let U=performance.now();function C(R){let D=1-Math.exp(-Math.max(9,R-U)/65);U=R,_=!1;for(let V in g)d[V]=je.lerp(d[V],g[V],D),Math.abs(d[V]-g[V])<8e-5?d[V]=g[V]:_=!0;b(),t(!1),_&&requestAnimationFrame(C)}requestAnimationFrame(C)}function w(P,U=innerWidth/2,C=innerHeight/2,R=!1){let D=g.zoom;g.zoom=as(D*P,.77,5);let V=(1/g.zoom-1/D)*(e.right-e.left)/innerWidth;g.px+=(U-innerWidth*.5)*V,g.py+=(C-innerHeight*.5)*V,E(R)}function S(){let[P,U]=s.values();return U?[(P.x+U.x)/2,(P.y+U.y)/2,Math.hypot(P.x-U.x,P.y-U.y)]:[P.x,P.y,0]}i.onpointerdown=P=>{P.preventDefault(),i.setPointerCapture(P.pointerId),s.set(P.pointerId,{x:P.clientX,y:P.clientY}),[m,p,v]=S(),y=s.size>1},i.onpointermove=P=>{if(!s.has(P.pointerId))return;s.set(P.pointerId,{x:P.clientX,y:P.clientY});let[U,C,R]=S(),D=U-m,V=C-p;if(!(!y&&Math.abs(D)+Math.abs(V)<4)){if(y=!0,R||P.shiftKey||P.buttons===2){let H=(e.right-e.left)/innerWidth/d.zoom;g.px+=H*D,g.py+=H*V,R&&v?w(R/v,U,C,!0):E(!0)}else g.az-=D*.0057,g.el+=V*.005,E(!0);m=U,p=C,v=R}},i.onpointerup=i.onpointercancel=P=>{s.delete(P.pointerId)&&(s.size?[m,p,v]=S():!y&&P.type==="pointerup"&&n(P.clientX,P.clientY))},i.oncontextmenu=P=>P.preventDefault(),i.onwheel=P=>{P.preventDefault(),w(Math.exp(-as(P.deltaY*(P.deltaMode?16:1),-150,150)*.0019),P.clientX,P.clientY,!0)};let I=()=>{u="",N.onReset?.(),Object.assign(g,l?vu:Md),E()};function z(P,U){let C=f[P]&&U!=="Walking"&&U!=="Looking around"?P:"";l||C===u||(u=C,Object.assign(g,Md,C?{...f[C],detail:1}:{}),E())}function B(P){c=P==="board",h=P==="journal",l=P!=="room",u="",clearTimeout(x),s.clear(),Object.assign(d,l?vu:Md),Object.assign(g,d),b(),t(!1)}i.ondblclick=P=>{if(g.zoom>1.6)I();else if(l)Object.assign(g,{zoom:2.35,px:0,py:0}),E();else{let U=(e.right-e.left)/innerWidth/d.zoom;g.px+=(innerWidth/2-P.clientX)*U,g.py+=(innerHeight/2-P.clientY)*U,g.zoom=2.3,E()}},document.querySelector("#plus").onclick=()=>w(1.35),document.querySelector("#minus").onclick=()=>w(1/1.35),document.querySelector("#reset").onclick=I,window.addEventListener("keydown",P=>{if(!(c||h||document.querySelector("dialog[open]")||P.altKey||P.ctrlKey||P.metaKey)){switch(P.key){case"ArrowRight":g.az+=.16;break;case"ArrowLeft":g.az-=.16;break;case"ArrowUp":g.el+=.13;break;case"ArrowDown":g.el-=.13;break;case"Home":return I();case"=":case"+":return w(1.3);case"-":return w(1/1.3);default:return}P.preventDefault(),E()}});let N={fit:b,reset:I,setView:B,frame:z,useSoftware(){r=!0},scale:()=>e.zoom*innerHeight/(e.top-e.bottom)};return b(),N}function Dg(i){let e=i.attributes.position.array,t=i.index.array,n=e.length/3,r=new Uint8Array(n),s=new Uint8Array(t.length/3);for(let c=0,h=0;c<t.length;c+=3,h++){let u=t[c],f=t[c+1],d=t[c+2],g=u*3,y=f*3,m=d*3,p=1;if(e[g]<-.48&&e[g+2]<-.08){let v=(e[g]+e[y]+e[m])/3,_=(e[g+1]+e[y+1]+e[m+1])/3,x=(e[g+2]+e[y+2]+e[m+2])/3;v<-.485&&v>-.85&&x<-.115&&x>-.757&&_>-.019&&_<.351&&!(v>-.56&&_>.337)&&(p=2,s[h]=1)}r[u]|=p,r[f]|=p,r[d]|=p}let o=new Map;for(let c=0;c<n;c++)r[c]===3&&o.set(c,n+o.size);for(let[c,h]of Object.entries(i.attributes)){let u=h.array,f=h.itemSize,d=new u.constructor((n+o.size)*f);d.set(u);for(let[g,y]of o)for(let m=0;m<f;m++)d[y*f+m]=u[g*f+m];i.setAttribute(c,new rt(d,f,h.normalized))}for(let c=0;c<s.length;c++)if(s[c])for(let h=c*3;h<c*3+3;h++)r[t[h]]===3&&(t[h]=o.get(t[h]));let a=i.attributes.position.array,l=i.attributes.normal.array;for(let c=0,h=0;c<a.length;c+=3,h++){let u=a[c],f=a[c+1],d=a[c+2];if(h>=n||r[h]===2){a[c+2]=-.757+(d+.757)*.7;let g=Math.hypot(l[c],l[c+1],l[c+2]/.7)||1;l[c]/=g,l[c+1]/=g,l[c+2]/=.7*g}else if(u>-.854&&u<-.507&&d>-.184&&d<-.15&&f>-.056&&f<0){let g=Math.min(1,Math.max(0,(u+.744)/.018)),y=-.056+.264*(f+.056);a[c+1]=y+(f-y)*g}else if(u<-.84&&u>-.869&&f>.191&&f<.249&&d>-.326&&d<-.134)a[c]=-.862+.045*(u+.862);else if(u>-.84&&u<-.354&&d>-.319&&d<-.17&&f<-.01){let g=u<-.737?-.039-.138*(u+.737):u<-.6?-.039-.825*(u+.737):u<-.4?-.152-.765*(u+.6):-.305-.29*(u+.4),y=f-g,m=Math.min(.32,Math.max(0,(-u-.361)*.81));if(Math.abs(y)<.042){let p=Math.min(1,(.042-Math.abs(y))/.014);a[c+1]-=m*(d+.248)*p}}}i.index.needsUpdate=!0}function $S(){let i=[[.698,.6919],[.649,.6919],[.595,.6919],[.541,.6919],[.489,.6918],[.449,.6844],[.414,.6615],[.3915,.626],[.3837,.585],[.3916,.5445],[.414,.5107],[.449,.4873],[.489,.4794],[.532,.4792],[.585,.4792],[.643,.4793],[.681,.4806],[.718,.492],[.754,.514],[.779,.539],[.796,.57],[.803,.6],[.801,.632],[.79,.657],[.768,.676],[.735,.6885]].map(([l,c])=>new O(l,0,c)),e=new Ii(i,!0);e.arcLengthDivisions=1024,e.updateArcLengths();let t=e.getLength(),n=512,r=e.getSpacedPoints(n),s=t/n;function o(l,c){let h=(l%t+t)%t/s,u=Math.min(n-1,Math.floor(h));return c.lerpVectors(r[u],r[u+1],h-u)}function a(l,c){let h=new O(l,0,c),u=new O,f=1/0,d=0;for(let g=0;g<n;g++){u.subVectors(r[g+1],r[g]);let y=je.clamp(((l-r[g].x)*u.x+(c-r[g].z)*u.z)/u.lengthSq(),0,1),m=u.multiplyScalar(y).add(r[g]).distanceToSquared(h);m<f&&(f=m,d=(g+y)*s)}return d}return{sample:o,nearest:a,length:t}}function YS(i){let e=[],t=[],n=[],r=[],s=[[-.0145,-.3334,9726280],[-.0145,-.33045,12357736],[-.0124,-.33027,14793101],[-.0094,-.33027,13872e3],[-.0087,-.33056,9004609],[-.0067,-.33056,8938308],[-.006,-.33027,14858632],[.006,-.33027,14858632],[.0067,-.33056,8938308],[.0087,-.33056,9004609],[.0094,-.33027,13872e3],[.0124,-.33027,14793101],[.0145,-.33045,12357736],[.0145,-.3334,9726280]].map(([g,y,m])=>[g,y,new ke(m)]),o=new O,a=new O,l=new O,c=280,h=s.length;for(let g=0;g<c;g++){let y=i.length*g/c;i.sample(y,o),i.sample(y+.002,a).sub(i.sample(y-.002,l)).normalize();let m=g%20===0?.69:1;for(let p=0;p<h;p++){let[v,_,x]=s[p];if(e.push(o.x-a.z*v,_,o.z+a.x*v),t.push(x.r*m,x.g*m,x.b*m),n.push((p+.5)/h,(g+.5)/c),p+1<h){let b=g*h+p,M=(g+1)%c*h+p;r.push(b,b+1,M,M,b+1,M+1)}}}let u=new gt;u.setAttribute("position",new nt(e,3)),u.setAttribute("color",new nt(t,3)),u.setAttribute("uv",new nt(n,2)),u.setIndex(r),u.computeVertexNormals();let f=new st(u,new Nt({vertexColors:!0,roughness:.86}));f.name="Beech rail inlay";let d=new Uint8ClampedArray(h*c*4);for(let g=0;g<t.length/3;g++){let y=new ke().fromArray(t,g*3).convertLinearToSRGB();d.set([y.r*255,y.g*255,y.b*255,255],g*4)}return f.material.userData.lookup={data:d,width:h,height:c},f.receiveShadow=!0,f}function ZS(i){let e=i.geometry,t=e.index.array,n=e.attributes.position.array,r=[[],[],[],[]],s=0;for(let o=0;o<t.length;o+=3){let a=t[o]*3;if(n[a+1]<-.308&&n[a+1]>-.3354&&n[a]>.53&&n[a]<.717&&n[a+2]>.455&&n[a+2]<.713){let l=t[o+1]*3,c=t[o+2]*3;if(n[a+1]+n[l+1]+n[c+1]>-.33042*3){let h=(n[a]+n[l]+n[c])/3,u=(n[a+2]+n[l+2]+n[c+2])/3,f=u>.675&&u<.708&&h>.538&&h<.712?h<.5996?0:h<.6503?1:2:u>.46&&u<.496&&h>.575&&h<.651?3:-1;if(f>=0){r[f].push(t[o],t[o+1],t[o+2]);continue}}}s!==o&&(t[s]=t[o],t[s+1]=t[o+1],t[s+2]=t[o+2]),s+=3}return e.setIndex(new rt(t.subarray(0,s),1)),r.map((o,a)=>{let l=new gt;for(let[f,d]of Object.entries(e.attributes))l.setAttribute(f,d);l.setIndex(o);let c=new Vt,h=new O;for(let f of o)c.expandByPoint(h.fromArray(n,3*f));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new Zt);let u=new st(l,i.material);return u.name=["Red engine","Gold coach","Rose coach","Blue engine"][a],u.castShadow=i.castShadow,u.receiveShadow=i.receiveShadow,u})}function Ug(i,e){let t=$S(),n=ZS(i),r=new St;r.name="Wooden railway",r.add(YS(t),...n),e.add(r);let s=n.map((E,w)=>{let S=[.571,.625,.678,.613][w],I=w===3?.4786:.69165;return{mesh:E,x:S,z:I,start:t.nearest(S,I),flipped:w===3}}),o=new er(new ui(.0084,10,6),new Nt({color:9193003,roughness:.71}),2);o.name="Carriage couplers",o.instanceMatrix.setUsage(Vc),o.frustumCulled=!1,o.visible=!1,r.add(o);let a=new De().makeScale(1,.57,1),l=new O,c=new O,h=new O,u=new O(s[0].x,-.314,s[0].z),f=new O,d=new Mt,g=new er(new ua(1,1),new Ut({color:16775661,transparent:!0,opacity:.48,depthWrite:!1}),6);g.name="Little steam clouds",g.frustumCulled=!1,g.instanceMatrix.setUsage(Vc),g.count=0,r.add(g);let y=Array.from({length:6},()=>({p:new O,age:1})),m=!1,p=0,v=0,_=0,x=0;function b(){for(let E of s){let w=E.start+v;t.sample(w,l),t.sample(w+.021,c).sub(t.sample(w-.021,h)).normalize();let S=E.flipped?c.x:-c.x,I=E.flipped?-c.z:c.z;E.mesh.rotation.y=Math.atan2(I,S),E.mesh.position.set(l.x-S*E.x-I*E.z,0,l.z+I*E.x-S*E.z),E===s[0]&&(u.copy(l),u.y=-.314,f.copy(u).addScaledVector(c,.012),f.y+=.003)}for(let E=0;E<2;E++){let w=E===0?.5996:.6503,S=s[E].mesh,I=s[E+1].mesh;l.set(w,-.325,.69165).applyQuaternion(S.quaternion).add(S.position),h.set(w,-.325,.69165).applyQuaternion(I.quaternion).add(I.position),o.setMatrixAt(E,a.setPosition(l.lerp(h,.5)))}o.visible=!0,o.instanceMatrix.needsUpdate=!0}function M(E){if(!m&&!p&&!g.count)return!1;let w=je.clamp(E,0,.12),S=m?.184:0;p+=je.clamp(S-p,-w*.55,w*.42),p>0&&(v=(v+w*p)%t.length,b(),_-=w,_<=0&&p>.03&&(y[x].p.copy(f),y[x].age=0,x=(x+1)%y.length,_=.19));let I=0;for(let z of y){if(z.age>=1)continue;let B=Math.min(1,z.age+=w/.9);d.position.copy(z.p),d.position.x+=.011*B*B,d.position.y+=.061*B,d.scale.setScalar((.003+.008*B)*(1-B*B*B*B)),d.updateMatrix(),g.setMatrixAt(I++,d.matrix)}return g.count=I,g.instanceMatrix.needsUpdate=!0,!0}function T(){m=!1,p=v=_=x=0;for(let E of s)E.mesh.position.set(0,0,0),E.mesh.rotation.y=0;u.set(s[0].x,-.314,s[0].z);for(let E of y)E.age=1;o.visible=!1,g.count=0}return{toggle(){return m=!m,m},update:M,reset:T,getPosition(){return u.clone()}}}function Ng(i,e,t){let n=i,r=e,s=t,o=320,a=144,l=288,c=160,h=new Uint8Array(o*a*l),u=new Uint8Array(h.length),f=new Uint32Array(h.buffer),d=new Uint32Array(u.buffer);for(let y=0;y<n.length;y+=3){let m=n[y]*c+o/2,p=n[y+1]*c+a/2,v=n[y+2]*c+l/2;h[(m|0)+o*((p|0)+a*(v|0))]=60}for(let y=0;y<s.length;y+=3){let m=s[y]*3,p=s[y+1]*3,v=s[y+2]*3,_=(n[p]-n[m])*c,x=(n[p+1]-n[m+1])*c,b=(n[p+2]-n[m+2])*c,M=(n[v]-n[m])*c,T=(n[v+1]-n[m+1])*c,E=(n[v+2]-n[m+2])*c,w=Math.max(Math.abs(_),Math.abs(x),Math.abs(b),Math.abs(M),Math.abs(T),Math.abs(E));if(w<.9)continue;let S=n[m]*c+o/2,I=n[m+1]*c+a/2,z=n[m+2]*c+l/2,B=Math.ceil(w*1.2),N=1/B;for(let P=0;P<=B;P++){let U=P*N;for(let C=P===0?1:0;C<=B-P;C++){let R=C*N;h[(S+U*_+R*M|0)+o*((I+U*x+R*T|0)+a*(z+U*b+R*E|0))]=60}}}let g=new Float32Array(n.length/3);for(let y=0;y<5;y++){let m=o*a,p=m*l,v=h;if(y>0){for(let N=0;N<p;N+=o)v[N]=v[N+o-1]=0;for(let N=0;N<p;N+=m)v.fill(0,N,N+o),v.fill(0,N+m-o,N+m);u.fill(0,0,m),u.fill(0,p-m,p)}let _=o>>>2,x=m>>>2,b=p>>>2,M=1061109567,T=33686018;for(let N=1;N<b-1;N++){let P=f[N],U=P<<8|f[N-1]>>>24,C=P>>>8|f[N+1]<<24;d[N]=U+P+P+C+T>>>2&M}for(let N=_;N<b-_;N++)f[N]=d[N-_]+2*d[N]+d[N+_]+T>>>2&M;for(let N=x;N<b-x;N++)d[N]=f[N-x]+2*f[N]+f[N+x]+T>>>2&M;let E=[.37,.32,.25,.18,.12][y],w=c/(1<<y),S=o/2-.5,I=a/2-.5,z=l/2-.5;for(let N=0,P=0;N<g.length;N++,P+=3){let U=n[P]*w+S+r[P]*1.85,C=n[P+1]*w+I+r[P+1]*1.85,R=n[P+2]*w+z+r[P+2]*1.85;if(U<0||U>=o-1||C<0||C>=a-1||R<0||R>=l-1)continue;let D=U|0,V=C|0,H=R|0,$=U-D,G=C-V,Q=R-H,J=D+o*V+m*H,X=J+m,q=((u[J]*(1-$)+u[J+1]*$)*(1-G)+(u[J+o]*(1-$)+u[J+o+1]*$)*G)*(1-Q)+((u[X]*(1-$)+u[X+1]*$)*(1-G)+(u[X+o]*(1-$)+u[X+o+1]*$)*G)*Q;g[N]+=E*Math.max(0,4*q-16)}if(y===4)break;let B=0;for(let N=0;N<l;N+=2)for(let P=0;P<a;P+=2)for(let U=N*m+P*o,C=U+o;U<C;U+=2){let R=U+m,D=u[U]+u[U+1]+u[U+o]+u[U+o+1]+u[R]+u[R+1]+u[R+o]+u[R+o+1];v[B++]=Math.min(60,D+2>>2)}o>>=1,a>>=1,l>>=1}for(let y=0;y<g.length;y++)g[y]=.35+.65*Math.exp(-g[y]/100);return g}var ls=Math.PI,bd=(...i)=>new O(...i);function Sd(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Qn(n);return r.colorSpace=pt,r.anisotropy=4,r}function KS(){return Sd(1536,1536,(i,e)=>{i.translate(e/2,e/2),i.fillStyle="#c49d72",i.fillRect(-e/2,-e/2,e,e);let t=9,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<94;r++){let s=r*8.25+2;i.lineWidth=8.5,i.strokeStyle=r>=90||r===79||r===77||r===67||r===14||r===17?"#784832":r>=69&&r<=76?"#b27642":r===89||r===80||r===68||r===66?"#fff1cd":r%5===0?"#d6ab72":"#ebc990",i.beginPath(),i.arc(0,0,s,0,2*ls),i.stroke();let o=Math.ceil(ls*2*s/6);for(let a=0;a<o;a++){let l=ls*2*a/o,c=Math.cos(l),h=Math.sin(l),u=r%2===0?1:-1;for(let f=0;f<2;f++)i.lineWidth=f===0?3.5:2.2,i.strokeStyle=f===0?"rgba(66,30,0,"+(.16+.23*n())+")":"rgba(255,249,220,"+(.22+.3*n())+")",i.beginPath(),i.moveTo((s-4)*c+(-f+3*u)*h,(s-4)*h+(f-3*u)*c),i.lineTo((s+4)*c+(-f-3*u)*h,(s+4)*h+(f+3*u)*c),i.stroke()}}for(let r=0;r<40;r++)i.rotate(ls/20),i.beginPath(),i.moveTo(574,0),i.lineTo(598,-28),i.lineTo(622,0),i.lineTo(598,28),i.closePath(),i.strokeStyle="#fff1cbad",i.lineWidth=8,i.stroke()})}function jS(){return Sd(384,216,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#153981"),n.addColorStop(1,"#83ccf2"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#fffddf";for(let r=0;r<21;r++)i.fillRect(r*83%e,r*43%130,3+r%5,3+r%5);i.fillStyle="#ffdf5c",i.translate(e/2,96),i.beginPath();for(let r=0;r<10;r++){let s=r%2?32:66;i.lineTo(Math.sin(r*ls/5)*s,-Math.cos(r*ls/5)*s)}i.closePath(),i.fill(),i.fillStyle="#624621",i.fillRect(-16,-7,7,13),i.fillRect(10,-7,7,13),i.translate(-e/2,-96);for(let r=0;r<2;r++){i.fillStyle=["#5e7ede","#4ac7b5"][r];for(let s=0;s<=e;s+=4){let o=42+23*Math.sin(s*.02+r*2)-18*r;i.fillRect(s,216-o,5,o)}}})}function Fg(i,e){let t=i.geometry,n=i.material;i.name="Wonderland loft",i.receiveShadow=!0,i.castShadow=!0,Dg(t);let r=Ng(t.attributes.position.array,t.attributes.normal.array,t.index.array);t.setAttribute("ao",new rt(r,1)),n.map.anisotropy=8,n.normalScale.set(.5,.5);let s={value:1},o={value:.64},a={value:new ke("#ffdea1")};n.onBeforeCompile=P=>{Object.assign(P.uniforms,{beam:s,slope:o,sunColor:a}),P.vertexShader=`attribute float ao; varying float vSoft; varying vec3 vAt;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoft = ao; vAt = (modelMatrix * vec4(position, 1.0)).xyz;`),P.fragmentShader=`uniform float beam,slope; uniform vec3 sunColor;varying float vSoft;varying vec3 vAt;
`+P.fragmentShader.replace("#include <opaque_fragment>",`
   float d = vAt.x + .89;
   float h = vAt.y + slope*d;
   float w = vAt.z + .28*d;
   float fw = smoothstep(.0,.038,min(min(w-.17,.60-w), min(h+.11,.24-h)));
   vec2 bar = abs(fract(vec2((w-.419)/.08,(h+.019)/.087))-.5);
   fw *= 1.0-.8*smoothstep(.31,.49,max(bar.x,bar.y));
   fw *= smoothstep(-.02,.07,d)*max(0.0,1.0-.39*d);
   float facing = max(dot(normal, normalize(mat3(viewMatrix)*vec3(-1.,slope,.28))),0.0);
   outgoingLight += diffuseColor.rgb*sunColor*beam*fw*(.35+1.55*facing);
   outgoingLight *= mix(.18,1.0,pow(vSoft,1.55));
   float l = dot(outgoingLight, vec3(.25,.65,.10));
   outgoingLight = max(vec3(0),mix(vec3(l),outgoingLight,1.13));
   outgoingLight = min(vec3(.82), outgoingLight) + .18*(1.-exp(-max(vec3(0.),outgoingLight-.82)*5.56));
   #include <opaque_fragment>`)},cu(n,.48),e.add(i);let l=new St;e.add(l);function c(P,U,C,R,D){let V=new st(P,U);return V.position.set(C,R,D),V.receiveShadow=!0,l.add(V),V}let h=P=>new Nt({color:P,roughness:.8});function u(P,U,C,R,D,V,H,$=.005){return c(new ni(R,D,V,3,$),h(H),P,U,C)}u(.004,-.391,.007,1.927,.079,1.756,16774119,.019),u(.004,-.416,.007,1.891,.055,1.72,13210208,.015),u(-.901,.387,.006,.095,.021,1.743,16775665,.006),u(.005,.387,-.817,1.916,.021,.093,16775665,.006),u(-.899,-.002,.862,.095,.786,.026,16775408,.009),u(.944,-.002,-.818,.028,.786,.094,16775408,.009),u(.028,-.353,.862,1.863,.055,.026,16774888,.005),u(.948,-.353,.02,.023,.055,1.704,16774888,.005),u(-.778,-.055,-.168,.116,.026,.07,12816476,.005),u(-.623,-.017,-.169,.227,.011,.025,11633496,.004),u(-.526,-.019,-.17,.037,.018,.035,12684633,.005),u(-.684,-.018,-.342,.335,.019,.026,11305048,.004),u(-.526,-.167,-.342,.021,.329,.021,11371356,.004);let f=c(new Qo(.263,160),new Nt({map:KS(),roughness:.98}),-.092,-.3277,-.193);f.rotation.x=-ls/2;let d=c(new an(.088,.048),new Ut({map:jS()}),.2105,-.1204,-.7441);d.rotation.x=-.291;let g=[],y=h(8411451),m=new Ut({color:16772013});function p(P,U){let C=c(new ui(U,14,10),m,...P);g.push(C)}function v(P,U,C){for(let R=1;R<P.length;R++){let D=bd(...P[R-1]),V=bd(...P[R]),H=new kr(D,D.clone().lerp(V,.5).add(bd(0,-U*2,0)),V);c(new Hr(H,28,.00165,6,!1),y,0,0,0);for(let $=0;$<C;$++){let G=H.getPoint(($+.5)/C);G.y-=.008,p(G.toArray(),.009)}}}v([[-.846,.233,-.324],[-.52,.233,-.324]],.067,7),v([[-.504,.124,-.347],[-.504,.124,-.543],[-.504,.124,-.737]],.033,5);let _=new pa,x=new nr,b=new nr;x.position.set(2.2,4.6,2.7),b.position.set(-3,2,.9),e.add(_,x,b),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),Object.assign(x.shadow.camera,{near:2,far:9,top:1.48,bottom:-1.48,left:-1.52,right:1.52}),x.shadow.camera.updateProjectionMatrix(),x.shadow.normalBias=.002,x.shadow.bias=-3e-4,x.shadow.radius=3,x.shadow.intensity=.68;let M=[];function T(P,U,C,R,D){let V=new Gr(P,0,C,2);return V.position.set(...U),V.userData={amount:R,type:D},M.push(V),e.add(V),V}T(16761193,[.136,-.063,-.682],.52,.054,"lamp"),T(16759655,[-.652,.178,-.436],.62,.084,"bed"),T(16758882,[-.585,-.087,-.43],.48,.041,"bed"),T(16760426,[.657,-.202,.277],.59,.097,"tent"),T(16762755,[.635,-.209,.417],.41,.024,"tent"),T(8115199,[.21,-.095,-.683],.25,.007,"laptop"),T(16764558,[.09,.265,.098],1.48,.55,"main");let E=c(new ui(.012,18,12),new Ut({color:16774066}),.138,-.052,-.699),w=Sd(128,128,P=>{let U=P.createRadialGradient(64,64,0,64,64,64);for(let[C,R]of[[0,1],[.11,.78],[.24,.4],[.5,.13],[1,0]])U.addColorStop(C,"rgba(255,255,255,"+R+")");P.fillStyle=U,P.fillRect(0,0,128,128)}),S=[];function I(P,U,C,R,D=16757059){let V=new Zo(new zs({map:w,color:D,transparent:!0,depthWrite:!1,blending:va}));V.position.set(...P),V.scale.set(U,U,1),V.userData={opacity:C,type:R},S.push(V),l.add(V)}I([.14,-.051,-.684],.215,.8,"lamp"),I([.679,-.206,.388],.39,.56,"tent"),I([.217,-.112,-.723],.13,.23,"laptop",7461375);for(let P of g)I(P.position.toArray(),.088,.78,"bed");let z=Ug(i,e);if(i.geometry.index.count/3+e.getObjectByName("Wooden railway").children.slice(1,5).reduce((P,U)=>P+U.geometry.index.count/3,0)!==2054742)throw Error("Train geometry mismatch.");let B=new St;B.name="Character anchor",B.position.set(-.12,-.3275,-.08),e.add(B);function N(P){let U=P.time==="Night",C=P.time==="Sunset",R={Clear:1,Cloudy:.53,Rain:.23,Snow:.45}[P.weather];_.color.set(U?9678079:C?16768478:16120319),_.groundColor.set(U?8548781:C?16751748:16770772),_.intensity=U?.59:C?1.45:1.99,x.color.set(U?11651071:C?16759672:16772821),x.intensity=U?.39:C?1.5*R:1.78*R,b.color.set(U?8170239:C?16755822:16773331),b.intensity=U?.33:C?.68:1.05*R,M.forEach(D=>{let{type:V,amount:H}=D.userData;D.intensity=H*(V==="main"?U?1:C?.27:0:P[V]?1:0)}),S.forEach(D=>{D.visible=!!P[D.userData.type],D.material.opacity=D.userData.opacity}),m.color.set(P.bed?16774841:15903562),d.visible=P.laptop,E.visible=P.lamp,o.value=C?.414:.66,s.value=(U?.25:C?2.01:1.61)*R**2,a.value.set(U?9811967:C?16755283:16770726)}return{sync:N,train:z,anchor:B,lighting:{monitor:d,lampbulb:E,hemi:_,key:x,fill:b,beam:s,slope:o,sunColor:a,lights:M,halos:S}}}var Og={sparkle:'<path class="big" d="M10 3.6C9 10 8 11 2.2 12.5 8 14 9 15 10 21.4c1-6.4 2-7.4 7.8-8.9C12 11 11 10 10 3.6Z"/><path d="M18.5 2v5M16 4.5h5M19.5 17v4m-2-2h4"/>',muted:'<path d="M11.6 4.7 6 9H3v6h3l5.6 4.3zM16.2 10l5 5m0-5-5 5"/>',sound:'<path d="M11.6 4.7 6 9H3v6h3l5.6 4.3zM15.8 8.7a5 5 0 0 1 0 6.6M18.6 5.7a9 9 0 0 1 0 12.6"/>',expand:'<path d="M4 9V5a1 1 0 0 1 1-1h4m6 0h4a1 1 0 0 1 1 1v4m0 6v4a1 1 0 0 1-1 1h-4m-6 0H5a1 1 0 0 1-1-1v-4"/>',shrink:'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',up:'<path d="m6 15 6-6 6 6"/>',help:'<path stroke-width="2.8" d="M7.6 8a4.5 4.5 0 0 1 4.5-4.1c3 0 4.7 1.7 4.7 4.1 0 4-4.8 3.7-4.8 7"/><circle fill="currentColor" stroke="none" cx="12" cy="19.6" r="1.65"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',reset:'<path d="M3.5 4.5V10H9M4 9a8.3 8.3 0 1 1 .6 7"/>',rotate:'<path d="M6 6c-3 1-5 3-5 6 0 4 5 6 11 6s11-2 11-6c0-3-4-6-10-6H9m3-3L9 6l3 3"/>'},Bg='<g fill="none" stroke="#ffad12" stroke-width="3.8" stroke-linecap="round"><path d="M24 3v4m0 34v4M3 24h4m34 0h4M9 9l3 3m24 24 3 3M9 39l3-3M36 12l3-3"/></g><circle cx="24" cy="24" r="13.5" fill="url(#sun)"/><path d="M16 20q2-5 7-5" fill="none" stroke-linecap="round" stroke="#fff8b0" stroke-width="3"/>',_u='<path d="M13 36C.5 36 0 19 12.5 18.5Q15 7 25 8C34 8 37 15 37 19Q46 19.5 46 28Q46 36.5 37 36.5Z" fill="url(#cloud)" stroke="#80b4e2" stroke-width="1.5"/><path d="M18 18q3-7 11-5" stroke="white" stroke-width="3.5" fill="none" stroke-linecap="round"/>',JS={Day:Bg,Sunset:'<path d="M4 27h40M10 34h28m-21 6h14" stroke="#e7785a" stroke-width="3.8" stroke-linecap="round"/><g transform="translate(1 2) scale(.96)"><path d="M10 23a14 14 0 0 1 28 0Z" fill="url(#sun)"/><path d="M24 1v4M5 12l4 3m30 0 4-3M13 5l2 3m18 0 2-3" stroke="#ff9854" stroke-width="3.6" stroke-linecap="round"/></g>',Night:'<path d="M25 4.5a19.6 19.6 0 1 0 18 25C24 36 14 16 25 4.5Z" fill="url(#moon)"/><path d="m34 4 2.8 6.8L44 13l-7.2 2.2L34 22l-2.5-6.8L25 13l6.5-2.2ZM43 20l1.2 3 3 1-3 1-1.2 3-1.2-3-3-1 3-1Z" fill="#ffc038"/>',Clear:'<g transform="translate(0 -1) scale(.72)">'+Bg+'</g><g transform="translate(7 11) scale(.87)">'+_u+"</g>",Cloudy:'<g transform="translate(0 -5) scale(.85)">'+_u+'</g><g transform="translate(6 10) scale(.9)">'+_u+"</g>",Rain:'<g transform="translate(0 -4)">'+_u+'</g><path d="M15 36l-2 5m12-5-3 8m12-8-2 5" stroke="#2d93ed" stroke-linecap="round" stroke-width="4"/>',Snow:'<g fill="none" stroke="#46b7ee" stroke-linecap="round" stroke-width="3.6">'+[0,60,120].map(i=>'<path transform="rotate('+i+' 24 24)" d="M24 3v42M18 8l6 5 6-5M18 40l6-5 6 5"/>').join("")+"</g>"},QS=0;function vo(i){if(Og[i])return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.25">'+Og[i]+"</svg>";let e="i"+ ++QS;return('<svg aria-hidden="true" viewBox="0 0 48 48"><defs><linearGradient id="sun" x2=".2" y2="1"><stop stop-color="#ffe852"/><stop offset="1" stop-color="#ff9b0d"/></linearGradient><linearGradient id="moon" x2=".7" y2="1"><stop stop-color="#a490fd"/><stop offset="1" stop-color="#6067cb"/></linearGradient><linearGradient id="cloud" x2=".2" y2="1"><stop stop-color="#f2fdff"/><stop offset="1" stop-color="#89c6fc"/></linearGradient></defs>'+JS[i]+"</svg>").replace(/id="/g,'id="'+e).replace(/url\(#/g,"url(#"+e)}function kg(i){let{geometry:e,skeleton:t}=i,n=e.attributes,r=new gt,s=n.position.array,o=n.normal.array,a=n.skinIndex.array,l=n.skinWeight.array,c=e.morphAttributes.position[0].array,h=new Float32Array(s.length),u=new Float32Array(s.length);r.setAttribute("position",new rt(h,3)),r.setAttribute("normal",new rt(u,3)),r.setAttribute("uv",n.uv),r.setIndex(e.index);let f=new Float32Array(t.bones.length*16),d=new De,g=new st(r,i.material);return function(){for(let p=0;p<t.bones.length;p++)d.multiplyMatrices(i.bindMatrixInverse,t.bones[p].matrixWorld).multiply(t.boneInverses[p]).multiply(i.bindMatrix),d.toArray(f,p*16);let m=i.morphTargetInfluences[0];for(let p=0,v=0;p<s.length;p+=3,v+=4){let _=a[v]*16,x=a[v+1]*16,b=l[v],M=l[v+1],T=s[p]+m*c[p],E=s[p+1]+m*c[p+1],w=s[p+2]+m*c[p+2],S=o[p],I=o[p+1],z=o[p+2];for(let B=0;B<3;B++){let N=f[_+B]*b+f[x+B]*M,P=f[_+B+4]*b+f[x+B+4]*M,U=f[_+B+8]*b+f[x+B+8]*M;h[p+B]=T*N+E*P+w*U+f[_+B+12]*b+f[x+B+12]*M,u[p+B]=S*N+I*P+z*U}}return g.matrixWorld.copy(i.matrixWorld),g}}var wd=new Float32Array(0),zg=new WeakMap;function Mu(i){if(!i)return null;if(!i.isInterleavedBufferAttribute&&!i.normalized)return i.array;let e=i.isInterleavedBufferAttribute?i.data.version:i.version,t=zg.get(i);if(t&&t.version===e)return t.array;let n=new Float32Array(i.count*i.itemSize);for(let r=0,s=0;r<i.count;r++)for(let o=0;o<i.itemSize;o++)n[s++]=i.getComponent(r,o);return zg.set(i,{version:e,array:n}),n}function Td(i,e,t,n,r,s=2){let o=i.attributes,a=i.index?.array,l=i.drawRange,c=Mu(o.position),h=Mu(o.normal),u=Mu(o.uv),f=Mu(o.ao),d=a?a.length:o.position.count,g=Math.max(0,l?.start??0),y=Math.min(d,g+(l?.count??1/0))-2;if(y<=g||t<1||n<1)return;let{depth:m,tags:p,data:v,tag:_}=r,x=e.elements,b=t*.5,M=n*.5,T=x[0]*b,E=x[4]*b,w=x[8]*b,S=x[12]*b+b-.5,I=-x[1]*M,z=-x[5]*M,B=-x[9]*M,N=-x[13]*M+M-.5,P=x[2],U=x[6],C=x[10],R=x[14];wd.length<c.length&&(wd=new Float32Array(c.length));let D=wd;function V(H){let $=c[H],G=c[H+1],Q=c[H+2];D[H]=T*$+E*G+w*Q+S,D[H+1]=I*$+z*G+B*Q+N,D[H+2]=P*$+U*G+C*Q+R}if(a&&y-g<o.position.count)for(let H=g;H<y+2;H++)V(3*a[H]);else for(let H=0;H<c.length;H+=3)V(H);for(let H=g+3*Math.floor((y-1-g)/3);H>=g;H-=3){let $=a?a[H]:H,G=a?a[H+1]:H+1,Q=a?a[H+2]:H+2,J=3*$,X=3*G,q=3*Q,re=D[J],j=D[X],ce=D[q],Se=D[J+1],Ne=D[X+1],k=D[q+1],le=j-re,ne=ce-re,se=Ne-Se,ae=k-Se,de=le*ae-ne*se;if(de===0||s===0&&de>0||s===1&&de<0)continue;let he=Math.max(0,Math.ceil(Math.min(re,j,ce)))|0,ve=Math.min(t-1,Math.floor(Math.max(re,j,ce)))|0;if(he>ve)continue;let We=Math.max(0,Math.ceil(Math.min(Se,Ne,k)))|0,Ve=Math.min(n-1,Math.floor(Math.max(Se,Ne,k)))|0;if(We>Ve)continue;let F=D[J+2],A=D[X+2],Z=D[q+2],ee=1/de,fe=ae*ee,oe=-se*ee;for(let Le=We;Le<=Ve;Le++){let pe=((he-re)*ae-(Le-Se)*ne)*ee,Te=((Le-Se)*le-(he-re)*se)*ee,Ie=Le*t+he;for(let xe=he;xe<=ve;xe++,Ie++,pe+=fe,Te+=oe){if(pe<-1e-9||Te<-1e-9||pe+Te>1.000000001)continue;let we=1-pe-Te,ze=F*we+A*pe+Z*Te;if(ze>=m[Ie]||ze<-1||ze>1||(m[Ie]=ze,!p))continue;p[Ie]=_;let Ae=Ie*6;u?(v[Ae]=u[$*2]*we+u[G*2]*pe+u[Q*2]*Te,v[Ae+1]=u[$*2+1]*we+u[G*2+1]*pe+u[Q*2+1]*Te):v[Ae]=v[Ae+1]=0,h?(v[Ae+2]=h[J]*we+h[X]*pe+h[q]*Te,v[Ae+3]=h[J+1]*we+h[X+1]*pe+h[q+1]*Te,v[Ae+4]=h[J+2]*we+h[X+2]*pe+h[q+2]*Te):(v[Ae+2]=v[Ae+4]=0,v[Ae+3]=1),v[Ae+5]=f?f[$]*we+f[G]*pe+f[Q]*Te:1}}}}var Hg=new WeakMap,ew=new ke(16777215),Vg=new Float32Array(256),Gg=new Uint8Array(4096);for(let i=0;i<256;i++)Vg[i]=Qe.colorSpaceToWorking(new ke(i/255,0,0),pt).r;for(let i=0;i<4096;i++){let e=i/1024,t=Math.min(e,.82)+.18*(1-Math.exp(-Math.max(0,e-.82)*5.56));Gg[i]=Math.round((t<.0031308?t*12.92:1.055*t**(1/2.4)-.055)*255)}function tw(i){if(!i)return null;if(i.isDataTexture)return i.image;let e=Hg.get(i);if(e?.version===i.version&&e)return e.result;let t=document.createElement("canvas"),n=i.image;t.width=n.width,t.height=n.height;let r=t.getContext("2d");i.flipY&&(r.translate(0,n.height),r.scale(1,-1)),r.drawImage(n,0,0);let s=r.getImageData(0,0,n.width,n.height);return t.width=1,t.height=1,Hg.set(i,{version:i.version,result:s}),s}var xn=(i,e,t)=>i+(e-i)*t;function Pn(i,e,t){return t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)}function bu(i){return{depth:new Float32Array(i),tags:new Uint16Array(i),data:new Float32Array(i*6),tag:0}}function Ed(i,e,t,n,r,s){return Vg[Math.round(xn(xn(i[e],i[e+t],r),xn(i[e+n],i[e+n+t],r),s))]}var Ad=i=>Gg[Math.max(0,Math.min(4095,i*1024|0))];function nw(i,e){let n=new En(-1.52,1.52,1.52,-1.52,2,9);n.position.copy(e.position),n.lookAt(0,0,0),n.updateMatrixWorld();let r=new De().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),s=new Float32Array(1536*1536);s.fill(1/0);let o=i.getObjectByName("Wonderland loft");Td(o.geometry,r,1536,1536,{depth:s},2);let a=new De().makeScale(1536/2,-1536/2,1).setPosition(1536/2,1536/2,0).multiply(r);return{depth:s,size:1536,m:a.elements}}function iw(i,e,t,n,r){let s=i.m,o=i.size,a=i.depth,l=s[0]*e+s[4]*t+s[8]*n+s[12]|0,c=s[1]*e+s[5]*t+s[9]*n+s[13]|0,h=l+c*o,u=s[2]*e+s[6]*t+s[10]*n+s[14]-.00125-.0026*(1-r),f=+(a[h]<u);return f+=(a[h-2]<u)+(a[h+2]<u)+(a[h-2*o]<u)+(a[h+2*o]<u),f+=(a[h-3*o-3]<u)+(a[h+3*o-3]<u)+(a[h+3*o+3]<u)+(a[h-3*o+3]<u),1-.078*f}function Su(i,e,t,n,r,s,o,a=0,l=0,c=t,h=n){let{hemi:u,key:f,fill:d,lights:g,sunColor:y,beam:m,slope:p}=o,v=u.color.clone().multiplyScalar(u.intensity/Math.PI),_=u.groundColor.clone().multiplyScalar(u.intensity/Math.PI),x=f.color.clone().multiplyScalar(f.intensity/Math.PI),b=d.color.clone().multiplyScalar(d.intensity/Math.PI),M=f.position.clone().normalize(),T=d.position.clone().normalize(),E=g.filter(R=>R.intensity>0),w=o.shadow,S=r.elements,I=i.data,z=i.tags,B=i.depth,N=y.value,P=p.value,U=1/Math.sqrt(1.0784+P*P),C=0;for(let R=0;R<n;R++){let D=1-2*(R+l+.5)/h;for(let V=0;V<t;V++,C++){let H=z[C];if(!H)continue;let $=C*6,G=C*4,Q=s[H],J=Q.im,X=Q.color.r,q=Q.color.g,re=Q.color.b;if(J){let j=Math.min(J.width-1,Math.max(0,I[$]*J.width-.5)),ce=Math.min(J.height-1,Math.max(0,I[$+1]*J.height-.5)),Se=j|0,Ne=ce|0,k=(Se+Ne*J.width)*4,le=j-Se,ne=ce-Ne,se=Ne+1<J.height?4*J.width:0,ae=Se+1<J.width?4:0,de=J.data;X*=Ed(de,k,ae,se,le,ne),q*=Ed(de,k+1,ae,se,le,ne),re*=Ed(de,k+2,ae,se,le,ne)}if(!Q.basic){let j=2*(V+a+.5)/c-1,ce=B[C],Se=S[0]*j+S[4]*D+S[8]*ce+S[12],Ne=S[1]*j+S[5]*D+S[9]*ce+S[13],k=S[2]*j+S[6]*D+S[10]*ce+S[14];if(Q.eye){let _e=Q.eye,Ue=(Math.abs(_e[0]*Se+_e[4]*Ne+_e[8]*k+_e[12])-31)/13.6,W=_e[1]*Se+_e[5]*Ne+_e[9]*k+_e[13];if(Math.abs(Ue)<1.19&&Math.abs(W)<9&&_e[2]*Se+_e[6]*Ne+_e[10]*k+_e[14]>57){let me=-4.55+Ue*(-.2+Ue*(5.67-1.73*Ue)),be=4.38+Ue*(.47+Ue*(-4.46+Ue*(-1.76+2.16*Ue))),Pe=3.18+Ue*(-.55+Ue*(-1.66-.58*Ue)),ge=xn(me,Pe,Q.lids),ue=Pn(0,.15,Q.lids)*Pn(-1.1,-.87,Ue)*(1-Pn(.87,1.19,Ue))*Pn(me-3.7,me-.38,W)*(1-Pn(be+.35,be+3.9,W))*(1-Pn(ge-.7,ge+.7,W)*Pn(.7,-.7,W-xn(be,Pe,Q.lids))*(1-Pn(.93,1,Q.lids))),Fe=(1-.12*Ue*Ue-.1*Pn(-.5,3.7,W))*(1-.96*Math.exp(-((W-ge)**2)/.66));X=xn(X,.799*Fe,ue),q=xn(q,.469*Fe,ue),re=xn(re,.367*Fe,ue)}}let le=Q.normal,ne=I[$+2],se=I[$+3],ae=I[$+4],de=le[0]*ne+le[3]*se+le[6]*ae,he=le[1]*ne+le[4]*se+le[7]*ae,ve=le[2]*ne+le[5]*se+le[8]*ae,We=1/Math.sqrt(de*de+he*he+ve*ve+1e-6);de*=We,he*=We,ve*=We;let Ve=he*.5+.5,F=I[$+5],A=Math.max(0,M.x*de+M.y*he+M.z*ve),Z=Math.max(0,T.x*de+T.y*he+T.z*ve),ee=w&&A>.04?iw(w,Se,Ne,k,A):1,fe=A*ee*F,oe=xn(_.r,v.r,Ve)+fe*x.r+Z*b.r,Le=xn(_.g,v.g,Ve)+fe*x.g+Z*b.g,pe=xn(_.b,v.b,Ve)+fe*x.b+Z*b.b;for(let _e=0;_e<E.length;_e++){let Ue=E[_e],W=Ue.position,me=W.x-Se,be=W.y-Ne,Pe=W.z-k,ge=me*me+be*be+Pe*Pe,ue=Ue.distance*Ue.distance;if(ge>=ue)continue;let Fe=Math.max(0,(me*de+be*he+Pe*ve)/Math.sqrt(ge+1e-6)),$e=1-(ge/ue)**2,ht=Ue.intensity*(Fe+.035)*$e*$e/(Math.PI*Math.max(.003,ge));oe+=ht*Ue.color.r,Le+=ht*Ue.color.g,pe+=ht*Ue.color.b}let Te=Se+.89,Ie=Ne+P*Te,xe=k+.28*Te,we=Math.min(xe-.17,.6-xe,Ie+.11,.24-Ie);if(we>0&&Te>0){let _e=(xe-.419)/.08,Ue=(Ie+.019)/.087,W=Math.max(Math.abs(_e-Math.floor(_e)-.5),Math.abs(Ue-Math.floor(Ue)-.5)),me=m.value*Pn(0,.038,we)*(1-.8*Pn(.31,.49,W))*Pn(-.02,.07,Te)*(1-.39*Te)*(.35+1.55*Math.max(0,(-de+he*P+ve*.28)*U));oe+=N.r*me,Le+=N.g*me,pe+=N.b*me}let ze=(.18+.82*F**1.55)*(.86+.14*ee);X*=oe*ze,q*=Le*ze,re*=pe*ze;let Ae=.25*X+.65*q+.1*re;X=xn(Ae,X,1.13),q=xn(Ae,q,1.13),re=xn(Ae,re,1.13)}e[G]=Ad(X),e[G+1]=Ad(q),e[G+2]=Ad(re),e[G+3]=255}}}function Cd(i,e,t){let n=i.getContext("2d",{alpha:!0}),r=document.createElement("canvas"),s=r.getContext("2d"),o=new De,a=new De,l,c,h,u="",f,d=0,g=[],y="",m=0,p=[];function v(C,R,D,V,H,$){let G=C.material;if(V.tag=f.push({im:G.userData.lookup||tw(G.map),color:G.color||ew,basic:G.isMeshBasicMaterial,normal:new Ye().getNormalMatrix(R).elements})-1,G===t.model.material&&t.eyelid.value>.001){let J=new De().makeScale(1e3,-1e3,1e3).setPosition(.34,73,-20).multiply(t.head.matrixWorld.clone().invert());f[V.tag].eye=J.elements,f[V.tag].lids=t.eyelid.value}Td(C.geometry,new De().multiplyMatrices(D,R),H,$,V,G===t.model.material?rn:Kt)}function _(C,R,D){(i.width!==l||i.height!==c)&&(i.width=r.width=l,i.height=r.height=c),g=[],p=[],f=[null],e.shadow||(e.shadow=nw(C,e.key)),o.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),a.copy(o).invert();let V=l*c;(!h||h.tags.length!==V)&&(h=bu(V)),h.depth.fill(1/0),h.tags.fill(0),C.traverse(H=>{if(H===e.monitor||H===e.lampbulb){p.push(H);return}if(H.visible&&!(!H.isMesh||H.userData.loose||H.userData.actor||H.userData.shadowPatch)){if(H.parent?.name==="Wooden railway"&&H.name!=="Beech rail inlay"){g.push(H);return}v(H,H.matrixWorld,o,h,l,c)}}),m=f.length,y=D}function x(C,R){f.length=m;let D=s.createImageData(l,c);Su(h,D.data,l,c,a,f,e);for(let H of p){if(!H.visible)continue;H.geometry.boundingBox||H.geometry.computeBoundingBox();let $=H.geometry.boundingBox.clone().applyMatrix4(new De().multiplyMatrices(o,H.matrixWorld)),G=Math.max(0,Math.floor((1+$.min.x)*l/2)),Q=Math.max(0,Math.floor((1-$.max.y)*c/2)),J=Math.min(l,Math.ceil(($.max.x+1)*l/2))-G,X=Math.min(c,Math.ceil((1-$.min.y)*c/2))-Q;if(J<=0||X<=0)continue;let q=bu(J*X),re=new Uint8ClampedArray(J*X*4);for(let Ne=0;Ne<X;Ne++){let k=(Q+Ne)*l+G;q.depth.set(h.depth.subarray(k,k+J),Ne*J)}let j=new De().makeScale(l/J,c/X,1).setPosition((l-J-2*G)/J,(2*Q+X-c)/X,0).multiply(o);v(H,H.matrixWorld,j,q,J,X),Su(q,re,J,X,a,f,e,G,Q,l,c);let ce=new Uint32Array(D.data.buffer),Se=new Uint32Array(re.buffer);for(let Ne=0;Ne<J*X;Ne++)q.tags[Ne]&&(ce[(Q+Math.floor(Ne/J))*l+G+Ne%J]=Se[Ne])}s.putImageData(D,0,0),d=f.length;let V=c*C.zoom/(C.top-C.bottom);for(let H of e.halos){if(!H.visible)continue;let $=H.position.clone().project(C),G=H.scale.x*V/2,Q=($.x+1)*l/2,J=(1-$.y)*c/2;if(h.depth[(Q|0)+(J|0)*l]<$.z-.006)continue;let X=s.createRadialGradient(Q,J,0,Q,J,G);for(let[q,re]of[[0,1],[.1,.84],[.24,.44],[.5,.15],[1,0]])X.addColorStop(q,"#"+H.material.color.getHexString()+Math.round(re*255*H.material.opacity).toString(16).padStart(2,"0"));s.globalCompositeOperation="lighter",s.fillStyle=X,s.fillRect(Q-G,J-G,G*2,G*2)}if(s.globalCompositeOperation="source-over",C.userData.portrait&&"filter"in s){let H=document.createElement("canvas");H.width=l,H.height=c;let $=H.getContext("2d");$.filter="blur("+Math.max(1,1.66*c/innerHeight*Math.min(1.55,C.zoom))+"px)",$.drawImage(r,0,0),$.filter="none";let G=$.getImageData(0,0,l,c),Q=G.data;for(let J=0;J<l*c;J++)Q[4*J+3]*=Pn(.013,.107,Math.abs(h.depth[J]+.21212));$.putImageData(G,0,0),s.drawImage(H,0,0),H.width=1,H.height=1}u=R}let b,M,T="";function E(C,R){f.length=d;let D=new Vt(new O(.348,-.356,.44),new O(.85,-.23,.733)).applyMatrix4(o),V=Math.max(0,Math.floor((D.min.x+1)*l/2)),H=Math.max(0,Math.floor((1-D.max.y)*c/2)),$=Math.min(l,Math.ceil((D.max.x+1)*l/2))-V,G=Math.min(c,Math.ceil((1-D.min.y)*c/2))-H;if($<=0||G<=0)return;if(T===C&&!R){n.drawImage(w,V,H);return}T=R?"":C,(!M||M.width!==$||M.height!==G)&&(M=n.createImageData($,G),b=bu($*G));let Q=b;Q.tags.fill(0),M.data.fill(0);for(let q=0;q<G;q++){let re=(H+q)*l+V;Q.depth.set(h.depth.subarray(re,re+$),q*$)}let J=new De().makeScale(l/$,c/G,1).setPosition((l-$-2*V)/$,(2*H+G-c)/G,0).multiply(o);for(let q of g)if(q.isInstancedMesh)for(let re=0;re<q.count;re++){let j=new De;q.getMatrixAt(re,j),v(q,j.premultiply(q.matrixWorld),J,Q,$,G)}else v(q,q.matrixWorld,J,Q,$,G);Su(Q,M.data,$,G,a,f,e,V,H,l,c);let X=w.getContext("2d");(w.width!==$||w.height!==G)&&(w.width=$,w.height=G),X.putImageData(M,0,0),n.drawImage(w,V,H)}let w=document.createElement("canvas"),S=document.createElement("canvas"),I=S.getContext("2d"),z=kg(t.model),B,N,P="";function U(C,R){let D=t.model.matrixWorld,V=new De().multiplyMatrices(o,D),H=new Vt(new O(-.57,-.14,-.88),new O(.57,1.58,.67)).applyMatrix4(V),$=(t.props?.visible?t.loose:[]).concat(t.wearables||[]);for(let q of $)q.visible&&(q.geometry.boundingBox||q.geometry.computeBoundingBox(),H.union(q.geometry.boundingBox.clone().applyMatrix4(new De().multiplyMatrices(o,q.matrixWorld))));let G=Math.max(0,Math.floor((H.min.x+1)*l/2)),Q=Math.max(0,Math.floor((1-H.max.y)*c/2)),J=Math.min(l,Math.ceil((H.max.x+1)*l/2))-G,X=Math.min(c,Math.ceil((1-H.min.y)*c/2))-Q;if(!(J<=0||X<=0)){if(J=Math.min(l,Math.max(S.width,Math.ceil(J/128)*128)),X=Math.min(c,Math.max(S.height,Math.ceil(X/128)*128)),G=Math.min(G,l-J),Q=Math.min(Q,c-X),R!==P){(S.width!==J||S.height!==X||!B)&&(S.width=J,S.height=X,B=I.createImageData(J,X),N=bu(J*X));let q=N;q.tags.fill(0),B.data.fill(0);for(let j=0;j<X;j++){let ce=(Q+j)*l+G;q.depth.set(h.depth.subarray(ce,ce+J),j*J)}let re=new De().makeScale(l/J,c/X,1).setPosition((l-J-2*G)/J,(2*Q+X-c)/X,0).multiply(o);f.length=d,v(z(),D,re,q,J,X);for(let j of $)j.visible&&v(j,j.matrixWorld,re,q,J,X);Su(q,B.data,J,X,a,f,e,G,Q,l,c),I.putImageData(B,0,0),P=R}for(let q of t.shadows){let re=new De().multiplyMatrices(o,q.matrixWorld).elements,j=(re[12]+1)*l*.5,ce=(1-re[13])*c*.5;j<0||ce<0||j>=l||ce>=c||h.depth[(j|0)+(ce|0)*l]<re[14]-.001||(n.save(),n.setTransform(re[0]*l/2,-re[1]*c/2,re[4]*l/2,-re[5]*c/2,j,ce),n.globalAlpha=q.material.opacity,n.drawImage(q.material.map.image,-.5,-.5,1,1),n.restore())}n.drawImage(S,G,Q)}}return{render(C,R,D,V=!1,H=0,$=!0){let G=Math.min(V?.75:Math.max(2,devicePixelRatio),Math.sqrt((V?85e4:25e5)/(innerWidth*innerHeight)));l=Math.round(innerWidth*G),c=Math.round(innerHeight*G),C.updateMatrixWorld();let Q=[l,c,...R.matrixWorld.elements,...R.projectionMatrix.elements].join(","),J=Q+"@"+D;y!==Q&&_(C,R,Q),u!==J&&x(R,J),n.clearRect(0,0,l,c),n.drawImage(r,0,0),U(R,J+"@"+H),E(J,$)}}}function Wg(){let i,e,t,n,r;function s(){i=new AudioContext,e=i.createGain(),e.gain.value=0,e.connect(i.destination);let l=i.sampleRate*7,c=i.createBuffer(2,l,i.sampleRate);for(let d=0;d<2;d++){let g=c.getChannelData(d);for(let y=0;y<l;y++)g[y]=Math.random()*2-1}let h=i.createBufferSource();h.buffer=c,h.loop=!0,t=i.createBiquadFilter(),t.type="lowpass",n=i.createGain(),h.connect(t).connect(n).connect(e),r=i.createBiquadFilter(),r.type="bandpass",r.frequency.value=220,r.Q.value=.7,h.connect(r).connect(e);let u=i.createOscillator();u.frequency.value=.17;let f=i.createGain();f.gain.value=60,u.connect(f).connect(r.frequency),u.start(),h.start()}function o(l){if(!l.sound&&!i)return;i||s(),l.sound&&i.resume();let c=i.currentTime,h=l.weather==="Rain";t.frequency.setTargetAtTime(h?6800:l.weather==="Snow"?430:1200,c,.18),n.gain.setTargetAtTime(h?.48:.15,c,.14),e.gain.setTargetAtTime(l.sound?h?.22:l.time==="Night"?.067:.103:0,c,.13)}function a(){if(!i||e.gain.value<.001)return;let l=i.createBufferSource(),c=i.createBuffer(1,1600,i.sampleRate),h=c.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=(Math.random()-.5)*Math.exp(-u/90);l.buffer=c,l.connect(e),l.start()}return{sync:o,click:a}}var Ke=i=>document.querySelector(i),cs=i=>[...document.querySelectorAll(i)],Re={view:"room",time:"Day",weather:"Clear",bed:!1,lamp:!1,tent:!1,laptop:!1,train:!1,hints:!0,sound:!1},Ha=new Ri,Xn=new En(-1,1,1,-1,.1,10),Au=Ke("#loft"),Wn=Au.querySelector("canvas"),rw=lg(),xr=!0,Xg=!1,Yg=!1,Tu,wo=Ig(Ke("#sky"),Ke("#weatherFX")),mr=Wg(),sw=Cg(Ke("#outside")),ow=["Clear","Cloudy","Rain","Snow"],Mo=[["bed","Loft lights",[-.52,.181,-.29],.15],["lamp","Desk lamp",[.096,.006,-.678],.073],["laptop","Laptop",[.248,-.13,-.646],.077],["tent","Tent light",[.665,-.125,.281],.18],["train","Toy train",[.587,-.288,.587],.108],["board","\u9ED1\u677F",[-.654,-.045,.218],.108]].map(([i,e,t,n])=>({key:i,name:e,pt:new O(...t),radius:n})),Cu=u0();function Id(i={}){let{who:e,grade:t,wear:n}=Cu.s;Uu.apply({who:e,grade:t,...n,...i,view:Re.view})&&(Xn.userData.growth=wt.anchor.userData.growth,bo++,qn?.fit(),vn())}var Uu,Ru,us,Wa,zi,Iu,en,Pu,bo=0,wt,at,Lu,qn,hs=0,Pd=!1,Ga=!1,qg,So=!1,fs=matchMedia("(prefers-reduced-motion: reduce)").matches;function Ud(i){let e=Ke("#status");e.textContent=i,e.classList.add("on"),clearTimeout(qg),qg=setTimeout(()=>e.classList.remove("on"),1550)}var $g="";function Zg(){let i=[Re.view,Re.hints,Re.train,hs,innerWidth,innerHeight,...Xn.matrixWorld.elements,...Xn.projectionMatrix.elements].join(",");if(i===$g)return;$g=i;let e=[];for(let t of Mo){let{btn:n,pt:r,key:s}=t,o=r.clone().project(Xn),a=t.x=(o.x+1)*innerWidth*.5,l=t.y=(1-o.y)*innerHeight*.5,c=Re.view!=="room"||!Re.hints||a<7||a>innerWidth-7||l<14||l>innerHeight-12;!c&&e.some(h=>Math.hypot(h.x-a,h.y-l)<(innerWidth<660?28:38))&&(c=!0),c||e.push(t),n.style.transform="translate3d("+Math.round(a)+"px,"+Math.round(l)+"px,0)",n.hidden=c,s!=="board"&&n.setAttribute("aria-pressed",String(Re[s]))}}function vn(i=!1){Ga=i,!(!wt||Pd||So)&&(Pd=!0,requestAnimationFrame(aw))}function aw(){if(Pd=!1,!(!wt||So))try{if(Zg(),sw(Xn,Re),at){let i=Pu(!Xg&&Re.view!=="room",hs,_o||Re.train);Yg?Ld():xr&&!at.getContext().isContextLost()&&(xr=!1,cg(i,()=>rw(Wn,Re.time==="Night"),()=>{Xg=!0,Pu(!1,hs,!1)},Ld))}Lu&&Lu.render(Ha,Xn,hs,Ga,bo,_o||Re.train)}catch(i){Nd(i)}}function Ld(){if(!at||!qn)return;clearTimeout(Tu);let i=at;at=null,Pu=null,i.dispose(),i.getContext().isContextLost()||i.forceContextLoss(),Wn=document.createElement("canvas"),Au.replaceChildren(Wn),qn.useSoftware(),wo.draw(Re),Lu=Cd(Wn,wt.lighting,en),Ke("#engine").textContent="Three.js  \xB7  Software rendering  \xB7  2,054,742 room triangles"}function Kg(i){if(!wt)return;if(i==="board"){gr("board");return}let e=Mo.find(t=>t.key===i);mr.click(),i==="train"?(Re.train=wt.train.toggle(),Re.train&&(Xa=performance.now(),yr())):(Re[i]=!Re[i],wt.sync(Re),hs++),Ud(e.name+(i==="train"?Re.train?" started":" stopped":Re[i]?" on":" off")),vn()}function gr(i){!en||i===Re.view||(Re.view==="board"&&Wa.exit(),Re.view==="journal"&&Ru.exit(),Cu.sync(),xr=!0,Va(!1),mr.click(),Re.view=i,document.body.dataset.view=i,us.group.visible=i==="room",us.group.traverse(e=>{e.isMesh&&(e.visible=i==="room")}),cs("button[data-view]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.view===i))),Id(),Iu.close(),yn=performance.now(),i!=="room"?(wt.anchor.position.set(-.12,-.3275,-.08),wt.anchor.rotation.y=i==="board"?jg():.927,en.props.visible=!1,en.play("idle",yn,fs),Nu()):(zi.update(0),Uu.sync(zi.phase)),qn.setView(i),i==="room"?Iu.restore():i==="board"?Wa.enter():i==="journal"&&Ru.enter(),bo++,yr())}var lw={idle:"Stand",wave:"Wave",jump:"Jump",run:"Run",think:"Think",smile:"Smile",sad:"Sad"};function Nu(){cs("[data-action]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.action===en.action)))}function Du(i,e=!1){en&&(e||mr.click(),yn=performance.now(),Eu=yn,en.play(i,yn,fs),bo++,Nu(),(fs||i==="idle")&&vn(),yr())}function cw(i,e){if(Re.view==="board"||Re.view==="journal")return;if(Re.view==="room"&&us){let u=new ya;if(u.setFromCamera({x:2*i/innerWidth-1,y:1-2*e/innerHeight},Xn),u.intersectObject(us.group,!0).length){gr("board");return}}let t=wt.anchor.position.clone(),n=u=>{let f=t.clone();return f.y+=u,f.project(Xn),[(f.x+1)*innerWidth/2,(1-f.y)*innerHeight/2]},[r,s]=n(.022),[o,a]=n(.3);if(Math.hypot(i-o,e-je.clamp(e,a,s))<Math.max(19,qn.scale()*.055)){Re.view==="room"?gr("boy"):Du("wave");return}if(Re.view==="boy")return;let l=qn.scale(),c=1/0,h;for(let u of Mo){let f=Math.hypot(i-u.x,e-u.y)/Math.max(22,u.radius*l);if(u.key==="laptop"||u.key==="lamp"){let d=(u.key==="laptop"?new O(.21,-.12,-.743):new O(.13,-.039,-.71)).project(Xn);f=Math.min(f,Math.hypot(i-(d.x+1)*innerWidth/2,e-(1-d.y)*innerHeight/2)/Math.max(17,.055*l))}if(u.key==="train"){let d=wt.train.getPosition().project(Xn);f=Math.min(f,Math.hypot(i-(d.x+1)*innerWidth/2,e-(1-d.y)*innerHeight/2)/Math.max(22,.095*l))}f<1&&f<c&&(c=f,h=u.key)}h&&Kg(h)}var yn=-1/0,Eu=0,Xa=0,Dd=!1,_o=!1;function yr(){So||Dd||document.hidden||(Dd=!0,requestAnimationFrame(uw))}function uw(i){if(Dd=!1,document.hidden)return;let e=(i-Xa)*.001;Xa=i;let t=!fs&&(Re.weather==="Rain"||Re.weather==="Snow");t&&wo.tick(i),wt&&(Re.train||_o)&&(_o=wt.train.update(Math.min(.12,e)),(_o||Re.train)&&vn(Ga));let n=zi&&Re.view==="room"&&!zi.paused;if(n&&i-yn>=(at?31:76)){let o=Math.min(at?.1:.17,(i-yn)*.001);yn=i,zi.update(o),Uu.sync(zi.phase),bo++,Iu.update(),vn(Ga)}let r=en&&Re.view!=="room"&&en.action!=="idle",s=en&&Re.view!=="room"&&!fs&&(r||at);if(s&&i-yn>=(r?30:50)){Eu=at?i:Eu+Math.min(i-yn,137);let o=en.update(Eu);yn=i,bo++,r&&!o&&Nu(),vn(Ga)}(t||_o||Re.train||s||n)&&yr()}function Rd(){xr=!0,document.body.dataset.time=Re.time,cs("button[data-time]").forEach(i=>i.setAttribute("aria-pressed",String(Re.time===i.dataset.time))),cs("button[data-weather]").forEach(i=>i.setAttribute("aria-pressed",String(Re.weather===i.dataset.weather))),Ke("#condition").innerHTML=vo(Re.weather),Ke("#weatherName").textContent=Re.weather,Ke("#weather").setAttribute("aria-label","Weather, "+Re.weather),wo.draw(Re),mr.sync(Re),yr(),wt&&(wt.sync(Re),hs++,vn())}function Va(i){Ke("#options").hidden=!i,Ke("#weather").setAttribute("aria-expanded",String(i))}function hw(){cs("[data-icon]").forEach(e=>e.innerHTML=e.dataset.icon==="boy"?ho("boy"):vo(e.dataset.icon)),cs("button[data-view]").forEach(e=>{e.insertAdjacentHTML("afterbegin",e.dataset.view==="journal"?E0:e.dataset.view==="board"?_0:ho(e.dataset.view)),e.onclick=()=>gr(e.dataset.view)});for(let[e,t]of Object.entries(lw)){let n=document.createElement("button");n.dataset.action=e,n.innerHTML=ho(e)+t,n.onclick=()=>Du(e),Ke("#actions").appendChild(n)}for(let e of Mo){let t=document.createElement("button");t.className="spot",t.innerHTML="<span>"+e.name+"</span>",t.setAttribute("aria-label",e.key==="board"?"\u6253\u958B\u7A97\u908A\u9ED1\u677F":e.name),t.style.setProperty("--delay",-.54*Mo.indexOf(e)+"s"),t.onclick=()=>Kg(e.key),e.btn=t,Ke("#spots").appendChild(t)}Ke("#hints").onclick=function(){Re.hints=!Re.hints,this.setAttribute("aria-pressed",String(Re.hints)),this.dataset.tip=(Re.hints?"Hide":"Show")+" hotspots",wt&&Zg()},Ke("#sound").onclick=function(){Re.sound=!Re.sound,mr.sync(Re),this.setAttribute("aria-pressed",String(Re.sound)),this.dataset.tip=Re.sound?"Sound off":"Sound on",this.innerHTML=vo(Re.sound?"sound":"muted"),Ud(Re.sound?"Sound on":"Sound off")},Ke("#expand").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.body.classList.toggle("immersive")}catch{document.body.classList.toggle("immersive")}i()};function i(){let e=!!document.fullscreenElement||document.body.classList.contains("immersive");Ke("#expand").innerHTML=vo(e?"shrink":"expand"),Ke("#expand").dataset.tip=e?"Exit full screen":"Full screen",Ke("#expand").setAttribute("aria-label",Ke("#expand").dataset.tip)}document.addEventListener("fullscreenchange",i),Ke("#help").onclick=()=>Ke("#guide").showModal(),Ke(".close").onclick=()=>Ke("#guide").close(),Ke("#guide").onclick=e=>{let t=Ke("#guide").getBoundingClientRect();(e.clientX<t.left||e.clientY<t.top||e.clientX>t.right||e.clientY>t.bottom)&&Ke("#guide").close()},cs("button[data-time]").forEach(e=>e.onclick=()=>{Re.time!==e.dataset.time&&(Re.time=e.dataset.time,Re.lamp=Re.bed=Re.tent=Re.time!=="Day",Rd())});for(let e of ow){let t=document.createElement("button");t.dataset.weather=e,t.innerHTML=vo(e)+e,t.onclick=()=>{Re.weather=e,Va(!1),Rd(),Ke("#weather").focus({preventScroll:!0})},Ke("#options").appendChild(t)}Ke("#weather").onclick=()=>Va(Ke("#options").hidden),document.addEventListener("pointerdown",e=>{e.target.closest(".picker")||Va(!1)}),document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(document.querySelector("dialog[open]"))return;if(Re.view==="journal"){gr("room");return}if(Re.view==="board"&&!document.body.classList.contains("immersive")){Wa.back()||gr("room");return}Va(!1),document.body.classList.remove("immersive"),i()}}),document.addEventListener("visibilitychange",()=>{yn=Xa=performance.now(),document.hidden||(xr=!0,wo.draw(Re),vn(),yr())}),window.addEventListener("resize",Jg),Ke("#retry").onclick=()=>location.reload(),Rd()}function wu(i){Ke("#progress").style.transform="scaleX("+Math.max(.03,i)+")",Ke("#percent").textContent=Math.round(i*100)+"%",i>=.94?Ke("#loading").textContent="Setting the lights":i>.6&&(Ke("#loading").textContent="Meeting your buddy")}function Nd(i){console.error(i),So=!0,document.body.classList.remove("live"),Ke("#loader").removeAttribute("aria-hidden"),Ke("#loading").textContent="The room couldn\u2019t load",Ke("#percent").textContent=i.message.slice(0,105),Ke("#retry").hidden=!1}function jg(){return innerWidth<=740&&innerHeight>490?1.073:.71}function Jg(){if(xr=!0,wt&&Re.view==="board"&&(wt.anchor.rotation.y=jg()),wo.draw(Re),!!qn){if(qn.fit(),at){let i=Math.max(innerWidth,innerHeight)>1800?1.65:2.25;at.setPixelRatio(Math.min(i,Math.max(devicePixelRatio,1.35),Math.sqrt(56e5/(innerWidth*innerHeight)))),at.setSize(innerWidth,innerHeight,!1)}vn()}}async function fw(){hw();let i={alpha:!0,antialias:!0,powerPreference:"high-performance"},e=new URLSearchParams(location.search).get("renderer")==="software"?null:Wn.getContext("webgl2",i);e&&(at=new $c({canvas:Wn,context:e,...i}),at.shadowMap.enabled=!0,at.shadowMap.type=Kl,at.shadowMap.autoUpdate=!1,at.shadowMap.needsUpdate=!0,at.setClearColor(0,0),at.debug.onShaderError=()=>{Yg=!0},Wn.addEventListener("webglcontextlost",o=>{at&&(o.preventDefault(),Ud("Restoring graphics\u2026"),clearTimeout(Tu),Tu=setTimeout(()=>{at?.getContext().isContextLost()&&qn&&(Ld(),vn())},3e3))}),Wn.addEventListener("webglcontextrestored",()=>{clearTimeout(Tu),at&&(at.setClearColor(0,0),at.shadowMap.needsUpdate=!0,xr=!0,hs++,wo.draw(Re),vn())})),Ke("#engine").textContent="Three.js  \xB7  "+(at?"WebGL 2":"Software rendering")+"  \xB7  2,054,742 room triangles";let t=await _d(o=>wu(o*.625)),n=await _d(o=>wu(.61+.39*o),hg);await new Promise(o=>requestAnimationFrame(o)),wt=Fg(t,Ha),wt.sync(Re),us=R0(Ha);let r=Mo.find(o=>o.key==="board");r.pt.fromArray(us.spot),r.radius=us.radius,Wa=D0(o=>Du(o,!0),()=>mr.click(),Cu,o=>{Ru.toBook(o),gr("journal")}),Ru=A0(Cu,Id,(o,a)=>{Wa.select(o,a),gr("board")},o=>Du(o,!0),()=>mr.click()),en=ag(n,wt.anchor),Nu(),zi=W0(en,wt.anchor,Re),Uu=a0(en,wt.anchor),Id(),fs&&zi.toggle(),at?.getContext().isContextLost()&&(at.dispose(),at=null,Wn=document.createElement("canvas"),Au.replaceChildren(Wn)),at?Pu=ug(at,Ha,Xn,wt.anchor):Lu=Cd(Wn,wt.lighting,en),qn=Lg(Au,Xn,vn,cw,!at||fs),qn.setView("room"),Iu=$0(zi,qn,()=>{mr.click(),yn=performance.now(),vn(),yr()}),Jg(),wu(.992);function s(){if(!(document.hidden||So))try{let o=fg(Ha,t,at,Wn,en.model);Ke("#engine").textContent!==o&&(Ke("#engine").textContent=o)}catch(o){Nd(o)}}requestAnimationFrame(()=>{s(),!So&&(wu(1),document.body.classList.add("live"),Ke("#loader").setAttribute("aria-hidden","true"),setInterval(()=>{s(),at&&!document.hidden&&(xr=!0,vn())},15e3),yn=Xa=performance.now(),yr())})}fw().catch(Nd);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
