const assets={"grain":"./assets/grain-282cecb329.webp","surface":"./assets/surface-f6e25daff4.webp","cliff":"./assets/cliff-b13443bf08.webp","field":"./assets/field-87a7d55d7d.webp","canopy":"./assets/canopy-8e41a6a57d.webp","strata":"./assets/strata-048f06d900.webp","powder":"./assets/powder-b0f1360ecf.webp","palette":"./assets/palette-74891114c8.webp","baked":"./assets/baked-4ca4c72cd9.webp","river":"./assets/river-7b5a063ac5.webp","banks":"./assets/banks-b3b5f8904e.webp","grid":"./assets/val-dbc7831156.dat","peaks":"./assets/big-2a97081b92.dat","vapor":"./assets/vap01-aa888ddd91.dat","music":["./assets/music0-9e797c1d05.mp3","./assets/music1-63d80c4d5d.mp3"],"views":["./assets/views0-2904f8e000.jpg","./assets/views1-59cbe4d7e6.jpg","./assets/views2-a78a8b7e7d.jpg","./assets/views3-51eee6e7ee.jpg","./assets/views4-9a94055169.jpg","./assets/views5-e0e1c1c80c.jpg","./assets/views6-ecc94546d9.jpg","./assets/views7-14fdd630fb.jpg","./assets/views8-3c25ffc494.jpg"],"east":"./assets/bro-5f89c8474d.dat"};
(()=>{var fh=0,ql=1,dh=2;var Yl=1,ph=2,jn=3,fi=0,Qt=1,mt=2,mi=0,ji=1,Oi=2,Zl=3,Kl=4,mh=5,Di=100,gh=101,vh=102,xh=103,yh=104,_h=200,bh=201,Mh=202,Sh=203,Fa=204,Na=205,wh=206,Th=207,Ah=208,Eh=209,Ch=210,Rh=211,Ph=212,Ih=213,Lh=214,ao=0,oo=1,lo=2,Qi=3,co=4,ho=5,uo=6,fo=7,Jl=0,Dh=1,Uh=2,gi=0,Fh=1,Nh=2,zh=3,Bh=4,Oh=5,kh=6,Vh=7;var $l=300,rr=301,sr=302,po=303,mo=304,ks=306,Ui=1e3,Li=1001,za=1002,jt=1003,Gh=1004;var Vs=1005;var Ct=1006,go=1007;var Qn=1008;var Rn=1009,jl=1010,Ql=1011,Jr=1012,vo=1013,Pn=1014,ei=1015,$r=1016,xo=1017,yo=1018,jr=1020,ec=35902,tc=1021,nc=1022,In=1023,ic=1024,rc=1025,kr=1026,Qr=1027,ki=1028,_o=1029,es=1030,bo=1031;var Mo=1033,Gs=33776,Hs=33777,Ws=33778,Xs=33779,So=35840,wo=35841,To=35842,Ao=35843,Eo=36196,Co=37492,Ro=37496,Po=37808,Io=37809,Lo=37810,Do=37811,Uo=37812,Fo=37813,No=37814,zo=37815,Bo=37816,Oo=37817,ko=37818,Vo=37819,Go=37820,Ho=37821,qs=36492,Wo=36494,Xo=36495,sc=36283,qo=36284,Yo=36285,Zo=36286;var Ms=2300,Ba=2301,Ua=2302,Ol=2400,kl=2401,Vl=2402;var Hh=3200,Wh=3201;var Xh=0,qh=1,vi="",gn="srgb",er="srgb-linear",Ss="linear",xt="srgb";var $i=7680;var Gl=519,Yh=512,Zh=513,Kh=514,ac=515,Jh=516,$h=517,jh=518,Qh=519,Oa=35044,oc=35048;var lc="300 es",Kn=2e3,ws=2001;var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qc=1234567,_s=Math.PI/180,Vr=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function cc(i,e){return(i%e+e)%e}function Df(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Uf(i,e,t){return i!==e?(t-i)/(e-i):0}function bs(i,e,t){return(1-t)*i+t*e}function Ff(i,e,t,n){return bs(i,e,1-Math.exp(-t*n))}function Nf(i,e=1){return e-Math.abs(cc(i,e*2)-e)}function zf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Of(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kf(i,e){return i+Math.random()*(e-i)}function Vf(i){return i*(.5-Math.random())}function Gf(i){i!==void 0&&(qc=i);let e=qc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hf(i){return i*_s}function Wf(i){return i*Vr}function Xf(i){return(i&i-1)===0&&i!==0}function qf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zf(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),h=s((e+n)/2),c=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*c,l*u,l*d,o*h);break;case"YZY":i.set(l*d,o*c,l*u,o*h);break;case"ZXZ":i.set(l*u,l*d,o*c,o*h);break;case"XZX":i.set(o*c,l*v,l*p,o*h);break;case"YXY":i.set(l*p,o*c,l*v,o*h);break;case"ZYZ":i.set(l*v,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qe={DEG2RAD:_s,RAD2DEG:Vr,generateUUID:hi,clamp:et,euclideanModulo:cc,mapLinear:Df,inverseLerp:Uf,lerp:bs,damp:Ff,pingpong:Nf,smoothstep:zf,smootherstep:Bf,randInt:Of,randFloat:kf,randFloatSpread:Vf,seededRandom:Gf,degToRad:Hf,radToDeg:Wf,isPowerOfTwo:Xf,ceilPowerOfTwo:qf,floorPowerOfTwo:Yf,setQuaternionFromProperEuler:Zf,normalize:vt,denormalize:kn},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,r,s,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h)}set(e,t,n,r,s,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],p=n[5],v=n[8],y=r[0],g=r[3],f=r[6],M=r[1],_=r[4],b=r[7],T=r[2],S=r[5],A=r[8];return s[0]=a*y+o*M+l*T,s[3]=a*g+o*_+l*S,s[6]=a*f+o*b+l*A,s[1]=h*y+c*M+u*T,s[4]=h*g+c*_+u*S,s[7]=h*f+c*b+u*A,s[2]=d*y+p*M+v*T,s[5]=d*g+p*_+v*S,s[8]=d*f+p*b+v*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-n*s*c+n*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*s,p=h*s-a*l,v=t*u+n*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=u*y,e[1]=(r*h-c*n)*y,e[2]=(o*n-r*a)*y,e[3]=d*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=p*y,e[7]=(n*l-h*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Ze;function hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eu(){let i=Gr("canvas");return i.style.display="block",i}var Yc={};function Ys(i){i in Yc||(Yc[i]=!0,console.warn(i))}function tu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function nu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function iu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Zc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vi?Ss:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var lt=Kf();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Gr("canvas")),Er.width=e.width,Er.height=e.height;let r=Er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jf=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vl(r[a].image)):s.push(vl(r[a]))}else s=vl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $f=0,sn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,r=Li,s=Ct,a=Qn,o=In,l=Rn,h=i.DEFAULT_ANISOTROPY,c=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=hi(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=$l;sn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],v=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+y)<.1&&Math.abs(v+g)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(h+1)/2,b=(p+1)/2,T=(f+1)/2,S=(c+d)/4,A=(u+y)/4,E=(v+g)/4;return _>b&&_>T?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=S/n,s=A/n):b>T?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=S/r,s=E/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=A/s,r=E/s),this.set(n,r,s,t),this}let M=Math.sqrt((g-v)*(g-v)+(u-y)*(u-y)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(u-y)/M,this.z=(d-c)/M,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new sn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],h=n[r+1],c=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],v=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=v,e[t+3]=y;return}if(u!==y||l!==d||h!==p||c!==v){let g=1-o,f=l*d+h*p+c*v+u*y,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let T=Math.sqrt(_),S=Math.atan2(T,f*M);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T}let b=o*M;if(l=l*g+d*b,h=h*g+p*b,c=c*g+v*b,u=u*g+y*b,g===1-o){let T=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=T,h*=T,c*=T,u*=T}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],h=n[r+2],c=n[r+3],u=s[a],d=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+c*u+l*p-h*d,e[t+1]=l*v+c*d+h*u-o*p,e[t+2]=h*v+c*p+o*d-l*u,e[t+3]=c*v-o*u-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=d*c*u+h*p*v,this._y=h*p*u-d*c*v,this._z=h*c*v+d*p*u,this._w=h*c*u-d*p*v;break;case"YXZ":this._x=d*c*u+h*p*v,this._y=h*p*u-d*c*v,this._z=h*c*v-d*p*u,this._w=h*c*u+d*p*v;break;case"ZXY":this._x=d*c*u-h*p*v,this._y=h*p*u+d*c*v,this._z=h*c*v+d*p*u,this._w=h*c*u-d*p*v;break;case"ZYX":this._x=d*c*u-h*p*v,this._y=h*p*u+d*c*v,this._z=h*c*v-d*p*u,this._w=h*c*u+d*p*v;break;case"YZX":this._x=d*c*u+h*p*v,this._y=h*p*u+d*c*v,this._z=h*c*v-d*p*u,this._w=h*c*u-d*p*v;break;case"XZY":this._x=d*c*u-h*p*v,this._y=h*p*u-d*c*v,this._z=h*c*v+d*p*u,this._w=h*c*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+a*o+r*h-s*l,this._y=r*c+a*l+s*o-n*h,this._z=s*c+a*h+n*l-r*o,this._w=a*c-n*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*n),c=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*h+a*u-o*c,this.y=n+l*c+o*h-s*u,this.z=r+l*u+s*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new G,Jc=new Vn,Tn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(s,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),pa.subVectors(this.max,gs),Cr.subVectors(e.a,gs),Rr.subVectors(e.b,gs),Pr.subVectors(e.c,gs),Ti.subVectors(Rr,Cr),Ai.subVectors(Pr,Rr),Yi.subVectors(Cr,Pr);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Yi.z,Yi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Yi.z,0,-Yi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Yi.y,Yi.x,0];return!yl(t,Cr,Rr,Pr,pa)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,Cr,Rr,Pr,pa))?!1:(ma.crossVectors(Ti,Ai),t=[ma.x,ma.y,ma.z],yl(t,Cr,Rr,Pr,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},si=[new G,new G,new G,new G,new G,new G,new G,new G],zn=new G,da=new Tn,Cr=new G,Rr=new G,Pr=new G,Ti=new G,Ai=new G,Yi=new G,gs=new G,pa=new G,ma=new G,Zi=new G;function yl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zi.fromArray(i,s);let o=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),l=e.dot(Zi),h=t.dot(Zi),c=n.dot(Zi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var jf=new Tn,vs=new G,_l=new G,Ut=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(_l)),this.expandByPoint(vs.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new G,bl=new G,ga=new G,Ei=new G,Ml=new G,va=new G,Sl=new G,As=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bl.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(bl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=Ei.dot(this.direction),l=-Ei.dot(ga),h=Ei.lengthSq(),c=Math.abs(1-a*a),u,d,p,v;if(c>0)if(u=a*l-o,d=a*o-l,v=s*c,u>=0)if(d>=-v)if(d<=v){let y=1/c;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-v?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bl).addScaledVector(ga,d),p}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),r=ai.dot(ai)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,r,s){Ml.subVectors(t,e),va.subVectors(n,e),Sl.crossVectors(Ml,va);let a=this.direction.dot(Sl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,e);let l=o*this.direction.dot(va.crossVectors(Ei,va));if(l<0)return null;let h=o*this.direction.dot(Ml.cross(Ei));if(h<0||l+h>a)return null;let c=-o*Ei.dot(Sl);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,r,s,a,o,l,h,c,u,d,p,v,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,h,c,u,d,p,v,y,g)}set(e,t,n,r,s,a,o,l,h,c,u,d,p,v,y,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),h=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*c,p=a*u,v=o*c,y=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=p+v*h,t[5]=d-y*h,t[9]=-o*l,t[2]=y-d*h,t[6]=v+p*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*c,p=l*u,v=h*c,y=h*u;t[0]=d+y*o,t[4]=v*o-p,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=p*o-v,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*c,p=l*u,v=h*c,y=h*u;t[0]=d-y*o,t[4]=-a*u,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*c,t[9]=y-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*c,p=a*u,v=o*c,y=o*u;t[0]=l*c,t[4]=v*h-p,t[8]=d*h+y,t[1]=l*u,t[5]=y*h+d,t[9]=p*h-v,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*h,v=o*l,y=o*h;t[0]=l*c,t[4]=y-d*u,t[8]=v*u+p,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*u+v,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,p=a*h,v=o*l,y=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+y,t[5]=a*c,t[9]=p*u-v,t[2]=v*u-p,t[6]=o*c,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qf,e,ed)}lookAt(e,t,n){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(n,pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(n,pn)),Ci.normalize(),xa.crossVectors(pn,Ci),r[0]=Ci.x,r[4]=xa.x,r[8]=pn.x,r[1]=Ci.y,r[5]=xa.y,r[9]=pn.y,r[2]=Ci.z,r[6]=xa.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],p=n[13],v=n[2],y=n[6],g=n[10],f=n[14],M=n[3],_=n[7],b=n[11],T=n[15],S=r[0],A=r[4],E=r[8],x=r[12],m=r[1],w=r[5],R=r[9],D=r[13],L=r[2],z=r[6],U=r[10],F=r[14],N=r[3],Y=r[7],$=r[11],ie=r[15];return s[0]=a*S+o*m+l*L+h*N,s[4]=a*A+o*w+l*z+h*Y,s[8]=a*E+o*R+l*U+h*$,s[12]=a*x+o*D+l*F+h*ie,s[1]=c*S+u*m+d*L+p*N,s[5]=c*A+u*w+d*z+p*Y,s[9]=c*E+u*R+d*U+p*$,s[13]=c*x+u*D+d*F+p*ie,s[2]=v*S+y*m+g*L+f*N,s[6]=v*A+y*w+g*z+f*Y,s[10]=v*E+y*R+g*U+f*$,s[14]=v*x+y*D+g*F+f*ie,s[3]=M*S+_*m+b*L+T*N,s[7]=M*A+_*w+b*z+T*Y,s[11]=M*E+_*R+b*U+T*$,s[15]=M*x+_*D+b*F+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],p=e[14],v=e[3],y=e[7],g=e[11],f=e[15];return v*(+s*l*u-r*h*u-s*o*d+n*h*d+r*o*p-n*l*p)+y*(+t*l*p-t*h*d+s*a*d-r*a*p+r*h*c-s*l*c)+g*(+t*h*u-t*o*p-s*a*u+n*a*p+s*o*c-n*h*c)+f*(-r*o*c-t*l*u+t*o*d+r*a*u-n*a*d+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],p=e[11],v=e[12],y=e[13],g=e[14],f=e[15],M=u*g*h-y*d*h+y*l*p-o*g*p-u*l*f+o*d*f,_=v*d*h-c*g*h-v*l*p+a*g*p+c*l*f-a*d*f,b=c*y*h-v*u*h+v*o*p-a*y*p-c*o*f+a*u*f,T=v*u*l-c*y*l-v*o*d+a*y*d+c*o*g-a*u*g,S=t*M+n*_+r*b+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=M*A,e[1]=(y*d*s-u*g*s-y*r*p+n*g*p+u*r*f-n*d*f)*A,e[2]=(o*g*s-y*l*s+y*r*h-n*g*h-o*r*f+n*l*f)*A,e[3]=(u*l*s-o*d*s-u*r*h+n*d*h+o*r*p-n*l*p)*A,e[4]=_*A,e[5]=(c*g*s-v*d*s+v*r*p-t*g*p-c*r*f+t*d*f)*A,e[6]=(v*l*s-a*g*s-v*r*h+t*g*h+a*r*f-t*l*f)*A,e[7]=(a*d*s-c*l*s+c*r*h-t*d*h-a*r*p+t*l*p)*A,e[8]=b*A,e[9]=(v*u*s-c*y*s-v*n*p+t*y*p+c*n*f-t*u*f)*A,e[10]=(a*y*s-v*o*s+v*n*h-t*y*h-a*n*f+t*o*f)*A,e[11]=(c*o*s-a*u*s-c*n*h+t*u*h+a*n*p-t*o*p)*A,e[12]=T*A,e[13]=(c*y*r-v*u*r+v*n*d-t*y*d-c*n*g+t*u*g)*A,e[14]=(v*o*r-a*y*r-v*n*l+t*y*l+a*n*g-t*o*g)*A,e[15]=(a*u*r-c*o*r+c*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,h=s*a,c=s*o;return this.set(h*a+n,h*o-r*l,h*l+r*o,0,h*o+r*l,c*o+n,c*l-r*a,0,h*l-r*o,c*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,c=a+a,u=o+o,d=s*h,p=s*c,v=s*u,y=a*c,g=a*u,f=o*u,M=l*h,_=l*c,b=l*u,T=n.x,S=n.y,A=n.z;return r[0]=(1-(y+f))*T,r[1]=(p+b)*T,r[2]=(v-_)*T,r[3]=0,r[4]=(p-b)*S,r[5]=(1-(d+f))*S,r[6]=(g+M)*S,r[7]=0,r[8]=(v+_)*A,r[9]=(g-M)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ir.set(r[0],r[1],r[2]).length(),a=Ir.set(r[4],r[5],r[6]).length(),o=Ir.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bn.copy(this);let h=1/s,c=1/a,u=1/o;return Bn.elements[0]*=h,Bn.elements[1]*=h,Bn.elements[2]*=h,Bn.elements[4]*=c,Bn.elements[5]*=c,Bn.elements[6]*=c,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Kn){let l=this.elements,h=2*s/(t-e),c=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,v;if(o===Kn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ws)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Kn){let l=this.elements,h=1/(t-e),c=1/(n-r),u=1/(a-s),d=(t+e)*h,p=(n+r)*c,v,y;if(o===Kn)v=(a+s)*u,y=-2*u;else if(o===ws)v=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new G,Bn=new dt,Qf=new G(0,0,0),ed=new G(1,1,1),Ci=new G,xa=new G,pn=new G,$c=new dt,jc=new Vn,An=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],c=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},td=0,Qc=new G,Lr=new Vn,oi=new dt,ya=new G,xs=new G,nd=new G,id=new Vn,eh=new G(1,0,0),th=new G(0,1,0),nh=new G(0,0,1),ih={type:"added"},rd={type:"removed"},Dr={type:"childadded",child:null},wl={type:"childremoved",child:null},vn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new An,n=new Vn,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(xs,ya,this.up):oi.lookAt(ya,xs,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),Lr.setFromRotationMatrix(oi),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ih),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rd),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ih),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};vn.DEFAULT_UP=new G(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new G,li=new G,Tl=new G,ci=new G,Ur=new G,Fr=new G,rh=new G,Al=new G,El=new G,Cl=new G,Rl=new _t,Pl=new _t,Il=new _t,Ii=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),On.subVectors(e,t),r.cross(On);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){On.subVectors(r,t),li.subVectors(n,t),Tl.subVectors(e,t);let a=On.dot(On),o=On.dot(li),l=On.dot(Tl),h=li.dot(li),c=li.dot(Tl),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,v=(a*c-o*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Rl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Rl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Rl,s.x),a.addScaledVector(Pl,s.y),a.addScaledVector(Il,s.z),a}static isFrontFacing(e,t,n,r){return On.subVectors(n,t),li.subVectors(e,t),On.cross(li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ur.subVectors(r,n),Fr.subVectors(s,n),Al.subVectors(e,n);let l=Ur.dot(Al),h=Fr.dot(Al);if(l<=0&&h<=0)return t.copy(n);El.subVectors(e,r);let c=Ur.dot(El),u=Fr.dot(El);if(c>=0&&u<=c)return t.copy(r);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(Ur,a);Cl.subVectors(e,s);let p=Ur.dot(Cl),v=Fr.dot(Cl);if(v>=0&&p<=v)return t.copy(s);let y=p*h-l*v;if(y<=0&&h>=0&&v<=0)return o=h/(h-v),t.copy(n).addScaledVector(Fr,o);let g=c*v-p*u;if(g<=0&&u-c>=0&&p-v>=0)return rh.subVectors(s,r),o=(u-c)/(u-c+(p-v)),t.copy(r).addScaledVector(rh,o);let f=1/(g+y+d);return a=y*f,o=d*f,t.copy(n).addScaledVector(Ur,a).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=cc(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ll(a,s,e+1/3),this.g=Ll(a,s,e),this.b=Ll(a,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=gn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return lt.fromWorkingColorSpace(rn.copy(this),e),Math.round(et(rn.r*255,0,255))*65536+Math.round(et(rn.g*255,0,255))*256+Math.round(et(rn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,s=rn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=gn){lt.fromWorkingColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(_a);let n=bs(Ri.h,_a.h,t),r=bs(Ri.s,_a.s,t),s=bs(Ri.l,_a.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new at;at.NAMES=ru;var sd=0,Fi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=ji,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Na,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Cs=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new G,ba=new tt,ad=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oa&&(e.usage=this.usage),e}};var Rs=class extends Wt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Ps=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Is=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},od=0,wn=new dt,Dl=new vn,Nr=new G,mn=new Tn,ys=new Tn,$t=new G,Ft=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?Is:Ps)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ys.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(mn.min,ys.min),mn.expandByPoint($t),$t.addVectors(mn.max,ys.max),mn.expandByPoint($t)):(mn.expandByPoint(ys.min),mn.expandByPoint(ys.max))}mn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)$t.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared($t));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)$t.fromBufferAttribute(o,h),l&&(Nr.fromBufferAttribute(e,h),$t.add(Nr)),r=Math.max(r,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new G,l[E]=new G;let h=new G,c=new G,u=new G,d=new tt,p=new tt,v=new tt,y=new G,g=new G;function f(E,x,m){h.fromBufferAttribute(n,E),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,x),v.fromBufferAttribute(s,m),c.sub(h),u.sub(h),p.sub(d),v.sub(d);let w=1/(p.x*v.y-v.x*p.y);isFinite(w)&&(y.copy(c).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(w),g.copy(u).multiplyScalar(p.x).addScaledVector(c,-v.x).multiplyScalar(w),o[E].add(y),o[x].add(y),o[m].add(y),l[E].add(g),l[x].add(g),l[m].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,x=M.length;E<x;++E){let m=M[E],w=m.start,R=m.count;for(let D=w,L=w+R;D<L;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new G,b=new G,T=new G,S=new G;function A(E){T.fromBufferAttribute(r,E),S.copy(T);let x=o[E];_.copy(x),_.sub(T.multiplyScalar(T.dot(x))).normalize(),b.crossVectors(S,x);let w=b.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,w)}for(let E=0,x=M.length;E<x;++E){let m=M[E],w=m.start,R=m.count;for(let D=w,L=w+R;D<L;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new G,s=new G,a=new G,o=new G,l=new G,h=new G,c=new G,u=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let f=0;f<c;f++)d[v++]=h[p++]}return new Wt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,n);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let h in r){let c=r[h];this.setAttribute(h,c.clone(t))}let s=e.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new dt,Ki=new As,Ma=new Ut,ah=new G,Sa=new G,wa=new G,Ta=new G,Ul=new G,Aa=new G,oh=new G,Ea=new G,nt=class extends vn{constructor(e=new Ft,t=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Aa.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=o[l],u=s[l];c!==0&&(Ul.fromBufferAttribute(u,e),a?Aa.addScaledVector(Ul,c):Aa.addScaledVector(Ul.sub(t),c))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),!(Ma.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Ma,ah)===null||Ki.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(sh.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(sh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],f=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=M,T=_;b<T;b+=3){let S=o.getX(b),A=o.getX(b+1),E=o.getX(b+2);r=Ca(this,f,e,n,h,c,u,S,A,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=v,f=y;g<f;g+=3){let M=o.getX(g),_=o.getX(g+1),b=o.getX(g+2);r=Ca(this,a,e,n,h,c,u,M,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],f=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=M,T=_;b<T;b+=3){let S=b,A=b+1,E=b+2;r=Ca(this,f,e,n,h,c,u,S,A,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=v,f=y;g<f;g+=3){let M=g,_=g+1,b=g+2;r=Ca(this,a,e,n,h,c,u,M,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function ld(i,e,t,n,r,s,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===fi,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ea);return h<t.near||h>t.far?null:{distance:h,point:Ea.clone(),object:i}}function Ca(i,e,t,n,r,s,a,o,l,h){i.getVertexPosition(o,Sa),i.getVertexPosition(l,wa),i.getVertexPosition(h,Ta);let c=ld(i,e,t,n,Sa,wa,Ta,oh);if(c){let u=new G;Ii.getBarycoord(oh,Sa,wa,Ta,u),r&&(c.uv=Ii.getInterpolatedAttribute(r,o,l,h,u,new tt)),s&&(c.uv1=Ii.getInterpolatedAttribute(s,o,l,h,u,new tt)),a&&(c.normal=Ii.getInterpolatedAttribute(a,o,l,h,u,new G),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new G,materialIndex:0};Ii.getNormal(Sa,wa,Ta,d.normal),c.face=d,c.barycoord=u}return c}var Xr=class i extends Ft{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2));function v(y,g,f,M,_,b,T,S,A,E,x){let m=b/A,w=T/E,R=b/2,D=T/2,L=S/2,z=A+1,U=E+1,F=0,N=0,Y=new G;for(let $=0;$<U;$++){let ie=$*w-D;for(let Q=0;Q<z;Q++){let me=Q*m-R;Y[y]=me*M,Y[g]=ie*_,Y[f]=L,h.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[f]=S>0?1:-1,c.push(Y.x,Y.y,Y.z),u.push(Q/A),u.push(1-$/E),F+=1}}for(let $=0;$<E;$++)for(let ie=0;ie<A;ie++){let Q=d+ie+z*$,me=d+ie+z*($+1),K=d+(ie+1)+z*($+1),j=d+(ie+1)+z*$;l.push(Q,me,j),l.push(me,K,j),N+=6}o.addGroup(p,N,x),p+=N,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let r in n)e[r]=n[r]}return e}function cd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var su={clone:ar,merge:an},hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=cd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ls=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new G,lh=new tt,ch=new tt,Vt=class extends Ls{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,lh,ch),t.subVectors(ch,lh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/h,r*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zr=-90,Br=1,Ga=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(zr,Br,e,t);r.layers=this.layers,this.add(r);let s=new Vt(zr,Br,e,t);s.layers=this.layers,this.add(s);let a=new Vt(zr,Br,e,t);a.layers=this.layers,this.add(a);let o=new Vt(zr,Br,e,t);o.layers=this.layers,this.add(o);let l=new Vt(zr,Br,e,t);l.layers=this.layers,this.add(l);let h=new Vt(zr,Br,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ds=class extends sn{constructor(e=[],t=rr,n,r,s,a,o,l,h,c){super(e,t,n,r,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ds(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ct}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xr(5,5,5),s=new it({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:mi});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ct),new Ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Jn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fd={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),f=this._getHandJoint(h,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,v=.005;h.inputState.pinching&&d>p+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var En=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new G,Yr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zr=class extends sn{constructor(e=null,t=1,n=1,r,s,a,o,l,h=jt,c=jt,u,d){super(null,a,o,l,h,c,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class extends Wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Fl=new G,dd=new G,pd=new Ze,Zn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Fl.subVectors(n,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pd.getNormalMatrix(e),r=this.coplanarPoint(Fl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Ut,Ra=new G,Ni=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,a=new Zn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],h=r[4],c=r[5],u=r[6],d=r[7],p=r[8],v=r[9],y=r[10],g=r[11],f=r[12],M=r[13],_=r[14],b=r[15];if(n[0].setComponents(l-s,d-h,g-p,b-f).normalize(),n[1].setComponents(l+s,d+h,g+p,b+f).normalize(),n[2].setComponents(l+a,d+c,g+v,b+M).normalize(),n[3].setComponents(l-a,d-c,g-v,b-M).normalize(),n[4].setComponents(l-o,d-u,g-y,b-_).normalize(),t===Kn)n[5].setComponents(l+o,d+u,g+y,b+_).normalize();else if(t===ws)n[5].setComponents(o,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ra.x=r.normal.x>0?e.max.x:e.min.x,Ra.y=r.normal.y>0?e.max.y:e.min.y,Ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xa=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hh=new dt,Hl=new As,Pa=new Ut,Ia=new G,Us=class extends vn{constructor(e=new Ft,t=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Pa.radius+=s,e.ray.intersectsSphere(Pa)===!1)return;hh.copy(r).invert(),Hl.copy(e.ray).applyMatrix4(hh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,y=p;v<y;v++){let g=h.getX(v);Ia.fromBufferAttribute(u,g),uh(Ia,g,l,r,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,y=p;v<y;v++)Ia.fromBufferAttribute(u,v),uh(Ia,v,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function uh(i,e,t,n,r,s,a){let o=Hl.distanceSqToPoint(i);if(o<t){let l=new G;Hl.closestPointToPoint(i,l),l.applyMatrix4(n);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Cn=class extends sn{constructor(e,t,n,r,s,a,o,l,h){super(e,t,n,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class extends sn{constructor(e,t,n=Pn,r,s,a,o=jt,l=jt,h,c=kr){if(c!==kr&&c!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,h;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),h=n[r]-a,h<0)o=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let c=n[r],d=n[r+1]-c,p=(a-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new tt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],s=[],a=[],o=new G,l=new dt;for(let p=0;p<=e;p++){let v=p/e;r[p]=this.getTangentAt(v,new G)}s[0]=new G,a[0]=new G;let h=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(et(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(et(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function fc(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){r(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,c,u){let d=(a-s)/h-(o-s)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,p*=c,r(a,o,d,p)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var La=new G,Nl=new fc,zl=new fc,Bl=new fc,tr=class extends qa{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,c;this.closed||o>0?h=r[(o-1)%s]:(La.subVectors(r[0],r[1]).add(r[0]),h=La);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(La.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=La),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),Nl.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,v,y,g),zl.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,v,y,g),Bl.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,v,y,g)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),zl.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Bl.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Nl.calc(l),zl.calc(l),Bl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ya=class i extends Ft{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),h(n),c(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new G,b=new G,T=new G;for(let S=0;S<t.length;S+=3)p(t[S+0],_),p(t[S+1],b),p(t[S+2],T),l(_,b,T,M)}function l(M,_,b,T){let S=T+1,A=[];for(let E=0;E<=S;E++){A[E]=[];let x=M.clone().lerp(b,E/S),m=_.clone().lerp(b,E/S),w=S-E;for(let R=0;R<=w;R++)R===0&&E===S?A[E][R]=x:A[E][R]=x.clone().lerp(m,R/w)}for(let E=0;E<S;E++)for(let x=0;x<2*(S-E)-1;x++){let m=Math.floor(x/2);x%2===0?(d(A[E][m+1]),d(A[E+1][m]),d(A[E][m])):(d(A[E][m+1]),d(A[E+1][m+1]),d(A[E+1][m]))}}function h(M){let _=new G;for(let b=0;b<s.length;b+=3)_.x=s[b+0],_.y=s[b+1],_.z=s[b+2],_.normalize().multiplyScalar(M),s[b+0]=_.x,s[b+1]=_.y,s[b+2]=_.z}function c(){let M=new G;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];let b=g(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;a.push(b,1-T)}v(),u()}function u(){for(let M=0;M<a.length;M+=6){let _=a[M+0],b=a[M+2],T=a[M+4],S=Math.max(_,b,T),A=Math.min(_,b,T);S>.9&&A<.1&&(_<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function p(M,_){let b=M*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function v(){let M=new G,_=new G,b=new G,T=new G,S=new tt,A=new tt,E=new tt;for(let x=0,m=0;x<s.length;x+=9,m+=6){M.set(s[x+0],s[x+1],s[x+2]),_.set(s[x+3],s[x+4],s[x+5]),b.set(s[x+6],s[x+7],s[x+8]),S.set(a[m+0],a[m+1]),A.set(a[m+2],a[m+3]),E.set(a[m+4],a[m+5]),T.copy(M).add(_).add(b).divideScalar(3);let w=g(T);y(S,m+0,M,w),y(A,m+2,_,w),y(E,m+4,b,w)}}function y(M,_,b,T){T<0&&M.x===1&&(a[_]=M.x-1),b.x===0&&b.z===0&&(a[_]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Fs=class i extends Ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var nr=class i extends Ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),h=o+1,c=l+1,u=e/o,d=t/l,p=[],v=[],y=[],g=[];for(let f=0;f<c;f++){let M=f*d-a;for(let _=0;_<h;_++){let b=_*u-s;v.push(b,-M,0),y.push(0,0,1),g.push(_/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let _=M+h*f,b=M+h*(f+1),T=M+1+h*(f+1),S=M+1+h*f;p.push(_,b,S),p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ns=class i extends Ft{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new G,d=new G,p=[],v=[],y=[],g=[];for(let f=0;f<=n;f++){let M=[],_=f/n,b=0;f===0&&a===0?b=.5/t:f===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let S=T/t;u.x=-e*Math.cos(r+S*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+S*s)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(S+b,1-_),M.push(h++)}c.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let _=c[f][M+1],b=c[f][M],T=c[f+1][M],S=c[f+1][M+1];(f!==0||a>0)&&p.push(_,b,S),(f!==n-1||l<Math.PI)&&p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Za=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function md(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ja=class extends ir{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:s=e,o=2*t-n;break;case Vl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,l=2*n-t;break;case Vl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-t)/(r-t),y=v*v,g=y*v,f=-d*g+2*d*y-d*v,M=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*v+1,_=(-1-p)*g+(1.5+p)*y+.5*v,b=p*g-p*y;for(let T=0;T!==o;++T)s[T]=f*a[c+T]+M*a[h+T]+_*a[l+T]+b*a[u+T];return s}},$a=class extends ir{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(n-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)s[d]=a[h+d]*u+a[l+d]*c;return s}},ja=class extends ir{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&md(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ua,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let v=0;v!==n;++v){let y=t[u+v];if(y!==t[d+v]||y!==t[p+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ba;var zi=class extends xn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ms;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}};Qa.prototype.ValueTypeName="color";var eo=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}};eo.prototype.ValueTypeName="number";var to=class extends ir{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),h=e*o;for(let c=h+o;h!==c;h+=4)Vn.slerpFlat(s,0,a,h-o,a,h,l);return s}},zs=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends xn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ms;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends xn{constructor(e,t,n,r){super(e,t,n,r)}};no.prototype.ValueTypeName="vector";var Wl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},io=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],v=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return v}return null}}},au=new io,Kr=class{constructor(e){this.manager=e!==void 0?e:au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends Kr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Wl.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Gr("img");function l(){c(),Wl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(u){c(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Bs=class extends Kr{constructor(e){super(e)}load(e,t,n,r){let s=new sn,a=new ro(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var $n=class extends Ls{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Pt=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var so=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var dc="\\[\\]\\.:\\/",gd=new RegExp("["+dc+"]","g"),pc="[^"+dc+"]",vd="[^"+dc.replace("\\.","")+"]",xd=/((?:WC+[\/:])*)/.source.replace("WC",pc),yd=/(WCOD+)?/.source.replace("WCOD",vd),_d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Md=new RegExp("^"+xd+yd+_d+bd+"$"),Sd=["material","materials","bones","map"],Xl=class{constructor(e,t,n){let r=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gd,"")}static parseTrackName(e){let t=Md.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Sd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Xl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Os=class extends Wa{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function mc(i,e,t,n){let r=wd(n);switch(t){case tc:return i*e;case ic:return i*e;case rc:return i*e*2;case ki:return i*e/r.components*r.byteLength;case _o:return i*e/r.components*r.byteLength;case es:return i*e*2/r.components*r.byteLength;case bo:return i*e*2/r.components*r.byteLength;case nc:return i*e*3/r.components*r.byteLength;case In:return i*e*4/r.components*r.byteLength;case Mo:return i*e*4/r.components*r.byteLength;case Gs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case Ao:return Math.max(i,16)*Math.max(e,8)/4;case So:case To:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qs:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wd(i){switch(i){case Rn:case jl:return{byteLength:1,components:1};case Jr:case Ql:case $r:return{byteLength:2,components:1};case xo:case yo:return{byteLength:2,components:4};case Pn:case vo:case ei:return{byteLength:4,components:1};case ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function Pu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ad(i){let e=new WeakMap;function t(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){let v=u[d],y=u[p];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let y=u[p];i.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:r,remove:s,update:a}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fd=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Vd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,$d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Tp=`struct PhysicalMaterial {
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
}`,Ap=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Um=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,e0=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Ed,alphahash_pars_fragment:Cd,alphamap_fragment:Rd,alphamap_pars_fragment:Pd,alphatest_fragment:Id,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:Ud,batching_pars_vertex:Fd,batching_vertex:Nd,begin_vertex:zd,beginnormal_vertex:Bd,bsdfs:Od,iridescence_fragment:kd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Zd,color_vertex:Kd,common:Jd,cube_uv_reflection_fragment:$d,defaultnormal_vertex:jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:ep,emissivemap_fragment:tp,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:rp,envmap_fragment:sp,envmap_common_pars_fragment:ap,envmap_pars_fragment:op,envmap_pars_vertex:lp,envmap_physical_pars_fragment:yp,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:fp,fog_pars_fragment:dp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:vp,lights_pars_begin:xp,lights_toon_fragment:_p,lights_toon_pars_fragment:bp,lights_phong_fragment:Mp,lights_phong_pars_fragment:Sp,lights_physical_fragment:wp,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:Ep,lights_fragment_end:Cp,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Np,metalnessmap_fragment:zp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:Op,morphcolor_vertex:kp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Hp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:Zp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Qp,opaque_fragment:em,packing:tm,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:rm,dithering_pars_fragment:sm,roughnessmap_fragment:am,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:cm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:fm,skinning_pars_vertex:dm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:gm,specularmap_pars_fragment:vm,tonemapping_fragment:xm,tonemapping_pars_fragment:ym,transmission_fragment:_m,transmission_pars_fragment:bm,uv_pars_fragment:Mm,uv_pars_vertex:Sm,uv_vertex:wm,worldpos_vertex:Tm,background_vert:Am,background_frag:Em,backgroundCube_vert:Cm,backgroundCube_frag:Rm,cube_vert:Pm,cube_frag:Im,depth_vert:Lm,depth_frag:Dm,distanceRGBA_vert:Um,distanceRGBA_frag:Fm,equirect_vert:Nm,equirect_frag:zm,linedashed_vert:Bm,linedashed_frag:Om,meshbasic_vert:km,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Hm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Zm,meshphong_frag:Km,meshphysical_vert:Jm,meshphysical_frag:$m,meshtoon_vert:jm,meshtoon_frag:Qm,points_vert:e0,points_frag:t0,shadow_vert:n0,shadow_frag:i0,sprite_vert:r0,sprite_frag:s0},Ce={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ti={basic:{uniforms:an([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:an([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:an([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:an([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:an([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:an([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:an([Ce.points,Ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:an([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:an([Ce.common,Ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:an([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:an([Ce.sprite,Ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:an([Ce.common,Ce.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:an([Ce.lights,Ce.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ti.physical={uniforms:an([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ko={r:0,b:0,g:0},or=new An,a0=new dt;function o0(i,e,t,n,r,s,a){let o=new at(0),l=s===!0?0:1,h,c,u=null,d=0,p=null;function v(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function y(_){let b=!1,T=v(_);T===null?f(o,l):T&&T.isColor&&(f(T,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,b){let T=v(b);T&&(T.isCubeTexture||T.mapping===ks)?(c===void 0&&(c=new nt(new Xr(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:ar(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),or.copy(b.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),c.material.uniforms.envMap.value=T,c.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(or)),c.material.toneMapped=lt.getTransfer(T.colorSpace)!==xt,(u!==T||d!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new nt(new nr(2,2),new it({name:"BackgroundMaterial",uniforms:ar(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=lt.getTransfer(T.colorSpace)!==xt,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function f(_,b){_.getRGB(Ko,uc(i)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,b,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:y,addToRenderList:g,dispose:M}}function l0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(m,w,R,D,L){let z=!1,U=u(D,R,w);s!==U&&(s=U,h(s.object)),z=p(m,D,R,L),z&&v(m,D,R,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(m,w,R,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function h(m){return i.bindVertexArray(m)}function c(m){return i.deleteVertexArray(m)}function u(m,w,R){let D=R.wireframe===!0,L=n[m.id];L===void 0&&(L={},n[m.id]=L);let z=L[w.id];z===void 0&&(z={},L[w.id]=z);let U=z[D];return U===void 0&&(U=d(l()),z[D]=U),U}function d(m){let w=[],R=[],D=[];for(let L=0;L<t;L++)w[L]=0,R[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:D,object:m,attributes:{},index:null}}function p(m,w,R,D){let L=s.attributes,z=w.attributes,U=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let $=L[N],ie=z[N];if(ie===void 0&&(N==="instanceMatrix"&&m.instanceMatrix&&(ie=m.instanceMatrix),N==="instanceColor"&&m.instanceColor&&(ie=m.instanceColor)),$===void 0||$.attribute!==ie||ie&&$.data!==ie.data)return!0;U++}return s.attributesNum!==U||s.index!==D}function v(m,w,R,D){let L={},z=w.attributes,U=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let $=z[N];$===void 0&&(N==="instanceMatrix"&&m.instanceMatrix&&($=m.instanceMatrix),N==="instanceColor"&&m.instanceColor&&($=m.instanceColor));let ie={};ie.attribute=$,$&&$.data&&(ie.data=$.data),L[N]=ie,U++}s.attributes=L,s.attributesNum=U,s.index=D}function y(){let m=s.newAttributes;for(let w=0,R=m.length;w<R;w++)m[w]=0}function g(m){f(m,0)}function f(m,w){let R=s.newAttributes,D=s.enabledAttributes,L=s.attributeDivisors;R[m]=1,D[m]===0&&(i.enableVertexAttribArray(m),D[m]=1),L[m]!==w&&(i.vertexAttribDivisor(m,w),L[m]=w)}function M(){let m=s.newAttributes,w=s.enabledAttributes;for(let R=0,D=w.length;R<D;R++)w[R]!==m[R]&&(i.disableVertexAttribArray(R),w[R]=0)}function _(m,w,R,D,L,z,U){U===!0?i.vertexAttribIPointer(m,w,R,L,z):i.vertexAttribPointer(m,w,R,D,L,z)}function b(m,w,R,D){y();let L=D.attributes,z=R.getAttributes(),U=w.defaultAttributeValues;for(let F in z){let N=z[F];if(N.location>=0){let Y=L[F];if(Y===void 0&&(F==="instanceMatrix"&&m.instanceMatrix&&(Y=m.instanceMatrix),F==="instanceColor"&&m.instanceColor&&(Y=m.instanceColor)),Y!==void 0){let $=Y.normalized,ie=Y.itemSize,Q=e.get(Y);if(Q===void 0)continue;let me=Q.buffer,K=Q.type,j=Q.bytesPerElement,oe=K===i.INT||K===i.UNSIGNED_INT||Y.gpuType===vo;if(Y.isInterleavedBufferAttribute){let H=Y.data,ee=H.stride,ge=Y.offset;if(H.isInstancedInterleavedBuffer){for(let fe=0;fe<N.locationSize;fe++)f(N.location+fe,H.meshPerAttribute);m.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let fe=0;fe<N.locationSize;fe++)g(N.location+fe);i.bindBuffer(i.ARRAY_BUFFER,me);for(let fe=0;fe<N.locationSize;fe++)_(N.location+fe,ie/N.locationSize,K,$,ee*j,(ge+ie/N.locationSize*fe)*j,oe)}else{if(Y.isInstancedBufferAttribute){for(let H=0;H<N.locationSize;H++)f(N.location+H,Y.meshPerAttribute);m.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let H=0;H<N.locationSize;H++)g(N.location+H);i.bindBuffer(i.ARRAY_BUFFER,me);for(let H=0;H<N.locationSize;H++)_(N.location+H,ie/N.locationSize,K,$,ie*j,ie/N.locationSize*H*j,oe)}}else if(U!==void 0){let $=U[F];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(N.location,$);break;case 3:i.vertexAttrib3fv(N.location,$);break;case 4:i.vertexAttrib4fv(N.location,$);break;default:i.vertexAttrib1fv(N.location,$)}}}}M()}function T(){E();for(let m in n){let w=n[m];for(let R in w){let D=w[R];for(let L in D)c(D[L].object),delete D[L];delete w[R]}delete n[m]}}function S(m){if(n[m.id]===void 0)return;let w=n[m.id];for(let R in w){let D=w[R];for(let L in D)c(D[L].object),delete D[L];delete w[R]}delete n[m.id]}function A(m){for(let w in n){let R=n[w];if(R[m.id]===void 0)continue;let D=R[m.id];for(let L in D)c(D[L].object),delete D[L];delete R[m.id]}}function E(){x(),a=!0,s!==r&&(s=r,h(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function c0(i,e,t){let n;function r(h){n=h}function s(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function o(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let p=0;for(let v=0;v<u;v++)p+=c[v];t.update(p,n,1)}function l(h,c,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)a(h[v],c[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let v=0;for(let y=0;y<u;y++)v+=c[y]*d[y];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function h0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let E=A===$r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ei&&!E)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:T,maxSamples:S}}function u0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Zn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,p){let v=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!r||v===null||v.length===0||s&&!g)s?c(null):h();else{let M=s?0:n,_=M*4,b=f.clippingState||null;l.value=b,b=c(v,d,_,p);for(let T=0;T!==_;++T)b[T]=t[T];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,p,v){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let f=p+y*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,b=p;_!==y;++_,b+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function f0(i){let e=new WeakMap;function t(a,o){return o===po?a.mapping=rr:o===mo&&(a.mapping=sr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===po||o===mo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ha(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",r),t(h.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ns=4,ou=[.125,.215,.35,.446,.526,.582],hr=20,gc=new $n,lu=new at,vc=null,xc=0,yc=0,_c=!1,cr=(1+Math.sqrt(5))/2,ts=1/cr,cu=[new G(-cr,ts,0),new G(cr,ts,0),new G(-ts,0,cr),new G(ts,0,cr),new G(0,cr,-ts),new G(0,cr,ts),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],d0=new G,jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=d0}=s;vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,xc,yc),this._renderer.xr.enabled=_c,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:$r,format:In,colorSpace:er,depthBuffer:!1},r=hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p0(s)),this._blurMaterial=m0(s,e,t)}return r}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,r,s){let l=new Vt(90,1,t,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(lu),u.toneMapping=gi,u.autoClear=!1;let v=new Cs({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),y=new nt(new Xr,v),g=!1,f=e.background;f?f.isColor&&(v.color.copy(f),e.background=null,g=!0):(v.color.copy(lu),g=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,h[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[M],s.y,s.z)):_===1?(l.up.set(0,0,h[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[M],s.z)):(l.up.set(0,h[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[M]));let b=this._cubeSize;Jo(r,_*b,M>2?b:0,b,b),u.setRenderTarget(r),g&&u.render(y,l),u.render(e,l)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===rr||e.mapping===sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Jo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cu[(r-s-1)%cu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new nt(this._lodPlanes[r],h),d=h.uniforms,p=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*hr-1),y=s/v,g=isFinite(s)?1+Math.floor(c*y):hr;g>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);let f=[],M=0;for(let A=0;A<hr;++A){let E=A/y,x=Math.exp(-E*E/2);f.push(x),A===0?M+=x:A<g&&(M+=2*x)}for(let A=0;A<f.length;A++)f[A]=f[A]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-n;let b=this._sizeLods[r],T=3*b*(r>_-ns?r-_+ns:0),S=4*(this._cubeSize-b);Jo(t,T,S,3*b,2*b),l.setRenderTarget(t),l.render(u,gc)}};function p0(i){let e=[],t=[],n=[],r=i,s=i-ns+1+ou.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-ns?l=ou[a-i+ns-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,v=6,y=3,g=2,f=1,M=new Float32Array(y*v*p),_=new Float32Array(g*v*p),b=new Float32Array(f*v*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,E=S>2?0:-1,x=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];M.set(x,y*v*S),_.set(d,g*v*S);let m=[S,S,S,S,S,S];b.set(m,f*v*S)}let T=new Ft;T.setAttribute("position",new Wt(M,y)),T.setAttribute("uv",new Wt(_,g)),T.setAttribute("faceIndex",new Wt(b,f)),e.push(T),r>ns&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hu(i,e,t){let n=new Rt(i,e,t);return n.texture.mapping=ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function m0(i,e,t){let n=new Float32Array(hr),r=new G(0,1,0);return new it({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function uu(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function fu(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function g0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===po||l===mo,c=l===rr||l===sr;if(h||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new jo(i)),u=h?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&r(p)?(t===null&&(t=new jo(i)),u=h?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function v0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function x0(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,v=u.attributes.position,y=0;if(p!==null){let M=p.array;y=p.version;for(let _=0,b=M.length;_<b;_+=3){let T=M[_+0],S=M[_+1],A=M[_+2];d.push(T,S,S,A,A,T)}}else if(v!==void 0){let M=v.array;y=v.version;for(let _=0,b=M.length/3-1;_<b;_+=3){let T=_+0,S=_+1,A=_+2;d.push(T,S,S,A,A,T)}}else return;let g=new(hc(d)?Is:Ps)(d,1);g.version=y;let f=s.get(u);f&&e.remove(f),s.set(u,g)}function c(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function y0(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*a),t.update(p,n,1)}function h(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,s,d*a,v),t.update(p,n,v))}function c(d,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,v);let g=0;for(let f=0;f<v;f++)g+=p[f];t.update(g,n,1)}function u(d,p,v,y){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)h(d[f]/a,p[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,y,0,v);let f=0;for(let M=0;M<v;M++)f+=p[M]*y[M];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function _0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function b0(i,e,t){let n=new WeakMap,r=new _t;function s(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let x=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;p===!0&&(_=1),v===!0&&(_=2),y===!0&&(_=3);let b=o.attributes.position.count*_,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*T*4*u),A=new Ts(S,b,T,u);A.type=ei,A.needsUpdate=!0;let E=_*4;for(let m=0;m<u;m++){let w=g[m],R=f[m],D=M[m],L=b*T*4*m;for(let z=0;z<w.count;z++){let U=z*E;p===!0&&(r.fromBufferAttribute(w,z),S[L+U+0]=r.x,S[L+U+1]=r.y,S[L+U+2]=r.z,S[L+U+3]=0),v===!0&&(r.fromBufferAttribute(R,z),S[L+U+4]=r.x,S[L+U+5]=r.y,S[L+U+6]=r.z,S[L+U+7]=0),y===!0&&(r.fromBufferAttribute(D,z),S[L+U+8]=r.x,S[L+U+9]=r.y,S[L+U+10]=r.z,S[L+U+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:A,size:new tt(b,T)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function M0(i,e,t,n){let r=new WeakMap;function s(l){let h=n.render.frame,c=l.geometry,u=e.get(l,c);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}var Iu=new sn,du=new pi(1,1),Lu=new Ts,Du=new Wr,Uu=new Ds,pu=[],mu=[],gu=new Float32Array(16),vu=new Float32Array(9),xu=new Float32Array(4);function rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=pu[r];if(s===void 0&&(s=new Float32Array(r),pu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function S0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function E0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),qt(t,n)}}function C0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;vu.set(n),i.uniformMatrix3fv(this.addr,!1,vu),qt(t,n)}}function R0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),qt(t,n)}}function P0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function U0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function B0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(du.compareFunction=ac,s=du):s=Iu,t.setTexture2D(e||s,r)}function O0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Du,r)}function k0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Uu,r)}function V0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Lu,r)}function G0(i){switch(i){case 5126:return S0;case 35664:return w0;case 35665:return T0;case 35666:return A0;case 35674:return E0;case 35675:return C0;case 35676:return R0;case 5124:case 35670:return P0;case 35667:case 35671:return I0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return U0;case 36294:return F0;case 36295:return N0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return V0}}function H0(i,e){i.uniform1fv(this.addr,e)}function W0(i,e){let t=rs(e,this.size,2);i.uniform2fv(this.addr,t)}function X0(i,e){let t=rs(e,this.size,3);i.uniform3fv(this.addr,t)}function q0(i,e){let t=rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Y0(i,e){let t=rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z0(i,e){let t=rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K0(i,e){let t=rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J0(i,e){i.uniform1iv(this.addr,e)}function $0(i,e){i.uniform2iv(this.addr,e)}function j0(i,e){i.uniform3iv(this.addr,e)}function Q0(i,e){i.uniform4iv(this.addr,e)}function eg(i,e){i.uniform1uiv(this.addr,e)}function tg(i,e){i.uniform2uiv(this.addr,e)}function ng(i,e){i.uniform3uiv(this.addr,e)}function ig(i,e){i.uniform4uiv(this.addr,e)}function rg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Iu,s[a])}function sg(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Du,s[a])}function ag(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Uu,s[a])}function og(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Lu,s[a])}function lg(i){switch(i){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return Z0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return $0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=G0(t.type)}},Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lg(t.type)}},wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function cg(i,e,t){let n=i.name,r=n.length;for(bc.lastIndex=0;;){let s=bc.exec(n),a=bc.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){yu(t,h===void 0?new Mc(o,i,e):new Sc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new wc(o),yu(t,u)),t=u}}}var is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);cg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function _u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hg=37297,ug=0;function fg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bu=new Ze;function dg(i){lt._getMatrix(bu,lt.workingColorSpace,i);let e=`mat3( ${bu.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(e),a)}else return r}function pg(i,e){let t=dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mg(i,e){let t;switch(e){case Fh:t="Linear";break;case Nh:t="Reinhard";break;case zh:t="Cineon";break;case Bh:t="ACESFilmic";break;case kh:t="AgX";break;case Vh:t="Neutral";break;case Oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new G;function gg(){lt.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function xg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zs(i){return i!==""}function Su(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(_g,Mg)}var bg=new Map;function Mg(i,e){let t=Je[e];if(t===void 0){let n=bg.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tc(t)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(i){return i.replace(Sg,wg)}function wg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Au(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Tg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ag(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case sr:e="ENVMAP_TYPE_CUBE";break;case ks:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Eg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sr&&(e="ENVMAP_MODE_REFRACTION"),e}function Cg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jl:e="ENVMAP_BLENDING_MULTIPLY";break;case Dh:e="ENVMAP_BLENDING_MIX";break;case Uh:e="ENVMAP_BLENDING_ADD";break}return e}function Rg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Tg(t),h=Ag(t),c=Eg(t),u=Cg(t),d=Rg(t),p=vg(t),v=xg(s),y=r.createProgram(),g,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Zs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Zs).join(`
`),f.length>0&&(f+=`
`)):(g=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),f=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Je.tonemapping_pars_fragment:"",t.toneMapping!==gi?mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,pg("linearToOutputTexel",t.outputColorSpace),gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Tc(a),a=Su(a,t),a=wu(a,t),o=Tc(o),o=Su(o,t),o=wu(o,t),a=Tu(a),o=Tu(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=M+g+a,b=M+f+o,T=_u(r,r.VERTEX_SHADER,_),S=_u(r,r.FRAGMENT_SHADER,b);r.attachShader(y,T),r.attachShader(y,S),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(w){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(y).trim(),D=r.getShaderInfoLog(T).trim(),L=r.getShaderInfoLog(S).trim(),z=!0,U=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,T,S);else{let F=Mu(r,T,"vertex"),N=Mu(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+F+`
`+N)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||L==="")&&(U=!1);U&&(w.diagnostics={runnable:z,programLog:R,vertexShader:{log:D,prefix:g},fragmentShader:{log:L,prefix:f}})}r.deleteShader(T),r.deleteShader(S),E=new is(r,y),x=yg(r,y)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let m=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=r.getProgramParameter(y,hg)),m},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ug++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=S,this}var Ig=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ec(e),t.set(e,n)),n}},Ec=class{constructor(e){this.id=Ig++,this.code=e,this.usedTimes=0}};function Lg(i,e,t,n,r,s,a){let o=new Es,l=new Ac,h=new Set,c=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return h.add(x),x===0?"uv":`uv${x}`}function g(x,m,w,R,D){let L=R.fog,z=D.geometry,U=x.isMeshStandardMaterial?R.environment:null,F=(x.isMeshStandardMaterial?t:e).get(x.envMap||U),N=F&&F.mapping===ks?F.image.height:null,Y=v[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ie=$!==void 0?$.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let me,K,j,oe;if(Y){let ft=ti[Y];me=ft.vertexShader,K=ft.fragmentShader}else me=x.vertexShader,K=x.fragmentShader,l.update(x),j=l.getVertexShaderID(x),oe=l.getFragmentShaderID(x);let H=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),ge=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,Pe=!!x.map,Te=!!x.matcap,Le=!!F,O=!!x.aoMap,Ke=!!x.lightMap,Oe=!!x.bumpMap,xe=!!x.normalMap,te=!!x.displacementMap,de=!!x.emissiveMap,pe=!!x.metalnessMap,P=!!x.roughnessMap,C=x.anisotropy>0,k=x.clearcoat>0,W=x.dispersion>0,V=x.iridescence>0,ne=x.sheen>0,ce=x.transmission>0,re=C&&!!x.anisotropyMap,ve=k&&!!x.clearcoatMap,ze=k&&!!x.clearcoatNormalMap,he=k&&!!x.clearcoatRoughnessMap,_e=V&&!!x.iridescenceMap,Ne=V&&!!x.iridescenceThicknessMap,Be=ne&&!!x.sheenColorMap,Se=ne&&!!x.sheenRoughnessMap,Ge=!!x.specularMap,ke=!!x.specularColorMap,je=!!x.specularIntensityMap,X=ce&&!!x.transmissionMap,we=ce&&!!x.thicknessMap,le=!!x.gradientMap,ue=!!x.alphaMap,Ae=x.alphaTest>0,Me=!!x.alphaHash,He=!!x.extensions,yt=gi;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(yt=i.toneMapping);let wt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:me,fragmentShader:K,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:ge,instancingColor:ge&&D.instanceColor!==null,instancingMorph:ge&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:er,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:Te,envMap:Le,envMapMode:Le&&F.mapping,envMapCubeUVHeight:N,aoMap:O,lightMap:Ke,bumpMap:Oe,normalMap:xe,displacementMap:d&&te,emissiveMap:de,normalMapObjectSpace:xe&&x.normalMapType===qh,normalMapTangentSpace:xe&&x.normalMapType===Xh,metalnessMap:pe,roughnessMap:P,anisotropy:C,anisotropyMap:re,clearcoat:k,clearcoatMap:ve,clearcoatNormalMap:ze,clearcoatRoughnessMap:he,dispersion:W,iridescence:V,iridescenceMap:_e,iridescenceThicknessMap:Ne,sheen:ne,sheenColorMap:Be,sheenRoughnessMap:Se,specularMap:Ge,specularColorMap:ke,specularIntensityMap:je,transmission:ce,transmissionMap:X,thicknessMap:we,gradientMap:le,opaque:x.transparent===!1&&x.blending===ji&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ae,alphaHash:Me,combine:x.combine,mapUv:Pe&&y(x.map.channel),aoMapUv:O&&y(x.aoMap.channel),lightMapUv:Ke&&y(x.lightMap.channel),bumpMapUv:Oe&&y(x.bumpMap.channel),normalMapUv:xe&&y(x.normalMap.channel),displacementMapUv:te&&y(x.displacementMap.channel),emissiveMapUv:de&&y(x.emissiveMap.channel),metalnessMapUv:pe&&y(x.metalnessMap.channel),roughnessMapUv:P&&y(x.roughnessMap.channel),anisotropyMapUv:re&&y(x.anisotropyMap.channel),clearcoatMapUv:ve&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:ze&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Se&&y(x.sheenRoughnessMap.channel),specularMapUv:Ge&&y(x.specularMap.channel),specularColorMapUv:ke&&y(x.specularColorMap.channel),specularIntensityMapUv:je&&y(x.specularIntensityMap.channel),transmissionMapUv:X&&y(x.transmissionMap.channel),thicknessMapUv:we&&y(x.thicknessMap.channel),alphaMapUv:ue&&y(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xe||C),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Pe||ue),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ee,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Q,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:de&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mt,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=h.has(1),wt.vertexUv2s=h.has(2),wt.vertexUv3s=h.has(3),h.clear(),wt}function f(x){let m=[];if(x.shaderID?m.push(x.shaderID):(m.push(x.customVertexShaderID),m.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)m.push(w),m.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(M(m,x),_(m,x),m.push(i.outputColorSpace)),m.push(x.customProgramCacheKey),m.join()}function M(x,m){x.push(m.precision),x.push(m.outputColorSpace),x.push(m.envMapMode),x.push(m.envMapCubeUVHeight),x.push(m.mapUv),x.push(m.alphaMapUv),x.push(m.lightMapUv),x.push(m.aoMapUv),x.push(m.bumpMapUv),x.push(m.normalMapUv),x.push(m.displacementMapUv),x.push(m.emissiveMapUv),x.push(m.metalnessMapUv),x.push(m.roughnessMapUv),x.push(m.anisotropyMapUv),x.push(m.clearcoatMapUv),x.push(m.clearcoatNormalMapUv),x.push(m.clearcoatRoughnessMapUv),x.push(m.iridescenceMapUv),x.push(m.iridescenceThicknessMapUv),x.push(m.sheenColorMapUv),x.push(m.sheenRoughnessMapUv),x.push(m.specularMapUv),x.push(m.specularColorMapUv),x.push(m.specularIntensityMapUv),x.push(m.transmissionMapUv),x.push(m.thicknessMapUv),x.push(m.combine),x.push(m.fogExp2),x.push(m.sizeAttenuation),x.push(m.morphTargetsCount),x.push(m.morphAttributeCount),x.push(m.numDirLights),x.push(m.numPointLights),x.push(m.numSpotLights),x.push(m.numSpotLightMaps),x.push(m.numHemiLights),x.push(m.numRectAreaLights),x.push(m.numDirLightShadows),x.push(m.numPointLightShadows),x.push(m.numSpotLightShadows),x.push(m.numSpotLightShadowsWithMaps),x.push(m.numLightProbes),x.push(m.shadowMapType),x.push(m.toneMapping),x.push(m.numClippingPlanes),x.push(m.numClipIntersection),x.push(m.depthPacking)}function _(x,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reverseDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),x.push(o.mask)}function b(x){let m=v[x.type],w;if(m){let R=ti[m];w=su.clone(R.uniforms)}else w=x.uniforms;return w}function T(x,m){let w;for(let R=0,D=c.length;R<D;R++){let L=c[R];if(L.cacheKey===m){w=L,++w.usedTimes;break}}return w===void 0&&(w=new Pg(i,m,x,s),c.push(w)),w}function S(x){if(--x.usedTimes===0){let m=c.indexOf(x);c[m]=c[c.length-1],c.pop(),x.destroy()}}function A(x){l.remove(x)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function Dg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Eu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,p,v,y,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:y,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=y,f.group=g),e++,f}function o(u,d,p,v,y,g){let f=a(u,d,p,v,y,g);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,d,p,v,y,g){let f=a(u,d,p,v,y,g);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function h(u,d){t.length>1&&t.sort(u||Ug),n.length>1&&n.sort(d||Eu),r.length>1&&r.sort(d||Eu)}function c(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:c,sort:h}}function Fg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Cu,i.set(n,[a])):r>=s.length?(a=new Cu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new at};break;case"SpotLight":t={position:new G,direction:new G,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bg=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kg(i){let e=new Ng,t=zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new G);let r=new G,s=new dt,a=new dt;function o(h){let c=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,v=0,y=0,g=0,f=0,M=0,_=0,b=0,T=0,S=0,A=0;h.sort(Og);for(let x=0,m=h.length;x<m;x++){let w=h[x],R=w.color,D=w.intensity,L=w.distance,z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)c+=R.r*D,u+=R.g*D,d+=R.b*D;else if(w.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(w.sh.coefficients[U],D);A++}else if(w.isDirectionalLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let F=w.shadow,N=t.get(w);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=w.shadow.matrix,M++}n.directional[p]=U,p++}else if(w.isSpotLight){let U=e.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(R).multiplyScalar(D),U.distance=L,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,n.spot[y]=U;let F=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,F.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[y]=F.matrix,w.castShadow){let N=t.get(w);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[y]=N,n.spotShadowMap[y]=z,b++}y++}else if(w.isRectAreaLight){let U=e.get(w);U.color.copy(R).multiplyScalar(D),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=U,g++}else if(w.isPointLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let F=w.shadow,N=t.get(w);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[v]=N,n.pointShadowMap[v]=z,n.pointShadowMatrix[v]=w.shadow.matrix,_++}n.point[v]=U,v++}else if(w.isHemisphereLight){let U=e.get(w);U.skyColor.copy(w.color).multiplyScalar(D),U.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[f]=U,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==p||E.pointLength!==v||E.spotLength!==y||E.rectAreaLength!==g||E.hemiLength!==f||E.numDirectionalShadows!==M||E.numPointShadows!==_||E.numSpotShadows!==b||E.numSpotMaps!==T||E.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,E.directionalLength=p,E.pointLength=v,E.spotLength=y,E.rectAreaLength=g,E.hemiLength=f,E.numDirectionalShadows=M,E.numPointShadows=_,E.numSpotShadows=b,E.numSpotMaps=T,E.numLightProbes=A,n.version=Bg++)}function l(h,c){let u=0,d=0,p=0,v=0,y=0,g=c.matrixWorldInverse;for(let f=0,M=h.length;f<M;f++){let _=h[f];if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function Ru(i){let e=new kg(i),t=[],n=[];function r(c){h.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Vg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Ru(i),e.set(r,[o])):s>=a.length?(o=new Ru(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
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
}`;function Wg(i,e,t){let n=new Ni,r=new tt,s=new tt,a=new _t,o=new Za({depthPacking:Wh}),l=new Ka,h={},c=t.maxTextureSize,u={[fi]:Qt,[Qt]:fi,[mt]:mt},d=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Gg,fragmentShader:Hg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ft;v.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let f=this.type;this.render=function(S,A,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let x=i.getRenderTarget(),m=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),R=i.state;R.setBlending(mi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=f!==jn&&this.type===jn,L=f===jn&&this.type!==jn;for(let z=0,U=S.length;z<U;z++){let F=S[z],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Y=N.getFrameExtents();if(r.multiply(Y),s.copy(N.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/Y.x),r.x=s.x*Y.x,N.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/Y.y),r.y=s.y*Y.y,N.mapSize.y=s.y)),N.map===null||D===!0||L===!0){let ie=this.type!==jn?{minFilter:jt,magFilter:jt}:{};N.map!==null&&N.map.dispose(),N.map=new Rt(r.x,r.y,ie),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let $=N.getViewportCount();for(let ie=0;ie<$;ie++){let Q=N.getViewport(ie);a.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),R.viewport(a),N.updateMatrices(F,ie),n=N.getFrustum(),b(A,E,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===jn&&M(N,E),N.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(x,m,w)};function M(S,A){let E=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Rt(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,E,d,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,E,p,y,null)}function _(S,A,E,x){let m=null,w=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)m=w;else if(m=E.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let R=m.uuid,D=A.uuid,L=h[R];L===void 0&&(L={},h[R]=L);let z=L[D];z===void 0&&(z=m.clone(),L[D]=z,A.addEventListener("dispose",T)),m=z}if(m.visible=A.visible,m.wireframe=A.wireframe,x===jn?m.side=A.shadowSide!==null?A.shadowSide:A.side:m.side=A.shadowSide!==null?A.shadowSide:u[A.side],m.alphaMap=A.alphaMap,m.alphaTest=A.alphaTest,m.map=A.map,m.clipShadows=A.clipShadows,m.clippingPlanes=A.clippingPlanes,m.clipIntersection=A.clipIntersection,m.displacementMap=A.displacementMap,m.displacementScale=A.displacementScale,m.displacementBias=A.displacementBias,m.wireframeLinewidth=A.wireframeLinewidth,m.linewidth=A.linewidth,E.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let R=i.properties.get(m);R.light=E}return m}function b(S,A,E,x,m){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&m===jn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let D=e.update(S),L=S.material;if(Array.isArray(L)){let z=D.groups;for(let U=0,F=z.length;U<F;U++){let N=z[U],Y=L[N.materialIndex];if(Y&&Y.visible){let $=_(S,Y,x,m);S.onBeforeShadow(i,S,A,E,D,$,N),i.renderBufferDirect(E,null,D,$,S,N),S.onAfterShadow(i,S,A,E,D,$,N)}}}else if(L.visible){let z=_(S,L,x,m);S.onBeforeShadow(i,S,A,E,D,z,null),i.renderBufferDirect(E,null,D,z,S,null),S.onAfterShadow(i,S,A,E,D,z,null)}}let R=S.children;for(let D=0,L=R.length;D<L;D++)b(R[D],A,E,x,m)}function T(S){S.target.removeEventListener("dispose",T);for(let E in h){let x=h[E],m=S.target.uuid;m in x&&(x[m].dispose(),delete x[m])}}}var Xg={[ao]:oo,[lo]:uo,[co]:fo,[Qi]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:Qi};function qg(i,e){function t(){let X=!1,we=new _t,le=null,ue=new _t(0,0,0,0);return{setMask:function(Ae){le!==Ae&&!X&&(i.colorMask(Ae,Ae,Ae,Ae),le=Ae)},setLocked:function(Ae){X=Ae},setClear:function(Ae,Me,He,yt,wt){wt===!0&&(Ae*=yt,Me*=yt,He*=yt),we.set(Ae,Me,He,yt),ue.equals(we)===!1&&(i.clearColor(Ae,Me,He,yt),ue.copy(we))},reset:function(){X=!1,le=null,ue.set(-1,0,0,0)}}}function n(){let X=!1,we=!1,le=null,ue=null,Ae=null;return{setReversed:function(Me){if(we!==Me){let He=e.get("EXT_clip_control");Me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),we=Me;let yt=Ae;Ae=null,this.setClear(yt)}},getReversed:function(){return we},setTest:function(Me){Me?H(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Me){le!==Me&&!X&&(i.depthMask(Me),le=Me)},setFunc:function(Me){if(we&&(Me=Xg[Me]),ue!==Me){switch(Me){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Me}},setLocked:function(Me){X=Me},setClear:function(Me){Ae!==Me&&(we&&(Me=1-Me),i.clearDepth(Me),Ae=Me)},reset:function(){X=!1,le=null,ue=null,Ae=null,we=!1}}}function r(){let X=!1,we=null,le=null,ue=null,Ae=null,Me=null,He=null,yt=null,wt=null;return{setTest:function(ft){X||(ft?H(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(ft){we!==ft&&!X&&(i.stencilMask(ft),we=ft)},setFunc:function(ft,Kt,Sn){(le!==ft||ue!==Kt||Ae!==Sn)&&(i.stencilFunc(ft,Kt,Sn),le=ft,ue=Kt,Ae=Sn)},setOp:function(ft,Kt,Sn){(Me!==ft||He!==Kt||yt!==Sn)&&(i.stencilOp(ft,Kt,Sn),Me=ft,He=Kt,yt=Sn)},setLocked:function(ft){X=ft},setClear:function(ft){wt!==ft&&(i.clearStencil(ft),wt=ft)},reset:function(){X=!1,we=null,le=null,ue=null,Ae=null,Me=null,He=null,yt=null,wt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],v=null,y=!1,g=null,f=null,M=null,_=null,b=null,T=null,S=null,A=new at(0,0,0),E=0,x=!1,m=null,w=null,R=null,D=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,F=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=F>=2);let Y=null,$={},ie=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),me=new _t().fromArray(ie),K=new _t().fromArray(Q);function j(X,we,le,ue){let Ae=new Uint8Array(4),Me=i.createTexture();i.bindTexture(X,Me),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<le;He++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(we+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Me}let oe={};oe[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(Qi),Oe(!1),xe(ql),H(i.CULL_FACE),O(mi);function H(X){c[X]!==!0&&(i.enable(X),c[X]=!0)}function ee(X){c[X]!==!1&&(i.disable(X),c[X]=!1)}function ge(X,we){return u[X]!==we?(i.bindFramebuffer(X,we),u[X]=we,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function fe(X,we){let le=p,ue=!1;if(X){le=d.get(we),le===void 0&&(le=[],d.set(we,le));let Ae=X.textures;if(le.length!==Ae.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,He=Ae.length;Me<He;Me++)le[Me]=i.COLOR_ATTACHMENT0+Me;le.length=Ae.length,ue=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ue=!0);ue&&i.drawBuffers(le)}function Pe(X){return v!==X?(i.useProgram(X),v=X,!0):!1}let Te={[Di]:i.FUNC_ADD,[gh]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};Te[xh]=i.MIN,Te[yh]=i.MAX;let Le={[_h]:i.ZERO,[bh]:i.ONE,[Mh]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[Ah]:i.DST_COLOR,[wh]:i.DST_ALPHA,[Sh]:i.ONE_MINUS_SRC_COLOR,[Na]:i.ONE_MINUS_SRC_ALPHA,[Eh]:i.ONE_MINUS_DST_COLOR,[Th]:i.ONE_MINUS_DST_ALPHA,[Rh]:i.CONSTANT_COLOR,[Ph]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Lh]:i.ONE_MINUS_CONSTANT_ALPHA};function O(X,we,le,ue,Ae,Me,He,yt,wt,ft){if(X===mi){y===!0&&(ee(i.BLEND),y=!1);return}if(y===!1&&(H(i.BLEND),y=!0),X!==mh){if(X!==g||ft!==x){if((f!==Di||b!==Di)&&(i.blendEquation(i.FUNC_ADD),f=Di,b=Di),ft)switch(X){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,_=null,T=null,S=null,A.set(0,0,0),E=0,g=X,x=ft}return}Ae=Ae||we,Me=Me||le,He=He||ue,(we!==f||Ae!==b)&&(i.blendEquationSeparate(Te[we],Te[Ae]),f=we,b=Ae),(le!==M||ue!==_||Me!==T||He!==S)&&(i.blendFuncSeparate(Le[le],Le[ue],Le[Me],Le[He]),M=le,_=ue,T=Me,S=He),(yt.equals(A)===!1||wt!==E)&&(i.blendColor(yt.r,yt.g,yt.b,wt),A.copy(yt),E=wt),g=X,x=!1}function Ke(X,we){X.side===mt?ee(i.CULL_FACE):H(i.CULL_FACE);let le=X.side===Qt;we&&(le=!le),Oe(le),X.blending===ji&&X.transparent===!1?O(mi):O(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),s.setMask(X.colorWrite);let ue=X.stencilWrite;o.setTest(ue),ue&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),de(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(X){m!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),m=X)}function xe(X){X!==fh?(H(i.CULL_FACE),X!==w&&(X===ql?i.cullFace(i.BACK):X===dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),w=X}function te(X){X!==R&&(U&&i.lineWidth(X),R=X)}function de(X,we,le){X?(H(i.POLYGON_OFFSET_FILL),(D!==we||L!==le)&&(i.polygonOffset(we,le),D=we,L=le)):ee(i.POLYGON_OFFSET_FILL)}function pe(X){X?H(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function P(X){X===void 0&&(X=i.TEXTURE0+z-1),Y!==X&&(i.activeTexture(X),Y=X)}function C(X,we,le){le===void 0&&(Y===null?le=i.TEXTURE0+z-1:le=Y);let ue=$[le];ue===void 0&&(ue={type:void 0,texture:void 0},$[le]=ue),(ue.type!==X||ue.texture!==we)&&(Y!==le&&(i.activeTexture(le),Y=le),i.bindTexture(X,we||oe[X]),ue.type=X,ue.texture=we)}function k(){let X=$[Y];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function W(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(X){me.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),me.copy(X))}function Se(X){K.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),K.copy(X))}function Ge(X,we){let le=h.get(we);le===void 0&&(le=new WeakMap,h.set(we,le));let ue=le.get(X);ue===void 0&&(ue=i.getUniformBlockIndex(we,X.name),le.set(X,ue))}function ke(X,we){let ue=h.get(we).get(X);l.get(we)!==ue&&(i.uniformBlockBinding(we,ue,X.__bindingPointIndex),l.set(we,ue))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Y=null,$={},u={},d=new WeakMap,p=[],v=null,y=!1,g=null,f=null,M=null,_=null,b=null,T=null,S=null,A=new at(0,0,0),E=0,x=!1,m=null,w=null,R=null,D=null,L=null,me.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:H,disable:ee,bindFramebuffer:ge,drawBuffers:fe,useProgram:Pe,setBlending:O,setMaterial:Ke,setFlipSided:Oe,setCullFace:xe,setLineWidth:te,setPolygonOffset:de,setScissorTest:pe,activeTexture:P,bindTexture:C,unbindTexture:k,compressedTexImage2D:W,compressedTexImage3D:V,texImage2D:_e,texImage3D:Ne,updateUBOMapping:Ge,uniformBlockBinding:ke,texStorage2D:ze,texStorage3D:he,texSubImage2D:ne,texSubImage3D:ce,compressedTexSubImage2D:re,compressedTexSubImage3D:ve,scissor:Be,viewport:Se,reset:je}}function Yg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new tt,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,C){return p?new OffscreenCanvas(P,C):Gr("canvas")}function y(P,C,k){let W=1,V=pe(P);if((V.width>k||V.height>k)&&(W=k/Math.max(V.width,V.height)),W<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ne=Math.floor(W*V.width),ce=Math.floor(W*V.height);u===void 0&&(u=v(ne,ce));let re=C?v(ne,ce):u;return re.width=ne,re.height=ce,re.getContext("2d").drawImage(P,0,0,ne,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+ne+"x"+ce+")."),re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),P;return P}function g(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,C,k,W,V=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=C;if(C===i.RED&&(k===i.FLOAT&&(ne=i.R32F),k===i.HALF_FLOAT&&(ne=i.R16F),k===i.UNSIGNED_BYTE&&(ne=i.R8)),C===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.R8UI),k===i.UNSIGNED_SHORT&&(ne=i.R16UI),k===i.UNSIGNED_INT&&(ne=i.R32UI),k===i.BYTE&&(ne=i.R8I),k===i.SHORT&&(ne=i.R16I),k===i.INT&&(ne=i.R32I)),C===i.RG&&(k===i.FLOAT&&(ne=i.RG32F),k===i.HALF_FLOAT&&(ne=i.RG16F),k===i.UNSIGNED_BYTE&&(ne=i.RG8)),C===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.RG8UI),k===i.UNSIGNED_SHORT&&(ne=i.RG16UI),k===i.UNSIGNED_INT&&(ne=i.RG32UI),k===i.BYTE&&(ne=i.RG8I),k===i.SHORT&&(ne=i.RG16I),k===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),k===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),k===i.UNSIGNED_INT&&(ne=i.RGB32UI),k===i.BYTE&&(ne=i.RGB8I),k===i.SHORT&&(ne=i.RGB16I),k===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),k===i.UNSIGNED_INT&&(ne=i.RGBA32UI),k===i.BYTE&&(ne=i.RGBA8I),k===i.SHORT&&(ne=i.RGBA16I),k===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),C===i.RGBA){let ce=V?Ss:lt.getTransfer(W);k===i.FLOAT&&(ne=i.RGBA32F),k===i.HALF_FLOAT&&(ne=i.RGBA16F),k===i.UNSIGNED_BYTE&&(ne=ce===xt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(P,C){let k;return P?C===null||C===Pn||C===jr?k=i.DEPTH24_STENCIL8:C===ei?k=i.DEPTH32F_STENCIL8:C===Jr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Pn||C===jr?k=i.DEPTH_COMPONENT24:C===ei?k=i.DEPTH_COMPONENT32F:C===Jr&&(k=i.DEPTH_COMPONENT16),k}function T(P,C){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==Ct?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function S(P){let C=P.target;C.removeEventListener("dispose",S),E(C),C.isVideoTexture&&c.delete(C)}function A(P){let C=P.target;C.removeEventListener("dispose",A),m(C)}function E(P){let C=n.get(P);if(C.__webglInit===void 0)return;let k=P.source,W=d.get(k);if(W){let V=W[C.__cacheKey];V.usedTimes--,V.usedTimes===0&&x(P),Object.keys(W).length===0&&d.delete(k)}n.remove(P)}function x(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let k=P.source,W=d.get(k);delete W[C.__cacheKey],a.memory.textures--}function m(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(C.__webglFramebuffer[W]))for(let V=0;V<C.__webglFramebuffer[W].length;V++)i.deleteFramebuffer(C.__webglFramebuffer[W][V]);else i.deleteFramebuffer(C.__webglFramebuffer[W]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[W])}else{if(Array.isArray(C.__webglFramebuffer))for(let W=0;W<C.__webglFramebuffer.length;W++)i.deleteFramebuffer(C.__webglFramebuffer[W]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let W=0;W<C.__webglColorRenderbuffer.length;W++)C.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[W]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let k=P.textures;for(let W=0,V=k.length;W<V;W++){let ne=n.get(k[W]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(k[W])}n.remove(P)}let w=0;function R(){w=0}function D(){let P=w;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),w+=1,P}function L(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function z(P,C){let k=n.get(P);if(P.isVideoTexture&&te(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){let W=P.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,P,C);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+C)}function U(P,C){let k=n.get(P);if(P.version>0&&k.__version!==P.version){K(k,P,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+C)}function F(P,C){let k=n.get(P);if(P.version>0&&k.__version!==P.version){K(k,P,C);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+C)}function N(P,C){let k=n.get(P);if(P.version>0&&k.__version!==P.version){j(k,P,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+C)}let Y={[Ui]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},$={[jt]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},ie={[Yh]:i.NEVER,[Qh]:i.ALWAYS,[Zh]:i.LESS,[ac]:i.LEQUAL,[Kh]:i.EQUAL,[jh]:i.GEQUAL,[Jh]:i.GREATER,[$h]:i.NOTEQUAL};function Q(P,C){if(C.type===ei&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ct||C.magFilter===go||C.magFilter===Vs||C.magFilter===Qn||C.minFilter===Ct||C.minFilter===go||C.minFilter===Vs||C.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Y[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Y[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Y[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,$[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,$[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ie[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===jt||C.minFilter!==Vs&&C.minFilter!==Qn||C.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function me(P,C){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",S));let W=C.source,V=d.get(W);V===void 0&&(V={},d.set(W,V));let ne=L(C);if(ne!==P.__cacheKey){V[ne]===void 0&&(V[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),V[ne].usedTimes++;let ce=V[P.__cacheKey];ce!==void 0&&(V[P.__cacheKey].usedTimes--,ce.usedTimes===0&&x(C)),P.__cacheKey=ne,P.__webglTexture=V[ne].texture}return k}function K(P,C,k){let W=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(W=i.TEXTURE_3D);let V=me(P,C),ne=C.source;t.bindTexture(W,P.__webglTexture,i.TEXTURE0+k);let ce=n.get(ne);if(ne.version!==ce.__version||V===!0){t.activeTexture(i.TEXTURE0+k);let re=lt.getPrimaries(lt.workingColorSpace),ve=C.colorSpace===vi?null:lt.getPrimaries(C.colorSpace),ze=C.colorSpace===vi||re===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let he=y(C.image,!1,r.maxTextureSize);he=de(C,he);let _e=s.convert(C.format,C.colorSpace),Ne=s.convert(C.type),Be=_(C.internalFormat,_e,Ne,C.colorSpace,C.isVideoTexture);Q(W,C);let Se,Ge=C.mipmaps,ke=C.isVideoTexture!==!0,je=ce.__version===void 0||V===!0,X=ne.dataReady,we=T(C,he);if(C.isDepthTexture)Be=b(C.format===Qr,C.type),je&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Be,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Be,he.width,he.height,0,_e,Ne,null));else if(C.isDataTexture)if(Ge.length>0){ke&&je&&t.texStorage2D(i.TEXTURE_2D,we,Be,Ge[0].width,Ge[0].height);for(let le=0,ue=Ge.length;le<ue;le++)Se=Ge[le],ke?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,_e,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,le,Be,Se.width,Se.height,0,_e,Ne,Se.data);C.generateMipmaps=!1}else ke?(je&&t.texStorage2D(i.TEXTURE_2D,we,Be,he.width,he.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,_e,Ne,he.data)):t.texImage2D(i.TEXTURE_2D,0,Be,he.width,he.height,0,_e,Ne,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ke&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Be,Ge[0].width,Ge[0].height,he.depth);for(let le=0,ue=Ge.length;le<ue;le++)if(Se=Ge[le],C.format!==In)if(_e!==null)if(ke){if(X)if(C.layerUpdates.size>0){let Ae=mc(Se.width,Se.height,C.format,C.type);for(let Me of C.layerUpdates){let He=Se.data.subarray(Me*Ae/Se.data.BYTES_PER_ELEMENT,(Me+1)*Ae/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Me,Se.width,Se.height,1,_e,He)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,he.depth,_e,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Be,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,he.depth,_e,Ne,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Be,Se.width,Se.height,he.depth,0,_e,Ne,Se.data)}else{ke&&je&&t.texStorage2D(i.TEXTURE_2D,we,Be,Ge[0].width,Ge[0].height);for(let le=0,ue=Ge.length;le<ue;le++)Se=Ge[le],C.format!==In?_e!==null?ke?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,_e,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Be,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,_e,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,le,Be,Se.width,Se.height,0,_e,Ne,Se.data)}else if(C.isDataArrayTexture)if(ke){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Be,he.width,he.height,he.depth),X)if(C.layerUpdates.size>0){let le=mc(he.width,he.height,C.format,C.type);for(let ue of C.layerUpdates){let Ae=he.data.subarray(ue*le/he.data.BYTES_PER_ELEMENT,(ue+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,he.width,he.height,1,_e,Ne,Ae)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,_e,Ne,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,he.width,he.height,he.depth,0,_e,Ne,he.data);else if(C.isData3DTexture)ke?(je&&t.texStorage3D(i.TEXTURE_3D,we,Be,he.width,he.height,he.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,_e,Ne,he.data)):t.texImage3D(i.TEXTURE_3D,0,Be,he.width,he.height,he.depth,0,_e,Ne,he.data);else if(C.isFramebufferTexture){if(je)if(ke)t.texStorage2D(i.TEXTURE_2D,we,Be,he.width,he.height);else{let le=he.width,ue=he.height;for(let Ae=0;Ae<we;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Be,le,ue,0,_e,Ne,null),le>>=1,ue>>=1}}else if(Ge.length>0){if(ke&&je){let le=pe(Ge[0]);t.texStorage2D(i.TEXTURE_2D,we,Be,le.width,le.height)}for(let le=0,ue=Ge.length;le<ue;le++)Se=Ge[le],ke?X&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e,Ne,Se):t.texImage2D(i.TEXTURE_2D,le,Be,_e,Ne,Se);C.generateMipmaps=!1}else if(ke){if(je){let le=pe(he);t.texStorage2D(i.TEXTURE_2D,we,Be,le.width,le.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ne,he)}else t.texImage2D(i.TEXTURE_2D,0,Be,_e,Ne,he);g(C)&&f(W),ce.__version=ne.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function j(P,C,k){if(C.image.length!==6)return;let W=me(P,C),V=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let ne=n.get(V);if(V.version!==ne.__version||W===!0){t.activeTexture(i.TEXTURE0+k);let ce=lt.getPrimaries(lt.workingColorSpace),re=C.colorSpace===vi?null:lt.getPrimaries(C.colorSpace),ve=C.colorSpace===vi||ce===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ze=C.isCompressedTexture||C.image[0].isCompressedTexture,he=C.image[0]&&C.image[0].isDataTexture,_e=[];for(let ue=0;ue<6;ue++)!ze&&!he?_e[ue]=y(C.image[ue],!0,r.maxCubemapSize):_e[ue]=he?C.image[ue].image:C.image[ue],_e[ue]=de(C,_e[ue]);let Ne=_e[0],Be=s.convert(C.format,C.colorSpace),Se=s.convert(C.type),Ge=_(C.internalFormat,Be,Se,C.colorSpace),ke=C.isVideoTexture!==!0,je=ne.__version===void 0||W===!0,X=V.dataReady,we=T(C,Ne);Q(i.TEXTURE_CUBE_MAP,C);let le;if(ze){ke&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ge,Ne.width,Ne.height);for(let ue=0;ue<6;ue++){le=_e[ue].mipmaps;for(let Ae=0;Ae<le.length;Ae++){let Me=le[Ae];C.format!==In?Be!==null?ke?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,0,0,Me.width,Me.height,Be,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,Ge,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,0,0,Me.width,Me.height,Be,Se,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,Ge,Me.width,Me.height,0,Be,Se,Me.data)}}}else{if(le=C.mipmaps,ke&&je){le.length>0&&we++;let ue=pe(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ge,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(he){ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,_e[ue].width,_e[ue].height,Be,Se,_e[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ge,_e[ue].width,_e[ue].height,0,Be,Se,_e[ue].data);for(let Ae=0;Ae<le.length;Ae++){let He=le[Ae].image[ue].image;ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,0,0,He.width,He.height,Be,Se,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,Ge,He.width,He.height,0,Be,Se,He.data)}}else{ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Be,Se,_e[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ge,Be,Se,_e[ue]);for(let Ae=0;Ae<le.length;Ae++){let Me=le[Ae];ke?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,0,0,Be,Se,Me.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,Ge,Be,Se,Me.image[ue])}}}g(C)&&f(i.TEXTURE_CUBE_MAP),ne.__version=V.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function oe(P,C,k,W,V,ne){let ce=s.convert(k.format,k.colorSpace),re=s.convert(k.type),ve=_(k.internalFormat,ce,re,k.colorSpace),ze=n.get(C),he=n.get(k);if(he.__renderTarget=C,!ze.__hasExternalTextures){let _e=Math.max(1,C.width>>ne),Ne=Math.max(1,C.height>>ne);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,ne,ve,_e,Ne,C.depth,0,ce,re,null):t.texImage2D(V,ne,ve,_e,Ne,0,ce,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),xe(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,V,he.__webglTexture,0,Oe(C)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,V,he.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(P,C,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let W=C.depthTexture,V=W&&W.isDepthTexture?W.type:null,ne=b(C.stencilBuffer,V),ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Oe(C);xe(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,ne,C.width,C.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ne,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,P)}else{let W=C.textures;for(let V=0;V<W.length;V++){let ne=W[V],ce=s.convert(ne.format,ne.colorSpace),re=s.convert(ne.type),ve=_(ne.internalFormat,ce,re,ne.colorSpace),ze=Oe(C);k&&xe(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ve,C.width,C.height):xe(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,ve,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ve,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(C.depthTexture);W.__renderTarget=C,(!W.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);let V=W.__webglTexture,ne=Oe(C);if(C.depthTexture.format===kr)xe(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(C.depthTexture.format===Qr)xe(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function ge(P){let C=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let W=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),W){let V=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,W.removeEventListener("dispose",V)};W.addEventListener("dispose",V),C.__depthDisposeCallback=V}C.__boundDepthTexture=W}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ee(C.__webglFramebuffer,P)}else if(k){C.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[W]),C.__webglDepthbuffer[W]===void 0)C.__webglDepthbuffer[W]=i.createRenderbuffer(),H(C.__webglDepthbuffer[W],P,!1);else{let V=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=C.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),H(C.__webglDepthbuffer,P,!1);else{let W=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,V)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,C,k){let W=n.get(P);C!==void 0&&oe(W.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ge(P)}function Pe(P){let C=P.texture,k=n.get(P),W=n.get(C);P.addEventListener("dispose",A);let V=P.textures,ne=P.isWebGLCubeRenderTarget===!0,ce=V.length>1;if(ce||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=C.version,a.memory.textures++),ne){k.__webglFramebuffer=[];for(let re=0;re<6;re++)if(C.mipmaps&&C.mipmaps.length>0){k.__webglFramebuffer[re]=[];for(let ve=0;ve<C.mipmaps.length;ve++)k.__webglFramebuffer[re][ve]=i.createFramebuffer()}else k.__webglFramebuffer[re]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){k.__webglFramebuffer=[];for(let re=0;re<C.mipmaps.length;re++)k.__webglFramebuffer[re]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ce)for(let re=0,ve=V.length;re<ve;re++){let ze=n.get(V[re]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&xe(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let re=0;re<V.length;re++){let ve=V[re];k.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[re]);let ze=s.convert(ve.format,ve.colorSpace),he=s.convert(ve.type),_e=_(ve.internalFormat,ze,he,ve.colorSpace,P.isXRRenderTarget===!0),Ne=Oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,_e,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,k.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),H(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Q(i.TEXTURE_CUBE_MAP,C);for(let re=0;re<6;re++)if(C.mipmaps&&C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)oe(k.__webglFramebuffer[re][ve],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else oe(k.__webglFramebuffer[re],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(C)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let re=0,ve=V.length;re<ve;re++){let ze=V[re],he=n.get(ze);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),Q(i.TEXTURE_2D,ze),oe(k.__webglFramebuffer,P,ze,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),g(ze)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,W.__webglTexture),Q(re,C),C.mipmaps&&C.mipmaps.length>0)for(let ve=0;ve<C.mipmaps.length;ve++)oe(k.__webglFramebuffer[ve],P,C,i.COLOR_ATTACHMENT0,re,ve);else oe(k.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,re,0);g(C)&&f(re),t.unbindTexture()}P.depthBuffer&&ge(P)}function Te(P){let C=P.textures;for(let k=0,W=C.length;k<W;k++){let V=C[k];if(g(V)){let ne=M(P),ce=n.get(V).__webglTexture;t.bindTexture(ne,ce),f(ne),t.unbindTexture()}}}let Le=[],O=[];function Ke(P){if(P.samples>0){if(xe(P)===!1){let C=P.textures,k=P.width,W=P.height,V=i.COLOR_BUFFER_BIT,ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(P),re=C.length>1;if(re)for(let ve=0;ve<C.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ve=0;ve<C.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ve]);let ze=n.get(C[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,k,W,0,0,k,W,V,i.NEAREST),l===!0&&(Le.length=0,O.length=0,Le.push(i.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Le.push(ne),O.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ve=0;ve<C.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ve]);let ze=n.get(C[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Oe(P){return Math.min(r.maxSamples,P.samples)}function xe(P){let C=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function te(P){let C=a.render.frame;c.get(P)!==C&&(c.set(P,C),P.update())}function de(P,C){let k=P.colorSpace,W=P.format,V=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==er&&k!==vi&&(lt.getTransfer(k)===xt?(W!==In||V!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),C}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=fe,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=xe}function Zg(i,e){function t(n,r=vi){let s,a=lt.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===nc)return i.RGB;if(n===In)return i.RGBA;if(n===ic)return i.LUMINANCE;if(n===rc)return i.LUMINANCE_ALPHA;if(n===kr)return i.DEPTH_COMPONENT;if(n===Qr)return i.DEPTH_STENCIL;if(n===ki)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===es)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Gs||n===Hs||n===Ws||n===Xs)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===wo||n===To||n===Ao)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===So)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===Co||n===Ro)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Eo||n===Co)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===Uo||n===Fo||n===No||n===zo||n===Bo||n===Oo||n===ko||n===Vo||n===Go||n===Ho)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Po)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qs||n===Wo||n===Xo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qs)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===qo||n===Yo||n===Zo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new sn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:Kg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends di{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,v=null,y=new Cc,g=t.getContextAttributes(),f=null,M=null,_=[],b=[],T=new tt,S=null,A=new Vt;A.viewport=new _t;let E=new Vt;E.viewport=new _t;let x=[A,E],m=new so,w=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=_[K];return j===void 0&&(j=new qr,_[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=_[K];return j===void 0&&(j=new qr,_[K]=j),j.getGripSpace()},this.getHand=function(K){let j=_[K];return j===void 0&&(j=new qr,_[K]=j),j.getHandSpace()};function D(K){let j=b.indexOf(K.inputSource);if(j===-1)return;let oe=_[j];oe!==void 0&&(oe.update(K.inputSource,K.frame,h||a),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",z);for(let K=0;K<_.length;K++){let j=b[K];j!==null&&(b[K]=null,_[K].disconnect(j))}w=null,R=null,y.reset(),e.setRenderTarget(f),p=null,d=null,u=null,r=null,M=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",L),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,H=null,ee=null;g.depth&&(ee=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?Qr:kr,H=g.stencil?jr:Pn);let ge={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Rt(d.textureWidth,d.textureHeight,{format:In,type:Rn,depthTexture:new pi(d.textureWidth,d.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Rt(p.framebufferWidth,p.framebufferHeight,{format:In,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(K){for(let j=0;j<K.removed.length;j++){let oe=K.removed[j],H=b.indexOf(oe);H>=0&&(b[H]=null,_[H].disconnect(oe))}for(let j=0;j<K.added.length;j++){let oe=K.added[j],H=b.indexOf(oe);if(H===-1){for(let ge=0;ge<_.length;ge++)if(ge>=b.length){b.push(oe),H=ge;break}else if(b[ge]===null){b[ge]=oe,H=ge;break}if(H===-1)break}let ee=_[H];ee&&ee.connect(oe)}}let U=new G,F=new G;function N(K,j,oe){U.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(oe.matrixWorld);let H=U.distanceTo(F),ee=j.projectionMatrix.elements,ge=oe.projectionMatrix.elements,fe=ee[14]/(ee[10]-1),Pe=ee[14]/(ee[10]+1),Te=(ee[9]+1)/ee[5],Le=(ee[9]-1)/ee[5],O=(ee[8]-1)/ee[0],Ke=(ge[8]+1)/ge[0],Oe=fe*O,xe=fe*Ke,te=H/(-O+Ke),de=te*-O;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(de),K.translateZ(te),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ee[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let pe=fe+te,P=Pe+te,C=Oe-de,k=xe+(H-de),W=Te*Pe/P*pe,V=Le*Pe/P*pe;K.projectionMatrix.makePerspective(C,k,W,V,pe,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Y(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let j=K.near,oe=K.far;y.texture!==null&&(y.depthNear>0&&(j=y.depthNear),y.depthFar>0&&(oe=y.depthFar)),m.near=E.near=A.near=j,m.far=E.far=A.far=oe,(w!==m.near||R!==m.far)&&(r.updateRenderState({depthNear:m.near,depthFar:m.far}),w=m.near,R=m.far),A.layers.mask=K.layers.mask|2,E.layers.mask=K.layers.mask|4,m.layers.mask=A.layers.mask|E.layers.mask;let H=K.parent,ee=m.cameras;Y(m,H);for(let ge=0;ge<ee.length;ge++)Y(ee[ge],H);ee.length===2?N(m,A,E):m.projectionMatrix.copy(A.projectionMatrix),$(K,m,H)};function $(K,j,oe){oe===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Vr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(m)};let ie=null;function Q(K,j){if(c=j.getViewerPose(h||a),v=j,c!==null){let oe=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let H=!1;oe.length!==m.cameras.length&&(m.cameras.length=0,H=!0);for(let fe=0;fe<oe.length;fe++){let Pe=oe[fe],Te=null;if(p!==null)Te=p.getViewport(Pe);else{let O=u.getViewSubImage(d,Pe);Te=O.viewport,fe===0&&(e.setRenderTargetTextures(M,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(M))}let Le=x[fe];Le===void 0&&(Le=new Vt,Le.layers.enable(fe),Le.viewport=new _t,x[fe]=Le),Le.matrix.fromArray(Pe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Pe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Te.x,Te.y,Te.width,Te.height),fe===0&&(m.matrix.copy(Le.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),H===!0&&m.cameras.push(Le)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let fe=u.getDepthInformation(oe[0]);fe&&fe.isValid&&fe.texture&&y.init(e,fe,r.renderState)}}for(let oe=0;oe<_.length;oe++){let H=b[oe],ee=_[oe];H!==null&&ee!==void 0&&ee.update(H,j,h||a)}ie&&ie(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}let me=new Pu;me.setAnimationLoop(Q),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},lr=new An,$g=new dt;function jg(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,uc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,M,_,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),u(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,b)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),y(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,M,_):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Qt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Qt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let M=e.get(f),_=M.envMap,b=M.envMapRotation;_&&(g.envMap.value=_,lr.copy(b),lr.x*=-1,lr.y*=-1,lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(lr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,M,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let M=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let b=_.program;n.uniformBlockBinding(M,b)}function h(M,_){let b=r[M.id];b===void 0&&(v(M),b=c(M),r[M.id]=b,M.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(M,T);let S=e.render.frame;s[M.id]!==S&&(d(M),s[M.id]=S)}function c(M){let _=u();M.__bindingPointIndex=_;let b=i.createBuffer(),T=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=r[M.id],b=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=b.length;S<A;S++){let E=Array.isArray(b[S])?b[S]:[b[S]];for(let x=0,m=E.length;x<m;x++){let w=E[x];if(p(w,S,x,T)===!0){let R=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],L=0;for(let z=0;z<D.length;z++){let U=D[z],F=y(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,R+L,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,_,b,T){let S=M.value,A=_+"_"+b;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let E=T[A];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return T[A]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function v(M){let _=M.uniforms,b=0,T=16;for(let A=0,E=_.length;A<E;A++){let x=Array.isArray(_[A])?_[A]:[_[A]];for(let m=0,w=x.length;m<w;m++){let R=x[m],D=Array.isArray(R.value)?R.value:[R.value];for(let L=0,z=D.length;L<z;L++){let U=D[L],F=y(U),N=b%T,Y=N%F.boundary,$=N+Y;b+=Y,$!==0&&T-$<F.storage&&(b+=T-$),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=F.storage}}}let S=b%T;return S>0&&(b+=T-S),M.__size=b,M.__cache={},this}function y(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){let _=M.target;_.removeEventListener("dispose",g);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:h,dispose:f}}var Qo=class{constructor(e={}){let{canvas:t=eu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=gn;let S=0,A=0,E=null,x=-1,m=null,w=new _t,R=new _t,D=null,L=new at(0),z=0,U=t.width,F=t.height,N=1,Y=null,$=null,ie=new _t(0,0,U,F),Q=new _t(0,0,U,F),me=!1,K=new Ni,j=!1,oe=!1,H=new dt,ee=new dt,ge=new G,fe=new _t,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Le(){return E===null?N:1}let O=n;function Ke(I,Z){return t.getContext(I,Z)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Me,!1),O===null){let Z="webgl2";if(O=Ke(Z,I),O===null)throw Ke(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Oe,xe,te,de,pe,P,C,k,W,V,ne,ce,re,ve,ze,he,_e,Ne,Be,Se,Ge,ke,je,X;function we(){Oe=new v0(O),Oe.init(),ke=new Zg(O,Oe),xe=new h0(O,Oe,e,ke),te=new qg(O,Oe),xe.reverseDepthBuffer&&d&&te.buffers.depth.setReversed(!0),de=new _0(O),pe=new Dg,P=new Yg(O,Oe,te,pe,xe,ke,de),C=new f0(b),k=new g0(b),W=new Ad(O),je=new l0(O,W),V=new x0(O,W,de,je),ne=new M0(O,V,W,de),Be=new b0(O,xe,P),he=new u0(pe),ce=new Lg(b,C,k,Oe,xe,je,he),re=new jg(b,pe),ve=new Fg,ze=new Vg(Oe),Ne=new o0(b,C,k,te,ne,p,l),_e=new Wg(b,ne,xe),X=new Qg(O,de,xe,te),Se=new c0(O,Oe,de),Ge=new y0(O,Oe,de),de.programs=ce.programs,b.capabilities=xe,b.extensions=Oe,b.properties=pe,b.renderLists=ve,b.shadowMap=_e,b.state=te,b.info=de}we();let le=new Rc(b,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=Oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(U,F,!1))},this.getSize=function(I){return I.set(U,F)},this.setSize=function(I,Z,se=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,F=Z,t.width=Math.floor(I*N),t.height=Math.floor(Z*N),se===!0&&(t.style.width=I+"px",t.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(U*N,F*N).floor()},this.setDrawingBufferSize=function(I,Z,se){U=I,F=Z,N=se,t.width=Math.floor(I*se),t.height=Math.floor(Z*se),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(w)},this.getViewport=function(I){return I.copy(ie)},this.setViewport=function(I,Z,se,ae){I.isVector4?ie.set(I.x,I.y,I.z,I.w):ie.set(I,Z,se,ae),te.viewport(w.copy(ie).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(Q)},this.setScissor=function(I,Z,se,ae){I.isVector4?Q.set(I.x,I.y,I.z,I.w):Q.set(I,Z,se,ae),te.scissor(R.copy(Q).multiplyScalar(N).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(I){te.setScissorTest(me=I)},this.setOpaqueSort=function(I){Y=I},this.setTransparentSort=function(I){$=I},this.getClearColor=function(I){return I.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,se=!0){let ae=0;if(I){let J=!1;if(E!==null){let ye=E.texture.format;J=ye===Mo||ye===bo||ye===_o}if(J){let ye=E.texture.type,Ee=ye===Rn||ye===Pn||ye===Jr||ye===jr||ye===xo||ye===yo,B=Ne.getClearColor(),q=Ne.getClearAlpha(),be=B.r,Ie=B.g,Fe=B.b;Ee?(v[0]=be,v[1]=Ie,v[2]=Fe,v[3]=q,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=be,y[1]=Ie,y[2]=Fe,y[3]=q,O.clearBufferiv(O.COLOR,0,y))}else ae|=O.COLOR_BUFFER_BIT}Z&&(ae|=O.DEPTH_BUFFER_BIT),se&&(ae|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ne.dispose(),ve.dispose(),ze.dispose(),pe.dispose(),C.dispose(),k.dispose(),ne.dispose(),je.dispose(),X.dispose(),ce.dispose(),le.dispose(),le.removeEventListener("sessionstart",wi),le.removeEventListener("sessionend",br),qn.stop()};function ue(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=de.autoReset,Z=_e.enabled,se=_e.autoUpdate,ae=_e.needsUpdate,J=_e.type;we(),de.autoReset=I,_e.enabled=Z,_e.autoUpdate=se,_e.needsUpdate=ae,_e.type=J}function Me(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function He(I){let Z=I.target;Z.removeEventListener("dispose",He),yt(Z)}function yt(I){wt(I),pe.remove(I)}function wt(I){let Z=pe.get(I).programs;Z!==void 0&&(Z.forEach(function(se){ce.releaseProgram(se)}),I.isShaderMaterial&&ce.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,se,ae,J,ye){Z===null&&(Z=Pe);let Ee=J.isMesh&&J.matrixWorld.determinant()<0,B=pl(I,Z,se,ae,J);te.setMaterial(ae,Ee);let q=se.index,be=1;if(ae.wireframe===!0){if(q=V.getWireframeAttribute(se),q===void 0)return;be=2}let Ie=se.drawRange,Fe=se.attributes.position,Xe=Ie.start*be,st=(Ie.start+Ie.count)*be;ye!==null&&(Xe=Math.max(Xe,ye.start*be),st=Math.min(st,(ye.start+ye.count)*be)),q!==null?(Xe=Math.max(Xe,0),st=Math.min(st,q.count)):Fe!=null&&(Xe=Math.max(Xe,0),st=Math.min(st,Fe.count));let gt=st-Xe;if(gt<0||gt===1/0)return;je.setup(J,ae,B,se,q);let ot,Ve=Se;if(q!==null&&(ot=W.get(q),Ve=Ge,Ve.setIndex(ot)),J.isMesh)ae.wireframe===!0?(te.setLineWidth(ae.wireframeLinewidth*Le()),Ve.setMode(O.LINES)):Ve.setMode(O.TRIANGLES);else if(J.isLine){let Ue=ae.linewidth;Ue===void 0&&(Ue=1),te.setLineWidth(Ue*Le()),J.isLineSegments?Ve.setMode(O.LINES):J.isLineLoop?Ve.setMode(O.LINE_LOOP):Ve.setMode(O.LINE_STRIP)}else J.isPoints?Ve.setMode(O.POINTS):J.isSprite&&Ve.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ve.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))Ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ue=J._multiDrawStarts,ct=J._multiDrawCounts,$e=J._multiDrawCount,Et=q?W.get(q).bytesPerElement:1,Bt=pe.get(ae).currentProgram.getUniforms();for(let Ht=0;Ht<$e;Ht++)Bt.setValue(O,"_gl_DrawID",Ht),Ve.render(Ue[Ht]/Et,ct[Ht])}else if(J.isInstancedMesh)Ve.renderInstances(Xe,gt,J.count);else if(se.isInstancedBufferGeometry){let Ue=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ct=Math.min(se.instanceCount,Ue);Ve.renderInstances(Xe,gt,ct)}else Ve.render(Xe,gt)};function ft(I,Z,se){I.transparent===!0&&I.side===mt&&I.forceSinglePass===!1?(I.side=Qt,I.needsUpdate=!0,wr(I,Z,se),I.side=fi,I.needsUpdate=!0,wr(I,Z,se),I.side=mt):wr(I,Z,se)}this.compile=function(I,Z,se=null){se===null&&(se=I),f=ze.get(se),f.init(Z),_.push(f),se.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),I!==se&&I.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let ae=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ye=J.material;if(ye)if(Array.isArray(ye))for(let Ee=0;Ee<ye.length;Ee++){let B=ye[Ee];ft(B,se,J),ae.add(B)}else ft(ye,se,J),ae.add(ye)}),f=_.pop(),ae},this.compileAsync=function(I,Z,se=null){let ae=this.compile(I,Z,se);return new Promise(J=>{function ye(){if(ae.forEach(function(Ee){pe.get(Ee).currentProgram.isReady()&&ae.delete(Ee)}),ae.size===0){J(I);return}setTimeout(ye,10)}Oe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Kt=null;function Sn(I){Kt&&Kt(I)}function wi(){qn.stop()}function br(){qn.start()}let qn=new Pu;qn.setAnimationLoop(Sn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(I){Kt=I,le.setAnimationLoop(I),I===null?qn.stop():qn.start()},le.addEventListener("sessionstart",wi),le.addEventListener("sessionend",br),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Z),Z=le.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,Z,E),f=ze.get(I,_.length),f.init(Z),_.push(f),ee.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),K.setFromProjectionMatrix(ee),oe=this.localClippingEnabled,j=he.init(this.clippingPlanes,oe),g=ve.get(I,M.length),g.init(),M.push(g),le.enabled===!0&&le.isPresenting===!0){let ye=b.xr.getDepthSensingMesh();ye!==null&&qi(ye,Z,-1/0,b.sortObjects)}qi(I,Z,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Y,$),Te=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Te&&Ne.addToRenderList(g,I),this.info.render.frame++,j===!0&&he.beginShadows();let se=f.state.shadowsArray;_e.render(se,I,Z),j===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=g.opaque,J=g.transmissive;if(f.setupLights(),Z.isArrayCamera){let ye=Z.cameras;if(J.length>0)for(let Ee=0,B=ye.length;Ee<B;Ee++){let q=ye[Ee];Mr(ae,J,I,q)}Te&&Ne.render(I);for(let Ee=0,B=ye.length;Ee<B;Ee++){let q=ye[Ee];fs(g,I,q,q.viewport)}}else J.length>0&&Mr(ae,J,I,Z),Te&&Ne.render(I),fs(g,I,Z);E!==null&&A===0&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(b,I,Z),je.resetDefaultState(),x=-1,m=null,_.pop(),_.length>0?(f=_[_.length-1],j===!0&&he.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function qi(I,Z,se,ae){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)se=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||K.intersectsSprite(I)){ae&&fe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ee);let Ee=ne.update(I),B=I.material;B.visible&&g.push(I,Ee,B,se,fe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||K.intersectsObject(I))){let Ee=ne.update(I),B=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),fe.copy(I.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),fe.copy(Ee.boundingSphere.center)),fe.applyMatrix4(I.matrixWorld).applyMatrix4(ee)),Array.isArray(B)){let q=Ee.groups;for(let be=0,Ie=q.length;be<Ie;be++){let Fe=q[be],Xe=B[Fe.materialIndex];Xe&&Xe.visible&&g.push(I,Ee,Xe,se,fe.z,Fe)}}else B.visible&&g.push(I,Ee,B,se,fe.z,null)}}let ye=I.children;for(let Ee=0,B=ye.length;Ee<B;Ee++)qi(ye[Ee],Z,se,ae)}function fs(I,Z,se,ae){let J=I.opaque,ye=I.transmissive,Ee=I.transparent;f.setupLightsView(se),j===!0&&he.setGlobalState(b.clippingPlanes,se),ae&&te.viewport(w.copy(ae)),J.length>0&&Sr(J,Z,se),ye.length>0&&Sr(ye,Z,se),Ee.length>0&&Sr(Ee,Z,se),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Mr(I,Z,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ae.id]===void 0&&(f.state.transmissionRenderTarget[ae.id]=new Rt(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?$r:Rn,minFilter:Qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ye=f.state.transmissionRenderTarget[ae.id],Ee=ae.viewport||w;ye.setSize(Ee.z*b.transmissionResolutionScale,Ee.w*b.transmissionResolutionScale);let B=b.getRenderTarget();b.setRenderTarget(ye),b.getClearColor(L),z=b.getClearAlpha(),z<1&&b.setClearColor(16777215,.5),b.clear(),Te&&Ne.render(se);let q=b.toneMapping;b.toneMapping=gi;let be=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),f.setupLightsView(ae),j===!0&&he.setGlobalState(b.clippingPlanes,ae),Sr(I,se,ae),P.updateMultisampleRenderTarget(ye),P.updateRenderTargetMipmap(ye),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Fe=0,Xe=Z.length;Fe<Xe;Fe++){let st=Z[Fe],gt=st.object,ot=st.geometry,Ve=st.material,Ue=st.group;if(Ve.side===mt&&gt.layers.test(ae.layers)){let ct=Ve.side;Ve.side=Qt,Ve.needsUpdate=!0,ds(gt,se,ae,ot,Ve,Ue),Ve.side=ct,Ve.needsUpdate=!0,Ie=!0}}Ie===!0&&(P.updateMultisampleRenderTarget(ye),P.updateRenderTargetMipmap(ye))}b.setRenderTarget(B),b.setClearColor(L,z),be!==void 0&&(ae.viewport=be),b.toneMapping=q}function Sr(I,Z,se){let ae=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,ye=I.length;J<ye;J++){let Ee=I[J],B=Ee.object,q=Ee.geometry,be=Ee.group,Ie=Ee.material;Ie.allowOverride===!0&&ae!==null&&(Ie=ae),B.layers.test(se.layers)&&ds(B,Z,se,q,Ie,be)}}function ds(I,Z,se,ae,J,ye){I.onBeforeRender(b,Z,se,ae,J,ye),I.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(b,Z,se,ae,I,ye),J.transparent===!0&&J.side===mt&&J.forceSinglePass===!1?(J.side=Qt,J.needsUpdate=!0,b.renderBufferDirect(se,Z,ae,J,I,ye),J.side=fi,J.needsUpdate=!0,b.renderBufferDirect(se,Z,ae,J,I,ye),J.side=mt):b.renderBufferDirect(se,Z,ae,J,I,ye),I.onAfterRender(b,Z,se,ae,J,ye)}function wr(I,Z,se){Z.isScene!==!0&&(Z=Pe);let ae=pe.get(I),J=f.state.lights,ye=f.state.shadowsArray,Ee=J.state.version,B=ce.getParameters(I,J.state,ye,Z,se),q=ce.getProgramCacheKey(B),be=ae.programs;ae.environment=I.isMeshStandardMaterial?Z.environment:null,ae.fog=Z.fog,ae.envMap=(I.isMeshStandardMaterial?k:C).get(I.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,be===void 0&&(I.addEventListener("dispose",He),be=new Map,ae.programs=be);let Ie=be.get(q);if(Ie!==void 0){if(ae.currentProgram===Ie&&ae.lightsStateVersion===Ee)return la(I,B),Ie}else B.uniforms=ce.getUniforms(I),I.onBeforeCompile(B,b),Ie=ce.acquireProgram(B,q),be.set(q,Ie),ae.uniforms=B.uniforms;let Fe=ae.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Fe.clippingPlanes=he.uniform),la(I,B),ae.needsLights=ps(I),ae.lightsStateVersion=Ee,ae.needsLights&&(Fe.ambientLightColor.value=J.state.ambient,Fe.lightProbe.value=J.state.probe,Fe.directionalLights.value=J.state.directional,Fe.directionalLightShadows.value=J.state.directionalShadow,Fe.spotLights.value=J.state.spot,Fe.spotLightShadows.value=J.state.spotShadow,Fe.rectAreaLights.value=J.state.rectArea,Fe.ltc_1.value=J.state.rectAreaLTC1,Fe.ltc_2.value=J.state.rectAreaLTC2,Fe.pointLights.value=J.state.point,Fe.pointLightShadows.value=J.state.pointShadow,Fe.hemisphereLights.value=J.state.hemi,Fe.directionalShadowMap.value=J.state.directionalShadowMap,Fe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Fe.spotShadowMap.value=J.state.spotShadowMap,Fe.spotLightMatrix.value=J.state.spotLightMatrix,Fe.spotLightMap.value=J.state.spotLightMap,Fe.pointShadowMap.value=J.state.pointShadowMap,Fe.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=Ie,ae.uniformsList=null,Ie}function oa(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=is.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function la(I,Z){let se=pe.get(I);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function pl(I,Z,se,ae,J){Z.isScene!==!0&&(Z=Pe),P.resetTextureUnits();let ye=Z.fog,Ee=ae.isMeshStandardMaterial?Z.environment:null,B=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:er,q=(ae.isMeshStandardMaterial?k:C).get(ae.envMap||Ee),be=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ie=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Fe=!!se.morphAttributes.position,Xe=!!se.morphAttributes.normal,st=!!se.morphAttributes.color,gt=gi;ae.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(gt=b.toneMapping);let ot=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ve=ot!==void 0?ot.length:0,Ue=pe.get(ae),ct=f.state.lights;if(j===!0&&(oe===!0||I!==m)){let Dt=I===m&&ae.id===x;he.setState(ae,I,Dt)}let $e=!1;ae.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ct.state.version||Ue.outputColorSpace!==B||J.isBatchedMesh&&Ue.batching===!1||!J.isBatchedMesh&&Ue.batching===!0||J.isBatchedMesh&&Ue.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ue.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ue.instancing===!1||!J.isInstancedMesh&&Ue.instancing===!0||J.isSkinnedMesh&&Ue.skinning===!1||!J.isSkinnedMesh&&Ue.skinning===!0||J.isInstancedMesh&&Ue.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ue.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ue.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ue.instancingMorph===!1&&J.morphTexture!==null||Ue.envMap!==q||ae.fog===!0&&Ue.fog!==ye||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==he.numPlanes||Ue.numIntersection!==he.numIntersection)||Ue.vertexAlphas!==be||Ue.vertexTangents!==Ie||Ue.morphTargets!==Fe||Ue.morphNormals!==Xe||Ue.morphColors!==st||Ue.toneMapping!==gt||Ue.morphTargetsCount!==Ve)&&($e=!0):($e=!0,Ue.__version=ae.version);let Et=Ue.currentProgram;$e===!0&&(Et=wr(ae,Z,J));let Bt=!1,Ht=!1,un=!1,St=Et.getUniforms(),on=Ue.uniforms;if(te.useProgram(Et.program)&&(Bt=!0,Ht=!0,un=!0),ae.id!==x&&(x=ae.id,Ht=!0),Bt||m!==I){te.buffers.depth.getReversed()?(H.copy(I.projectionMatrix),nu(H),iu(H),St.setValue(O,"projectionMatrix",H)):St.setValue(O,"projectionMatrix",I.projectionMatrix),St.setValue(O,"viewMatrix",I.matrixWorldInverse);let Qe=St.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,ge.setFromMatrixPosition(I.matrixWorld)),xe.logarithmicDepthBuffer&&St.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&St.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),m!==I&&(m=I,Ht=!0,un=!0)}if(J.isSkinnedMesh){St.setOptional(O,J,"bindMatrix"),St.setOptional(O,J,"bindMatrixInverse");let Dt=J.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),St.setValue(O,"boneTexture",Dt.boneTexture,P))}J.isBatchedMesh&&(St.setOptional(O,J,"batchingTexture"),St.setValue(O,"batchingTexture",J._matricesTexture,P),St.setOptional(O,J,"batchingIdTexture"),St.setValue(O,"batchingIdTexture",J._indirectTexture,P),St.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&St.setValue(O,"batchingColorTexture",J._colorsTexture,P));let Jt=se.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Be.update(J,se,Et),(Ht||Ue.receiveShadow!==J.receiveShadow)&&(Ue.receiveShadow=J.receiveShadow,St.setValue(O,"receiveShadow",J.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(on.envMap.value=q,on.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Z.environment!==null&&(on.envMapIntensity.value=Z.environmentIntensity),Ht&&(St.setValue(O,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&ca(on,un),ye&&ae.fog===!0&&re.refreshFogUniforms(on,ye),re.refreshMaterialUniforms(on,ae,N,F,f.state.transmissionRenderTarget[I.id]),is.upload(O,oa(Ue),on,P)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(is.upload(O,oa(Ue),on,P),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&St.setValue(O,"center",J.center),St.setValue(O,"modelViewMatrix",J.modelViewMatrix),St.setValue(O,"normalMatrix",J.normalMatrix),St.setValue(O,"modelMatrix",J.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Dt=ae.uniformsGroups;for(let Qe=0,tn=Dt.length;Qe<tn;Qe++){let fn=Dt[Qe];X.update(fn,Et),X.bind(fn,Et)}}return Et}function ca(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function ps(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,Z,se){let ae=pe.get(I);ae.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),pe.get(I.texture).__webglTexture=Z,pe.get(I.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:se,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let se=pe.get(I);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0};let Tr=O.createFramebuffer();this.setRenderTarget=function(I,Z=0,se=0){E=I,S=Z,A=se;let ae=!0,J=null,ye=!1,Ee=!1;if(I){let q=pe.get(I);if(q.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(O.FRAMEBUFFER,null),ae=!1;else if(q.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(q.__hasExternalTextures)P.rebindTextures(I,pe.get(I.texture).__webglTexture,pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Fe=I.depthTexture;if(q.__boundDepthTexture!==Fe){if(Fe!==null&&pe.has(Fe)&&(I.width!==Fe.image.width||I.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let be=I.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Ee=!0);let Ie=pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ie[Z])?J=Ie[Z][se]:J=Ie[Z],ye=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?J=pe.get(I).__webglMultisampledFramebuffer:Array.isArray(Ie)?J=Ie[se]:J=Ie,w.copy(I.viewport),R.copy(I.scissor),D=I.scissorTest}else w.copy(ie).multiplyScalar(N).floor(),R.copy(Q).multiplyScalar(N).floor(),D=me;if(se!==0&&(J=Tr),te.bindFramebuffer(O.FRAMEBUFFER,J)&&ae&&te.drawBuffers(I,J),te.viewport(w),te.scissor(R),te.setScissorTest(D),ye){let q=pe.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Z,q.__webglTexture,se)}else if(Ee){let q=pe.get(I.texture),be=Z;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,q.__webglTexture,se,be)}else if(I!==null&&se!==0){let q=pe.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,q.__webglTexture,se)}x=-1},this.readRenderTargetPixels=function(I,Z,se,ae,J,ye,Ee){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ee!==void 0&&(B=B[Ee]),B){te.bindFramebuffer(O.FRAMEBUFFER,B);try{let q=I.texture,be=q.format,Ie=q.type;if(!xe.textureFormatReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-ae&&se>=0&&se<=I.height-J&&O.readPixels(Z,se,ae,J,ke.convert(be),ke.convert(Ie),ye)}finally{let q=E!==null?pe.get(E).__webglFramebuffer:null;te.bindFramebuffer(O.FRAMEBUFFER,q)}}},this.readRenderTargetPixelsAsync=async function(I,Z,se,ae,J,ye,Ee){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ee!==void 0&&(B=B[Ee]),B)if(Z>=0&&Z<=I.width-ae&&se>=0&&se<=I.height-J){te.bindFramebuffer(O.FRAMEBUFFER,B);let q=I.texture,be=q.format,Ie=q.type;if(!xe.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(Z,se,ae,J,ke.convert(be),ke.convert(Ie),0);let Xe=E!==null?pe.get(E).__webglFramebuffer:null;te.bindFramebuffer(O.FRAMEBUFFER,Xe);let st=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await tu(O,st,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.deleteBuffer(Fe),O.deleteSync(st),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,se=0){let ae=Math.pow(2,-se),J=Math.floor(I.image.width*ae),ye=Math.floor(I.image.height*ae),Ee=Z!==null?Z.x:0,B=Z!==null?Z.y:0;P.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,se,0,0,Ee,B,J,ye),te.unbindTexture()};let ms=O.createFramebuffer(),ha=O.createFramebuffer();this.copyTextureToTexture=function(I,Z,se=null,ae=null,J=0,ye=null){ye===null&&(J!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=J,J=0):ye=0);let Ee,B,q,be,Ie,Fe,Xe,st,gt,ot=I.isCompressedTexture?I.mipmaps[ye]:I.image;if(se!==null)Ee=se.max.x-se.min.x,B=se.max.y-se.min.y,q=se.isBox3?se.max.z-se.min.z:1,be=se.min.x,Ie=se.min.y,Fe=se.isBox3?se.min.z:0;else{let Jt=Math.pow(2,-J);Ee=Math.floor(ot.width*Jt),B=Math.floor(ot.height*Jt),I.isDataArrayTexture?q=ot.depth:I.isData3DTexture?q=Math.floor(ot.depth*Jt):q=1,be=0,Ie=0,Fe=0}ae!==null?(Xe=ae.x,st=ae.y,gt=ae.z):(Xe=0,st=0,gt=0);let Ve=ke.convert(Z.format),Ue=ke.convert(Z.type),ct;Z.isData3DTexture?(P.setTexture3D(Z,0),ct=O.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(P.setTexture2DArray(Z,0),ct=O.TEXTURE_2D_ARRAY):(P.setTexture2D(Z,0),ct=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Z.unpackAlignment);let $e=O.getParameter(O.UNPACK_ROW_LENGTH),Et=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Bt=O.getParameter(O.UNPACK_SKIP_PIXELS),Ht=O.getParameter(O.UNPACK_SKIP_ROWS),un=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ot.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ot.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,be),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ie),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Fe);let St=I.isDataArrayTexture||I.isData3DTexture,on=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let Jt=pe.get(I),Dt=pe.get(Z),Qe=pe.get(Jt.__renderTarget),tn=pe.get(Dt.__renderTarget);te.bindFramebuffer(O.READ_FRAMEBUFFER,Qe.__webglFramebuffer),te.bindFramebuffer(O.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let fn=0;fn<q;fn++)St&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(I).__webglTexture,J,Fe+fn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(Z).__webglTexture,ye,gt+fn)),O.blitFramebuffer(be,Ie,Ee,B,Xe,st,Ee,B,O.DEPTH_BUFFER_BIT,O.NEAREST);te.bindFramebuffer(O.READ_FRAMEBUFFER,null),te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||pe.has(I)){let Jt=pe.get(I),Dt=pe.get(Z);te.bindFramebuffer(O.READ_FRAMEBUFFER,ms),te.bindFramebuffer(O.DRAW_FRAMEBUFFER,ha);for(let Qe=0;Qe<q;Qe++)St?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,J,Fe+Qe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,J),on?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,ye,gt+Qe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,ye),J!==0?O.blitFramebuffer(be,Ie,Ee,B,Xe,st,Ee,B,O.COLOR_BUFFER_BIT,O.NEAREST):on?O.copyTexSubImage3D(ct,ye,Xe,st,gt+Qe,be,Ie,Ee,B):O.copyTexSubImage2D(ct,ye,Xe,st,be,Ie,Ee,B);te.bindFramebuffer(O.READ_FRAMEBUFFER,null),te.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else on?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(ct,ye,Xe,st,gt,Ee,B,q,Ve,Ue,ot.data):Z.isCompressedArrayTexture?O.compressedTexSubImage3D(ct,ye,Xe,st,gt,Ee,B,q,Ve,ot.data):O.texSubImage3D(ct,ye,Xe,st,gt,Ee,B,q,Ve,Ue,ot):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Xe,st,Ee,B,Ve,Ue,ot.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Xe,st,ot.width,ot.height,Ve,ot.data):O.texSubImage2D(O.TEXTURE_2D,ye,Xe,st,Ee,B,Ve,Ue,ot);O.pixelStorei(O.UNPACK_ROW_LENGTH,$e),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),O.pixelStorei(O.UNPACK_SKIP_IMAGES,un),ye===0&&Z.generateMipmaps&&O.generateMipmap(ct),te.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,se=null,ae=null,J=0){return Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Z,se,ae,J)},this.initRenderTarget=function(I){pe.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),te.unbindTexture()},this.resetState=function(){S=0,A=0,E=null,te.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var{sin:De,cos:Ye,sqrt:e1,PI:cn,pow:ni,max:t1,min:n1}=Math,Ln=cn*2,bt=(...i)=>new G(...i),ss=qe.smoothstep,m_=qe.lerp,tl=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function Ic(){let i=[],e=[],t=[],n=[],r=[];function s(c,u,d,p,v,y,g,f,M,_){return i.push(c,u,d),e.push(g,f,M,_),t.push(p,v,y),i.length/3-1}let a=(c,u)=>r.push(c-u-1,c-u,c,c-u,c+1,c);function o(c,u,d){let p=i.length/3;for(let v=0;v<=c;v++)for(let y=0;y<=u;y++)d(v/c,y/u),v>0&&y<u&&a(p+v*(u+1)+y,u)}function l(c,u,d,p=12,v=7,y=2,g=0){let f,M,_;for(let b=0;b<=p;b++){let T=b/p,S=c(T),A=c(n1(1,T+.006)).sub(c(t1(0,T-.006))).normalize();f||(f=A.clone().cross(bt(.336,.593,-.732)).normalize()),f.addScaledVector(A,-f.dot(A)).normalize();let E=f.clone().cross(A),x=i.length/3;for(let m=0;m<=v;m++){let w=u(T,m/v),R=S.clone().addScaledVector(f,w*Ye(Ln*m/v)).addScaledVector(E,w*De(Ln*m/v));s(R.x,R.y,R.z,...d(T,m/v),T,m/v,g,y),b&&m<v&&a(x+m,v)}}}function h(c,u,d,p,v,y,g,f,M=0,_=7,b=8){o(_,b,(T,S)=>{let A=T*cn,E=S*Ln;s(c+p*De(A)*Ye(E),u+v*De(A)*De(E),d+y*Ye(A),...g,T,S,M,f)})}return{point:s,vein:l,grid:o,globule:h,finish(){let c=new Ft;return c.setAttribute("position",new We(i,3)),c.setAttribute("chart",new We(e,4)),c.setAttribute("tone",new We(t,3)),c.setIndex(r),c.computeVertexNormals(),c}}}function i1(i,e=!0,t=0){let n=Ic(),r=tl(i),{point:s,vein:a,grid:o,globule:l}=n;for(let c=0;c<8;c++){let u=Ln*(c+.244)/8+(r()-.5)*.061,d=u-.024,p=3.24+.426*r(),v=1.042+.207*r(),y=(r()-.5)*.321,g=(r()-.5)*.344,f=.39+.69*r(),M=.744+.508*r(),_=(r()-.5)*.183,b=(r()-.5)*.46,T=.085*r(),S=(r()-.5)*.078,A=r(),E=c%2?.063:-.039;o(e?66:15,e?91:21,(x,m)=>{let w=2*m-1,R=w+x*(.014*De(17*x+c)+.003*De(29*x+7*c))*(1-w*w),D=d+_*x*.55,L=ni(x,5.5)*(-.468*ni(Math.abs(R),5.56)-.25*R*R+.072*Ye(10.1*R+y*5+.21*u)-.031*Ye(21.46*R+c)+.034*De(15.45*R+u)+S*R+.012*De(71*R+6*c)),z=.332+p*x+L,F=(.127+v*ni(De(.5*cn*x),.914)*(.91+.07*De(4.65*x)+.05*x))*R*(1+.051*R*De(6*x+u))+y*x*x+.039*De(c+9*x)*x,N=.153*De(3.67*R+1.73*x+u)*x*x+.163*R*R*x+g*R*x+.068*De(x*4.6+R*3.7+c)*x,Y=(Ye(25*R+.523*De(6*R+2*x+u))+.416*Ye(52*R+u+2.31*x)+.199*Ye(72*R+7*x+c))*(.0016+.00189*x),ie=E+.049+.193*ss(x,0,.43)+1.04*M*De(x*1.18)-f*ni(x,3.55)+N+Y*ss(x,0,.22)+T*Math.sin(8.25*R+7*x)*ni(x,2.6)+.027*x*x*De(10.6*R+x*4.31+c)+.05*x*Ye(6.7*R+1.78*x+c),Q=[1,A,t];s(z*Ye(D)-F*De(D),z*De(D)+F*Ye(D),ie,...Q,x,m,c,0)})}l(0,0,.031,.619,.622,.337,[.333,.422,.134],3,1,16,32);for(let c=0;c<10;c++){let u=c*Ln/10,d=.75+.32*r();o(13,6,(p,v)=>{let y=(v-.5)*.446*ni(De(p*3.1416*.999),.691),g=.214+.741*p*d,f=-.221+.249*p+.119*De(p*2.63)+.038*Ye(v*cn);s(Ye(u)*g-De(u)*y,De(u)*g+Ye(u)*y,f,.257+.12*p,.368+.153*p,.071+.092*p,p,v,c,3)})}if(!e)return l(0,0,.29,.671,.671,.189,[.968,.658,.162],1,1,15,23),n.finish();let h=121;for(let c=0;c<h;c++){let u=e1((c+.21)/h),d=c*2.3999632+.032*(r()-.5),p=Ye(d)*.624*u,v=De(d)*.624*u,y=ss(u,.365,.634),g=.043+r()*.014,f=.364-.199*u**2+.031*y,M=.134+r()*.071+.081*y,_=p*(1+u*.043),b=v*(1+u*.043),T=f+M,S=5,A=r()*Ln,E=.805+.188*r(),x=m=>[(.765+.166*y)*E+.115*m,.414+.119*E+.22*y*m,.065+.092*y*m];if(o(9,16,(m,w)=>{let R=w*Ln+A,D=Ye(S*(R-A)),L=ni(m,4),z=g*(.677+.171*m+.411*De(2.81*m)+L*y*(.681+.321*D)),U=f+m*M+L*D*.046*y;s(p*(1+.043*u*m)+Ye(R)*z,v*(1+.043*u*m)+De(R)*z,U,...x(m),m,w,c,1)}),y>.23){let m=(.035+.123*r())*y,w=.04*Ye(A),R=.04*De(A);a(L=>bt(_+w*L*L,b+R*L*L,T-.018+L*m),L=>.019-.009*L,L=>[.691+.24*L,.332+.22*L,.035],6,5,1,c);for(let L of[-1,1]){let z=F=>bt(_+w-.046*L*De(A)*F**1.55,b+R+.046*L*Ye(A)*F**1.55,T-.018+m+.066*De(F*1.983));a(z,F=>.012+.004*De(cn*F),F=>[1,.742+.061*F,.108+.046*F],6,4,1,c);let U=z(1);l(U.x,U.y,U.z,.012,.013,.018,[1,.832,.272],1,1,3,5)}}else l(_,b,T,.86*g,.86*g,.039,[.826+.124*r(),.587+.13*r(),.092],1,c,6,7);for(let m=0;m<6;m++){let w=r()*6.28,R=r()*.083;l(_+R*Ye(w),b+R*De(w),T+.019*r(),.007,.008,.011,[.998,.707+.22*r(),.245],1,c,3,4)}}return n.finish()}function r1(i,e,t=1,n=!0){let r=Ic(),s=tl(i),a=(l,h)=>[.291+.137*l,.429+.052*l,.128+.011*l],o=l=>bt(t*(1.362*l+.34*De(l*4.72)),-e*l,-.244+.429*l-.181*De(l*4));if(r.vein(o,(l,h)=>(.061+.027*l)*(1+.037*Ye(h*12*Ln)),a,28,11,2,4),n&&e<13){let l=o(1);r.vein(h=>l.clone().add(bt(2.3*h+.58*De(h*6.28),-119*h,1.13*h)),h=>.089+.147*h,a,46,8,2,4)}for(let l=0;l<(n?4:2);l++){let h=(l&1?-1:1)*t,c=(n?.428:.349)+l*.143,u=o(c),d=1.53+s()*2,p=(s()-.5)*1.74,v=y=>u.clone().add(bt(h*3.43*y*Ye(p),d*De(y*1.57)+.155*y,3.25*y*De(p)));r.vein(v,y=>.038-.027*y,a,13,5,2,l);for(let y=0;y<8;y++){let g=y&1?1:-1,f=.167+y*.087,M=v(f),_=(1-.37*f)*(.55+.843*s()),b=(s()-.5)*.8,T=S=>M.clone().add(bt(h*(.56+b+S*.32)*S*_,(g*.466+.746+b)*S*_,.53*g*De(S)*_));if(r.vein(T,S=>.013+.022*ni(De(cn*S),.65)-.012*S,a,6,5,2,y),n)for(let S=0;S<4;S++){let A=T(.221+.129*S),E=S%2?1:-1,x=m=>A.clone().add(bt((h*.321+E*.253)*m,.358*m*(g+.556+.17*De(1.36*S)),E*m*.421));r.vein(x,m=>.013+.012*De(cn*m)-.011*m,a,4,3,2,S)}}}return r.finish()}function s1(i){let e=Ic(),t=tl(i);e.globule(0,.094,0,.334,.476,.321,[.666,.387,.456],3,6,21,27);for(let n=0;n<8;n++){let r=n*Ln/8,s=.761+t()*.183;e.grid(16,12,(a,o)=>{let l=r+(o-.5)*.924+.417*a,h=.283+.096*De(cn*a)-.128*ni(a,3),c=-.327+a*s-.097*(o-.5)**2*a;e.point(Ye(l)*h,c,De(l)*h,.614+.167*a,.378+.057*a,.416+.128*a,a,o,n,3)})}for(let n=0;n<9;n++){let r=Ln*n/9,s=.744+t()*.241;e.grid(27,14,(a,o)=>{let l=a*cn*.883,h=r+(o-.5)*(.965-.69*ni(a,3.3)),c=.125+.344*De(l)+.112*a-.049*o*o+.021*Ye(6.28*o),u=c*Ye(h),d=c*De(h);e.point(u,-.539+s*a,d,.301+.143*a,.406+.208*a,.11+.058*a,a,o,n,3)})}return e.vein(n=>bt(-.63*De(n*2.8),-.444-n*10,-.72*n),n=>.056+.016*n,n=>[.261,.381,.111],18,7,2,3),e.vein(n=>bt(-.63*De(2.8)+2.18*n+.55*De(5.2*n),-10.444-137*n,-.72-1.88*n),n=>.072+.168*n,n=>[.261,.381,.111],38,7,2,3),e.finish()}var Fu=`
uniform mat4 branch;
uniform float sec;
varying vec3 mark,N,P;
varying vec4 chartp;
attribute vec4 chart;
attribute vec3 tone;
void main(){
 vec3 p=position;
 if(chart.w<.1){
   float s=chart.y;
   float r=chart.x;
   p.z+=r*r*(.044*sin(3.8*sec+.8*chart.z)+.024*sin(sec*5.1+3.2*chart.z+2.11*s)+.014*sin(sec*6.2-4.2*s));
 }
 P=(branch*vec4(p,1.)).xyz;
 mark=tone;chartp=chart;
 N=mat3(branch)*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,a1=Fu.replace("P=(branch*vec4(p,1.)).xyz;","P=p;").replace("N=mat3(branch)*normal;","N=normal;"),o1=`varying vec3 mark,N,P;
varying vec4 chartp;
uniform float sec;
uniform mat4 sourcePV;
uniform sampler2D depthMap;
uniform vec3 source,eye,illumination;
uniform float solar,night,shadowing;
float randomP(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1013,.0908,.1076));q+=dot(q,q.yzx+33.42);
 return fract((q.x+q.y)*q.z);
}
float cell(vec2 p){
 vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
 return mix(mix(randomP(i),randomP(i+vec2(1.,0.)),a.x),mix(randomP(i+vec2(0.,1.)),randomP(i+1.),a.x),a.y);
}
float shade(vec3 n){
 #ifdef ENV
  return 0.;
 #else
  vec4 q=sourcePV*vec4(P+.002*n,1.);
  vec3 v=q.xyz*.5+.5;
  if(abs(v.x-.5)>.495||abs(v.y-.5)>.495)return .0;
  float fog=0.;
  for(int i=0;i<12;i++){
   float j=float(i),a=j*2.39996;
   vec2 off=.00118*sqrt(j+.13)*vec2(sin(a),cos(a));
   float t=texture2D(depthMap,v.xy+off).x;
   fog+=smoothstep(.00071,.00314,v.z-t);
  }
  return fog*.0833333;
 #endif
}
void main(){
 vec3 view=normalize(eye-P);
 vec3 n=normalize(N);
 n=dot(n,view)<0.?-n:n;
 float depth=shadowing>.5?shade(n):.08;
 float incident=dot(n,source),transmit=max(0.,-incident),lit=max(0.,incident);
 float gloss=max(0.,dot(n,normalize(view+source)));
 float sheen=pow(1.-max(0.,dot(n,view)),2.1);
 float t=chartp.x,s=chartp.y,f=chartp.z,kind=chartp.w;
 vec3 col;
 if(kind<.1){
   vec2 uv=vec2(t,s);
   float k=.521*cell(vec2(8.*s+f,2.6*t))+.348*cell(vec2(49.*s+f,5.3*t))+.131*cell(uv*34.);
   float streak=s+.006*sin(3.52*t+18.35*s+f)+.012*(k-.5)+.012*(mark.g-.5)*t;
   float large=cell(vec2(streak*24.+12.*f,t*1.8));
   float little=cell(vec2(streak*82.,t*9.8+13.*f));
   float fil=1.-smoothstep(.041,.146,abs(fract(streak*8.32+f*.395)-.5));
   float vein=1.-smoothstep(.03,.126,abs(fract(streak*16.72+f*.79)-.5));
   float line=(.36*fil+.26*vein)*(1.-smoothstep(.59,1.,t))+.291*(large-.5)+.134*(little-.5);
   float dots=cell(uv*vec2(239.,177.)+.018*f)-.5;
   float narrow=.655*cell(vec2(142.*streak+2.*f,8.3*t))+.345*cell(vec2(263.*streak,t*25.));
   float h=.717*cell(vec2(4.3*s+f,t*3.6))+.283*cell(vec2(12.*s,t*8.2));
   float v=t+.216*(k-.56)+.066*sin(s*14.4+f)+.041*sin(46.*s+.21*f)+.038*(little-.5);
   vec3 blush=mix(vec3(.867,.509,.579),vec3(.956,.692,.753),.18+.63*mark.y+.21*k);
   vec3 end=mix(vec3(.973,.743,.788),vec3(.997,.924,.913),.349+.482*mark.y);
   float root=smoothstep(.016,.273,v);
   vec3 petal=mix(vec3(.566,.195,.265),blush,root);
   petal=mix(petal,end,smoothstep(.271,.957,v+.14*h));
   petal=mix(petal,mix(vec3(.737,.567,.526),vec3(.964,.933,.871),root),step(.5,mark.z)*.961);
   if(mark.z>1.5)petal=mix(vec3(.511,.203,.342),vec3(.924,.491,.632),root);
   petal-=vec3(.04,.095,.081)*line;
   petal+=vec3(.044,.109,.086)*(narrow-.5)+vec3(.063,.144,.119)*(h-.5);
   petal-=vec3(.021,.056,.04)*smoothstep(.17,.7,1.-h)*sin(f*1.6+1.17);
   float broad=.924+.042*k+.043*large;
   float occlusion=.798+.197*smoothstep(.012,.283,t);
   vec3 light=vec3(.799,.791,.821)+vec3(.289,.252,.225)*lit+vec3(.285,.249,.214)*transmit;
   light+=vec3(.047,.052,.062)*n.y;
   light*=1.-vec3(.114,.133,.142)*depth;
   col=petal*light*broad*occlusion;
   col+=vec3(.093,.114,.106)*(pow(gloss,17.)+.46*sheen)*(1.-depth*.367)+.045*dots;
   col+=vec3(.043,.026,.021)*(1.-smoothstep(.0,.022,1.-t));
 }else if(kind<1.5){
   col=mark*(.779+.475*lit+.195*transmit+.082*n.y)*(1.-.317*depth);
   col+=vec3(.208,.174,.09)*pow(gloss,16.)+.017*cell(P.xy*365.);
 }else{
   float fiber=cell(vec2(s*31.,t*12.+f*.51))-.5;
   float ribs=sin(s*82.6+1.24*cos(t*17.+f))*.042;
   col=mark*(.696+.551*lit+.337*transmit+.186*fiber+ribs)*(1.-.3*depth);
   col+=vec3(.122,.131,.057)*transmit+.082*pow(gloss,23.)+.094*sheen+.015*cell(P.xz*64.);
 }
 // Compress the brightest folds while retaining colour and pink veins.
 float mx=max(col.r,max(col.g,col.b));
 if(mx>.853)col*=(.853+.146*(1.-exp(-6.82*(mx-.853))))/mx;
 float low=1.-smoothstep(.127,.711,solar);
 float gold=smoothstep(-.051,.168,solar)*low;
 col*=illumination*mix(vec3(1.),vec3(1.12,.97,.823),gold*(.28+.72*lit));
 col=mix(col,vec3(.307,.413,.566)*illumination,.063*smoothstep(130.,5300.,length(eye-P)));
 gl_FragColor=vec4(col,1.);
}
`,ii={x:-16912,z:8472,yaw:49.45*Math.PI/180,height:1.077};function Nu(i,e,t){let n=new Jn,r=bt(ii.x,t(ii.x,ii.z)+ii.height,ii.z);n.position.copy(r).multiplyScalar(.001),n.rotation.y=-ii.yaw,n.scale.setScalar(1e-5),n.layers.enable(1),n.name="\u96C5\u6C5F\u5CB8 \xB7 \u683C\u6851\u82B1",i.add(n),n.updateMatrixWorld();let s=n.quaternion.clone().invert(),a=n.quaternion.clone(),o=r.clone(),l=r.clone(),h=l1(i,t,ii),c=bt(),u=new Rt(768,768,{depthTexture:new pi(768,768,Pn),depthBuffer:!0,stencilBuffer:!1}),d=new $n(-69e-6,69e-6,69e-6,-69e-6,2e-5,386e-6);d.layers.set(3);let p=new dt,v=bt(),y=bt(),g=bt(1,1,1),f={sec:{value:0},source:{value:v},eye:{value:y},sourcePV:{value:p},depthMap:{value:u.depthTexture},illumination:{value:g},solar:{value:1},night:{value:0},shadowing:{value:0}},M=new it({uniforms:f,vertexShader:a1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:mt});function _(x){let m=new nt(x,new it({uniforms:{...f,branch:{value:new dt}},vertexShader:Fu,fragmentShader:o1,side:mt}));return m.layers.set(1),m.layers.enable(3),m.material.uniforms.branch.value=m.matrix,n.add(m),m}let b=_(i1(1326)),T=_(r1(166,12.3)),S=_(s1(239));function A(x,m){let w=.267*De(2.18*x+1.1)+.159*Ye(x*.667-1.47)+.068*De(4.17*x),R=.328*De(1.166*x+.63)+.091*Ye(x*1.715),D=-.807+.052*De(1.57*x)+.068*w,L=-.338+.107*De(1.38*x-.72);b.position.set(w+R,-.053*De(x*2.64)+.051*Ye(1.373*x),.177*w+.56*R),b.rotation.set(D,L,-.124+.076*w,"YXZ"),T.position.copy(b.position),S.position.set(-5.85+.267*De(2.11*x-.64)+.078*w+R,-.786,-3.925+.22*R),S.rotation.z=.372+.055*De(2.31*x-.61),o.copy(b.position).multiplyScalar(.01).applyQuaternion(a).add(r),l.copy(S.position).multiplyScalar(.01).applyQuaternion(a).add(r),f.sec.value=x,f.solar.value=m.sun.y,f.night.value=m.night,c.copy(m.light),v.copy(m.light).applyQuaternion(s).normalize();let z=(1-ss(m.sun.y,.067,.397))*(1-m.night);g.set(1-.69*m.night-.357*z,1-.596*m.night-.384*z,1-.442*m.night-.294*z)}function E(x){let m=x.position.distanceTo(n.position)*1e3;if(h(m,f.sec.value,f.solar.value,c,g),n.visible=m<88,!n.visible||(n.updateMatrixWorld(!0),y.copy(x.position).sub(n.position).multiplyScalar(1e5).applyQuaternion(s),f.shadowing.value=m<3.5?1:0,m>=3.5))return;d.position.copy(v).applyQuaternion(a).multiplyScalar(201e-6).add(n.position),d.lookAt(n.position),d.updateMatrixWorld(),p.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse).multiply(n.matrixWorld);let w=e.getRenderTarget(),R=i.overrideMaterial;i.overrideMaterial=M;try{e.setRenderTarget(u),e.clear(),e.render(i,d)}finally{i.overrideMaterial=R,e.setRenderTarget(w)}}return{root:n,anchor:r,centre:o,tip:l,animate:A,prepare:E}}function l1(i,e,t){let r=tl(258151),s=e(t.x,t.z),a=bt(t.x,s,t.z).multiplyScalar(.001),o=new Jn;o.position.copy(a),o.scale.setScalar(.001),o.name="\u96C5\u6C5F\u5CB8 \xB7 \u91CE\u8349\u4E0E\u82B1\u4E1B",i.add(o);let l={sec:{value:0},dir:{value:bt(1,.7,0)},atmo:{value:bt(1,1,1)},solar:{value:.55},heat:{value:0}},h=`attribute vec4 hue;
 attribute vec4 foot;
 attribute vec4 form;
 attribute vec3 variety;
 uniform float sec,solar,heat;
 uniform vec3 dir,atmo;
 varying vec3 colour;
 varying vec2 detail;
 void main(){
   float co=form.x,si=form.y;
   vec3 p=position;
   p.xz=mat2(co,si,-si,co)*p.xz;
   vec3 n=normal;
   n.xz=mat2(co,si,-si,co)*n.xz;
   float u=clamp(p.y*.97,0.,1.);
   float phase=dot(foot.xz,vec2(.622,-.323));
   float wind=.56*sin(1.77*sec+phase)+.29*cos(.728*sec+1.65*phase)+.15*sin(3.192*sec+5.67*co+si);
   vec2 flow=vec2(.042*wind,.023*wind+.009*sin(1.3*sec+.133*foot.z));
   #ifdef ASTER
     p.xz+=flow*u*u*.721;
   #else
     p.xz+=flow*u*u*(1.02+.68*form.z);
   #endif
   float farPhase=2.2*form.z;
   #ifdef ASTER
     float growth=1.-smoothstep(32.+farPhase,51.,heat);
   #else
     float growth=1.-smoothstep(15.+farPhase,32.,heat);
   #endif
   vec3 pt=foot.xyz+p*(foot.w*growth);
   float daylight=smoothstep(-.043,.248,solar);
   float amber=daylight*(1.-smoothstep(.139,.596,solar));
   float halfLight=dot(n,dir);
   float light=.59*abs(halfLight)+.41*max(0.,n.y*.51+.49);
   float crest=smoothstep(.014,1.04,u);
   float sky=clamp(.61+n.y*.39,0.,1.);
   float shadow=clamp(.931+.058*sin(.862*pt.x+1.3*pt.z)+.065*cos(.58*pt.z-pt.x*.89),.764,1.);
   vec3 tint=hue.rgb;
   float lane=.164*cos(3.6*pt.x+pt.z*.97)+.13*sin(1.339*pt.z-.603*pt.x);
   tint*=vec3(.865+.27*form.z,.943+.12*form.z,1.-form.z*.12);
   float sun=smoothstep(.14,.83,light+.132*lane);
   vec3 spectral=mix(vec3(.964,.974,1.026),vec3(1.05,1.013,.927),daylight);
   float flag=hue.a;
   float base=.51+.47*crest;
   float bleed=(.079+.237*daylight)*shadow*sun;
   float flux=(.71+.179*sky+bleed)*form.w*shadow;
   vec3 material=tint*base*flux;
   material+=vec3(.095,.092,.047)*clamp(-halfLight,0.,1.)*crest*daylight*form.z;
   #ifdef ASTER
     if(flag>1.5){
       material=hue.rgb*(.86+.243*light*daylight+.083*sky)*shadow;
     }else if(flag>.5){
       vec3 blush=variety*hue.rgb;
       material=blush*(.748+.221*light*daylight+.068*sky+.031*sun)*shadow;
       material+=vec3(.052,.047,.043)*pow(light,5.)*daylight;
     }
   #endif
   material*=mix(vec3(1.),vec3(1.121,.998,.837),amber*sun);
   colour=material*atmo*spectral;
   detail=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
 }`,c=`varying vec3 colour;varying vec2 detail;
 void main(){
    vec3 c=colour;
    #ifdef ASTER
      if(detail.y>.001){
        float ray=detail.x+.03*sin(detail.y*5.);
        c+=vec3(.018,.034,.026)*sin(25.*ray+.8*detail.y)*sin(3.14159*detail.y);
      }
    #else
      float grain=.971+.053*(1.-smoothstep(.0,.41,abs(detail.x-.47)));
      c*=grain;
    #endif
    gl_FragColor=vec4(c,1.);
 }`;function u(){let d=[],p=[],v=[],y=[];function g(A,E,x,m,w=0,R=0,D=0,L=1){return d.push(A,E,x),p.push((m>>16)/255*L,(m>>8&255)/255*L,(m&255)/255*L,w),v.push(R,D),d.length/3-1}function f(A,E,x,m=0,w=1,R=1){let D=d.length/3;for(let L=0;L<=A;L++){let z=L/A;for(let U=0;U<=R;U++){let F=U/R,N=E(z,2*F-1),Y=x(z,F),$=g(...N,Y[0],m,F,z,Y[1]??1);U>0&&L>0&&y.push($-R-2,$-R-1,$-1,$-1,$-R-1,$)}}}function M(A,E,x,m,w=0){let R=x*Ye(w),D=x*De(w),L=g(A.x-R,A.y,A.z-D,m);g(A.x+R,A.y,A.z+D,m),g(E.x+R*.57,E.y,E.z+D*.57,m),g(E.x-R*.57,E.y,E.z-D*.57,m),y.push(L,L+1,L+2,L,L+2,L+3)}function _(A,E){let x=A*2.399963+.45*r(),m=Ye(x),w=De(x),R=.036+.092*r(),D=.493+r()*.554,L=.091+.577*r(),z=(.0086+.0105*r())*(E?.69:1),U=.596+.538*r(),F=.25*(r()-.5),N=r(),Y=N>.934,$=Y?15255175:N>.813?13815167:N>.505?10403158:11976806,ie=Y?12296281:N>.813?10069587:N>.505?6390585:8098624;f(E?5:3,(Q,me)=>{let K=R+L*(Q*.261+Q*Q*.739),j=me*z*(.017+.98*(1-Math.pow(Q,2.2))),oe=Q*D-.026-L*.433*Q*Q*Q*U;return[m*K+w*(F*Q*Q+j),oe+.47*j,w*K-m*(F*Q*Q+j)]},(Q,me)=>[Q>.78?$:Q<.1?4940332:ie,.916+.115*me])}function b(){let A=.14+.26*r(),E=x=>bt(A*x*x,x,0);f(7,(x,m)=>[A*x*x+m*.0029,x,0],x=>[x<.4?7438395:11646553]);for(let x=0;x<17;x++){let m=.75+.226*r(),w=x*2.4,R=.013+.063*(1-m)*4,D=E(m),L=D.clone().add(bt(.019+R*Ye(w),.025+.064*r(),R*De(w)));M(D,L,.0017,12105573,w);let z=L.clone().add(bt(.014,.016+.017*r(),.012*Ye(w)));M(L,z,.0052,r()<.5?14339204:12759918,w)}}function T(){let A=.79+.12*r(),E=.114*(r()-.5),x=.129*(r()-.5),m=U=>bt(E*U*U,A*U,x*U*U);for(let U=0;U<3;U++){let F=U*cn/3;f(6,(N,Y)=>{let $=m(N),ie=Y*(.003-.0016*N);return[$.x+ie*Ye(F),$.y,$.z+ie*De(F)]},N=>[7443515])}for(let U=0;U<5;U++){let F=.21+.117*U,N=m(F),Y=U*2.399,$=Ye(Y),ie=De(Y),Q=.14-.06*F,me=bt($*Q,.074+.039*r(),ie*Q);M(N,N.clone().add(me),.0021,7705150,Y+1.7);for(let K=0;K<10;K++){let j=.14+.082*K,oe=N.clone().addScaledVector(me,j),H=Y+(K%2?1:-1)*.813,ee=oe.clone().add(bt(.047*Ye(H),.043,.047*De(H)));M(oe,ee,.0027,K%2?7441464:9281862,H+cn*.5);let ge=oe.clone().lerp(ee,.64);M(ge,ge.clone().add(bt(.02*$,.022,.02*ie)),.0017,8100149,Y)}}let w=.44+.93*r(),R=.081+.49*r(),D=new An(-w,R,.3*r()),L=(U,F,N)=>bt(U,F,N).applyEuler(D).add(m(1)).toArray(),z=.036+.009*r();for(let U=0;U<8;U++){let F=U*cn/4+.03*r(),N=Ye(F),Y=De(F),$=z*(.976+.104*r()),ie=(r()-.41)*.011;f(5,(Q,me)=>{let K=.004+Q*$-.004*Q**5*Math.pow(me,4)+.0011*Q**4*Ye(me*8.14),j=me*$*.338*(.15+.86*De(Q*1.91));return L(K*N-j*Y,K*Y+j*N,-.002+.009*Q-.008*Q*Q+ie*Q*Q+.0024*me*me*Q)},(Q,me)=>[Q<.3?13935259:Q<.7?16246251:16775935,.895+.124*Q+.037*De(13*me+1.9*Q)],1,1,4)}f(4,(U,F)=>{let N=F*cn,Y=.0088*De(cn*U),$=.001+.005*Ye(cn*U);return L(Ye(N)*Y,De(N)*Y,$)},(U,F)=>[U<.3?16763961:14586650],2,1,10)}function S(A,E,x,m){let w=new Pt;w.setAttribute("position",new We(d,3)),w.setAttribute("hue",new We(p,4)),w.setAttribute("uv",new We(v,2)),w.setIndex(y),w.computeVertexNormals();for(let[D,L,z]of[["foot",E,4],["form",x,4],["variety",m,3]])w.setAttribute(D,new Ot(new Float32Array(L),z));w.instanceCount=E.length/4,w.boundingSphere=new Ut(bt(0,0,0),14);let R=new nt(w,new it({uniforms:l,vertexShader:h,fragmentShader:c,side:mt,defines:A?{ASTER:1}:{}}));R.layers.set(1),o.add(R)}return{blade:_,plume:b,cosmos:T,cast:S}}for(let d=0;d<7;d++){let p=d<3,v=d===2,y=!p,g=u();if(p){for(let b=0;b<(v?3:8);b++)g.blade(b,v);v&&g.plume()}else g.cosmos();let f=[],M=[],_=[];for(let b=0;b<(p?v?822:7350:69);b++){let T=r()*Ln,S=(p?11.6:6.95)*Math.pow(r(),.657),A=Ye(T)*S,E=De(T)*S,x=.31*De(1.34*A+.533*E)+.25*Ye(.56*A-1.56*E)+.18*Ye(2.823*A+2.11*E),m=ss(x,-.62,.575),w=r()*Ln;if(r()>.985-.26*m-.75*ss(S,p?7.4:5.3,p?11.61:6.97)||y&&(S<.54||Math.abs(A*Ye(t.yaw)+E*De(t.yaw))<.25&&S<2.63))continue;let R=e(t.x+A,t.z+E)-s,D=(p?v?.465+.43*r():.258+.385*r()**1.51:.765+.438*r())*(.91+.196*m);f.push(A,R-.012,E,D),M.push(Ye(w),De(w),.39*r()+.61*m,.912+.145*r());let L=r(),z=y?L<.21?13527428:L<.505?15775166:L<.73?15242923:L<.795?12807308:16773089:16773089;_.push((z>>16)/255,(z>>8&255)/255,(z&255)/255)}g.cast(y,f,M,_)}return(d,p,v,y,g)=>{if(o.visible=d<52,!!o.visible){l.heat.value=d,l.sec.value=p,l.dir.value.copy(y),l.atmo.value.copy(g),l.solar.value=v;for(let f=0;f<3;f++)o.children[f].visible=d<32}}}var ku=Math.PI/180,nl=29.63*ku,zu=11.5*ku,{sin:fr,cos:ur}=Math,Ks=qe.smoothstep,Lc=i=>(i%24+24)%24;function c1(i){return Lc(i+1.04*fr(i*Math.PI/6))}function Bu(i){let e=0,t=24;for(let n=0;n<26;n++){let r=(e+t)/2;r+1.04*fr(r*Math.PI/6)<i?e=r:t=r}return(e+t)*.5}function il(){let i=new G,e=new G,t=new G,n={hour:15.2,rate:1,run:!0,sun:i,moon:e,light:t,day:1,night:0,twilight:0,angle:0},r=60,s=Bu(n.hour);function a(l,h,c){return l.set(-ur(c)*fr(h),fr(nl)*fr(c)+ur(nl)*ur(c)*ur(h),fr(nl)*ur(c)*ur(h)-ur(nl)*fr(c))}function o(){let l=n.hour,h=(l-12)*Math.PI/12;return a(i,h,zu),a(e,h+Math.PI+.19,-zu+.045),n.day=Ks(i.y,.048,.57),n.night=1-Ks(i.y,-.234,.046),n.twilight=Ks(i.y,-.239,-.038)*(1-Ks(i.y,.012,.3)),n.angle=h,t.copy(i.y<-.085?e:i),n}return n.seek=l=>(n.hour=Lc(l),s=Bu(n.hour),o()),n.advance=l=>(n.run&&l>0&&(s=Lc(s+l*24/r*n.rate),n.hour=c1(s),o()),n),o()}var Ou=i=>String(i).padStart(2,"0"),rl=i=>Ou(Math.floor(i))+":"+Ou(Math.floor(i*60)%60);function Vu(i){let e=i.sun.y,t=i.hour<12;return e<-.224?"\u661F\u591C":e<-.047?t?"\u7834\u6653":"\u66AE\u84DD":e<.057?t?"\u65E5\u51FA":"\u65E5\u843D":e<.35?t?"\u6668\u66E6":"\u91D1\u8272\u65F6\u5206":"\u767D\u663C"}function Gu(){return{starAngle:{value:0},orb:{value:new G},luna:{value:new G},dark:{value:0},dusk:{value:0},keyLight:{value:new G},floraLight:{value:new G(1,1,1)}}}function Hu(i,e){i.orb.value.copy(e.sun),i.luna.value.copy(e.moon),i.keyLight.value.copy(e.light),i.dark.value=e.night,i.dusk.value=e.twilight,i.starAngle.value=e.angle;let t=1-.115*e.twilight,n=e.night,r=(1-Ks(e.sun.y,.074,.362))*(1-n);i.floraLight.value.set(t*(1-.695*n-.468*r),t*(1-.59*n-.371*r),t*(1-.417*n-.244*r))}var h1=`
uniform vec3 orb,luna,keyLight,floraLight;
uniform float dark,dusk,starAngle;
vec3 sun(){return keyLight;}
vec3 horizon(vec3 d){
 float solar=clamp(dot(d,orb),0.,1.);
 float below=smoothstep(.0,.174,-d.y);
 float ray=pow(solar,2.3);
 float altitude=smoothstep(3.05,7.6,cameraPosition.y);
 vec3 bright=mix(vec3(.825,.882,.931),vec3(.72,.826,.935),altitude);
 vec3 warm=mix(vec3(.808,.726,.729),vec3(.996,.699,.455),ray);
 vec3 gray=mix(vec3(.51,.617,.775),vec3(.84,.486,.302),ray);
 vec3 edge=mix(mix(warm,bright,daytime),mix(gray,vec3(.48,.644,.816),daytime),below);
 edge+=pow(solar,7.)*vec3(.073,.111,.090);
 vec3 moonlight=vec3(.080,.15,.272)+pow(max(0.,dot(d,luna)),6.)*vec3(.088,.143,.192);
 moonlight+=vec3(.54,.20,.095)*dusk*(.22+.91*ray);
 return mix(edge,moonlight,dark);
}
`,Dc=`
uniform sampler2D atlas;
uniform float daytime,clock,snowLight;
varying vec3 P;
`+h1+`
vec3 fog(vec3 c,vec3 pos){
 vec3 delta=pos-cameraPosition;
 float l=length(delta);
 float meanHeight=(pos.y+cameraPosition.y)*.5;
 float t=max(0.,l-.297)*(.0095+.045*exp(-.483*max(0.,meanHeight-2.96)));
 t*=.91+.175*max(.0,dot(normalize(delta),orb));
 float nearValley=1.-smoothstep(3.19,4.67,meanHeight);
 float mist=nearValley*(1.-exp(-.37*max(.0,l-.163)));
 t+=mist*(.284+.085*dusk);
 t+=.124*(1.-smoothstep(3.19,4.42,cameraPosition.y))*smoothstep(.249,3.734,l)*(1.-dark);
 vec3 haze=mix(mix(vec3(.316,.46,.647),vec3(.083,.151,.267),dark),horizon(normalize(delta)),smoothstep(8.,42.,l));
 haze=mix(haze,vec3(.591,.743,.898),.463*nearValley*(1.-dark)*(.76+.24*daytime));
 return mix(c,haze,1.-exp(-t)*(1.-smoothstep(19.,34.,l)));
}
float noise(vec2 p){return texture2D(atlas,p).x;}
`,Wu=Dc+`
vec3 axisRotate(vec3 p,vec3 ax,float a){return p*cos(a)+cross(ax,p)*sin(a)+ax*dot(ax,p)*(1.-cos(a));}
vec3 galaxy(vec3 d){
 vec3 sky=axisRotate(d,vec3(0.,.4944,-.8692),-starAngle);
 vec3 n=normalize(vec3(-.44,.705,.56));
 float w=dot(sky,n);
 vec2 p=vec2(dot(sky,vec3(.78,.625,-.19)),w);
 vec3 f=texture2D(atlas,p*.86).rgb;
 vec3 g=texture2D(atlas,p*2.35+.13*f.gb).rgb;
 vec3 h=texture2D(atlas,p*7.5+.145*g.rg).rgb;
 float t=w+.174*(g.b-.51)+.109*(f.g-.48);
 float glow=exp(-15.*abs(t))*.64+.41*exp(-5.*abs(w));
 float dust=clamp(.4+(.6-g.r)*1.16+.81*(h.g-.53),0.,1.);
 return glow*(.112+.158*f.b)*mix(vec3(.334,.442,.875),vec3(1.,.79,.743),g.g)*dust;
}
void main(){
 vec3 d=normalize(P-cameraPosition);
 float y=max(0.,d.y);
 float glow=max(0.,dot(d,orb)),moon=max(0.,dot(d,luna));
 float sunAbove=smoothstep(-.043,.008,orb.y);
 float moonAbove=smoothstep(-.03,.11,luna.y);
 float alt=smoothstep(2.9,7.55,cameraPosition.y);
 float purity=mix(2.78,5.82,alt);
 float line=exp(-purity*y);
 vec3 zen=mix(vec3(.028,.078,.195),mix(vec3(.031,.243,.48),vec3(.019,.071,.235),alt),daytime);
 vec3 blue=mix(vec3(.229,.372,.57),mix(vec3(.376,.694,.919),vec3(.246,.477,.756),alt),daytime);
 vec3 high=mix(zen,blue,exp(-y*1.84));
 high=mix(high,mix(vec3(.009,.018,.052),vec3(.063,.128,.24),exp(-y*5.8)),dark);
 vec3 col=mix(high,horizon(d),line*line);
 // The anti-solar twilight arch lies below the snow ridges before sunset.
 float belt=exp(-pow(abs((d.y-.046+.14*orb.y)/.071),2.));
 col+=dusk*vec3(.134,.041,.025)*belt*(1.-dark)*(.66+.27*glow);
 col+=(1.-dark)*(pow(glow,9.)*vec3(.104,.099,.066)+pow(glow,53.)*vec3(.179,.143,.069)+pow(glow,370.)*vec3(.17,.139,.105));
 float br=max(0.,max(max(col.r,col.g),col.b)-.858);
 col*=1.-.53*br;
 if(dark>.001){
   col+=galaxy(d)*dark*smoothstep(.02,.31,d.y);
   col+=moonAbove*dark*vec3(.252,.319,.423)*(.44*pow(moon,18.)+.65*pow(moon,312.)+.54*pow(moon,1190.));
 }
 vec2 farUV=d.xz*.86+vec2(clock*.00016,0.);
 float stream=noise(farUV+vec2(d.y*.51,d.y*3.38))*.72+noise(farUV*1.9+vec2(0.,d.y*11.1))*.28;
 float highCloud=smoothstep(.45,.87,stream)*smoothstep(-.19,-.057,d.y)*(1.-smoothstep(.01,.18,d.y));
 vec3 wisps=mix(mix(vec3(.987,.837,.755),vec3(.961,.978,.992),daytime),vec3(.97,.547,.321),dusk);
 wisps=mix(wisps,vec3(.193,.256,.389)+vec3(.28,.18,.142)*dusk,dark);
 col=mix(col,wisps,highCloud*(.29-.14*dark));
 vec2 uv=d.xz/(y+.055)*vec2(.059,.128)+clock*.00014;
 float n=noise(uv)*.64+.36*texture2D(atlas,uv*1.9).y;
 float cirrus=smoothstep(.527,.848,n+noise(uv*.36)*.101)*smoothstep(.02,.18,y);
 col=mix(col,wisps,cirrus*(.192-.127*dark)*(1.-.56*alt));
 vec3 solar=mix(vec3(1.,.982,.867),vec3(1.,.774,.393),dusk);
 col=mix(col,solar,.77*pow(glow,1288.)*sunAbove);
 vec3 solarDisk=mix(vec3(1.,.995,.93),vec3(1.,.933,.72),dusk);
 col=mix(col,solarDisk,.423*pow(glow,4870.)*sunAbove);
 col=mix(col,solarDisk,smoothstep(.999978,.999991,glow)*sunAbove);
 if(moon>.99943&&orb.y<.085){
   vec3 x=normalize(cross(luna,vec3(0.,1.,0.))),z=cross(luna,x);
   vec2 st=vec2(dot(d,x),dot(d,z))*82.;
   float a=length(st);
   float rim=1.-smoothstep(.969,1.025,a);
   float maria=.34*noise(st*.36)+.42*noise(st*.152)+.24*noise(st*1.7);
   vec3 plate=mix(vec3(.622,.717,.813),vec3(1.,.978,.898),smoothstep(.229,.654,maria));
   plate*=.91+.09*sqrt(max(0.,1.-a*a));
   float reflected=1.-smoothstep(-.018,.084,orb.y);
   col=mix(col,plate,rim*moonAbove*(.73*reflected+.27*dark));
 }
 gl_FragColor=vec4(col,1.);
}`;function Xu(i,e){let t=10517,n=()=>(t=t*16807%2147483647,t/2147483647),r=new Ft,s=[],a=[];for(let l=0;l<22600;l++){let h=n()*2-1,c=n()*Math.PI*2,u=Math.sqrt(1-h*h)*Math.cos(c),d=Math.sqrt(1-h*h)*Math.sin(c);if(l>13900&&Math.abs(-.44*u+.705*h+.56*d)>n()*.46)continue;let p=Math.pow(n(),5.2);s.push(u,h,d),a.push(.13+p*.87,n(),n()*Math.PI*2)}r.setAttribute("position",new We(s,3)),r.setAttribute("info",new We(a,3));let o=new Us(r,new it({transparent:!0,depthWrite:!1,blending:Oi,uniforms:e,vertexShader:`
   attribute vec3 info;
   uniform float starAngle,dark,clock;
   uniform vec3 luna;
   varying vec3 glow;
   void main(){
    vec3 ax=vec3(0.,.4944,-.8692);
    vec3 d=position*cos(starAngle)+cross(ax,position)*sin(starAngle)+ax*dot(ax,position)*(1.-cos(starAngle));
    float mag=info.x;
    vec3 tint=mix(vec3(.565,.767,1.),vec3(1.,.838,.651),info.y);
    float brightness=dark*dark*smoothstep(.005,.201,d.y)*(1.-smoothstep(.978,.99961,dot(d,luna)));
    glow=tint*brightness*(.29+.915*mag)*(.921+.073*sin(clock*(.95+info.x)+info.z));
    gl_PointSize=(1.66+mag*2.765);
    gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+76.*d,1.);
   }`,fragmentShader:`varying vec3 glow;void main(){
   vec2 q=gl_PointCoord-.5;float f=exp(-dot(q,q)*18.5);gl_FragColor=vec4(glow,f);
  }`}));return o.frustumCulled=!1,o.renderOrder=0,i.add(o),o}var Yt=i=>document.getElementById(i),{clamp:xi,lerp:Dn,smoothstep:yn}=qe,{sin:sl,cos:Js,max:as,min:$s,exp:dr,log:_n,abs:u1,atan2:qu,PI:__}=Math,os=G;function Yu({cam:i,model:e,time:t,ground:n,cloud:r,onEnter:s,onLeave:a,photo:o}){let l=Yt("lensPanel"),h=Yt("lensDrag"),c=new Map,u=.35,d=51,p={yaw:0,pitch:0,focus:1,logd:_n(u)},v={...p},y=!1,g=!1,f=!1,M=null,_="",b="",T=1,S=new os,A=new os,E=new os,x=new os,m=new os,w=Math.PI/180,R=new os,D=new Vn,L=null,z=!1;addEventListener("keyup",H=>{H.code==="KeyW"&&(z=!1)}),addEventListener("blur",()=>{z=!1});function U(){let H=p.focus,ee=dr(p.logd);for(let[ge,fe]of[["atRay",ee<.82&&H===1],["atTip",ee<.82&&H===0],["atBed",ee>=.82&&ee<6],["atBank",ee>=6],["lensPause",f]])Yt(ge).setAttribute("aria-pressed",String(fe));Yt("lensPause").setAttribute("aria-label",f?"\u7EE7\u7EED\u65F6\u5149\u6D41\u8F6C":"\u5B9A\u683C\u8FD9\u4E00\u523B"),Yt("lensPause").innerHTML=f?'<svg viewBox="0 0 24 24"><path d="M6 4L20 12L6 20Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5V19M16 5V19" stroke-width="3"/></svg>',l.classList.toggle("bare",g)}function F(H,ee){M={from:v.logd,to:H,duration:ee,t:0},p.logd=H,U()}function N(H){_||(p.focus=H,dr(p.logd)>.7?F(_n(u),1.86):p.logd!==_n(u)&&F(_n(u),.53),U())}function Y(){p.yaw=p.pitch=0,N(1)}function $(){if(y)return;s(),T=i.zoom,y=!0,g=!1,f=!1,_="",c.clear(),l.hidden=!1,document.body.classList.add("botany"),l.focus({preventScroll:!0}),Object.assign(p,{yaw:0,pitch:0,focus:1,logd:_n(u)}),z=!1,R.copy(i.position).multiplyScalar(1e3),D.copy(i.quaternion);let H=m.copy(R).sub(e.anchor),ee=qu(-H.x,H.z)-ii.yaw,ge=qu(sl(ee),Js(ee)),fe=H.length(),Pe=H.normalize().dot(i.getWorldDirection(x))<-.36,Te=fe<335&&fe>.528&&u1(ge)<1.22&&Pe;L=Te?{t:0,arc:ge,span:xi(.68+fe*.0032,.72,1.55),near:i.near}:null,Object.assign(v,p,{logd:_n(Te?fe:d)}),F(p.logd,Te?xi(1.31+1.264*_n(fe+1)/2.64,1.38,4.04):3.19)}function ie(H="back"){y&&(y=!1,c.clear(),M=null,L=null,_="",l.hidden=!0,document.body.classList.remove("botany"),r.focus=r.aperture=0,H==="back"&&(i.zoom=T),a(H,z))}function Q(H){if(_)return;_=H,c.clear(),l.classList.add("bare");let ee=H==="hover"?3.28:as(8.4,dr(v.logd));F(_n(ee),ee>20?.58:H==="hover"?1.22:1.45),l.classList.add("bare")}function me(H){let ee=0;if(M){let W=M;W.t=$s(W.duration,W.t+H),ee=yn(W.t,0,W.duration),v.logd=Dn(W.from,W.to,ee),W.t===W.duration&&(M=null)}else v.logd=Dn(v.logd,p.logd,1-dr(-10.5*H));for(let W of["pitch","yaw","focus"])v[W]=Dn(v[W],p[W],1-dr(-H*(W==="focus"?5.11:11.95)));let ge=dr(v.logd),fe=1-yn(ge,.38,1.38),Pe=v.focus;L&&(L.t+=H);let Te=L?1-yn(L.t,0,L.span):0,Le=ii.yaw+v.yaw+(L?L.arc*Te:0),O=(.0141*fe*Pe+.072*yn(ge,.45,1.08)*(1-yn(ge,1.15,2.65)))*yn(i.aspect,.77,1.54)*$s(1,ge/.34),Ke=Dn(.067,-.043,yn(ge,.42,1.21))+.139*yn(ge,2.19,16.7)+.039*yn(ge,22.1,50),Oe=xi(Ke+v.pitch,Math.max(-.35,-.474/ge),1.07),xe=xi(1.166/i.aspect,1,2.88),te=Dn(19.87+3.18*yn(ge,3.71,27.1),8.625,fe)*w,de=Math.tan(te)*Dn(1,xe,.256+.744*fe),pe=E.set(-sl(Le)*Js(Oe),sl(Oe),Js(Le)*Js(Oe));if(A.copy(e.tip).lerp(e.centre,Pe),A.lerp(e.anchor,yn(ge,.64,2.37)),A.x-=Js(Le)*O,A.z-=sl(Le)*O,A.y+=.0017*fe+$s(3.5,ge*.071)*yn(ge,.5,1.56),S.copy(A).addScaledVector(pe,ge),S.y=as(S.y,n(S.x,S.z)+.594),_){let W=yn(ee,.036,1);S.y=Dn(S.y,as(S.y,n(S.x,S.z)+(_==="launch"?9.4:1.99)),W);let V=as(ge,2);A.y=Dn(A.y,S.y+(_==="launch"?.065:-.126)*V,W),de=Dn(de,Math.tan(i.fov*w*.5),W)}L&&(S.lerp(R,Te),S.y=as(S.y,n(S.x,S.z)+.879)),i.position.copy(S).multiplyScalar(.001),i.rotation.order="YXZ",i.lookAt(m.copy(A).multiplyScalar(.001)),i.near=xi(ge*473e-6,54e-6,22e-5),i.zoom=Math.tan(i.fov*w*.5)/de,L&&(i.quaternion.slerp(D,Te),i.zoom=Dn(i.zoom,T,Te),i.near=Dn(i.near,L.near,Te),Te<1e-4&&(L=null)),i.updateProjectionMatrix(),i.updateMatrixWorld(),x.copy(A).sub(S).normalize();let P=m.copy(e.centre).sub(S).dot(x),C=m.copy(e.tip).sub(S).dot(x);r.focus=Dn(C-.0026,P-.00384,Pe),r.aperture=.038*fe*fe*$s(1.32,.35/ge)/Math.sqrt(xe);let k=rl(t.hour);return b!==k&&(Yt("lensSky").textContent="\u96C5\u6C5F\u6CB3\u7554\u3000\xB7\u3000"+k,b=k),_&&!M?(ie(_),!1):!0}Yt("blossom").onclick=$,Yt("lensBack").onclick=()=>ie(),Yt("atRay").onclick=()=>N(1),Yt("atTip").onclick=()=>N(0),Yt("atBank").onclick=()=>{p.pitch=0,p.yaw=0,F(_n(d),1.94)},Yt("atBed").onclick=()=>{p.pitch=0,p.yaw=0,F(_n(1.14),1.23)},Yt("lensLaunch").onclick=()=>Q("launch"),Yt("lensPause").onclick=()=>{f=!f,U()},Yt("rayShot").onclick=o,Yt("lensReset").onclick=Y,Yt("lensQuiet").onclick=()=>{g=!g,U()};let K=()=>{let[H,ee]=c.values();return Math.hypot(H.x-ee.x,H.y-ee.y)};function j(H){_||(M&&(M=null,p.logd=v.logd),p.logd=xi(p.logd-_n(H),_n(.179),_n(95)),U())}h.onwheel=H=>{H.preventDefault(),j(dr(-xi(H.deltaY*(H.deltaMode===1?.097:H.ctrlKey?.016:.00356),-.71,.71)))},h.oncontextmenu=H=>H.preventDefault(),h.onpointerdown=H=>{if(!(c.size>=2||H.button||_)&&(c.set(H.pointerId,{x:H.clientX,y:H.clientY,moved:0}),h.setPointerCapture(H.pointerId),c.size===2))for(let ee of c.values())ee.moved=6},h.onpointermove=H=>{if(!c.has(H.pointerId))return;let ee=c.get(H.pointerId),ge=H.clientX-ee.x,fe=H.clientY-ee.y,Pe=c.size===2?K():0;if(ee.x=H.clientX,ee.y=H.clientY,ee.moved+=Math.hypot(ge,fe),c.size===2){Pe>9&&j(K()/Pe);return}let Te=2.66/as(330,$s(innerWidth,innerHeight));p.yaw-=ge*Te,p.pitch=xi(p.pitch+fe*Te,-.31,.73)},h.onpointerup=H=>{let ee=c.get(H.pointerId);c.delete(H.pointerId),ee&&ee.moved<5&&(g?(g=!1,U()):N(1-p.focus))},h.onpointercancel=H=>c.delete(H.pointerId);function oe(H){if((H.ctrlKey||H.metaKey||H.altKey)&&H.code!=="Escape")return!1;let ee=H.code;return ee==="KeyL"?(H.repeat||(y?ie:$)(),H.preventDefault(),!0):y?ee==="KeyB"||/^Digit[1-9]$/.test(ee)?(H.repeat||ie(),!1):["KeyJ","KeyM","KeyF","KeyT","KeyN"].includes(ee)||ee==="Tab"||H.target instanceof HTMLButtonElement&&ee==="Enter"?!1:(H.preventDefault(),H.repeat&&!ee.startsWith("Arrow")||(ee==="Escape"?g?(g=!1,U()):ie():ee==="KeyS"?Q("launch"):ee==="KeyW"?(z=!0,Q("hover")):ee==="KeyI"||ee==="KeyH"?Yt("lensQuiet").click():ee==="KeyX"||ee==="KeyR"?Y():ee==="KeyP"?Yt("lensPause").click():ee==="KeyK"?o():ee==="Space"?N(1-p.focus):ee==="Equal"||ee==="NumpadAdd"?j(1.37):ee==="Minus"||ee==="NumpadSubtract"?j(.729):ee==="ArrowLeft"||ee==="ArrowRight"?p.yaw+=ee==="ArrowLeft"?-.11:.11:(ee==="ArrowUp"||ee==="ArrowDown")&&(p.pitch=xi(p.pitch+(ee==="ArrowUp"?.061:-.061),-.29,.63))),!0):!1}return{get active(){return y},get freeze(){return f},key:oe,open:$,render:me,close:ie}}var bn=Uint8Array,ls=Uint16Array,f1=Int32Array,Zu=new bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ku=new bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),d1=new bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ju=function(i,e){for(var t=new ls(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new f1(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},$u=Ju(Zu,2),ju=$u.b,p1=$u.r;ju[28]=258,p1[258]=28;var Qu=Ju(Ku,0),m1=Qu.b,M_=Qu.r,Nc=new ls(32768);for(pt=0;pt<32768;++pt)yi=(pt&43690)>>1|(pt&21845)<<1,yi=(yi&52428)>>2|(yi&13107)<<2,yi=(yi&61680)>>4|(yi&3855)<<4,Nc[pt]=((yi&65280)>>8|(yi&255)<<8)>>1;var yi,pt,js=(function(i,e,t){for(var n=i.length,r=0,s=new ls(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new ls(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ls(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var h=r<<4|i[r],c=e-i[r],u=a[i[r]-1]++<<c,d=u|(1<<c)-1;u<=d;++u)o[Nc[u]>>l]=h}else for(o=new ls(n),r=0;r<n;++r)i[r]&&(o[r]=Nc[a[i[r]-1]++]>>15-i[r]);return o}),Qs=new bn(288);for(pt=0;pt<144;++pt)Qs[pt]=8;var pt;for(pt=144;pt<256;++pt)Qs[pt]=9;var pt;for(pt=256;pt<280;++pt)Qs[pt]=7;var pt;for(pt=280;pt<288;++pt)Qs[pt]=8;var pt,ef=new bn(32);for(pt=0;pt<32;++pt)ef[pt]=5;var pt;var g1=js(Qs,9,1);var v1=js(ef,5,1),Uc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Gn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Fc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},x1=function(i){return(i+7)/8|0},y1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new bn(i.subarray(e,t))};var _1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Hn=function(i,e,t){var n=new Error(e||_1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Hn),!t)throw n;return n},b1=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new bn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new bn(r*3));var h=function(Pe){var Te=t.length;if(Pe>Te){var Le=new bn(Math.max(Te*2,Pe));Le.set(t),t=Le}},c=e.f||0,u=e.p||0,d=e.b||0,p=e.l,v=e.d,y=e.m,g=e.n,f=r*8;do{if(!p){c=Gn(i,u,1);var M=Gn(i,u+1,3);if(u+=3,M)if(M==1)p=g1,v=v1,y=9,g=5;else if(M==2){var S=Gn(i,u,31)+257,A=Gn(i,u+10,15)+4,E=S+Gn(i,u+5,31)+1;u+=14;for(var x=new bn(E),m=new bn(19),w=0;w<A;++w)m[d1[w]]=Gn(i,u+w*3,7);u+=A*3;for(var R=Uc(m),D=(1<<R)-1,L=js(m,R,1),w=0;w<E;){var z=L[Gn(i,u,D)];u+=z&15;var _=z>>4;if(_<16)x[w++]=_;else{var U=0,F=0;for(_==16?(F=3+Gn(i,u,3),u+=2,U=x[w-1]):_==17?(F=3+Gn(i,u,7),u+=3):_==18&&(F=11+Gn(i,u,127),u+=7);F--;)x[w++]=U}}var N=x.subarray(0,S),Y=x.subarray(S);y=Uc(N),g=Uc(Y),p=js(N,y,1),v=js(Y,g,1)}else Hn(1);else{var _=x1(u)+4,b=i[_-4]|i[_-3]<<8,T=_+b;if(T>r){l&&Hn(0);break}o&&h(d+b),t.set(i.subarray(_,T),d),e.b=d+=b,e.p=u=T*8,e.f=c;continue}if(u>f){l&&Hn(0);break}}o&&h(d+131072);for(var $=(1<<y)-1,ie=(1<<g)-1,Q=u;;Q=u){var U=p[Fc(i,u)&$],me=U>>4;if(u+=U&15,u>f){l&&Hn(0);break}if(U||Hn(2),me<256)t[d++]=me;else if(me==256){Q=u,p=null;break}else{var K=me-254;if(me>264){var w=me-257,j=Zu[w];K=Gn(i,u,(1<<j)-1)+ju[w],u+=j}var oe=v[Fc(i,u)&ie],H=oe>>4;oe||Hn(3),u+=oe&15;var Y=m1[H];if(H>3){var j=Ku[H];Y+=Fc(i,u)&(1<<j)-1,u+=j}if(u>f){l&&Hn(0);break}o&&h(d+131072);var ee=d+K;if(d<Y){var ge=s-Y,fe=Math.min(Y,ee);for(ge+d<0&&Hn(3);d<fe;++d)t[d]=n[ge+d]}for(;d<ee;++d)t[d]=t[d-Y]}}e.l=p,e.p=Q,e.b=d,e.f=c,p&&(c=1,e.m=y,e.d=v,e.n=g)}while(!c);return d!=t.length&&a?y1(t,0,d):t.subarray(0,d)};var M1=new bn(0);var S1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Hn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},w1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function tf(i,e){var t=S1(i);return t+8>i.length&&Hn(6,"invalid gzip data"),b1(i.subarray(t,-8),{i:2},e&&e.out||new bn(w1(i)),e&&e.dictionary)}var T1=typeof TextDecoder<"u"&&new TextDecoder,A1=0;try{T1.decode(M1,{stream:!0}),A1=1}catch{}async function nf(i){return typeof DecompressionStream=="function"?new Uint8Array(await new Response(i.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):tf(new Uint8Array(await i.arrayBuffer()))}function E1(i,e,t){let n=new Int8Array(i.buffer,i.byteOffset,i.byteLength),r=new DataView(i.buffer,i.byteOffset,i.byteLength),s=new Int16Array(e*t),a=0;for(let o=0;o<t;o+=16)for(let l=0;l<e;l+=16)s[o*e+l]=r.getInt16(a,!0),a+=2;for(let o=8;o>=1;o>>=1)for(let l=1;l>=0;l--){let h=l?o:e*o,c=l?2*e*o:o,u=(l?e-1:t-1)/(2*o),d=l?(t-1)/(2*o)+1:(e-1)/o+1,p=a+u*d;for(let v=0,y=0;v<d;v++,y+=c)for(let g=0,f=y+h;g<u;g++,f+=2*h){let M=s[f-h],_=s[f+h],b=(M+_)*9-(g?s[f-3*h]:M)-(g+1<u?s[f+3*h]:_)+8>>4,T=n[a++];T===-128&&(T=r.getInt16(p,!0),p+=2),s[f]=b+T}a=p}if(a!==i.length)throw Error("terrain");return s}function C1(i){if(i.length!==2097152)throw Error("cloud");for(let e=0;e<2097152;e+=16384)for(let t=e+128;t<e+16384;t++)i[t]+=i[t-128];for(let e=16384;e<i.length;e++)i[e]+=i[e-16384];return i.buffer}async function rf(i){let e=new Int16Array(1576450);for(let t=0;t<1025;t++)e.set(i.peaks.subarray(t*1025,(t+1)*1025),1538*t),e.set(i.east.subarray(t*513,(t+1)*513),1538*t+1025);return i.peaks=i.east=null,[i.grid,e]}async function sf(i){let e={...i},t=[],n={},r=document.querySelector("#load progress"),s=document.querySelector("#step"),a={grain:1619814,surface:9594740,cliff:668008,field:1522874,canopy:979746,strata:4214190,powder:668996,palette:1390052,baked:1463526,river:55382,banks:197438,grid:3588043,peaks:740326,vapor:1282241,east:341149},o=Object.values(a).reduce((c,u)=>c+u,0),l=0;async function h(c){let u=i[c],d=u.startsWith("data:");for(let p=0;;p++)try{let v=await fetch(u,{cache:p?"reload":"default"});if(!v.ok)throw Error("HTTP "+v.status);if(!d&&v.body){let g=[],f=v.body.getReader();for(;;){let{done:M,value:_}=await f.read();if(M)break;g.push(_),l+=_.byteLength,n[c]=(n[c]||0)+_.byteLength,r.value=.94*l/o}if(n[c]!==a[c])throw Error("size");return new Blob(g,{type:v.headers.get("Content-Type")||"application/octet-stream"})}let y=await v.blob();if(y.size!==a[c])throw Error("size");return l+=y.size,r.value=.94*l/o,y}catch(v){if(d||p>0)throw v;l-=n[c]||0,n[c]=0}}try{return await Promise.all(Object.keys(a).map(async c=>{let u=await h(c);c==="vapor"?e[c]=C1(await nf(u)):c==="peaks"||c==="east"||c==="grid"?e[c]=E1(await nf(u),c==="grid"?2561:c==="peaks"?1025:513,c==="grid"?2561:1025):(e[c]=URL.createObjectURL(u),t.push(e[c]))})),s.textContent="\u6B63\u5728\u5C55\u5F00\u96EA\u5C71\u4E0E\u4E91\u6D77",r.value=.97,e.release=()=>{t.forEach(c=>URL.revokeObjectURL(c)),e.grid=e.vapor=null},e}catch(c){throw c.asset=!0,c}}function af(i){console.error(i);let e=document.getElementById("load");if(!e)return;e.textContent=i.asset?"\u5C71\u666F\u8D44\u6E90\u52A0\u8F7D\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5":"\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\u6253\u5F00";let t=document.createElement("button");t.textContent="\u91CD\u65B0\u52A0\u8F7D",t.onclick=()=>location.reload(),e.appendChild(t)}function of(i,e){let t,n,r,s,a,o,l,h=!1,c=!0,u=.64,d=0,p=0,v=-1,y,g=0,f=Array.isArray(i)?i:[i],M=[],_=(A,E,x)=>{A&&t&&A.gain.setTargetAtTime(E,t.currentTime,x)};function b(){_(s,h||!c?0:u,.21),_(a,h?0:d*.18,.19)}function T(){if(!t){let A=window.AudioContext||window.webkitAudioContext;if(!A)return;t=new A,s=t.createGain(),s.gain.value=0,s.connect(t.destination),a=t.createGain(),a.gain.value=0,a.connect(t.destination),o=t.createBiquadFilter(),o.type="lowpass",o.frequency.value=650,o.connect(a)}if(t.state!=="running"&&t.resume().catch(()=>{}),d>0&&!r){let A=t.createBuffer(2,t.sampleRate*4,t.sampleRate);for(let E=0;E<2;E++){let x=A.getChannelData(E),m=0;for(let w=0;w<x.length;w++)m=m*.976+(Math.random()-.5)*.102,x[w]=m}r=t.createBufferSource(),r.buffer=A,r.loop=!0,r.connect(o),r.start()}if(!l&&c&&f[p]&&v!==p){let A=p,E=++g;l=(M[A]?Promise.resolve(M[A]):fetch(f[A]).then(m=>m.arrayBuffer()).then(m=>t.decodeAudioData(m))).then(m=>{if(M[A]=m,E!==g)return;let w=t.currentTime;if(n){let R=n,D=y;D.gain.cancelScheduledValues(w),D.gain.setTargetAtTime(0,w,.107),R.onended=()=>{R.disconnect(),D.disconnect()},R.stop(w+.71)}n=t.createBufferSource(),n.loop=!0,n.buffer=m,y=t.createGain(),y.gain.value=0,n.connect(y),y.connect(s),n.start(),y.gain.setTargetAtTime(1,w,.044),v=A,l=null,b()}).catch(()=>{E===g&&(e("\u97F3\u4E50\u6682\u4E0D\u53EF\u7528"),l=null)})}b()}function S(A){A.isTrusted&&(A.type==="keydown"&&(A.metaKey||A.ctrlKey||A.altKey)||A.target.closest?.("#sound,#audioPanel")||(T(),(t?.state==="running"||l)&&(document.removeEventListener("keydown",S,!0),document.removeEventListener("pointerdown",S,!0))))}return document.addEventListener("keydown",S,!0),document.addEventListener("pointerdown",S,!0),{start:T,select(A){A===p&&c||(p=A,g++,l=null,c=!0,T())},get selection(){return v},get active(){return c},get sound(){return c||d>0},get playing(){return!!n&&t.state==="running"&&s.gain.value>.001},setMusic(A){c=A>0,c&&(u=A),T()},toggle(){return c=!c,T(),c?u:0},setWind(A){d=A,T()},quiet(A){h=A,b()},move(A){o&&d>0&&o.frequency.setTargetAtTime(410+Math.min(A,350)*4.5,t.currentTime,.22)}}}var ea=[{name:"\u4E91\u4E0A\u4E3B\u5CF0",p:[-9840,5850,10215],y:44.24,a:1.35,zoom:1.085,when:15.91},{name:"\u897F\u4FA7\u96EA\u810A",p:[-3377,7004,1038],y:73,a:1,when:17.46},{name:"\u4E3B\u5CF0\u5317\u58C1",p:[110,7546,-3665],y:181.72,a:-6.7,when:7.32},{name:"\u96C5\u6C5F\u5927\u5F2F",p:[-14944,3820,10612],y:246.1,a:-20.5,when:14.3},{name:"\u6C5F\u7554\u82B1\u6D77",p:[-17015,2933.5,8585],y:45.5,a:-3.85,zoom:1.115,when:14.8},{name:"\u6843\u6797\u4E0A\u7A7A",p:[-17111,2991,8677],y:40.2,a:-13.29,zoom:1.21,when:10.3},{name:"\u9694\u6C5F\u53CC\u5CF0",p:[-23076,7720,-9130],y:81.66,a:-7.92,zoom:.825,when:18.31},{name:"\u4E91\u6D77\u4E4B\u4E0A",p:[-4071,5660,4890],y:273.1,a:-10.2,when:17.51},{name:"\u5CE1\u8C37\u671B\u96EA",p:[-16069,2988,7429],y:58.8,a:-2.3,when:16.25}];var Nt=i=>document.querySelector(i);function lf({clock:i,clouds:e,mix:t,assets:n,icon:r,icons:s,go:a,clear:o}){let l='<path d="M19 15.2A8 8 0 0 1 8.8 5a8.4 8.4 0 1 0 10.2 10.2Z"/><path d="M17 2v6m-3-3h6"/>',h=s.vol+'<path d="M15 8q4 4 0 8M18 5q7 7 0 14" />',c=s.vol+'<path d="m16 10 5 5m0-5-5 5"/>',u=[["cameras","gallery"],["time","sunPanel"],["sound","audioPanel"]],d="",p="",v="",y=()=>{for(let[m,w]of u)Nt("#"+w).hidden=!0,Nt("#"+m).setAttribute("aria-expanded","false");d=""},g=(m,w)=>{let R=d;y(),R!==w&&(document.pointerLockElement&&document.exitPointerLock(),o(),d=w,Nt("#"+w).hidden=!1,Nt("#"+m).setAttribute("aria-expanded","true"),w==="audioPanel"&&t.start())};for(let[m,w]of u)Nt("#"+m).onclick=()=>g(m,w);document.querySelectorAll(".fold").forEach(m=>{m.innerHTML='<svg viewBox="0 0 24 24">'+s.close+"</svg>",m.onclick=y}),document.addEventListener("pointerdown",m=>{!d||m.target.closest(".layer,#cameras,#time,#sound")||y()},!0);function f(m=!1){let w=rl(i.hour),R=i.night>.64?l:i.sun.y<.35?s.set:s.sun;(m||R!==v)&&(r("time",R,"\u8C03\u8282\u663C\u591C \xB7 T \u56FA\u5B9A\u5929\u8272",'<span id="solarHour"></span>'),v=R,m=!0),(m||w!==p)&&(Nt("#time").classList.toggle("held",!i.run),Nt("#solarHour").textContent=w,p=w,Nt("#timeText").textContent=Vu(i)+"  "+w,(document.activeElement!==Nt("#dial")||i.run||m)&&(Nt("#dial").value=Math.floor(i.hour*60)),Nt("#timeRun").checked=i.run)}function M(m){i.run=m,f(!0)}Nt("#timeRun").onchange=m=>M(m.target.checked),Nt("#dial").oninput=m=>{i.seek(Number(m.target.value)/60+2e-6),M(!1)},Nt("#dayRate").onchange=m=>{i.rate=Number(m.target.value),M(!0),m.target.blur()},document.querySelectorAll("[data-hour]").forEach(m=>m.onclick=()=>{i.seek(Number(m.dataset.hour)),M(!1)});let _=[...document.querySelectorAll("[data-weather]")];function b(m=(e.mode+1)%3){return e.mode=m,_.forEach((w,R)=>w.setAttribute("aria-pressed",String(R===m))),_[m].textContent}_.forEach((m,w)=>m.onclick=()=>b(w)),b(0);function T(){r("sound",t.sound?h:c,"\u914D\u4E50\u548C\u98CE\u58F0")}let S={music:64,wind:36};for(let m of["music","wind"]){let L=function(z){w.checked=z>0,R.value=z,D.textContent=z+"%",z>0&&(S[m]=z),m==="music"?t.setMusic(z*.01):t.setWind(z*.01),T()},w=Nt("#"+m+"On"),R=Nt("#"+m+"Vol"),D=Nt("#"+m+"Val");w.onchange=()=>L(w.checked?S[m]:0),R.oninput=()=>L(+R.value)}function A(m){let w=Nt("#"+m+"On");return w.click(),w.checked}let E=[...document.querySelectorAll("[data-record]")];E.forEach((m,w)=>m.onclick=()=>{t.select(w),Nt("#musicOn").checked||Nt("#musicOn").click(),E.forEach((R,D)=>R.setAttribute("aria-pressed",String(w===D))),T()});function x(m){let w=document.createElement("button"),R=ea[m];return w.innerHTML="<small>"+(m+1)+"</small><span>"+R.name+"</span>",w.setAttribute("aria-label",R.name+"  /  "+(m+1)),n.views?.[m]&&(w.style.backgroundImage="url("+n.views[m]+")"),w.onclick=()=>{y(),a(m)},w}return ea.forEach((m,w)=>{Nt("#shotList").append(x(w));let R=document.createElement("button");R.innerHTML="<kbd>"+(w+1)+"</kbd>"+m.name,R.onclick=()=>a(w),Nt("#places").append(R)}),r("cameras",s.camera,"\u7CBE\u5F69\u673A\u4F4D  /  B",'\u7CBE\u5F69\u673A\u4F4D<i class="arrow"></i>'),r("immersive",s.eye,"\u6C89\u6D78\u6A21\u5F0F  /  I"),f(!0),T(),{tick:f,close:y,run:M,weather:b,switchSound:A,active:()=>d}}var zc=[[-16800,2914.5,10500],[-16812,2911.8,9800],[-16839,2909,9100],[-16839,2906.4,8600],[-16758,2905.5,8350],[-16435,2903.8,7880],[-16032,2901,7380],[-15580,2898,6850],[-15548,2894,6160],[-15010,2887,5540],[-14470,2877,4950]];function R1(i,e){let t=1/0,n=0;for(let r=1;r<zc.length;r++){let[s,a,o]=zc[r-1],[l,h,c]=zc[r],u=l-s,d=c-o,p=qe.clamp(((i-s)*u+(e-o)*d)/(u*u+d*d),0,1),v=Math.hypot(s+p*u-i,o+p*d-e);v<t&&(t=v,n=qe.lerp(a,h,p))}return[t,n*.001]}function cf(i,e){let t=new Rt(1096,672,{depthBuffer:!0,stencilBuffer:!1}),n=new Vt,r=new dt;return i.waterView={value:null},i.waterPV={value:r},i.waterData={value:new G},(s,a,o=0,l=null)=>{let{x:h,y:c,z:u}=a.position,[d,p]=R1(h*1e3,u*1e3),v=i.waterData.value,y=(1-qe.smoothstep(d,393,1300))*(1-qe.smoothstep(c-p,.097,.57));if(y*=1-qe.smoothstep(o,.004,.014),y<.008){v.z=0;return}p=Math.min(c-.0012,p),n.position.set(h,2*p-c,u),n.rotation.set(-a.rotation.x,a.rotation.y,-a.rotation.z,"YXZ"),n.fov=a.fov,n.aspect=a.aspect,n.zoom=a.zoom*.895,n.near=Math.max(5e-4,a.near),n.far=a.far,n.updateProjectionMatrix(),n.updateMatrixWorld(),r.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i.waterView.value=null,v.set(p,1,0);let g=s.getRenderTarget();l&&l(n),s.setRenderTarget(t),s.clear(),s.render(e,n),s.setRenderTarget(g),i.waterView.value=t.texture,v.set(p,0,y)}}var{sin:zt,cos:Mn,max:L_,min:D_,hypot:al,floor:ta,PI:na}=Math,cs=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255],P1=[[12016757,13135757,11428473,14063015,15578313,13402524],[15113900,13599127,15245492,15183554,15911378,16036278,15308712],[15516359,16573665,16042193,16244455,15782096],[16116703,16380392,16508644,16119021,16379619]].map(i=>i.map(cs));function Zt(i,e,t){let n=(Math.imul(i+1213^21457,6593)^Math.imul(e-993^43211,994879)^Math.imul(t+17,196613))>>>0;return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function ia(i,e){let t=i+16920,n=e-8480,r=.824*t-.566*n,s=.566*t+.824*n,a=s+.271*r+7.4*zt(.0483*r-.019*s)+4.2*Mn(.059*s+.0279*r)+13.2*Mn(.0179*r-.0062*s)+1.29*zt(.212*r+.091*s),o=.705*zt(a*.1057+.33)+.354*zt(s*.057-.0228*r+.31)+.189*zt(.174*s-.1247*r)+.121*Mn(.268*r+.0791*s),l=.494+.248*zt(.0568*r+.034*s+.541)+.118*Mn(.132*s-.0324*r)+.09*zt(.171*r+.098*s);return(1-qe.smoothstep(Math.abs(o),.128,.686))*qe.smoothstep(l,.104,.584)*(1-qe.smoothstep(al(t*1.16,n*.91),249,778))}function I1(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=Zt(71,77,78);for(let r=0;r<4;r++){e.save(),e.translate(128+r%2*256,128+(r>>1)*256);let s=[8,8,7,8][r];for(let a=0;a<1;a++)for(let o=0;o<s;o++){e.save(),e.rotate((o+.5*a+(t()-.5)*.16)*2*na/s);let l=48*7.65/s*(.87+t()*.24)*(a===1?.88:1),h=(.87+.12*t())*(a===1?94:122),c=e.createLinearGradient(0,0,0,-h);c.addColorStop(0,"#690000"),c.addColorStop(.37,a===1?"#be0000":"#960000"),c.addColorStop(.76,t()>.5?"#fc0000":"#e40000"),c.addColorStop(1,"#ff0000"),e.fillStyle=c,e.beginPath(),e.moveTo(0,-6),e.bezierCurveTo(-l*.46,-h*.27,-l*1.21,-h*.984,-l*.49,-h*.987),e.lineTo(-l*.316,-h*.949),e.quadraticCurveTo(0,-h*1.047,l*.203,-h*.961),e.lineTo(l*.385,-h*.994),e.bezierCurveTo(l*.856,-h*.996,l*.911,-h*.8,l*.482,-h*.48),e.quadraticCurveTo(l*.46,-h*.23,0,-6),e.fill();for(let u=-3;u<=3;u++)e.beginPath(),e.moveTo(.5*u,-16),e.quadraticCurveTo(u*l*.176,-h*.57,u*l*.144,-h*(.86+t()*.1)),e.lineWidth=t()*1.64+.65,e.strokeStyle=t()<.5?"#8700005c":"#ff090060",e.stroke();e.restore()}e.fillStyle="#006300",e.beginPath(),e.arc(0,0,25,0,2*na),e.fill();for(let a=0;a<145;a++){let o=t()*na*2,l=Math.sqrt(t())*31;e.fillStyle="rgb(0,"+Math.round(127+t()*113)+","+Math.round(l*.5)+")",e.beginPath(),e.arc(l*Mn(o),l*zt(o),1.3+2.3*t(),0,2*na),e.fill()}e.restore()}let n=new Cn(i);return n.premultiplyAlpha=!0,n.anisotropy=4,n}var L1=`
uniform float clock;
attribute vec4 loc,petal,paint;
attribute float phase;
varying vec3 tint;
varying vec2 vUv;
varying float face;
varying float strength;
void main(){
 vec3 root=loc.xyz;
 vec3 delta=root-cameraPosition*1000.;
 float d=length(delta);
 float angle=petal.a, s=sin(angle),c=cos(angle);
 vec3 p=position;
 float variation=sin(root.x*.87+root.z*.61);
 float far=phase;
 float emerge=1.-smoothstep(far*.56,far,d);
 float high=1.;
 float fade=emerge*high;
 #ifdef GRASS
 float w=clock*1.18+dot(root.xz,vec2(.233,-.165));
 float gust=.59*sin(w)+.33*cos(w*.46+root.x*.26)+.18*sin(angle+clock*2.9);
 p.xz+=vec2(.14*c+.052*gust,.17*s+.02*gust)*p.y*p.y;
 tint=paint.rgb*(.999+.116*c+.129*variation);
 p.y*=fade;
 face=0.;
 vUv=vec2(0.);
 strength=fade;
 #else
 // Support and petals agree on the 3D centre and follow the same scale.
 vec3 axis=vec3(.083+.138*variation,1.,.152*c);
 face=paint.a;
 vUv=uv;
 float incline=.139+.424*s+.235*variation;
 if(paint.a>.5){
   vec3 radial=p-vec3(0.,1.,0.);
   radial.xz*=.924+.174*variation;
   radial.y+=incline*radial.x+(.094+.251*c)*radial.z;
   p=axis+radial*(.63+.37*fade);
   tint=petal.rgb*paint.r*(.959+.138*c+.079*variation);
   tint=mix(vec3(dot(tint,vec3(.25,.61,.14))),tint,1.096);
 }else{
   p+=vec3(axis.x,0.,axis.z)*p.y;
   tint=paint.rgb*(.932+.146*c);
 }
 strength=fade;
 p.y*=.93+.07*fade;
 float stemWind=.041*sin(clock*.998+dot(root.xz,vec2(.152,-.267)))+.016*sin(clock*2.1+root.x*.21);
 p.xz+=vec2(c*stemWind,s*stemWind)*p.y*p.y;
 #endif
 p.xz=mat2(c,-s,s,c)*p.xz;
 vec3 world=root+p*loc.w;
 gl_Position=projectionMatrix*viewMatrix*vec4(world*.001,1.);
}`,D1=`
uniform sampler2D petalsTop;
uniform vec3 groundTint;
varying vec3 tint;
varying vec2 vUv;
varying float face;
varying float strength;
void main(){
 if(strength<.02)discard;
 vec3 col=tint;
 float alpha=strength;
 #ifndef GRASS
 vec4 sheet=texture2D(petalsTop,vUv);
 if(face>.5){
  if(sheet.a<.097) discard;
  col=(1.028*sheet.r*tint+sheet.g*vec3(.899,.657,.179))/max(.25,sheet.a);
  col+=.165*sheet.g*vec3(.84,.37,.019);
  float center=fract(vUv.x*2.)-.5;
  float centerY=fract(vUv.y*2.)-.5;
  float rim=clamp(2.*length(vec2(center,centerY)),0.,1.);
  col=col*(.89+.152*rim)+vec3(.021,.022,.026)*rim;
  alpha*=smoothstep(.089,.887,sheet.a);
 }
 #endif
 gl_FragColor=vec4(col*groundTint,alpha);
}`;function U1(i,e){let t=[],n=[],r=[],s=[],a=(d,p,v,y,g=0,f=0,M=0)=>(t.push(d,p,v),r.push(...y,g),n.push(f,M),t.length/3-1),o=cs(4281388),l=cs(7505476),h=cs(11712873);function c(d,p,v,y,g,f,M){let _=Math.sin(g),b=Math.cos(g),T=a(d,v,p,o),S=a(d+_*y*.49+f*b,v+.096,p+b*y*.49-f*_,M),A=a(d+_*y*.51-b*f,v+.112,p+b*y*.51+_*f,l),E=a(d+_*y,v+.198,p+b*y,M);s.push(T,S,A,A,S,E)}if(i===0)for(let d=0;d<6;d++){let p=d*2.367,v=.78+.188*zt(3.51*p),y=.21*zt(p),g=.21*Mn(p),f=.017+.0031*d,M=.26*zt(p+.63),_=.24*Mn(p+.63),b=a(y-f,-.031,g,o),T=a(y+f,-.031,g+.024,o),S=a(y+f+.31*M,v*.65,g+.34*_,l),A=a(y-f+.34*M,v*.62,g+.32*_,cs(7371573)),E=a(y+1.38*M,v,g+1.29*_,d%2?h:l);s.push(b,T,S,b,S,A,A,S,E)}else{let d=i===1?12:8,p=i===1?.0038:.0032,v=cs(4348961);s.push(a(-p,-.023,0,v),a(p,-.023,0,o),a(p,1,0,l),0,2,a(-p,1,0,l)),s.push(a(0,-.023,-p,v),a(0,-.023,p,o),a(0,1,p,l),4,6,a(0,1,-p,l));for(let _=0;_<(i===1?5:3);_++){let b=_*2.24+.73,T=.15+_*.124,S=.22-.021*_,A=Math.sin(b)*S,E=Math.cos(b)*S;c(0,0,T,S,b,.007,l);for(let x=1;x<=(i===1?4:2);x++){let m=.096+x*.135,w=b+(.616-.058*x)*(x%2===1?-1:1),R=A*m,D=T+m*.199,L=E*m,z=.0049,U=a(R,D,L,l),F=a(R+z*Math.cos(w),D,L-z*Math.sin(w),l),N=a(R+Math.sin(w)*.109,D+.082,L+Math.cos(w)*.109,h);s.push(U,F,N)}}let y=e%2*.5,g=(e>>1)*.5,f=a(0,1,0,[.91,.88,.71],1,y+.25,g+.25),M=i===1?.078:.071;for(let _=0;_<d;_++){let b=_*na*2/d,T=zt(b),S=Mn(b);a(M*T,1.012+.006*zt(b*3),M*S,[1.083,1,1],1,y+.25+.248*T,g+.25+.248*S),s.push(f,f+1+_,f+1+(_+1)%d)}}let u=new Pt;return u.setAttribute("position",new We(t,3)),u.setAttribute("paint",new We(r,4)),u.setAttribute("uv",new We(n,2)),u.setIndex(s),u}function hf(i,e,t,n,r){e.petalsTop={value:I1()};let s=[0,1,2].map(_=>new it({uniforms:e,vertexShader:L1,fragmentShader:D1,side:mt,alphaToCoverage:!0,defines:_?{}:{GRASS:1}})),a=[0,1,2].map(_=>[0,1,2,3].map(b=>U1(_,b))),o=10,l=new Map,h=[54,67,103];function c(_,b,T){let S=Zt(_,b,T),A=[],E=[],x=[],m=ta(S()*4),w=_*o,R=b*o,D=[1092,198,101][T];for(let Y=0;Y<D;Y++){let $=w+S()*o,ie=R+S()*o,Q=S()*6.283185,me=S(),K=S(),j=S(),oe=S(),H=S(),ee=S(),ge=al($+16912,ie-8472);if(T&&ge<4.27+2.83*ee||!T&&ge<1.25+4.16*oe)continue;let fe=n($,ie,0)*640-165;if(fe<4.1)continue;let Pe=n($,ie,1);if(Pe<.13)continue;let Te=qe.smoothstep(Pe,.13,.79)*qe.smoothstep(fe,4.1,10.7);if(K>Te)continue;let Le=t($,ie);if(!T)A.push($,Le,ie,.151+me**1.6*.337),E.push(0,0,0,Q);else{let O=r($,ie,1)+.31*zt($*.196+ie*.158+1.48)+.245*Mn(-$*.153+ie*.109+.7)+.355*zt(ie*2.5+$*.94)+.205*Mn($*.86+ie*.31),Ke=.824*($+16920)-.566*(ie-8480),Oe=.566*($+16920)+.824*(ie-8480),xe=Oe-7*zt(.055*Ke)-17*zt(.024*Ke-.7)+9*zt(.072*Oe+.03*Ke),te=.57*Mn(.219*xe)+.4*zt(.127*Ke+.426*xe)+.208*zt(.517*xe+.693*Ke),de=Math.min(1,qe.smoothstep(O,-.28,1.51)+.7*qe.smoothstep(.52*te+.29*O,-.084,.86)),pe=ia($,ie);if(K>Te*(.049+.769*de+.848*pe))continue;let P=r($,ie)+.24*Mn(ie*.143+$*.22+1.34)+.14*zt($*.87+ie*.64),C=P<-.61?0:P<.712?1:2;oe>.89&&(C=ta((oe-.89)*36.36)%4),j<.271+.066*Mn($+ie)&&(C=3);let k=P1[C],W=k[ta(H*k.length)],V=.452+me*.443+.131*de+.076*zt($*.6+ie*.3);C===3&&(V*=.86),C===0&&(V*=1.07),A.push($,Le,ie,V),E.push(W[0],W[1],W[2],Q)}x.push(h[T]*(.703+.296*ee))}if(!A.length)return null;let L=a[T][m],z=new Pt;for(let Y of["position","uv","paint"])z.setAttribute(Y,L.attributes[Y]);z.setIndex(L.index),z.setAttribute("loc",new Ot(new Float32Array(A),4)),z.setAttribute("petal",new Ot(new Float32Array(E),4)),z.setAttribute("phase",new Ot(new Float32Array(x),1)),z.instanceCount=A.length/4;let U=new nt(z,s[T]),F=w+o*.5,N=R+o*.5;return z.boundingSphere=new Ut(new G(F*.001,t(F,N)*.001,N*.001),.012),U.layers.set(1),i.add(U),U}let u,d,p,v=0;function y(_,b,T){let S=ta(_/o),A=ta(T/o),E=[];for(let x=-14;x<=14;x++)for(let m=-14;m<=14;m++){let w=S+m,R=A+x,D=(w+.5)*o,L=(R+.5)*o,z=b-t(D,L);if(z>130||n(D,L,1)<.045||n(D,L,0)*640-165<-9)continue;let U=al(_-D,T-L,z);for(let F=0;F<3;F++)if(U<h[F]+18){let N=(w+4e3)*2e4+(R+2e3)*4+F,Y=l.get(N);Y?(Y.epoch=v,Y.o&&(Y.o.visible=!0)):E.push({i:w,j:R,k:F,d:U,id:N,priority:U/(h[F]+9)})}}return E.sort((x,m)=>m.priority-x.priority),E}let g=y(-16920,2911,8480),f=!0;function M(_){let b=performance.now();for(;g.length;){let{i:T,j:S,k:A,d:E,id:x,priority:m}=g[g.length-1];if((f||m>.54)&&performance.now()-b>_)break;g.pop();let w=c(T,S,A);w&&(w.visible=!f),l.set(x,{epoch:v,o:w})}}return function(b,T,S){let A=T-t(b,S);if(A>133&&f){g.length&&M(1.2);return}if(al(b-u,T-d,S-p)<3){g.length&&M(2.6);return}u=b,d=T,p=S,v++,f=!1,g=[],A<133&&b<-7700&&b>-23150&&S>-15100&&S<16400&&(g=y(b,T,S),M(2.8));for(let[E,x]of l)x.epoch!==v&&x.o&&(x.o.visible=!1),(v-x.epoch>10||A>139)&&(x.o&&(i.remove(x.o),x.o.geometry.dispose()),l.delete(E))}}function uf(i,e,t,n){let{sin:r,cos:s,PI:a,sqrt:o,min:l,max:h}=Math,c=new Ft;c.setAttribute("position",new We([-1,0,-1,1,0,-1,-1,0,1,1,0,1,-.032,-1,0,.032,-1,0,0,0,0],3)),c.setIndex([0,1,2,2,1,3,4,5,6]);let u=new it({uniforms:e,side:mt,alphaToCoverage:!0,vertexShader:`
 attribute vec4 origin;
 attribute vec4 tint;
 varying vec3 color;
 varying vec2 coord;
 varying float weight,stalk;
 uniform vec3 groundTint,orb;
 void main(){
    vec3 p=position;
    float h=origin.w;
    float phase=tint.w;
    float c=cos(phase),s=sin(phase);
    float radius=(.079+.04*fract(phase*1.87))*h;
    float tilt=.83*c-.266;
    float tiltY=sqrt(1.-tilt*tilt*.746);
    coord=p.xz;
    vec2 plane=vec2(p.x,p.z*tiltY)*radius;
    float taper=p.y;
    vec2 along=mat2(c,s,-s,c)*plane;
    p=vec3(along.x,h*(1.+taper)+p.z*tilt*radius,along.y);
    p.xz+=p.y*vec2(.133*s,.162*c);
    vec3 relative=origin.xyz-cameraPosition*1000.;
    float d=length(relative);
    float fade=1.-smoothstep(147.+phase*9.,326.+phase*11.,d);
    weight=fade*smoothstep(7.+phase,21.+phase,d)*mix(.23,1.,smoothstep(17.,51.,d));
    float up=.871+.16*c+.104*s;
    float sunlit=smoothstep(.08,.51,orb.y);
    float incidence=.67+.33*max(0.,dot(normalize(vec3(s,.85,c)),orb));
    color=tint.rgb*groundTint*up*mix(vec3(.954),vec3(1.242,1.171,1.074)*incidence,sunlit);
    stalk=step(abs(position.x),.1);
    if(stalk>.5)color=vec3(.276,.36,.116)*groundTint;
    gl_Position=projectionMatrix*viewMatrix*vec4((origin.xyz+p)*.001,1.);
 }`,fragmentShader:`
 varying vec3 color;
 varying vec2 coord;
 varying float weight,stalk;
 void main(){
    float r=length(coord);
    float a=1.-smoothstep(.715,.981,r);
    if(a*weight<.04)discard;
    vec3 col=color*(.876+.171*r);
    if(stalk<.5)col=mix(col,vec3(.928,.702,.284)*min(1.,col.g*1.917),.57*(1.-smoothstep(.12,.32,r)));
    gl_FragColor=vec4(col,a*weight);
 }`}),d=[];for(let p=-6;p<=5;p++)for(let v=-6;v<=5;v++){let y=-16920+v*56,g=8480+p*56,f=Zt(v,p,51956),M=[],_=[];for(let A=0;A<490;A++){let E=y+f()*56,x=g+f()*56;if(n(E,x,1)<.39||n(E,x,0)*640-165<13)continue;let m=ia(E,x);if(.055+.89*m*m<f())continue;let w=Math.floor(7+22*m+f()*9),R=f()*.537+.176*r(E*.217+x*.159)+.317*s(E*.082-x*.163),D=.853+2.294*f();for(let L=0;L<w;L++){let z=f()*2*a,U=D*o(f()),F=E+U*r(z),N=x+.736*U*s(z),Y=.468+.342*m+.214*f(),$=R+.433*(f()-.41),ie=f()<.266?[.986,.944,.891]:$<-.12?[.908,.412,.575]:$<.296?[.94,.566,.709]:$<.626?[.994,.743,.788]:[.981,.83,.841];M.push(F,t(F,N),N,Y),_.push(...ie,6.283*f())}}if(!M.length)continue;let b=new Pt;b.setAttribute("position",c.attributes.position),b.setIndex(c.index),b.setAttribute("origin",new Ot(new Float32Array(M),4)),b.setAttribute("tint",new Ot(new Float32Array(_),4)),b.instanceCount=M.length/4;let T=new G(y+28,t(y+28,g+28),g+28);b.boundingSphere=new Ut(T.clone().multiplyScalar(.001),.064);let S=new nt(b,u);S.visible=!1,S.layers.set(1),i.add(S),d.push({center:T,mesh:S})}return function(v,y,g){for(let{center:f,mesh:M}of d)M.visible=(v-f.x)**2+(y-f.y)**2+(g-f.z)**2<464*464}}var{sin:ll,cos:hs,max:F1,min:ff,sqrt:B_,floor:Bc,PI:ol}=Math,Oc=i=>F1(0,ff(1,i));function N1(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d"),t=Zt(17,165,6);for(let r=0;r<2;r++){e.save(),e.translate(r*512,512),e.scale(1,-1);let s=[];for(let a=0;a<30;a++){let o=t()*324+90,l=.47+.52*t(),h=t()*22,c=Math.sin(o*.74)*.56,u=.7+.3*t();for(let d=0;d<27;d++){let p=o+t()*43-21.5,v=54+t()**1.9*427*l,y=(t()-.51+c*.24)*(45+v*.295),g=p+y,f=42+128*t(),M=e.createLinearGradient(0,0,0,v);M.addColorStop(0,"rgb(0,41,0)"),M.addColorStop(.4,"rgb(0,"+(f*.82|0)+",0)"),M.addColorStop(1,"rgb(0,"+(f*.471+121|0)+",0)"),e.fillStyle=M,e.beginPath(),e.moveTo(p-2,h),e.quadraticCurveTo(p+y*.34-4,v*.72,g,v),e.quadraticCurveTo(p+y*.402+2,v*.62,p+2,h),e.closePath(),e.fill(),v>(r===0?175:113)&&t()<(r===0?.4:.214)&&g<495&&g>17&&v<490&&s.push([g,v,y*.002,u,t()])}}for(let[a,o,l,h,c]of s){if(e.save(),e.translate(a,o),e.rotate(-l),r){let u=5.8+9.7*t();e.fillStyle="rgb("+Bc(244*h)+",0,0)";for(let d=0;d<8;d++){let p=2*ol*d/8;e.beginPath(),e.ellipse(u*hs(p)*.71,u*ll(p)*.456,u*.63,u*.41,p,0,2*ol),e.fill()}e.fillStyle="#78006e",e.beginPath(),e.arc(0,0,.374*u,0,2*ol),e.fill()}else for(let u=0;u<8;u++)e.fillStyle="rgb(0,"+Bc(48+148*c)+","+Bc(67*t())+")",e.beginPath(),e.ellipse((u%2-.5)*7,-u*6,3.5,8,(u%2-.5)*1.23,0,2*ol),e.fill();e.restore()}e.restore()}let n=new Cn(i);return n.premultiplyAlpha=!0,n.anisotropy=2,n}function df(i,e,t,n,r){e.sedge={value:N1()};let s=new Pt,a=[],o=[],l=[];for(let p=0;p<2;p++){for(let v=0;v<4;v++){let y=(v%2-.5)*2.13,g=v>>1;a.push(p===0?y:0,g,p===0?0:y),o.push(v%2,g)}for(let v of[0,1,2,2,1,3])l.push(v+4*p)}let h=new We(a,3),c=new We(o,2),u=new it({uniforms:e,alphaToCoverage:!0,side:mt,vertexShader:`
 attribute vec4 root,seed;
 varying vec2 tex;
 varying vec3 greens,floret;
 varying float atten;
 uniform vec3 groundTint,orb;
 void main(){
  float phase=seed.x;
  vec3 p=position;
  float d=distance(cameraPosition*1000.,root.xyz);
  float falloff=1.-smoothstep(152.+105.*seed.z,438.+138.*seed.z,d);
  p.xz=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*p.xz*(.943+.326*seed.w);
  p.y+=p.x*.036+p.z*.048;
  p.y-=.116;
  vec3 v=root.xyz+root.w*p;
  greens=mix(vec3(.294,.327,.152),vec3(.59,.598,.299),seed.z);
  greens*=groundTint*(.808+.352*uv.y+.04*seed.w);
  floret=mix(vec3(.886,.403,.512),vec3(.997,.692,.761),smoothstep(-1.1,.257,seed.y));
  floret=mix(floret,vec3(.946,.914,.879),.075+.74*step(.652,seed.w));
  float lambert=smoothstep(-.83,.81,dot(normalize(vec3(cos(phase),.75,sin(phase))),orb));
  vec3 brightness=mix(vec3(.859,.934,1.031),vec3(1.301,1.165,.977),smoothstep(.069,.47,orb.y)*lambert);
  greens*=brightness;
  floret*=groundTint*mix(brightness,vec3(1.),.55);
  tex=vec2(.5*(uv.x+step(.0,seed.w)),uv.y);
  atten=falloff*smoothstep(5.+2.*seed.z,16.+3.*seed.z,d);
  gl_Position=projectionMatrix*viewMatrix*vec4(.001*v,1.);
 }`,fragmentShader:`
 uniform sampler2D sedge;
 varying vec2 tex;
 varying vec3 greens,floret;
 varying float atten;
 void main(){
   vec4 v=texture2D(sedge,tex);
   float az=4.*fract(tex.x*2.)*(1.-fract(tex.x*2.));
   float fac=smoothstep(.098,.831,v.a)*atten*.859*smoothstep(.0,.713,az)*smoothstep(.094,.413,tex.y);
   if(fac<.051) discard;
   vec3 rgb=(floret*v.r*1.13+greens*(1.414*v.g)+v.b*vec3(.847,.661,.327))/max(.09,v.a);
   gl_FragColor=vec4(rgb,fac);
 }`}),d=[];for(let p=-6;p<=5;p++)for(let v=-6;v<=5;v++){let y=-16920+174*v,g=8480+174*p,f=t(y+87,g+87);if(f>3160||f<2750)continue;let M=Zt(v,p,3940),_=[],b=[];for(let A=0;A<1670;A++){let E=y+174*M(),x=g+174*M(),m=n(E,x,1);if(n(E,x,0)*640-165<5.4||m<.076)continue;let R=Math.hypot(E+16920,x-8480),D=.5+.185*ll(.187*E-.081*x)+.23*hs(.039*E+.033*x)+.15*hs(.105*x+.162*E);if(M()>ff(1,.79*m+.216)*Oc((1044-R)/369)*Oc((D-.195)*2.62))continue;let L=.42+.25*M()+.275*D,z=2+Math.floor(5*M());for(let U=0;U<z;U++){let F=E+7.82*(M()-.5),N=x+6.74*(M()-.5),Y=t(F,N),$=L*(.292+.822*M()),ie=r(F,N)+.257*hs(N*.143+F*.22+1.34),Q=1.31*ia(F,N)+r(F,N,1)+.31*ll(F*.196+N*.158+1.48)+.245*hs(-F*.153+N*.109+.7)>M()*1.09-.273,me=.485+.39*(M()-.5)+.195*ll(.08*F+.033*N)+.168*hs(.187*N+.094*F);_.push(F,Y,N,$),b.push(6.283*M(),ie,Oc(me),Q?M():-.45*M())}}if(_.length===0)continue;let T=new Pt;T.setAttribute("position",h),T.setAttribute("uv",c),T.setIndex(l),T.setAttribute("root",new Ot(new Float32Array(_),4)),T.setAttribute("seed",new Ot(new Float32Array(b),4)),T.instanceCount=_.length/4,T.boundingSphere=new Ut(new G((y+87)*.001,f*.001,(g+87)*.001),.168);let S=new nt(T,u);S.layers.set(1),i.add(S),S.visible=!1,d.push({x:y+87,y:f,z:g+87,o:S})}return(p,v,y)=>{for(let g of d)g.o.visible=(p-g.x)**2+(v-g.y)**2+(y-g.z)**2<1208**2}}var{sin:Vi,cos:pr,max:z1,min:V_,sqrt:G_}=Math;function B1(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=Zt(-7,993,38),n=[];e.lineCap="round";for(let a=0;a<53;a++){let o=(t()-.5)*2.483,l=243+78*(t()-.5),h=512,c=.37+.631*t();e.lineWidth=1.5+1.9*c,e.strokeStyle="#3b3623",e.beginPath(),e.moveTo(l,h);for(let u=0;u<9;u++){let d=o*(.52+.53*u/8)+.469*(t()-.5);l+=33*Math.sin(d)*c,h-=(26+27*Math.cos(d))*c,e.lineTo(l,h);let p=.25+.44*(1-h/512)+.48*(t()-.5)+.14*Vi(u+a);for(let v=0;v<27;v++){let y=l+61*(t()-.5),g=h+49*(t()-.5);y<18||y>494||g<17||n.push([y,g,p-.009*(g-h)+.41*(t()-.5),d+2.6*(t()-.5)])}}e.stroke()}n.sort((a,o)=>o[1]-a[1]);let r=["#101f1c","#152d22","#243827","#304a26","#49602d","#63793a","#82934c","#9ba863","#bbc170"];for(let[a,o,l,h]of n)e.fillStyle=r[Math.floor(Math.max(0,Math.min(8,l*8.8)))],e.beginPath(),e.ellipse(a,o,1.58+t()*3.94,4.33+t()*8.144,h,0,Math.PI*2),e.fill();let s=new Cn(i);return s.premultiplyAlpha=!0,s.anisotropy=4,s}function pf(i,e,t,n){let r=[],s=[],a=Zt(-93,572,201),o=[];for(let u=-13830;u<15290;u+=34)for(let d=-22690;d<-8170;d+=34){let p=n(d,u,0)*640-165;p>53||p<-29||o.push([d,u])}for(let[u,d]of o){let p=.51+.16*Vi(u*.167-d*.159)+.27*pr(.027*d+.012*u);for(let v=0;v<6;v++){let y=u+(a()-.5)*34,g=d+(a()-.5)*34,f=n(y,g,0)*640-165;if(!(f>32||f<-9)){if(f<16&&a()<p+.23){let M=.45+.915*a()**2;f<1.2&&a()<.19&&(M*=1.93);let _=4+Math.floor(10*a());for(let b=0;b<_;b++){let T=(a()-.5)*10,S=(a()-.5)*9,A=y+T,E=g+S,x=M*(b===0?1.42:.102+.792*a()**2),m=t(A,E);m<2010||m>3970||r.push([A,m-.147*x,E,x,a(),a(),a(),a()])}}if(f>6.8&&a()<p+.04){let M=2+Math.floor(a()*8),_=.73+a()*.35;for(let b=0;b<M;b++){let T=y+(a()-.5)*18,S=g+(a()-.5)*14,A=t(T,S);A<2010||A>3970||n(T,S,0)*640-165<6.3||s.push([T,A-.28,S,1.02+2.65*a()**2,a(),a(),_,a()])}}}}}function l(u,d){let p=new Pt,v;if(d){let M=[],_=[],b=[];e.osier={value:B1()};for(let T=0;T<8;T++){let S=(T+.253)*2.39996,A=T===0?0:.19+.295*(.5+.5*Vi(1.7*T)),E=pr(S)*A,x=Vi(S)*A,m=S+.71*Vi(T*3.6),w=T===0?.16:T%3===0?.493:.838,R=T===0?1.218:1.007+.158*pr(T*4.113);for(let D=0;D<4;D++){let L=D>>1,z=(D%2-.5)*(T===0?1.272:.935+.27*pr(T*1.69)),U=(L-.35)*Vi(w)*R,F=E-Vi(m)*z+pr(m)*U,N=x+pr(m)*z+Vi(m)*U;M.push(F,L*R*pr(w)+.078+L*z*.24,N),_.push(D%2,L)}for(let D of[0,1,2,2,1,3])b.push(D+4*T)}p.setAttribute("position",new We(M,3)),p.setAttribute("uv",new We(_,2)),p.setIndex(b)}else v=new Fs(1,0),p.setAttribute("position",v.attributes.position),p.setAttribute("normal",v.attributes.normal);let y=new nt(p,new it({uniforms:e,side:mt,alphaToCoverage:d,defines:d?{LEAF:1}:{},vertexShader:`
    attribute vec4 place,rand;
    varying vec3 shade;
    varying vec3 q;
    varying vec2 coords;
    varying float dist;
    uniform vec3 keyLight;
    void main(){
     vec3 delta=place.xyz-cameraPosition*1000.;
     dist=length(delta);
     float a=rand.x*6.283;
     mat2 yaw=mat2(cos(a),sin(a),-sin(a),cos(a));
     vec3 p=position;vec3 col;
     float d=place.w;
     #ifdef LEAF
       p.xz=yaw*p.xz;
       p.xz*=.75+.446*rand.y;
       coords=uv;
       col=mix(vec3(.785,.904,.844),vec3(1.17,1.101,.974),rand.w)*rand.z*(.66+.357*p.y-.124*p.x);
       d*=1.-smoothstep(619.,1347.,dist);
     #else
       vec3 N=normal;N.xz=yaw*N.xz;
       p.xz=yaw*(position.xz*vec2(.56+.613*rand.y,.673+.447*rand.z));
       p.y*=.485+.36*rand.y;
       p.x+=position.y*(rand.x-.5)*.52;
       p*=.962+.135*sin(dot(position,vec3(13.,17.,7.))+23.*rand.w);
       float lambert=max(.0,dot(N,keyLight));
       float sky=(.28+.22*max(.0,N.y)+.44*lambert)*(.706+.49*p.y);
       col=mix(vec3(.353,.386,.388),vec3(.889,.815,.724),rand.w)*sky;
       coords=vec2(0.);
       d*=1.-smoothstep(288.+149.*d,754.+318.*d,dist);
     #endif
     q=place.xyz+p*d;shade=col;
     gl_Position=projectionMatrix*viewMatrix*vec4(.001*q,1.);
    }`,fragmentShader:`
    varying vec3 shade;
    varying vec3 q;
    varying vec2 coords;
    varying float dist;
    uniform vec3 floraLight;
    uniform sampler2D osier,powder;
    void main(){
     float alpha=1.;
     vec3 C=shade;
     #ifdef LEAF
       vec4 u=texture2D(osier,coords);
       if(u.a<.22)discard;
       alpha=smoothstep(.19,.693,u.a);
       C*=u.rgb/max(.51,u.a);
     #else
       vec3 fleck=texture2D(powder,q.xz*.29+.21*q.y).rgb;
       C*=.733+fleck.b*.577;
     #endif
     gl_FragColor=vec4(mix(C,vec3(.316,.473,.629),min(.37,dist*.000061))*floraLight,alpha);
    }`})),g=new Map,f=[];for(let M of u){let _=Math.floor(M[0]/438)*512+Math.floor(M[2]/438),b=g.get(_);b||g.set(_,b=[]),b.push(M)}for(let M of g.values()){let _=new Pt,b=new Tn,T=new G;for(let[R,D]of Object.entries(p.attributes))_.setAttribute(R,D);_.setIndex(p.index);let S=0;for(let R of M)T.fromArray(R),b.expandByPoint(T),S=z1(S,R[3]);let A=new Os(new Float32Array(M.flat()),8);_.setAttribute("place",new Yr(A,4,0)),_.setAttribute("rand",new Yr(A,4,4)),_.instanceCount=M.length;let E=b.getBoundingSphere(new Ut),x=E.center.clone(),m=E.radius+6+S*2.5;E.center.multiplyScalar(.001),E.radius=m*.001,_.boundingSphere=E;let w=new nt(_,y.material);w.visible=!1,w.matrixAutoUpdate=!1,i.add(w),f.push({local:w,center:x,range:(m+(d?1347:754+318*S)+42)**2})}return f}let h=l(r,!1).concat(l(s,!0)),c=!1;return(u,d,p)=>{let v=d<4820&&u>-24300&&u<-6820&&p>-15230&&p<16860;if(!(!v&&!c)){for(let{local:y,center:g,range:f}of h)y.visible=v&&(u-g.x)**2+(p-g.z)**2+(d-g.y)**2<f;c=v}}}function O1(i){let e=i.length,t=80,n=new Float32Array(t*t),r=Array.from({length:e},(c,u)=>u),s=new Float32Array(e),a=new Float32Array(e),o=Array.from({length:e},()=>new Uint8Array(16)),l=[.208,.795],h=[];for(let c=-3;c<=3;c++)for(let u=-3;u<=3;u++){let d=c*c+u*u;d<10&&h.push([c+u*t,Math.exp(-d*.528)])}for(let c=0;c<16;c++){let u=c>>3,d=(c&7)*Math.PI/4,p=l[u],v=_f(1-p*p),y=Gi(v*It(d),p,v*Mt(d)),g=Gi(Mt(d),0,-It(d)),f=y.clone().cross(g);for(let M=0;M<e;M++)s[M]=i[M][0].dot(y);r.sort((M,_)=>s[_]-s[M]),n.fill(0);for(let M of r){let[_,b]=i[M],T=Wn(39.5+_.dot(g)*28),S=Wn(39.5+_.dot(f)*28),A=T+t*S,E=0,x=.392*(b*30)**2;for(let w=0;w<h.length;w++){let R=h[w],D=A+R[0],L=R[1];E+=n[D]*L,n[D]+=x*L}let m=Math.exp(-.211*E);o[M][c]=Math.round(255*m),a[M]+=m*(u?.089:.036)}}for(let c=0;c<e;c++)i[c][4]=a[c],i[c][5]=o[c]}var{sin:Mt,cos:It,PI:Un,sqrt:_f,max:cl,min:bi,hypot:_i,floor:Wn,abs:mf}=Math,k1=qe.lerp,Gi=(i,e,t)=>new G(i,e,t),mr=i=>cl(0,bi(1,i));function kc(i){let e=Zt(666,i,117),t=[],n=[],r=[],s=(M,_)=>Gi(Mt(M)*It(_),Mt(_),It(M)*It(_)),a=(M,_)=>k1(M,_,e()),o=6.28*e(),l=6.28*e(),h=i===7?1.11:1,c=i===7?.907:1.098;function u(M,_){for(let b=0;b+1<M.length;b++){let[T,S]=M[b],[A,E]=M[b+1];t.push([T,A,S,E])}r.push({line:M,order:_,noise:e()})}function d(M,_,b,T){n.push([M.clone(),_,T,b.clone().normalize()])}function p(M,_,b,T,S,A){let E=[[M,S]],x=_,m=a(.21,.64),w=s(_,b);for(let R=1;R<=3;R++)_=x+a(-.61,.61),b=bi(1.59,b+m/3+a(-.22,.22)),w=s(_,b),M=M.clone().addScaledVector(w,T/3),E.push([M,S*(1-.867*R/3)]),R===1&&A&&e()<.67&&p(M,_+a(.63,1.59)*(e()<.5?1:-1),a(-.3,1.32),T*a(.54,1.14),S*.65,!1),!(R===1&&e()<.6)&&d(M,a(.028,.063)*(A?1.12:.842),w,a(.57,1));u(E,4)}function v(M,_,b,T,S,A,E){let x=A===1?11:A===2?7:4,m=[[M,S*1.23]],w=e()*Un*2,R=a(-.84,.84),D=A===1?a(.03,.61):a(.07,.46),L=b,z=_,U=E;for(let F=1;F<=x;F++){let N=F/x;_=z+R*N+Mt(w+5.54*N)*.412+a(-.18,.18),b=bi(1.69,L+D*(N-.13)+It(5.41*N+w)*.315+a(-.174,.174));let Y=s(_,b);Y.x*=c,Y.z*=c,Y.y*=h,M=M.clone().addScaledVector(Y,T/x);let $=S*(1-(A===3?.776:.734)*N)*a(.941,1.054);if(m.push([M,$]),A===1&&(F===4||F===6||F===8||F===11)?(v(M,_+U*a(.612,1.69),a(.05,1.14),a(.165,.317)*(1-.19*N),$*.611,2,U),U*=-1):A===2&&(F===3||F===5||F===7)&&(v(M,_+U*a(.372,1.442),a(-.28,1.21),a(.126,.243),bi(.0063,$*.811),3,U),U*=-1),A===3&&F>=2||A===2&&F%2===0||A===1&&F>2&&F%3===0){let ie=A===3&&F===4?2:1;for(let Q=0;Q<ie;Q++){let me=_+U*a(.21,1.73)+Un*Q;p(M,me,A===1?a(.875,1.59):a(-.376,1.31),a(.087,.219),bi(.0024,$*.834),!0)}}A===1&&(F===7||F===11)&&v(M,_+a(-.36,.36),a(.531,1.32),a(.177,.314),$*.612,2,-U)}u(m,A)}let y=Gi(0,-.067,0),g=[[y,.063]],f=i===7?5:6;for(let M=1;M<=14;M++){let _=M/14;y=y.clone().addScaledVector(s(o+1.52*Mt(_*5.6)+a(-.3,.3),1.222+.213*It(_*6.8)),.026);let b=(.0441-.023*_)*a(.97,1.03)+.0086*Math.exp(-5*_);if(g.push([y,b]),M>14-f){let T=M-15+f,S=l+T*2.399+a(-.397,.439),A=T===f-1?1.165:a(.081,.622)+.061*T;v(y,S,A,a(.402,.544),a(.0162,.0236),1,T%2?1:-1)}}return u(g,0),O1(n),{branches:t,crowns:n,strands:r,seed:i}}var gf=["#503c3b","#76555c","#a67780","#c9959f","#e2b3bd","#f2d7d4","#f9e9dd"],V1=["#102423","#16322b","#233f31","#3f5631","#687839","#7f8c4f","#98a35e"];function ra(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function G1(i,e,t,n){let r=["#45312d","#674448","#825159","#a46b77","#c58997","#db9fad","#ebbec8","#f8d4da","#fae2df","#fff1e4","#fff8ed"],s=["#613c24","#784131","#7b6843","#91824b","#b3a761","#948b57"],a=l=>r[bi(10,cl(0,Math.round(l)))];function o(l,h,c,u,d){i.save(),i.translate(l,h),i.rotate(6.283*e()),i.scale(c*(.636+e()*.36),c);for(let p=0;p<5;p++){let v=d+.82*e()-.41;i.rotate(Un*2/5);let y=i.createLinearGradient(0,0,.067,-.92);y.addColorStop(0,a(v-3.6)),y.addColorStop(.61,a(v)),y.addColorStop(1,a(v+.816)),i.fillStyle=y,i.beginPath(),i.moveTo(0,.012);let g=.71+e()*.28;i.bezierCurveTo(-.52,-.414,-.49,-g,-.119,-g),i.quadraticCurveTo(-.03,-g,.02,.08-g),i.bezierCurveTo(.226,-g-.34,.724,-.63,0,.019),i.fill()}i.fillStyle=a(d-4),i.beginPath(),i.ellipse(0,0,.245,.232,.14,0,Un*2),i.fill(),i.fillStyle="#ffefbe";for(let p=0;p<7;p++){let v=p*.895+2.14*e(),y=.15+e()*.34;i.beginPath(),i.arc(Mt(v)*y,It(v)*y,.058,0,Un*2),i.fill()}i.restore()}for(let l=0;l<4;l++){i.save(),i.translate(n*(l%2),n*(l>>1)),i.scale(n,n);let h=[],c=[6,8,5,7][l],u=l===1?.638:.7;for(let d=0;d<c;d++){let p=(d&1?1:-1)*(.12+1.167*e()),v=.221+.211*e(),y=.5+Mt(p)*v,g=u-.161-It(p)*v*.971,f=3.41+1.93*e()+.34*(l===1?1:0),M=.5,_=u+.136;for(let b=0;b<6;b++){let T=(b+1)/6,S=.5+(y-.5)*T+.04*(e()-.5),A=u+.136+(g-u-.136)*T+.04*(e()-.5);i.strokeStyle=b>3?"#904249":"#60372f",i.lineWidth=.0068-.0047*T,i.lineCap="round",i.beginPath(),i.moveTo(M,_),i.lineTo(S,A),i.stroke(),b>0&&e()<.43&&(i.fillStyle=s[e()*6|0],i.beginPath(),i.ellipse(S+.021*Mt(p),A-.023*It(p),.011,.036,p+.9*(e()-.5),0,Un*2),i.fill());for(let E=0;E<(b===0?1:2);E++){let x=S+(e()-.5)*.069,m=A+(e()-.5)*.075;if(x<.062||m<.065||x>.94||m>.939)continue;let w=(.019+.039*e())*(l===2?.779:1);h.push([x,m,w,e(),f+2.036*T+(e()-.47)*2.446])}M=S,_=A}}h.sort((d,p)=>d[4]-p[4]);for(let d of h)o(...d);i.restore()}}function H1(i){let t=ra(1280,1280),n=Zt(222,-97,9);function r(c,u,d,p,v){c.fillStyle=v,c.beginPath(),c.arc(u,d,p,0,Un*2),c.fill()}function s(c,u,d,p,v,y,g){c.strokeStyle=g,c.lineWidth=y,c.lineCap="round",c.beginPath(),c.moveTo(u,d),c.lineTo(p,v),c.stroke()}for(let c=0;c<2;c++){let u=ra(640),{branches:d,crowns:p}=i[c],v=c===2?V1:gf;u.translate(640*.5,640*.968),u.scale(640*.49,-640*.77);for(let[y,g,f,M]of d)s(u,y.x,y.y,g.x,g.y,f*1.78,"#412c2c"),s(u,y.x-f*.47,y.y,g.x-M*.47,g.y,f*.32,"#8b5841");for(let[y,g]of p.slice().sort((f,M)=>f[0].y-M[0].y)){let f=y.y*.49+y.x*-.308+n()*.61-.154;for(let M=0;M<39;M++){let _=n()*6.28,b=n()*g,T=It(_)*b,S=Mt(_)*b*.81;r(u,y.x+T,y.y+S,g*(.049+n()*.151),v[Wn(6.99*mr(f+S*1.94+n()*.41-.21))])}}t.drawImage(u.canvas,c%2*640,Wn(c/2)*640)}{let p=function(y,g,f,M,_,b){let T=M+(u()-.5)*.37,S=y+Mt(T)*f,A=g-It(T)*f;if(s(c,y,g,S,A,_,"#302c24"),b<4&&s(c,y-1.56,g,S-1.92,A,_*.31,"#726047"),b>=2&&d.push([S,A,23+21*u(),u()]),b<4)for(let E=0;E<(b<2?4:3);E++)p(S,A,f*(.58+.23*u()),T*.65+(u()-.45)*1.86,_*.58,b+1)},c=ra(640),u=Zt(993,7,9485);c.translate(640*.126,640*.063),c.scale(640*.748/512,640*.941/512);let d=[];s(c,252,512,250,378,14,"#393429"),p(250,404,112,-.189,12,0),p(249,384,121,.44,10,0),p(246,388,77,-.873,7,1),d.sort((y,g)=>g[1]-y[1]);let v=["#152927","#19362f","#233f2e","#334f32","#476137","#5d783c","#7e8d46","#9faa57"];for(let[y,g,f,M]of d){let _=.48+.17*(M-.5)+.4*(1-g/504)-.25*y/490;for(let b=0;b<83;b++){let T=6.28*u(),S=f*Math.sqrt(u()),A=y+S*It(T),E=g+S*Mt(T)*.863,x=_+(u()-.5)*.36-(E-g)/f*.194-(A-y)/f*.104;r(c,A,E,f*(.056+.133*u()),v[Wn(7.99*mr(x))])}}t.drawImage(c.canvas,0,640)}let a=ra(640);a.scale(640/512,640/512),s(a,255,497,255,23,9,"#382920");for(let c=0;c<62;c++){let u=c/62,d=422-402*u,p=(.21+n()*.6)*(1-u*.93)**.72,v=c%2?1:-1;for(let y=0;y<32;y++){let g=y/32,f=255+g*v*244*p,M=d+32*p*Mt(3*g)+13*(n()-.5),_=(1-g*.64)*34*(1.2-u*.91),b=["#122d2b","#10352e","#204330","#30563b","#416443","#52784f"][Wn(5.999*mr(.17*u+n()*.86))];s(a,f,M,f+(n()-.36)*23*v*(1-.6*u),M+_*(1.24*n()-.35),3.6*(1-.44*u),b)}}t.drawImage(a.canvas,640,640);let o=ra(1024);G1(o,n,gf,512);let l=new Cn(t.canvas),h=new Cn(o.canvas);return l.premultiplyAlpha=!0,h.premultiplyAlpha=!0,h.anisotropy=4,{map:l,sprig:h}}var W1=`
#ifdef SPRIG
attribute vec4 lowerA,lowerB,highA,highB;
float incidentSun(vec3 localSun){
 // Interpolate the eight compass directions at two elevations in branch space.
 vec2 u=localSun.xz;
 vec2 r=vec2(u.x+u.y,u.y-u.x)*.707106781;
 vec4 a=max(vec4(u.x,r.x,u.y,r.y),vec4(0.));
 vec4 b=max(vec4(-u.x,-r.x,-u.y,-r.y),vec4(0.));
 a*=a;b*=b;
 a*=a;b*=b;
 a=a*a+.00024;b=b*b+.00024;
 float climb=smoothstep(.126,.855,localSun.y);
 return (dot(a,mix(lowerA,highA,climb))+dot(b,mix(lowerB,highB,climb)))/dot(a+b,vec4(1.));
}
#endif

attribute vec4 place;
attribute vec3 orientation;
varying float appearance;
attribute vec3 col;
varying vec3 C;
varying vec2 st;
varying float d;
uniform float clock;
uniform float daytime;
uniform vec3 orb;
void main(){
 vec3 a=position;
 float m=orientation.z;
 float R=distance(place.xyz,cameraPosition*1000.);
 appearance=1.-smoothstep(mix(83.,223.,m),mix(131.,364.,m),R);
 float age=sin(.213*place.x+.735*place.z+place.w*.67);
 float donor=sin(.653*place.x-.123*place.z+.71);
 // A mature spreading crown and younger upright trees. Preserve the stem pivot.
 a.xz*=vec2(1.092+.192*age,.995+.081*age-.105*donor);
 a.y*=.976-.119*age+.047*donor;
 a.x+=.099*donor*a.y+.061*age*a.z;
 a.y+=a.x*donor*.126;
 a.xz*=.931+.208*abs(orientation.y);
 a.xz=mat2(orientation.x,-orientation.y,orientation.y,orientation.x)*a.xz;
 vec3 P=place.xyz+place.w*a;
 C=col;st=uv;
 #ifdef SPRIG
 // Each cluster is built in branch space, not aligned to the lens.
 float outer=smoothstep(.219,.648,length(a.xz)*.83+.393*a.y);
 float direct=dot(normalize(vec3(a.x,.66*(a.y-.518),a.z)),normalize(orb));
 float upper=clamp(a.y+.286*outer,.0,1.);
 float k=dot(a,vec3(.83,.643,-.292));
 float ruffle=.42*sin(19.*k+12.*a.x)+.351*sin(20.*a.z+21.*a.y)+.195*sin(38.*k);
 float tone=sin(orientation.y*7.37)+.74*orientation.x;
 vec3 localSun=vec3(orb.x*orientation.x-orb.z*orientation.y,orb.y,orb.x*orientation.y+orb.z*orientation.x);
 float open=incidentSun(localSun);
 float top=smoothstep(.086,.924,outer*.369+upper*.472+.247*col.b);
 float highsun=smoothstep(.035,.445,orb.y);
 float clearSun=highsun*mix(.14,1.,open);
 float visibleSky=clamp(.218*upper+.101*outer+.693*col.b,.0,1.);
 float angle=smoothstep(-.79,1.,direct+.127*ruffle);
 float backLight=pow(max(.0,-direct),2.)*outer;
 float closeShade=smoothstep(.0,.255,col.b);
 // Cool sky, bounced light and a warm key. Keep the transitions soft.
 vec3 ambient=mix(vec3(.433,.476,.557),vec3(.809,.834,.911),visibleSky);
 ambient+=vec3(.054,.036,.018)*(1.-upper)*closeShade;
 vec3 sunlit=mix(vec3(.88,.641,.419),vec3(.669,.622,.509),smoothstep(.16,.816,orb.y));
 float shading=clamp(.29+.719*angle+.152*ruffle+.112*top,.016,1.17);
 float trans=(.182+.269*highsun)*backLight*(.28+.72*open);
 vec3 irradiance=ambient+sunlit*(clearSun*shading+trans);
 vec3 pigment=vec3(1.016-.018*tone,1.021+.029*tone,1.014+.021*tone);
 C=irradiance*pigment*(.94+.056*col.r+.075*col.g+.067*ruffle+.046*uv.y);
 C+=vec3(.012,.003,.005)*col.g;
 C*=vec3(1.051+.038*donor,1.0+.046*age,.941+.023*age-.014*donor);
 C*=1.+.046*age-.063*donor;
 st=uv;
 #endif
 C*=mix(vec3(1.,.863,.831),vec3(1.02,1.01,.988),daytime);
 vec2 p0=place.xz-vec2(-16920.,8480.);
 float coverSun=.55+.195*sin(.0075*p0.x-.0101*p0.y+.983)+.127*cos(.00508*p0.x+.00229*p0.y+2.23)+.14*sin(.0149*p0.x+.00657*p0.y+.64);
 C*=mix(vec3(.843,.876,.956),vec3(1.1,1.052,.994),smoothstep(.29,.87,coverSun));
 d=length(P*.001-cameraPosition);
 gl_Position=projectionMatrix*viewMatrix*vec4(P*.001,1.);
}`,X1=`
uniform sampler2D petals,atlas,powder;
varying float appearance;
uniform vec3 floraLight;
varying vec3 C;
varying vec2 st;
varying float d;
void main(){
 if(appearance<.006)discard;
 vec3 color=C;
 #ifdef SPRIG
 vec4 brush=texture2D(petals,st);
 if(brush.a<.046)discard;
 vec3 bloom=brush.rgb/max(.079,brush.a);
 bloom+=vec3(.013,.018,.034);
 float value=dot(bloom,vec3(.333,.526,.141));
 bloom=mix(vec3(value),bloom,.853);
 color*=bloom;
 color=color/(1.+max(0.,color.r-.846)*.762);
 #else
 // Cylindrical UVs follow the cambium as each limb turns, with dark
 // vertical furrows and paler, broken transverse rows of lenticels.
 vec2 v=st*7.27;
 vec3 fine=texture2D(atlas,v*vec2(.826,.391)).rgb;
 vec3 fleck=texture2D(powder,v*vec2(.49,.227)+.04*(fine.gb-.5)).rgb;
 vec3 lichen=texture2D(atlas,v*vec2(.337,.264)).rgb;
 vec3 lines=texture2D(atlas,v*vec2(2.2,.457)+.048*(fine.gb-.5)).rgb;
 float tonal=clamp(.988+.628*(fine.g-.47)+.61*(fleck.r-.536)+.49*(lichen.r-.5),.38,1.453);
 float notch=(1.-smoothstep(.19,.38,lines.g-.041+.2*fine.g))*.52;
 float scuff=smoothstep(.536,.692,.525*lichen.g+.209*lines.b+.277*fleck.r);
 float stripe=smoothstep(.61,.782,texture2D(atlas,v*vec2(.373,2.28)+.018*lichen.rg).g)*smoothstep(.47,.696,fine.g);
 color*=tonal*(1.-notch);
 color=mix(color,vec3(.56,.554,.462)*tonal,.398*scuff);
 color+=vec3(.167,.133,.105)*stripe;
 
 #endif
 float mask=1.;
 #ifdef SPRIG
 mask=smoothstep(.064,.646,brush.a);
 #endif
 gl_FragColor=vec4(mix(color,vec3(.48,.64,.71),d*.14)*floraLight,mask*appearance);
}`;function vf(i,e,t){let n=Array.from({length:4},()=>[]),r=[],s=[],a=[],o=[],l=(u,d,p=0,v=0)=>{r.push(...u.toArray()),o.push(...d),a.push(p,v)};if(t){let u=Zt(85,190,383);for(let[d,p,v,y,g,f]of i.crowns){let M=[bi(1,v*.27+d.y*.69-d.x*.315),u(),g],_=u()*2*Un,b=y.clone().cross(Gi(.72,.221,-.383)).normalize(),T=y.clone().cross(b);for(let S=0;S<2;S++){let A=_+S*Un*.47,E=b.clone().multiplyScalar(It(A)).addScaledVector(T,Mt(A)),x=y.clone().addScaledVector(E.clone().cross(y),.87*u()-.426).normalize(),m=r.length/3,w=Math.floor(u()*4);for(let[R,D]of[[0,0],[1,0],[0,1],[1,1]]){let L=d.clone().addScaledVector(E,(R-.5)*p*(1.436+.23*M[0])).addScaledVector(x,(D-.256)*p*(1.649+.178*M[0]));for(let z=0;z<4;z++){let U=z*4;n[z].push(f[U],f[U+1],f[U+2],f[U+3])}l(L,M,((w&1)+R)/2,((w>>1)+D)/2)}s.push(m,m+1,m+2,m+1,m+3,m+2)}}}else{let u=Gi(0,1,0);for(let{line:d,order:p,noise:v}of i.strands){let y=[16,11,7,5,3][p],g=null,f=0,M=v*62.877;for(let _=0;_<d.length;_++){let[b,T]=d[_],S=d[Math.max(0,_-1)][0],E=d[Math.min(d.length-1,_+1)][0].clone().sub(S).normalize();g===null?g=E.clone().cross(Gi(.89,.307,.217)).normalize():g.addScaledVector(E,-g.dot(E)).normalize();let x=E.clone().cross(g),m=r.length/3;f+=_!==0?b.distanceTo(S):0;for(let w=0;w<=y;w++){let R=w/y,D=R*Un*2,L=g.clone().multiplyScalar(Mt(D)).addScaledVector(x,It(D)),z=.081*Math.sin(5*D+f*17+M)+.065*It(3*D+M-f*15)+.036*Mt(D*7+M+33*f),U=T*(1+z)*(p===0?1.058:1),F=b.clone().addScaledVector(L,U),N=.69+.31*L.y-.19*L.x-.081*L.z+z+.101*Mt(3.3*M),Y=(.67+.32*bi(1,1.41*F.y))*Math.max(.391,N),$=[.396*Y+.042,.331*Y+.018,.283*Y+.017];if(p>=3&&($=[.335*Y+.073,.254*Y+.05,.201*Y+.044]),l(F,$,R*Un*2*d[0][1]+v*5,f+v*1.3),_>0&&w<y){let ie=m+w;s.push(ie-y-1,ie-y,ie,ie-y,ie+1,ie)}}}}}let h=new Pt;if(h.setAttribute("position",new We(r,3)),h.setIndex(s),h.setAttribute("uv",new We(a,2)),h.setAttribute("col",new We(o,3)),t)for(let[u,d]of["lowerA","lowerB","highA","highB"].entries())h.setAttribute(d,new Rs(n[u],4,!0));let c=new nt(h,new it({uniforms:e,side:mt,alphaToCoverage:!0,defines:t?{SPRIG:1}:{},vertexShader:W1,fragmentShader:X1}));return c.frustumCulled=!1,c}var xf=`
uniform float daytime;
uniform vec3 orb;
attribute vec4 place;
attribute vec4 traits;
varying vec4 crown;
varying float distantWeight;
varying vec2 st;
varying vec3 C;
varying float d;
void main(){
 vec3 p=place.xyz;
 float dist=length(p-cameraPosition*1000.);
 float distL=length((p-cameraPosition*1000.)*vec3(1.,.79,1.));
 float fade=1.-smoothstep(.745*traits.w,traits.w,distL);
 float size=place.w*fade*(1.-smoothstep(4.61,5.16,cameraPosition.y));
 #ifdef WOODLAND
  size=place.w*smoothstep(937.,2350.,distL)*(1.-smoothstep(4270.,6700.,distL));
  size*=1.-smoothstep(5.32,6.45,cameraPosition.y);
 #endif
 float tree=traits.x;
 float graft=1.-step(.015,abs(3480.-traits.w));
 distantWeight=traits.z<0.?smoothstep(mix(83.,223.,graft),mix(131.,364.,graft),dist):1.;
 float leaf=step(1.5,tree);
 float fir=step(2.5,tree);
 float width=mix(mix(1.98,1.72,leaf),.986,fir)*size*traits.y;
 float theta=traits.y*24.57+position.x;
 float age=sin(.213*place.x+.735*place.z+place.w*.67);
 float donor=sin(.653*place.x-.123*place.z+.71);
 width*=1.+(1.-leaf)*(.054+.172*age);
 size*=1.+(1.-leaf)*(-.024-.112*age+.047*donor);
 vec3 right=vec3(cos(theta),0.,sin(theta));
 vec3 up=vec3(0.,1.,0.);
 float tilt=position.y*(1.-.336*fir)*(position.y>1.?.90:1.);
 up=vec3(-right.z*sin(tilt),cos(tilt),right.x*sin(tilt));
 float center=.632-.106*fir;
 p+=right*(uv.x-.5)*width+up*(uv.y-.04-center)*size*1.29+vec3(0.,size*1.29*(center-.022),0.);
 crown=vec4((p-place.xyz)/max(.055,size)-vec3(0.,center*1.13,0.),fir);
 st=vec2(mod(tree,2.),1.-floor(.5*tree))*.5+clamp(uv,.006,.994)*.5;
 d=dist*.001;
 C=mix(vec3(1.,.78,.766),vec3(1.,.971,.99),daytime)*abs(traits.z);
 C*=mix(vec3(.97,.957,.943),vec3(.921,.965,.938),leaf);
 C*=mix(vec3(1.),mix(vec3(.801,.893,.976),vec3(1.14,1.055,.93),fract(13.8*traits.y+.32)),leaf);
 C*=.602+.407*uv.y;
 if(tree<1.5){
   float strain=sin(traits.y*31.65+.57);
   C*=vec3(1.049+.023*strain+.038*donor,1.+.06*strain+.046*age,.937+.051*strain+.024*age-.014*donor);
   C*=1.+.046*age-.063*donor;
 }
 vec2 p0=place.xz-vec2(-16920.,8480.);
 float coverSun=.55+.195*sin(.0075*p0.x-.0101*p0.y+.983)+.127*cos(.00508*p0.x+.00229*p0.y+2.23)+.14*sin(.0149*p0.x+.00657*p0.y+.64);
 C*=mix(vec3(.843,.876,.956),vec3(1.1,1.052,.994),smoothstep(.29,.87,coverSun));
 C*=mix(vec3(.941,.956,.973),vec3(1.),leaf);
 gl_Position=projectionMatrix*viewMatrix*vec4(p*.001,1.);
}`,yf=`
uniform vec3 orb;
uniform sampler2D treeAtlas;
varying vec4 crown;
varying float distantWeight;
uniform vec3 floraLight;
varying vec2 st;
varying vec3 C;
varying float d;
void main(){
 vec4 s=texture2D(treeAtlas,st);
 if(s.a<.17||distantWeight<.006)discard;
 vec3 natural=s.rgb*C/max(.55,s.a);
 // Reconstruct a convex crown volume and its irregular rim at the fragment.
 vec3 at=crown.xyz;
 float conifer=crown.w;
 float luminance=dot(s.rgb,vec3(.25,.61,.14))/max(.251,s.a);
 float radius=length(at.xz);
 float outer=clamp(mix(1.18,1.69,conifer)*radius+1.511*max(0.,at.y),0.,1.);
 float height=smoothstep(-.296,.457,at.y);
 float exposed=smoothstep(.127,.863,luminance*.576+(.151+outer*.543+height*.325));
 vec3 n=normalize(vec3(at.x,mix(.998,.57,conifer)*at.y+.056,at.z)+vec3(.011,.0,.012));
 float side=smoothstep(-.29,.936,dot(n,orb)+.436*(luminance-.366));
 float altitude=smoothstep(.039,.394,orb.y);
 float warm=1.-smoothstep(.201,.847,orb.y);
 vec3 key=mix(vec3(.602,.571,.466),vec3(.817,.607,.411),warm);
 vec3 sky=mix(vec3(.556,.615,.742),vec3(.885,.935,.994),clamp(height*.452+exposed*.489+.129*luminance,.0,1.));
 vec3 sunlight=sky+key*((.151+.849*exposed)*(.222+.832*side));
 vec3 noon=mix(vec3(.844,.93,1.036),sunlight,altitude);
 natural*=mix(vec3(1.),noon,1.-smoothstep(2.71,5.1,d));
 natural=mix(vec3(dot(natural,vec3(.26,.57,.17))),natural,.862);
 vec3 color=mix(natural,vec3(.369,.478,.588),min(.58,d*.139+.006));
 #ifdef WOODLAND
 color=mix(natural,vec3(.358,.491,.606),min(.59,.108*d+.052));
 #else
 color=mix(color,vec3(.452,.592,.733),.206*smoothstep(.35,2.92,d));
 #endif
 gl_FragColor=vec4(color*floraLight,smoothstep(.16,.66,s.a)*distantWeight);
}`;function us(i,e,t,n){let r=new Ot(new Float32Array(n*i),i);return r.setUsage(oc),e.setAttribute(t,r),r}function bf(i,e,t,n){let r=[kc(2),kc(7),kc(12)],{map:s,sprig:a}=H1(r);e.treeAtlas={value:s},e.petals={value:a};let o=new Pt,l=[],h=[],c=[];for(let xe=0;xe<3;xe++){for(let te=0;te<4;te++)l.push(xe*Un/3,xe===2?1.085:0,0);h.push(0,0,1,0,0,1,1,1),c.push(...[0,1,2,1,2,3].map(te=>te+4*xe))}o.setAttribute("position",new We(l,3)),o.setAttribute("uv",new We(h,2)),o.setIndex(c);let u=new nt(o,new it({uniforms:e,vertexShader:xf,fragmentShader:yf,alphaToCoverage:!0,side:mt})),d=233e3,p=us(4,o,"place",d),v=us(4,o,"traits",d);u.frustumCulled=!1,u.visible=!1,i.add(u);let y=[],g=new it({uniforms:e,vertexShader:xf,fragmentShader:yf,defines:{WOODLAND:1},alphaToCoverage:!0,side:mt});for(let xe=-2;xe<9;xe++)for(let te=-15;te<-5;te++){let de=te*1500,pe=xe*1500,P=Zt(te,xe,9178),C=[],k=[];for(let ce=0;ce<5360;ce++){let re=de+1500*P(),ve=pe+1500*P(),ze=t(re,ve);if(ze<2620||ze>4250||n(re,ve,1)>.283||n(re,ve,0)*640-165<13)continue;let he=n(re,ve,2),_e=Mt(re*.026-ve*.018)+.58*It(ve*.061-re*.014)+.71*It(.007*re+.003*ve),Ne=mr(.087+.91*he+.133*_e+.18*It(.024*ve+.017*re))*mr((4210+90*_e-ze)*.00294);if(P()>Ne||_i(t(re+16,ve)-t(re-16,ve),t(re,ve+16)-t(re,ve-16))/32>1.11)continue;let Se=(14.2+16.8*P())*(.66+.41*Ne);C.push(re,ze-.9,ve,Se),k.push(P()<.912?3:2,.781+.384*P(),.662+.43*P(),6970)}if(!C.length)continue;let W=C.length/4,V=new Pt;V.setAttribute("position",o.attributes.position),V.setAttribute("uv",o.attributes.uv),V.setIndex(o.index),V.setAttribute("place",new Ot(new Float32Array(C),4)),V.setAttribute("traits",new Ot(new Float32Array(k),4)),V.instanceCount=W,V.setDrawRange(0,12),V.boundingSphere=new Ut(new G(.001*de+.75,3.46,.001*pe+.75),1.52);let ne=new nt(V,g);ne.visible=!1,i.add(ne),y.push({m:ne,x:de+750,z:pe+750})}let f=r.slice(0,2).map(xe=>{let te=[vf(xe,e,!1),vf(xe,e,!0)];for(let de of te)us(4,de.geometry,"place",96),us(3,de.geometry,"orientation",96),de.visible=!1,de.instances=[];return te});function M(xe,te){let de=xe.instances,pe=xe.geometry;for(let P=0;P<te;P++){if(!de[P]){let ze=new Pt;for(let[_e,Ne]of Object.entries(pe.attributes))_e!=="place"&&_e!=="orientation"&&ze.setAttribute(_e,Ne);ze.setIndex(pe.index),us(4,ze,"place",1),us(3,ze,"orientation",1),ze.instanceCount=1,ze.boundingSphere=new Ut;let he=new nt(ze,xe.material);he.matrixAutoUpdate=!1,i.add(he),de[P]=he}let C=de[P],k=C.geometry,W=pe.attributes.place,V=pe.attributes.orientation,ne=W.getX(P),ce=W.getY(P),re=W.getZ(P),ve=W.getW(P);C.visible=!0,k.attributes.place.setXYZW(0,ne,ce,re,ve),k.attributes.place.needsUpdate=!0,k.attributes.orientation.setXYZ(0,V.getX(P),V.getY(P),V.getZ(P)),k.attributes.orientation.needsUpdate=!0,k.boundingSphere.center.set(ne*.001,(ce+.625*ve)*.001,re*.001),k.boundingSphere.radius=.00202*ve+72e-5}for(let P=te;P<de.length;P++)de[P].visible=!1}let _=[[-16915,8457,8.66,1],[-16927,8450,6.5,0],[-16917,8433,5.8,1],[-16892,8477,6.72,0],[-16881,8460,4.9,1],[-16871,8455,6.42,1],[-16914,8400,6.7,1],[-16955,8514,6.6,0],[-16968,8511,7.9,1],[-16986,8497,8.62,0],[-16946,8550,7.42,0],[-16813,8354,4.3,1],[-16991,8635,8.1,1],[-17026,8540,8.6,1],[-17024,8551,5.7,1],[-17010,8512,5.6,1],[-17019,8521,7.4,0],[-17025,8516,4.8,0],[-16992,8484,7.7,1],[-16976,8501,5,1],[-16984,8444,6.6,0],[-16968,8429,7.2,0],[-16976,8421,5.5,1],[-16953,8421,6.9,1],[-16912,8382,7.6,1],[-16904,8386,6.4,0],[-16920,8373,7.2,0],[-16886,8374,6.9,1],[-16894,8369,6.9,0],[-16898,8351,5,0],[-16852,8357,6.5,1],[-16835,8345,6.2,1],[-16848,8366,4.3,0],[-16953,8542,4.2,1],[-16954,8574,4.55,1],[-16994,8598,6.2,1],[-16980,8611,7.3,0],[-16988,8614,5.6,1],[-16989,8625,4.6,0],[-17043,8567,6.4,1],[-17054,8568,6.3,0],[-17055,8558,5.8,1],[-17018,8493,7.1,1],[-17005,8484,7.6,0],[-17018,8464,6.8,1]].filter(([xe,te])=>n(xe,te,0)*640-165>7).map(([xe,te,de,pe])=>({x:xe,z:te,h:de*(.928+.523*Zt(xe,te,12)()),type:pe,y:t(xe,te),r:Zt(xe,te,711)(),light:1.08,main:!0,limit:3480})),b=new Map,T=240;function S(xe,te){let de=Zt(xe,te,117),pe=xe*T,P=te*T,C=[];for(let k=0;k<583;k++){let W=pe+T*de(),V=P+T*de(),ne=de(),ce=de(),re=de(),ve=.83+.33*de(),ze=de(),he=n(W,V,0)*640-165;if(he<11)continue;let _e=t(W,V);if(_e>4090||_e<2010)continue;let Ne=n(W,V,2),Be=n(W,V,1);if(Ne<.16&&he>47)continue;let Se=t(W+6,V)-t(W-6,V),Ge=t(W,V+6)-t(W,V-6),ke=_i(Se,Ge)/12,je=Mt(.029*W+.015*V+.26*Mt(.33*V))+.65*It(.081*V-.02*W)+.42*Mt(.113*W-.093*V),X=Be>.31&&ke<.235&&_e<3260,we=3,le=7.8+ne*17.4;if(he<18+24*Math.max(0,je+.54)&&ke<.65){if(ze>.551||_e>3560||(we=ce<.654?2:3,le=1.61+ne*(we===2?8.94:12.71),_i(W+16920,V-8480)<110||V>8310&&V<8550&&W>-16968&&W<-16750))continue}else if(X){if(ze>.453*mr((je-.075)*1.3)+.009||(we=ce<.258?0:ce<.48?1:2,le=we===2?2.47+ne*8.97:2.45+ne*6.4,_i(W+16920,V-8480)<120||V>8310&&V<8550&&W>-16968&&W<-16750))continue;if(V>7900&&V<9050){let He=mr((8500-V)/310),yt=-16914+He*144-.24*cl(0,V-8500);if(mf(W-yt)<37)continue}}else{let He=Ne*(.87+.27*je);if(ze>He||ke>1.19)continue;_e<3490&&ce<.327&&(we=2,le=5+ne*12),ke>.68&&(le*=.77)}let Ae=(re*263.296+ce*113.254)%1,Me=1440+2050*Ae*Ae;C.push({x:W,z:V,y:_e-.118,h:le,type:we,r:re,light:ve,limit:Me})}return C}let A,E,x,m,w,R,D,L=0,z=[],U=[],F=-1,N=-1;function Y(xe,te,de,pe=!1){let P=Wn(xe/T),C=Wn(te/T),k=Math.ceil(de/T),W=new Set;z=[],U=[{items:_}],L=_.length;for(let V=C-k;V<=C+k;V++)for(let ne=P-k;ne<=P+k;ne++){let ce=(ne+.5)*T,re=(V+.5)*T,ve=_i(ce-xe,re-te);if(ve>de||ce<-23200||ce>-7550||re<-15030||re>16200||t(ce,re)>4450||n(ce,re,2)<.01)continue;let ze=ne*1e3+V,he={i:ne,j:V,d:ve,id:ze,items:b.get(ze)};W.add(ze),U.push(he),he.items?L+=he.items.length:z.push(he)}if(!pe)for(let V of b.keys())W.has(V)||b.delete(V);z.sort((V,ne)=>ne.d-V.d)}function $(xe,te=!1){let de=performance.now();for(;z.length;){let pe=z[z.length-1];if((te||pe.d>435)&&performance.now()-de>xe)break;let P=z.pop();P.items=S(P.i,P.j),b.set(P.id,P.items),L+=P.items.length}}Y(-16920,8480,4030,!0);let ie=!1,Q=new Rt(3072,3072,{format:ki,depthBuffer:!1,stencilBuffer:!1,minFilter:Ct,magFilter:Ct}),me=new $n(-1,1,1,-1,0,1),K=new En,j=new Pt;j.setAttribute("position",new We([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),j.setIndex([0,1,2,1,3,2]),j.setAttribute("place",p),j.setAttribute("traits",v),e.shadeMap={value:Q.texture},e.shadeSize={value:4608},e.shadeOrigin={value:new tt(-19200,6144)},e.shadePilot={value:new G};let oe=new nt(j,new it({uniforms:e,depthTest:!1,depthWrite:!1,blending:Oi,transparent:!0,vertexShader:`
 attribute vec4 place,traits;
 varying vec2 circle;
 varying float amount;
 uniform vec2 shadeOrigin;
 uniform vec3 shadePilot;
 uniform float shadeSize;
 void main(){
   circle=position.xy;
   float fir=step(2.5,traits.x);
   float radius=place.w*mix(.873,.583,fir);
   vec2 cen=place.xz+place.w*vec2(.048,.033);
   vec2 uv=(cen+position.xy*vec2(1.12,.966)*radius-shadeOrigin)/shadeSize;
   gl_Position=vec4(uv*2.-1.,0.,1.);
   float d=length((place.xyz-shadePilot)*vec3(1.,.79,1.));
   amount=(1.-smoothstep(.63*traits.w,traits.w,d))*mix(.951,.75,fir);
 }`,fragmentShader:`
 varying vec2 circle;
 varying float amount;
 void main(){
   float k=dot(circle,circle);
   float mask=amount*(1.-smoothstep(.032,.982,k))*(.57+.43*exp(-6.24*k));
   gl_FragColor=vec4(mask,0.,0.,1.);
 }`}));oe.frustumCulled=!1,K.add(oe);function H(xe,te,de,pe,P){A=te,E=pe,F=L,N=P,e.shadeOrigin.value.set(384*Math.round(te/384)-2304,384*Math.round(pe/384)-2304),e.shadePilot.value.set(te,de,pe),j.instanceCount=P;let C=xe.getRenderTarget(),k=xe.getClearColor(new at),W=xe.getClearAlpha();xe.setRenderTarget(Q),xe.setClearColor(0,1),xe.clear(),xe.render(K,me),xe.setRenderTarget(C),xe.setClearColor(k,W)}let ee=new Rt(1536,1536,{format:ki,depthBuffer:!1,stencilBuffer:!1,minFilter:Ct,magFilter:Ct});e.bower={value:ee.texture};let ge=new En,fe=new Pt;fe.setAttribute("position",j.attributes.position),fe.setIndex(j.index);let Pe=[],Te=[],Le=r.slice(0,2).map(xe=>{let te=new Map;for(let[de,pe]of xe.crowns){let P=Wn(de.x*12)+Wn(de.y*12)*51+Wn(de.z*12)*2601;te.has(P)||te.set(P,{p:Gi(0,0,0),w:0,n:0});let C=te.get(P);C.p.add(de),C.w+=pe*pe,C.n++}return[...te.values()].map(({p:de,w:pe,n:P})=>[de.multiplyScalar(1/P),.065+.54*_f(pe/P),bi(.198,.025+.024*P)])});for(let xe of _){let{x:te,z:de,h:pe,type:P,r:C}=xe,k=C*6.28,W=(t(te+8,de)-t(te-8,de))/16,V=(t(te,de+8)-t(te,de-8))/16,ne=Mt(.213*te+.735*de+pe*.67),ce=Mt(.653*te-.123*de+.71),re=(ve,ze,he)=>{let _e=ve.x*(1.092+.192*ne),Ne=ve.z*(.995+.081*ne-.105*ce),Be=ve.y*(.976-.119*ne+.047*ce);_e+=.099*ce*Be+.061*ne*Ne,Be+=_e*ce*.126;let Se=.931+.208*mf(Mt(k)),Ge=pe*Se*(It(k)*_e+Mt(k)*Ne),ke=pe*Se*(-Mt(k)*_e+It(k)*Ne);Pe.push(te+16920+Ge,Be*pe-W*Ge-V*ke,de-8480+ke,cl(.34,pe*ze)),Te.push(W,V,he)};for(let ve of Le[P])re(...ve);for(let[ve,ze,he]of r[P].branches)he>.0125&&re(ve,.021+he,.13)}fe.setAttribute("clusterPos",new Ot(new Float32Array(Pe),4)),fe.setAttribute("gradient",new Ot(new Float32Array(Te),3)),fe.instanceCount=Pe.length/4;let O=new nt(fe,new it({uniforms:e,depthWrite:!1,depthTest:!1,blending:Oi,transparent:!0,vertexShader:`
 attribute vec4 clusterPos;
 attribute vec3 gradient;
 uniform vec3 orb;
 varying vec2 pointUV;
 varying float weight;
 void main(){
   pointUV=position.xy;
   float height=max(.325,orb.y-dot(orb.xz,gradient.xy));
   float distanceFromCanopy=clusterPos.y/height;
   vec2 center=clusterPos.xz-orb.xz*distanceFromCanopy;
   float spread=clusterPos.w+.017*max(0.,distanceFromCanopy);
   vec2 at=center+position.xy*spread;
   gl_Position=vec4(at/288.,0.,1.);
   weight=gradient.z*min(1.,clusterPos.w/spread);
 }`,fragmentShader:`
 varying vec2 pointUV;
 varying float weight;
 void main(){
   float r=dot(pointUV,pointUV);
   gl_FragColor=vec4(weight*(1.-smoothstep(.02,.961,r)),0.,0.,1.);
 }`}));O.frustumCulled=!1,ge.add(O);let Ke=new G(0,-100,0);function Oe(xe,te,de,pe){if(!xe||de>4700||_i(te+16920,pe-8480)>3300||Ke.equals(e.orb.value))return;Ke.copy(e.orb.value);let P=xe.getRenderTarget(),C=xe.getClearColor(new at),k=xe.getClearAlpha();xe.setRenderTarget(ee),xe.setClearColor(0,1),xe.clear(),Ke.y>.065&&xe.render(ge,me),xe.setRenderTarget(P),xe.setClearColor(C,k)}return function(te,de,pe,P){Oe(P,te,de,pe);for(let ce of y)ce.m.visible=de<6451&&(te-ce.x)**2+(pe-ce.z)**2<7820**2;if(de>5160||te<-25200||te>-5200||pe<-17520||pe>19e3){if(ie||($(1.35,!0),z.length||(ie=!0)),u.visible){u.visible=!1;for(let ce of f)for(let re of ce)M(re,0);R=null}return}if(ie=!0,_i(te-x,pe-m,de-w)<10&&u.visible&&!z.length)return;x=te,m=pe,w=de,(R==null||_i(te-R,pe-D)>315)&&(R=te,D=pe,Y(te,pe,4030)),z.length&&$(2.24);let C=[],k=0,W=[0,0];for(let ce of U)if(ce.items)for(let re of ce.items){let ve=re.x-te,ze=re.z-pe,he=re.y-de,_e=ve*ve+he*he+ze*ze;if(_e-.3759*he*he>(re.limit+64)**2)continue;let Ne=re.main?376:143;if(re.type<2&&_e<Ne*Ne&&W[re.type]<96){re.close=!0;let Be=W[re.type]++;for(let Se of f[re.type])Se.geometry.attributes.place.setXYZW(Be,re.x,re.y,re.z,re.h),Se.geometry.attributes.orientation.setXYZ(Be,It(re.r*6.28),Mt(re.r*6.28),re.main?1:0);if(_e<(re.main?204:66)**2){C.push(re);continue}}else re.close=!1;k<d-196&&(p.setXYZW(k,re.x,re.y,re.z,re.h),v.setXYZW(k,re.type,.784+.432*re.r,re.close?-re.light:re.light,re.limit),k++)}for(let[ce,re]of f.entries())for(let ve of re)M(ve,W[ce]),ve.geometry.attributes.place.needsUpdate=ve.geometry.attributes.orientation.needsUpdate=!0;let V=k;for(let ce of C)p.setXYZW(V,ce.x,ce.y,ce.z,ce.h),v.setXYZW(V++,ce.type,1,ce.light,ce.limit);p.clearUpdateRanges(),v.clearUpdateRanges(),p.addUpdateRange(0,V*4),v.addUpdateRange(0,V*4),o.instanceCount=k,p.needsUpdate=v.needsUpdate=!0,u.visible=!0;let ne=z.length&&F!==L&&V!==N;P&&(A==null||ne||_i(te-A,pe-E)>116||!z.length&&F!==L)&&H(P,te,de,pe,V)}}var Vc=`
uniform sampler2D canopyMap;
uniform sampler2D banks,waterView,paletteMap;
uniform mat4 waterPV;
uniform vec3 waterData;
uniform sampler2D powder,fieldTex;
uniform vec3 groundTint;
uniform sampler2D shadeMap,bower;
uniform vec2 shadeOrigin;
uniform float shadeSize;
float sand(vec2 p){return fract(sin(dot(p,vec2(8.893,54.234)))*32176.129);}
vec3 flowing(vec3 P,float edge,float dist,vec3 bed,float clearSun){
 // A slowly turning flow field in metres. Advection is continuous across each braid.
 vec2 p=P.xz*1000.-vec2(-16708.,8136.);
 vec2 flow=normalize(vec2(.586,-.82));
 vec2 side=vec2(-flow.y,flow.x);
 vec2 q=vec2(dot(side,p),dot(flow,p));
 q.x+=32.*sin(q.y*.0043+.3)+10.*cos(q.y*.00847-.23);
 q.y+=3.3*sin(q.x*.026+1.78)+.973*cos(q.y*.0798+.021*q.x);
 float seconds=clock;
 vec2 adv=vec2(.088,-1.53)*seconds;
 vec3 bend=texture2D(atlas,q*vec2(.00164,.000863)+.000041*adv).rgb-.493;
 vec2 sw=q+vec2(29.8,37.2)*bend.rg+.31*adv;
 vec3 s=texture2D(atlas,sw*vec2(.00563,.00096)).rgb-.5;
 vec2 run=q+adv+vec2(8.4,7.3)*s.rb+vec2(18.7,13.4)*bend.rg;
 run.x+=sin(.104*run.y+.13*run.x+1.56*s.r+2.74*bend.g)*.69+.82*sin(run.y*.185+2.058*s.g);
 vec3 a=texture2D(atlas,run*vec2(.0266,.0053)+.09*bend.rb).rgb-.5;
 vec3 b=texture2D(atlas,(run-.61*adv)*vec2(.0319,.1168)+s.gr*.196).rgb-.5;
 vec3 c=texture2D(atlas,mat2(.924,.383,-.383,.924)*(run+.063*adv)*vec2(.1361,.355)).rgb-.5;
 vec3 d=texture2D(atlas,(q+.63*adv)*vec2(.553,1.136)+c.gr*.029).rgb-.5;
 vec2 surface=.103*a.xy+.348*b.gb+.681*c.rg+.62*d.rb;
 vec3 look=normalize(cameraPosition-P);
 float staticF=1.-smoothstep(.072,1.321,dist);
 float shoal=1.-smoothstep(2.5,30.,-edge+27.*bend.r+11.*s.r);
 float slope=.059+.039*staticF+.052*shoal+.05*smoothstep(-.15,.27,s.g);
 vec2 gradient=slope*(surface.x*side+.84*surface.y*flow);
 vec3 N=normalize(vec3(gradient.x,1.,gradient.y));
 vec3 refl=reflect(-look,N);
 float grazing=clamp(1.-max(.001,dot(look,N)),0.,1.);
 float fresnel=.021+.965*pow(grazing,5.);
 float sun=smoothstep(-.045,.257,orb.y)*(.16+.84*clearSun);
 float light=smoothstep(.034,.511,orb.y);
 // Suspended minerals scatter blue-grey light. Near the edges the bed can be seen
 // through a thinner warm layer, broken up by cobble bars and sand.
 float depth=smoothstep(0.,48.,-edge+16.*bend.g+3.*a.r);
 float silt=clamp(.504+.172*bend.b+.168*s.b+.242*bend.r+.149*a.g+.083*b.r,.0,1.);
 vec3 base=mix(vec3(.166,.307,.282),vec3(.355,.459,.417),silt);
 vec3 shallow=mix(vec3(.368,.436,.391),vec3(.411,.469,.408),silt);
 base=mix(shallow,base,depth*.797+.203);
 float sediment=smoothstep(-.042,.444,.59*s.g+.286*a.b+.545*bend.r+.182*c.b);
 base+=vec3(.039,.033,.023)*sediment;
 float fraction=(1.-smoothstep(1.,15.,-edge+6.*s.r+2.5*a.g+1.41*c.r));
 base=mix(base,bed*vec3(.761,.864,.902),.694*fraction);
 base*=floraLight*mix(vec3(.78,.841,.918),vec3(1.087,1.04,1.018),sun*(.72+.28*light));
 // Reproject the valley, including the actual mountain face and trees, into
 // one coherent reflection. Use a skylight fallback for terrain well beyond it.
 vec3 sky=horizon(refl);
 vec3 reflection=mix(vec3(.309,.386,.443)*floraLight,sky,.37+.352*smoothstep(.02,.41,refl.y));
 if(waterData.z>.001){
   vec4 clip=waterPV*vec4(P.x,waterData.x,P.z,1.);
   vec2 coord=clip.xy/max(clip.w,.00001)*.5+.5;
   vec2 offset=(.037+.081*staticF)*surface*vec2(.61,1.78);
   vec2 sampleAt=coord+offset;
   vec3 mirror=texture2D(waterView,clamp(sampleAt,.002,.998)).rgb;
   float crop=1.-smoothstep(.424,.496,max(abs(sampleAt.x-.5),abs(sampleAt.y-.5)));
   reflection=mix(reflection,mix(mirror*vec3(.972,.988,1.),sky,.176),crop*waterData.z*(1.-smoothstep(.732,2.577,dist)));
 }
 // Rough water broadens the sun's footprint. Narrow highlights ride individual ripples.
 float phase=max(.0,dot(normalize(refl),keyLight));
 float ridge=max(.0,dot(reflect(-look,vec3(.0,1.,.0)),keyLight));
 float broad=.14*pow(phase,24.)+.108*pow(ridge,46.);
 float sparkle=.541*pow(phase,337.)+1.38*pow(phase,1994.);
 vec3 specLight=mix(mix(vec3(1.,.767,.493),vec3(.96,.965,.987),light),vec3(.28,.36,.52),dark);
 float tiny=.5+.346*c.r+.212*b.b+.35*d.g+.083*a.r;
 float pulse=smoothstep(.39,.615,tiny)*smoothstep(.15,.83,grazing);
 float track=smoothstep(.388,.671,texture2D(atlas,run*vec2(.0264,.00297)+.09*bend.gb).b+.421*d.b);
 // The rougher the moving surface, the more the sky fills in the reflected banks.
 float shoreShade=1.-smoothstep(6.,58.,-edge+13.*bend.g+5.*s.b);
 float rills=clamp(.49+.426*b.g+.612*c.b+.646*d.g+.169*a.r,.0,1.);
 float sheen=smoothstep(.168,.856,rills);
 reflection=mix(reflection,sky,(.28+.285*sheen)*(.84-.66*shoreShade));
 vec3 water=mix(base,reflection,.129+.641*fresnel);
 float glints=smoothstep(.612,.762,.253*s.b+.798*c.g+.246*d.b+.22*b.g+.311*a.g+.421);
 water=mix(water,vec3(.764,.847,.855)*floraLight,min(.54,.072*pulse+.043*track+.119*track*glints));
 water+=vec3(.073,.079,.079)*glints*floraLight;
 float veil=texture2D(atlas,mat2(.82,-.573,.573,.82)*(sw+vec2(248.7,16.))*vec2(.000723,.00472)+.047*bend.rg+.017*a.rb).b;
 float glitter=.585+.415*smoothstep(.258,.72,veil+.151*a.g+.095*s.b);
 water+=vec3(.095,.099,.118)*(.31+.69*sun)*(.18+.82*grazing)*glitter*floraLight;
 float runningLight=smoothstep(.431,.876,rills+.173*b.r);
 water+=vec3(.067,.087,.095)*(.383+.617*grazing)*floraLight*runningLight*(.14+.86*track);
 water+=specLight*(broad+sparkle)*(.32+.68*sun);
 water+=vec3(.061,.079,.086)*(.15*smoothstep(-.22,.25,s.g)+.67*b.r+.84*c.r+.691*d.g+.432*a.r)*floraLight;
 float textureStreak=smoothstep(.12,.459,.353*s.r+.473*a.g+.455*c.r+.465*d.b);
 float white=smoothstep(.046,.353,abs(a.g)+.496*b.g+.49*c.r+.525*d.g);
 float foam=textureStreak*white*(.12+.684*shoal)+.256*smoothstep(.012,.422,.51*b.g+.48*c.b+.57*d.r+.28*s.r)*shoal;
 water=mix(water,mix(vec3(.705,.788,.809),vec3(.963,.947,.926),sun)*floraLight,min(.763,foam));
 float rim=edge+.68+1.664*a.r+.562*c.g+.393*d.b;
 water=mix(water,vec3(.857,.866,.824)*floraLight,(.214+.261*b.g)*smoothstep(-2.-2.*s.b,-.403,rim)*(1.-smoothstep(.0,.993,rim)));
 float breakers=smoothstep(.435,.741,veil+.216*a.b-.096*s.b)*smoothstep(.529,.766,rills+.33*c.b+.139*d.r);
 float band=smoothstep(.37,.638,s.r*.397+b.b*.496+c.g*.44+d.g*.393+.419);
 vec3 reflectionTint=vec3(.86,.896,.908)*floraLight;
 water=mix(water,reflectionTint,.221*breakers*band*(.39+.61*sun));
 water*=1.-.104*shoreShade;
 return mix(water,bed,smoothstep(-.18,1.56,rim));
}
vec3 shore(vec3 surface,vec2 uv,vec3 P,float dist,float shade,float blue,float flatness,vec3 terrainN){
 vec2 bUV=(uv*2561.-vec2(430.,800.))/vec2(560.,1000.);
 float valid=min(min(bUV.x,bUV.y),min(1.-bUV.x,1.-bUV.y));
 if(valid<0.||P.y>4.55)return mix(surface,vec3(.268,.391,.438)*floraLight,smoothstep(.12,.8,blue));
 vec3 land=textureLod(banks,bUV,0.).rgb;
 vec2 q=P.xz*1000.;
 vec3 cover=texture2D(atlas,q*.0024).rgb;
 vec3 fleck=texture2D(atlas,q*.017).rgb;
 vec3 shoal=texture2D(atlas,q*.0014+.19*cover.gr).rgb;
 float delta=land.r*640.-165.;
 float bar=(1.-smoothstep(45.,80.,abs(delta)))*max(0.,shoal.r-.49)*24.;
 float edge=delta+(cover.g-.47)*11.+(fleck.r-.46)*4.73+(fleck.b-.5)*1.14+bar;
 float meadows=land.g*(.62+.38*smoothstep(.825,.978,flatness));
 vec2 braid=q*.00092+vec2(.18,.096)*(cover.rg-.5);
 vec3 pasture=texture2D(atlas,braid).rgb;
 vec3 group=texture2D(atlas,q*.0041+.095*pasture.rg).rgb;
 float slope=land.b*(1.-smoothstep(4.12,4.55,P.y));
 float nearT=1.-smoothstep(2.,10.,dist);
 float scatter=cover.r*.56+fleck.g*.34+.1*fleck.b;
 vec3 c=surface;
 float shadow=smoothstep(0.,.116,valid);
 vec3 forest=mix(vec3(.053,.102,.073),vec3(.179,.284,.13),scatter+shade*.17);
 float brightness=(.58+.39*shade+.16*daytime)*(.64+.41*scatter+.29*flatness);
 c=mix(c,forest*brightness*floraLight,slope*.146);
 if(edge<39.){
   vec3 stone=texture2D(atlas,q*.22).rgb;
   vec3 bed=mix(vec3(.238,.212,.186),vec3(.784,.745,.624),stone.r*.44+fleck.b*.185+cover.g*.27+.20);
   vec3 chips=texture2D(canopyMap,q*.084+.176*fleck.gr).rgb;
   float small=.68+.493*chips.g-.273*(chips.b-.5)-.223*(chips.r-.5);
   vec3 pockets=texture2D(canopyMap,q*.021+.081*cover.gr).rgb;
   bed*=clamp(.43*small+.641+.34*(pockets.g-.51)-.28*(pockets.r-.5),.59,1.36);
   vec3 ridges=texture2D(powder,q*.019).rgb-.5;
   bed*=clamp(.83+stone.b*.29+.67*ridges.b+.21*(cover.r-.5)+.22*(fleck.r-.5),.56,1.24)*floraLight;
   bed*=.59+.41*smoothstep(-.44,4.41,edge);
   c=mix(bed,c,smoothstep(5.5,15.6+1.41*bar,edge+(cover.r-.5)*21.+(fleck.r-.5)*9.8+(pockets.g-.51)*3.));
   if(edge<2.)c=flowing(P,edge,dist,bed,shade);
 }
 // The grass and the seeds are evaluated in metres. A broad, grazed
 // alluvial terrace with narrow mixed drifts of white/pink Cosmos.
 if(land.g>.012&&edge>1.){
   vec2 fb=(textureLod(paletteMap,bUV,0.).rg*255.-126.)/54.;
   vec3 soil=texture2D(powder,q*.045+fleck.gb*.025).rgb;
   vec3 detail=texture2D(atlas,q*.026+.331*fleck.rg).rgb;
   vec3 clump=texture2D(canopyMap,q*.0061+.063*cover.rg).rgb;
   vec3 leaf=texture2D(canopyMap,q*.0171+.041*fleck.rg).rgb;
   vec2 primary=q/18.17+.05*cover.gr;
   vec3 seeds=texture2D(fieldTex,primary).rgb;
   vec3 petal=texture2D(fieldTex,mat2(.856,.516,-.516,.856)*primary*1.32).rgb;
   vec2 rill=mat2(.8564,-.5163,.5163,.8564)*q;
   vec3 fold=texture2D(atlas,rill*vec2(.00058,.00337)+.117*cover.rg+.016*fleck.gr).rgb;
   vec3 bank=texture2D(atlas,rill*vec2(.00092,.0095)+.323*fold.gr+.095*cover.rg).rgb;
   float parched=smoothstep(.344,.805,.39*fold.r+.31*cover.g+.24*bank.g+.153*fleck.r+.10*(soil.b-.52));
   float lush=smoothstep(.205,.88,.396*cover.r+.227*group.g+.306*clump.g+.217*leaf.g+.204*(detail.b-.5));
   vec3 pastureSun=mix(vec3(.162,.235,.124),vec3(.481,.55,.261),lush);
   vec3 hay=mix(vec3(.356,.34,.206),vec3(.638,.593,.372),.15+.476*lush+.36*bank.r);
   vec3 meadow=mix(pastureSun,hay,.548*parched);
   float mass=clamp(.988+.171*(seeds.g-.5)+.246*(petal.g-.5)+.23*(soil.b-.52)+.189*(fleck.r-.47)+.128*(detail.g-.51)+.152*(leaf.g-.47),.61,1.31);
   meadow*=mass;
   // Contour-following meadow boundaries. Work in ground metres throughout.
   // A low frequency drift changes the spacing and direction across the floodplain.
   vec2 p0=q-vec2(-16920.,8480.);
   vec2 p1=mat2(.785,-.6195,.6195,.785)*p0;
   vec2 cell=vec2(p1.x+22.4*sin(.0122*p1.y+.14)+18.1*sin(.0183*p1.x-.0068*p1.y)+22.3*sin(.0033*p1.y+.009*p1.x),
                  p1.y+22.8*sin(p1.x*.0144+1.07)+5.9*sin(.0391*p1.x-.017*p1.y)+51.*sin(.00715*p1.y+.00154*p1.x));
   cell+=(cover.gr-.48)*4.6+(fleck.bg-.53)*.55;
   cell+=vec2(23.65,-1.74);
   float corridor=47.1;
   float bandNo=floor(cell.y/corridor);
   float phase=fract(sin(84.81+bandNo*34.54)*137.914);
   float arcLen=61.24+72.64*phase;
   float s=cell.x+arcLen*phase+.245*(fract(cell.y/corridor)-.5)*arcLen*(phase-.365);
   float i=floor(s/arcLen);
   float rid=fract(sin(i*52.27+3.27+16.184*bandNo)*828.141);
   vec2 local=vec2(fract(s/arcLen),fract(cell.y/corridor));
   vec2 border=(.5-abs(local-.5))*vec2(arcLen,corridor);
   float boundary=min(border.x,border.y);
   float hemi=.224*group.g+.53*pasture.r+.219*fold.g+.038*fleck.b;
   float val=clamp(.168+(.71-rid)*.95+.38*(lush-.51)+.45*(cover.g-.52),.016,1.);
   float maskR=(1.-smoothstep(.009,.117,1.-flatness))*smoothstep(19.,71.,edge)*(1.-smoothstep(3170.,3460.,1000.*P.y))*smoothstep(.311,.684,hemi);
   maskR*=1.-.75*(1.-smoothstep(55.,149.,length(p0)));
   float blur=clamp(.176+1.67*dist,.18,8.);
   float bankWidth=.52+1.07*cover.b+.515*bank.g+.283*fleck.g;
   float strip=(1.-smoothstep(-blur,bankWidth+blur,boundary-.73))*(1.-smoothstep(1.5,5.07,dist));
   float fieldFade=smoothstep(.2,4.13+blur,boundary);
   vec3 harvest=mix(vec3(.590,.488,.303),vec3(.424,.63,.234),val);
   harvest=mix(harvest,vec3(.277,.423,.134),.441*smoothstep(.57,.982,phase));
   float till=sin(6.37*(cell.y+.11*cell.x+.062*sin(.28*cell.x))+.071*cell.y);
   harvest*=clamp(.931+.321*(leaf.g-.53)+.321*(cover.r-.49)+.17*(soil.g-.47)+.1*(detail.g-.5)+.043*till*(1.-smoothstep(.04,.274,dist)),.56,1.28);
   meadow=mix(meadow,harvest,maskR*fieldFade*.683);
   vec3 kerb=mix(vec3(.321,.294,.169),vec3(.762,.667,.407),clamp(.331+.44*parched+.34*(fleck.g-.37)+.411*(soil.b-.43),.06,.96));
   meadow=mix(meadow,kerb,maskR*strip*.833*smoothstep(.18,.56,.64*group.g+.34*fold.g+.146*(cover.r-.48)));
   float edgeOcclusion=smoothstep(.08,1.029,boundary)*(1.-smoothstep(1.14,4.81+blur,boundary));
   meadow*=1.-.21*maskR*edgeOcclusion*(1.-smoothstep(.29,2.,dist));
   // Feathered patches of sun over the terraces share the same fixed field as the canopy.
   float coverSun=.55+.195*sin(.0075*p0.x-.0101*p0.y+.983)+.127*cos(.00508*p0.x+.00229*p0.y+2.23)+.14*sin(.0149*p0.x+.00657*p0.y+.64);
   float lightstep=smoothstep(.29,.87,coverSun);
   // In the grass, retain the warm backlight and a cool diffuse sky component.
   // Sample the same shadow field as the real mountain. Small normal variation
   // is rooted to the slope, so orbiting the camera never paints the meadow.
   float highSun=smoothstep(.17,.82,orb.y);
   float daylight=smoothstep(.048,.358,orb.y);
   float clear=smoothstep(.185,.996,shade);
   vec2 detailSlope=.42*(detail.gb-.5)+.358*(seeds.gb-.5)+.235*(leaf.rb-.5)+.318*(cover.gr-.5);
   vec3 grassN=normalize(terrainN+vec3(detailSlope.x,0.,detailSlope.y));
   float lam=max(.0,dot(grassN,orb));
   float lit=clamp((.211+.89*lam)/(.415+.53*highSun),.19,1.59);
   float lightBand=smoothstep(.273,.862,coverSun*.845+.058+(.473-.54*fold.b-.36*group.r)*.49);
   float key=lit*(.226+.774*clear)*(.38+.606*lightBand);
   vec3 sunlight=mix(vec3(.779,.586,.324),vec3(.576,.526,.436),highSun);
   vec3 ambient=mix(vec3(.639,.726,.873),vec3(.753,.801,.859),highSun);
   vec3 groundLight=mix(vec3(1.),ambient+sunlight*key,daylight);
   meadow*=groundLight;


   float swath=fb.y+.31*sin(dot(q,vec2(.196,.158))+1.48)+.245*cos(dot(q,vec2(-.153,.109))+.7);
   float hue=fb.x+.24*cos(dot(q,vec2(.22,.143))+1.34);
   float pocket=clamp(smoothstep(-.19,1.34,swath)*smoothstep(.255,.815,.293*bank.r+.446*fold.g+.212*detail.r+.244*fleck.g),0.,1.);
   float plain=1.-smoothstep(.004,.14,1.-flatness);
   vec2 axis=mat2(.824,.566,-.566,.824)*(q-vec2(-16920.,8480.));
   float margin=axis.y-7.*sin(.055*axis.x)-17.*sin(.024*axis.x-.7)+9.*sin(.072*axis.y+.03*axis.x);
   float seam=.57*cos(.219*margin)+.4*sin(.127*axis.x+.426*margin)+.208*sin(.517*margin+.693*axis.x);
   float cluster=smoothstep(-.084,.86,.52*seam+.29*swath+.47*(cover.r-.45)+.71*(fleck.r-.45)+.29*(clump.g-.47));
   float occupation=clamp(.061+.901*pocket+.975*cluster,0.,1.)*(.23+.77*plain);
   vec3 flowers=mix(vec3(.834,.583,.66),vec3(.967,.855,.824),smoothstep(-.91,.85,hue));
   float petals=smoothstep(.044,.78,seeds.r+.523*petal.r);
   float specks=clamp(.061+petals*.921+.26*(detail.r-.46)+.21*(soil.b-.44),0.,1.);
   // A sinuous seed line with islands of bare meadow and fading offshoots.
   // Identical metric coordinates are used for the nearby stems and the distant inflorescences.
   float aS=axis.x,bS=axis.y;
   float course=bS+.271*aS+7.4*sin(.0483*aS-.019*bS)+4.2*cos(.059*bS+.0279*aS)+13.2*cos(.0179*aS-.0062*bS)+1.29*sin(.212*aS+.091*bS);
   float bendDrift=.705*sin(course*.1057+.33)+.354*sin(bS*.057-.0228*aS+.31)+.189*sin(.174*bS-.1247*aS)+.121*cos(.268*aS+.0791*bS);
   float spot=.494+.248*sin(.0568*aS+.034*bS+.541)+.118*cos(.132*bS-.0324*aS)+.09*sin(.171*aS+.098*bS);
   float seedTrail=(1.-smoothstep(.128,.686,abs(bendDrift)))*smoothstep(.104,.584,spot);
   float habitat=(1.-smoothstep(249.,778.,length(p0*vec2(1.16,.91))))*(.497+.503*plain);
   float drift=seedTrail*habitat;
   float stamp=clamp(drift*(.857+.98*(detail.g-.479)+.491*(bank.r-.45)+.543*(fleck.g-.44)+.653*(cover.r-.516))+.082*pocket+.219*cluster,.0,1.);
   float minute=texture2D(atlas,axis*.0693+.18*detail.gb).b;
   float rosiness=clamp(.486+.226*sin(.138*aS+.125*bS)+.213*hue+.41*(detail.r-.495)+.403*(leaf.g-.51),.0,1.);
   vec3 petalLight=mix(vec3(.843,.423,.534),vec3(.983,.812,.825),rosiness);
   petalLight=mix(petalLight,vec3(.977,.921,.857),smoothstep(.549,.839,.682*petal.b+.536*seeds.g+.233*(minute-.51)));
   float fleurette=smoothstep(.234,.822,petals*.233+specks*.39+minute*.356+seeds.r*.77+petal.r*.632+.213*petal.g);
   float carpet=clamp((.052+.205*minute+.883*fleurette+.145*specks)*stamp*.867,0.,.81)*habitat;
   float scatterPetal=occupation*specks*.451;
   vec3 blossom=petalLight*(.899+.189*lightstep+.237*(seeds.g-.495))*mix(vec3(.931),groundLight,.55);
   float catchLight=smoothstep(.495,.764,.431*seeds.b+.51*minute+.521*petal.b-.167);
   float bracts=.641+.423*catchLight+.173*fleck.g;
   float ribbons=smoothstep(.105,.883,stamp)*habitat;
   float rosy=clamp(max(carpet*bracts,.756*ribbons*catchLight)+.034*ribbons,.0,.81);
   meadow=mix(meadow,blossom*(.951+.158*catchLight),max(scatterPetal,rosy));

   meadow=mix(meadow,vec3(.459,.578,.679),.212*smoothstep(.235,2.8,dist));
   float terrainBlend=smoothstep(.106,.815,meadows+.153*(cover.g-.5))*smoothstep(8.4,21.6+1.18*bar,edge+(cover.r-.45)*19.+fleck.g*4.);
   c=mix(c,meadow*groundTint,terrainBlend);
 }
 // Only short, feathered contact shadows at fixed root locations. The heads
 // of the flowers never receive a camera-centred projection.
 vec2 suv=(q-shadeOrigin)/shadeSize;
 float margin=min(min(suv.x,1.-suv.x),min(suv.y,1.-suv.y));
 float contact=texture2D(shadeMap,clamp(suv,.001,.999)).r*smoothstep(.03,.228,margin);
 c*=1.-vec3(.592,.556,.461)*contact*(1.-.145*meadows);
 vec2 hq=q-vec2(-16920.,8480.);
 float frameDist=length(cameraPosition.xz-vec2(-16.92,8.48));
 float meadowSun=smoothstep(.071,.395,orb.y)*(1.-smoothstep(.84,2.2,frameDist))*(1.-smoothstep(3.7,4.39,cameraPosition.y));
 if(length(hq)<273.&&meadowSun>.001) {
   vec2 at=.5+hq/576.;
   float silhouette=texture2D(bower,at).r;
   silhouette=.48*silhouette+.13*(texture2D(bower,at+.00119*vec2(-.82,.33)).r+texture2D(bower,at+.00119*vec2(.82,-.33)).r+texture2D(bower,at+.00119*vec2(-.33,-.82)).r+texture2D(bower,at+.00119*vec2(.33,.82)).r);
   float blocking=meadowSun*(1.-smoothstep(193.,272.,length(hq)))*smoothstep(.015,.789,silhouette);
   c*=1.-vec3(.318,.276,.196)*blocking*(1.-.76*contact);
 }
 return mix(mix(surface,vec3(.239,.353,.403)*floraLight,smoothstep(.1,.8,blue)),c,shadow);
}`;function Mf(i,e,t){let n=e.banks.value.image,r=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});r.canvas.width=n.width,r.canvas.height=n.height,r.drawImage(n,0,0);let s=r.getImageData(0,0,n.width,n.height).data;function a(y,g,f){let M=y/26.9+850,_=g/30.79+480;if(M<0||M>=559||_<0||_>=999)return f===0?1:0;let b=((M|0)+(_|0)*560)*4+f;return M%=1,_%=1,((s[b]*(1-M)+s[b+4]*M)*(1-_)+(s[b+2240]*(1-M)+s[b+2244]*M)*_)/255}let o=e.paletteMap.value.image;r.canvas.width=o.width,r.canvas.height=o.height,r.drawImage(o,0,0);let l=r.getImageData(0,0,o.width,o.height).data;function h(y,g,f=0){let M=y/13.45+1700.5,_=g/15.395+960.5;if(M<0||_<0||M>=1119||_>=1999)return 0;let b=((M|0)+(_|0)*1120)*4+f;return M%=1,_%=1,((l[b]*(1-M)+l[b+4]*M)*(1-_)+(l[b+4480]*(1-M)+l[b+4484]*M)*_-126)/54}e.groundTint={value:new G(1,1,1)};let c=uf(i,e,t,a),u=bf(i,e,t,a),d=pf(i,e,t,a),p=df(i,e,t,a,h),v=hf(i,e,t,a,h);return(y,g,f,M,_)=>{let b=y.position.x*1e3,T=y.position.y*1e3,S=y.position.z*1e3,A=e.orb.value.y,E=qe.smoothstep(A,-.108,.226);e.groundTint.value.set(.97+.021*E,.929+.059*E,.904+.035*E).multiply(e.floraLight.value),u(b,T,S,_),d(b,T,S),p(b,T,S),v(b,T,S),c(b,T,S)}}var Sf=`
uniform sampler2D localDEM;
vec2 detailST(vec2 g){
 vec2 uv=g.y< -128.?((g+vec2(384.,768.))*4.+vec2(1025.,0.)):(g+128.)*4.;
 return (uv+.5)/vec2(1538.,1025.);
}
bool highland(vec2 g){
 return (abs(g.x)<=128.&&abs(g.y)<=128.)||(abs(g.x+320.)<=64.&&abs(g.y+640.)<=128.);
}
float accurate(vec2 g){return dot(texture2D(localDEM,detailST(g)).rg,vec2(16.32,.06375));}
`,wf=Sf+`
uniform sampler2D heights;
uniform vec3 keyLight;
varying vec3 P;
varying float occlusion;
float elevation(vec2 uv){return dot(texture2D(heights,uv).rg,vec2(65.28,.255));}
void main(){
 vec3 grid=position+modelMatrix[3].xyz;
 vec2 uv=(grid.xz+1280.5)/2561.;
 float y=highland(grid.xz)?accurate(grid.xz):elevation(uv);
 P=vec3(grid.x*.0269,y+grid.y,grid.z*.03079);
 vec2 delta=keyLight.xz/vec2(68.8909,78.85319);
 float travel=.055,gate=1.;
 for(int i=0;i<20;i++){
  float excess=elevation(uv+delta*travel)-(y+keyLight.y*travel);
  float w=.014+travel*.0137;
  gate=min(gate,1.-smoothstep(-w,w,excess-.018));
  travel*=1.374;
 }
 occlusion=gate;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Tf=Sf+`
uniform sampler2D heights,bake,water;
uniform sampler2D surface,cliff,strata;
varying float occlusion;
float h(vec2 p){return dot(texture2D(heights,p).rg,vec2(65280.,255.));}
float sat(float f){return clamp(f,0.,1.);}
float cubic(float f){return f*f*f;}
vec3 filmicSnow(vec3 lin){
 // A neutral shoulder in scene-linear light keeps channels separated in alpenglow.
 vec3 curve=max(lin-vec3(.484),vec3(0.));
 vec3 m=min(lin,vec3(.484))+.495*(1.-exp(-2.02*curve));
 return max(1.055*pow(max(vec3(.0001),m),vec3(.416667))-.055,vec3(.0));
}
void main(){
 if(waterData.y>.5 && P.y<waterData.x+.0004)discard;
 vec2 uv=(P.xz/vec2(.0269,.03079)+1280.5)/2561.;
 float dist=length(cameraPosition-P);
 vec3 b=texture2D(bake,uv).rgb;
 vec2 a=vec2(.64/2561.,0.);
 vec2 grad=vec2((h(uv-a)-h(uv+a))/34.432,(h(uv-a.yx)-h(uv+a.yx))/39.411);
 vec2 grid=P.xz/vec2(.0269,.03079);
 float boundary=max(128.-max(abs(grid.x),abs(grid.y)),min(64.-abs(grid.x+320.),128.-abs(grid.y+640.)));
 float touch=smoothstep(.4,10.,boundary);
 if(boundary>.33){
   vec2 stepG=vec2(.197,0.);
   vec2 fresh=vec2((accurate(grid-stepG)-accurate(grid+stepG))/.0105986,(accurate(grid-stepG.yx)-accurate(grid+stepG.yx))/.01213126);
   grad=mix(grad,fresh,.739*touch);
 }
 vec3 geomN=normalize(vec3(grad.x,1.,grad.y));
 vec2 reliefUV=(P.xz+vec2(12.288,24.576))/vec2(24.576,32.768);
 float ext=1.-smoothstep(.428,.5,max(abs(reliefUV.x-.5),abs(reliefUV.y-.5)));
 vec3 block=(texture2D(strata,reliefUV).rgb-.5)*ext;
 vec2 shear=block.rb*(2.07-1.02*touch);
 vec3 baseN=normalize(vec3(grad.x+shear.x,1.,grad.y+shear.y));
 vec2 photoUV=(P.xz+vec2(24.72,25.98))/48.64;
 vec3 satMap=texture2D(surface,photoUV).rgb;
 float region=1.-smoothstep(.428,.499,max(abs(photoUV.x-.5),abs(photoUV.y-.5)));
 float ridge=b.g-.5,skyView=b.r,cavity=b.b;
 vec3 large=texture2D(atlas,P.xz*.149+P.y*vec2(.031,-.052)).rgb;
 vec2 bend=(large.rg-.5)*.166;
 vec3 mid=texture2D(atlas,(P.xz+bend+P.y*vec2(.207,-.08))*.672).rgb;
 vec3 fine=texture2D(atlas,(P.xz+P.y*vec2(-.31,.24))*3.74+.063*mid.gb).rgb;
 float steep=1.-geomN.y;
 vec3 wn=pow(abs(geomN),vec3(3.66));wn/=dot(wn,vec3(1.));
 vec3 warp=P+vec3(large.rbg-.5)*.104+vec3(mid.grb-.5)*.027;
 // Tall ribs follow the fall line. The second scale crosses them along the bedding.
 vec2 u=vec2(warp.z-.13*warp.x,warp.y+.092*warp.x);
 vec2 v=vec2(warp.x+.18*warp.z,warp.y+.067*warp.z);
 vec2 w=warp.xz;
 vec3 E=texture2D(cliff,u*vec2(1.22,.419)).rgb-.5;
 vec3 S=texture2D(cliff,v*vec2(1.07,.46)).rgb-.5;
 vec3 T=texture2D(cliff,w*.88).rgb-.5;
 vec3 walls=wn.x*E+wn.z*S+wn.y*T;
 vec3 plate=texture2D(cliff,vec2(P.x+.288*P.z,P.y*1.72+.76*P.z+.347*P.x)*1.79+mid.rg*.038).rgb-.5;
 vec2 detailUV=P.xz+P.y*vec2(.285,.164);
 vec3 talus=texture2D(cliff,detailUV*6.44).rgb-.5;
 vec3 fluted=mix(texture2D(atlas,u*vec2(1.52,.162)),texture2D(atlas,v*vec2(1.66,.19)),smoothstep(.15,.665,wn.z+.42*wn.y)).rgb-.5;
 float stratum=.90*walls.b+.63*plate.b+.4*talus.b+.47*fluted.r+.67*fluted.g;
 float ledge=.47*(mid.g-.5)+.31*(large.g-.51)+.5*stratum+.27*(fine.b-.5);
 float rel=(satMap.g-.5)*region;
 float notch=(satMap.b-.58)*region;
 float altitude=P.y+.46*(large.r-.5)+.17*(mid.g-.5);
 float fall=smoothstep(.14,.54,steep);
 float snowline=4.91+.35*baseN.z+.2*(large.r-.5);
 float expected=sat(.59+1.17*(altitude-snowline)+.4*(baseN.y-.8));
 float ice=mix(expected,satMap.r,region*.82);
 ice+=.152*smoothstep(4.79,6.45,altitude)+.036*(.51-mid.r);
 // Separate moraine, wind-blown ridges and snow freshly lying on rock shelves.
 float cover=ice-.42+.14*(.51-b.b)+.295*notch-.13*max(0.,baseN.z);
 float adhere=(baseN.y-.737)*1.97+.065+.75*(ice-.72)+.20*(.57-b.b);
 adhere+=.12*smoothstep(6.2,7.4,P.y)-.113*smoothstep(4.8,5.7,P.y);
 float rib=.85*fluted.g+.94*fluted.r+1.29*walls.b+.56*plate.b+.96*block.g;
 float grain=ledge*(.62+.48*fall)+1.08*rel+.115*(large.b-.5)+.52*rib;
 grain+=.159*smoothstep(5.6,6.76,P.y)-.113*geomN.z;
 float score=min(cover+.70*grain,adhere+grain);
 score+=touch*(.312*walls.b+.236*talus.b+.22*fluted.r+.062*smoothstep(7.06,7.74,P.y));
 float overhang=smoothstep(.32,.63,geomN.y)*smoothstep(7.21,7.89,P.y);
 score+=.131*overhang;
 float soften=.058+clamp(.44*fwidth(score),0.,.25);
 float snow=smoothstep(-soften,soften,score);
 vec3 micro=vec3(wn.x*E.y+wn.z*S.x+wn.y*T.x,wn.x*E.y+wn.z*S.y,wn.x*E.x+wn.z*S.y+wn.y*T.y);
 micro+=vec3(plate.x+fine.r-.5,plate.y*.9,fluted.g+.42*plate.x)*.57;
 micro+=vec3(talus.x,.21*talus.b,talus.y)*.46;
 vec3 dust=texture2D(powder,detailUV*8.36).rgb-.5;
 float rng=1.-smoothstep(.39,4.9,dist);
 vec3 n=normalize(baseN+micro*mix(.91,.51,snow)*(.52+.88*fall)+vec3(dust.x,0.,dust.y)*(.13+.3*rng)*snow);
 float rockBreak=1.-smoothstep(.41,.78,baseN.y);
 float veget=mix(1.-smoothstep(3.24,4.6,altitude),satMap.b,region);
 float canopy=(1.-smoothstep(3.68,4.66,altitude))*smoothstep(.165,.65,baseN.y);
 // Linear-light albedos for gneiss, iron-stained debris, forest and firn.
 vec3 stone=mix(vec3(.039,.035,.039),vec3(.186,.153,.133),sat(.15+.73*large.g+.27*stratum+.65*notch));
 stone*=clamp(.91+.89*stratum+.39*(fine.r-.5)+2.31*rel+.11*ridge+.77*block.g+.53*rib,.09,2.43);
 vec3 grove=mix(vec3(.141,.117,.082),vec3(.021,.052,.027),smoothstep(.076,.721,veget+.138*ledge));
 grove=mix(grove,vec3(.077,.115,.037),smoothstep(.53,.96,veget)*.31);
 vec2 torn=texture2D(atlas,P.xz*.763).gr-.5;
 vec3 needles=texture2D(canopyMap,vec2(P.x+.15*P.y,P.z-.16*P.y)*2.19+torn*.056).rgb-.5;
 vec3 leaves=texture2D(canopyMap,mat2(.754,.656,-.656,.754)*P.xz*1.263+.061*mid.br).rgb-.5;
 float leaf=mix(leaves.g,needles.g,.71);
 float conifer=smoothstep(.14,.69,veget)*canopy;
 vec3 canopyRough=texture2D(canopyMap,P.xz*3.953+P.y*vec2(.396,1.032)+.036*mid.rg).rgb-.5;
 float crown=dot(mix(leaves.rb,needles.rb,.67),keyLight.xz);
 float greenMix=clamp(1.001+1.41*leaf+.886*crown+1.19*rel+.694*canopyRough.g,.19,2.1);
 grove*=clamp(.914+1.99*rel+.56*(fine.b-.5)+.67*dust.b+.425*stratum,.21,2.23);
 grove*=mix(1.,greenMix,conifer);
 grove+=vec3(.006,.008,.004)*conifer;
 grove*=vec3(1.,.966,.981)+vec3(.096,.041,-.028)*clamp((mid.r-.529)*3.44+2.*leaf,-1.,1.);
 stone=mix(stone,grove,canopy);
 float glacier=smoothstep(4.68,5.63,altitude)*(1.-smoothstep(6.28,7.5,altitude))*(1.-smoothstep(.14,.42,steep));
 vec3 firn=mix(vec3(.91,.94,.994),vec3(.66,.81,.91),glacier*.77*sat(.57-1.32*rel-.65*notch));
 firn*=clamp(.963+.21*stratum+.155*ledge+1.04*rel+.145*notch+.44*block.g+.09*rib,.34,1.41);
 vec3 albedo=mix(stone,firn,snow);
 float mu=dot(n,sun());
 mu*=.95+.10*(fine.g-.5);
 float earth=smoothstep(-.032,.016,orb.y+.062*(P.y-7.53)+.015*ridge);
 float ridgeShadow=smoothstep(.18,.61,.47+block.g*.48+stratum*.15+rel*.32);
 float sunGate=smoothstep(-.049,.014,orb.y);
 float moonBeam=smoothstep(.014,.20,luna.y)*smoothstep(.48,.96,dark);
 float light=clamp(occlusion,0.,1.)*smoothstep(-.096,.094,mu);
 float incidence=light*(.045+.95*max(.0,mu))*(.61+.46*ridgeShadow);
 float ambient=clamp(.25+.78*skyView+.27*cavity,.19,1.32)*(.52+.48*max(.0,n.y));
 float midDay=smoothstep(.097,.50,orb.y);
 float gold=1.-smoothstep(.035,.284,orb.y);
 float lowAir=smoothstep(-.027,.114,orb.y);
 vec3 ambientIrr=mix(vec3(.058,.103,.196),vec3(.149,.211,.324),midDay);
 ambientIrr=mix(ambientIrr,vec3(.013,.026,.065),dark);
 ambientIrr+=vec3(.028,.027,.034)*midDay*smoothstep(5.,7.4,P.y);
 vec3 solar=mix(vec3(1.17,.925,.701),vec3(1.22,1.188,1.127),midDay);
 solar=mix(solar,mix(vec3(1.288,.262,.06),vec3(1.45,.603,.224),lowAir),gold);
 solar*=vec3(1.,1.,1.-gold*.22);
 float air=1.-.20*(1.-smoothstep(3.8,6.4,P.y));
 vec3 beam=solar*earth*sunGate*air+vec3(.058,.09,.155)*moonBeam;
 vec3 lit=ambientIrr*ambient+beam*incidence;
 lit+=vec3(.025,.038,.017)*conifer*(1.-dark);
 
 // Blue light in deep ice, and a small dose of warm snow bounce in the lee.
 lit*=clamp(.71+.442*cavity+.12*ridge,.43,1.18);
 lit+=snow*vec3(.025,.037,.067)*(1.-occlusion)*(.14+.86*midDay);
 lit+=vec3(.043,.024,.011)*gold*sunGate*cavity*(1.-dark)*light;
 vec3 lin=albedo*lit;
 lin*=mix(vec3(1.),vec3(1.,.928,.852),snow*gold*light*earth*sunGate*.73);
 lin*=mix(1.,pow(snowLight,2.22),snow*smoothstep(.16,.79,lit.r));
 vec3 col=filmicSnow(lin);
 float blue=texture2D(water,uv).r;
 col=shore(col,uv,P,dist,occlusion*sunGate,blue,baseN.y,geomN);
 col=fog(col,P);
 float edge=smoothstep(.439,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
 col=mix(col,horizon(normalize(P-cameraPosition)),edge);
 gl_FragColor=vec4(col,1.);
}`;var q1=`
 varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Af=`
precision highp sampler3D;
uniform sampler3D moisture;
uniform sampler2D depthField,heights;
uniform mat4 rayMatrix;
uniform vec3 eye,sunAxis,solar;
uniform float daytime,dark,dusk;
uniform vec4 weather;
uniform vec2 clipRange;
varying vec2 st;
float sat(float t){return clamp(t,0.,1.);}
float square(float r){return r*r;}
float n3(vec3 p){return textureLod(moisture,p,0.).r;}
float randomDither(vec2 p){
 return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));
}
float groundAt(vec2 xz){
 vec2 h=textureLod(heights,(xz/vec2(.0269,.03079)+1280.5)/2561.,0.).rg;
 return 65.28*h.x+.255*h.y;
}
// Density uses a broad wet core eroded by shear and successively smaller eddies.
float mass(vec3 p,out float height,out float wet,out vec3 q){
 float w=weather.x;
 float humidity=weather.y;
 vec3 r=p;
 r.x-=w*(.021+.0018*(r.y-5.));
 r.z+=w*.0056;
 q=r*vec3(.0913,.139,.0971)+vec3(.417,.852,.378);
 float n=n3(q);
 vec2 gyala=(p.xz-vec2(-8.6,-20.32))*vec2(.198,.221);
 vec2 mount=(p.xz-vec2(-.66,1.38))*vec2(.145,.181);
 float peak=max(0.,1.-min(dot(gyala,gyala),dot(mount,mount)));
 float zone=smoothstep(-14.,-6.,p.x)+smoothstep(1.,7.,-p.z)*.33;
 // Deep valleys stay breathable. The cloud deck bends above the hillside.
 float base=4.315+.25*min(1.,zone)+.36*(n-.5);
 float deck=abs((p.y-base)*.93);
 float bank=1.-smoothstep(.0,4.9,length((p.xz-vec2(-16.72,7.52))*vec2(1.25,.72)));
 float band=.249*weather.z+.035*zone-.146-deck*deck*.336-.19*bank;
 float belt=abs((p.y-(5.46+1.05*peak+.38*humidity))*1.01);
 float wall=peak*(.32+.091*humidity)-.292+.109*humidity-.192*belt*belt;
 float R=abs(p.y-(7.46+.235*humidity));
 vec2 flag=(p.xz-vec2(1.06,-.14))*vec2(.35,.871);
 float summit=.25*humidity-.153-.138*dot(flag,flag)-.898*R*R;
 // Strands of cool air collect at the forest line, above the river terrace.
 float valley=(1.-smoothstep(4.2,7.5,abs(p.x+15.72)))*(1.-smoothstep(4.74,8.1,abs(p.z-6.63)));
 float curl=(p.y-3.674-.147*(n-.48));
 float stratus=-.176-.153*bank-2.14*curl*curl-.68*(1.-valley)+.158*weather.z-.089;
 float body=max(max(max(band,wall),summit),stratus);
 height=band>=max(wall,summit)?p.y-base:(wall>summit?p.y-5.71-.94*peak:p.y-7.46);
 if(stratus>=body)height=curl;
 wet=body;
 return body+(n-.56)*.851;
}
float sculpt(vec3 q,float vapour){
 float z=n3(q.zxy*3.064+vec3(weather.x*.00052,.068,weather.x*.00154));
 float u=vapour+.48*(z-.529);
 if(u<-.109)return u;
 float a=n3(q.yzx*9.292+vec3(.42,-weather.x*.0029,.04));
 u+=(a-.531)*.263;
 #ifdef FILM
 u+=.109*(n3(q*26.65+weather.x*.0046)-.491);
 #endif
 return u;
}
float shadow(vec3 p,vec3 q,float wet,float local){
 vec3 L=sunAxis;
 vec3 ld=L*vec3(.0913,.139,.0971);
 float a=wet+(n3(q+.34*ld)-.546)*.89;
 float b=wet+(n3(q+ld*.89)-.53)*.76;
 float k=.864*(a-local)+.68*(b-local);
 float s=exp(-6.16*max(.0,a)-3.76*max(.0,b));
 s=clamp(s+.107-k,.004,1.18);
 #ifdef FILM
 float ht,wx;vec3 qr;
 float v=mass(p+L*1.26,ht,wx,qr);
 float g=mass(p+L*2.31,ht,wx,qr);
 s*=exp(-1.84*max(.0,v)-2.22*max(.0,g));
 #endif
 return s;
}
// Scattering below the cloud layer in the deep Tsangpo valley.
// The light column is clipped by the same scene depth as the orographic clouds.
// Never project its screen position onto the ground or any flower.
vec4 glen(vec3 dir,float range,float phase){
 float region=(1.-smoothstep(3.191,4.196,eye.y))*(1.-smoothstep(4.1,9.18,length((eye.xz-vec2(-16.07,7.95))*vec2(1.23,.856))));
 region*=smoothstep(.098,.361,solar.y)*(1.-.84*smoothstep(.45,.891,solar.y));
 if(region<=.002||range<.138)return vec4(0.);
 float span=min(range,5.415)-.137;
 float mu=max(.0,dot(solar,dir));
 float forward=.51+.831*pow(mu,1.85)+.751*pow(mu,10.);
 float overcast=.72+.212*clamp(weather.z,-.2,1.);
 float bright=0.,heightFog=0.;
 #ifdef FILM
 const int passes=19;
 #else
 const int passes=8;
 #endif
 for(int i=0;i<passes;i++){
   float step=(float(i)+.365+.27*phase)/float(passes);
   float t=.137+span*step;
   vec3 air=eye+t*dir;
   float haze=1.-smoothstep(3.29,4.321,air.y);
   float up=max(0.,(4.38-air.y)/max(.144,solar.y));
   vec3 deck=air+solar*up;
   float wet,level;vec3 q;
   float v=mass(deck,level,wet,q);
   float fine=n3(q.zxy*3.064+vec3(weather.x*.00052,.068,weather.x*.00154));
   float alpha=smoothstep(-.401,.105,v+.533*(fine-.46)+.123*(n3(10.43*q.yzx)-.518));
   float step1=groundAt(air.xz+.741*solar.xz)-air.y-.741*solar.y;
   float step2=groundAt(air.xz+1.938*solar.xz)-air.y-1.938*solar.y;
   float gate=smoothstep(-.135,.245,-max(step1,step2));
   float area=(.598+.829*n3(air*.47+vec3(.633,-.87,.16)))*haze;
   bright+=gate*(1.-alpha*overcast)*area;
   heightFog+=area;
 }
 float depth=region*span/float(passes);
 float lit=forward*bright*depth;
 float mist=.0395*heightFog*depth;
 vec3 skylight=vec3(.36,.543,.818)*mist;
 vec3 source=mix(vec3(.967,.769,.561),vec3(.976,.967,.921),smoothstep(.119,.5,solar.y));
 return vec4(skylight+source*.085*lit,clamp(mist+.055*lit,0.,.67));
}

void main(){
 float tDepth=texture2D(depthField,st).r;
 float limit=clipRange.x/(1.-tDepth*(1.-clipRange.x/clipRange.y));
 vec3 v=(rayMatrix*vec4(2.*st-1.,1.,1.)).xyz;
 float d=length(v);
 vec3 dir=v/d;
 float farD=min(25.5,d*limit);
 float ay=abs(dir.y)<.00001?.00001:dir.y;
 float a=(3.04-eye.y)/ay,b=(8.49-eye.y)/ay;
 float start=max(.018,min(a,b)),finish=min(farD,max(a,b));
 vec4 tornLight=glen(dir,farD,randomDither(gl_FragCoord.xy));
 if(finish<=start){gl_FragColor=tornLight;return;}
 float mu=max(0.,dot(dir,sunAxis));
 float silver=pow(mu,13.)*.65+pow(mu,96.)*.64;
 float daylight=1.-dark;
 vec3 gray=mix(vec3(.238,.298,.422),vec3(.311,.436,.575),daytime);
 vec3 milk=mix(vec3(.719,.765,.86),vec3(.881,.927,.991),daytime);
 vec3 color=mix(vec3(.965,.681,.488),vec3(1.0,.991,.969),smoothstep(.064,.34,solar.y));
 vec3 total=vec3(0.);
 float transmit=1.;
 float advance=start;
 float seq=randomDither(gl_FragCoord.xy);
 float mountainLight=1.;
 bool lit=false;
 #ifdef FILM
 const float size=.027;
 const int budget=356;
 #else
 const float size=.077;
 const int budget=138;
 #endif
 for(int i=0;i<budget;i++){
  if(advance>=finish-.0001||transmit<.014)break;
  float stride=min(finish-advance,size*(1.+.128*advance));
  float dist=advance+stride*(.21+.58*seq);
  vec3 p=eye+dir*dist;
  float ht,wet;vec3 q;
  float amount=mass(p,ht,wet,q);
  if(amount<-.179){
   advance+=stride*1.86;
   continue;
  }
  float raw=sculpt(q,amount);
  if(raw>.001){
   float dense=smoothstep(.0,.39,raw);
   float edge=(1.-smoothstep(19.5,25.5,dist))*smoothstep(.05,.48,dist);
   float sigma=(3.52*dense+.209*min(1.,raw*11.))*edge;
   sigma*=.66+.34*smoothstep(.85,4.1,dist);
   float alpha=1.-exp(-sigma*stride);
   float skylight=clamp(.612+.597*ht-1.27*raw,.018,1.);
   float beam=shadow(p,q,wet,raw);
   float terminator=smoothstep(-.061,.063,solar.y+.051*(p.y-7.28));
   #ifdef FILM
   {
   #else
   if(!lit){
   #endif
    float blocker=-9.;
    for(int k=1;k<=4;k++){
     float s=.465*float(k*k);
     blocker=max(blocker,groundAt(p.xz+s*sunAxis.xz)-p.y-s*sunAxis.y);
    }
    mountainLight=1.-smoothstep(-.388,.205,blocker);lit=true;
   }
   vec3 base=mix(gray,milk,skylight*.69);
   vec3 sunlit=color*(.807+.133*skylight+.107*silver)+vec3(.035,.047,.068);
   vec3 c=mix(base,sunlit,sat(.924*beam*mountainLight*terminator));
   c+=vec3(.076,.063,.056)*silver*exp(-5.3*raw)*terminator;
   c*=.911+.089*skylight+.077*(beam-.42);
   c=mix(c,vec3(.517,.634,.794),(.28-.13*dusk)*smoothstep(6.,25.,dist));
   vec3 night=mix(vec3(.046,.079,.151),vec3(.248,.327,.472),.405*skylight+.45*beam);
   night+=vec3(.405,.171,.109)*dusk*skylight;
   c=mix(c,night,dark);
   total+=transmit*alpha*c;
   transmit*=1.-alpha;
  }
  advance+=stride;
 }
 gl_FragColor=vec4(total,1.-transmit)*(1.-tornLight.a)+tornLight;
}`,Y1=`
uniform sampler2D depthField,land,clouds;
uniform vec2 dims,clipRange;
varying vec2 st;
float eyeZ(vec2 uv){
 float z=texture2D(depthField,uv).r;
 return clipRange.x/(1.-z*(1.-clipRange.x/clipRange.y));
}
void main(){
 vec3 bg=texture2D(land,st).rgb;
 // Depth-guided reconstruction keeps wisps from bleeding over ridgelines.
 float center=eyeZ(st);
 vec2 px=st*dims-.5;
 vec2 r=fract(px);
 vec4 blend=vec4(0.);
 float sum=0.;
 for(int i=0;i<4;i++){
  vec2 m=vec2(float(i%2),float(i/2));
  vec2 u=(floor(px)+m+.5)/dims;
  vec2 weight=mix(1.-r,r,m);
  float off=abs(center-eyeZ(u));
  float k=weight.x*weight.y*max(.00013,1.-smoothstep(.03,.117,off/(center+.2)));
  blend+=texture2D(clouds,u)*k;
  sum+=k;
 }
 blend/=max(.00001,sum);
 if(center<.37)blend*=smoothstep(.05,.37,center);
 vec3 col=bg*(1.-blend.a)+blend.rgb;
 gl_FragColor=vec4(col,1.);
}`;async function Ef(i,e,t){let n=await t,r=new Wr(new Uint8Array(n),128,128,128);r.type=Rn,r.format=ki,r.minFilter=r.magFilter=Ct,r.wrapS=r.wrapT=r.wrapR=Ui,r.unpackAlignment=1,r.needsUpdate=!0;let s=new pi(1,1,Pn);s.minFilter=s.magFilter=jt;let a=new Rt(1,1,{samples:4,depthTexture:s,depthBuffer:!0,stencilBuffer:!1,minFilter:Ct,magFilter:Ct}),o=new Rt(1,1,{depthBuffer:!1,magFilter:jt,minFilter:jt}),l={value:new _t},h={value:new tt},c=new dt,u=new G,d={...e,weather:l,dims:h,sunAxis:e.keyLight,solar:e.orb,eye:{value:u},rayMatrix:{value:c},clipRange:{value:new tt},moisture:{value:r},depthField:{value:a.depthTexture},clouds:{value:o.texture},land:{value:a.texture}},p=new $n(-1,1,1,-1,0,1),v=new tt,y=new nr(2,2);function g(L,z={}){let U=new En;return U.add(new nt(y,new it({uniforms:d,vertexShader:q1,fragmentShader:L,defines:z,depthWrite:!1,depthTest:!1}))),U}let f=g(Y1),M=g(Af),_=g(Af,{FILM:1}),b=new Rt(1,1,{depthBuffer:!1,magFilter:Ct,minFilter:Qn});b.texture.generateMipmaps=!0,d.optical={value:b.texture},d.aperture={value:new _t};let T=g(`uniform sampler2D optical,depthField;
uniform vec2 clipRange;
uniform vec4 aperture;
varying vec2 st;
float blur(vec2 uv){
 float z=texture2D(depthField,uv).r;
 float distance=clipRange.x/(1.-z*(1.-clipRange.x/clipRange.y));
 float factor=(1.-aperture.x/max(.00001,distance));
 float radius=sign(factor)*max(0.,abs(factor)-.044);
 return clamp(radius,-1.,1.)*aperture.y;
}
void main(){
 vec3 c=texture2D(optical,st).rgb;
 float b=blur(st),size=abs(b);
 float spread=size*aperture.w;
 if(spread<.685){gl_FragColor=vec4(c,1.);return;}
 vec3 add=c*c*.67;
 float weight=.67;
 vec2 stepUV=size*vec2(aperture.z,1.);
 float level=clamp(log2(max(1.,spread*.307)),0.,5.96);
 vec2 p=vec2(.829,.559);
 for(int i=0;i<35;i++){
   float amount=sqrt((float(i)+.57)/35.);
   p=mat2(-.7373689,-.6754903,.6754903,-.7373689)*p;
   vec2 sampleUV=st+stepUV*p*amount;
   float off=blur(sampleUV);
   float keep=b>0.?smoothstep(.023,.395,off/size):1.;
   vec3 f=textureLod(optical,sampleUV,level).rgb;
   float k=keep*(.88+.28*dot(f,vec3(.26,.55,.19)));
   add+=k*f*f;weight+=k;
 }
 gl_FragColor=vec4(mix(c,sqrt(max(vec3(.0),add/weight)),smoothstep(.668,1.544,spread)),1.);
}
`),S={focus:0,aperture:0,amount:null,layer:null,wind:null,mode:0,quality:.56,film:!1},A=0,E=.31,x=.766,m,w,R=-1e9;function D(L,z,U=null){let F=S.film;U?v.set(U.width,U.height):L.getDrawingBufferSize(v);let N=v.x,Y=v.y,$=F?S.quality:Math.min(S.quality,Math.sqrt(42e4/(N*Y))),ie=Math.ceil(N*$),Q=Math.ceil(Y*$);(a.width!==N||a.height!==Y)&&a.setSize(N,Y),(o.width!==ie||o.height!==Q)&&(o.setSize(ie,Q),h.value.set(ie,Q));let me=e.clock.value,K=S.amount??(S.mode===1?-.35:S.mode===2?1.05:.12+.85*qe.smoothstep(Math.sin(.062*me-.78)+.24*Math.sin(.133*me+.4),-.72,.52)),j=S.layer??(S.mode===1?-.25:S.mode===2?1.04:.746+.12*Math.cos(.029*me-.9));A!==S.mode&&(m=E,w=x,R=performance.now(),A=S.mode);let oe=qe.smoothstep(performance.now()-R,0,1750);E=S.amount??(oe<1?qe.lerp(m,K,oe):K),x=S.layer??(oe<1?qe.lerp(w,j,oe):j),l.value.set(S.wind??me,E,x,0),d.clipRange.value.set(z.near,z.far),u.copy(z.position),c.copy(z.matrixWorld).setPosition(0,0,0).multiply(z.projectionMatrixInverse),L.setRenderTarget(a),L.clear(),L.render(i,z),L.setRenderTarget(o),L.clear(),L.render(F?_:M,p);let H=S.focus>0&&S.aperture>1e-4;H&&((b.width!==N||b.height!==Y)&&b.setSize(N,Y),d.aperture.value.set(S.focus*.001,S.aperture,Y/N,Y),L.setRenderTarget(b),L.clear(),L.render(f,p)),L.setRenderTarget(U),L.clear(),L.render(H?T:f,p)}return{paint:D,config:S}}var Hi=G,Mi=2561,Z1=26.9,K1=30.79,Xn,Fn;function Nn(i,e){let t=Math.max(0,Math.min(2559.99,i/Z1+1280)),n=Math.max(0,Math.min(2559.99,e/K1+1280)),r=t-1280,s=n-1280;if(Fn&&(Math.abs(r)<128&&Math.abs(s)<128||Math.abs(r+320)<64&&Math.abs(s+640)<128)){let o=s<-128,l=o?(r+384)*4+1025:(r+128)*4,h=o?(s+768)*4:(s+128)*4,c=Math.floor(l)+1538*Math.floor(h);return l%=1,h%=1,.25*(l+h<=1?Fn[c]*(1-l-h)+Fn[c+1]*l+Fn[c+1538]*h:Fn[c+1539]*(l+h-1)+Fn[c+1]*(1-h)+Fn[c+1538]*(1-l))}let a=Math.floor(n)*Mi+Math.floor(t);return t%=1,n%=1,t+n<=1?Xn[a]*(1-t-n)+Xn[a+1]*t+Xn[a+Mi]*n:Xn[a+Mi+1]*(t+n-1)+Xn[a+1]*(1-n)+Xn[a+Mi]*(1-t)}var J1=Dc+Vc+Tf;async function Cf(i,e){let t=new Bs,n=rf(e),[r,s,a,o,l,h,c,u,d,p,v,[y,g]]=await Promise.all([...[e.grain,e.baked,e.river,e.banks,e.palette,e.surface,e.cliff,e.powder,e.strata,e.canopy,e.field].map(Q=>t.loadAsync(Q)),n]);for(let Q of[r,s,a,o,l,h,c,u,d,p,v])Q.flipY=!1,Q.anisotropy=2;for(let Q of[r,u,c,p,v])Q.wrapS=Q.wrapT=Ui;h.anisotropy=4,c.anisotropy=4,Xn=y;let f=new Uint8Array(Mi*Mi*2);for(let Q=0;Q<Xn.length;Q++)f[Q*2]=Xn[Q]>>8,f[Q*2+1]=Xn[Q]&255;let M=new Zr(f,Mi,Mi,es);M.minFilter=M.magFilter=Ct,M.needsUpdate=!0,Fn=g;let _=new Uint8Array(Fn.length*2);for(let Q=0;Q<Fn.length;Q++)_[2*Q]=Fn[Q]>>8,_[2*Q+1]=Fn[Q]&255;let b=new Zr(_,1538,1025,es);b.minFilter=b.magFilter=Ct,b.needsUpdate=!0;let T={localDEM:{value:b},...Gu(),surface:{value:h},strata:{value:d},fieldTex:{value:v},canopyMap:{value:p},cliff:{value:c},powder:{value:u},snowLight:{value:1},banks:{value:o},paletteMap:{value:l},atlas:{value:r},water:{value:a},heights:{value:M},bake:{value:s},clock:{value:0},daytime:{value:0}},S=new nt(new Ns(80,48,32),new it({uniforms:T,vertexShader:`
 varying vec3 P;void main(){P=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:Wu,side:Qt,depthWrite:!1}));S.renderOrder=-1,S.frustumCulled=!1,i.add(S);let A=Xu(i,T),E=il(),x=new it({uniforms:T,vertexShader:wf,fragmentShader:J1,side:mt}),m=[];function w(Q,me,K){let j=128/K,oe=new Float32Array((j+3)*(j+3)*3),H=new(j>240?Uint32Array:Uint16Array)((j+2)*(j+2)*6),ee=0,ge=0;for(let Pe=-1;Pe<=j+1;Pe++)for(let Te=-1;Te<=j+1;Te++)oe[3*ee]=Q+K*Math.max(0,Math.min(j,Te)),oe[3*ee+1]=Te<0||Pe<0||Te>j||Pe>j?-.38:0,oe[3*ee+2]=me+K*Math.max(0,Math.min(j,Pe)),Pe<=j&&Te<=j&&(H[ge++]=ee,H[ge++]=ee+j+3,H[ge++]=ee+1,H[ge++]=ee+1,H[ge++]=ee+j+3,H[ge++]=ee+j+4),ee++;let fe=new Ft;return fe.setAttribute("position",new Wt(oe,3)),fe.setIndex(new Wt(H,1)),fe}let R={};for(let Q of[.25,.5,1,2,4,8])R[Q]=w(0,0,Q);for(let Q=-1280;Q<1280;Q+=128)for(let me=-1280;me<1280;me+=128){let K=new nt(R[8],x);K.frustumCulled=!1,K.position.set(me,0,Q),K.matrixAutoUpdate=!1,K.updateMatrix(),i.add(K);let j=(me===-128||me===0)&&(Q===-128||Q===0)||me===-384&&(Q===-640||Q===-768),oe=9e3,H=0;for(let ge=Q+1280;ge<=Q+1408;ge++){let fe=ge*Mi;for(let Pe=me+1280;Pe<=me+1408;Pe++){let Te=Xn[Pe+fe];Te>H&&(H=Te),Te<oe&&(oe=Te)}}j&&(oe=0,H=8300);let ee=new Tn(new Hi(me*.0269-.001,oe*.001-.536,Q*.03079-.001),new Hi((me+128)*.0269+.001,H*.001+.156,(Q+128)*.03079+.001));m.push({x:me,z:Q,mesh:K,peakTile:j,box:ee,inRange:!1,main:!1})}let D=new Ni,L=new dt,z=new Ut(new Hi,4.75),U=new Ni;function F(Q){U.setFromProjectionMatrix(L.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse));for(let me of m)me.mesh.visible=me.inRange&&U.intersectsBox(me.box)}let N=await Ef(i,T,e.vapor),Y=cf(T,i),$=Mf(i,T,Nn);function ie(Q,me,K,j=!0,oe,H=1,ee=null){let ge=ee||E.seek(17.12-4.83*K);Hu(T,ge),A.visible=ge.night>.012,K=ge.day,T.snowLight.value=H,$(Q,me,K,j,oe),Q.layers.enable(1),T.clock.value=me,T.daytime.value=K,Q.updateMatrixWorld(),D.setFromProjectionMatrix(L.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse));for(let fe of m){let Pe=(fe.x+64)*.0269,Te=(fe.z+64)*.03079,Le=Math.hypot(Pe-Q.position.x,Te-Q.position.z);if(z.center.set(Pe,4,Te),fe.inRange=Le<36&&D.intersectsSphere(z),fe.main=fe.inRange&&D.intersectsBox(fe.box),!fe.inRange)continue;let O=Le<7.8||Math.hypot(Pe,Te)<6.3&&Le<25||Math.hypot(Pe+8.6,Te+20.32)<4.5&&Le<25?1:Le<16.5?2:Le<26?4:8;fe.peakTile&&Le<26&&(O=N.config.film||Le<5.31?.25:.5),N.config.aperture>.015&&Le>4.71&&(O=Math.max(O,2)),fe.mesh.geometry=R[O]}Y(oe,Q,N.config.aperture,F);for(let fe of m)fe.mesh.visible=fe.main}return ie.paint=N.paint,ie.cloud=N.config,ie}var hn=Math.PI,{sin:ht,cos:At,pow:Gc,abs:gr,sqrt:hl,max:Wi,min:Rf}=Math,ul=G,xr=qe.lerp,fl=i=>Math.min(1,Math.max(0,i)),ut=(i,e,t)=>{let n=fl((t-i)/(e-i));return n*n*(3-2*n)},rt=i=>[i>>16,i>>8&255,i&255].map(e=>e/255),sa=(i,e)=>i.map(t=>t*e),Lt=(i,e,t)=>i.map((n,r)=>xr(n,e[r],fl(t)));function vr(i,e){let t=0;for(;t<e.length-2&&i>e[t+1][0];)t++;let n=e[t],r=e[t+1],s=fl((i-n[0])/(r[0]-n[0])),a=e[Wi(t-1,0)],o=e[Rf(t+2,e.length-1)];return n.map((l,h)=>{let c=(r[h]-a[h])/(r[0]-a[0])*(r[0]-n[0]),u=(o[h]-l)/(o[0]-n[0])*(r[0]-n[0]);return l+(r[h]-l)*s*s*(3-2*s)+c*s*(1-s)*(1-s)+u*s*s*(s-1)}).slice(1)}var $1=`
uniform vec4 motion;
uniform vec3 control;
attribute vec3 tint;
attribute vec3 quill;
attribute float rig;
varying vec3 base;
varying vec3 st;
varying vec3 p;
varying vec3 N;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 v=position,n=normal;
 float x=abs(v.x),side=sign(v.x);
 if(rig==1.){
   float t=motion.x,amount=motion.y,roll=motion.z,dive=motion.w;
   float up=sin(t),down=sin(t-.85);
   float gust=.053*sin(t*.115+1.21*side)+.023*sin(t*.373-.82*side)+.018*sin(t*.201+side*.83);
   float tipAngle=atan(v.z+.147,x-.493);
   float ripple=(.011*sin(14.*tipAngle+side*.4+.713*t)+.008*sin(8.52*tipAngle+1.5*side+1.487*t)+.017*cos(.771*t+3.*tipAngle+1.1*side))*smoothstep(.73,1.191,x);
   float a=amount*.571*up+.017*cos(t*.33)+roll*side*.082+gust*.62-.024;
   float b=amount*.912*down-.095*dive+.016*cos(t*.51)+roll*side*.127+.093+gust*1.14;
   float wrist=smoothstep(.36,.64,x);
   float u=max(x-.056,0.);
   float d=u-.465;
   float outer=.5*(d+sqrt(d*d+.008));
   
   float twist=.09*amount*cos(t-.53)+.035*side*roll;
   v.y+=twist*(v.z+.08)+ripple;
   float bend=amount*.249*(.5-.5*cos(t-.55))+.437*dive+.083*(1.-cos(t*.142));
   v.x-=side*(outer*bend*.25+outer*outer*.3*bend);
   v.z+=outer*bend+pow(x,2.)*.02*sin(.43*t)+.007*outer*sin(3.*t-v.z*12.);
   vec2 inner=rot(a)*vec2(u-outer,v.y);
   vec2 tip=rot(b)*vec2(outer,0.);
   v.xy=vec2(side*(x-u+inner.x+tip.x),inner.y+tip.y);
   n.xy=rot(side*mix(a,b,wrist))*n.xy;
   n.yz=rot(-twist)*n.yz;
 }else if(rig==2.){
   v.x*=control.z;
   v.z-=.14;
   v.xz=rot(-control.x)*v.xz;n.xz=rot(-control.x)*n.xz;
   v.y+=.022*control.y+.02*motion.y*sin(motion.x-.95);
   v.z+=.14;v.y+=.027*motion.z*v.x+.006*control.y;
 }else if(rig==3.){
   v.z+=.201;
   v.xz=rot(control.y)*v.xz;n.xz=rot(control.y)*n.xz;
   v.z-=.201;
 }
 st=quill;base=tint;p=(modelMatrix*vec4(v,1.)).xyz;
 N=mat3(modelMatrix)*n;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,j1=`
varying vec3 p,base,N,st;
uniform vec3 light;
uniform float day,dark,above;
float rng(vec2 p){return fract(sin(dot(p,vec2(12.991,78.23)))*43758.5453);}
void main(){
 vec3 n=normalize(N),eye=normalize(cameraPosition-p);
 if(dot(n,eye)<0.)n=-n;
 float diff=dot(n,light);
 float rim=pow(1.-abs(dot(eye,n)),3.);
 vec3 col=base;
 float feather=st.z;
 if(feather>0.1){
    float v=abs(st.x);
    float line=st.y-v*(.155+.069*st.y)+st.x*.025;
    float detail=sin(line*feather*3.14159)*(1.-smoothstep(.34,1.3,fwidth(line)*feather));
    float fines=1.-smoothstep(.32,1.17,fwidth(line)*feather*.76);
    float finer=.5+(rng(vec2(floor(line*feather*.82),floor(st.x*2.)))-.5)*fines;
    float taper=1.-smoothstep(.42,.999,st.y);
    float shaft=(1.-smoothstep(.0,.047+fwidth(v)*.65,v))*taper;
    col*=.965+.035*detail+.09*(finer-.5)+.04*(1.-v);
    col+=vec3(.094,.072,.055)*shaft;
    float wear=sin(53.42*line-11.1*st.x)+.713*sin(31.14*line+st.x*4.96);
    col*=1.+.043*wear*(1.-smoothstep(.014,.065,fwidth(line)));
    col*=.88+.16*smoothstep(.1,.93,st.y);
    float edge=smoothstep(.87,1.,v)*.38+smoothstep(.953,1.,st.y)*.81;
    col+=vec3(.044,.039,.034)*edge;
 }
 float soft=clamp(diff*.77+.24,0.,1.);
 vec3 lit=mix(vec3(1.,.791,.538),vec3(.991,.946,.866),day);
 vec3 sky=vec3(.459,.514,.592)+vec3(.154,.151,.137)*n.y;
 vec3 sun=lit*(.443*soft+.114*max(diff,0.));
 float glint=pow(max(0.,dot(n,normalize(light+eye))),13.)*.029;
 float trans=smoothstep(.81,1.04,abs(p.x))*(.34+.66*max(0.,-dot(light,eye)))*(.66+.34*rim);
 float tail=1.-smoothstep(.187,.384,length(p.xz));
 float shadow=.89+.11*smoothstep(-.02,.037,p.y)+.083*tail;
 vec3 shade=col*(sky+sun*shadow)+lit*(glint+rim*(.024+.076*max(diff,0.)))+vec3(.083,.052,.033)*trans;
 vec3 shine=shade-vec3(.627);
 shade=min(shade,vec3(.627))+.336*(1.-exp(-2.69*max(vec3(0.),shine)));
 if(st.z<-.5)shade=base;
 vec3 pearl=vec3(.465,.665,1.);
 vec3 silver=col*(vec3(.317,.415,.607)+pearl*soft*.52)+pearl*(.026+.155*rim+.36*glint)*(.6+.4*soft)+vec3(.018,.035,.064);
 shade=mix(col*sky,shade,above);
 shade=mix(shade,vec3(.298,.382,.474)*(.79+.21*day),.063+.019*rim);
 shade=mix(shade,vec3(dot(shade,vec3(.28,.57,.15))),.084);
 gl_FragColor=vec4(clamp(mix(shade,silver,dark),0.,1.),1.);
}`;function Pf(){let i=847295;function e(){return i=i*16807%2147483647,i/2147483647}let t=[],n=[],r=[],s=[],a=[],o=0;function l(E,x,m,w=0){let R=t.length/3;for(let D=0;D<=x;D++)for(let L=0;L<=E;L++){let z=L/E,U=D/x,[F,N,Y,$]=m(z,U);if(t.push(F,N,Y),n.push(...$),s.push(o),r.push(z*2-1,U,w),D&&L){let ie=R+D*(E+1)+L;a.push(ie-E-2,ie-1,ie,ie-E-2,ie,ie-E-1)}}}function h(E,x,m=32,w=36){let R=E[0][0],D=E.at(-1)[0];l(m,w,(L,z)=>{let U=xr(R,D,z),[F,N,Y]=vr(U,E),$=L*hn*2;return[F*ht($),N+Y*At($),U,x(U,$,z)]})}function c(E,x,m,w=!1){l(18,12,(R,D)=>[E[0]+x[0]*At(2*hn*R)*ht(D*hn),E[1]+x[1]*At(D*hn),E[2]+x[2]*ht(2*hn*R)*ht(D*hn),rt(m)],w?-1:0)}function u(E,x,m=9){let w=new tr(E.map(R=>new ul(...R)));l(m,E.length*4,(R,D)=>{let L=w.getPoint(D),z=w.getTangent(D),U=new ul(1,0,0).cross(z).normalize(),F=z.clone().cross(U),N=D*(E.length-1),Y=Rf(Math.floor(N),E.length-2),$=xr(E[Y][3],E[Y+1][3],N-Y);return L.addScaledVector(U,$*ht(R*2*hn)).addScaledVector(F,$*At(R*2*hn)),[L.x,L.y,L.z,x(D)]})}let d=[[-.263,.044,.047,.043],[-.206,.066,.036,.066],[-.161,.087,.017,.086],[-.107,.104,.004,.098],[-.024,.118,-.004,.105],[.042,.112,-.003,.107],[.115,.091,-.003,.086],[.196,.071,.002,.052],[.257,.037,.003,.025],[.27,.003,0,.002]],p=[[-.363,.004,.055,.007],[-.345,.031,.054,.032],[-.319,.055,.061,.051],[-.296,.064,.066,.057],[-.266,.068,.062,.063],[-.239,.067,.057,.065],[-.196,.065,.044,.066],[-.161,.038,.032,.056]];h(d,(E,x)=>Lt(rt(2957598),rt(5718069),(.46*At(x)+.5)*.84));function v(E,x,m,w,R,D,L,z){for(let U=0;U<w;U++)for(let F=0;F<R;F++){let N=2*hn*((F+.47*(U%2)+e()*.25)/R),Y=xr(x,m,(U+e()*.42)/w),$=D*(.81+.35*e()),ie=L*(.94+.17*e()),Q=.78+e()*.42,me=z(Y,N);l(5,6,(K,j)=>{let oe=Y+$*j,H=K*2-1,[ee,ge,fe]=vr(oe,E),Pe=N+H*ie*hl(1-.986*Gc(j,3.55))+.02*ht(j*3),Te=.001+.005*j*j+.001*(1-H*H)+.001*At(N*6)*j,Le=Lt(me[0],me[1],Gc(j,1.4));return[(ee+Te)*ht(Pe),ge+(fe+Te)*At(Pe),oe,sa(Le,Q*(.82+.16*j))]},26)}}v(d,-.207,.156,14,25,.087,.22,(E,x)=>[rt(3746339),Lt(rt(4403754),rt(10844238),ut(-.04,-.163,E)*Wi(0,At(x)))]);for(let E of[-1,1]){c([.042*E,-.053,.115],[.042,.044,.092],4731946);for(let x=-1;x<=1;x++){let m=E*(.04+x*.014);u([[m,-.075,.149,.007],[m,-.075,.19,.006],[m,-.07,.211-.006*gr(x),.0045],[m,-.057,.214,.002],[m,-.052,.205,3e-4]],w=>Lt(rt(10515261),rt(2104609),ut(.37,.59,w)),6)}}o=3,h(p,(E,x)=>Lt(rt(5519144),rt(7687465),.4+.5*At(x))),v(p,-.321,-.212,11,31,.06,.193,(E,x)=>{let m=.19+Wi(0,At(x))*.44+.245*e();return[Lt(rt(3679774),rt(4926232),m),Lt(rt(7492418),rt(13144140),m)]}),h([[-.419,9e-4,.035,.004],[-.415,.006,.047,.019],[-.409,.011,.054,.022],[-.399,.017,.062,.019],[-.382,.023,.065,.018],[-.36,.029,.064,.021],[-.342,.035,.063,.023],[-.317,.043,.061,.021]],(E,x)=>Lt(rt(2170658),rt(16035128),ut(-.387,-.358,E)),22,26),h([[-.407,.002,.043,.002],[-.393,.017,.041,.006],[-.358,.028,.041,.011],[-.328,.034,.049,.015]],E=>Lt(rt(2629926),rt(12088867),ut(-.393,-.347,E)),16,14);for(let E of[-1,1])c([.025*E,.069,-.368],[.0021,.003,.0063],4335382),c([.048*E,.072,-.321],[.011,.016,.025],3679259),c([.056*E,.074,-.323],[.006,.0105,.011],15180342),c([.061*E,.075,-.325],[.003,.0074,.0069],1381403),c([.063*E,.078,-.328],[.0013,.0016,.0016],16773583,!0),u([[E*.033,.075,-.352,.005],[E*.054,.082,-.328,.0077],[E*.062,.091,-.307,.0073],[E*.059,.096,-.282,.002]],()=>rt(8146470)),u([[E*.013,.047,-.4,.001],[E*.029,.044,-.359,.0016],[E*.05,.053,-.322,.0012]],()=>rt(2628631),6);o=2;for(let E=0;E<12;E++){let x=(E-5.5)/5.5,m=.292*x+.003*ht(4.6*x),w=.388-.042*x*x+.007*e(),R=.882+.19*e();l(10,18,(D,L)=>{let z=D*2-1,U=(.017+.009*L)*z*hl(Wi(.002,1-L**24)),F=w*L,N=.116+F*At(m)-U*ht(m)-.001*z*z*L*L,Y=.007-.042*L*L+.004*(1-z*z)-.014*gr(x)+.006*L*ht(x*3),$=.5+.5*At(L*36+x*1.3+.88*At(z*2.61)+.61*x*x),ie=Lt(rt(3681577),rt(8682611),ut(.28,.58,L)*(.382+.462*$));return ie=Lt(ie,rt(2432798),ut(.727+x*.035,.832+x*.014,L)),ie=Lt(ie,rt(10258800),ut(.975,.998,L)*.431),[.037*x+F*ht(m)+U*At(m),Y,N,sa(ie,R*(.9+.1*(1-z*z)))]},105)}for(let E=-5;E<=5;E++)l(6,8,(x,m)=>{let w=x*2-1;return[E*(.01+.008*m)+.018*w*hl(1-m**5),.038-.02*m+.005*(1-w*w)-.002*gr(E),.131+.152*m-.005*gr(E),Lt(rt(3746597),rt(4667438),m)]},50);let y=[[0,-.155,.107,.035],[.085,-.161,.141,.058],[.197,-.176,.207,.094],[.327,-.207,.25,.117],[.445,-.232,.243,.113],[.548,-.235,.217,.093],[.634,-.222,.191,.078],[.734,-.195,.177,.074],[.8,-.17,.156,.079],[.88,-.152,.128,.095],[.98,-.152,.114,.119],[1.14,-.163,.065,.174]];function g(E,x){let[m,w,R]=vr(E,y),D=fl((x-m)/(w-m));return R+.022*ht(D*hn*1.48)-.058*D*D}let f=[[1.019,-.198,.037,.61,-.203,.023,.048],[1.108,-.117,.039,.604,-.184,.03,.059],[1.155,-.027,.039,.59,-.162,.031,.061],[1.144,.069,.04,.582,-.144,.029,.042],[1.121,.155,.041,.565,-.122,.03,.029],[1.048,.206,.043,.546,-.106,.026,.014],[.981,.242,.045,.531,-.097,.021,.01],[.907,.251,.046,.513,-.089,.019,.006],[.845,.258,.047,.499,-.08,.013,.003],[.785,.255,.049,.483,-.072,.01,0]];o=1;for(let E of[-1,1]){let x=function(m,w,R,D,L,z,U,F,N,Y=!1){let $=e(),ie=e(),Q=e()-.5;F<=1&&(R+=Q*(F===0?.028:.006),D+=Q*(F===0?.016:.023));let me=Math.hypot(D-w,R-m),K=(D-w)/me,j=-(R-m)/me,oe=e(),H=.813+.292*e(),ee=rt(5590082),ge=rt(2433829),fe=rt(6906460),Pe=rt(9734009),Te=rt(11507061),Le=Lt(rt(3286816),rt(5980208),oe*.58+ut(.83,.1,m)*.31),O=Lt(Le,rt(9136455),.19*oe+.14),Ke=F===0,Oe=F<=1;l(Oe?10:6,Oe?34:10,(xe,te)=>{let de=xe*2-1,pe=Ke&&N<7?.99-.275*ut(.511,.921,te):1;if(Oe&&te>.471){let re=gr(te-(.784+.17*At($*52))),ve=ut(.048,0,re)*ut(.39,.93,gr(de));pe*=1-.41*ve*+(de*Q>0)}let P=L*de*pe*hl(Wi(.001,1-Gc(te,Oe?24:6.5)))*(.6+.4*ut(0,.34,te));Ke&&N<6&&(P*=de>0?.852:1.096);let C=te*me-(Oe?.003:.004)*de*de*te*te,k=z*ht(te*hn),W=m+(R-m)*C/me+K*(P+k),V=w+(D-w)*C/me+j*(P+k),ne=g(W,V)+.004*(1-de*de)+.0025*de+.008*ht(te*hn),ce;if(Oe){if(Ke){let he=vr(W,y)[0],_e=ut(.72,1,W),Ne=g(W,he+.12)+.006-.125*(V-he);ne=xr(ne,Ne+.01*(1-de*de),_e)+U*te*te*.67+.0018*Wi(0,7-N)*ut(.28,.77,te),ne+=.01*P/.03*_e+.004*ht(7*W+N)*ut(.72,1,te)}else ne+=U*te*te;ce=Lt(Ke?ee:fe,ge,.045+.93*ut(.38,.97,te));let re=Ke?.176*ut(.1,4,N)*ut(10.7,6.4,N):.192*ut(.365,.656,m),ve=ut(.24,.46,te)*ut(.83-.1*oe,.63-.15*oe,te);ce=Lt(ce,Pe,ve*re),ce=sa(ce,.932+.123*At(te*32.6+1.72*oe+gr(de)*.721)*ut(.967,.639,te));let ze=ut(.04,.46,te)*ut(.967,.78,te);ce=Lt(ce,rt(9734526),ze*(Ke?.052:.136)*ie),ce=Lt(ce,Te,(.036+.148*$)*ut(.941,1,te))}else{let re=U*(.87+.13*ht(te*hn))+.005*te;ne=Y?g(W,V)-re*.92-.004*(1-de*de):ne+re,ce=Lt(Le,O,ut(.2,.97,te)*.85),ce=sa(ce,(.65+.33*te+.09*(1-de*de))*(F===2?.83:1)),ce=Lt(ce,Te,ut(.928,1,te)*(.116+.16*$));let ve=.5+.5*ht(W*54.8+ht(V*73.4)+V*14.2+oe*1.75);ce=Lt(ce,rt(11636323),(.115+.131*ie)*ve*ut(.548,.926,te)*(.389+.61*ut(.386,.599,W)))}return[W*E,ne,V,sa(ce,H*(.97-.09*de*de))]},Oe?128:46)};l(22,58,(m,w)=>{let R=.016+w*.761,[D,L,z]=vr(R,y),U=.5-.5*At(m*2*hn),F=D+(L-D)*U*(.72-.16*w*w),N=g(R,F)+ht(m*2*hn)*(.052-.029*w);return[E*R,N,F,Lt(rt(4796705),rt(2301213),w)]}),f.forEach(([m,w,R,D,L,z,U],F)=>x(D,L,m,w,R,z,U,0,F));for(let m=0;m<16;m++){let w=m/15,R=.072+w*.424,D=-.076-.034*w,L=.071+.668*w,z=vr(L,y)[1]+.018+e()*.009;x(R,D,L,z,.038+.006*w,.006,.001,1,m)}for(let m=0;m<5;m++)for(let w of[!1,!0]){let R=[21,23,26,30,33][m];if(!(w&&m===3))for(let D=0;D<R;D++){let L=(D+e()*.56)/R,z=.066+L*.628,[U,F]=vr(z,y),N=[.727,.535,.389,.262,.165][m],Y=U+.009+.014*e(),$=z+(.018+.267*L**2)*N,ie=U+(F-U)*(N*(1-.511*L**6)+.035*e()),Q=.035-.0037*m+.004*e();x(z,Y,$,ie,Q,.003+.003*e(),.024+m*.005+.004*e(),m+2,D,w)}}for(let m=0;m<31;m++){let w=.069+.086*e(),R=-.152+.164*e(),D=w+.022+.038*e(),L=R+.105+e()*.059;x(w,R,D,L,.019,.004,.033+.009*e(),6,m)}}let M=new Ft;for(let[E,x,m]of[["position",t,3],["tint",n,3],["quill",r,3],["rig",s,1]])M.setAttribute(E,new We(x,m));M.setIndex(a),M.computeVertexNormals();let _={dark:{value:0},above:{value:1},motion:{value:new _t},control:{value:new ul},light:{value:new ul},day:{value:0}},b=new it({uniforms:_,vertexShader:$1,fragmentShader:j1,side:mt}),T=new nt(M,b),S=new En,A=new Vt(34,1,.05,55);return S.add(T),T.frustumCulled=!1,function(x,m){let{time:w,aspect:R,turn:D,climb:L,burst:z,day:U,birdYaw:F,heading:N,elevation:Y,scale:$=1}=m,ie=w*10.62+.42*ht(w*1.79),Q=(w+3.5)%12.74,me=ut(0,.79,Q)*ut(2.58,1.63,Q),K=m.power??Math.max(Wi(0,L)*.824,.682*me,.52*z),j=L*.36-.021*K*ht(ie)+.012*At(w*1.87),oe=-D*.566+.031*ht(w*.723)+.021*At(w*1.14);if(_.motion.value.set(ie,K,D,Wi(0,-L)*.74+z*.23),_.control.value.set(D*.25,.14*ht(w*.94)+.03*At(w*3.4)+D*.24,1+D*D*.278+.051*ht(w*2.21)+.314*K-.234*z),_.light.value.set(-1,xr(.71,1.02,U),xr(-.824,.63,U)).normalize(),_.day.value=U,m.sunTime){let Pe=m.sunTime;_.dark.value=Pe.night,_.above.value=ut(-.058,.15,Pe.sun.y),_.light.value.copy(Pe.light),_.light.value.y+=.157,_.light.value.normalize()}T.rotation.set(j,-F,oe,"YXZ"),T.position.y=.033*ht(w*1.52)+.015*At(w*2.273)-.059*K*ht(ie-.5),T.position.x=.044*ht(w*1.063),T.position.z=.048*At(w*.733);let H=Q1(R)/$*(1+.034*ht(.89*w)+.019*ht(.274*w)),ee=Math.min(1.488,.295-Y*.884+.021*ht(.91*w));A.position.set(-H*ht(N)*At(ee),H*ht(ee),H*At(N)*At(ee)),A.up.set(0,1,0),A.lookAt(0,0,0);let ge=m.panX??.013*Math.sin(w*.641)+.006*Math.cos(w*1.81)-D*.027,fe=m.panY??.135+.01*Math.sin(w*1.22)+.008*Math.sin(w*.718);A.setViewOffset(1e3*R,1e3,-1e3*R*ge,-1e3*fe,1e3*R,1e3),x.clearDepth(),x.render(S,A)}}function Q1(i){return Math.max(4.95,9.72/Math.max(.83,i))}var{clamp:dl,lerp:yr}=qe,ev=(...i)=>new G(...i),_r=[[-8100,5840,9300,410],[-5215,6150,5700,380],[-3430,6830,2090,291],[-2930,7590,-650,243],[-1220,7740,-2880,220],[920,7510,-3530,248],[3280,7240,-2840,293],[4360,6860,-340,300],[3410,6670,2800,331],[1290,6490,4600,301],[-1410,6200,5330,354],[-4070,5660,4890,412],[-7220,5e3,5070,441],[-10600,4470,6610,431],[-13130,3930,8930,405],[-14940,3610,10610,291],[-16220,3320,10810,206],[-16800,3100,10120,126],[-16830,3005,9430,96],[-16950,2974,8990,67],[-16959,2951,8680,45],[-16914,2940,8490,37],[-16788,2946,8210,39],[-16605,2966,7950,72],[-16070,2988,7430,119],[-15590,3070,6900,155],[-15100,3220,5950,213],[-13620,3420,5100,258],[-12100,4020,5460,293],[-11460,4710,7110,337],[-11220,5250,8970,349],[-10060,5620,9780,336]];function If(i){let e=new tr(_r.map(f=>ev(...f)),!0);e.arcLengthDivisions=6400;let t=e.getLength(),n=Math.ceil(t/10),r=t/n,s=f=>(f%n+n)%n,a=[],o=[],l=0;for(let f=0;f<n;f++){let M=e.getUtoTmapping(f/n)*_r.length;M>=l&&(o.push(f),l++);let _=Math.floor(M),b=e.getPoint(M/_r.length),T=yr(_r[_][3],_r[(_+1)%_r.length][3],M-_),S=i(b.x,b.z),A=dl((T-45)*.42,4.8,125),E=S+A;b.y=Math.max(b.y,E),a.push({p:b,speed:T,bottom:E,s:M})}for(let f=0;f<2;f++){for(let M=0;M<n;M++){let _=a[M],b=a[s(M+1)];b.p.y=Math.max(b.p.y,_.p.y-r*.53)}for(let M=n-1;M>=0;M--){let _=a[M],b=a[s(M-1)];b.p.y=Math.max(b.p.y,_.p.y-r*.53)}}for(let f=0;f<3;f++){let M=a.map(_=>_.p.y);for(let _=0;_<n;_++){let b=Math.floor(a[_].speed*.73/r),T=0,S=0;for(let A=-b;A<=b;A++){let E=b+1-Math.abs(A);T+=M[s(_+A)]*E,S+=E}a[_].p.y=Math.max(a[_].bottom,T/S)}}let h=new Float64Array(n);for(let f=0;f<n;f++){let M=dl(a[f].speed*.85/r,3,40),_=Math.floor(M),b=0,T=0;for(let S=-_;S<=_;S++){let A=1+Math.cos(Math.PI*S/M);b+=a[s(f+S)].p.y*A,T+=A}h[f]=b/T}let c=[];for(let f=0;f<n;f++)h[f]<a[f].bottom&&c.push(f);c.sort((f,M)=>a[M].bottom-h[M]-(a[f].bottom-h[f]));for(let f of c){let M=a[f].bottom-h[f];if(M<=0)continue;let _=dl(Math.round(a[f].speed*1.6/r),6,75);for(let b=-_;b<=_;b++)h[s(f+b)]+=M*(.5+.5*Math.cos(b*Math.PI/_))}for(let f=0;f<n;f++)a[f].p.y=h[f];let u=new Float64Array(n+1);for(let f=0;f<n;f++)u[f+1]=u[f]+a[f].p.distanceTo(a[s(f+1)].p);let d=u[n];function p(f){(f<0||f>=d)&&(f=(f%d+d)%d);let M=0,_=n;for(;_-M>1;){let b=M+_>>1;u[b]<=f?M=b:_=b}return M+(f-u[M])/(u[_]-u[M])}function v(f){let M=p(f),_=Math.floor(M),b=a[s(_)],T=a[s(_+1)];return b.p.clone().lerp(T.p,M-_)}function y(f){let M=p(f),_=Math.floor(M),b=a[s(_)],T=a[s(_+1)],S=yr(b.s,T.s===0?_r.length:T.s,M-_),A=v(f),E=yr(b.speed,T.speed,M-_),x=v(f+E*1.17).sub(v(f-E*.42)),m=Math.atan2(x.x,-x.z),w=Math.atan2(x.y,Math.hypot(x.x,x.z)),R=(K,j,oe,H)=>qe.smoothstep(S,K,j)*(1-qe.smoothstep(S,oe,H)),D=R(.05,2.8,8.5,11),L=R(18.2,20,23,25.8),z=(K,j)=>Math.atan2(Math.sin(K-j),Math.cos(K-j)),U=m+z(Math.atan2(-A.x,A.z),m)*D*.89+L*.35,F=yr(w*.6-.095,Math.atan2(7782-A.y,Math.hypot(A.x,A.z))-.138,D);F=yr(F,-.176-.055*R(18.4,20.5,21.5,22.8),L);let N=R(26.45,27.73,29.45,31.72),Y=z(Math.atan2(-A.x,A.z),m);U+=N*Y*.62,F=yr(F,.071,N);let $=Math.max(0,1-qe.smoothstep(S,0,1.34),qe.smoothstep(S,30.25,32));U+=$*z(Math.atan2(-A.x,A.z),U),F=yr(F,-.045,$);let ie=R(12.2,14.8,17.9,19.8);F-=ie*.055;let Q=v(f+E*1.6).sub(A),me=dl(z(Math.atan2(Q.x,-Q.z),m)*2.25,-.8,.8);return{p:A,yaw:U,elevation:F,direction:m,speed:E,bank:me,climb:w,section:S}}function g(f){let M=1/0,_=0;for(let b=0;b<n;b++){let T=f.distanceToSquared(a[b].p);T<M&&(M=T,_=u[b])}return _}return{len:d,at:y,nearest:g,places:o.map(f=>u[f]),duration:a.reduce((f,M,_)=>f+(u[_+1]-u[_])/M.speed,0)}}var Re=i=>document.querySelector(i),Hc=Math.PI/180,en=qe.clamp,ri=qe.lerp,Si={flower:'<g transform="translate(12 12)"><path d="M-2-3C-7-12 7-12 2-3C10-10 13 3 3 1C13 5 2 14 0 4C-2 14-13 5-3 1C-13 3-10-10-2-3Z"/><circle r="1.7"/></g>',bird:'<path d="m2 5 5 2 4 3h2l4-3 5-2-1 4-4 4-3 1 1 5-3-1-3 1 1-5-3-1-4-4z"/>',noBird:'<path d="M2 5l4 2m5 3h2l4-3 5-2-1 4-4 4-2 .5m-1 2 1 3.5-3-1-3 1 1-5-3-1-4-4-1-4M3 2l18 20"/>',camera:'<path d="M8 6l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="4"/>',eye:'<path d="M2 12Q12 -3 22 12Q12 27 2 12z"/><circle cx="12" cy="12" r="3"/>',sun:'<circle cx="12" cy="12" r="4.6"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',set:'<path d="M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 2v5M4 8l2 2M20 8l-2 2M2 13h1m18 0h1"/>',vol:'<path d="M4 9h3l5-4v14l-5-4H4z"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',shrink:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',help:'<circle cx="12" cy="12" r="9.4"/><path d="M9.3 9.1a2.7 2.7 0 1 1 4.2 2.3c-1 .7-1.5 1.1-1.5 2.4m0 3h.01"/>',route:'<path d="m21 3-7 18-3.2-7.8L3 10zM11 13l10-10"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>'};function Xi(i,e,t,n=""){let r=Re("#"+i);r.innerHTML='<svg viewBox="0 0 24 24">'+e+"</svg>"+n,r.setAttribute("aria-label",t)}var aa;function Gt(i){Re("#toast").textContent=i,Re("#toast").style.opacity=1,clearTimeout(aa),aa=setTimeout(()=>Re("#toast").style.opacity=0,1800)}async function tv(){let i=new Qo({canvas:Re("canvas"),antialias:!0,powerPreference:"high-performance"});i.autoClear=!1;let e=new En,t=new Vt(44,innerWidth/innerHeight,.01,100);function n(){let B=innerWidth,q=innerHeight;t.aspect=B/q,t.fov=en(44*Math.pow(1.5/t.aspect,.28),41,68),t.updateProjectionMatrix(),i.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt(302e4/(B*q)))),i.setSize(B,q,!1)}n(),window.addEventListener("resize",n);let r=await sf(assets),s=await Cf(e,r),a=Pf();r.release();let o=If(Nn),l=Re("canvas"),h=new Set,c=Re("#manual"),{sin:u,cos:d,atan2:p,hypot:v,abs:y,max:g,min:f,exp:M}=Math,_=(B,q)=>p(u(B-q),d(B-q)),b=(B,q)=>1-M(-q*B),T=new Hi,S=new Hi,A=new Hi,E=new Hi,x={x:0,y:0,u:0,fast:0},m,w,R,D,L,z,U,F,N=0,Y=!1,$=il(),ie=of(assets.music,Gt),Q=$.day,me=!1,K=!1,j,oe=!0,H=!0,ee=!1,ge=!1,fe=!1,Pe=0,Te=0,Le=0,O=0,Ke=1,Oe=1,xe=1,te=1.32,de=!1,pe=matchMedia("(pointer:coarse)"),P=300/3.6,C=P,k=1,W=0,V=!1,ne=1.88,ce=0,re=100/3.6;function ve(B,q){return ce=q?Math.min(1.14,ce+B):0,q?re*(.092+.908*qe.smoothstep(ce,.014,1.14)):0}function ze(){let B=V?"\u7EE7\u7EED\u98DE\u884C":"\u60AC\u505C";Re("#KeyS").classList.toggle("latched",V),ce=0,Re("#walkTag").textContent=V?"\u524D\u79FB":"\u52A0\u901F",Re("#autoWTag").textContent=V?"\u524D\u79FB":"\u52A0\u901F",Re("#holdTag").textContent=V?"\u7EED\u98DE":"\u60AC\u505C",Re("#autoS").classList.toggle("latched",V),Re("#autoHoldTag").textContent=V?"\u7EE7\u7EED":"\u60AC\u505C",Re("#speedLabel").textContent=V?"\u60AC\u505C":"\u7A7A\u901F",Re("#readings").classList.toggle("resting",V);let q=Re("#halt");q.hidden=!oe&&!ge,q.setAttribute("aria-pressed",V?"true":"false"),Xi("halt",V?'<path d="m8 5 11 7-11 7Z"/>':'<path d="M8 5v14M16 5v14" stroke-width="3"/>',B)}function he(){(oe||ge)&&(fe&&Ge(!1),j.close(),V=!V,S.set(0,0,0),C=k=F=0,h.delete("KeyW"),h.delete("ShiftLeft"),Re("#KeyW").classList.remove("on"),Y=!1,x.fast=x.x=x.y=x.u=0,br(),V&&(W=0),ze(),Gt(V?pe.matches?"\u5DF2\u60AC\u505C":"\u5DF2\u60AC\u505C \xB7 W \u524D\u79FB \xB7 S \u7EE7\u7EED":ge?"\u7EE7\u7EED\u5DE1\u822A":"\u7EE7\u7EED\u98DE\u884C \xB7 300 km/h"))}function _e(B){K=B,j.close(),clearTimeout(aa),Re("#toast").style.opacity=0,c.open&&c.close(),document.body.classList.toggle("immersive",B),Re("#hud").classList.toggle("off",B),!B&&document.pointerLockElement&&document.exitPointerLock()}function Ne(B){let q=Re("#stay").checked,be=V||q&&(oe||ee||ge);be?(ee=!1,oe=!0):!ee&&!q&&(oe=!0),ke(B,!1,be)}function Be(){ze(),Xi("view",H?Si.bird:Si.noBird,(H?"\u9690\u85CF\u96C4\u9E70":"\u663E\u793A\u96C4\u9E70")+"  /  V"),Re("#view").setAttribute("aria-pressed",String(!H)),Xi("full",document.fullscreenElement?Si.shrink:Si.expand,"\u5207\u6362\u5168\u5C4F  /  F");let B=ge?"\u9000\u51FA\u5DE1\u822A":"\u9AD8\u901F\u5DE1\u822A";Xi("tour",Si.route,B+"  /  C",B),Re("#tour").classList.toggle("active",ge),Xi("help",Si.help,"\u98DE\u884C\u6307\u5357  /  ?"),Xi("close",Si.close,"\u5173\u95ED"),Re("#guide").classList.toggle("cruising",ge),Re("#style").value=oe?"soar":ee?"glide":"free",Re("#guide").classList.toggle("old",!oe),Re("#styleKey").textContent=ee?"\u5347\u964D":"\u524D\u540E",Re("#flightInfo").textContent=oe?"\u6301\u7EED\u98DE\u884C \xB7 \u9ED8\u8BA4 300 km/h\u3002\u6309 W \u52A0\u901F\uFF0C\u677E\u5F00\u56DE\u5230 300\u3002\u6309\u4E00\u4E0B S \u60AC\u505C\uFF0C\u518D\u6309\u4E00\u4E0B S \u7EE7\u7EED\u98DE\u884C\u3002\u60AC\u505C\u65F6\u6309\u4F4F W \u524D\u79FB\uFF0C\u6700\u9AD8 100 km/h\uFF0C\u677E\u5F00\u5373\u505C\u3002\u53EF\u81EA\u7531\u73AF\u987E\u3001\u6A2A\u79FB\u548C\u5347\u964D\u3002\u6309 G \u5207\u6362\u5230\u81EA\u7531\u79FB\u52A8\u3002":ee?"\u6ED1\u7FD4 \xB7 \u6301\u7EED\u5411\u524D\uFF0CW \u548C S \u5347\u964D\u3002\u6309 G \u5207\u56DE\u6301\u7EED\u98DE\u884C\u3002":"\u81EA\u7531\u79FB\u52A8 \xB7 \u677E\u5F00\u6309\u952E\u5373\u60AC\u505C\u3002\u6309 G \u6062\u590D 300 km/h \u6301\u7EED\u98DE\u884C\u3002",Re("#riseHelp").textContent=ee?"\u52A0\u901F / \u51CF\u901F":"\u5347\u964D",Re("#frontKeys").textContent=oe?"\u6309\u4F4F\u52A0\u901F / \u60AC\u505C\u6216\u7EED\u98DE":ee?"\u4E0A\u5347 / \u4E0B\u964D":"\u524D\u8FDB / \u540E\u9000",Re("#touchScheme").textContent=oe?"\u81EA\u52A8\u524D\u98DE\uFF0C\u6ED1\u52A8\u5C4F\u5E55\u8F6C\u5411\u3002\u8F7B\u70B9\u6682\u505C\u56FE\u6807\u60AC\u505C\uFF0C\u518D\u70B9\u4E00\u6B21\u7EE7\u7EED\u3002\u6447\u6746\u524D\u63A8\u52A0\u901F\u3001\u540E\u62C9\u51CF\u901F\uFF0C\u5DE6\u53F3\u6A2A\u79FB\u3002\u53F3\u4FA7\u7BAD\u5934\u5347\u964D\u3002":ee?"\u6301\u7EED\u5411\u524D\u6ED1\u7FD4\u3002\u5DE6\u4FA7\u6447\u6746\u63A7\u5236\u5347\u964D\u548C\u5DE6\u53F3\u5E73\u79FB\uFF0C\u53F3\u4FA7\u4E0A\u4E0B\u7BAD\u5934\u8C03\u8282\u901F\u5EA6\u3002":"\u5DE6\u4FA7\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u4FA7\u7BAD\u5934\u63A7\u5236\u5347\u964D\u3002",Re("#go").setAttribute("aria-label","\u52A0\u901F"),Re("#rise").setAttribute("aria-label",ee?"\u63D0\u9AD8\u6ED1\u7FD4\u901F\u5EA6":"\u4E0A\u5347"),Re("#fall").setAttribute("aria-label",ee?"\u964D\u4F4E\u6ED1\u7FD4\u901F\u5EA6":"\u4E0B\u964D"),Re("#upKeys").textContent=ee?"\u52A0\u901F / \u51CF\u901F":"\u4E0A\u5347 / \u4E0B\u964D"}function Se(){for(let B of h)document.getElementById(B)?.classList.remove("on");ce=0,h.clear(),Me=null,Y=!1,x.x=x.y=x.u=x.fast=0,br()}function Ge(B){fe=B,ie.quiet(B||document.hidden),Re("#paused").hidden=!B,Se(),B&&document.pointerLockElement&&document.exitPointerLock()}function ke(B,q=!1,be=!1){V=be,c.open&&c.close(),j?.close(),Ge(!1),ge=!1,de=!1,Te=0,S.set(0,0,0),z=U=F=O=Le=N=0,Ke=1;let Ie=ea[B];T.set(...Ie.p),m=L=w=Ie.y*Hc,R=D=Ie.a*Hc,T.y=g(T.y,Nn(T.x,T.z)+1.85),me=!1,W=0,C=oe&&!V?P:0,k=1,F=C,S.set(u(m)*F,0,-d(m)*F),t.zoom=Ke=Ie.zoom||1,Be(),q||Gt(Ie.name)}function je(){ge&&(ge=!1,V=V&&oe,C=oe&&!V?P:0,F=C,me=!1,S.set(u(m)*F,0,-d(m)*F),w=m,D=R,O=Le=0,Be(),Gt("\u5DF2\u63A5\u7BA1\u98DE\u884C"))}function X(){if(j.close(),k=1,ge){je();return}Ge(!1),V=!1;let B=o.nearest(T),q=o.at(B),be=q.p.distanceTo(T);T.copy(q.p),Te=B,ge=!0,S.set(0,0,0),O=Le=0,be>240&&(m=q.yaw,L=q.direction,R=q.elevation),Be(),Gt(pe.matches?"\u9AD8\u901F\u5DE1\u822A \xB7 \u6ED1\u52A8\u73AF\u987E":"\u9AD8\u901F\u5DE1\u822A \xB7 S \u60AC\u505C\u6216\u7EE7\u7EED\uFF0C\u9F20\u6807\u73AF\u987E")}function we(B){V=!1,oe=B==="soar",ee=B==="glide",me=!1,C=oe?P:0,F=C,S.set(u(m)*F,0,-d(m)*F),Se(),Be(),Gt(oe?"\u6301\u7EED\u98DE\u884C \xB7 300 km/h":ee?"\u6301\u7EED\u6ED1\u7FD4 \xB7 W / S \u5347\u964D":"\u81EA\u7531\u79FB\u52A8 \xB7 W / S \u524D\u540E")}function le(){Le=O=0,Ke=1,ge||(w=m+_(L,m),D=-.045,me=!1)}Re("#tour").onclick=X,Re("#halt").onclick=he,Re("#rangeBird").oninput=B=>{ne=Number(B.target.value),Re("#rangeVal").textContent=ne.toFixed(2)+" \xD7"},Re("#rangeBird").ondblclick=()=>{Re("#rangeBird").value="1.88",ne=1.88,Re("#rangeVal").textContent="1.88 \xD7"},Re("#immersive").onclick=()=>_e(!0),Re("#view").onclick=()=>{H=!H,Be(),Gt(H?"\u96C4\u9E70\u5DF2\u663E\u793A":"\u96C4\u9E70\u5DF2\u9690\u85CF")},Re("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Gt("\u8BF7\u4F7F\u7528\u6D4F\u89C8\u5668\u5168\u5C4F\u6A21\u5F0F")}},document.addEventListener("fullscreenchange",Be),document.fullscreenEnabled||(Re("#full").hidden=!0),Re("#style").onchange=B=>{je(),we(B.target.value),Re("#stay").checked=B.target.value==="free"};let ue=Re("#snowLight");function Ae(B,q=!1){ue.value=String(B),Oe=Number(ue.value)/100,Re("#snowVal").textContent=ue.value+"%",q&&Gt("\u96EA\u9762\u9AD8\u5149 \xB7 "+ue.value+"%")}ue.oninput=()=>Ae(ue.value),ue.ondblclick=()=>Ae(100),Re("#sensitivity").oninput=B=>{xe=+B.target.value,Re("#sensitivityVal").textContent=Math.round(xe*100)+"%"},Re("#tourRate").oninput=B=>{te=+B.target.value,Re("#tourRateVal").textContent=(te/1.32).toFixed(2)+" \xD7";let q=Math.round(o.duration/te);Re("#routeTime").textContent=Math.floor(q/60)+" \u5206 "+String(q%60).padStart(2,"0")+" \u79D2"},Re("#tourRate").oninput({target:Re("#tourRate")}),Re("#help").onclick=()=>{K&&_e(!1),j.close(),Se(),document.pointerLockElement&&document.exitPointerLock(),c.showModal()},Re("#close").onclick=()=>c.close(),c.onclick=B=>{let q=c.getBoundingClientRect();B.target===c&&(B.clientX<q.left||B.clientX>q.right||B.clientY<q.top||B.clientY>q.bottom)&&c.close()};let Me=null,He=-1e3;function yt(B,q){if(fe||c.open||!isFinite(B+q))return;W=0;let be=en(2.52/innerHeight,.0015,.0042)*xe/Math.sqrt(Ke);ge?(Le+=B*be,O=en(O-q*be,-1.32,1.32)):(Math.abs(q)>.45&&(me=!0),w+=B*be,D=en(D-q*be,-1.45,1.36))}let wt=()=>document.pointerLockElement===l;async function ft(){if(!l.requestPointerLock){Gt("\u62D6\u52A8\u9F20\u6807\u8C03\u6574\u89C6\u89D2");return}try{await l.requestPointerLock()}catch{Gt("\u6309\u4F4F\u9F20\u6807\u62D6\u52A8\u4E5F\u53EF\u73AF\u987E")}}document.addEventListener("pointerlockchange",()=>{Me=null,Y=!1,document.body.classList.toggle("locked",wt()),K&&!wt()&&!ye.active&&_e(!1),wt()&&Gt(ge?"\u9F20\u6807\u73AF\u987E \xB7 \u53F3\u952E\u63A5\u7BA1 \xB7 Esc \u91CA\u653E\u9F20\u6807":oe?"\u9F20\u6807\u8F6C\u5411 \xB7 W \u52A0\u901F \xB7 Esc \u91CA\u653E\u9F20\u6807":"\u9F20\u6807\u73AF\u987E \xB7 \u6309\u4F4F\u53F3\u952E\u98DE\u884C \xB7 Esc \u91CA\u653E\u9F20\u6807")}),document.addEventListener("mousemove",B=>{wt()&&yt(B.movementX,B.movementY)}),l.oncontextmenu=B=>B.preventDefault(),l.onpointerdown=B=>{if(K&&B.pointerType==="touch"&&!Me&&(He=-1e3),fe){Ge(!1);return}if(B.button===2&&(je(),Y=!0),wt()){B.button===0&&document.exitPointerLock();return}if(B.pointerType==="touch"&&performance.now()-He<235){Ge(!0),He=-1e3;return}Me||(l.setPointerCapture(B.pointerId),Me={id:B.pointerId,x:B.clientX,y:B.clientY,path:0})},l.onpointermove=B=>{if(!Me||Me.id!==B.pointerId||wt())return;let q=B.clientX-Me.x,be=B.clientY-Me.y;Me.x=B.clientX,Me.y=B.clientY,Me.path+=v(q,be),yt(q,be)},addEventListener("mouseup",B=>{B.button===2&&(Y=!1)}),l.onpointerup=B=>{B.button===2&&(Y=!1),!(!Me||Me.id!==B.pointerId)&&(Me.path<4&&(B.pointerType==="touch"?(He=performance.now(),K&&_e(!1)):B.button||ft()),Me=null)},l.onpointercancel=()=>{Me=null,Y=!1},l.addEventListener("wheel",B=>{B.preventDefault(),Ke=en(Ke*M(-B.deltaY*(B.deltaMode===1?.05:.0014)),.72,2.55)},{passive:!1});let Kt=Re("#stick"),Sn=Re("#nub"),wi=null;function br(){wi=null,Sn.style.transform="translate(0px,0px)"}function qn(B){if(wi!==B.pointerId)return;let q=Kt.getBoundingClientRect(),be=B.clientX-q.x-q.width/2,Ie=B.clientY-q.y-q.height/2,Fe=q.width*.36,Xe=g(Fe,v(be,Ie));x.x=be/Xe,x.y=-Ie/Xe,Sn.style.transform="translate("+x.x*Fe+"px,"+-x.y*Fe+"px)"}Kt.onpointerdown=B=>{fe&&Ge(!1),je(),wi=B.pointerId,Kt.setPointerCapture(wi),qn(B)},Kt.onpointermove=qn,Kt.onpointercancel=Kt.onpointerup=B=>{B.pointerId===wi&&(br(),x.x=x.y=0)};for(let[B,q]of[["rise",1],["fall",-1],["go",2]]){let be=Re("#"+B);be.onpointerdown=Ie=>{fe&&Ge(!1),q!==2&&je(),be.setPointerCapture(Ie.pointerId),q===2?x.fast=1:x.u=q},be.onpointerup=be.onpointercancel=()=>{q===2?x.fast=0:x.u=0}}let qi={KeyC:"tour",KeyV:"view",KeyB:"cameras",KeyF:"full",Slash:"help"},fs=B=>({ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowRight:"KeyD",ArrowLeft:"KeyA",ControlRight:"ControlLeft",ShiftRight:"ShiftLeft",KeyQ:"ControlLeft",KeyE:"Space"})[B]||B,Mr=["Space","ControlLeft","KeyW","KeyA","KeyD","KeyS"];addEventListener("keydown",B=>{if(B.altKey||B.metaKey||B.isComposing||B.ctrlKey&&B.code==="KeyS"||!c.open&&ye.key(B))return;if(/^Digit[1-9]$/.test(B.code)){B.repeat||Ne(Number(B.code.at(-1))-1);return}if(c.open)return;let q=fs(B.code);if(q==="Escape"){j.close(),K?_e(!1):wt()&&document.exitPointerLock();return}if(q==="KeyI"||q==="KeyH"){B.repeat||_e(!K);return}if(q==="KeyB"&&K&&_e(!1),q==="KeyK"&&!B.ctrlKey){B.repeat||ms();return}if(q==="KeyM"||q==="KeyJ"){if(!B.repeat){let be=q==="KeyJ"?"music":"wind";Gt((be==="music"?"\u914D\u4E50":"\u98CE\u58F0")+(j.switchSound(be)?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"))}return}if(q==="KeyN"&&!B.ctrlKey){B.repeat||Gt(j.weather());return}if(q==="KeyT"){B.repeat||(j.run(!$.run),Gt($.run?"\u663C\u591C\u6D41\u8F6C":"\u5F53\u524D\u5929\u8272\u5DF2\u56FA\u5B9A"));return}if(!(j.active()&&B.target.matches?.("select,input")&&["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","Home","End"].includes(B.code))){if(!B.ctrlKey&&["Minus","Equal","NumpadAdd","NumpadSubtract","Digit0","Numpad0"].includes(q)){B.preventDefault();let be=q==="Minus"||q==="NumpadSubtract"?-5:5;Ae(q.endsWith("0")?100:Math.round(100*Oe)+be,!0);return}if(!(B.ctrlKey&&![...Mr,"ShiftLeft"].includes(q))&&[...Object.keys(qi),...Mr,"KeyH","KeyR","KeyP","ShiftLeft","Escape","KeyG","KeyX"].includes(q)&&(B.preventDefault(),!B.repeat)){if(q==="KeyS"&&(oe||ge)){he();return}qi[q]?Re("#"+qi[q]).click():q==="KeyP"?Ge(!fe):q==="KeyR"?ke(0):q==="KeyX"?le():q==="KeyG"?(je(),we(oe?"free":"soar"),Re("#stay").checked=!oe):(j.close(),Mr.includes(q)&&q!=="KeyW"&&q!=="KeyS"&&je(),fe&&Ge(!1),h.add(q),document.getElementById(q)?.classList.add("on"))}}}),addEventListener("keyup",B=>{let q=fs(B.code);h.delete(q),q==="KeyW"&&!h.has("ShiftLeft")&&(ce=0),document.getElementById(q)?.classList.remove("on")}),addEventListener("blur",Se),document.addEventListener("visibilitychange",()=>{Z=performance.now(),document.hidden&&Se(),ie.quiet(document.hidden||fe)});let Sr=Re("#strip"),ds=[];for(let B=-12;B<=12;B++){let q=document.createElement("span");Sr.append(q),ds.push(q)}let wr=Re("#bearing"),oa=Re("#alt"),la=Re("#speed");function pl(){j.tick();let B=(m/Hc%360+360)%360;wr.textContent=String(Math.round(B)%360).padStart(3,"0")+"\xB0";let q=Math.floor(B/5);ds.forEach((be,Ie)=>{let Fe=q+Ie-12;be.className=Fe%9===0?"major":"";let Xe=Fe%9===0?["N","NE","E","SE","S","SW","W","NW"][(Fe/9+8)%8]:"";be.textContent!==Xe&&(be.textContent=Xe),be.style.left="calc(50% + "+(Fe*5-B)*3.48+"px)"}),Re("#speedLabel").textContent=V?F>.06?"\u524D\u79FB":"\u60AC\u505C":"\u7A7A\u901F",oa.textContent=Math.round(T.y).toLocaleString("en-US"),la.textContent=Math.round(F*3.6)}function ca(B){if(B>.04){let Ve=Math.ceil(B/.03334);for(let Ue=0;Ue<Ve;Ue++)ca(B/Ve);return}let q=Ve=>b(Ve,B),be=h.has("ShiftLeft")||x.fast>0,Ie=h.has("KeyW"),Fe=V&&!Ie&&!be&&x.y<=.15,Xe=ve(B,V&&!Fe),st=0,gt=0,ot=L;if(ge){let Ve=o.at(Te);k=Fe?0:ri(k,be?1.86:Ie?1.56:1,q(5.8)),k<.001&&(k=0),F=V?Xe:Ve.speed*te*k,V&&(k=0),Te=(Te+F*B)%o.len,Ve=o.at(Te),T.copy(Ve.p),ot=Ve.direction,m+=_(Ve.yaw+Le,m)*q(9),R=ri(R,en(Ve.elevation+O,-1.45,1.36),q(8)),gt=Fe?0:Ve.bank,st=Fe?0:Ve.climb}else{let Ve=en(+h.has("KeyD")-h.has("KeyA")+x.x,-1,1),Ue=en(+h.has("KeyW")-h.has("KeyS")+x.y,-1,1),ct=en(+h.has("Space")-h.has("ControlLeft")+x.u,-1,1);W>0&&(W-=B,w=m+_(p(-T.x,T.z),m)*q(3.75)),m+=_(w,m)*q(22),R=ri(R,D,q(22));let $e=g(0,T.y-Nn(T.x,T.z)),Et=ri(6.25,94,qe.smoothstep(Math.sqrt($e),1.6,21));be&&(Et*=Y?2.26:4.35);let Bt=oe&&V;if(Bt)if(C=0,Xe>0){let Qe=Y?R:me?Math.sign(R)*g(0,y(R)-.058):0;Ue=d(Qe),ct=ct||u(Qe),Et=Xe*(Ie||be?1:Math.min(1,Math.max(.15,x.y)))}else Ue=Math.min(0,Ue),Et=Math.min(re,Et*.64);else if(oe){let Qe=be?1600:300+900*g(0,Ue)+300*f(0,Ue);C=ri(C,Qe/3.6,q(Qe<1?14:Qe>300?6.28:9.35)),Math.abs(Qe/3.6-C)<.145&&(C=Qe/3.6),Et=C;let tn=Y?R:me?Math.sign(R)*g(0,y(R)-.058):0;Ue=d(tn),ct=ct||u(tn)}else if(Y)Ue=d(R),ct=u(R),Et*=2.24;else if(ee){let Qe=Ue;Ue=ct===1?2.5:ct===-1?.16:1,ct=Qe,Et*=.67}let Ht=d(m),un=u(m);A.set(un*Ue+Ht*Ve,ct,Ht*-Ue+un*Ve),(oe||A.lengthSq()>1&&!ee)&&A.normalize(),A.multiplyScalar(Et);let St=A.lengthSq()>0?11.8:19.4;oe?S.copy(A):S.lerp(A,q(St)),S.lengthSq()<.004&&S.set(0,0,0),E.copy(T),T.addScaledVector(S,B);let on=Math.max(y(T.x)/24950,y(T.z)/26600);on>=1&&!de&&(oe||ee?(W=2.7,D=-.04,me=!1,Gt("\u98DE\u884C\u8FB9\u754C \xB7 \u6B63\u5728\u8F6C\u5411\u5C71\u8C37")):Gt("\u62B5\u8FBE\u98DE\u884C\u8FB9\u754C \xB7 \u6362\u4E2A\u65B9\u5411\u7EE7\u7EED")),de=on>=1,T.x=en(T.x,-24950,24950),T.z=en(T.z,-26600,26600);let Jt=v(S.x,S.z),Dt=Nn(T.x,T.z)+1.85;if(Jt>1)for(let Qe=1;Qe<=9;Qe++){let tn=(oe?.118:.046)*Qe,fn=Nn(T.x+S.x*tn,T.z+S.z*tn);Dt=g(Dt,fn+1.85-Jt*tn*(oe?.6:.96))}if(oe&&!V&&Jt>1&&!h.has("ControlLeft")&&x.u>=0){let Qe=1-qe.smoothstep(v(T.x+16920,T.z-8480),524,1660);if(Qe>.001){let tn=Nn(T.x,T.z)+1.85+23.15*Qe;Dt=g(Dt,f(tn,E.y+B*f(22,g(0,tn-E.y)*2.6)))}}if(T.y=en(T.y,Dt,9650),Bt&&B>0){let Qe=f(Et,re)*B,tn=T.distanceToSquared(E);if(tn>Qe*Qe+1e-11){let fn=T.x-E.x,Lf=T.y-E.y,ua=T.z-E.z,Ar=0,fa=f(1,Qe/Math.sqrt(tn)),Wc=Yn=>g(Nn(E.x+fn*Yn,E.z+ua*Yn)+1.85,E.y+Lf*Yn),Xc=Yn=>Yn*Yn*(fn*fn+ua*ua)+(Wc(Yn)-E.y)**2<=Qe*Qe+1e-12;if(Xc(fa))Ar=fa;else for(let Yn=0;Yn<21;Yn++){let ml=(Ar+fa)*.5;Xc(ml)?Ar=ml:fa=ml}T.set(E.x+Ar*fn,Wc(Ar),E.z+Ar*ua)}}(T.y===Dt&&S.y<0||T.y>=9650&&S.y>0)&&(S.y=0),B>0&&E.sub(T).multiplyScalar(-1/B),F=oe?Bt?f(re,B>0?E.length():S.length()):C:ri(F,E.length(),q(14)),F<.06&&(F=0),Jt>1&&(ot=p(S.x,-S.z),gt=en(_(ot,L)*.77,-.9,.9)),ct!==0&&Jt<1&&(ot=m),st=en(E.y/g(1,Et),-1,1)}L+=_(ot,L)*q(ge?5:6.45),z=ri(z,gt,q(5.7)),U=ri(U,st,q(4.6)),N=ri(N,!V&&(be||(oe||ge)&&Ie)&&F>5?1:0,q(4.8)),ie.move(F)}let ps=!1,Tr=!1;function ms(){Tr||(ps=!0)}Xi("postcard",Si.camera,"\u4FDD\u5B58\u65E0\u754C\u9762\u7684\u5F53\u524D\u753B\u9762  /  K","\u7559\u5F71 <small>K</small>"),Re("#postcard").onclick=ms;function ha(){H&&a(i,{time:Pe,aspect:t.aspect,turn:z,climb:U,burst:N,day:Q,sunTime:$,heading:m,birdYaw:L,elevation:R,scale:en(1+(Ke-1)*.15,.94,1.17)/ne})}function I(){ps=!1,Tr=!0;let B=t.aspect>=1?2240:Math.max(1,Math.round(2240*t.aspect)),q=t.aspect>=1?Math.max(1,Math.round(2240/t.aspect)):2240,be=new Rt(B,q,{samples:4,depthBuffer:!0,stencilBuffer:!1}),Ie=s.cloud,Fe=Ie.film,Xe=Ie.quality,st=i.getRenderTarget();try{Ie.film=!0,Ie.quality=.87,s.paint(i,t,be),ye.active||ha(),i.setRenderTarget(st);let gt=new Uint8Array(B*q*4);i.readRenderTargetPixels(be,0,0,B,q,gt);let ot=document.createElement("canvas");ot.width=B,ot.height=q;let Ve=ot.getContext("2d"),Ue=Ve.createImageData(B,q),ct=B*4;for(let Bt=0;Bt<q;Bt++)Ue.data.set(gt.subarray((q-Bt-1)*ct,(q-Bt)*ct),Bt*ct);Ve.putImageData(Ue,0,0);let $e=new Date,Et=[$e.getFullYear(),$e.getMonth()+1,$e.getDate(),$e.getHours(),$e.getMinutes(),$e.getSeconds()].map(Bt=>String(Bt).padStart(2,"0")).join("");ot.toBlob(Bt=>{if(Tr=!1,!Bt){Gt("\u672A\u80FD\u4FDD\u5B58\u7167\u7247");return}let Ht=URL.createObjectURL(Bt),un=document.createElement("a");un.href=Ht,un.download=(ye.active?"\u5357\u8FE6\u5DF4\u74E6\xB7\u683C\u6851\u82B1\xB7":"\u5357\u8FE6\u5DF4\u74E6\xB7")+Et+".jpg",document.body.append(un),un.click(),un.remove(),setTimeout(()=>URL.revokeObjectURL(Ht),9e3),Gt("\u5DF2\u7559\u5F71 \xB7 \u7167\u7247\u4E0D\u542B\u754C\u9762")},"image/jpeg",.967)}catch(gt){console.error(gt),Tr=!1,Gt("\u672A\u80FD\u4FDD\u5B58\u7167\u7247")}finally{Ie.film=Fe,Ie.quality=Xe,i.setRenderTarget(st),be.dispose()}}let Z=performance.now(),se=-100,ae=!1,J=Nu(e,i,Nn),ye=Yu({cam:t,model:J,time:$,ground:Nn,cloud:s.cloud,photo:ms,onEnter(){fe&&Ge(!1),ae=K,K&&_e(!1),Se(),j.close(),Me=null,Y=!1,ie.move(0),wt()&&document.exitPointerLock()},onLeave(B,q){Z=performance.now(),se=-100,Se(),B!=="back"&&(T.copy(t.position).multiplyScalar(1e3),m=w=L=-t.rotation.y,D=R=t.rotation.x,Ke=t.zoom=1,ge=!1,ee=!1,oe=!0,me=!1,W=0,Y=de=!1,V=B==="hover",z=U=N=O=Le=ce=0,C=F=V?0:P,k=1,S.set(u(m)*F,0,-d(m)*F),Be(),V&&q&&(h.add("KeyW"),Re("#KeyW").classList.add("on"))),ie.move(F),clearTimeout(aa),Re("#toast").style.opacity=0,ae&&_e(!0)}});function Ee(B){let q=en((B-Z)/1e3,0,1.5),be=Math.min(.246,q);if(Z=B,document.hidden){requestAnimationFrame(Ee);return}ye.active?ye.freeze||(Pe+=be,$.advance(q)):!fe&&!c.open&&(Pe+=be,$.advance(q),j.active()||ca(be)),Q=$.day,J.animate(Pe,$),ye.active&&ye.render(be),ye.active||(t.position.copy(T).multiplyScalar(.001),t.rotation.set(R,-m,0,"YXZ"),t.near=en((T.y-Nn(T.x,T.z))*24e-6,22e-5,.014),t.zoom=ri(t.zoom,Ke,b(12,be)),t.updateProjectionMatrix()),s(t,Pe,Q,H&&!ye.active,i,Oe,$),J.prepare(t),s.paint(i,t),ye.active||ha(),ps&&I(),!ye.active&&B-se>45&&(pl(),se=B),requestAnimationFrame(Ee)}j=lf({clock:$,clouds:s.cloud,mix:ie,assets,icon:Xi,icons:Si,go:Ne,clear(){Se(),clearTimeout(aa),Re("#toast").style.opacity=0}}),ke(0,!0),Z=performance.now(),Ee(Z),Re("#load").remove()}tv().catch(af);})();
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
