(()=>{var Rd=0,Dc=1,Pd=2;var uu=1,Kl=2,Zn=3,gi=0,en=1,lt=2;var zn=0,Ps=1,Qn=2,Uc=3,Nc=4,jl=5,$n=100,Id=101,Ld=102,Fc=103,Oc=104,Dd=200,oa=201,Ud=202,Nd=203,ll=204,cl=205,Fd=206,Od=207,Bd=208,zd=209,kd=210,Gd=211,Vd=212,Hd=213,Wd=214,Xd=0,qd=1,Yd=2,Ro=3,Zd=4,$d=5,Jd=6,Kd=7,du=0,jd=1,Qd=2,pi=0,ef=1,tf=2,nf=3,sf=4,Ql=5,rf=6;var fu=300,Ds=301,Us=302,hl=303,ul=304,aa=306,xr=1e3,Ln=1001,dl=1002,ln=1003,Bc=1004;var Ea=1005;var cn=1006,of=1007;var vr=1008;var mi=1009,af=1010,lf=1011,ec=1012,pu=1013,Bn=1014,fi=1015,ei=1016,mu=1017,gu=1018,ki=1020,cf=1021,Dn=1023,hf=1024,uf=1025,Gi=1026,Ns=1027,df=1028,xu=1029,ff=1030,vu=1031,_u=1033,Aa=33776,Ca=33777,Ra=33778,Pa=33779,zc=35840,kc=35841,Gc=35842,Vc=35843,yu=36196,Hc=37492,Wc=37496,Xc=37808,qc=37809,Yc=37810,Zc=37811,$c=37812,Jc=37813,Kc=37814,jc=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,sh=37821,Ia=36492,rh=36494,oh=36495,pf=36283,ah=36284,lh=36285,ch=36286;var Po=2300,Io=2301,La=2302,hh=2400,uh=2401,dh=2402;var Mu=3e3,Vi=3001,mf=3200,tc=3201,bu=0,gf=1,_n="",St="srgb",ti="srgb-linear",nc="display-p3",la="display-p3-linear",Lo="linear",vt="srgb",Do="rec709",Uo="p3";var os=7680;var fh=519,xf=512,vf=513,_f=514,Su=515,yf=516,Mf=517,bf=518,Sf=519,fl=35044;var ph="300 es",pl=1035,Kn=2e3,No=2001,xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Da=Math.PI/180,Fo=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function wf(n,e){return(n%e+e)%e}function Ua(n,e,t){return(1-t)*n+t*e}function mh(n){return(n&n-1)===0&&n!==0}function ml(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],M=s[7],A=s[2],w=s[5],T=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*m+a*v+l*w,r[6]=o*p+a*M+l*T,r[1]=h*x+c*_+d*A,r[4]=h*m+c*v+d*w,r[7]=h*p+c*M+d*T,r[2]=u*x+f*_+g*A,r[5]=u*m+f*v+g*w,r[8]=u*p+f*M+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=c*o-a*h,u=a*l-c*r,f=h*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*h-c*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(c*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-h*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Na.makeScale(e,t)),this}rotate(e){return this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Na=new je;function wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=Oo("canvas");return n.style.display="block",n}var gh={};function dr(n){n in gh||(gh[n]=!0,console.warn(n))}var xh=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),vh=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[ti]:{transfer:Lo,primaries:Do,toReference:n=>n,fromReference:n=>n},[St]:{transfer:vt,primaries:Do,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[la]:{transfer:Lo,primaries:Uo,toReference:n=>n.applyMatrix3(vh),fromReference:n=>n.applyMatrix3(xh)},[nc]:{transfer:vt,primaries:Uo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(vh),fromReference:n=>n.applyMatrix3(xh).convertLinearToSRGB()}},Ef=new Set([ti,la]),at={enabled:!0,_workingColorSpace:ti,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ef.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Jr[e].toReference,s=Jr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Jr[n].primaries},getTransfer:function(n){return n===_n?Lo:Jr[n].transfer}};function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,Bo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=Oo("canvas")),as.width=e.width,as.height=e.height;let i=as.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Is(t[i]/255)*255):t[i]=Is(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Af=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=jn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cf=0,yn=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ln,s=Ln,r=cn,o=vr,a=Dn,l=mi,h=n.DEFAULT_ANISOTROPY,c=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=jn(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Vi?St:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===St?Vi:Mu}set encoding(e){dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Vi?St:_n}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=fu;yn.DEFAULT_ANISOTROPY=1;var Pt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,M=(f+1)/2,A=(p+1)/2,w=(c+u)/4,T=(d+x)/4,L=(g+m)/4;return v>M&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=T/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=L/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=L/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(u-c)/_,this.w=Math.acos((h+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Vi?St:_n),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xl=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||h!==f||c!==g){let m=1-a,p=l*u+h*f+c*g+d*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,p*_);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let M=a*_;if(l=l*m+u*M,h=h*m+f*M,c=c*m+g*M,d=d*m+x*M,m===1-a){let A=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=A,h*=A,c*=A,d*=A}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+c*d+l*f-h*u,e[t+1]=l*g+c*u+h*d-a*f,e[t+2]=h*g+c*f+a*u-l*d,e[t+3]=c*g-a*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"YXZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"ZXY":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"ZYX":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"YZX":this._x=u*c*d+h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d-u*f*g;break;case"XZY":this._x=u*c*d-h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),d=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*h+o*d-a*c,this.y=i+l*c+a*h-r*d,this.z=s+l*d+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new I,_h=new kn,ni=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),jr.subVectors(this.max,ir),ls.subVectors(e.a,ir),cs.subVectors(e.b,ir),hs.subVectors(e.c,ir),li.subVectors(cs,ls),ci.subVectors(hs,cs),Di.subVectors(ls,hs);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Di.z,Di.y,li.z,0,-li.x,ci.z,0,-ci.x,Di.z,0,-Di.x,-li.y,li.x,0,-ci.y,ci.x,0,-Di.y,Di.x,0];return!za(t,ls,cs,hs,jr)||(t=[1,0,0,0,1,0,0,0,1],!za(t,ls,cs,hs,jr))?!1:(Qr.crossVectors(li,ci),t=[Qr.x,Qr.y,Qr.z],za(t,ls,cs,hs,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hn=[new I,new I,new I,new I,new I,new I,new I,new I],Cn=new I,Kr=new ni,ls=new I,cs=new I,hs=new I,li=new I,ci=new I,Di=new I,ir=new I,jr=new I,Qr=new I,Ui=new I;function za(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ui.fromArray(n,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=e.dot(Ui),h=t.dot(Ui),c=i.dot(Ui);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Rf=new ni,sr=new I,ka=new I,vi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Rf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(ka)),this.expandByPoint(sr.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new I,Ga=new I,eo=new I,hi=new I,Va=new I,to=new I,Ha=new I,Go=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ga.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Ga);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eo),a=hi.dot(this.direction),l=-hi.dot(eo),h=hi.lengthSq(),c=Math.abs(1-o*o),d,u,f,g;if(c>0)if(d=o*l-a,u=o*a-l,g=r*c,d>=0)if(u>=-g)if(u<=g){let x=1/c;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ga).addScaledVector(eo,u),f}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,s,r){Va.subVectors(t,e),to.subVectors(i,e),Ha.crossVectors(Va,to);let o=this.direction.dot(Ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let l=a*this.direction.dot(to.crossVectors(hi,to));if(l<0)return null;let h=a*this.direction.dot(Va.cross(hi));if(h<0||l+h>o)return null;let c=-a*hi.dot(Ha);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,m)}set(e,t,i,s,r,o,a,l,h,c,d,u,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*c,f=o*d,g=a*c,x=a*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+g*h,t[5]=u-x*h,t[9]=-a*l,t[2]=x-u*h,t[6]=g+f*h,t[10]=o*l}else if(e.order==="YXZ"){let u=l*c,f=l*d,g=h*c,x=h*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*c,f=l*d,g=h*c,x=h*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*c,t[9]=x-u*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*c,f=o*d,g=a*c,x=a*d;t[0]=l*c,t[4]=g*h-f,t[8]=u*h+x,t[1]=l*d,t[5]=x*h+u,t[9]=f*h-g,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*h,g=a*l,x=a*h;t[0]=l*c,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*h,g=a*l,x=a*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+x,t[5]=o*c,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*c,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,If)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ui.crossVectors(i,pn),ui.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ui.crossVectors(i,pn)),ui.normalize(),no.crossVectors(pn,ui),s[0]=ui.x,s[4]=no.x,s[8]=pn.x,s[1]=ui.y,s[5]=no.y,s[9]=pn.y,s[2]=ui.z,s[6]=no.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],M=i[11],A=i[15],w=s[0],T=s[4],L=s[8],y=s[12],b=s[1],D=s[5],O=s[9],X=s[13],R=s[2],U=s[6],k=s[10],Z=s[14],$=s[3],K=s[7],se=s[11],ee=s[15];return r[0]=o*w+a*b+l*R+h*$,r[4]=o*T+a*D+l*U+h*K,r[8]=o*L+a*O+l*k+h*se,r[12]=o*y+a*X+l*Z+h*ee,r[1]=c*w+d*b+u*R+f*$,r[5]=c*T+d*D+u*U+f*K,r[9]=c*L+d*O+u*k+f*se,r[13]=c*y+d*X+u*Z+f*ee,r[2]=g*w+x*b+m*R+p*$,r[6]=g*T+x*D+m*U+p*K,r[10]=g*L+x*O+m*k+p*se,r[14]=g*y+x*X+m*Z+p*ee,r[3]=_*w+v*b+M*R+A*$,r[7]=_*T+v*D+M*U+A*K,r[11]=_*L+v*O+M*k+A*se,r[15]=_*y+v*X+M*Z+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*h*d-r*a*u+i*h*u+s*a*f-i*l*f)+x*(+t*l*f-t*h*u+r*o*u-s*o*f+s*h*c-r*l*c)+m*(+t*h*d-t*a*f-r*o*d+i*o*f+r*a*c-i*h*c)+p*(-s*a*c-t*l*d+t*a*u+s*o*d-i*o*u+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=d*m*h-x*u*h+x*l*f-a*m*f-d*l*p+a*u*p,v=g*u*h-c*m*h-g*l*f+o*m*f+c*l*p-o*u*p,M=c*x*h-g*d*h+g*a*f-o*x*f-c*a*p+o*d*p,A=g*d*l-c*x*l-g*a*u+o*x*u+c*a*m-o*d*m,w=t*_+i*v+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(x*u*r-d*m*r-x*s*f+i*m*f+d*s*p-i*u*p)*T,e[2]=(a*m*r-x*l*r+x*s*h-i*m*h-a*s*p+i*l*p)*T,e[3]=(d*l*r-a*u*r-d*s*h+i*u*h+a*s*f-i*l*f)*T,e[4]=v*T,e[5]=(c*m*r-g*u*r+g*s*f-t*m*f-c*s*p+t*u*p)*T,e[6]=(g*l*r-o*m*r-g*s*h+t*m*h+o*s*p-t*l*p)*T,e[7]=(o*u*r-c*l*r+c*s*h-t*u*h-o*s*f+t*l*f)*T,e[8]=M*T,e[9]=(g*d*r-c*x*r-g*i*f+t*x*f+c*i*p-t*d*p)*T,e[10]=(o*x*r-g*a*r+g*i*h-t*x*h-o*i*p+t*a*p)*T,e[11]=(c*a*r-o*d*r-c*i*h+t*d*h+o*i*f-t*a*f)*T,e[12]=A*T,e[13]=(c*x*s-g*d*s+g*i*u-t*x*u-c*i*m+t*d*m)*T,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*T,e[15]=(o*d*s-c*a*s+c*i*l-t*d*l-o*i*u+t*a*u)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,d=a+a,u=r*h,f=r*c,g=r*d,x=o*c,m=o*d,p=a*d,_=l*h,v=l*c,M=l*d,A=i.x,w=i.y,T=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+M)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+v)*T,s[9]=(m-_)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let h=1/r,c=1/o,d=1/a;return Rn.elements[0]*=h,Rn.elements[1]*=h,Rn.elements[2]*=h,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,t.setFromRotationMatrix(Rn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Kn){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,g;if(a===Kn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===No)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Kn){let l=this.elements,h=1/(t-e),c=1/(i-s),d=1/(o-r),u=(t+e)*h,f=(i+s)*c,g,x;if(a===Kn)g=(o+r)*d,x=-2*d;else if(a===No)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},us=new I,Rn=new Ve,Pf=new I(0,0,0),If=new I(1,1,1),ui=new I,no=new I,pn=new I,yh=new Ve,Mh=new kn,Fs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fs.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,bh=new I,ds=new kn,Xn=new Ve,io=new I,rr=new I,Df=new I,Uf=new kn,Sh=new I(1,0,0),wh=new I(0,1,0),Th=new I(0,0,1),Nf={type:"added"},Ff={type:"removed"},Ut=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Fs,i=new kn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new je}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Sh,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sh,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?io.copy(e):io.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(rr,io,this.up):Xn.lookAt(io,rr,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Xn),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Nf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new I(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new I,qn=new I,Wa=new I,Yn=new I,fs=new I,ps=new I,Eh=new I,Xa=new I,qa=new I,Ya=new I,so=!1,zi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Pn.subVectors(s,t),qn.subVectors(i,t),Wa.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(qn),l=Pn.dot(Wa),h=qn.dot(qn),c=qn.dot(Wa),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-a*c)*u,g=(o*c-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(e,t,i,s,r,o,a,l){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static isFrontFacing(e,t,i,s){return Pn.subVectors(i,t),qn.subVectors(e,t),Pn.cross(qn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Pn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,i),ps.subVectors(r,i),Xa.subVectors(e,i);let l=fs.dot(Xa),h=ps.dot(Xa);if(l<=0&&h<=0)return t.copy(i);qa.subVectors(e,s);let c=fs.dot(qa),d=ps.dot(qa);if(c>=0&&d<=c)return t.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(fs,o);Ya.subVectors(e,r);let f=fs.dot(Ya),g=ps.dot(Ya);if(g>=0&&f<=g)return t.copy(r);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(ps,a);let m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return Eh.subVectors(r,s),a=(d-c)/(d-c+(f-g)),t.copy(s).addScaledVector(Eh,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(i).addScaledVector(fs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Za(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=wf(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Za(o,r,e+1/3),this.g=Za(o,r,e),this.b=Za(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let i=Tu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=Fa(e.r),this.g=Fa(e.g),this.b=Fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return at.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Vt(Qt.r*255,0,255))*65536+Math.round(Vt(Qt.g*255,0,255))*256+Math.round(Vt(Qt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=St){at.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(ro);let i=Ua(di.h,ro.h,t),s=Ua(di.s,ro.s,t),r=Ua(di.l,ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ce;Ce.NAMES=Tu;var Of=0,ii=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Ps,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==$n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new I,oo=new ae,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}};var Ho=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wo=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Bf=0,vn=new Ve,$a=new Ut,ms=new I,mn=new ni,or=new ni,Gt=new I,tt=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wu(e)?Wo:Ho)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ee(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(mn.min,or.min),mn.expandByPoint(Gt),Gt.addVectors(mn.max,or.max),mn.expandByPoint(Gt)):(mn.expandByPoint(or.min),mn.expandByPoint(or.max))}mn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Gt.fromBufferAttribute(a,h),l&&(ms.fromBufferAttribute(e,h),Gt.add(ms)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let b=0;b<a;b++)h[b]=new I,c[b]=new I;let d=new I,u=new I,f=new I,g=new ae,x=new ae,m=new ae,p=new I,_=new I;function v(b,D,O){d.fromArray(s,b*3),u.fromArray(s,D*3),f.fromArray(s,O*3),g.fromArray(o,b*2),x.fromArray(o,D*2),m.fromArray(o,O*2),u.sub(d),f.sub(d),x.sub(g),m.sub(g);let X=1/(x.x*m.y-m.x*x.y);isFinite(X)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(X),_.copy(f).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(X),h[b].add(p),h[D].add(p),h[O].add(p),c[b].add(_),c[D].add(_),c[O].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let b=0,D=M.length;b<D;++b){let O=M[b],X=O.start,R=O.count;for(let U=X,k=X+R;U<k;U+=3)v(i[U+0],i[U+1],i[U+2])}let A=new I,w=new I,T=new I,L=new I;function y(b){T.fromArray(r,b*3),L.copy(T);let D=h[b];A.copy(D),A.sub(T.multiplyScalar(T.dot(D))).normalize(),w.crossVectors(L,D);let X=w.dot(c[b])<0?-1:1;l[b*4]=A.x,l[b*4+1]=A.y,l[b*4+2]=A.z,l[b*4+3]=X}for(let b=0,D=M.length;b<D;++b){let O=M[b],X=O.start,R=O.count;for(let U=X,k=X+R;U<k;U+=3)y(i[U+0]),y(i[U+1]),y(i[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,h=new I,c=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,d=a.normalized,u=new h.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)u[g++]=h[f++]}return new Lt(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new Ve,Ni=new Go,ao=new vi,Ch=new I,gs=new I,xs=new I,vs=new I,Ja=new I,lo=new I,co=new ae,ho=new ae,uo=new ae,Rh=new I,Ph=new I,Ih=new I,fo=new I,po=new I,qe=class extends Ut{constructor(e=new tt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],d=r[l];c!==0&&(Ja.fromBufferAttribute(d,e),o?lo.addScaledVector(Ja,c):lo.addScaledVector(Ja.sub(t),c))}t.add(lo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(ao.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(ao,Ch)===null||Ni.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Ah),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,A=v;M<A;M+=3){let w=a.getX(M),T=a.getX(M+1),L=a.getX(M+2);s=mo(this,p,e,i,h,c,d,w,T,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=mo(this,o,e,i,h,c,d,_,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,A=v;M<A;M+=3){let w=M,T=M+1,L=M+2;s=mo(this,p,e,i,h,c,d,w,T,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,M=m+2;s=mo(this,o,e,i,h,c,d,_,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zf(n,e,t,i,s,r,o,a){let l;if(e.side===en?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===gi,a),l===null)return null;po.copy(a),po.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(po);return h<t.near||h>t.far?null:{distance:h,point:po.clone(),object:n}}function mo(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,gs),n.getVertexPosition(l,xs),n.getVertexPosition(h,vs);let c=zf(n,e,t,i,gs,xs,vs,fo);if(c){s&&(co.fromBufferAttribute(s,a),ho.fromBufferAttribute(s,l),uo.fromBufferAttribute(s,h),c.uv=zi.getInterpolation(fo,gs,xs,vs,co,ho,uo,new ae)),r&&(co.fromBufferAttribute(r,a),ho.fromBufferAttribute(r,l),uo.fromBufferAttribute(r,h),c.uv1=zi.getInterpolation(fo,gs,xs,vs,co,ho,uo,new ae),c.uv2=c.uv1),o&&(Rh.fromBufferAttribute(o,a),Ph.fromBufferAttribute(o,l),Ih.fromBufferAttribute(o,h),c.normal=zi.getInterpolation(fo,gs,xs,vs,Rh,Ph,Ih,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new I,materialIndex:0};zi.getNormal(gs,xs,vs,d.normal),c.face=d}return c}var Un=class n extends tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(d,2));function g(x,m,p,_,v,M,A,w,T,L,y){let b=M/T,D=A/L,O=M/2,X=A/2,R=w/2,U=T+1,k=L+1,Z=0,$=0,K=new I;for(let se=0;se<k;se++){let ee=se*D-X;for(let te=0;te<U;te++){let G=te*b-O;K[x]=G*_,K[m]=ee*v,K[p]=R,h.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=w>0?1:-1,c.push(K.x,K.y,K.z),d.push(te/T),d.push(1-se/L),Z+=1}}for(let se=0;se<L;se++)for(let ee=0;ee<T;ee++){let te=u+ee+U*se,G=u+ee+U*(se+1),ie=u+(ee+1)+U*(se+1),pe=u+(ee+1)+U*se;l.push(te,G,pe),l.push(G,ie,pe),$+=6}a.addGroup(f,$,y),f+=$,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function kf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eu(n){return n.getRenderTarget()===null?n.outputColorSpace:at.workingColorSpace}var ic={clone:Os,merge:an},Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xo=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ht=class extends Xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_s=-90,ys=1,vl=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(_s,ys,e,t);s.layers=this.layers,this.add(s);let r=new Ht(_s,ys,e,t);r.layers=this.layers,this.add(r);let o=new Ht(_s,ys,e,t);o.layers=this.layers,this.add(o);let a=new Ht(_s,ys,e,t);a.layers=this.layers,this.add(a);let l=new Ht(_s,ys,e,t);l.layers=this.layers,this.add(l);let h=new Ht(_s,ys,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},qo=class extends yn{constructor(e,t,i,s,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Ds,super(e,t,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Vi?St:_n),this.texture=new qo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:zn});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===vr&&(t.minFilter=cn),new vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ka=new I,Hf=new I,Wf=new je,In=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ka.subVectors(i,t).cross(Hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wf.getNormalMatrix(e),s=this.coplanarPoint(Ka).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new vi,go=new I,_r=class{constructor(e=new In,t=new In,i=new In,s=new In,r=new In,o=new In){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kn){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],_=s[13],v=s[14],M=s[15];if(i[0].setComponents(l-r,u-h,m-f,M-p).normalize(),i[1].setComponents(l+r,u+h,m+f,M+p).normalize(),i[2].setComponents(l+o,u+c,m+g,M+_).normalize(),i[3].setComponents(l-o,u-c,m-g,M-_).normalize(),i[4].setComponents(l-a,u-d,m-x,M-v).normalize(),t===Kn)i[5].setComponents(l+a,u+d,m+x,M+v).normalize();else if(t===No)i[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(go.x=s.normal.x>0?e.max.x:e.min.x,go.y=s.normal.y>0?e.max.y:e.min.y,go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Au(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Xf(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,c){let d=h.array,u=h.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,d,u),h.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:f}}function r(h,c,d){let u=c.array,f=c._updateRange,g=c.updateRanges;if(n.bindBuffer(d,h),f.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=i.get(h);if(d===void 0)i.set(h,s(h,c));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,c),d.version=h.version}}return{get:o,remove:a,update:l}}var Wt=class n extends tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,d=e/a,u=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let _=p*u-o;for(let v=0;v<h;v++){let M=v*d-r;g.push(M,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+h*p,M=_+h*(p+1),A=_+1+h*(p+1),w=_+1+h*p;f.push(v,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,mp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,wp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,zp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,qp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,jp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,am=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,km=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,jm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Qm=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ag=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ug=`#define NORMAL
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
}`,dg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,xg=`#define TOON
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
}`,vg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_g=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Mg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,bg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,wg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,He={alphahash_fragment:qf,alphahash_pars_fragment:Yf,alphamap_fragment:Zf,alphamap_pars_fragment:$f,alphatest_fragment:Jf,alphatest_pars_fragment:Kf,aomap_fragment:jf,aomap_pars_fragment:Qf,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:op,clipping_planes_fragment:ap,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:xp,displacementmap_pars_vertex:vp,displacementmap_vertex:_p,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:bp,colorspace_pars_fragment:Sp,envmap_fragment:wp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ep,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:zp,envmap_vertex:Cp,fog_vertex:Rp,fog_pars_vertex:Pp,fog_fragment:Ip,fog_pars_fragment:Lp,gradientmap_pars_fragment:Dp,lightmap_fragment:Up,lightmap_pars_fragment:Np,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:kp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:jp,map_fragment:Qp,map_pars_fragment:em,map_particle_fragment:tm,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphcolor_vertex:rm,morphnormal_vertex:om,morphtarget_pars_vertex:am,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:hm,normal_pars_fragment:um,normal_pars_vertex:dm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:xm,iridescence_pars_fragment:vm,opaque_fragment:_m,packing:ym,premultiplied_alpha_fragment:Mm,project_vertex:bm,dithering_fragment:Sm,dithering_pars_fragment:wm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Cm,shadowmap_vertex:Rm,shadowmask_pars_fragment:Pm,skinbase_vertex:Im,skinning_pars_vertex:Lm,skinning_vertex:Dm,skinnormal_vertex:Um,specularmap_fragment:Nm,specularmap_pars_fragment:Fm,tonemapping_fragment:Om,tonemapping_pars_fragment:Bm,transmission_fragment:zm,transmission_pars_fragment:km,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Hm,worldpos_vertex:Wm,background_vert:Xm,background_frag:qm,backgroundCube_vert:Ym,backgroundCube_frag:Zm,cube_vert:$m,cube_frag:Jm,depth_vert:Km,depth_frag:jm,distanceRGBA_vert:Qm,distanceRGBA_frag:eg,equirect_vert:tg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:vg,points_vert:_g,points_frag:yg,shadow_vert:Mg,shadow_frag:bg,sprite_vert:Sg,sprite_frag:wg},fe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},On={basic:{uniforms:an([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:an([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:an([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:an([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:an([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:an([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:an([fe.points,fe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:an([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:an([fe.common,fe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:an([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:an([fe.sprite,fe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:an([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:an([fe.lights,fe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};On.physical={uniforms:an([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var xo={r:0,b:0,g:0};function Tg(n,e,t,i,s,r,o){let a=new Ce(0),l=r===!0?0:1,h,c,d=null,u=0,f=null;function g(m,p){let _=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===aa)?(c===void 0&&(c=new qe(new Un(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Os(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=at.getTransfer(v.colorSpace)!==vt,(d!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new qe(new Wt(2,2),new ut({name:"BackgroundMaterial",uniforms:Os(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=at.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function x(m,p){m.getRGB(xo,Eu(n)),i.buffers.color.setClear(xo.r,xo.g,xo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function Eg(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),h=l,c=!1;function d(R,U,k,Z,$){let K=!1;if(o){let se=x(Z,k,U);h!==se&&(h=se,f(h.object)),K=p(R,Z,k,$),K&&_(R,Z,k,$)}else{let se=U.wireframe===!0;(h.geometry!==Z.id||h.program!==k.id||h.wireframe!==se)&&(h.geometry=Z.id,h.program=k.id,h.wireframe=se,K=!0)}$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(K||c)&&(c=!1,L(R,U,k,Z),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(R){return i.isWebGL2?n.bindVertexArray(R):r.bindVertexArrayOES(R)}function g(R){return i.isWebGL2?n.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function x(R,U,k){let Z=k.wireframe===!0,$=a[R.id];$===void 0&&($={},a[R.id]=$);let K=$[U.id];K===void 0&&(K={},$[U.id]=K);let se=K[Z];return se===void 0&&(se=m(u()),K[Z]=se),se}function m(R){let U=[],k=[],Z=[];for(let $=0;$<s;$++)U[$]=0,k[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:Z,object:R,attributes:{},index:null}}function p(R,U,k,Z){let $=h.attributes,K=U.attributes,se=0,ee=k.getAttributes();for(let te in ee)if(ee[te].location>=0){let ie=$[te],pe=K[te];if(pe===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(pe=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(pe=R.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;se++}return h.attributesNum!==se||h.index!==Z}function _(R,U,k,Z){let $={},K=U.attributes,se=0,ee=k.getAttributes();for(let te in ee)if(ee[te].location>=0){let ie=K[te];ie===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor));let pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),$[te]=pe,se++}h.attributes=$,h.attributesNum=se,h.index=Z}function v(){let R=h.newAttributes;for(let U=0,k=R.length;U<k;U++)R[U]=0}function M(R){A(R,0)}function A(R,U){let k=h.newAttributes,Z=h.enabledAttributes,$=h.attributeDivisors;k[R]=1,Z[R]===0&&(n.enableVertexAttribArray(R),Z[R]=1),$[R]!==U&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,U),$[R]=U)}function w(){let R=h.newAttributes,U=h.enabledAttributes;for(let k=0,Z=U.length;k<Z;k++)U[k]!==R[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function T(R,U,k,Z,$,K,se){se===!0?n.vertexAttribIPointer(R,U,k,$,K):n.vertexAttribPointer(R,U,k,Z,$,K)}function L(R,U,k,Z){if(i.isWebGL2===!1&&(R.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let $=Z.attributes,K=k.getAttributes(),se=U.defaultAttributeValues;for(let ee in K){let te=K[ee];if(te.location>=0){let G=$[ee];if(G===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(G=R.instanceColor)),G!==void 0){let ie=G.normalized,pe=G.itemSize,we=t.get(G);if(we===void 0)continue;let ve=we.buffer,Le=we.type,Be=we.bytesPerElement,F=i.isWebGL2===!0&&(Le===n.INT||Le===n.UNSIGNED_INT||G.gpuType===pu);if(G.isInterleavedBufferAttribute){let j=G.data,P=j.stride,q=G.offset;if(j.isInstancedInterleavedBuffer){for(let V=0;V<te.locationSize;V++)A(te.location+V,j.meshPerAttribute);R.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let V=0;V<te.locationSize;V++)M(te.location+V);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let V=0;V<te.locationSize;V++)T(te.location+V,pe/te.locationSize,Le,ie,P*Be,(q+pe/te.locationSize*V)*Be,F)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<te.locationSize;j++)A(te.location+j,G.meshPerAttribute);R.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<te.locationSize;j++)M(te.location+j);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let j=0;j<te.locationSize;j++)T(te.location+j,pe/te.locationSize,Le,ie,pe*Be,pe/te.locationSize*j*Be,F)}}else if(se!==void 0){let ie=se[ee];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(te.location,ie);break;case 3:n.vertexAttrib3fv(te.location,ie);break;case 4:n.vertexAttrib4fv(te.location,ie);break;default:n.vertexAttrib1fv(te.location,ie)}}}}w()}function y(){O();for(let R in a){let U=a[R];for(let k in U){let Z=U[k];for(let $ in Z)g(Z[$].object),delete Z[$];delete U[k]}delete a[R]}}function b(R){if(a[R.id]===void 0)return;let U=a[R.id];for(let k in U){let Z=U[k];for(let $ in Z)g(Z[$].object),delete Z[$];delete U[k]}delete a[R.id]}function D(R){for(let U in a){let k=a[U];if(k[R.id]===void 0)continue;let Z=k[R.id];for(let $ in Z)g(Z[$].object),delete Z[$];delete k[R.id]}}function O(){X(),c=!0,h!==l&&(h=l,f(h.object))}function X(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:O,resetDefaultState:X,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:M,disableUnusedAttributes:w}}function Ag(n,e,t,i){let s=i.isWebGL2,r;function o(c){r=c}function a(c,d){n.drawArrays(r,c,d),t.update(d,r,1)}function l(c,d,u){if(u===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,c,d,u),t.update(d,r,u)}function h(c,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(c[g],d[g]);else{f.multiDrawArraysWEBGL(r,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function Cg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,M=o||e.has("OES_texture_float"),A=v&&M,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:w}}function Rg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new In,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let _=r?0:i,v=_*4,M=p.clippingState||null;l.value=M,M=c(g,u,v,f);for(let A=0;A!==v;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=f;v!==x;++v,M+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Pg(n){let e=new WeakMap;function t(o,a){return a===hl?o.mapping=Ds:a===ul&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===hl||a===ul)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new _l(l.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Bs=class extends Xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=4,Lh=[.125,.215,.35,.446,.526,.582],Bi=20,ja=new Bs,Dh=new Ce,Qa=null,el=0,tl=0,Oi=(1+Math.sqrt(5))/2,Ms=1/Oi,Uh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Oi,Ms),new I(0,Oi,-Ms),new I(Ms,0,Oi),new I(-Ms,0,Oi),new I(Oi,Ms,0),new I(-Oi,Ms,0)],zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Qa=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qa,el,tl),e.scissorTest=!1,vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qa=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ei,format:Dn,colorSpace:ti,depthBuffer:!1},s=Nh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(r)),this._blurMaterial=Lg(r,e,t)}return s}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,i,s){let a=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(Dh),c.toneMapping=pi,c.autoClear=!1;let f=new tn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new qe(new Un,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Dh),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let v=this._cubeSize;vo(s,_*v,p>2?v:0,v,v),c.setRenderTarget(s),x&&c.render(g,a),c.render(e,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ds||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;vo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ja)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Uh[(s-1)%Uh.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new qe(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let p=[],_=0;for(let T=0;T<Bi;++T){let L=T/x,y=Math.exp(-L*L/2);p.push(y),T===0?_+=y:T<m&&(_+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let M=this._sizeLods[s],A=3*M*(s>v-As?s-v+As:0),w=4*(this._cubeSize-M);vo(t,A,w,3*M,2*M),l.setRenderTarget(t),l.render(d,ja)}};function Ig(n){let e=[],t=[],i=[],s=n,r=n-As+1+Lh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-As?l=Lh[o-n+As-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),v=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,L=w>2?0:-1,y=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];_.set(y,x*g*w),v.set(u,m*g*w);let b=[w,w,w,w,w,w];M.set(b,p*g*w)}let A=new tt;A.setAttribute("position",new Lt(_,x)),A.setAttribute("uv",new Lt(v,m)),A.setAttribute("faceIndex",new Lt(M,p)),e.push(A),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nh(n,e,t){let i=new gn(n,e,t);return i.texture.mapping=aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Lg(n,e,t){let i=new Float32Array(Bi),s=new I(0,1,0);return new ut({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Fh(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Oh(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function Dg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===hl||l===ul,c=l===Ds||l===Us;if(h||c)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new zs(n)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(h&&d&&d.height>0||c&&d&&s(d)){t===null&&(t=new zs(n));let u=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ug(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ng(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,M=_.length;v<M;v+=3){let A=_[v+0],w=_[v+1],T=_[v+2];u.push(A,w,w,T,T,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let A=v+0,w=v+1,T=v+2;u.push(A,w,w,T,T,A)}}else return;let m=new(wu(u)?Wo:Ho)(u,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function c(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function Fg(n,e,t,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function h(f){a=f.type,l=f.bytesPerElement}function c(f,g){n.drawElements(r,g,a,f*l),t.update(g,r,1)}function d(f,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),t.update(g,r,x)}function u(f,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let _=0;_<x;_++)p+=g[_];t.update(p,r,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=d,this.renderMultiDraw=u}function Og(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Bg(n,e){return n[0]-e[0]}function zg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function kg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Pt,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,c,d){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(c);if(x===void 0||x.count!==g){let R=function(){O.dispose(),r.delete(c),c.removeEventListener("dispose",R)};x!==void 0&&x.texture.dispose();let _=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,A=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],T=c.morphAttributes.color||[],L=0;_===!0&&(L=1),v===!0&&(L=2),M===!0&&(L=3);let y=c.attributes.position.count*L,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let D=new Float32Array(y*b*4*g),O=new ko(D,y,b,g);O.type=fi,O.needsUpdate=!0;let X=L*4;for(let U=0;U<g;U++){let k=A[U],Z=w[U],$=T[U],K=y*b*4*U;for(let se=0;se<k.count;se++){let ee=se*X;_===!0&&(o.fromBufferAttribute(k,se),D[K+ee+0]=o.x,D[K+ee+1]=o.y,D[K+ee+2]=o.z,D[K+ee+3]=0),v===!0&&(o.fromBufferAttribute(Z,se),D[K+ee+4]=o.x,D[K+ee+5]=o.y,D[K+ee+6]=o.z,D[K+ee+7]=0),M===!0&&(o.fromBufferAttribute($,se),D[K+ee+8]=o.x,D[K+ee+9]=o.y,D[K+ee+10]=o.z,D[K+ee+11]=$.itemSize===4?o.w:1)}}x={count:g,texture:O,size:new ae(y,b)},r.set(c,x),c.addEventListener("dispose",R)}let m=0;for(let _=0;_<u.length;_++)m+=u[_];let p=c.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=u===void 0?0:u.length,g=i[c.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];i[c.id]=g}for(let v=0;v<f;v++){let M=g[v];M[0]=v,M[1]=u[v]}g.sort(zg);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Bg);let x=c.morphAttributes.position,m=c.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let M=a[v],A=M[0],w=M[1];A!==Number.MAX_SAFE_INTEGER&&w?(x&&c.getAttribute("morphTarget"+v)!==x[A]&&c.setAttribute("morphTarget"+v,x[A]),m&&c.getAttribute("morphNormal"+v)!==m[A]&&c.setAttribute("morphNormal"+v,m[A]),s[v]=w,p+=w):(x&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),m&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),s[v]=0)}let _=c.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",_),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Gg(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var ks=class extends yn{constructor(e,t,i,s,r,o,a,l,h,c){if(c=c!==void 0?c:Gi,c!==Gi&&c!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Gi&&(i=Bn),i===void 0&&c===Ns&&(i=ki),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cu=new yn,Ru=new ks(1,1);Ru.compareFunction=Su;var Pu=new ko,Iu=new xl,Lu=new qo,Bh=[],zh=[],kh=new Float32Array(16),Gh=new Float32Array(9),Vh=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ca(n,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function Wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function qg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Vh.set(i),n.uniformMatrix2fv(this.addr,!1,Vh),Ft(t,i)}}function Yg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Gh.set(i),n.uniformMatrix3fv(this.addr,!1,Gh),Ft(t,i)}}function Zg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;kh.set(i),n.uniformMatrix4fv(this.addr,!1,kh),Ft(t,i)}}function $g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function Kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function Qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function i0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Ru:Cu;t.setTexture2D(e||r,s)}function s0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Iu,s)}function r0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lu,s)}function o0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pu,s)}function a0(n){switch(n){case 5126:return Vg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Jg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return e0;case 36295:return t0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return o0}}function l0(n,e){n.uniform1fv(this.addr,e)}function c0(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function h0(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function u0(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function d0(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function f0(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function p0(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function m0(n,e){n.uniform1iv(this.addr,e)}function g0(n,e){n.uniform2iv(this.addr,e)}function x0(n,e){n.uniform3iv(this.addr,e)}function v0(n,e){n.uniform4iv(this.addr,e)}function _0(n,e){n.uniform1uiv(this.addr,e)}function y0(n,e){n.uniform2uiv(this.addr,e)}function M0(n,e){n.uniform3uiv(this.addr,e)}function b0(n,e){n.uniform4uiv(this.addr,e)}function S0(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Cu,r[o])}function w0(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Iu,r[o])}function T0(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Lu,r[o])}function E0(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pu,r[o])}function A0(n){switch(n){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return _0;case 36294:return y0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return E0}}var yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=a0(t.type)}},Ml=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A0(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},nl=/(\w+)(\])?(\[|\.)?/g;function Hh(n,e){n.seq.push(e),n.map[e.id]=e}function C0(n,e,t){let i=n.name,s=i.length;for(nl.lastIndex=0;;){let r=nl.exec(i),o=nl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Hh(t,h===void 0?new yl(a,n,e):new Ml(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new bl(a),Hh(t,d)),t=d}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);C0(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Wh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var R0=37297,P0=0;function I0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function L0(n){let e=at.getPrimaries(at.workingColorSpace),t=at.getPrimaries(n),i;switch(e===t?i="":e===Uo&&t===Do?i="LinearDisplayP3ToLinearSRGB":e===Do&&t===Uo&&(i="LinearSRGBToLinearDisplayP3"),n){case ti:case la:return[i,"LinearTransferOETF"];case St:case nc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Xh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+I0(n.getShaderSource(e),o)}else return s}function D0(n,e){let t=L0(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function U0(n,e){let t;switch(e){case ef:t="Linear";break;case tf:t="Reinhard";break;case nf:t="OptimizedCineon";break;case sf:t="ACESFilmic";break;case rf:t="AgX";break;case Ql:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function N0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cs).join(`
`)}function F0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cs).join(`
`)}function O0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function B0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Cs(n){return n!==""}function qh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(n){return n.replace(z0,G0)}var k0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function G0(n,e){let t=He[e];if(t===void 0){let i=k0.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sl(t)}var V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(n){return n.replace(V0,H0)}function H0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function W0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function X0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function Y0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case du:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case Qd:e="ENVMAP_BLENDING_ADD";break}return e}function Z0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $0(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=W0(t),h=X0(t),c=q0(t),d=Y0(t),u=Z0(t),f=t.isWebGL2?"":N0(t),g=F0(t),x=O0(r),m=s.createProgram(),p,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),p.length>0&&(p+=`
`),_=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),_.length>0&&(_+=`
`)):(p=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),_=[f,$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?He.tonemapping_pars_fragment:"",t.toneMapping!==pi?U0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),o=Sl(o),o=qh(o,t),o=Yh(o,t),a=Sl(a),a=qh(a,t),a=Yh(a,t),o=Zh(o),a=Zh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=v+p+o,A=v+_+a,w=Wh(s,s.VERTEX_SHADER,M),T=Wh(s,s.FRAGMENT_SHADER,A);s.attachShader(m,w),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(O){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(m).trim(),R=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(T).trim(),k=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,T);else{let $=Xh(s,w,"vertex"),K=Xh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+$+`
`+K)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(R===""||U==="")&&(Z=!1);Z&&(O.diagnostics={runnable:k,programLog:X,vertexShader:{log:R,prefix:p},fragmentShader:{log:U,prefix:_}})}s.deleteShader(w),s.deleteShader(T),y=new Ls(s,m),b=B0(s,m)}let y;this.getUniforms=function(){return y===void 0&&L(this),y};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,R0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var J0=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tl(e),t.set(e,i)),i}},Tl=class{constructor(e){this.id=J0++,this.code=e,this.usedTimes=0}};function K0(n,e,t,i,s,r,o){let a=new Vo,l=new wl,h=[],c=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function m(y,b,D,O,X){let R=O.fog,U=X.geometry,k=y.isMeshStandardMaterial?O.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),$=Z&&Z.mapping===aa?Z.image.height:null,K=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let se=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ee=se!==void 0?se.length:0,te=0;U.morphAttributes.position!==void 0&&(te=1),U.morphAttributes.normal!==void 0&&(te=2),U.morphAttributes.color!==void 0&&(te=3);let G,ie,pe,we;if(K){let sn=On[K];G=sn.vertexShader,ie=sn.fragmentShader}else G=y.vertexShader,ie=y.fragmentShader,l.update(y),pe=l.getVertexShaderID(y),we=l.getFragmentShaderID(y);let ve=n.getRenderTarget(),Le=X.isInstancedMesh===!0,Be=X.isBatchedMesh===!0,F=!!y.map,j=!!y.matcap,P=!!Z,q=!!y.aoMap,V=!!y.lightMap,ce=!!y.bumpMap,Q=!!y.normalMap,Ae=!!y.displacementMap,me=!!y.emissiveMap,E=!!y.metalnessMap,S=!!y.roughnessMap,z=y.anisotropy>0,le=y.clearcoat>0,re=y.iridescence>0,ne=y.sheen>0,Te=y.transmission>0,ue=z&&!!y.anisotropyMap,ye=le&&!!y.clearcoatMap,Ie=le&&!!y.clearcoatNormalMap,We=le&&!!y.clearcoatRoughnessMap,oe=re&&!!y.iridescenceMap,Re=re&&!!y.iridescenceThicknessMap,ze=ne&&!!y.sheenColorMap,De=ne&&!!y.sheenRoughnessMap,Se=!!y.specularMap,_e=!!y.specularColorMap,Ge=!!y.specularIntensityMap,ot=Te&&!!y.transmissionMap,Et=Te&&!!y.thicknessMap,Je=!!y.gradientMap,de=!!y.alphaMap,N=y.alphaTest>0,ge=!!y.alphaHash,xe=!!y.extensions,Oe=!!U.attributes.uv1,Ue=!!U.attributes.uv2,pt=!!U.attributes.uv3,mt=pi;return y.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(mt=n.toneMapping),{isWebGL2:c,shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:ie,defines:y.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Be,instancing:Le,instancingColor:Le&&X.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ti,map:F,matcap:j,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:$,aoMap:q,lightMap:V,bumpMap:ce,normalMap:Q,displacementMap:u&&Ae,emissiveMap:me,normalMapObjectSpace:Q&&y.normalMapType===gf,normalMapTangentSpace:Q&&y.normalMapType===bu,metalnessMap:E,roughnessMap:S,anisotropy:z,anisotropyMap:ue,clearcoat:le,clearcoatMap:ye,clearcoatNormalMap:Ie,clearcoatRoughnessMap:We,iridescence:re,iridescenceMap:oe,iridescenceThicknessMap:Re,sheen:ne,sheenColorMap:ze,sheenRoughnessMap:De,specularMap:Se,specularColorMap:_e,specularIntensityMap:Ge,transmission:Te,transmissionMap:ot,thicknessMap:Et,gradientMap:Je,opaque:y.transparent===!1&&y.blending===Ps,alphaMap:de,alphaTest:N,alphaHash:ge,combine:y.combine,mapUv:F&&x(y.map.channel),aoMapUv:q&&x(y.aoMap.channel),lightMapUv:V&&x(y.lightMap.channel),bumpMapUv:ce&&x(y.bumpMap.channel),normalMapUv:Q&&x(y.normalMap.channel),displacementMapUv:Ae&&x(y.displacementMap.channel),emissiveMapUv:me&&x(y.emissiveMap.channel),metalnessMapUv:E&&x(y.metalnessMap.channel),roughnessMapUv:S&&x(y.roughnessMap.channel),anisotropyMapUv:ue&&x(y.anisotropyMap.channel),clearcoatMapUv:ye&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(y.sheenRoughnessMap.channel),specularMapUv:Se&&x(y.specularMap.channel),specularColorMapUv:_e&&x(y.specularColorMap.channel),specularIntensityMapUv:Ge&&x(y.specularIntensityMap.channel),transmissionMapUv:ot&&x(y.transmissionMap.channel),thicknessMapUv:Et&&x(y.thicknessMap.channel),alphaMapUv:de&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Q||z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Oe,vertexUv2s:Ue,vertexUv3s:pt,pointsUvs:X.isPoints===!0&&!!U.attributes.uv&&(F||de),fog:!!R,useFog:y.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:X.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:F&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===lt,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:xe&&y.extensions.derivatives===!0,extensionFragDepth:xe&&y.extensions.fragDepth===!0,extensionDrawBuffers:xe&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:xe&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xe&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)b.push(D),b.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(_(b,y),v(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function _(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function M(y){let b=g[y.type],D;if(b){let O=On[b];D=ic.clone(O.uniforms)}else D=y.uniforms;return D}function A(y,b){let D;for(let O=0,X=h.length;O<X;O++){let R=h[O];if(R.cacheKey===b){D=R,++D.usedTimes;break}}return D===void 0&&(D=new $0(n,b,y,r),h.push(D)),D}function w(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:L}}function j0(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Q0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,u,f,g,x,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function h(d,u){t.length>1&&t.sort(d||Q0),i.length>1&&i.sort(u||Jh),s.length>1&&s.sort(u||Jh)}function c(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function ex(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Kh,n.set(i,[o])):s>=r.length?(o=new Kh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function nx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ix=0;function sx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rx(n,e){let t=new tx,i=nx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new I);let r=new I,o=new Ve,a=new Ve;function l(c,d){let u=0,f=0,g=0;for(let O=0;O<9;O++)s.probe[O].set(0,0,0);let x=0,m=0,p=0,_=0,v=0,M=0,A=0,w=0,T=0,L=0,y=0;c.sort(sx);let b=d===!0?Math.PI:1;for(let O=0,X=c.length;O<X;O++){let R=c[O],U=R.color,k=R.intensity,Z=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*k*b,f+=U.g*k*b,g+=U.b*k*b;else if(R.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(R.sh.coefficients[K],k);y++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity*b),R.castShadow){let se=R.shadow,ee=i.get(R);ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,s.directionalShadow[x]=ee,s.directionalShadowMap[x]=$,s.directionalShadowMatrix[x]=R.shadow.matrix,M++}s.directional[x]=K,x++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(U).multiplyScalar(k*b),K.distance=Z,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,s.spot[p]=K;let se=R.shadow;if(R.map&&(s.spotLightMap[T]=R.map,T++,se.updateMatrices(R),R.castShadow&&L++),s.spotLightMatrix[p]=se.matrix,R.castShadow){let ee=i.get(R);ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,s.spotShadow[p]=ee,s.spotShadowMap[p]=$,w++}p++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(U).multiplyScalar(k),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),s.rectArea[_]=K,_++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity*b),K.distance=R.distance,K.decay=R.decay,R.castShadow){let se=R.shadow,ee=i.get(R);ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,ee.shadowCameraNear=se.camera.near,ee.shadowCameraFar=se.camera.far,s.pointShadow[m]=ee,s.pointShadowMap[m]=$,s.pointShadowMatrix[m]=R.shadow.matrix,A++}s.point[m]=K,m++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(k*b),K.groundColor.copy(R.groundColor).multiplyScalar(k*b),s.hemi[v]=K,v++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==x||D.pointLength!==m||D.spotLength!==p||D.rectAreaLength!==_||D.hemiLength!==v||D.numDirectionalShadows!==M||D.numPointShadows!==A||D.numSpotShadows!==w||D.numSpotMaps!==T||D.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=_,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=w+T-L,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=y,D.directionalLength=x,D.pointLength=m,D.spotLength=p,D.rectAreaLength=_,D.hemiLength=v,D.numDirectionalShadows=M,D.numPointShadows=A,D.numSpotShadows=w,D.numSpotMaps=T,D.numLightProbes=y,s.version=ix++)}function h(c,d){let u=0,f=0,g=0,x=0,m=0,p=d.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isDirectionalLight){let A=s.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),u++}else if(M.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=s.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:l,setupView:h,state:s}}function jh(n,e){let t=new rx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function l(d){t.setup(i,d)}function h(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function ox(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new jh(n,e),t.set(r,[l])):o>=a.length?(l=new jh(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var yr=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`;function cx(n,e,t){let i=new _r,s=new ae,r=new ae,o=new Pt,a=new yr({depthPacking:tc}),l=new El,h={},c=t.maxTextureSize,d={[gi]:en,[en]:gi,[lt]:lt},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:ax,fragmentShader:lx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uu;let p=this.type;this.render=function(w,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(zn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=p!==Zn&&this.type===Zn,R=p===Zn&&this.type!==Zn;for(let U=0,k=w.length;U<k;U++){let Z=w[U],$=Z.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let K=$.getFrameExtents();if(s.multiply(K),r.copy($.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/K.x),s.x=r.x*K.x,$.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/K.y),s.y=r.y*K.y,$.mapSize.y=r.y)),$.map===null||X===!0||R===!0){let ee=this.type!==Zn?{minFilter:ln,magFilter:ln}:{};$.map!==null&&$.map.dispose(),$.map=new gn(s.x,s.y,ee),$.map.texture.name=Z.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let se=$.getViewportCount();for(let ee=0;ee<se;ee++){let te=$.getViewport(ee);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(o),$.updateMatrices(Z,ee),i=$.getFrustum(),M(T,L,$.camera,Z,this.type)}$.isPointLightShadow!==!0&&this.type===Zn&&_($,L),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,b,D)};function _(w,T){let L=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,L,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,L,f,x,null)}function v(w,T,L,y){let b=null,D=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let O=b.uuid,X=T.uuid,R=h[O];R===void 0&&(R={},h[O]=R);let U=R[X];U===void 0&&(U=b.clone(),R[X]=U,T.addEventListener("dispose",A)),b=U}if(b.visible=T.visible,b.wireframe=T.wireframe,y===Zn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=n.properties.get(b);O.light=L}return b}function M(w,T,L,y,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Zn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let X=e.update(w),R=w.material;if(Array.isArray(R)){let U=X.groups;for(let k=0,Z=U.length;k<Z;k++){let $=U[k],K=R[$.materialIndex];if(K&&K.visible){let se=v(w,K,y,b);w.onBeforeShadow(n,w,T,L,X,se,$),n.renderBufferDirect(L,null,X,se,w,$),w.onAfterShadow(n,w,T,L,X,se,$)}}}else if(R.visible){let U=v(w,R,y,b);w.onBeforeShadow(n,w,T,L,X,U,null),n.renderBufferDirect(L,null,X,U,w,null),w.onAfterShadow(n,w,T,L,X,U,null)}}let O=w.children;for(let X=0,R=O.length;X<R;X++)M(O[X],T,L,y,b)}function A(w){w.target.removeEventListener("dispose",A);for(let L in h){let y=h[L],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function hx(n,e,t){let i=t.isWebGL2;function s(){let N=!1,ge=new Pt,xe=null,Oe=new Pt(0,0,0,0);return{setMask:function(Ue){xe!==Ue&&!N&&(n.colorMask(Ue,Ue,Ue,Ue),xe=Ue)},setLocked:function(Ue){N=Ue},setClear:function(Ue,pt,mt,zt,sn){sn===!0&&(Ue*=zt,pt*=zt,mt*=zt),ge.set(Ue,pt,mt,zt),Oe.equals(ge)===!1&&(n.clearColor(Ue,pt,mt,zt),Oe.copy(ge))},reset:function(){N=!1,xe=null,Oe.set(-1,0,0,0)}}}function r(){let N=!1,ge=null,xe=null,Oe=null;return{setTest:function(Ue){Ue?Be(n.DEPTH_TEST):F(n.DEPTH_TEST)},setMask:function(Ue){ge!==Ue&&!N&&(n.depthMask(Ue),ge=Ue)},setFunc:function(Ue){if(xe!==Ue){switch(Ue){case Xd:n.depthFunc(n.NEVER);break;case qd:n.depthFunc(n.ALWAYS);break;case Yd:n.depthFunc(n.LESS);break;case Ro:n.depthFunc(n.LEQUAL);break;case Zd:n.depthFunc(n.EQUAL);break;case $d:n.depthFunc(n.GEQUAL);break;case Jd:n.depthFunc(n.GREATER);break;case Kd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Ue}},setLocked:function(Ue){N=Ue},setClear:function(Ue){Oe!==Ue&&(n.clearDepth(Ue),Oe=Ue)},reset:function(){N=!1,ge=null,xe=null,Oe=null}}}function o(){let N=!1,ge=null,xe=null,Oe=null,Ue=null,pt=null,mt=null,zt=null,sn=null;return{setTest:function(gt){N||(gt?Be(n.STENCIL_TEST):F(n.STENCIL_TEST))},setMask:function(gt){ge!==gt&&!N&&(n.stencilMask(gt),ge=gt)},setFunc:function(gt,rn,Fn){(xe!==gt||Oe!==rn||Ue!==Fn)&&(n.stencilFunc(gt,rn,Fn),xe=gt,Oe=rn,Ue=Fn)},setOp:function(gt,rn,Fn){(pt!==gt||mt!==rn||zt!==Fn)&&(n.stencilOp(gt,rn,Fn),pt=gt,mt=rn,zt=Fn)},setLocked:function(gt){N=gt},setClear:function(gt){sn!==gt&&(n.clearStencil(gt),sn=gt)},reset:function(){N=!1,ge=null,xe=null,Oe=null,Ue=null,pt=null,mt=null,zt=null,sn=null}}}let a=new s,l=new r,h=new o,c=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,x=[],m=null,p=!1,_=null,v=null,M=null,A=null,w=null,T=null,L=null,y=new Ce(0,0,0),b=0,D=!1,O=null,X=null,R=null,U=null,k=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,K=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(se)[1]),$=K>=1):se.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),$=K>=2);let ee=null,te={},G=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),pe=new Pt().fromArray(G),we=new Pt().fromArray(ie);function ve(N,ge,xe,Oe){let Ue=new Uint8Array(4),pt=n.createTexture();n.bindTexture(N,pt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let mt=0;mt<xe;mt++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(ge,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(ge+mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return pt}let Le={};Le[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Le[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Be(n.DEPTH_TEST),l.setFunc(Ro),me(!1),E(Dc),Be(n.CULL_FACE),Q(zn);function Be(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function F(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function j(N,ge){return f[N]!==ge?(n.bindFramebuffer(N,ge),f[N]=ge,i&&(N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ge),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ge)),!0):!1}function P(N,ge){let xe=x,Oe=!1;if(N)if(xe=g.get(ge),xe===void 0&&(xe=[],g.set(ge,xe)),N.isWebGLMultipleRenderTargets){let Ue=N.texture;if(xe.length!==Ue.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,mt=Ue.length;pt<mt;pt++)xe[pt]=n.COLOR_ATTACHMENT0+pt;xe.length=Ue.length,Oe=!0}}else xe[0]!==n.COLOR_ATTACHMENT0&&(xe[0]=n.COLOR_ATTACHMENT0,Oe=!0);else xe[0]!==n.BACK&&(xe[0]=n.BACK,Oe=!0);Oe&&(t.isWebGL2?n.drawBuffers(xe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(xe))}function q(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let V={[$n]:n.FUNC_ADD,[Id]:n.FUNC_SUBTRACT,[Ld]:n.FUNC_REVERSE_SUBTRACT};if(i)V[Fc]=n.MIN,V[Oc]=n.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(V[Fc]=N.MIN_EXT,V[Oc]=N.MAX_EXT)}let ce={[Dd]:n.ZERO,[oa]:n.ONE,[Ud]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[Nd]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[zd]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[Gd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Hd]:n.CONSTANT_ALPHA,[Wd]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(N,ge,xe,Oe,Ue,pt,mt,zt,sn,gt){if(N===zn){p===!0&&(F(n.BLEND),p=!1);return}if(p===!1&&(Be(n.BLEND),p=!0),N!==jl){if(N!==_||gt!==D){if((v!==$n||w!==$n)&&(n.blendEquation(n.FUNC_ADD),v=$n,w=$n),gt)switch(N){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFunc(n.ONE,n.ONE);break;case Uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,A=null,T=null,L=null,y.set(0,0,0),b=0,_=N,D=gt}return}Ue=Ue||ge,pt=pt||xe,mt=mt||Oe,(ge!==v||Ue!==w)&&(n.blendEquationSeparate(V[ge],V[Ue]),v=ge,w=Ue),(xe!==M||Oe!==A||pt!==T||mt!==L)&&(n.blendFuncSeparate(ce[xe],ce[Oe],ce[pt],ce[mt]),M=xe,A=Oe,T=pt,L=mt),(zt.equals(y)===!1||sn!==b)&&(n.blendColor(zt.r,zt.g,zt.b,sn),y.copy(zt),b=sn),_=N,D=!1}function Ae(N,ge){N.side===lt?F(n.CULL_FACE):Be(n.CULL_FACE);let xe=N.side===en;ge&&(xe=!xe),me(xe),N.blending===Ps&&N.transparent===!1?Q(zn):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Oe=N.stencilWrite;h.setTest(Oe),Oe&&(h.setMask(N.stencilWriteMask),h.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),h.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),z(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Be(n.SAMPLE_ALPHA_TO_COVERAGE):F(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(N){O!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),O=N)}function E(N){N!==Rd?(Be(n.CULL_FACE),N!==X&&(N===Dc?n.cullFace(n.BACK):N===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):F(n.CULL_FACE),X=N}function S(N){N!==R&&($&&n.lineWidth(N),R=N)}function z(N,ge,xe){N?(Be(n.POLYGON_OFFSET_FILL),(U!==ge||k!==xe)&&(n.polygonOffset(ge,xe),U=ge,k=xe)):F(n.POLYGON_OFFSET_FILL)}function le(N){N?Be(n.SCISSOR_TEST):F(n.SCISSOR_TEST)}function re(N){N===void 0&&(N=n.TEXTURE0+Z-1),ee!==N&&(n.activeTexture(N),ee=N)}function ne(N,ge,xe){xe===void 0&&(ee===null?xe=n.TEXTURE0+Z-1:xe=ee);let Oe=te[xe];Oe===void 0&&(Oe={type:void 0,texture:void 0},te[xe]=Oe),(Oe.type!==N||Oe.texture!==ge)&&(ee!==xe&&(n.activeTexture(xe),ee=xe),n.bindTexture(N,ge||Le[N]),Oe.type=N,Oe.texture=ge)}function Te(){let N=te[ee];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function We(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ze(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ge(N){pe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),pe.copy(N))}function ot(N){we.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),we.copy(N))}function Et(N,ge){let xe=d.get(ge);xe===void 0&&(xe=new WeakMap,d.set(ge,xe));let Oe=xe.get(N);Oe===void 0&&(Oe=n.getUniformBlockIndex(ge,N.name),xe.set(N,Oe))}function Je(N,ge){let Oe=d.get(ge).get(N);c.get(ge)!==Oe&&(n.uniformBlockBinding(ge,Oe,N.__bindingPointIndex),c.set(ge,Oe))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ee=null,te={},f={},g=new WeakMap,x=[],m=null,p=!1,_=null,v=null,M=null,A=null,w=null,T=null,L=null,y=new Ce(0,0,0),b=0,D=!1,O=null,X=null,R=null,U=null,k=null,pe.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:Be,disable:F,bindFramebuffer:j,drawBuffers:P,useProgram:q,setBlending:Q,setMaterial:Ae,setFlipSided:me,setCullFace:E,setLineWidth:S,setPolygonOffset:z,setScissorTest:le,activeTexture:re,bindTexture:ne,unbindTexture:Te,compressedTexImage2D:ue,compressedTexImage3D:ye,texImage2D:Se,texImage3D:_e,updateUBOMapping:Et,uniformBlockBinding:Je,texStorage2D:ze,texStorage3D:De,texSubImage2D:Ie,texSubImage3D:We,compressedTexSubImage2D:oe,compressedTexSubImage3D:Re,scissor:Ge,viewport:ot,reset:de}}function ux(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return f?new OffscreenCanvas(E,S):Oo("canvas")}function x(E,S,z,le){let re=1;if((E.width>le||E.height>le)&&(re=le/Math.max(E.width,E.height)),re<1||S===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let ne=S?ml:Math.floor,Te=ne(re*E.width),ue=ne(re*E.height);d===void 0&&(d=g(Te,ue));let ye=z?g(Te,ue):d;return ye.width=Te,ye.height=ue,ye.getContext("2d").drawImage(E,0,0,Te,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Te+"x"+ue+")."),ye}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return mh(E.width)&&mh(E.height)}function p(E){return a?!1:E.wrapS!==Ln||E.wrapT!==Ln||E.minFilter!==ln&&E.minFilter!==cn}function _(E,S){return E.generateMipmaps&&S&&E.minFilter!==ln&&E.minFilter!==cn}function v(E){n.generateMipmap(E)}function M(E,S,z,le,re=!1){if(a===!1)return S;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ne=S;if(S===n.RED&&(z===n.FLOAT&&(ne=n.R32F),z===n.HALF_FLOAT&&(ne=n.R16F),z===n.UNSIGNED_BYTE&&(ne=n.R8)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ne=n.R8UI),z===n.UNSIGNED_SHORT&&(ne=n.R16UI),z===n.UNSIGNED_INT&&(ne=n.R32UI),z===n.BYTE&&(ne=n.R8I),z===n.SHORT&&(ne=n.R16I),z===n.INT&&(ne=n.R32I)),S===n.RG&&(z===n.FLOAT&&(ne=n.RG32F),z===n.HALF_FLOAT&&(ne=n.RG16F),z===n.UNSIGNED_BYTE&&(ne=n.RG8)),S===n.RGBA){let Te=re?Lo:at.getTransfer(le);z===n.FLOAT&&(ne=n.RGBA32F),z===n.HALF_FLOAT&&(ne=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ne=Te===vt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function A(E,S,z){return _(E,z)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function w(E){return E===ln||E===Bc||E===Ea?n.NEAREST:n.LINEAR}function T(E){let S=E.target;S.removeEventListener("dispose",T),y(S),S.isVideoTexture&&c.delete(S)}function L(E){let S=E.target;S.removeEventListener("dispose",L),D(S)}function y(E){let S=i.get(E);if(S.__webglInit===void 0)return;let z=E.source,le=u.get(z);if(le){let re=le[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(E),Object.keys(le).length===0&&u.delete(z)}i.remove(E)}function b(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let z=E.source,le=u.get(z);delete le[S.__cacheKey],o.memory.textures--}function D(E){let S=E.texture,z=i.get(E),le=i.get(S);if(le.__webglTexture!==void 0&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(z.__webglFramebuffer[re]))for(let ne=0;ne<z.__webglFramebuffer[re].length;ne++)n.deleteFramebuffer(z.__webglFramebuffer[re][ne]);else n.deleteFramebuffer(z.__webglFramebuffer[re]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[re])}else{if(Array.isArray(z.__webglFramebuffer))for(let re=0;re<z.__webglFramebuffer.length;re++)n.deleteFramebuffer(z.__webglFramebuffer[re]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let re=0;re<z.__webglColorRenderbuffer.length;re++)z.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[re]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let re=0,ne=S.length;re<ne;re++){let Te=i.get(S[re]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),o.memory.textures--),i.remove(S[re])}i.remove(S),i.remove(E)}let O=0;function X(){O=0}function R(){let E=O;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),O+=1,E}function U(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function k(E,S){let z=i.get(E);if(E.isVideoTexture&&Ae(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let le=E.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(z,E,S);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function Z(E,S){let z=i.get(E);if(E.version>0&&z.__version!==E.version){pe(z,E,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function $(E,S){let z=i.get(E);if(E.version>0&&z.__version!==E.version){pe(z,E,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function K(E,S){let z=i.get(E);if(E.version>0&&z.__version!==E.version){we(z,E,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let se={[xr]:n.REPEAT,[Ln]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},ee={[ln]:n.NEAREST,[Bc]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[of]:n.LINEAR_MIPMAP_NEAREST,[vr]:n.LINEAR_MIPMAP_LINEAR},te={[xf]:n.NEVER,[Sf]:n.ALWAYS,[vf]:n.LESS,[Su]:n.LEQUAL,[_f]:n.EQUAL,[bf]:n.GEQUAL,[yf]:n.GREATER,[Mf]:n.NOTEQUAL};function G(E,S,z){if(z?(n.texParameteri(E,n.TEXTURE_WRAP_S,se[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,se[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,se[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ee[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ee[S.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==Ln||S.wrapT!==Ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,w(S.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==ln&&S.minFilter!==cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let le=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===ln||S.minFilter!==Ea&&S.minFilter!==vr||S.type===fi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===ei&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(E,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function ie(E,S){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));let le=S.source,re=u.get(le);re===void 0&&(re={},u.set(le,re));let ne=U(S);if(ne!==E.__cacheKey){re[ne]===void 0&&(re[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),re[ne].usedTimes++;let Te=re[E.__cacheKey];Te!==void 0&&(re[E.__cacheKey].usedTimes--,Te.usedTimes===0&&b(S)),E.__cacheKey=ne,E.__webglTexture=re[ne].texture}return z}function pe(E,S,z){let le=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(le=n.TEXTURE_3D);let re=ie(E,S),ne=S.source;t.bindTexture(le,E.__webglTexture,n.TEXTURE0+z);let Te=i.get(ne);if(ne.version!==Te.__version||re===!0){t.activeTexture(n.TEXTURE0+z);let ue=at.getPrimaries(at.workingColorSpace),ye=S.colorSpace===_n?null:at.getPrimaries(S.colorSpace),Ie=S.colorSpace===_n||ue===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let We=p(S)&&m(S.image)===!1,oe=x(S.image,We,!1,s.maxTextureSize);oe=me(S,oe);let Re=m(oe)||a,ze=r.convert(S.format,S.colorSpace),De=r.convert(S.type),Se=M(S.internalFormat,ze,De,S.colorSpace,S.isVideoTexture);G(le,S,Re);let _e,Ge=S.mipmaps,ot=a&&S.isVideoTexture!==!0&&Se!==yu,Et=Te.__version===void 0||re===!0,Je=A(S,oe,Re);if(S.isDepthTexture)Se=n.DEPTH_COMPONENT,a?S.type===fi?Se=n.DEPTH_COMPONENT32F:S.type===Bn?Se=n.DEPTH_COMPONENT24:S.type===ki?Se=n.DEPTH24_STENCIL8:Se=n.DEPTH_COMPONENT16:S.type===fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Gi&&Se===n.DEPTH_COMPONENT&&S.type!==ec&&S.type!==Bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Bn,De=r.convert(S.type)),S.format===Ns&&Se===n.DEPTH_COMPONENT&&(Se=n.DEPTH_STENCIL,S.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ki,De=r.convert(S.type))),Et&&(ot?t.texStorage2D(n.TEXTURE_2D,1,Se,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Se,oe.width,oe.height,0,ze,De,null));else if(S.isDataTexture)if(Ge.length>0&&Re){ot&&Et&&t.texStorage2D(n.TEXTURE_2D,Je,Se,Ge[0].width,Ge[0].height);for(let de=0,N=Ge.length;de<N;de++)_e=Ge[de],ot?t.texSubImage2D(n.TEXTURE_2D,de,0,0,_e.width,_e.height,ze,De,_e.data):t.texImage2D(n.TEXTURE_2D,de,Se,_e.width,_e.height,0,ze,De,_e.data);S.generateMipmaps=!1}else ot?(Et&&t.texStorage2D(n.TEXTURE_2D,Je,Se,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,ze,De,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Se,oe.width,oe.height,0,ze,De,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,Se,Ge[0].width,Ge[0].height,oe.depth);for(let de=0,N=Ge.length;de<N;de++)_e=Ge[de],S.format!==Dn?ze!==null?ot?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,_e.width,_e.height,oe.depth,ze,_e.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Se,_e.width,_e.height,oe.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,_e.width,_e.height,oe.depth,ze,De,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Se,_e.width,_e.height,oe.depth,0,ze,De,_e.data)}else{ot&&Et&&t.texStorage2D(n.TEXTURE_2D,Je,Se,Ge[0].width,Ge[0].height);for(let de=0,N=Ge.length;de<N;de++)_e=Ge[de],S.format!==Dn?ze!==null?ot?t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,_e.width,_e.height,ze,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Se,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage2D(n.TEXTURE_2D,de,0,0,_e.width,_e.height,ze,De,_e.data):t.texImage2D(n.TEXTURE_2D,de,Se,_e.width,_e.height,0,ze,De,_e.data)}else if(S.isDataArrayTexture)ot?(Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,Se,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ze,De,oe.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,oe.width,oe.height,oe.depth,0,ze,De,oe.data);else if(S.isData3DTexture)ot?(Et&&t.texStorage3D(n.TEXTURE_3D,Je,Se,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ze,De,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Se,oe.width,oe.height,oe.depth,0,ze,De,oe.data);else if(S.isFramebufferTexture){if(Et)if(ot)t.texStorage2D(n.TEXTURE_2D,Je,Se,oe.width,oe.height);else{let de=oe.width,N=oe.height;for(let ge=0;ge<Je;ge++)t.texImage2D(n.TEXTURE_2D,ge,Se,de,N,0,ze,De,null),de>>=1,N>>=1}}else if(Ge.length>0&&Re){ot&&Et&&t.texStorage2D(n.TEXTURE_2D,Je,Se,Ge[0].width,Ge[0].height);for(let de=0,N=Ge.length;de<N;de++)_e=Ge[de],ot?t.texSubImage2D(n.TEXTURE_2D,de,0,0,ze,De,_e):t.texImage2D(n.TEXTURE_2D,de,Se,ze,De,_e);S.generateMipmaps=!1}else ot?(Et&&t.texStorage2D(n.TEXTURE_2D,Je,Se,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze,De,oe)):t.texImage2D(n.TEXTURE_2D,0,Se,ze,De,oe);_(S,Re)&&v(le),Te.__version=ne.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function we(E,S,z){if(S.image.length!==6)return;let le=ie(E,S),re=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let ne=i.get(re);if(re.version!==ne.__version||le===!0){t.activeTexture(n.TEXTURE0+z);let Te=at.getPrimaries(at.workingColorSpace),ue=S.colorSpace===_n?null:at.getPrimaries(S.colorSpace),ye=S.colorSpace===_n||Te===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,We=S.image[0]&&S.image[0].isDataTexture,oe=[];for(let de=0;de<6;de++)!Ie&&!We?oe[de]=x(S.image[de],!1,!0,s.maxCubemapSize):oe[de]=We?S.image[de].image:S.image[de],oe[de]=me(S,oe[de]);let Re=oe[0],ze=m(Re)||a,De=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),_e=M(S.internalFormat,De,Se,S.colorSpace),Ge=a&&S.isVideoTexture!==!0,ot=ne.__version===void 0||le===!0,Et=A(S,Re,ze);G(n.TEXTURE_CUBE_MAP,S,ze);let Je;if(Ie){Ge&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,_e,Re.width,Re.height);for(let de=0;de<6;de++){Je=oe[de].mipmaps;for(let N=0;N<Je.length;N++){let ge=Je[N];S.format!==Dn?De!==null?Ge?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,ge.width,ge.height,De,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,_e,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,ge.width,ge.height,De,Se,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,_e,ge.width,ge.height,0,De,Se,ge.data)}}}else{Je=S.mipmaps,Ge&&ot&&(Je.length>0&&Et++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,_e,oe[0].width,oe[0].height));for(let de=0;de<6;de++)if(We){Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,oe[de].width,oe[de].height,De,Se,oe[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,_e,oe[de].width,oe[de].height,0,De,Se,oe[de].data);for(let N=0;N<Je.length;N++){let xe=Je[N].image[de].image;Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,xe.width,xe.height,De,Se,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,_e,xe.width,xe.height,0,De,Se,xe.data)}}else{Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,De,Se,oe[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,_e,De,Se,oe[de]);for(let N=0;N<Je.length;N++){let ge=Je[N];Ge?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,De,Se,ge.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,_e,De,Se,ge.image[de])}}}_(S,ze)&&v(n.TEXTURE_CUBE_MAP),ne.__version=re.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ve(E,S,z,le,re,ne){let Te=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),ye=M(z.internalFormat,Te,ue,z.colorSpace);if(!i.get(S).__hasExternalTextures){let We=Math.max(1,S.width>>ne),oe=Math.max(1,S.height>>ne);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,ye,We,oe,S.depth,0,Te,ue,null):t.texImage2D(re,ne,ye,We,oe,0,Te,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Q(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,re,i.get(z).__webglTexture,0,ce(S)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,re,i.get(z).__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(E,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer&&!S.stencilBuffer){let le=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||Q(S)){let re=S.depthTexture;re&&re.isDepthTexture&&(re.type===fi?le=n.DEPTH_COMPONENT32F:re.type===Bn&&(le=n.DEPTH_COMPONENT24));let ne=ce(S);Q(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,le,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,le,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,le,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(S.depthBuffer&&S.stencilBuffer){let le=ce(S);z&&Q(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,S.width,S.height):Q(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let le=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let re=0;re<le.length;re++){let ne=le[re],Te=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),ye=M(ne.internalFormat,Te,ue,ne.colorSpace),Ie=ce(S);z&&Q(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,ye,S.width,S.height):Q(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,ye,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ye,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let le=i.get(S.depthTexture).__webglTexture,re=ce(S);if(S.depthTexture.format===Gi)Q(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(S.depthTexture.format===Ns)Q(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function F(E){let S=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Be(S.__webglFramebuffer,E)}else if(z){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]=n.createRenderbuffer(),Le(S.__webglDepthbuffer[le],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),Le(S.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function j(E,S,z){let le=i.get(E);S!==void 0&&ve(le.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&F(E)}function P(E){let S=E.texture,z=i.get(E),le=i.get(S);E.addEventListener("dispose",L),E.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=S.version,o.memory.textures++);let re=E.isWebGLCubeRenderTarget===!0,ne=E.isWebGLMultipleRenderTargets===!0,Te=m(E)||a;if(re){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(a&&S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let ye=0;ye<S.mipmaps.length;ye++)z.__webglFramebuffer[ue][ye]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ne)if(s.drawBuffers){let ue=E.texture;for(let ye=0,Ie=ue.length;ye<Ie;ye++){let We=i.get(ue[ye]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&Q(E)===!1){let ue=ne?S:[S];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ye=0;ye<ue.length;ye++){let Ie=ue[ye];z.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ye]);let We=r.convert(Ie.format,Ie.colorSpace),oe=r.convert(Ie.type),Re=M(Ie.internalFormat,We,oe,Ie.colorSpace,E.isXRRenderTarget===!0),ze=ce(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Re,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,z.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),G(n.TEXTURE_CUBE_MAP,S,Te);for(let ue=0;ue<6;ue++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)ve(z.__webglFramebuffer[ue][ye],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ye);else ve(z.__webglFramebuffer[ue],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);_(S,Te)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){let ue=E.texture;for(let ye=0,Ie=ue.length;ye<Ie;ye++){let We=ue[ye],oe=i.get(We);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),G(n.TEXTURE_2D,We,Te),ve(z.__webglFramebuffer,E,We,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,0),_(We,Te)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,le.__webglTexture),G(ue,S,Te),a&&S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)ve(z.__webglFramebuffer[ye],E,S,n.COLOR_ATTACHMENT0,ue,ye);else ve(z.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,ue,0);_(S,Te)&&v(ue),t.unbindTexture()}E.depthBuffer&&F(E)}function q(E){let S=m(E)||a,z=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let le=0,re=z.length;le<re;le++){let ne=z[le];if(_(ne,S)){let Te=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(ne).__webglTexture;t.bindTexture(Te,ue),v(Te),t.unbindTexture()}}}function V(E){if(a&&E.samples>0&&Q(E)===!1){let S=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],z=E.width,le=E.height,re=n.COLOR_BUFFER_BIT,ne=[],Te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(E),ye=E.isWebGLMultipleRenderTargets===!0;if(ye)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){ne.push(n.COLOR_ATTACHMENT0+Ie),E.depthBuffer&&ne.push(Te);let We=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(We===!1&&(E.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ye&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Ie]),We===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Te]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Te])),ye){let oe=i.get(S[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,z,le,0,0,z,le,re,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Ie]);let We=i.get(S[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function ce(E){return Math.min(s.maxSamples,E.samples)}function Q(E){let S=i.get(E);return a&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(E){let S=o.render.frame;c.get(E)!==S&&(c.set(E,S),E.update())}function me(E,S){let z=E.colorSpace,le=E.format,re=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===pl||z!==ti&&z!==_n&&(at.getTransfer(z)===vt?a===!1?e.has("EXT_sRGB")===!0&&le===Dn?(E.format=pl,E.minFilter=cn,E.generateMipmaps=!1):S=Bo.sRGBToLinear(S):(le!==Dn||re!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}this.allocateTextureUnit=R,this.resetTextureUnits=X,this.setTexture2D=k,this.setTexture2DArray=Z,this.setTexture3D=$,this.setTextureCube=K,this.rebindTextures=j,this.setupRenderTarget=P,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Q}function dx(n,e,t){let i=t.isWebGL2;function s(r,o=_n){let a,l=at.getTransfer(o);if(r===mi)return n.UNSIGNED_BYTE;if(r===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===af)return n.BYTE;if(r===lf)return n.SHORT;if(r===ec)return n.UNSIGNED_SHORT;if(r===pu)return n.INT;if(r===Bn)return n.UNSIGNED_INT;if(r===fi)return n.FLOAT;if(r===ei)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===cf)return n.ALPHA;if(r===Dn)return n.RGBA;if(r===hf)return n.LUMINANCE;if(r===uf)return n.LUMINANCE_ALPHA;if(r===Gi)return n.DEPTH_COMPONENT;if(r===Ns)return n.DEPTH_STENCIL;if(r===pl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===df)return n.RED;if(r===xu)return n.RED_INTEGER;if(r===ff)return n.RG;if(r===vu)return n.RG_INTEGER;if(r===_u)return n.RGBA_INTEGER;if(r===Aa||r===Ca||r===Ra||r===Pa)if(l===vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Aa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Aa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ca)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===zc||r===kc||r===Gc||r===Vc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===zc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===kc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===yu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hc||r===Wc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Hc)return l===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Wc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xc||r===qc||r===Yc||r===Zc||r===$c||r===Jc||r===Kc||r===jc||r===Qc||r===eh||r===th||r===nh||r===ih||r===sh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$c)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qc)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===eh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===th)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ih)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===sh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ia||r===rh||r===oh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ia)return l===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===rh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===oh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===pf||r===ah||r===lh||r===ch)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ia)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ah)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===lh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ch)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ki?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Al=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ze=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cl=class extends xi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,g=null,x=t.getContextAttributes(),m=null,p=null,_=[],v=[],M=new ae,A=null,w=new Ht;w.layers.enable(1),w.viewport=new Pt;let T=new Ht;T.layers.enable(2),T.viewport=new Pt;let L=[w,T],y=new Al;y.layers.enable(1),y.layers.enable(2);let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ie=_[G];return ie===void 0&&(ie=new fr,_[G]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(G){let ie=_[G];return ie===void 0&&(ie=new fr,_[G]=ie),ie.getGripSpace()},this.getHand=function(G){let ie=_[G];return ie===void 0&&(ie=new fr,_[G]=ie),ie.getHandSpace()};function O(G){let ie=v.indexOf(G.inputSource);if(ie===-1)return;let pe=_[ie];pe!==void 0&&(pe.update(G.inputSource,G.frame,h||o),pe.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",R);for(let G=0;G<_.length;G++){let ie=v[G];ie!==null&&(v[G]=null,_[G].disconnect(ie))}b=null,D=null,e.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",R),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ie={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new gn(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ie=null,pe=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Ns:Gi,pe=x.stencil?ki:Bn);let ve={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new gn(u.textureWidth,u.textureHeight,{format:Dn,type:mi,depthTexture:new ks(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Le=e.properties.get(p);Le.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(G){for(let ie=0;ie<G.removed.length;ie++){let pe=G.removed[ie],we=v.indexOf(pe);we>=0&&(v[we]=null,_[we].disconnect(pe))}for(let ie=0;ie<G.added.length;ie++){let pe=G.added[ie],we=v.indexOf(pe);if(we===-1){for(let Le=0;Le<_.length;Le++)if(Le>=v.length){v.push(pe),we=Le;break}else if(v[Le]===null){v[Le]=pe,we=Le;break}if(we===-1)break}let ve=_[we];ve&&ve.connect(pe)}}let U=new I,k=new I;function Z(G,ie,pe){U.setFromMatrixPosition(ie.matrixWorld),k.setFromMatrixPosition(pe.matrixWorld);let we=U.distanceTo(k),ve=ie.projectionMatrix.elements,Le=pe.projectionMatrix.elements,Be=ve[14]/(ve[10]-1),F=ve[14]/(ve[10]+1),j=(ve[9]+1)/ve[5],P=(ve[9]-1)/ve[5],q=(ve[8]-1)/ve[0],V=(Le[8]+1)/Le[0],ce=Be*q,Q=Be*V,Ae=we/(-q+V),me=Ae*-q;ie.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(me),G.translateZ(Ae),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let E=Be+Ae,S=F+Ae,z=ce-me,le=Q+(we-me),re=j*F/S*E,ne=P*F/S*E;G.projectionMatrix.makePerspective(z,le,re,ne,E,S),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function $(G,ie){ie===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ie.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;y.near=T.near=w.near=G.near,y.far=T.far=w.far=G.far,(b!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,D=y.far);let ie=G.parent,pe=y.cameras;$(y,ie);for(let we=0;we<pe.length;we++)$(pe[we],ie);pe.length===2?Z(y,w,T):y.projectionMatrix.copy(w.projectionMatrix),K(G,y,ie)};function K(G,ie,pe){pe===null?G.matrix.copy(ie.matrixWorld):(G.matrix.copy(pe.matrixWorld),G.matrix.invert(),G.matrix.multiply(ie.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let se=null;function ee(G,ie){if(c=ie.getViewerPose(h||o),g=ie,c!==null){let pe=c.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let we=!1;pe.length!==y.cameras.length&&(y.cameras.length=0,we=!0);for(let ve=0;ve<pe.length;ve++){let Le=pe[ve],Be=null;if(f!==null)Be=f.getViewport(Le);else{let j=d.getViewSubImage(u,Le);Be=j.viewport,ve===0&&(e.setRenderTargetTextures(p,j.colorTexture,u.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(p))}let F=L[ve];F===void 0&&(F=new Ht,F.layers.enable(ve),F.viewport=new Pt,L[ve]=F),F.matrix.fromArray(Le.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(Le.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(Be.x,Be.y,Be.width,Be.height),ve===0&&(y.matrix.copy(F.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),we===!0&&y.cameras.push(F)}}for(let pe=0;pe<_.length;pe++){let we=v[pe],ve=_[pe];we!==null&&ve!==void 0&&ve.update(we,ie,h||o)}se&&se(G,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let te=new Au;te.setAnimationLoop(ee),this.setAnimationLoop=function(G){se=G},this.dispose=function(){}}};function px(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Eu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mx(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let M=v.program;i.uniformBlockBinding(_,M)}function h(_,v){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(u(_),r[_.id]=w)}function c(_){let v=d();_.__bindingPointIndex=v;let M=n.createBuffer(),A=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let v=s[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,T=M.length;w<T;w++){let L=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,b=L.length;y<b;y++){let D=L[y];if(f(D,w,y,A)===!0){let O=D.__offset,X=Array.isArray(D.value)?D.value:[D.value],R=0;for(let U=0;U<X.length;U++){let k=X[U],Z=x(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,O+R,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,R),R+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,M,A){let w=_.value,T=v+"_"+M;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let L=A[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(_){let v=_.uniforms,M=0,A=16;for(let T=0,L=v.length;T<L;T++){let y=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,D=y.length;b<D;b++){let O=y[b],X=Array.isArray(O.value)?O.value:[O.value];for(let R=0,U=X.length;R<U;R++){let k=X[R],Z=x(k),$=M%A;$!==0&&A-$<Z.boundary&&(M+=A-$),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=Z.storage}}}let w=M%A;return w>0&&(M+=A-w),_.__size=M,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Mr=class{constructor(e={}){let{canvas:t=Tf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this._useLegacyLights=!1,this.toneMapping=pi,this.toneMappingExposure=1;let v=this,M=!1,A=0,w=0,T=null,L=-1,y=null,b=new Pt,D=new Pt,O=null,X=new Ce(0),R=0,U=t.width,k=t.height,Z=1,$=null,K=null,se=new Pt(0,0,U,k),ee=new Pt(0,0,U,k),te=!1,G=new _r,ie=!1,pe=!1,we=null,ve=new Ve,Le=new ae,Be=new I,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function j(){return T===null?Z:1}let P=i;function q(C,B){for(let W=0;W<C.length;W++){let Y=C[W],H=t.getContext(Y,B);if(H!==null)return H}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),P=q(B,C),P===null)throw q(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let V,ce,Q,Ae,me,E,S,z,le,re,ne,Te,ue,ye,Ie,We,oe,Re,ze,De,Se,_e,Ge,ot;function Et(){V=new Ug(P),ce=new Cg(P,V,e),V.init(ce),_e=new dx(P,V,ce),Q=new hx(P,V,ce),Ae=new Og(P),me=new j0,E=new ux(P,V,Q,me,ce,_e,Ae),S=new Pg(v),z=new Dg(v),le=new Xf(P,ce),Ge=new Eg(P,V,le,ce),re=new Ng(P,le,Ae,Ge),ne=new Gg(P,re,le,Ae),ze=new kg(P,ce,E),We=new Rg(me),Te=new K0(v,S,z,V,ce,Ge,We),ue=new px(v,me),ye=new ex,Ie=new ox(V,ce),Re=new Tg(v,S,z,Q,ne,u,l),oe=new cx(v,ne,ce),ot=new mx(P,Ae,ce,Q),De=new Ag(P,V,Ae,ce),Se=new Fg(P,V,Ae,ce),Ae.programs=Te.programs,v.capabilities=ce,v.extensions=V,v.properties=me,v.renderLists=ye,v.shadowMap=oe,v.state=Q,v.info=Ae}Et();let Je=new Cl(v,P);this.xr=Je,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=V.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=V.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(U,k,!1))},this.getSize=function(C){return C.set(U,k)},this.setSize=function(C,B,W=!0){if(Je.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,k=B,t.width=Math.floor(C*Z),t.height=Math.floor(B*Z),W===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(U*Z,k*Z).floor()},this.setDrawingBufferSize=function(C,B,W){U=C,k=B,Z=W,t.width=Math.floor(C*W),t.height=Math.floor(B*W),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(se)},this.setViewport=function(C,B,W,Y){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,B,W,Y),Q.viewport(b.copy(se).multiplyScalar(Z).floor())},this.getScissor=function(C){return C.copy(ee)},this.setScissor=function(C,B,W,Y){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,B,W,Y),Q.scissor(D.copy(ee).multiplyScalar(Z).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){Q.setScissorTest(te=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(C=!0,B=!0,W=!0){let Y=0;if(C){let H=!1;if(T!==null){let Me=T.texture.format;H=Me===_u||Me===vu||Me===xu}if(H){let Me=T.texture.type,Pe=Me===mi||Me===Bn||Me===ec||Me===ki||Me===mu||Me===gu,Ne=Re.getClearColor(),ke=Re.getClearAlpha(),$e=Ne.r,Xe=Ne.g,Ye=Ne.b;Pe?(f[0]=$e,f[1]=Xe,f[2]=Ye,f[3]=ke,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=$e,g[1]=Xe,g[2]=Ye,g[3]=ke,P.clearBufferiv(P.COLOR,0,g))}else Y|=P.COLOR_BUFFER_BIT}B&&(Y|=P.DEPTH_BUFFER_BIT),W&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ye.dispose(),Ie.dispose(),me.dispose(),S.dispose(),z.dispose(),ne.dispose(),Ge.dispose(),ot.dispose(),Te.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",sn),Je.removeEventListener("sessionend",gt),we&&(we.dispose(),we=null),rn.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Ae.autoReset,B=oe.enabled,W=oe.autoUpdate,Y=oe.needsUpdate,H=oe.type;Et(),Ae.autoReset=C,oe.enabled=B,oe.autoUpdate=W,oe.needsUpdate=Y,oe.type=H}function ge(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xe(C){let B=C.target;B.removeEventListener("dispose",xe),Oe(B)}function Oe(C){Ue(C),me.remove(C)}function Ue(C){let B=me.get(C).programs;B!==void 0&&(B.forEach(function(W){Te.releaseProgram(W)}),C.isShaderMaterial&&Te.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,W,Y,H,Me){B===null&&(B=F);let Pe=H.isMesh&&H.matrixWorld.determinant()<0,Ne=Td(C,B,W,Y,H);Q.setMaterial(Y,Pe);let ke=W.index,$e=1;if(Y.wireframe===!0){if(ke=re.getWireframeAttribute(W),ke===void 0)return;$e=2}let Xe=W.drawRange,Ye=W.attributes.position,Rt=Xe.start*$e,fn=(Xe.start+Xe.count)*$e;Me!==null&&(Rt=Math.max(Rt,Me.start*$e),fn=Math.min(fn,(Me.start+Me.count)*$e)),ke!==null?(Rt=Math.max(Rt,0),fn=Math.min(fn,ke.count)):Ye!=null&&(Rt=Math.max(Rt,0),fn=Math.min(fn,Ye.count));let kt=fn-Rt;if(kt<0||kt===1/0)return;Ge.setup(H,Y,Ne,W,ke);let Vn,bt=De;if(ke!==null&&(Vn=le.get(ke),bt=Se,bt.setIndex(Vn)),H.isMesh)Y.wireframe===!0?(Q.setLineWidth(Y.wireframeLinewidth*j()),bt.setMode(P.LINES)):bt.setMode(P.TRIANGLES);else if(H.isLine){let Ke=Y.linewidth;Ke===void 0&&(Ke=1),Q.setLineWidth(Ke*j()),H.isLineSegments?bt.setMode(P.LINES):H.isLineLoop?bt.setMode(P.LINE_LOOP):bt.setMode(P.LINE_STRIP)}else H.isPoints?bt.setMode(P.POINTS):H.isSprite&&bt.setMode(P.TRIANGLES);if(H.isBatchedMesh)bt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)bt.renderInstances(Rt,kt,H.count);else if(W.isInstancedBufferGeometry){let Ke=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ba=Math.min(W.instanceCount,Ke);bt.renderInstances(Rt,kt,ba)}else bt.render(Rt,kt)};function pt(C,B,W){C.transparent===!0&&C.side===lt&&C.forceSinglePass===!1?(C.side=en,C.needsUpdate=!0,$r(C,B,W),C.side=gi,C.needsUpdate=!0,$r(C,B,W),C.side=lt):$r(C,B,W)}this.compile=function(C,B,W=null){W===null&&(W=C),m=Ie.get(W),m.init(),_.push(m),W.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),C!==W&&C.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights(v._useLegacyLights);let Y=new Set;return C.traverse(function(H){let Me=H.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){let Ne=Me[Pe];pt(Ne,W,H),Y.add(Ne)}else pt(Me,W,H),Y.add(Me)}),_.pop(),m=null,Y},this.compileAsync=function(C,B,W=null){let Y=this.compile(C,B,W);return new Promise(H=>{function Me(){if(Y.forEach(function(Pe){me.get(Pe).currentProgram.isReady()&&Y.delete(Pe)}),Y.size===0){H(C);return}setTimeout(Me,10)}V.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let mt=null;function zt(C){mt&&mt(C)}function sn(){rn.stop()}function gt(){rn.start()}let rn=new Au;rn.setAnimationLoop(zt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(C){mt=C,Je.setAnimationLoop(C),C===null?rn.stop():rn.start()},Je.addEventListener("sessionstart",sn),Je.addEventListener("sessionend",gt),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(B),B=Je.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,B,T),m=Ie.get(C,_.length),m.init(),_.push(m),ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(ve),pe=this.localClippingEnabled,ie=We.init(this.clippingPlanes,pe),x=ye.get(C,p.length),x.init(),p.push(x),Fn(C,B,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort($,K),this.info.render.frame++,ie===!0&&We.beginShadows();let W=m.state.shadowsArray;if(oe.render(W,C,B),ie===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset(),Re.render(x,C),m.setupLights(v._useLegacyLights),B.isArrayCamera){let Y=B.cameras;for(let H=0,Me=Y.length;H<Me;H++){let Pe=Y[H];Ac(x,C,Pe,Pe.viewport)}}else Ac(x,C,B);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,B),Ge.resetDefaultState(),L=-1,y=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Fn(C,B,W,Y){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){Y&&Be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ve);let Pe=ne.update(C),Ne=C.material;Ne.visible&&x.push(C,Pe,Ne,W,Be.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){let Pe=ne.update(C),Ne=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Be.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Be.copy(Pe.boundingSphere.center)),Be.applyMatrix4(C.matrixWorld).applyMatrix4(ve)),Array.isArray(Ne)){let ke=Pe.groups;for(let $e=0,Xe=ke.length;$e<Xe;$e++){let Ye=ke[$e],Rt=Ne[Ye.materialIndex];Rt&&Rt.visible&&x.push(C,Pe,Rt,W,Be.z,Ye)}}else Ne.visible&&x.push(C,Pe,Ne,W,Be.z,null)}}let Me=C.children;for(let Pe=0,Ne=Me.length;Pe<Ne;Pe++)Fn(Me[Pe],B,W,Y)}function Ac(C,B,W,Y){let H=C.opaque,Me=C.transmissive,Pe=C.transparent;m.setupLightsView(W),ie===!0&&We.setGlobalState(v.clippingPlanes,W),Me.length>0&&wd(H,Me,B,W),Y&&Q.viewport(b.copy(Y)),H.length>0&&Zr(H,B,W),Me.length>0&&Zr(Me,B,W),Pe.length>0&&Zr(Pe,B,W),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function wd(C,B,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let Me=ce.isWebGL2;we===null&&(we=new gn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")?ei:mi,minFilter:vr,samples:Me?4:0})),v.getDrawingBufferSize(Le),Me?we.setSize(Le.x,Le.y):we.setSize(ml(Le.x),ml(Le.y));let Pe=v.getRenderTarget();v.setRenderTarget(we),v.getClearColor(X),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear();let Ne=v.toneMapping;v.toneMapping=pi,Zr(C,W,Y),E.updateMultisampleRenderTarget(we),E.updateRenderTargetMipmap(we);let ke=!1;for(let $e=0,Xe=B.length;$e<Xe;$e++){let Ye=B[$e],Rt=Ye.object,fn=Ye.geometry,kt=Ye.material,Vn=Ye.group;if(kt.side===lt&&Rt.layers.test(Y.layers)){let bt=kt.side;kt.side=en,kt.needsUpdate=!0,Cc(Rt,W,Y,fn,kt,Vn),kt.side=bt,kt.needsUpdate=!0,ke=!0}}ke===!0&&(E.updateMultisampleRenderTarget(we),E.updateRenderTargetMipmap(we)),v.setRenderTarget(Pe),v.setClearColor(X,R),v.toneMapping=Ne}function Zr(C,B,W){let Y=B.isScene===!0?B.overrideMaterial:null;for(let H=0,Me=C.length;H<Me;H++){let Pe=C[H],Ne=Pe.object,ke=Pe.geometry,$e=Y===null?Pe.material:Y,Xe=Pe.group;Ne.layers.test(W.layers)&&Cc(Ne,B,W,ke,$e,Xe)}}function Cc(C,B,W,Y,H,Me){C.onBeforeRender(v,B,W,Y,H,Me),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(v,B,W,Y,C,Me),H.transparent===!0&&H.side===lt&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,v.renderBufferDirect(W,B,Y,H,C,Me),H.side=gi,H.needsUpdate=!0,v.renderBufferDirect(W,B,Y,H,C,Me),H.side=lt):v.renderBufferDirect(W,B,Y,H,C,Me),C.onAfterRender(v,B,W,Y,H,Me)}function $r(C,B,W){B.isScene!==!0&&(B=F);let Y=me.get(C),H=m.state.lights,Me=m.state.shadowsArray,Pe=H.state.version,Ne=Te.getParameters(C,H.state,Me,B,W),ke=Te.getProgramCacheKey(Ne),$e=Y.programs;Y.environment=C.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(C.isMeshStandardMaterial?z:S).get(C.envMap||Y.environment),$e===void 0&&(C.addEventListener("dispose",xe),$e=new Map,Y.programs=$e);let Xe=$e.get(ke);if(Xe!==void 0){if(Y.currentProgram===Xe&&Y.lightsStateVersion===Pe)return Pc(C,Ne),Xe}else Ne.uniforms=Te.getUniforms(C),C.onBuild(W,Ne,v),C.onBeforeCompile(Ne,v),Xe=Te.acquireProgram(Ne,ke),$e.set(ke,Xe),Y.uniforms=Ne.uniforms;let Ye=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=We.uniform),Pc(C,Ne),Y.needsLights=Ad(C),Y.lightsStateVersion=Pe,Y.needsLights&&(Ye.ambientLightColor.value=H.state.ambient,Ye.lightProbe.value=H.state.probe,Ye.directionalLights.value=H.state.directional,Ye.directionalLightShadows.value=H.state.directionalShadow,Ye.spotLights.value=H.state.spot,Ye.spotLightShadows.value=H.state.spotShadow,Ye.rectAreaLights.value=H.state.rectArea,Ye.ltc_1.value=H.state.rectAreaLTC1,Ye.ltc_2.value=H.state.rectAreaLTC2,Ye.pointLights.value=H.state.point,Ye.pointLightShadows.value=H.state.pointShadow,Ye.hemisphereLights.value=H.state.hemi,Ye.directionalShadowMap.value=H.state.directionalShadowMap,Ye.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ye.spotShadowMap.value=H.state.spotShadowMap,Ye.spotLightMatrix.value=H.state.spotLightMatrix,Ye.spotLightMap.value=H.state.spotLightMap,Ye.pointShadowMap.value=H.state.pointShadowMap,Ye.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Xe,Y.uniformsList=null,Xe}function Rc(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Ls.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Pc(C,B){let W=me.get(C);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Td(C,B,W,Y,H){B.isScene!==!0&&(B=F),E.resetTextureUnits();let Me=B.fog,Pe=Y.isMeshStandardMaterial?B.environment:null,Ne=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ti,ke=(Y.isMeshStandardMaterial?z:S).get(Y.envMap||Pe),$e=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xe=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ye=!!W.morphAttributes.position,Rt=!!W.morphAttributes.normal,fn=!!W.morphAttributes.color,kt=pi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(kt=v.toneMapping);let Vn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,bt=Vn!==void 0?Vn.length:0,Ke=me.get(Y),ba=m.state.lights;if(ie===!0&&(pe===!0||C!==y)){let xn=C===y&&Y.id===L;We.setState(Y,C,xn)}let At=!1;Y.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==ba.state.version||Ke.outputColorSpace!==Ne||H.isBatchedMesh&&Ke.batching===!1||!H.isBatchedMesh&&Ke.batching===!0||H.isInstancedMesh&&Ke.instancing===!1||!H.isInstancedMesh&&Ke.instancing===!0||H.isSkinnedMesh&&Ke.skinning===!1||!H.isSkinnedMesh&&Ke.skinning===!0||H.isInstancedMesh&&Ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ke.instancingColor===!1&&H.instanceColor!==null||Ke.envMap!==ke||Y.fog===!0&&Ke.fog!==Me||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==We.numPlanes||Ke.numIntersection!==We.numIntersection)||Ke.vertexAlphas!==$e||Ke.vertexTangents!==Xe||Ke.morphTargets!==Ye||Ke.morphNormals!==Rt||Ke.morphColors!==fn||Ke.toneMapping!==kt||ce.isWebGL2===!0&&Ke.morphTargetsCount!==bt)&&(At=!0):(At=!0,Ke.__version=Y.version);let Ii=Ke.currentProgram;At===!0&&(Ii=$r(Y,B,H));let Ic=!1,nr=!1,Sa=!1,Kt=Ii.getUniforms(),Li=Ke.uniforms;if(Q.useProgram(Ii.program)&&(Ic=!0,nr=!0,Sa=!0),Y.id!==L&&(L=Y.id,nr=!0),Ic||y!==C){Kt.setValue(P,"projectionMatrix",C.projectionMatrix),Kt.setValue(P,"viewMatrix",C.matrixWorldInverse);let xn=Kt.map.cameraPosition;xn!==void 0&&xn.setValue(P,Be.setFromMatrixPosition(C.matrixWorld)),ce.logarithmicDepthBuffer&&Kt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Kt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,nr=!0,Sa=!0)}if(H.isSkinnedMesh){Kt.setOptional(P,H,"bindMatrix"),Kt.setOptional(P,H,"bindMatrixInverse");let xn=H.skeleton;xn&&(ce.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),Kt.setValue(P,"boneTexture",xn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(Kt.setOptional(P,H,"batchingTexture"),Kt.setValue(P,"batchingTexture",H._matricesTexture,E));let wa=W.morphAttributes;if((wa.position!==void 0||wa.normal!==void 0||wa.color!==void 0&&ce.isWebGL2===!0)&&ze.update(H,W,Ii),(nr||Ke.receiveShadow!==H.receiveShadow)&&(Ke.receiveShadow=H.receiveShadow,Kt.setValue(P,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Li.envMap.value=ke,Li.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),nr&&(Kt.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ke.needsLights&&Ed(Li,Sa),Me&&Y.fog===!0&&ue.refreshFogUniforms(Li,Me),ue.refreshMaterialUniforms(Li,Y,Z,k,we),Ls.upload(P,Rc(Ke),Li,E)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ls.upload(P,Rc(Ke),Li,E),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Kt.setValue(P,"center",H.center),Kt.setValue(P,"modelViewMatrix",H.modelViewMatrix),Kt.setValue(P,"normalMatrix",H.normalMatrix),Kt.setValue(P,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let xn=Y.uniformsGroups;for(let Ta=0,Cd=xn.length;Ta<Cd;Ta++)if(ce.isWebGL2){let Lc=xn[Ta];ot.update(Lc,Ii),ot.bind(Lc,Ii)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ii}function Ed(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Ad(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,W){me.get(C.texture).__webglTexture=B,me.get(C.depthTexture).__webglTexture=W;let Y=me.get(C);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,B){let W=me.get(C);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,W=0){T=C,A=B,w=W;let Y=!0,H=null,Me=!1,Pe=!1;if(C){let ke=me.get(C);ke.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1):ke.__webglFramebuffer===void 0?E.setupRenderTarget(C):ke.__hasExternalTextures&&E.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);let $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Pe=!0);let Xe=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?H=Xe[B][W]:H=Xe[B],Me=!0):ce.isWebGL2&&C.samples>0&&E.useMultisampledRTT(C)===!1?H=me.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?H=Xe[W]:H=Xe,b.copy(C.viewport),D.copy(C.scissor),O=C.scissorTest}else b.copy(se).multiplyScalar(Z).floor(),D.copy(ee).multiplyScalar(Z).floor(),O=te;if(Q.bindFramebuffer(P.FRAMEBUFFER,H)&&ce.drawBuffers&&Y&&Q.drawBuffers(C,H),Q.viewport(b),Q.scissor(D),Q.setScissorTest(O),Me){let ke=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,ke.__webglTexture,W)}else if(Pe){let ke=me.get(C.texture),$e=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.__webglTexture,W||0,$e)}L=-1},this.readRenderTargetPixels=function(C,B,W,Y,H,Me,Pe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ne=Ne[Pe]),Ne){Q.bindFramebuffer(P.FRAMEBUFFER,Ne);try{let ke=C.texture,$e=ke.format,Xe=ke.type;if($e!==Dn&&_e.convert($e)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ye=Xe===ei&&(V.has("EXT_color_buffer_half_float")||ce.isWebGL2&&V.has("EXT_color_buffer_float"));if(Xe!==mi&&_e.convert(Xe)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xe===fi&&(ce.isWebGL2||V.has("OES_texture_float")||V.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-Y&&W>=0&&W<=C.height-H&&P.readPixels(B,W,Y,H,_e.convert($e),_e.convert(Xe),Me)}finally{let ke=T!==null?me.get(T).__webglFramebuffer:null;Q.bindFramebuffer(P.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(C,B,W=0){let Y=Math.pow(2,-W),H=Math.floor(B.image.width*Y),Me=Math.floor(B.image.height*Y);E.setTexture2D(B,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,C.x,C.y,H,Me),Q.unbindTexture()},this.copyTextureToTexture=function(C,B,W,Y=0){let H=B.image.width,Me=B.image.height,Pe=_e.convert(W.format),Ne=_e.convert(W.type);E.setTexture2D(W,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment),B.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Y,C.x,C.y,H,Me,Pe,Ne,B.image.data):B.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Y,C.x,C.y,B.mipmaps[0].width,B.mipmaps[0].height,Pe,B.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,Y,C.x,C.y,Pe,Ne,B.image),Y===0&&W.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(C,B,W,Y,H=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Me=C.max.x-C.min.x+1,Pe=C.max.y-C.min.y+1,Ne=C.max.z-C.min.z+1,ke=_e.convert(Y.format),$e=_e.convert(Y.type),Xe;if(Y.isData3DTexture)E.setTexture3D(Y,0),Xe=P.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)E.setTexture2DArray(Y,0),Xe=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Y.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ye=P.getParameter(P.UNPACK_ROW_LENGTH),Rt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),fn=P.getParameter(P.UNPACK_SKIP_PIXELS),kt=P.getParameter(P.UNPACK_SKIP_ROWS),Vn=P.getParameter(P.UNPACK_SKIP_IMAGES),bt=W.isCompressedTexture?W.mipmaps[H]:W.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,C.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,C.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C.min.z),W.isDataTexture||W.isData3DTexture?P.texSubImage3D(Xe,H,B.x,B.y,B.z,Me,Pe,Ne,ke,$e,bt.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(Xe,H,B.x,B.y,B.z,Me,Pe,Ne,ke,bt.data)):P.texSubImage3D(Xe,H,B.x,B.y,B.z,Me,Pe,Ne,ke,$e,bt),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ye),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,fn),P.pixelStorei(P.UNPACK_SKIP_ROWS,kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vn),H===0&&Y.generateMipmaps&&P.generateMipmap(Xe),Q.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?E.setTextureCube(C,0):C.isData3DTexture?E.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?E.setTexture2DArray(C,0):E.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,Q.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===nc?"display-p3":"srgb",t.unpackColorSpace=at.workingColorSpace===la?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===St?Vi:Mu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Vi?St:ti}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Rl=class extends Mr{};Rl.prototype.isWebGL1Renderer=!0;var Yo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _i=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new I,br=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs,ar=new I,Ss=new I,ws=new I,Ts=new ae,lr=new ae,Du=new Ve,_o=new I,cr=new I,yo=new I,Qh=new ae,il=new ae,eu=new ae,$o=class extends Ut{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zo(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new br(i,3,0,!1)),bs.setAttribute("uv",new br(i,2,3,!1))}this.geometry=bs,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Du.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-ws.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Mo(_o.set(-.5,-.5,0),ws,o,Ss,s,r),Mo(cr.set(.5,-.5,0),ws,o,Ss,s,r),Mo(yo.set(.5,.5,0),ws,o,Ss,s,r),Qh.set(0,0),il.set(1,0),eu.set(1,1);let a=e.ray.intersectTriangle(_o,cr,yo,!1,ar);if(a===null&&(Mo(cr.set(-.5,.5,0),ws,o,Ss,s,r),il.set(0,1),a=e.ray.intersectTriangle(_o,yo,cr,!1,ar),a===null))return;let l=e.ray.origin.distanceTo(ar);l<e.near||l>e.far||t.push({distance:l,point:ar.clone(),uv:zi.getInterpolation(ar,_o,cr,yo,Qh,il,eu,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Mo(n,e,t,i,s,r){Ts.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(lr.x=r*Ts.x-s*Ts.y,lr.y=s*Ts.x+r*Ts.y):lr.copy(Ts),n.copy(e),n.x+=lr.x,n.y+=lr.y,n.applyMatrix4(Du)}var Hi=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new Ve,tu=new Ve,bo=[],nu=new ni,gx=new Ve,hr=new qe,ur=new vi,Wi=class extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),nu.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Es),ur.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(i),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),tu.multiplyMatrices(i,Es),hr.matrixWorld=tu,hr.raycast(e,bo);for(let o=0,a=bo.length;o<a;o++){let l=bo[o];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Pl=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},iu=new Ve,Il=new Go,So=new vi,wo=new I,yi=class extends Ut{constructor(e=new tt,t=new Pl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;iu.copy(s).invert(),Il.copy(e.ray).applyMatrix4(iu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let m=h.getX(g);wo.fromBufferAttribute(d,m),su(wo,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)wo.fromBufferAttribute(d,g),su(wo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function su(n,e,t,i,s,r,o){let a=Il.distanceSqToPoint(n);if(a<t){let l=new I;Il.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var si=class extends yn{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],u=i[s+1]-c,f=(o-c)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],o=[],a=new I,l=new Ve;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Mn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new ae,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends wr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rc(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,d){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+d)+(l-a)/d;u*=c,f*=c,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var To=new I,sl=new rc,rl=new rc,ol=new rc,Tr=class extends Mn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),h=To);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=To),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),sl.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,g,x,m),rl.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,g,x,m),ol.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),rl.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),ol.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return i.set(sl.calc(l),rl.calc(l),ol.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ru(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function xx(n,e){let t=1-n;return t*t*e}function vx(n,e){return 2*(1-n)*n*e}function _x(n,e){return n*n*e}function pr(n,e,t,i){return xx(n,e)+vx(n,t)+_x(n,i)}function yx(n,e){let t=1-n;return t*t*t*e}function Mx(n,e){let t=1-n;return 3*t*t*n*e}function bx(n,e){return 3*(1-n)*n*n*e}function Sx(n,e){return n*n*n*e}function mr(n,e,t,i,s){return yx(n,e)+Mx(n,t)+bx(n,i)+Sx(n,s)}var Jo=class extends Mn{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends Mn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y),mr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Mn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Mn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Mn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends Mn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y),pr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ru(a,l.x,h.x,c.x,d.x),ru(a,l.y,h.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Tr,CubicBezierCurve:Jo,CubicBezierCurve3:Dl,EllipseCurve:wr,LineCurve:Ko,LineCurve3:Ul,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Gs,SplineCurve:Vs}),Nl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Qo[s.type]().fromJSON(s))}return this}},Er=class extends Nl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ko(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new jo(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Jo(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let h=new wr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hs=class n extends tt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/t,d=new I,u=new ae,f=new I,g=new I,x=new I,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=t;_++){let v=i+_*c*s,M=Math.sin(v),A=Math.cos(v);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*M,d.y=e[w].y,d.z=e[w].x*A,o.push(d.x,d.y,d.z),u.x=_/t,u.y=w/(e.length-1),a.push(u.x,u.y);let T=l[3*w+0]*M,L=l[3*w+1],y=l[3*w+0]*A;h.push(T,L,y)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let M=v+_*e.length,A=M,w=M+e.length,T=M+e.length+1,L=M+1;r.push(A,w,L),r.push(T,L,w)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ea=class n extends Hs{constructor(e=1,t=1,i=4,s=8){let r=new Er;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Mi=class n extends tt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new I,c=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/e+1)/2,c.y=(o[u+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qe=class n extends tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function _(){let M=new I,A=new I,w=0,T=(t-e)/i;for(let L=0;L<=r;L++){let y=[],b=L/r,D=b*(t-e)+e;for(let O=0;O<=s;O++){let X=O/s,R=X*l+a,U=Math.sin(R),k=Math.cos(R);A.x=D*U,A.y=-b*i+m,A.z=D*k,d.push(A.x,A.y,A.z),M.set(U,T,k).normalize(),u.push(M.x,M.y,M.z),f.push(X,1-b),y.push(g++)}x.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){let b=x[y][L],D=x[y+1][L],O=x[y+1][L+1],X=x[y][L+1];c.push(b,D,X),c.push(D,O,X),w+=6}h.addGroup(p,w,0),p+=w}function v(M){let A=g,w=new ae,T=new I,L=0,y=M===!0?e:t,b=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*b,0),u.push(0,b,0),f.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let R=O/s*l+a,U=Math.cos(R),k=Math.sin(R);T.x=y*k,T.y=m*b,T.z=y*U,d.push(T.x,T.y,T.z),u.push(0,b,0),w.x=U*.5+.5,w.y=k*.5*b+.5,f.push(w.x,w.y),g++}for(let O=0;O<s;O++){let X=A+O,R=D+O;M===!0?c.push(R,R+1,X):c.push(R+1,R,X),L+=3}h.addGroup(p,L,M===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ta=class n extends Qe{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fl=class n extends tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new I,M=new I,A=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],M),f(t[w+2],A),l(v,M,A,_)}function l(_,v,M,A){let w=A+1,T=[];for(let L=0;L<=w;L++){T[L]=[];let y=_.clone().lerp(M,L/w),b=v.clone().lerp(M,L/w),D=w-L;for(let O=0;O<=D;O++)O===0&&L===w?T[L][O]=y:T[L][O]=y.clone().lerp(b,O/D)}for(let L=0;L<w;L++)for(let y=0;y<2*(w-L)-1;y++){let b=Math.floor(y/2);y%2===0?(u(T[L][b+1]),u(T[L+1][b]),u(T[L][b])):(u(T[L][b+1]),u(T[L+1][b+1]),u(T[L+1][b]))}}function h(_){let v=new I;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function c(){let _=new I;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=m(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;o.push(M,1-A)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],M=o[_+2],A=o[_+4],w=Math.max(v,M,A),T=Math.min(v,M,A);w>.9&&T<.1&&(v<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){let M=_*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){let _=new I,v=new I,M=new I,A=new I,w=new ae,T=new ae,L=new ae;for(let y=0,b=0;y<r.length;y+=9,b+=6){_.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),A.copy(_).add(v).add(M).divideScalar(3);let D=m(A);x(w,b+0,_,D),x(T,b+2,v,D),x(L,b+4,M,D)}}function x(_,v,M,A){A<0&&_.x===1&&(o[v]=_.x-1),M.x===0&&M.z===0&&(o[v]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var bi=class extends Er{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Er().fromJSON(s))}return this}},wx={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Uu(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,d,u,f;if(i&&(r=Rx(n,e,r,t)),n.length>80*t){a=h=n[0],l=c=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<a&&(a=d),u<l&&(l=u),d>h&&(h=d),u>c&&(c=u);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return Ar(r,o,t,a,l,f,0),o}};function Uu(n,e,t,i,s){let r,o;if(s===kx(n,e,t,i)>0)for(r=e;r<t;r+=i)o=ou(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=ou(r,n[r],n[r+1],o);return o&&ha(o,o.next)&&(Rr(o),o=o.next),o}function Xi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ha(t,t.next)||wt(t.prev,t,t.next)===0)){if(Rr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ar(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Ux(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?Ex(n,i,s,r):Tx(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(h.i/t|0),Rr(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=Ax(Xi(n),e,t),Ar(n,e,t,i,s,r,2)):o===2&&Cx(n,e,t,i,s,r):Ar(Xi(n),e,t,i,s,r,1);break}}}function Tx(n){let e=n.prev,t=n,i=n.next;if(wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,d=a<l?a<h?a:h:l<h?l:h,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>h?a:h:l>h?l:h,g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=u&&g.y>=d&&g.y<=f&&Rs(s,a,r,l,o,h,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ex(n,e,t,i){let s=n.prev,r=n,o=n.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,d=r.y,u=o.y,f=a<l?a<h?a:h:l<h?l:h,g=c<d?c<u?c:u:d<u?d:u,x=a>l?a>h?a:h:l>h?l:h,m=c>d?c>u?c:u:d>u?d:u,p=Ol(f,g,e,t,i),_=Ol(x,m,e,t,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=p&&M&&M.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Rs(a,c,l,d,h,u,v.x,v.y)&&wt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Rs(a,c,l,d,h,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Rs(a,c,l,d,h,u,v.x,v.y)&&wt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Rs(a,c,l,d,h,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ax(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ha(s,r)&&Nu(s,i,i.next,r)&&Cr(s,r)&&Cr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Rr(i),Rr(i.next),i=n=r),i=i.next}while(i!==n);return Xi(i)}function Cx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ox(o,a)){let l=Fu(o,a);o=Xi(o,o.next),l=Xi(l,l.next),Ar(o,e,t,i,s,r,0),Ar(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Rx(n,e,t,i){let s=[],r,o,a,l,h;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,h=Uu(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(Fx(h));for(s.sort(Px),r=0;r<s.length;r++)t=Ix(s[r],t);return t}function Px(n,e){return n.x-e.x}function Ix(n,e){let t=Lx(n,e);if(!t)return e;let i=Fu(t,n);return Xi(i,i.next),Xi(t,t.next)}function Lx(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Rs(o<h?r:i,o,l,h,o<h?i:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Cr(t,n)&&(d<c||d===c&&(t.x>s.x||t.x===s.x&&Dx(s,t)))&&(s=t,c=d)),t=t.next;while(t!==a);return s}function Dx(n,e){return wt(n.prev,n,e.prev)<0&&wt(e.next,n,n.next)<0}function Ux(n,e,t,i){let s=n;do s.z===0&&(s.z=Ol(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Nx(s)}function Nx(n){let e,t,i,s,r,o,a,l,h=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<h&&(a++,i=i.nextZ,!!i);e++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,h*=2}while(o>1);return n}function Ol(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Rs(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ox(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Bx(n,e)&&(Cr(n,e)&&Cr(e,n)&&zx(n,e)&&(wt(n.prev,n,e.prev)||wt(n,e.prev,e))||ha(n,e)&&wt(n.prev,n,n.next)>0&&wt(e.prev,e,e.next)>0)}function wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ha(n,e){return n.x===e.x&&n.y===e.y}function Nu(n,e,t,i){let s=Ao(wt(n,e,t)),r=Ao(wt(n,e,i)),o=Ao(wt(t,i,n)),a=Ao(wt(t,i,e));return!!(s!==r&&o!==a||s===0&&Eo(n,t,e)||r===0&&Eo(n,i,e)||o===0&&Eo(t,n,i)||a===0&&Eo(t,e,i))}function Eo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ao(n){return n>0?1:n<0?-1:0}function Bx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Cr(n,e){return wt(n.prev,n,n.next)<0?wt(n,e,n.next)>=0&&wt(n,n.prev,e)>=0:wt(n,e,n.prev)<0||wt(n,n.next,e)<0}function zx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Fu(n,e){let t=new Bl(n.i,n.x,n.y),i=new Bl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ou(n,e,t,i){let s=new Bl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kx(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var gr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];au(e),lu(i,e);let o=e.length;t.forEach(au);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,lu(i,t[l]);let a=wx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function au(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function lu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var qi=class n extends tt{constructor(e=new bi([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Gx,v,M=!1,A,w,T,L;p&&(v=p.getSpacedPoints(c),M=!0,u=!1,A=p.computeFrenetFrames(c,!1),w=new I,T=new I,L=new I),u||(m=0,f=0,g=0,x=0);let y=a.extractPoints(h),b=y.shape,D=y.holes;if(!gr.isClockWise(b)){b=b.reverse();for(let P=0,q=D.length;P<q;P++){let V=D[P];gr.isClockWise(V)&&(D[P]=V.reverse())}}let X=gr.triangulateShape(b,D),R=b;for(let P=0,q=D.length;P<q;P++){let V=D[P];b=b.concat(V)}function U(P,q,V){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(q,V)}let k=b.length,Z=X.length;function $(P,q,V){let ce,Q,Ae,me=P.x-q.x,E=P.y-q.y,S=V.x-P.x,z=V.y-P.y,le=me*me+E*E,re=me*z-E*S;if(Math.abs(re)>Number.EPSILON){let ne=Math.sqrt(le),Te=Math.sqrt(S*S+z*z),ue=q.x-E/ne,ye=q.y+me/ne,Ie=V.x-z/Te,We=V.y+S/Te,oe=((Ie-ue)*z-(We-ye)*S)/(me*z-E*S);ce=ue+me*oe-P.x,Q=ye+E*oe-P.y;let Re=ce*ce+Q*Q;if(Re<=2)return new ae(ce,Q);Ae=Math.sqrt(Re/2)}else{let ne=!1;me>Number.EPSILON?S>Number.EPSILON&&(ne=!0):me<-Number.EPSILON?S<-Number.EPSILON&&(ne=!0):Math.sign(E)===Math.sign(z)&&(ne=!0),ne?(ce=-E,Q=me,Ae=Math.sqrt(le)):(ce=me,Q=E,Ae=Math.sqrt(le/2))}return new ae(ce/Ae,Q/Ae)}let K=[];for(let P=0,q=R.length,V=q-1,ce=P+1;P<q;P++,V++,ce++)V===q&&(V=0),ce===q&&(ce=0),K[P]=$(R[P],R[V],R[ce]);let se=[],ee,te=K.concat();for(let P=0,q=D.length;P<q;P++){let V=D[P];ee=[];for(let ce=0,Q=V.length,Ae=Q-1,me=ce+1;ce<Q;ce++,Ae++,me++)Ae===Q&&(Ae=0),me===Q&&(me=0),ee[ce]=$(V[ce],V[Ae],V[me]);se.push(ee),te=te.concat(ee)}for(let P=0;P<m;P++){let q=P/m,V=f*Math.cos(q*Math.PI/2),ce=g*Math.sin(q*Math.PI/2)+x;for(let Q=0,Ae=R.length;Q<Ae;Q++){let me=U(R[Q],K[Q],ce);ve(me.x,me.y,-V)}for(let Q=0,Ae=D.length;Q<Ae;Q++){let me=D[Q];ee=se[Q];for(let E=0,S=me.length;E<S;E++){let z=U(me[E],ee[E],ce);ve(z.x,z.y,-V)}}}let G=g+x;for(let P=0;P<k;P++){let q=u?U(b[P],te[P],G):b[P];M?(T.copy(A.normals[0]).multiplyScalar(q.x),w.copy(A.binormals[0]).multiplyScalar(q.y),L.copy(v[0]).add(T).add(w),ve(L.x,L.y,L.z)):ve(q.x,q.y,0)}for(let P=1;P<=c;P++)for(let q=0;q<k;q++){let V=u?U(b[q],te[q],G):b[q];M?(T.copy(A.normals[P]).multiplyScalar(V.x),w.copy(A.binormals[P]).multiplyScalar(V.y),L.copy(v[P]).add(T).add(w),ve(L.x,L.y,L.z)):ve(V.x,V.y,d/c*P)}for(let P=m-1;P>=0;P--){let q=P/m,V=f*Math.cos(q*Math.PI/2),ce=g*Math.sin(q*Math.PI/2)+x;for(let Q=0,Ae=R.length;Q<Ae;Q++){let me=U(R[Q],K[Q],ce);ve(me.x,me.y,d+V)}for(let Q=0,Ae=D.length;Q<Ae;Q++){let me=D[Q];ee=se[Q];for(let E=0,S=me.length;E<S;E++){let z=U(me[E],ee[E],ce);M?ve(z.x,z.y+v[c-1].y,v[c-1].x+V):ve(z.x,z.y,d+V)}}}ie(),pe();function ie(){let P=s.length/3;if(u){let q=0,V=k*q;for(let ce=0;ce<Z;ce++){let Q=X[ce];Le(Q[2]+V,Q[1]+V,Q[0]+V)}q=c+m*2,V=k*q;for(let ce=0;ce<Z;ce++){let Q=X[ce];Le(Q[0]+V,Q[1]+V,Q[2]+V)}}else{for(let q=0;q<Z;q++){let V=X[q];Le(V[2],V[1],V[0])}for(let q=0;q<Z;q++){let V=X[q];Le(V[0]+k*c,V[1]+k*c,V[2]+k*c)}}i.addGroup(P,s.length/3-P,0)}function pe(){let P=s.length/3,q=0;we(R,q),q+=R.length;for(let V=0,ce=D.length;V<ce;V++){let Q=D[V];we(Q,q),q+=Q.length}i.addGroup(P,s.length/3-P,1)}function we(P,q){let V=P.length;for(;--V>=0;){let ce=V,Q=V-1;Q<0&&(Q=P.length-1);for(let Ae=0,me=c+m*2;Ae<me;Ae++){let E=k*Ae,S=k*(Ae+1),z=q+ce+E,le=q+Q+E,re=q+Q+S,ne=q+ce+S;Be(z,le,re,ne)}}}function ve(P,q,V){l.push(P),l.push(q),l.push(V)}function Le(P,q,V){F(P),F(q),F(V);let ce=s.length/3,Q=_.generateTopUV(i,s,ce-3,ce-2,ce-1);j(Q[0]),j(Q[1]),j(Q[2])}function Be(P,q,V,ce){F(P),F(q),F(ce),F(q),F(V),F(ce);let Q=s.length/3,Ae=_.generateSideWallUV(i,s,Q-6,Q-3,Q-2,Q-1);j(Ae[0]),j(Ae[1]),j(Ae[3]),j(Ae[1]),j(Ae[2]),j(Ae[3])}function F(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function j(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Vx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qo[s.type]().fromJSON(s)),new n(i,e.options)}},Gx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(h,c)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new ae(o,1-l),new ae(h,1-d),new ae(u,1-g),new ae(x,1-p)]:[new ae(a,1-l),new ae(c,1-d),new ae(f,1-g),new ae(m,1-p)]}};function Vx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ws=class n extends Fl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hn=class n extends tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],d=new I,u=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let w=A/t;d.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(w+M,1-v),_.push(h++)}c.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=c[p][_+1],M=c[p][_],A=c[p+1][_],w=c[p+1][_+1];(p!==0||o>0)&&f.push(v,M,w),(p!==i-1||l<Math.PI)&&f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pr=class n extends tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new I,d=new I,u=new I;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(g/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xs=class n extends tt{constructor(e=new Gs(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,h=new ae,c=new I,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),_(),p()}function m(v){c=e.getPointAt(v/t,c);let M=o.normals[v],A=o.binormals[v];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,L=Math.sin(T),y=-Math.cos(T);l.x=y*M.x+L*A.x,l.y=y*M.y+L*A.y,l.z=y*M.z+L*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let A=(s+1)*(v-1)+(M-1),w=(s+1)*v+(M-1),T=(s+1)*v+M,L=(s+1)*(v-1)+M;g.push(A,w,L),g.push(w,T,L)}}function _(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)h.x=v/t,h.y=M/s,f.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var st=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Co(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=e,a=2*t-i;break;case dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=e,l=2*i-t;break;case dh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let A=0;A!==a;++A)r[A]=p*o[c+A]+_*o[h+A]+v*o[l+A]+M*o[d+A];return r}},kl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),d=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[l+u]*c;return r}},Gl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Hx(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===La,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Io;var Yi=class extends Nn{};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Po;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Nn{};Vl.prototype.ValueTypeName="color";var Hl=class extends Nn{};Hl.prototype.ValueTypeName="number";var Wl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)kn.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ir=class extends Nn{InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.DefaultInterpolation=Io;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Nn{};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Po;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Nn{};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Wx=new ql,Yl=class{constructor(e){this.manager=e!==void 0?e:Wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},na=class extends Lr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},al=new Ve,cu=new I,hu=new I,ia=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zl=class extends ia{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Fo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sa=class extends Lr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $l=class extends ia{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ra=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var oc="\\[\\]\\.:\\/",Xx=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",qx="[^"+oc.replace("\\.","")+"]",Yx=/((?:WC+[\/:])*)/.source.replace("WC",ac),Zx=/(WCOD+)?/.source.replace("WCOD",qx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Kx=new RegExp("^"+Yx+Zx+$x+Jx+"$"),jx=["material","materials","bones","map"],Jl=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(e){let t=Kx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Jl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Ou(n,e,t,i){let s=e-n;if(Math.abs(s)>i*3||t>=.2)return e;let r=Math.min(Math.abs(s)*Math.exp(-t/.12),i*.75);return r<.5?e:e-Math.sign(s)*r}function Bu(n,e,t){let i=Math.max(0,Math.min(n,t));return i<=e?Math.round(610*i/Math.max(e,1)):610+Math.round(830*(i-e)/Math.max(1,t-e))}function zu(n){let e=Math.floor(n/60)%24,t=String(n%60).padStart(2,"0");return{label:(e%12||12)+":"+t+(e<12?" AM":" PM"),datetime:String(e).padStart(2,"0")+":"+t}}var Dr=new I;function bn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Dr.copy(e),Dr[i]=0,Dr.normalize();let h=.5*o/(o+a),c=1-Dr.angleTo(n)/l;return Math.sign(Dr[t])===1?c*h:a/(o+a)+h+h*(1-c)}var $i=class extends Un{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,h=new I(e,t,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=c.length/6,g=new I,x=.5/s;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(a.fromArray(c,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[m+0]=h.x*Math.sign(a.x)+l.x*r,c[m+1]=h.y*Math.sign(a.y)+l.y*r,c[m+2]=h.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=bn(g,l,"z","y",r,i),u[p+1]=1-bn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[p+0]=1-bn(g,l,"z","y",r,i),u[p+1]=1-bn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[p+0]=1-bn(g,l,"x","z",r,e),u[p+1]=bn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[p+0]=1-bn(g,l,"x","z",r,e),u[p+1]=1-bn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[p+0]=1-bn(g,l,"x","y",r,e),u[p+1]=1-bn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[p+0]=bn(g,l,"x","y",r,e),u[p+1]=1-bn(g,l,"y","x",r,t);break}}};function Ur(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new tt,h=0;for(let c=0;c<n.length;++c){let d=n[c],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+c);c+=n[u].attributes.position.count}l.setIndex(d)}for(let c in r){let d=ku(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in o){let d=o[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][u]);let g=ku(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function ku(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let o=new e(r),a=0;for(let h=0;h<n.length;++h)o.set(n[h].array,a),a+=n[h].array.length;let l=new Lt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var J=(n,e,t)=>new I(n,e,t),be=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Qx(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),i=t.createImageData(256,256),s=[];for(let o=0;o<150;o++)s.push([be(o,1)*256,be(o,2)*256,226+be(o,3)*13]);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=1e9,h=0;for(let u of s){let f=Math.abs(u[0]-a),g=Math.abs(u[1]-o);f=Math.min(f,256-f),g=Math.min(g,256-g);let x=f*f+g*g;x<l&&(l=x,h=u[2])}let c=(o*256+a)*4,d=(be(a,o)-.5)*12;i.data[c]=i.data[c+1]=i.data[c+2]=h+d,i.data[c+3]=255}t.putImageData(i,0,0);let r=new si(e);return r.wrapS=r.wrapT=xr,r.repeat.set(4,4),r.anisotropy=8,r}function Gu(){let n=Qx();return{red:new ri({color:11867146,roughness:.34,metalness:.08,clearcoat:1,clearcoatRoughness:.07}),steel:new st({color:14080989,roughness:.48,metalness:.8,roughnessMap:n,side:lt}),bar:new st({color:13225937,roughness:.36,metalness:.9}),dark:new st({color:2303786,roughness:.58,metalness:.25}),grille:new st({color:3356989,roughness:.5,metalness:.45}),black:new st({color:723981,roughness:.5,metalness:.1}),rubber:new st({color:1513498,roughness:.93,metalness:0}),rim:new st({color:14015196,roughness:.34,metalness:.72}),blue:new st({color:1525670,roughness:.45,metalness:.2}),amber:new st({color:16751135,emissive:16747026,emissiveIntensity:.7,roughness:.3}),lens:new ri({color:329484,roughness:.04,metalness:.2,clearcoat:1,clearcoatRoughness:.02}),lamp:new st({color:16777215,emissive:16773592,emissiveIntensity:0,roughness:.3}),green:new st({color:1053970,emissive:9429866,emissiveIntensity:1.4}),white:new ri({color:15330540,roughness:.3,clearcoat:.6}),crate:new st({color:3112271,roughness:.6}),crate2:new st({color:14197050,roughness:.65}),brush:new st({color:4161446,roughness:.9}),film:new st({color:16777215,transparent:!0,opacity:.16,roughness:.25,side:lt,depthWrite:!1}),produce:new st({color:13195052,roughness:.55}),carbon:new ri({color:1776928,roughness:.42,metalness:.35,clearcoat:.6,clearcoatRoughness:.2}),shell:new ri({color:15856368,roughness:.26,clearcoat:.9,clearcoatRoughness:.12}),tank:new ri({color:15987951,roughness:.5,clearcoat:.3,emissive:9278088,emissiveIntensity:.16}),blade:new st({color:1711135,roughness:.5,metalness:.2,side:lt,transparent:!0}),blur:new ut({transparent:!0,depthWrite:!1,side:lt,uniforms:{a:{value:.3},c:{value:new Ce(2106410)}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float a;uniform vec3 c;varying vec2 v;void main(){float r=length(v)*2.;gl_FragColor=vec4(c+smoothstep(.93,.98,r)*.35,a*(.45+.55*smoothstep(.1,.9,r))*smoothstep(1.,.985,r));}"}),tip:new st({color:14828314,roughness:.45}),ledR:new st({color:3145728,emissive:16722456,emissiveIntensity:3}),ledG:new st({color:12296,emissive:3538782,emissiveIntensity:2.4})}}var he=(n,e,t,i)=>{let s=new qe(n,e);return t&&s.position.copy(t),s.castShadow=s.receiveShadow=!0,i&&i.add(s),s},nt=(n,e,t,i=.012)=>new $i(n,e,t,3,Math.min(i,n/2.01,e/2.01,t/2.01));function Ot(n,e,t,i,s,r,o=.006){let a=e.clone().sub(n),l=he(nt(t,i,a.length(),o),s,n.clone().add(e).multiplyScalar(.5),r);return l.quaternion.setFromRotationMatrix(new Ve().lookAt(a,J(0,0,0),Math.abs(a.y)>a.length()*.99?J(0,0,1):J(0,1,0))),l}function Xt(n,e,t,i,s){let r=e.clone().sub(n),o=he(new Qe(t,t,r.length(),18),i,n.clone().add(e).multiplyScalar(.5),s);return o.quaternion.setFromUnitVectors(J(0,1,0),r.normalize()),o}function Nr(n,e,t,i){let s=n[1].clone().sub(n[0]).cross(n[3].clone().sub(n[0])).normalize().multiplyScalar(e),r=[],o=[],a=n.map(c=>c.clone().add(s)),l=(c,d,u,f)=>{for(let g of[c,d,u,c,u,f])r.push(g.x,g.y,g.z);o.push(0,0,1,0,1,1,0,0,1,1,0,1)};l(...n.slice().reverse()),l(...a);for(let c=0;c<4;c++){let d=(c+1)%4;l(n[c],n[d],a[d],a[c])}let h=new tt;return h.setAttribute("position",new Ee(r,3)),h.setAttribute("uv",new Ee(o,2)),h.computeVertexNormals(),he(h,t,null,i)}function lc(n,e,t,i,s){let r=new Ze,o=[],a=n*.57,l=e/2;[[a,-l*.72],[a+.012,-l*.9],[n*.78,-l],[n*.9,-l*.93],[n*.945,-l*.72],[n*.955,0],[n*.945,l*.72],[n*.9,l*.93],[n*.78,l],[a+.012,l*.9],[a,l*.72]].forEach(u=>o.push(new ae(u[0],u[1])));let h=new Hs(new Vs(o).getPoints(44),64);h.rotateZ(Math.PI/2),he(h,t.rubber,null,r);let c=[],d=15;for(let u=0;u<d;u++)for(let f of[-1,1]){let g=new $i(e*.62,n*.13,n*.105,1,.008),x=new Ve,m=(u+(f>0?.5:0))/d*Math.PI*2;x.makeRotationX(m).multiply(new Ve().makeTranslation(f*e*.235,n*.955,0)).multiply(new Ve().makeRotationY(f*.62)).multiply(new Ve().makeRotationZ(-f*.16)),g.applyMatrix4(x),c.push(g);let p=new $i(e*.1,n*.17,n*.1,1,.006);p.applyMatrix4(new Ve().makeRotationX(m+f*0+.085*1).multiply(new Ve().makeTranslation(f*e*.475,n*.88,0))),c.push(p)}he(Ur(c),t.rubber,null,r);for(let u of[-1,1]){let f=[[0,.25],[n*.13,.25],[n*.15,.34],[n*.3,.36],[n*.33,.3],[n*.42,.28],[n*.46,.5],[n*.55,.62],[n*.585,.8],[n*.6,.8]].map(p=>new ae(p[0],p[1]*e*.5)),g=new Hs(f,48);g.rotateZ(-Math.PI/2*u);let x=he(g,i,null,r);x.material=i,x.material.side=lt;for(let p=0;p<5;p++){let _=he(new Qe(n*.035,n*.035,.012,6),t.bar,J(u*e*.19,Math.cos(p*1.2566)*n*.225,Math.sin(p*1.2566)*n*.225),r);_.rotation.z=Math.PI/2}let m=he(new Qe(n*.1,n*.12,e*.12,24),t.bar,J(u*e*.17,0,0),r);m.rotation.z=Math.PI/2}return s.add(r),r}function Vu(n){let e=new Ze,t=[],i=.3,s=new bi,r=.385,o=(R,U)=>[R,U];s.moveTo(...o(1.085,.555)),s.lineTo(...o(.93,.66)),s.lineTo(...o(.44,.705)),s.lineTo(...o(-.865,.675)),s.lineTo(...o(-.885,.575)),s.lineTo(...o(-.8,.55)),s.absarc(-.633,.3,.352,2.1,.78,!0),s.lineTo(...o(-.33,.335)),s.lineTo(...o(.24,.335)),s.lineTo(...o(.3,.42)),s.absarc(.633,.3,.352,2.75,.62,!0),s.lineTo(...o(1.02,.37)),s.closePath();let a=new qi(s,{depth:r*2-.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.014,bevelSegments:4,curveSegments:28});a.translate(0,0,-r+.015),a.rotateY(-Math.PI/2),he(a,n.red,null,e);for(let R of[-1,1]){let U=he(nt(.012,.13,.44,.01),n.red,J(R*(r+.012),.485,-.02),e);U.material=n.red,he(nt(.008,.02,.1,.004),n.dark,J(R*(r+.019),.52,.1),e)}let l=new Ze;l.position.set(0,.452,1.066),l.rotation.x=.19,e.add(l),he(nt(.63,.235,.03,.014),n.grille,null,l);for(let R=0;R<6;R++)he(nt(.024,.125,.012,.01),n.black,J(-.235+R*.094,-.022,.0145),l);he(nt(.14,.024,.012,.011),n.black,J(0,.078,.014),l),he(nt(.11,.011,.01,.005),n.lamp,J(0,.078,.018),l);for(let R of[-1,1]){let U=he(nt(.075,.235,.05,.02),n.red,J(R*.345,0,-.016),l);U.rotation.y=R*.45;for(let k of[-.09,.09]){let Z=he(new Qe(.008,.008,.01,10),n.bar,J(R*.295,k,.016),l);Z.rotation.x=Math.PI/2}}he(nt(.5,.15,.62,.02),n.blue,J(0,.33,-.02),e),he(nt(.42,.12,1.5,.02),n.dark,J(0,.4,0),e);for(let R of[.633,-.633]){let U=he(new Qe(.035,.035,.72,16),n.dark,J(0,i,R),e);U.rotation.z=Math.PI/2;for(let k of[-1,1]){let Z=lc(i,.19,n,n.rim,e);Z.position.set(k*.395,i,R),t.push(Z)}}let h=new Ze;h.position.set(0,.735,.9),e.add(h),he(nt(.15,.1,.13,.014),n.dark,J(0,0,0),h),he(nt(.17,.014,.17,.006),n.dark,J(0,.055,.016),h),he(nt(.05,.04,.06,.01),n.dark,J(0,-.055,0),h);let c=he(new Pr(.031,.006,12,36),n.bar,J(0,0,.067),h),d=he(new hn(.029,28,18,0,6.3,0,1.25),n.lens,J(0,0,.052),h);d.rotation.x=Math.PI/2,he(new hn(.0045,10,8),n.green,J(.052,.03,.067),h);let u=[];for(let R of[-.285,.285]){let U=new Ze;U.position.set(R,.69,.865),e.add(U),he(new Qe(.043,.05,.03,24),n.black,J(0,.01,0),U),he(new Qe(.036,.038,.05,24),n.amber,J(0,.05,0),U),he(new Qe(.0375,.0375,.012,24),n.black,J(0,.05,0),U),he(new Qe(.03,.038,.032,24),n.black,J(0,.091,0),U),u.push(U)}let f=new Ze;f.position.set(0,.7,-.87),e.add(f);let g=0,x=.455,m=.4,p=1.31,_=1.325,v=0,M=-.235,A=.49,w=R=>J(R*m,g,p),T=R=>J(R*(m+.012),x,_),L=R=>J(R*(m+.012),A,M),y=R=>J(R*m,g,v),b=.006;Nr([w(-1),w(1),T(1),T(-1)],b,n.steel,f),Nr([y(1),y(-1),L(-1),L(1)],b,n.steel,f),Nr([w(1),y(1),L(1),T(1)],b,n.steel,f),Nr([y(-1),w(-1),T(-1),L(-1)],b,n.steel,f),Nr([y(-1),y(1),w(1),w(-1)],b,n.steel,f);let D=.034;for(let R of[-1,1]){Ot(w(R),T(R),D,D,n.bar,f),Ot(y(R),L(R),D,D,n.bar,f),Ot(T(R),L(R),D,D,n.bar,f),Ot(w(R),y(R),D*.9,D*.9,n.bar,f);let U=w(R).lerp(y(R),.47),k=T(R).lerp(L(R),.41);Ot(U,k,D*.9,D*.9,n.bar,f);for(let Z of[w(R),T(R),y(R),L(R)])for(let $ of[0,1]){let K=he(new Qe(.005,.005,.006,8),n.dark,Z.clone().add(J(R*.019,(Z.y>.2?-.03:.03)*(1+$),$?-.01:.01)),f);K.rotation.z=Math.PI/2}}Ot(T(-1),T(1),D,D,n.bar,f),Ot(L(-1),L(1),D,D,n.bar,f),Ot(w(-1),w(1),D*.9,D*.9,n.bar,f),Ot(y(-1),y(1),D*.9,D*.9,n.bar,f);let O=new Ze;O.position.set(0,.705,-.2),e.add(O),he(nt(.8,.03,1.34,.01),n.grille,null,O);for(let R=0;R<6;R++)he(nt(.74,.008,.02,.003),n.dark,J(0,.018,-.55+R*.22),O);Ot(J(0,.56,-.82),J(0,.56,-1.14),.07,.06,n.bar,e);let X=he(new hn(.045,20,14),n.dark,J(0,.56,-1.16),e);return{g:e,wheels:t,bed:f,deck:O,beacons:u,cam:h}}function Hu(n){let e={},t=i=>e[i]={g:new Ze,spin:[],arms:[]};{let i=t("weeder"),s=i.g,r=-2.34;Ot(J(0,.56,-1.16),J(0,.56,-1.75),.06,.055,n.bar,s),Ot(J(-.3,.5,-1.72),J(.3,.5,-1.72),.06,.06,n.bar,s);for(let h of[-1,1])Ot(J(h*.3,.5,-1.7),J(h*.3,.46,-2.2),.05,.05,n.dark,s);he(nt(.46,.2,.9,.03),n.dark,J(0,.5,-2.16),s);for(let h of[-1,1]){let c=new bi;c.moveTo(-.32,0),c.lineTo(-.32,.2),c.quadraticCurveTo(-.3,.3,-.16,.33),c.lineTo(.26,.36),c.quadraticCurveTo(.4,.35,.42,.2),c.lineTo(.42,0),c.closePath();let d=new qi(c,{depth:.2,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:5,curveSegments:14});d.rotateY(-Math.PI/2);let u=he(d,n.red,J(h*.245+.1,.56,-2.2),s)}he(nt(.2,.5,.62,.03),n.dark,J(0,.78,-2.2),s),he(nt(.16,.46,.2,.016),n.grille,J(0,1.04,-2.42),s),he(nt(.18,.15,.18,.012),n.dark,J(0,1.28,-2.42),s);let o=he(new hn(.034,20,14),n.lens,J(0,1.28,-2.505),s);he(new hn(.007,8,8),n.green,J(.05,1.32,-2.512),s);for(let h of[-1,1]){let c=lc(.3,.17,n,n.dark,s);c.position.set(h*.5,.3,r),i.spin.push(c)}let a=new bi;a.moveTo(-.3,0),a.lineTo(-.22,.28),a.lineTo(.22,.24),a.lineTo(.26,0),a.closePath();let l=new qi(a,{depth:.86,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3});l.rotateY(Math.PI/2),he(l,n.grille,J(-.43,.42,-2.86),s),he(new Qe(.022,.022,.05,16),n.amber,J(.3,.73,-2.8),s);for(let h of[-1,1]){Xt(J(h*.42,.46,-2.62),J(h*.7,.44,-2.9),.026,n.dark,s),Xt(J(h*.7,.44,-2.88),J(h*.7,.44,-3.5),.026,n.dark,s),Xt(J(h*.7,.46,-3.46),J(h*.7,.2,-3.52),.018,n.dark,s);let c=new Ze,d=he(new Pr(.105,.04,14,36),n.rubber,null,c);d.rotation.y=Math.PI/2;let u=he(new Qe(.07,.07,.04,20),n.bar,null,c);u.rotation.z=Math.PI/2,c.position.set(h*.7,.145,-3.52),s.add(c),i.spin.push(c)}Xt(J(-.72,.44,-3.1),J(.72,.44,-3.1),.024,n.dark,s),Xt(J(-.72,.44,-3.4),J(.72,.44,-3.4),.02,n.dark,s);for(let h=0;h<7;h++){let c=-.54+h*.18;Ot(J(c,.45,-3.1),J(c,.2,-3.16),.03,.02,n.red,s);let d=he(new ta(.03,.1,4),n.bar,J(c,.13,-3.17),s);d.rotation.x=Math.PI}}{let i=t("bed");i.fruit=[];let s=new hn(.06,18,14);for(let r=0;r<90;r++){let o=he(s,r%5?n.produce:n.crate,J((be(r,1)-.5)*.66,.05+be(r,2)*.36+.02,.12+be(r,3)*1.1));o.scale.setScalar(.85+be(r,4)*.5),i.fruit.push(o)}}{let i=t("arms"),s=i.g,r=(o,a,l)=>{let h=new Ze;h.position.set(o,.72,a),s.add(h),he(new Qe(.1,.12,.08,32),n.dark,J(0,.04,0),h);let c=new Ze;c.position.y=.08,h.add(c),he(new Qe(.075,.085,.13,32),n.white,J(0,.065,0),c);let d=(m,p,_,v)=>{let M=new Ze;M.position.y=p,m.add(M);let A=he(new Qe(v*1.35,v*1.35,v*3,28),n.dark,null,M);return A.rotation.z=Math.PI/2,he(new ea(v,_-v,8,24),n.white,J(0,_/2,0),M),M},u=d(c,.17,.5,.05),f=d(u,.5,.44,.04),g=new Ze;g.position.y=.44,f.add(g);let x=he(new Qe(.05,.05,.11,24),n.dark,null,g);x.rotation.z=Math.PI/2,he(new Qe(.03,.034,.1,20),n.red,J(0,.08,0),g);for(let m of[-1,1])Ot(J(m*.028,.12,0),J(m*.04,.19,0),.014,.02,n.dark,g),Ot(J(m*.04,.19,0),J(m*.016,.25,0),.012,.018,n.bar,g);i.arms.push({j0:c,j1:u,j2:f,j3:g,side:l})};r(.16,.18,1),r(-.16,-.52,-1),he(nt(.26,.3,.2,.03),n.dark,J(0,.88,-.14),s)}{let i=t("load"),s=i.g;for(let r=0;r<3;r++)for(let o=0;o<3;o++){if(r===2&&o===2)continue;let a=new Ze;a.position.set((be(r,o)-.5)*.03,.72+r*.29+.14,.2-o*.42),s.add(a);let l=(r+o)%2?n.crate:n.crate2;he(nt(.66,.26,.39,.02),l,null,a);for(let h of[-1,1])he(nt(.68,.03,.41,.01),l,J(0,h*.115,0),a),he(nt(.2,.045,.012,.01),n.black,J(0,.03,h*.196),a);for(let h of[-1,1])he(nt(.012,.045,.14,.01),n.black,J(h*.332,.03,0),a)}}{let i=t("clean"),s=i.g;Ot(J(0,.56,-1.16),J(0,.5,-1.7),.06,.055,n.bar,s),he(nt(1.02,.46,.78,.07),n.red,J(0,.62,-2.06),s),he(nt(1.06,.16,.84,.04),n.dark,J(0,.33,-2.06),s),he(nt(.5,.02,.34,.01),n.dark,J(0,.86,-2.02),s),he(new Qe(.05,.06,.05,20),n.amber,J(.36,.88,-1.8),s);for(let l of[-1,1]){let h=lc(.2,.12,n,n.rim,s);h.position.set(l*.48,.2,-1.86),i.spin.push(h)}let r=[];for(let l=0;l<420;l++){let h=new Un(.008,.13,.008);h.applyMatrix4(new Ve().makeRotationX(l*2.399).multiply(new Ve().makeTranslation((l/420-.5)*1.2,.12,0))),r.push(h)}let o=new Ze;he(Ur(r),n.brush,null,o);let a=he(new Qe(.075,.075,1.22,24),n.dark,null,o);a.rotation.z=Math.PI/2,o.position.set(0,.19,-2.66),s.add(o),i.brush=o;for(let l of[-1,1])Ot(J(l*.56,.4,-2.3),J(l*.63,.2,-2.66),.04,.06,n.dark,s);he(nt(1.24,.03,.34,.012),n.red,J(0,.37,-2.64),s)}return e}function Wu(n){let e=new Ze,t=[],i=[],s=[],r=[],o=.76,a=(c,d,u)=>{let f=new Ze;return e.add(f),t.push({o:f,v:J(c,d,u)}),f},l=(c,d,u=.02)=>{let f=new bi;for(let x=0;x<12;x++){let m=Math.floor(x/2)*Math.PI/3+(x%2?.3:-.3)+Math.PI/6+Math.PI/6,p=Math.cos(m)*c,_=Math.sin(m)*c;x?f.lineTo(p,_):f.moveTo(p,_)}f.closePath();let g=new qi(f,{depth:d,bevelEnabled:!0,bevelThickness:u,bevelSize:u,bevelSegments:4});return g.rotateX(-Math.PI/2),g};{let c=a(0,0,0);he(l(.23,.05,.008),n.dark,J(0,-.03,0),c),he(l(.2,.012,.004),n.carbon,J(0,-.06,0),c),he(nt(.17,.07,.1,.014),n.black,J(0,-.055,.2),c);for(let d of[-.04,.04])he(new hn(.013,14,10),n.green,J(d,-.05,.251),c)}{let c=a(0,.42,0),d=.2,u=.235,f=.12,g=(A,w)=>f*Math.pow(Math.max(0,1-Math.pow(Math.abs(A/d),2.7)-Math.pow(Math.abs(w/u),2.7)),.52),x=72,m=22,p=[],_=[];for(let A=0;A<=m;A++)for(let w=0;w<=x;w++){let T=w/x*Math.PI*2,L=Math.cos(T),y=Math.sin(T),b=Math.sin(A/m*Math.PI/2),D=b/Math.pow(Math.pow(Math.abs(L),2.7)+Math.pow(Math.abs(y),2.7),1/2.7),O=L*D*d,X=y*D*u;if(p.push(O,A===m?-.012:g(O*.9995,X*.9995),X),A<m&&w<x){let R=A*(x+1)+w;_.push(R,R+1,R+x+1,R+1,R+x+2,R+x+1)}}let v=new tt;v.setAttribute("position",new Ee(p,3)),v.setIndex(_),v.computeVertexNormals();let M=he(v,n.shell,J(0,.035,0),c);M.material.side=lt;for(let[A,w]of[[-.034,-.012],[.012,.034]]){let T=[],L=[];for(let D=0;D<=40;D++){let O=(D/40*2-1)*u*.93;for(let X of[A,w])T.push(X,g(X,O)+.0016,O);if(D<40){let X=D*2;L.push(X,X+2,X+1,X+1,X+2,X+3)}}let b=new tt;b.setAttribute("position",new Ee(T,3)),b.setIndex(L),b.computeVertexNormals(),he(b,n.red,J(0,.035,0),c)}Xt(J(-.15,.02,-.15),J(-.15,.2,-.15),.007,n.black,c),he(new Qe(.036,.042,.02,28),n.shell,J(-.15,.205,-.15),c)}for(let c=0;c<6;c++){let d=c*Math.PI/3+Math.PI/6,u=Math.cos(d),f=Math.sin(d),g=(w,T)=>J(u*w,T,f*w),x=a(u*.34,.02,f*.34);Xt(g(.2,0),g(o,0),.0165,n.carbon,x),Xt(g(.2,0),g(.3,0),.027,n.black,x),Xt(g(.34,0),g(.4,0),.026,n.black,x),Xt(g(.355,0),g(.365,0),.0275,n.red,x),Xt(g(o-.09,0),g(o+.01,0),.024,n.black,x);let m=new Ze;m.position.copy(g(o,0)),x.add(m),he(new Qe(.044,.04,.05,28),n.black,J(0,.005,0),m),he(new Qe(.0455,.0455,.008,28),n.red,J(0,.036,0),m),he(new Qe(.043,.0445,.026,28),n.dark,J(0,.053,0),m),he(new Qe(.0455,.0455,.005,28),n.red,J(0,.0685,0),m);let p=f>.3||Math.abs(f)<.1&&0,_=p?n.ledR:n.ledG,v=he(nt(.022,.018,.012,.004),_,J(u*.047,.004,f*.047),m);v.rotation.y=-d+Math.PI/2,s.push({m,front:p});let M=new Ze;M.position.set(0,.088,0),m.add(M),he(new Qe(.018,.018,.02,16),n.black,null,M);for(let w of[0,Math.PI]){let T=new Wt(.335,.05,14,2),L=T.attributes.position;for(let b=0;b<L.count;b++){let D=L.getX(b)/.335+.5,O=L.getY(b)*(.5+1.1*Math.sin(Math.PI*Math.min(.94,.12+D*.8))),X=.42-D*.3;L.setXYZ(b,.012+D*.325,O*Math.sin(X)*1.2+D*D*.012,O*Math.cos(X))}T.computeVertexNormals();let y=he(T,n.blade,null,M);y.rotation.y=w}let A=new qe(new Mi(.335,48),n.blur);A.rotation.x=-Math.PI/2,A.position.set(0,.09,0),m.add(A),i.push({o:M,d:c%2?1:-1}),Math.abs(f)>.3&&(Xt(g(o,-.02),g(o,-.215),.0085,n.black,x),he(new Qe(.015,.015,.03,14),n.black,g(o,-.2),x),he(new Qe(.018,.012,.036,14),n.tip,g(o,-.236),x),r.push(g(o,-.26)))}{let c=a(0,-.1,0);for(let d of[-1,1]){for(let u of[-.11,.11])Xt(J(d*.15,-.05,u),J(d*.29,-.5,u*1.5),.0125,n.black,c),Xt(J(d*.19,-.165,u*1.14),J(d*.2,-.2,u*1.17),.019,n.dark,c);Xt(J(d*.295,-.505,-.33),J(d*.295,-.505,.33),.0135,n.carbon,c);for(let u of[-1,1])Xt(J(d*.295,-.505,u*.2),J(d*.295,-.505,u*.37),.021,n.rubber,c)}}{let c=a(0,-.52,0),d=new $i(.33,.2,.44,6,.05),u=d.attributes.position;for(let f=0;f<u.count;f++){let g=u.getY(f),x=(g+.1)/.2,m=u.getZ(f);u.setX(f,u.getX(f)*(.74+x*.3)*(1-.05*Math.max(0,Math.sin(m*30)))),u.setZ(f,m*(.86+x*.14))}d.computeVertexNormals(),he(d,n.tank,J(0,-.25,0),c),he(new Qe(.06,.06,.03,32),n.black,J(0,-.142,-.12),c);for(let f of[-.02,.1])he(nt(.345,.204,.02,.03),n.black,J(0,-.249,f),c);he(nt(.1,.07,.07,.012),n.dark,J(0,-.36,.05),c)}{let c=a(0,.18,-.5);he(nt(.16,.1,.2,.014),n.dark,J(0,-.105,-.03),c),he(nt(.164,.02,.204,.006),n.red,J(0,-.085,-.03),c),Xt(J(.03,-.08,-.13),J(.05,-.05,-.17),.006,n.red,c)}{let c=a(0,-.12,.5);Xt(J(-.09,-.3,.28),J(.09,-.3,.28),.045,n.black,c),Ot(J(0,-.2,.2),J(0,-.29,.27),.04,.03,n.dark,c),he(nt(.07,.05,.05,.01),n.dark,J(0,-.2,.235),c);let d=he(new hn(.018,20,14),n.lens,J(0,-.2,.257),c)}return{g:e,parts:t,props:i,leds:s,nozzles:r,setEx:c=>{for(let d of t)d.o.position.copy(d.v).multiplyScalar(c)}}}var Si=1.22,Sn=58.56,dt={uT:{value:0},uTravel:{value:0},uKeep:{value:1},uScan:{value:0},uEye:{value:new I(0,.75,1.1)},uFloor:{value:0},uSee:{value:0},uRow:{value:0},uWeed:{value:0},uLow:{value:0},uWash:{value:new I(0,0,0)},uGrow:{value:1},uBack:{value:0}},Xu=`uniform float uT,uTravel,uKeep,uScan,uFloor,uSee,uRow,uWeed,uLow,uGrow,uBack;uniform vec3 uEye,uWash;
#define ROW ${Si}
#define LEN ${Sn}

float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float ridge(vec2 p){return (cos(6.2832*(p.x-ROW*.5)/ROW)*.055+(ns(p*3.1)-.5)*.05+(ns(p*9.)-.5)*.022)*(1.-uFloor);}
`,ev=(n,e="1.")=>`#include <fog_fragment>
 if(uScan>.001){float sd=distance(vW,uEye);float m=smoothstep(uScan,uScan-.25,sd)*uSee;vec3 vc=${n};vc*=exp(-sd*.032);gl_FragColor.rgb=mix(gl_FragColor.rgb,vc,m);float bd=exp(-abs(sd-uScan)*3.2)*step(uScan,44.)*uSee;gl_FragColor.rgb+=bd*vec3(.42,.75,.38);
 float pu=fract(uT*.16)*26.;gl_FragColor.rgb+=m*exp(-abs(sd-pu)*2.6)*vec3(.10,.22,.10)*smoothstep(26.,16.,pu);}`;function Fr(n,e,t,i){return n.onBeforeCompile=s=>{Object.assign(s.uniforms,dt),s.vertexShader=Xu+`varying vec3 vW;varying vec4 vA;
`+(e.head||"")+s.vertexShader;for(let r in e)r!=="head"&&(s.vertexShader=s.vertexShader.replace(`#include <${r}>`,e[r]));e.project_vertex||(s.vertexShader=s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>

#ifdef USE_INSTANCING
vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vW=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
`)),s.fragmentShader=Xu+`varying vec3 vW;varying vec4 vA;
`+s.fragmentShader;for(let r in t)s.fragmentShader=s.fragmentShader.replace(`#include <${r}>`,t[r]);i&&(s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",ev(i)))},n.customProgramCacheKey=()=>JSON.stringify([e,t,i]),n}function qu(n,e,t,i,s){let r=[],o=[],a=[],l=[],h=0,c=4;for(let u=0;u<n;u++){let f=u*2.399+be(u,s)*.6,g=e*(.62+be(u,s+1)*.5),x=i*(.35+be(u,s+2)*.9)*(u<3?.35:1),m=Math.cos(f),p=Math.sin(f),_=(be(u,s+3)-.5)*.5;for(let v=0;v<=c;v++){let M=v/c,A=x*g*(M*.35+M*M*.95),w=g*(M*1.18-M*M*(.28+x*.55)),T=t*Math.sin(Math.PI*Math.min(.96,.16+M*.84))*(M>.98?.05:1)*(1-M*.35),L=Math.cos(f+Math.PI/2+_*M),y=Math.sin(f+Math.PI/2+_*M);for(let b of[-1,0,1])r.push(m*A+L*T*b,w-(b?0:T*.42),p*A+y*T*b),o.push(-m*.5+L*b*.55,.8,-p*.5+y*b*.55),a.push(M,u/n);if(v<c){let b=h+v*3;l.push(b,b+1,b+3,b+1,b+4,b+3,b+1,b+2,b+4,b+2,b+5,b+4)}}h+=(c+1)*3}let d=new tt;return d.setAttribute("position",new Ee(r,3)),d.setAttribute("normal",new Ee(o,3)),d.setAttribute("aH",new Ee(a,2)),d.setIndex(l),d}function tv(){let n=[],e=[],t=[],i=[],s=0;for(let o=0;o<13;o++){let a=o*2.399,l=.035+o*.0085,h=.12-o*.006,c=.062,d=Math.cos(a),u=Math.sin(a),f=(g,x,m)=>{n.push(d*(l+g*c*1.5)-u*x*c,h+m,u*(l+g*c*1.5)+d*x*c),e.push(d*.25,.95,u*.25),t.push(.75,o/13)};f(-.5,0,-.02),f(0,-.55,.012),f(0,.55,.012),f(.45,-.42,.006),f(.45,.42,.006),f(.9,0,-.02),i.push(s,s+2,s+1,s+1,s+2,s+4,s+1,s+4,s+3,s+3,s+4,s+5),s+=6}let r=new tt;return r.setAttribute("position",new Ee(n,3)),r.setAttribute("normal",new Ee(e,3)),r.setAttribute("aH",new Ee(t,2)),r.setIndex(i),r}function cc(n,e,t,i){let s=new ra;s.index=n.index;for(let c in n.attributes)s.setAttribute(c,n.attributes[c]);s.setAttribute("iP",new Hi(new Float32Array(e),4)),s.instanceCount=e.length/4;let r=`float iz=mod(iP.y-uTravel+LEN*.5,LEN)-LEN*.5;float id=h1(iP.xz*7.3);vec2 xz=vec2(iP.x,iz);float ew=ns(xz*.7)*2.2-1.1;float lim=LEN*.5*uKeep;float alive=uKeep>.995?1.:smoothstep(lim+.5+ew*.4,lim-.5+ew*.4,max(abs(iP.x),abs(iz)));
   float path=uLow*(1.-smoothstep(.0,.5,abs(iP.x)));alive*=(1.-uFloor)*(1.-path)*smoothstep(.75,1.7,distance(cameraPosition,vec3(xz.x,.15,xz.y)));float sc=iP.w*alive*uGrow;float cr=cos(iP.z),sr=sin(iP.z);mat3 R=mat3(cr,0.,sr,0.,1.,0.,-sr,0.,cr);`,o="vec3 transformed=R*position*sc;float sw=sin(uT*1.7+iP.x*.9+iz*.5)+.6*sin(uT*3.1+iP.x*2.+iz*1.3);transformed.x+=sw*.035*aH.x*aH.x*sc;transformed.z+=sw*.02*aH.x*aH.x*sc;vec2 dw=xz-uWash.xy;float wl=length(dw)+.001;float wf=uWash.z*exp(-wl*wl*.42)*aH.x*aH.x*sc*(.8+.35*sin(uT*17.+wl*9.+iP.x*5.));transformed.xz+=dw/wl*wf*.26;transformed.y-=wf*.13;transformed+=vec3(iP.x,ridge(vec2(iP.x,iz+uTravel))-.005,iz);vA=vec4(aH,id,alive);",a=`attribute vec4 iP;attribute vec2 aH;
`,l=Fr(new st({color:16777215,roughness:.62,side:lt}),{head:a,beginnormal_vertex:r+"vec3 objectNormal=normalize(R*normal);",begin_vertex:o},{color_fragment:t?`#include <color_fragment>
diffuseColor.rgb=mix(vec3(.05,.14,.035),vec3(.14,.30,.08),vA.y);`:`#include <color_fragment>
vec3 ca=mix(vec3(.035,.075,.018),vec3(.135,.30,.05),vA.x);ca=mix(ca,vec3(.34,.42,.11),smoothstep(.7,1.,vA.x)*.5);ca*=.78+vA.z*.5;diffuseColor.rgb=ca;`,emissivemap_fragment:`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*.16*vA.x+vec3(.36,.42,.045)*uBack*vA.x*vA.x*(.5+.7*vA.z);`},t?"mix(vec3(.10,.26,.14),vec3(1.,.66,.16),uWeed)*(.75+.35*vA.y)":"mix(vec3(.06,.24,.13),vec3(.74,1.,.62),max(vA.x,0.)*sqrt(max(vA.x,0.)))*(.8+.5*vA.z)*mix(1.,.5,uWeed)"),h=new qe(s,l);return h.frustumCulled=!1,h.receiveShadow=!0,h.castShadow=i,h.customDepthMaterial=Fr(new yr({depthPacking:tc,side:lt}),{head:a,begin_vertex:r+o},{},null),h}function Yu(n){let e=new Ze,t=[],i=[],s=[],r=n?.6:.46,o=Math.floor(Sn/Si);for(let x=0;x<o;x++)for(let m=0;m<Sn;m+=r){let p=x*1e3+m*10,_=(x-o/2+.5)*Si;(be(p,5)<.5?t:i).push(_+(be(p,1)-.5)*.09,m+(be(p,2)-.5)*.14,be(p,3)*6.28,.8+be(p,4)*.5)}for(let x=0;x<(n?260:520);x++){let m=Math.floor(be(x,61)*o);s.push((m-o/2)*Si+(be(x,62)-.5)*.62+(Math.abs(m-o/2)<.5?.34:0),be(x,63)*Sn,be(x,64)*6.28,.9+be(x,65)*.8)}e.add(cc(qu(n?7:11,.37,.0105,1.05,3),t,!1,!n),cc(qu(n?7:10,.33,.0112,1.3,40),i,!1,!n),cc(tv(),s,!0,!n));let a=new Wt(64,64,320,n?60:80);a.rotateX(-Math.PI/2);let l=`vec2 q=vec2(vW.x,vW.z+uTravel);float n=ns(q*2.2)*.5+ns(q*7.)*.3+ns(q*23.)*.35+ns(q*61.)*.28;vec3 so=mix(vec3(.052,.031,.019),vec3(.185,.118,.074),n*.78);float ry=cos(6.2832*(vW.x-ROW*.5)/ROW);so*=.84+.2*ry;
   float tr=smoothstep(.12,.06,abs(abs(vW.x)-.395))*step(vW.z,.2)*(1.-uFloor);float tc=step(.5,fract(q.y*7.+abs(abs(vW.x)-.395)*9.));so*=1.-tr*(.24+.22*tc);
   float ed=max(abs(vW.x),abs(vW.z));float lim=LEN*.5*uKeep;so=mix(so,so*vec3(1.18,1.1,1.02)+.012,step(lim,ed));
   vec3 fl=vec3(.30,.31,.31)*(.93+.1*ns(q*1.3)+.05*ns(q*40.));vec2 jt=abs(fract(vW.xz/2.6+.5)-.5)*2.6;fl*=1.-.4*smoothstep(.014,.006,min(jt.x,jt.y));float st=smoothstep(.06,.05,abs(abs(vW.x)-1.25));fl=mix(fl,vec3(.78,.52,.06),st*.85);float dc=length(vW-cameraPosition);float rm=abs(fract(vW.x/ROW)-.5)*ROW;float gk=smoothstep(.34,.1,rm)*(.75+.5*ns(q*2.6))*smoothstep(11.,34.,dc)*step(ed,lim+(ns(q*.7)*2.2-1.1)*.4);so=mix(so,vec3(.075,.165,.028)*(.8+.5*ns(q*.35)),clamp(gk,0.,1.)*.92);so=mix(so,fl,uFloor);`,h=new qe(a,Fr(new st({roughness:.96}),{beginnormal_vertex:"vec2 q0=vec2(position.x,position.z+uTravel);float e0=.05;float hh=ridge(q0);vec3 objectNormal=normalize(vec3(hh-ridge(q0+vec2(e0,0.)),e0,hh-ridge(q0+vec2(0.,e0))));",begin_vertex:"vec3 transformed=position;transformed.y+=hh;vA=vec4(hh,0.,0.,0.);"},{color_fragment:`#include <color_fragment>
${l}
diffuseColor.rgb=so;`,roughnessmap_fragment:"float roughnessFactor=mix(.97,.42,uFloor);",normal_fragment_maps:"{vec2 q=vec2(vW.x,vW.z+uTravel)*26.;float a=ns(q)+.6*ns(q*2.3);float b=ns(q+vec2(.35,0.))+.6*ns((q+vec2(.35,0.))*2.3);float c=ns(q+vec2(0.,.35))+.6*ns((q+vec2(0.,.35))*2.3);normal=normalize(normal+(viewMatrix*vec4(a-b,0.,a-c,0.)).xyz*(1.-uFloor)*.75*exp(-length(vW-cameraPosition)*.06));}"},"(vec3(.010,.024,.018)+vec3(.05,.13,.075)*smoothstep(.05,.0,abs(fract(vW.x/ROW)-.5)*ROW*.5-.0)*.0+vec3(.07,.17,.10)*smoothstep(.97,1.,cos(6.2832*(vW.z+uTravel)/.61))*.55+vec3(.09,.2,.12)*smoothstep(.965,1.,cos(6.2832*vW.x/(ROW*.5)))*.6+vec3(.5,.95,.5)*uRow*smoothstep(.034,.018,abs(abs(vW.x)-ROW*.5))*step(1.2,vW.z)*.9+vec3(.16,.34,.18)*uRow*step(abs(vW.x),ROW*.5)*step(1.2,vW.z)*.4)"));h.receiveShadow=!0,e.add(h);let c=new qe(new Mi(520,64),Fr(new st({roughness:1}),{},{color_fragment:`#include <color_fragment>
 vec2 c=vW.xz+vec2(0.,uTravel)*0.+vec2(ns(vW.zx*.011)*26.,ns(vW.xz*.013)*22.);float ba=(h1(floor(c/vec2(210.,170.)))-.5)*.5;c=mat2(cos(ba),-sin(ba),sin(ba),cos(ba))*c;vec2 bs=vec2(54.,40.);vec2 bi=floor(c/bs);float k0=h1(bi+3.1);bool fl=k0>.5;vec2 ff=fract(c/bs);float n=floor(2.+h1(bi+9.7)*4.99);float ac=fl?ff.x:ff.y,al=fl?ff.y:ff.x;float si=floor(ac*n);float k=h1(bi*7.3+si*1.7+.3);float fa=fract(ac*n);
 vec3 fc=k<.2?vec3(.145,.088,.05):k<.36?vec3(.205,.135,.078):k<.56?vec3(.055,.115,.03):k<.72?vec3(.085,.16,.035):k<.84?vec3(.15,.185,.05):k<.93?vec3(.235,.19,.075):vec3(.04,.082,.03);
 float dc=length(vW-cameraPosition),row=sin((fl?c.x:c.y)*(1.6+k*1.5))*exp(-dc*.0052);fc*=.84+.16*row+(ns(c*.16)-.5)*.34+(ns(c*.7)-.5)*.2;float wA=fl?bs.x/n:bs.y/n,bd=min(min(fa,1.-fa)*wA,min(al,1.-al)*(fl?bs.y:bs.x));fc=mix(vec3(.15,.12,.07)*(.8+.4*ns(c*.5)),fc,smoothstep(.35,1.25,bd));
 float tr=smoothstep(.66,.72,ns(c*.62+40.))*smoothstep(3.2,.8,bd)*step(.42,ns(c*.045+9.));fc=mix(fc,vec3(.026,.062,.02)*(.7+.7*ns(c*1.9)),tr);float cs=smoothstep(.42,.66,ns(vW.xz*.0075+uT*.012));fc*=mix(1.06,.62,cs*smoothstep(12.,60.,cameraPosition.y));diffuseColor.rgb=mix(fc,vec3(.30,.31,.31),uFloor);`},"vec3(.010,.024,.018)"));c.rotation.x=-Math.PI/2,c.position.y=-.12,c.receiveShadow=!1,e.add(c);let d=[];for(let x=0;x<4;x++){let m=[],p=x===3;for(let v=0;v<46;v++){let M=be(v,x)*6.28,A=be(v,x+6),w=p?1.6+A*4.6:2+A*2.6,T=p?.75*Math.sin(Math.PI*Math.min(1,.2+A*.8)):1.9*Math.sin(Math.PI*(.18+A*.74)),L=Math.sqrt(be(v,x+9))*T,y=.34+be(v,x+4)*.42,b=new Ws(y,0),D=b.attributes.position;for(let O=0;O<D.count;O++){let X=1+(be(Math.round(D.getX(O)*90)+v,Math.round(D.getY(O)*90)+Math.round(D.getZ(O)*90))-.5)*.9;D.setXYZ(O,D.getX(O)*X,D.getY(O)*X*.8,D.getZ(O)*X)}b.computeVertexNormals(),b.translate(Math.cos(M)*L,w,Math.sin(M)*L),m.push(b.index?b.toNonIndexed():b)}let _=new Qe(.07,.15,2.6,6).toNonIndexed();_.translate(0,1.2,0),m.push(_),d.push(Ur(m.map(v=>(v.deleteAttribute("uv"),v))))}let u=Fr(new st({color:2569498,roughness:1}),{begin_vertex:"vec3 transformed=position*vec3(1.,1.-uFloor,1.);"},{},"vec3(.05,.12,.08)"),f=new Ze;e.add(f);{let x=u.onBeforeCompile;u.onBeforeCompile=m=>{x(m),m.fragmentShader=m.fragmentShader.replace("#include <fog_fragment>","{float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff*.9);}")}}d.forEach((x,m)=>{let p=n?34:48,_=new Wi(x,u,p),v=new Ve,M=new Fs,A=new kn;for(let w=0;w<p;w++){let T=be(w,m+70)*6.28,L=74+be(w,m+80)**1.25*190,y=.75+be(w,m+90)*.75,b=Math.cos(T)*L,D=Math.sin(T)*L;Math.abs(b)<9&&(b+=14*Math.sign(b||1)),M.set(0,be(w,m)*6,0),v.compose(new I(b,-.1,D),A.setFromEuler(M),new I(y,y*(.85+be(w,m+5)*.4),y)),_.setMatrixAt(w,v)}_.frustumCulled=!1,f.add(_)});let g=[];return[[430,41,.9,0],[330,27,1.7,1],[215,8.5,5,2],[150,4.4,26,3]].forEach(([x,m,p,_])=>{let v=_>1?900:360,M=[],A=[],w=[],T=(b,D)=>{let O=Math.floor(b),X=b-O,R=X*X*(3-2*X),U=k=>(k%D+D)%D;return be(U(O),_+51)*(1-R)+be(U(O+1),_+51)*R};for(let b=0;b<=v;b++){let D=b/v*Math.PI*2,O=Math.round(p*12),X=b/v*O,R=T(X,O)*.62+T(X*2,O*2)*.26+T(X*5,O*5)*.12;R=_<2?Math.min(.62,Math.max(0,(R-.3)*2.1))*1.5+T(X*9,O*9)*.05:.35+R*.65+(_===3?(T(X*7,O*7)-.5)*.4:0);for(let U of[0,1])M.push(Math.sin(D)*x,U?R*m:-4,Math.cos(D)*x),A.push(U?R:0);if(b<v){let U=b*2;w.push(U,U+2,U+1,U+1,U+2,U+3)}}let L=new tt;L.setAttribute("position",new Ee(M,3)),L.setAttribute("y",new Ee(A,1)),L.setIndex(w);let y=new qe(L,new ut({side:lt,depthWrite:!1,uniforms:{c:{value:new Ce},f:{value:new Ce}},vertexShader:"attribute float y;varying float v;void main(){v=y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c,f;varying float v;void main(){gl_FragColor=vec4(mix(f,c,smoothstep(0.,.55,v)),1.);}"}));y.renderOrder=-9+_,y.frustumCulled=!1,y.k=_,g.push(y),e.add(y)}),{g:e,trees:f,soil:h,hills:g}}var Zu="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",$u="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}";function Ju(){let n={top:{value:new Ce},mid:{value:new Ce},ho:{value:new Ce},hy:{value:.5},sun:{value:new I(0,0,0)},asp:{value:1},t:{value:0},cl:{value:0},st:{value:0},w:{value:new Ce},inv:{value:new Ve},cw:{value:new Ve}},e=new qe(new Wt(2,2),new ut({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:n,vertexShader:Zu,fragmentShader:`varying vec2 v;uniform vec3 top,mid,ho,sun,w;uniform float hy,asp,t,cl,st;uniform mat4 inv,cw;${$u}
  void main(){float y=1.-v.y,d=hy-y;vec3 c=d<0.?ho:d<.34?mix(ho,mid,smoothstep(0.,.34,d)):mix(mid,top,smoothstep(.34,.98,d));vec4 q=inv*vec4(v*2.-1.,1.,1.);vec3 r=normalize((cw*vec4(q.xyz/q.w,0.)).xyz);
   vec2 sd=(vec2(v.x,y)-sun.xy)*vec2(asp,1.);float sl=length(sd);
   if(cl>0.&&r.y>.004){vec2 p=r.xz/(r.y+.11);float warp=fb(p*.55+3.);float n=fb(vec2(p.x*.5+warp*1.5,p.y*1.9)+vec2(t*.006,0.))*.72+fb(vec2(p.x*1.7,p.y*5.2)+warp*2.)*.34;float a=smoothstep(.5,.86,n)*smoothstep(.004,.09,r.y)*smoothstep(.95,.35,r.y)*cl;float lit=exp(-sl*2.1)*step(.001,sun.z);float edge=smoothstep(.5,.62,n)-smoothstep(.62,.9,n);vec3 k=mix(mix(c*.86,mid,.35),w,.28+.62*lit+.2*edge);c=mix(c,k,a*.78);}
   if(st>0.&&r.y>0.){vec2 g=vec2(atan(r.x,r.z)*120.,r.y*150.);vec2 i=floor(g),f=fract(g)-.5;float k=h2(i);vec2 o=(vec2(h2(i+7.),h2(i+13.))-.5)*.7;float s=smoothstep(.11,.0,length(f-o))*step(.86,k);c+=s*st*smoothstep(0.,.25,r.y)*(.35+.65*h2(i+3.))*(.8+.2*sin(t*2.+k*90.))*vec3(.85,.9,1.);}
   if(sun.z>0.){float R=.058;float disc=smoothstep(R,R*.93,sl);c=mix(c,vec3(2.3,2.15,1.8),disc*sun.z);c+=w*sun.z*(.3*exp(-max(0.,sl-R)*15.)+.15*exp(-sl*4.))*(1.-disc);}
   c+=(h2(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-100,e.u=n,e}function Ku(n,e){let t=(O=0,X=!1)=>new gn(4,4,{type:ei,samples:O,depthBuffer:X,minFilter:cn,magFilter:cn}),i=t(e?2:4,!0);i.depthTexture=new ks(4,4,Bn),i.texture.colorSpace=St,i.isXRRenderTarget=!0;let s=t(),r=t(),o=t(),a=t(),l=t(),h=t(),c=t(),d=t(),u=new Bs(-1,1,1,-1,0,1),f=new _i,g=new qe(new Wt(2,2));g.frustumCulled=!1,f.add(g);let x=(O,X)=>new ut({depthTest:!1,depthWrite:!1,toneMapped:!1,blending:zn,uniforms:O,vertexShader:Zu,fragmentShader:`varying vec2 v;
`+X}),m=()=>({value:null}),p="float dist(float z){z=z*2.-1.;return 2.*.04*3200./(3200.04-z*3199.96);}",_=x({a:m(),z:m(),px:{value:new ae},th:{value:.74}},"uniform sampler2D a,z;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);float s=0.;for(int i=0;i<4;i++){vec2 o=(vec2(float(i/2),mod(float(i),2.))-.5)*2.*px;vec3 k=clamp(texture2D(a,v+o).rgb,vec3(0.),vec3(2.5));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float l=max(k.r,max(k.g,k.b));c+=k*smoothstep(th,th+.3,l);float far=step(.99999,texture2D(z,v+o).r);s+=far*smoothstep(.5,1.02,dot(k,vec3(.4,.45,.15)));}gl_FragColor=vec4(c*.25,s*.25);}"),v=x({a:m(),d:{value:new ae}},"uniform sampler2D a;uniform vec2 d;void main(){vec4 c=texture2D(a,v)*.1964;c+=(texture2D(a,v+d*1.411)+texture2D(a,v-d*1.411))*.2969;c+=(texture2D(a,v+d*3.294)+texture2D(a,v-d*3.294))*.0945;c+=(texture2D(a,v+d*5.176)+texture2D(a,v-d*5.176))*.0104;gl_FragColor=c;}"),M=x({a:m(),s:{value:new ae},asp:{value:1}},"uniform sampler2D a;uniform vec2 s;uniform float asp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(s-v)/34.*.94,p=v+d*h(gl_FragCoord.xy);float k=0.,w=1.;for(int i=0;i<34;i++){k+=texture2D(a,p).a*w;w*=.966;p+=d;}float l=length((v-s)*vec2(asp,1.));gl_FragColor=vec4(vec3(k/25.*exp(-l*1.5)),1.);}"),A=x({a:m(),z:m(),f:{value:1.6}},`uniform sampler2D a,z;uniform float f;${p}void main(){float d=dist(texture2D(z,v).r),c=smoothstep(f,f*.35,d);vec3 k=clamp(texture2D(a,v).rgb,0.,4.);if(!(k.r+k.g+k.b>=0.))k=vec3(0.);gl_FragColor=vec4(k,1.)*(.02+c*.98);}`),w=x({a:m(),d:{value:new ae}},"uniform sampler2D a;uniform vec2 d;void main(){vec4 c=vec4(0.);for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),t=float(i)*2.39996;c+=texture2D(a,v+vec2(cos(t),sin(t))*r*d);}gl_FragColor=c/22.;}"),T=x({a:m(),b:m(),e:m(),r:m(),n:m(),t:{value:0},bl:{value:1},ry:{value:0},rc:{value:new Ce},dof:{value:1},vg:{value:1},gr:{value:1},bk:{value:0},asp:{value:1}},`uniform sampler2D a,b,e,r,n;uniform float t,bl,ry,dof,vg,gr,bk,asp;uniform vec3 rc;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec3 c=texture2D(a,v).rgb;vec4 q=texture2D(n,v);float k=smoothstep(.06,.62,q.a)*dof;c=mix(c,q.rgb/max(q.a,.001),k);
   vec3 g=texture2D(b,v).rgb*.5+texture2D(e,v).rgb*.85;g*=mix(vec3(1.),vec3(1.,.8,.62),gr);c+=g*bl*max(vec3(0.),1.-c*.55);c+=rc*texture2D(r,v).r*ry*max(vec3(0.),1.-c*.6);c=max(c,0.);float hm=max(c.r,max(c.g,c.b));if(hm>.72){float n=.72+.28*(1.-exp(-(hm-.72)/.28));c=mix(c*n/hm,vec3(n),smoothstep(.95,2.4,hm)*.8);}c=mix(c,c*vec3(1.03,.975,.95),gr);c=clamp(c,0.,1.);
   float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.22*gr);c=mix(c,mix(vec3(l),c,1.12),gr);c+=gr*(vec3(-.008,.002,.014)*(1.-smoothstep(0.,.4,l))+vec3(.014,.004,-.012)*smoothstep(.5,1.,l));
   vec2 p=(v-.5)*vec2(mix(1.,asp,.35),1.);c*=1.-vg*smoothstep(.32,1.02,length(p)*1.15)*.62;c+=(h(v*917.+fract(t)*61.)-.5)*.026*(1.-l*.5);c*=1.-bk;gl_FragColor=vec4(c,texture2D(a,v).a);}`),L=(O,X)=>{g.material=O,n.setRenderTarget(X),n.render(f,u)},y=4,b=4,D={main:i,u:T.uniforms,near:A.uniforms.f,th:_.uniforms.th,sun:new I(.5,.5,0),size(O,X){y=O,b=X,i.setSize(O,X);let R=(U,k)=>U.setSize(Math.max(2,Math.round(O/k)),Math.max(2,Math.round(X/k)));[s,r,l,h].forEach(U=>R(U,4)),[o,a].forEach(U=>R(U,12)),[c,d].forEach(U=>R(U,3))},render(O,X){let R=n.autoClear;n.setRenderTarget(i),n.clear(),n.render(O,X);let U=_.uniforms;U.a.value=i.texture,U.z.value=i.depthTexture,U.px.value.set(1/y,1/b),L(_,s);let k=($,K,se,ee)=>{v.uniforms.a.value=$.texture,v.uniforms.d.value.set(se/$.width,ee/$.height),L(v,K)};D.sun.z>.01&&(M.uniforms.a.value=s.texture,M.uniforms.s.value.set(D.sun.x,1-D.sun.y),M.uniforms.asp.value=y/b,L(M,l),k(l,h,1,0),k(h,l,0,1)),k(s,r,1,0),k(r,s,0,1),k(s,o,1.2,0),k(o,a,0,1.2),D.lite||(k(a,o,2.2,0),k(o,a,0,2.2),k(a,o,3.6,0),k(o,a,0,3.6));let Z=T.uniforms;if(Z.dof.value>.01){A.uniforms.a.value=i.texture,A.uniforms.z.value=i.depthTexture,L(A,c);let $=.021;w.uniforms.a.value=c.texture,w.uniforms.d.value.set($*b/y,$),L(w,d),w.uniforms.a.value=d.texture,w.uniforms.d.value.set($*.42*b/y,$*.42),L(w,c)}Z.a.value=i.texture,Z.b.value=s.texture,Z.e.value=a.texture,Z.r.value=l.texture,Z.n.value=c.texture,Z.ry.value=D.sun.z,Z.asp.value=y/b,L(T,null),n.autoClear=R}};return D}function ju(n){let t=new Float32Array(375e3),i=new Float32Array(125e3),s=new Float32Array(125e3),r=new Ze,o=[[0,0,26]],a=7,l=()=>(a=a*16807%2147483647,a/2147483647),h=()=>Math.sqrt(-2*Math.log(1-l()*.9999))*Math.cos(6.2832*l());for(let _=0;_<1250;_++){let v=l()*6.2832,M=Math.pow(l(),.62)*1500+24;o.push([Math.cos(v)*M,Math.sin(v)*M,5+Math.pow(l(),3)*34])}let c=o.map((_,v)=>{let M=0,A=1e9;for(let w=0;w<o.length;w++)if(w!==v){let T=(o[w][0]-_[0])**2+(o[w][1]-_[1])**2;T<A&&(w<v||l()<.4)&&(A=T,M=w)}return M});for(let _=0;_<125e3;_++){let v,M,A=l();if(_===0)v=M=0;else if(A<.6){let w=o[Math.floor(Math.pow(l(),1.25)*o.length)];v=w[0]+h()*w[2],M=w[1]+h()*w[2]*.8}else if(A<.84){let w=Math.floor(l()*o.length),T=o[w],L=o[c[w]],y=l(),b=Math.sin(y*3.14)*(w%7-3)*4;v=T[0]+(L[0]-T[0])*y+b+h()*1.1,M=T[1]+(L[1]-T[1])*y-b*.6+h()*1.1}else{let w=l()*6.2832,T=Math.pow(l(),.6)*1550;v=Math.cos(w)*T,M=Math.sin(w)*T}t[_*3]=v,t[_*3+1]=_?.5+l()*1.6:.22,t[_*3+2]=M,i[_]=_?Math.hypot(v,M)*(.72+l()*.56)+2:0,s[_]=l()}let d=[...i.keys()].sort((_,v)=>i[_]-i[v]),u=new Float32Array(125e3);d.forEach((_,v)=>{u[_]=v});let f={n:{value:1},t:{value:0},px:{value:1},a:{value:1}},g=new tt;g.setAttribute("position",new Lt(t,3)),g.setAttribute("o",new Lt(u,1)),g.setAttribute("s",new Lt(s,1)),g.setIndex(d),r.showFarmers=_=>{g.setDrawRange(0,_),f.n.value=_};let x=new yi(g,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Qn,uniforms:f,vertexShader:"attribute float o,s;uniform float n,t,px;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float on=step(o,n-.5),fresh=on*exp(-max(0.,n-o)/(n*.1+.6));float d=-m.z;gl_Position=projectionMatrix*m;float z=px*(1.15+s*s*2.1)*560./d;float k=clamp(z/1.5,.0,1.);gl_PointSize=min(max(z,1.7)*(1.+fresh*1.6),px*26.);float f=exp(-d*.0005);c=mix(vec3(1.,.56,.2),vec3(1.,.83,.56),s)*(s>.965?vec3(.72,.95,1.25):vec3(1.))*on*mix(.5,1.,k)*(.72+.28*sin(t*(1.+s*2.6)+s*80.))*(1.+fresh*2.2)*f*2.1;}",fragmentShader:"uniform float a;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*(smoothstep(.5,.12,d)*.55+smoothstep(.24,.0,d)*.75),0.);}"}));x.frustumCulled=!1,x.renderOrder=3,r.add(x);let m={hz:{value:new Ce},n:{value:1}},p=new qe(new Mi(3e3,96),new ut({uniforms:m,vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 hz;uniform float n;${$u}void main(){vec2 p=w.xz;float a=.35*sin(floor(p.x/190.)*3.+floor(p.y/150.)*5.);mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 q=m*p;vec2 ce=vec2(34.,21.),i=floor(q/ce),f=fract(q/ce);float k=h2(i),dd=distance(w,cameraPosition);float ln=smoothstep(.06,.0,min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y)))*exp(-dd*.004);vec3 c=mix(vec3(.010,.014,.026),vec3(.020,.028,.040),k*.8+vn(p*.4)*.4);c=mix(c,vec3(.032,.040,.056),ln*.55);float r=length(p);c+=vec3(1.,.55,.2)*(.17*exp(-r*r*.16)+.05*exp(-r*.4));float far=1.-exp(-dd*dd*.0000011);c=mix(c,hz,far);gl_FragColor=vec4(c,1.);}`}));p.rotation.x=-Math.PI/2,p.renderOrder=-5,r.add(p),r.u=f,r.gu=m,r.N=125e3;{let v=[],M=[];for(let T=0;T<250;T++){let L=l()*6.2832,y=Math.pow(l(),.55)*620+12;v.push(Math.cos(L)*y,5+l()*9,Math.sin(L)*y),M.push(l(),l())}let A=new tt;A.setAttribute("position",new Ee(v,3)),A.setAttribute("q",new Ee(M,2));let w=new yi(A,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Qn,uniforms:f,vertexShader:"attribute vec2 q;uniform float t,n,px;varying vec3 c;void main(){vec3 p=position;float a=q.x*6.28;p.xz+=vec2(cos(a),sin(a))*(abs(fract(t*.03*(.6+q.y)+q.y)-.5)*2.-.5)*46.;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(900./-m.z+1.6),px*9.);c=(fract(q.y*7.)<.5?vec3(1.,.2,.14):vec3(.3,1.,.5))*(.35+1.3*pow(max(0.,sin(t*3.+q.x*40.)),6.))*smoothstep(0.,1.,log(n)/11.-length(position.xz)/760.)*exp(m.z*.0012);}",fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c*smoothstep(.5,.05,length(gl_PointCoord-.5)),0.);}"}));w.frustumCulled=!1,w.renderOrder=4,r.add(w)}return r}function Qu(){let n=new Ze;n.position.x=2.5;let e=new Ze,t=new st({color:14606292,roughness:.8,transparent:!0}),i=new st({color:2645792,roughness:.9,side:lt,transparent:!0}),s=new st({color:13970456,roughness:.46,transparent:!0}),r=new tn({color:14197801,transparent:!0,depthWrite:!1}),o=new tn({color:7235678,transparent:!0,depthWrite:!1}),a=(u,f,g,x,m)=>{let p=new I().subVectors(g,f),_=new qe(new Qe(x,x,p.length(),6),m);_.position.copy(f).addScaledVector(p,.5),_.quaternion.setFromUnitVectors(new I(0,1,0),p.normalize()),u.add(_)};for(let u of[-3,-4.1]){a(n,new I(-7,1.38,u),new I(7,1.38,u),.045,t);for(let f=-6.8;f<=6.8;f+=.68)a(n,new I(f,.13,u),new I(f,1.38,u),.012,t)}for(let u of[-5,-2.5,0]){let f=[];for(let g=0;g<=16;g++){let x=-7+14*g/16;f.push(new I(x,1.2+3.5*Math.sqrt(Math.max(0,1-(x/7)**2)),u))}n.add(new qe(new Xs(new Tr(f),32,.025,5),t))}let l=new Wi(new Ws(.13,0),i,780),h=new Wi(new hn(.045,6,5),s,190),c=new Ve;for(let u=0;u<l.count;u++){let f=(u%78-39)*.18,g=Math.floor(u/78),x=-3-g%2*1.1+Math.sin(u*17.3)*.12,m=1.58+Math.floor(g/2)*.135+Math.sin(u*13.1)*.08;c.makeScale(.65+u%3*.18,.35,1.1).setPosition(f,m,x),l.setMatrixAt(u,c)}for(let u=0;u<h.count;u++){let f=(u%38-19)*.36+Math.sin(u*9.7)*.06,g=-3-Math.floor(u/38)%2*1.1,x=1.28+Math.floor(u/76)*.18+Math.sin(u*4.1)*.07;c.makeTranslation(f,x,g),h.setMatrixAt(u,c)}n.add(l,h);for(let u=-18;u<=18;u+=4){let f=Math.abs(u)===2?r:o;a(e,new I(u,.035,-30),new I(u,.035,30),f===r?.018:.007,f)}for(let u=-30;u<=30;u+=5)a(e,new I(-25,.036,u),new I(25,.036,u),.008,o);let d=(u,f,g)=>{u.visible=g>.005;for(let x of f)x.opacity=g};return{house:n,yard:e,update(u,f){d(n,[t,i,s],u),d(e,[r,o],f)}}}var Or=class n extends qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Ht;let i=this,s=t.color!==void 0?new Ce(t.color):new Ce(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||n.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,c=new In,d=new I,u=new I,f=new I,g=new Ve,x=new I(0,0,-1),m=new Pt,p=new I,_=new I,v=new Pt,M=new Ve,A=this.camera,w=new gn(r,o,{samples:h,type:ei}),T=new ut({name:l.name!==void 0?l.name:"unspecified",uniforms:ic.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=M,this.material=T,this.onBeforeRender=function(L,y,b){if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),p.subVectors(u,f),p.dot(d)>0)return;p.reflect(d).negate(),p.add(u),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),_.subVectors(u,x),_.reflect(d).negate(),_.add(u),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(d),A.lookAt(_),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(A.projectionMatrix),M.multiply(A.matrixWorldInverse),M.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(d,u),c.applyMatrix4(A.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let D=A.projectionMatrix;v.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],v.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],v.z=-1,v.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(v)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,i.visible=!1;let O=L.getRenderTarget(),X=L.xr.enabled,R=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(y,A),L.xr.enabled=X,L.shadowMap.autoUpdate=R,L.setRenderTarget(O);let U=b.viewport;U!==void 0&&L.state.viewport(U),i.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};Or.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ed(){He.tonemapping_pars_fragment=He.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  if( toneMappingExposure < 10. ) return ACESFilmicToneMapping( color );
  color *= toneMappingExposure - 10.; float x = min( color.r, min( color.g, color.b ) ), o = x < .08 ? x - 6.25 * x * x : .04; color -= o; float p = max( color.r, max( color.g, color.b ) ); if( p < .76 ) return color;
  float d = .24, n = 1. - d * d / ( p + d - .76 ); color *= n / p; float g = 1. - 1. / ( .15 * ( p - n ) + 1. ); return mix( color, vec3( n ), g ); }`)}function hc(n,e){let t=new _i,i=e==="dark",s=new qe(new Un(20,12,20),new tn({side:en}));s.position.y=5,s.material.color.setScalar(i?.012:.62),t.add(s);let r=(l,h,c,d,u=[0,1,0])=>{let f=new qe(new Wt(l,h),new tn({side:lt}));f.material.color.setScalar(d),f.position.set(...c),f.lookAt(...u),t.add(f)};if(i)r(1.2,11,[0,8.6,0],5),r(1.1,11,[-4.4,7.4,0],3.4),r(1.1,11,[4.4,7.4,0],3.4),r(1,6.5,[-8.5,3.2,-4],15),r(1,6.5,[8.5,3.2,-4],15),r(9,.7,[0,4.6,9],2.6),r(5,2,[0,5,-9],3);else{r(7,9,[0,10.5,0],2.1),r(3,7,[-9,4,2],2.6),r(3,7,[9,4,2],2.6),r(1.4,8,[-9.2,4,-3],.02),r(1.4,8,[9.2,4,-3],.02),r(14,.9,[0,1.6,9.4],.03);let l=new qe(new Wt(20,20),new tn);l.material.color.setScalar(.5),l.rotation.x=-Math.PI/2,l.position.y=-.98,t.add(l)}let o=new zs(n),a=o.fromScene(t,i?.012:.02).texture;return o.dispose(),a}function td(n){let e=new Or(new Wt(30,30),{textureWidth:n?512:1024,textureHeight:n?512:1024,clipBias:.002,multisample:0,shader:{name:"PolishedFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},k:{value:1}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float k;varying vec4 u;varying vec3 w;void main(){vec2 q=u.xy/u.w;vec3 c=vec3(0.);float n=0.;for(int i=0;i<16;i++){float a=float(i)*2.399,r=sqrt(float(i)/16.)*.0075;vec4 t=texture2D(tDiffuse,q+vec2(cos(a)*r,sin(a)*r*1.6));c+=min(t.rgb,vec3(4.));n+=1.;}c/=n;float d=length(w.xz);gl_FragColor=vec4(c*.2*k*smoothstep(6.5,.6,d),0.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.a=0.;}`}});return e.rotation.x=-Math.PI/2,Object.assign(e.material,{transparent:!0,depthWrite:!1,blending:jl,blendSrc:oa,blendDst:oa,blendEquation:$n}),e}function ua(n,e,t,i,s){let r=document.createElement("canvas"),o=512;r.width=r.height=o;let a=r.getContext("2d");if(a.filter=`blur(${t}px)`,a.fillStyle="#000",s(a,o),!("filter"in a)||a.filter==="none"){a.clearRect(0,0,o,o);let h=a.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);h.addColorStop(0,"rgba(0,0,0,.6)"),h.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=h,a.fillRect(0,0,o,o)}let l=new qe(new Wt(n,e),new tn({map:new si(r),transparent:!0,depthWrite:!1,opacity:i,fog:!1,toneMapped:!1}));return l.rotation.x=-Math.PI/2,l.a=i,l}var xt=n=>document.querySelector(n),tr=n=>[...document.querySelectorAll(n)],Xr=document.documentElement,pc=matchMedia("(prefers-reduced-motion: reduce)"),$t=pc.matches,Ai=(n,e=0,t=1)=>n<e?e:n>t?t:n,rt=(n,e,t)=>n+(e-n)*t,Fe=(n,e,t)=>Ai((n-e)/(t-e)),Tt=n=>n*n*(3-2*n),nv=n=>n*n*n*(n*(n*6-15)+10),iv=n=>1-(1-n)**3,_a=n=>[n>>16&255,n>>8&255,n&255],Yt=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),da=n=>`rgb(${n.map(Math.round).join(",")})`,Ji=(n,e,t,i,s)=>Fe(n,e,t)*(1-Fe(n,i,s)),Bt=1,et=1,dn=!1,qt=scrollY,nn={},fa=[[0,197900,725542,2568266,.18,10335462,1.15,34,292,.2,1.1],[4.5,263697,1317165,3749454,.24,11058402,1.4,15,188,.24,1.08],[5.2,461336,1777720,11821887,.9,16751196,2.2,6,196,.3,1],[6.3,2503516,11563130,16758888,1,16756838,3,9,196,.36,1],[8,3367311,8365245,15127476,.4,16769208,3.3,30,232,.6,1.02],[12,3107485,7973318,13031126,.1,16774110,3.5,56,300,.72,1],[16,3827343,10334388,15519904,.4,16768168,3.6,34,318,.72,1.05],[18.4,2830162,10576234,16030300,1,16750672,2.4,10,300,.34,.98],[20.2,197900,725542,2568266,.2,10335462,1.15,34,292,.2,1.1]],sv=n=>{let e=0;for(;e<fa.length-2&&n>fa[e+1][0];)e++;let t=fa[e],i=fa[e+1],s=Ai((n-t[0])/(i[0]-t[0]));return t.map((r,o)=>[1,2,3,5].includes(o)?Yt(_a(r),_a(i[o]),s):rt(r,i[o],s))},nd=[0,0,0];var rv=16119287;var md=[{id:"top",st:"field",a:0,b:0,k:[[0,[0,.65,5.4],[0,.68,0],32,{h:5.67,fog:.021,go:.45,oy:-.15,wide:1.5,my:-.08,grow:1.4}],[.55,[0,1.1,6.3],[0,.62,0],34,{h:6.1,fog:.019,go:.5,oy:-.08,wide:1.5,grow:1.4}],[1,[1.5,12,15],[0,.2,0],38,{h:6.7,fog:.008,go:.2,wide:1.5}]]},{id:"reach",st:"night",a:0,b:0,k:[[0,[1.2,1.7,8.6],[0,1.35,0],34,{h:20.2,oy:-.16,d:[0,1.5,0,.35,.04],wide:1.5,my:-.04}],[.1,[.6,1.8,8.4],[0,1.35,0],34,{h:20.2,oy:-.16,d:[0,1.6,0,.2,.04],wide:1.5,my:-.04}],[.8,[0,92,235],[0,0,-190],42,{h:20.2,oy:-.215,d:[0,8,2,0,.04],wide:1.45,my:-.1}],[1,[0,104,262],[0,0,-190],42,{h:20.2,oy:-.215,d:[0,8,2,0,.04],wide:1.45,my:-.1}]]},{id:"spray",st:"field",w:1,a:0,b:rv,k:[[0,[-1.5,.66,4.5],[0,1.22,-.4],37,{h:6.55,fog:.022,go:1.7,oy:.05,d:[0,1.98,-.4,.25,.15],sp:1,grow:1.7,wide:1.5,my:.12}],[1,[1.3,.62,4.2],[0,1.22,-.4],37,{h:7,fog:.022,go:1.7,oy:.05,d:[0,1.98,-.4,-.2,.15],sp:1,grow:1.7,wide:1.5,my:.12}]]},{id:"land",st:"field",a:0,b:0,k:[[0,[1.5,12,15],[0,.2,0],38,{h:6.7,fog:.008,wide:1.5}],[.22,[0,98,34],nd,40,{h:7.3,fog:.0022,oy:-.035,ox:.2,wide:2.15,my:.18}],[.61,[0,98,34],nd,40,{h:8,fog:.0022,oy:-.035,ox:.2,wide:2.15,my:.18}],[.83,[-3.5,1.3,5.8],[0,.65,0],32,{h:8.5,fog:.019,go:.4,ox:.17,wide:1.6,grow:1.3}],[1,[-3.5,1.15,5.8],[0,.65,0],32,{h:8.7,fog:.019,go:.4,ox:.17,wide:1.6,grow:1.3}]]},{id:"pehel",st:"field",a:0,b:0,k:[[0,[-3.5,1.15,5.8],[0,.65,0],32,{h:8.7,fog:.019,go:.4,ox:.17,wide:1.6,grow:1.3}],[.45,[-3,1,5.8],[0,.65,0],32,{h:9.5,fog:.019,go:.4,ox:.18,wide:1.7,grow:1.3}],[1,[3.2,1,5.8],[0,.65,0],32,{h:11.4,fog:.017,go:.4,ox:.18,wide:1.7,grow:1.3}]]},{id:"sense",st:"field",a:0,b:0,k:[[0,[3.2,1,5.8],[0,.65,0],32,{h:11.4,fog:.017,go:.4,ox:.18,wide:1.7,grow:1.3}],[.19,[.4,.84,2.4],[0,.735,.9],26,{h:12,fog:.017,wide:1.2}],[.26,[0,.737,1.2],[0,.735,.9],26,{h:12,fog:.017,wide:1}],[.269,[0,.737,1.2],[0,.735,.9],26,{h:12,fog:.017,wide:1}],[.27,[0,.78,1.3],[0,.42,6],54,{h:12,fog:.02,wide:1.05}],[.28,[0,.78,1.3],[0,.42,6],54,{h:12,fog:.02,wide:1.05}],[.68,[0,.78,1.3],[0,.42,6],54,{h:12,fog:.02,go:.25,wide:1.05}],[.8,[.1,.5,1.75],[.61,.3,3.05],30,{h:12,fog:.02,ox:.13,wide:1.2,my:.1}],[.85,[.2,.46,1.95],[.61,.3,3.05],26,{h:12,fog:.02,ox:.13,wide:1.2,my:.1}],[.93,[5,3.8,1],[1.1,.2,1.6],33,{h:12.3,fog:.017,ox:.1,wide:1.6,my:.12,grow:1.25}],[1,[-2.6,3.8,-9.2],[1.1,.2,1.6],33,{h:12.6,fog:.016,go:.7,ox:.1,wide:1.6,my:.12,grow:1.25}]]},{id:"mind",st:"field",a:0,b:0,k:[[0,[-2.6,3.8,-9.2],[1.1,.2,1.6],33,{h:12.6,fog:.016,go:.7,ox:.1,wide:1.6,my:.12,grow:1.25}],[.65,[-3.6,3,-8.2],[1.1,.2,1.4],33,{h:13.4,fog:.016,go:.7,ox:.1,wide:1.6,my:.12,grow:1.25}],[1,[-6.8,1.55,3.6],[0,.62,-.8],34,{h:14.3,fog:.016,wide:1.8,oy:-.03}]]},{id:"arms",st:"field",a:0,b:0,k:[[0,[-6.8,1.55,3.6],[0,.62,-.8],34,{h:14.3,fog:.016,wide:1.8,oy:-.03}],[1,[-6.2,1.55,4.6],[0,.62,-.8],34,{h:18.3,fog:.016,wide:1.8,oy:-.03}]]},{id:"contact",st:"field",a:0,b:0,k:[[0,[0,.62,8.6],[0,1.2,0],33,{h:18.75,az:180,fog:.022,go:.5,oy:-.2,d:[1.5,1.35,1.9,-.3,.03],md:[.1,2.15,.6,-.2,.03],grow:1.6,wide:1.5,my:-.22}],[1,[0,.6,8.1],[0,1.2,0],33,{h:19.35,az:180,fog:.022,go:.5,oy:-.2,d:[1.45,1.42,1.9,-.25,.03],md:[.1,2.2,.6,-.2,.03],grow:1.6,wide:1.5,my:-.22}]]}],bc={h:12,az:0,se:.05,rz:0,fog:0,go:0,ox:0,oy:0,mx:0,my:0,wide:1.3,ex:0,sp:0,rx:0,ry:0,lit:1,grow:1};for(let n of md)n.k=n.k.map(([e,t,i,s,r])=>({p:e,pos:t,tgt:i,fov:s,d:null,...bc,...r}));var gd=[...document.querySelectorAll("main section")],Qi=gd.map(n=>n.id),Js=new Map(md.map(n=>[n.id,n])),er=1,Vr=0;function xd(){Vr++,Bt=Xr.clientWidth,et=innerHeight,dn=Bt<=820;for(let n of gd){let e=n.getBoundingClientRect();nn[n.id]={y:e.top+scrollY,h:e.height}}er=Math.max(1,Xr.scrollHeight-et)}function ov(){for(let[n,e]of Qi.entries()){let t=Js.get(e);if(!t)continue;let i=nn[e],s=Js.has(Qi[n-1]),r=Js.has(Qi[n+1]),o=i.y+i.h;if(qt<i.y-et*(s?.5:1)||qt>=o-et*(r?.5:0))continue;let a=Fe(qt,i.y,o-et),l=e==="reach"||e==="spray"?1-a:a,h=s&&t.st==="field"&&Js.get(Qi[n-1]).st==="field",c=r&&t.st==="field"&&Js.get(Qi[n+1]).st==="field",d=s&&!h?Tt(Fe(qt,i.y-et*.5,i.y)):1,u=r&&!c?Tt(Fe(qt,o-et,o-et*.5)):0,f=h?Fe(qt,i.y-et*.5,i.y):1;return{s:t,p:l,previous:h?Js.get(Qi[n-1]):null,bridge:f,in:d,out:u,open:t.w?d:1}}return null}var pa=xt("#clock"),id=-1;function av(n){if(n===id)return;id=n;let{label:e,datetime:t}=zu(n);pa.textContent=e,pa.dateTime=t,pa.parentElement.style.setProperty("--hour",n%720/2+"deg"),pa.parentElement.style.setProperty("--minute",n%60*6+"deg")}function sd(n,e){let t=n.k,i=0;for(;i<t.length-2&&e>=t[i+1].p;)i++;let s=t[i],r=t[i+1],o=nv(Fe(e,s.p,r.p)),a={},l=o,h=u=>{let f=dn&&u.md||u.d;return typeof f=="function"?f():f};Math.max(s.pos[1],r.pos[1])>20&&s.pos[1]!==r.pos[1]&&(l=(Math.exp(rt(Math.log(s.pos[1]),Math.log(r.pos[1]),o))-s.pos[1])/(r.pos[1]-s.pos[1])),a.pos=s.pos.map((u,f)=>rt(u,r.pos[f],l)),a.tgt=s.tgt.map((u,f)=>rt(u,r.tgt[f],o)),a.fov=rt(s.fov,r.fov,o);for(let u in bc)a[u]=rt(s[u],r[u],u==="fog"?l:o);let c=h(s),d=h(r)||c;return a.d=c&&c.map((u,f)=>rt(u,d[f],l)),a}var Sc=xt("#gl"),uc=xt("#sky"),wi=xt("#view"),lv=xt("#bg"),_t,it,ct,Dt,Ei,Gn,oi,En,ai,ft,Jt,Ci,Gr,es,vd=[],ss,wn,Hr,xa=[],An,Wr=1,Tn,Ri,Ks,js,mc,Qs,Mt,Pi,ns,_d=[],ts={},ya,un={},rd="",yd=[0,1,2,3].map(()=>new I),va=!1;async function cv(){_t=new Mr({canvas:Sc,antialias:!0,alpha:!0,powerPreference:"high-performance"}),_t.setClearColor(0,0),_t.shadowMap.enabled=!1,_t.shadowMap.type=Kl,ed(),_t.toneMapping=Ql;let n=innerWidth<=820;it=new _i,it.fog=new Yo(0,.014),ct=new Ht(30,1,.04,3200),ts={dark:hc(_t,"dark"),light:hc(_t,"light")},Dt=new Ys(16777215,3),Dt.castShadow=!0,Dt.shadow.mapSize.setScalar(1024),Object.assign(Dt.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:1,far:60}),Dt.shadow.bias=-6e-4,Dt.shadow.normalBias=.012,it.add(Dt,Dt.target),Ei=new na(16777215,3811868,.6),it.add(Ei),Gn=new Ys(14674175,0),Gn.position.set(-6,3.4,-5),oi=new Ys(16773602,0),oi.position.set(6,3.8,-5),it.add(Gn,oi),ft=Gu(),En=Vu(ft),Jt=Hu(ft),ai=new Ze,ai.add(En.g),it.add(ai);for(let s in Jt)Jt[s].g.visible=!1,Jt[s].a=0,ai.add(Jt[s].g);Jt.bed.fruit.forEach(s=>{s.home=s.position.clone(),En.bed.add(s),s.visible=!1}),En.deck.visible=!1,Ci=Yu(n),it.add(Ci.g),ya=td(n),it.add(ya),Gr=Qu(),it.add(Gr.house,Gr.yard),Gr.update(0,0),Ci.g.children.forEach(s=>{s.customDepthMaterial&&(s.castShadow=!1)}),un.bot=ua(2.3,3.5,13,.62,(s,r)=>{s.globalAlpha=.55,s.fillRect(r*.28,r*.16,r*.44,r*.68),s.globalAlpha=1;for(let o of[.28,.625])for(let a of[.2,.615])s.fillRect(r*o,r*a,r*.095,r*.15)}),un.tool=ua(2.6,2.6,18,.5,(s,r)=>{s.globalAlpha=.6,s.fillRect(r*.26,r*.2,r*.48,r*.56)}),un.tool.position.set(0,.003,-2.5),un.drone=ua(4,4,46,.085,(s,r)=>{s.beginPath(),s.ellipse(r/2,r/2,r*.2,r*.2,0,0,7),s.fill()});for(let s in un)un[s].position.y=.003,it.add(un[s]);let e=document.createElement("canvas");e.width=e.height=128;{let s=e.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,.55)"),r.addColorStop(.35,"rgba(255,255,255,.14)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,128,128)}let t=new si(e),i=(s,r,o,a)=>{let l=new $o(new Sr({map:t,color:s,blending:Qn,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}));return l.scale.setScalar(r),l.position.copy(o),a.add(l),l};for(let s of En.beacons)vd.push(i(16751146,.9,new I(0,.05,0),s));mc=i(16770749,1.5,new I(0,.53,1.14),En.g),Tn=Wu(ft),Tn.g.rotation.order="YXZ",it.add(Tn.g);for(let s of Tn.leds)_d.push(i(s.front?16726562:4063082,.3,new I(0,.004,0),s.m));{let s=n?2400:7500,r=[],o=[];for(let l=0;l<s;l++)r.push(be(l,1),be(l,2),be(l,3)),o.push(l%4,be(l,4)<.4?1:0);let a=new tt;a.setAttribute("position",new Ee(r,3)),a.setAttribute("e",new Ee(o,2)),Ri=new yi(a,new ut({transparent:!0,depthWrite:!1,uniforms:{t:dt.uT,n:{value:yd},on:{value:0},v:{value:0},px:{value:1},c:{value:new Ce}},vertexShader:"attribute vec2 e;uniform float t,on,v,px;uniform vec3 n[4];varying float a;varying float m;void main(){vec3 o=e.x<.5?n[0]:e.x<1.5?n[1]:e.x<2.5?n[2]:n[3];m=e.y;float L=mix(.75,1.7,m),u=fract(t/L+position.x),ag=u*L;float an=position.y*6.2832,r=sqrt(position.z)*mix(.5,.62,m)*pow(u,.62)+.012;vec3 p=o+vec3(cos(an)*r,0.,sin(an)*r);float fall=max(.1,o.y-.45);p.y-=fall*(1.-pow(1.-u,mix(1.5,2.2,m)))*mix(1.,.9,m);p.y+=m*smoothstep(.55,1.,u)*.16*position.x;p.z-=v*ag*mix(.35,.75,m)*u;p.x+=sin(t*.9+position.x*30.)*.06*m*u;vec4 q=modelViewMatrix*vec4(p,1.);a=on*smoothstep(0.,.05,u)*pow(1.-u,mix(.7,1.1,m));gl_Position=projectionMatrix*q;gl_PointSize=px*mix(1.1+position.x*1.5,12.+u*86.,m)/-q.z;}",fragmentShader:"uniform vec3 c;varying float a,m;void main(){float d=length(gl_PointCoord-.5);float k=m>.5?smoothstep(.5,0.,d)*.12:smoothstep(.5,.1,d)*.6;gl_FragColor=vec4(c,a*k);}"})),Ri.frustumCulled=!1,it.add(Ri)}{let s={transparent:!0,depthWrite:!1,side:lt,blending:Qn,premultipliedAlpha:!0},r="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",o=new Qe(.03,1,1,64,1,!0);o.translate(0,-.5,0),Ks=new qe(o,new ut({...s,uniforms:{t:dt.uT,a:{value:0}},vertexShader:r,fragmentShader:"uniform float t,a;varying vec2 v;void main(){float b=exp(-abs(fract(v.y+t*.3)-.5)*16.);gl_FragColor=vec4(vec3(1.,.96,.86)*a*(.03+.16*v.y*v.y*v.y+b*.07+smoothstep(.025,.0,v.y)*.34),0.);}"})),it.add(Ks),js=new qe(new tt,new ut({...s,depthTest:!1,uniforms:{t:dt.uT,a:{value:0}},vertexShader:r,fragmentShader:"uniform float t,a;varying vec2 v;void main(){float h=exp(-abs(fract(t*.42)-v.x)*9.);gl_FragColor=vec4(vec3(1.,.97,.9)*a*(.22+h),0.);}"}));let a=innerWidth<=820?[.62,2.2,1.7]:[.72,1.95,1.9];js.geometry=new Xs(new Gs(new I(a[0],a[1]-.5,a[2]),new I(.1,1.8,1.35),new I(0,.82,.95)),60,.0055,8),js.renderOrder=6,it.add(js)}es=new sa(16771524,0,22,.42,.75,1.3),es.position.set(0,.62,1.15),es.target.position.set(0,-.1,9),it.add(es,es.target);{let s=n?120:260,r=[],o=[];for(let l=0;l<s;l++)r.push((be(l,1)-.5)*13,be(l,2)**1.6*3,(be(l,3)-.5)*15),o.push(be(l,4),be(l,5));let a=new tt;a.setAttribute("position",new Ee(r,3)),a.setAttribute("s",new Ee(o,2)),ss=new yi(a,new ut({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:Qn,uniforms:{t:dt.uT,c:{value:new Ce},a:{value:1},px:{value:1}},vertexShader:"attribute vec2 s;uniform float t,px;varying float v;void main(){vec3 p=position;p.x+=sin(t*.21+s.x*40.)*.5;p.y+=sin(t*.17+s.y*30.)*.18;p.z=mod(p.z-t*(.12+s.x*.22)+7.5,15.)-7.5;vec4 m=modelViewMatrix*vec4(p,1.);v=(.25+.75*s.y)*smoothstep(.3,1.6,-m.z)*smoothstep(13.,5.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=px*(3.+s.x*7.)/-m.z;}",fragmentShader:"uniform vec3 c;uniform float a;varying float v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*v*a*smoothstep(.5,.05,d),0.);}"})),ss.frustumCulled=!1,it.add(ss)}for(let s of[Sn/2,Sn/2*.5618]){let r=new Ze,o=new tn({color:16777215,transparent:!0,fog:!1,opacity:0,toneMapped:!1,depthTest:!1});for(let[a,l,h,c]of[[0,s,2*s,.22],[0,-s,2*s,.22],[s,0,.22,2*s],[-s,0,.22,2*s]]){let d=new qe(new Wt(h,c),o);d.rotation.x=-Math.PI/2,d.position.set(a,.7,l),d.renderOrder=5,r.add(d)}r.m=o,it.add(r),xa.push(r)}{let s=[];for(let c=1.3;c<17;c+=.25)s.push([0,c]);for(let c=0;c<=1.001;c+=.05)s.push([Si-Math.cos(c*Math.PI)*Si,17+Math.sin(c*Math.PI)*1.5]);for(let c=17;c>-12;c-=.25)s.push([2*Si,c]);let r=[],o=[],a=[],l=0;s.forEach(([c,d],u)=>{let f=s[Math.min(u+1,s.length-1)],g=s[Math.max(u-1,0)],x=f[0]-g[0],m=f[1]-g[1],p=Math.hypot(x,m)||1;u&&(l+=Math.hypot(c-g[0],d-g[1]));for(let _ of[-1,1])r.push(c+m/p*_*.2,.2,d-x/p*_*.2),o.push(_,l);if(u){let _=u*2;a.push(_-2,_-1,_,_-1,_+1,_)}});let h=new tt;h.setAttribute("position",new Ee(r,3)),h.setAttribute("uv",new Ee(o,2)),h.setIndex(a),Hr=new qe(h,new ut({transparent:!0,depthWrite:!1,side:lt,uniforms:{t:dt.uT,p:{value:0},d:{value:l}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,p,d;varying vec2 v;void main(){float e=smoothstep(p*d,p*d-.6,v.y),s=smoothstep(1.,.55,abs(v.x)),h=exp(-abs(v.y-mod(t*5.,d+8.))*.7);float a=e*s*(.34+h*.6)+e*s*smoothstep(p*d-1.6,p*d,v.y)*.5;gl_FragColor=vec4(vec3(1.),a);}"})),Hr.frustumCulled=!1,it.add(Hr)}{wn=new Ze,wn.k=0;let s=new hn(.062,18,14);for(let r=0;r<150;r++){let o=be(r,31)*6.28,a=Math.sqrt(be(r,32)),l=new qe(s,r%5?ft.produce:ft.crate);l.position.set(Math.cos(o)*a*.62,0,-1.62+Math.sin(o)*a*.5),l.y=.04+(1-a)*.4*be(r,33)**.4,l.s=.85+be(r,34)*.5,l.castShadow=l.receiveShadow=!0,wn.add(l)}it.add(wn)}{An=new Ze,An.position.set(.61,.04,3.05);for(let s=0;s<11;s++){let r=s===4,o=[],a=[],l=[],h=r?3.9:s*2.399+.4,c=r?.52:.4+be(s,4)*.2,d=r?.72:.25+be(s,8)*.6;for(let g=0;g<=14;g++){let x=g/14,m=d*c*(x*.35+x*x*.95),p=c*(x*1.18-x*x*(.28+d*.5)),_=.017*Math.sin(Math.PI*Math.min(.97,.16+x*.84)),v=Math.cos(h+1.57),M=Math.sin(h+1.57);for(let A of[-1,0,1]){o.push(Math.cos(h)*m+v*_*A,p-(A?0:_*.4),Math.sin(h)*m+M*_*A);let w=r?.35+.65*be(g,A+5):0,T=rt(.35,1,x*x);a.push(rt(.35*T,1,w),rt(.75*T,.6,w),rt(.36*T,.1,w))}if(g<14){let A=g*3;l.push(A,A+1,A+3,A+1,A+4,A+3,A+1,A+2,A+4,A+2,A+5,A+4)}}let u=new tt;u.setAttribute("position",new Ee(o,3)),u.setAttribute("color",new Ee(a,3)),u.setIndex(l);let f=new qe(u,new tn({vertexColors:!0,side:lt,fog:!1,toneMapped:!1}));An.add(f)}An.glow=i(16753978,.5,new I(-.16,.38,-.15),An),it.add(An)}Qs=Ju(),it.add(Qs),Mt=Ku(_t,n),Mt.lite=!0,Pi=ju(),Pi.visible=!1,it.add(Pi);{let s=document.createElement("canvas");s.width=256,s.height=64;let r=s.getContext("2d");for(let a=0;a<60;a++){let l=40+be(a,1)*176,h=26+be(a,2)*14,c=10+be(a,3)*24,d=r.createRadialGradient(l,h,0,l,h,c);d.addColorStop(0,"rgba(255,255,255,.11)"),d.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=d,r.fillRect(0,0,256,64)}let o=new si(s);ns=new Ze;for(let a=0;a<18;a++){let l=new qe(new Wt(1,1),new tn({map:o,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,opacity:.5})),h=-13-a*4.6,c=26+be(a,5)*34;l.scale.set(c,1.6+be(a,6)*2.2,1),l.position.set((be(a,7)-.5)*80,.9+be(a,8)*.9,h),l.x0=l.position.x,l.renderOrder=2,ns.add(l)}it.add(ns)}n&&(Wr=.88),wc(),it.environment=ts.light,await _t.compileAsync(it,ct),va=!0}function wc(){let n=Math.min(devicePixelRatio||1,1.5,Math.sqrt(12e5/(Bt*et)))*Wr;_t.setPixelRatio(n),_t.setSize(Bt,et,!1),ct.aspect=Bt/et;let e=_t.getDrawingBufferSize(new ae);Mt.lite||Mt.size(e.x,e.y),Pi.u.px.value=n,ss.material.uniforms.px.value=n*et/700*3,Ri.material.uniforms.px.value=n*et/700*4.4}var dc=["weeder","bed","arms","load","clean"],gc=tr("#toolset button"),hv=tr("#toolnote p"),od=xt("#knob"),ad=-1,Ki=0,Ti=0,ji=[0,0,1],ld=!1;function uv(n){let e=gc[n],t=xt("#toolset");gc.forEach((i,s)=>i.setAttribute("aria-pressed",s===n)),hv.forEach((i,s)=>i.classList.toggle("on",s===n)),od.style.width=e.offsetWidth+"px",od.style.transform=`translateX(${e.offsetLeft}px)`,t.scrollWidth>t.clientWidth&&t.scrollTo({left:e.offsetLeft-(t.clientWidth-e.offsetWidth)/2,behavior:$t?"auto":"smooth"})}var cd=n=>Math.min(4,Math.floor(Fe(n,.02,.98)*5));gc.forEach((n,e)=>n.addEventListener("click",()=>{let t=nn.arms;Tc(t.y+(.02+(e+.5)/5*.96)*(t.h-et))}));var Ct=new I,Br=(n,e,t,i,s)=>{if(!s){n.style.opacity!=="0"&&(n.style.opacity="0");return}Ct.set(e,t,i).project(ct),n.style.opacity=Ct.z>1?0:s,n.style.transform=`translate(${((Ct.x*.5+.5)*Bt).toFixed(1)}px,${((-Ct.y*.5+.5)*et).toFixed(1)}px)`},dv=tr("[data-s]").map(n=>({e:n,s:n.dataset.s,w:n.dataset.w.split(" ").map(Number),o:-1})),xc=[];tr(".fill").forEach(n=>{let e=n.innerHTML.split(/(<[^>]+>[^<]*<\/[^>]+>|\s+)/).filter(t=>t&&t.trim());n.innerHTML=e.map(t=>`<span>${t}</span>`).join(" "),xc.push(...n.children)});var Zt={};for(let n of["bar","count","fw","scrim","black","nameB","te1","te2","tleaf","t61","t23","ha","yr"])Zt[n]=xt("#"+n);var hd=0,vc=0,_c=0,zr=0,kr=0,ma=0,ga=0;addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(vc=n.clientX/Bt-.5,_c=n.clientY/et-.5)},{passive:!0});var ud=-1,fc=-1,dd,fd;function Md(n){requestAnimationFrame(Md);let e=Math.min(.4,(n-hd)/1e3||.016),t=Math.min(.05,e);hd=n;let i=scrollY;if(qt=$t||Yr||is!==null||fc!==Vr?i:Ou(qt,i,e,et),is!==null&&Math.abs(i-is)<=1&&(is=null),($t||!_t)&&qt===ud&&Vr===fc&&_t===dd&&va===fd)return;ud=qt,fc=Vr,dd=_t,fd=va;let r=Bu(qt,nn.top.y,er);av(r);let o=1-Math.exp(-e*5),a=1-Math.exp(-e*2.8),l=ov();{let F=qt+24,j=!1;for(let P of Qi){let q=nn[P];F>=q.y&&F<q.y+q.h&&(j=["people","farmer"].includes(P))}l&&F<nn[l.s.id].y+nn[l.s.id].h&&F>=nn[l.s.id].y-et/2&&(j=l.s.st==="light"||l.s.st==="field"&&(l.open<.7&&l.s.a>0||l.out>.3&&l.s.b>0)),Zt.bar.classList.toggle("lt",j),Zt.bar.classList.toggle("clear",l?.s.id==="top")}{let F=nn.story,j=1-Fe(qt,F.y,F.y+F.h-et),P=xc.length;qt>F.y-et&&qt<F.y+F.h&&xc.forEach((q,V)=>{q.style.opacity=$t?1:rt(.38,1,Fe(j*(P+6),V,V+6)).toFixed(3)})}for(let F of dv){let j=0,P=0;if(l&&l.s.id===F.s){let q=Fe(l.p,F.w[0],F.w[1]),V=Fe(l.p,F.w[2],F.w[3]);j=(F.w[1]<=0?1:Tt(q))*(F.w[2]>=1?1:1-Tt(V))*l.in*(1-l.out)*(l.s.w?Fe(l.open,.55,1):1),P=((F.w[1]<=0?0:1-iv(q))*26-(F.w[2]>=1?0:V)*26)*($t?0:1)}j!==F.o&&(F.o=j,F.e.style.opacity=j.toFixed(3),F.e.style.visibility=j<.01?"hidden":"visible"),j>.01&&(F.e.style.transform=P?`translate3d(0,${P.toFixed(1)}px,0)`:"")}if(!l){wi.style.visibility="hidden",xt("#iris").style.display="none";return}wi.style.visibility="visible";let{s:h,p:c}=l,d=h.id,u=sd(h,c),f=h.st==="field",g=h.st==="night",x=h.st==="dark",m=h.st==="light",p=l.in*(1-l.out);if(l.previous&&l.bridge<1){let F=sd(l.previous,1),j=Tt(l.bridge);for(let P of["pos","tgt"])u[P]=F[P].map((q,V)=>rt(q,u[P][V],j));for(let P of["fov",...Object.keys(bc)])u[P]=rt(F[P],u[P],j)}if(lv.style.background=da(Yt(_a(h.a),_a(h.b),f?Fe(c,.4,.6):0)),h.w){let F=1-l.open,j=l.out,P=Math.max(F,j*.55),q=P*(dn?5:9),V=P*13;wi.style.clipPath=P>.001?`inset(${V}vh ${q}vw ${V}vh ${q}vw round ${Math.min(36,P*220).toFixed(1)}px)`:"none"}else wi.style.clipPath="none";if(wi.style.opacity=p.toFixed(3),d==="land"){let F=Tt(Fe(c,.26,.48));dt.uKeep.value=c>.68?1:rt(1,.5618,F),Zt.yr.textContent=Math.round(rt(1961,2023,F)),Zt.ha.textContent=(.339*rt(1,.5618,F)**2).toFixed(2)}else dt.uKeep.value=1;if(wi.dataset.scene!==d){wi.dataset.scene=d;let F={reach:"card-call.webp",spray:"card-call.webp",duo:"hero.webp",contact:"hero.webp"}[d]||"farmer.jpg";wi.style.setProperty("--poster","url(assets/"+F+")")}let _=1;if(g){let F=Fe(c,.1,.8);_=Math.round(Math.exp(Math.log(125e3)*(Tt(F)*.55+F*.45)));let j=_.toLocaleString("en-IN");Zt.count.textContent!==j&&(Zt.count.textContent=j,Zt.fw.textContent=_===1?"farmer reached.":"farmers reached.")}if(d==="arms"){let F=cd(c);F!==ad&&(ad=F,uv(F))}if(!_t||!va){xt("#iris").style.display="none";return}d==="spray"&&(u.h=r/60),rd!==h.st&&(rd=h.st,Ci.g.visible=f,Ci.trees.visible=f,Qs.visible=f||g,Pi.visible=g,uc.style.background="none",Sc.style.opacity=1,ya.visible=x,it.environment=f?ts.light:g?ts.dark:ts[h.st],ft.envK=-1),dt.uT.value+=$t?0:t;let v=$t?0:u.go;dt.uTravel.value=(dt.uTravel.value+v*t)%(Sn*8),dt.uGrow.value=u.grow;let M=v*t/.3;for(let F of En.wheels)F.rotation.x+=M;for(let F in Jt)for(let j of Jt[F].spin)j.rotation.x+=M;let A=1,w=v>0?Math.sin(n*.011)*.004+Math.sin(n*.0173)*.003:0;ai.visible=!(d==="reach"||d==="spray"),ai.position.set(u.rx,w,(dn?0:u.rz)-(1-A)*11),ai.rotation.set(0,u.ry,v>0?Math.sin(n*.0052)*.0035:0);let T=d==="arms",L=d==="mind"||d==="duo"||d==="sense"&&c>=.85?"weeder":null;if(T){let F=cd(c);L=dc[F]}if(T!==ld){ld=T;for(let F of dc)Jt[F].a=F===L?1:0;Ti=L==="arms"||L==="load"?1:0,Ki=0}let y=T?Tt(Fe(c,.37,.46))*(1-Tt(Fe(c,.58,.66))):0,b=T?Tt(Fe(c,.58,.69))*(1-Tt(Fe(c,.96,1))):0;Gr.update(y,b),dt.uFloor.value=b;for(let F of dc){let j=Jt[F],P=L===F;if(j.a+=((P?1:0)-j.a)*(P?a:o*1.8),j.a<.012&&!P&&(j.a=0),P&&!T&&(j.a=1),F!=="bed"){j.g.visible=j.a>0;let q=1-Tt(Ai(j.a)),V=F==="arms"||F==="load";j.g.position.set(0,V?q*.2:0,V?0:-q*6),j.g.scale.setScalar(V?.001+.999*Tt(Ai(j.a)):1)}}Ti+=((T&&(L==="arms"||L==="load")?1:0)-Ti)*o,En.bed.visible=Ti<.97,En.bed.position.y=.7+Tt(Ai(Ti))*1.7,En.bed.scale.setScalar(1-.999*Tt(Fe(Ti,.4,1))),En.deck.visible=Ti>.03,Ki+=((L==="bed"&&Jt.bed.a>.75?1:0)-Ki)*a*.6,En.bed.rotation.x=-Ki*.56*(1-Ti);{let F=Jt.bed;for(let j=0;j<F.fruit.length;j++){let P=F.fruit[j],q=P.home,V=Tt(Fe(Ki,.2+be(j,9)*.35,.6+be(j,9)*.4));P.visible=L==="bed"&&F.a>.05&&V<.98,P.position.set(q.x,rt(q.y,.04,Math.min(1,V*1.6)),rt(q.z,-.22,V))}wn.visible=T&&(L==="bed"&&Ki>.3||wn.k>.02),wn.k+=((L==="bed"?Fe(Ki,.4,.95):0)-wn.k)*o,wn.visible&&wn.children.forEach((j,P)=>{let q=Tt(Ai(wn.k*1.5-P/150*.5));j.scale.setScalar(Math.max(.001,q*j.s)),j.position.y=j.y+(1-q)*.35})}Jt.clean.brush&&(Jt.clean.brush.rotation.x-=t*7);for(let F of Jt.arms.arms){let j=dt.uT.value*.75+(F.side>0?0:2.1),P=Math.sin(j),q=Math.sin(j*.63+1);F.j0.rotation.y=(F.side>0?1.1:-1.1)+q*.5,F.j1.rotation.x=.34+P*.2,F.j2.rotation.x=1.15-P*.26,F.j3.rotation.x=.3+P*.25}if(Tn.g.visible=!!u.d,u.d){let F=Tn.g,j=dt.uT.value,P=u.pos[1]>20?.4:1,q=1-A;if(F.position.set(u.d[0]+Math.sin(j*.7)*.02*P,u.d[1]+Math.sin(j*1.1)*.025*P+q*2.4,u.d[2]-q*1.5),F.rotation.set(u.d[4]+Math.sin(j*.9)*.012+q*.12,u.d[3]+q*.25,Math.sin(j*.8+1)*.018),!$t&&f&&u.pos[1]<20&&!u.ex){let V=d==="top"||d==="contact"?1:.5;F.position.x+=zr*.6*V,F.position.y-=kr*.16*V,F.rotation.z-=(vc-zr)*.5*V,F.rotation.x+=(_c-kr)*.3*V}Tn.setEx(u.ex);for(let V of Tn.props)V.o.rotation.y+=$t?0:V.d*t*rt(31,.5,Fe(u.ex,0,.25));ft.blur.uniforms.a.value=rt(x?.2:.3,0,Fe(u.ex,0,.3)),ft.blur.uniforms.c.value.setHex(x?10133672:2106410),F.updateMatrixWorld(),yd.forEach((V,ce)=>V.copy(Tn.nozzles[ce]).applyMatrix4(F.matrixWorld))}Ri.visible=u.sp>.01,Ri.material.uniforms.on.value=u.sp,Ri.material.uniforms.v.value=v,dt.uWash.value.set(u.d?u.d[0]:0,u.d?u.d[2]:0,u.d&&f&&u.d[1]<4?(1-Fe(u.d[1],1.7,3.4))*1.5:0);{let F=d==="duo"?Fe(c,.1,.34):0;Ks.visible=js.visible=F>.01,F&&(Ks.position.copy(Tn.g.position).y-=.5,Ks.scale.set(.95,Tn.g.position.y-.55,.95),Ks.material.uniforms.a.value=F,js.material.uniforms.a.value=Fe(c,.34,.5))}un.bot.visible=(m||f)&&ai.visible,un.drone.visible=(m||f)&&!!u.d,un.tool.visible=T;{let F=L==="bed";un.tool.material.opacity=un.tool.a*(F?wn.k*.7:Math.max(Jt.weeder.a,Jt.clean.a)),un.tool.position.z=F?-1.66:-2.5,un.tool.scale.setScalar(F?.72:1)}un.drone.scale.setScalar(1+u.ex*.25);let O={weeder:[-.42,0,1.12],bed:[.2,.22,1.34],arms:[.72,.3,.82],load:[.72,.26,.82],clean:[-.14,-.03,1.08]}[L],X=T&&O?dn&&(L==="weeder"||L==="clean")?[O[0],O[1],O[2]*1.3]:O:[0,0,1];ji=T?ji.map((F,j)=>F+(X[j]-F)*a):[0,0,1];let R=1-Math.exp(-t/.16);zr+=(vc-zr)*R,kr+=(_c-kr)*R;let U=Math.hypot(...u.pos.map((F,j)=>F-u.tgt[j])),k=u.tgt[2]+ji[0],Z=u.tgt[1]+ji[1];ct.position.set(u.tgt[0]+(u.pos[0]-u.tgt[0])*ji[2],Z+(u.pos[1]-u.tgt[1])*ji[2],k+(u.pos[2]-u.tgt[2])*ji[2]),!$t&&U<40&&(ct.position.x+=zr*U*.04,ct.position.y-=kr*U*.02),ct.lookAt(u.tgt[0],Z,k);let $=Bt/et;ct.fov=dn?2*Math.atan(Math.tan(u.fov*Math.PI/360)*u.wide)*180/Math.PI:u.fov*($<1.6?rt(1.4,1,Fe($,1,1.6)):1);let K=dn?u.mx:u.ox,se=dn?u.my:u.oy;ct.setViewOffset(Bt,et,-K*Bt,se*et,Bt,et),ct.updateMatrixWorld();let ee=Fe(c,.28,.85),te=d==="sense"?Tt(Fe(c,.28,.39))*(1-Tt(Fe(c,.85,1))):0,G=sv(u.h),ie=(F,j=1)=>{let P=F+j*10;if(ft.envK!==P){ft.envK=P;for(let q in ft)ft[q].isMaterial&&(ft[q].envMapIntensity=F*(q==="steel"||q==="bar"||q==="rim"?1.15:1));Ci.g.traverse(q=>{q.material&&"envMapIntensity"in q.material&&(q.material.envMapIntensity=F*.25)})}};if(f){let F=Yt(G[3],G[2],.18);it.fog.color.setRGB(...F.map(Re=>Re/255),St),it.fog.density=u.fog,Dt.color.setRGB(...G[5].map(Re=>Re/255),St),Dt.intensity=G[6]*1.08;let j=G[7]*Math.PI/180,P=(u.az||G[8])*Math.PI/180,q=d==="mind"?-1.1:-.2;Dt.target.position.set(0,0,q);let V=P+(u.az?.62:0);Dt.position.set(Math.sin(V)*Math.cos(j)*26,Math.sin(j)*26,q+Math.cos(V)*Math.cos(j)*26),Ei.intensity=G[9]*1.6,Ei.color.setRGB(...Yt(G[1],G[2],.7).map(Re=>Re/255),St),_t.toneMappingExposure=G[10]*(u.pos[1]>20?1.5:1.06),ie(u.h<8||u.h>17?1.15:G[9]*.6);let ce=u.h<8||u.h>17,Q=ce&&!te?ts.dark:ts.light;it.environment!==Q&&(it.environment=Q,ft.envK=-1);let Ae=Math.max(1-Fe(u.h,4.4,6),Fe(u.h,18.8,19.8));Gn.color.setHex(Ae>.5?10336511:16757865),oi.color.copy(Gn.color),Gn.intensity=oi.intensity=ce&&!te?rt(1.1,.9,Ae):0;let me=ce&&!te;ft.red.clearcoat=me?.1:1,ft.red.roughness=me?.62:.34,ft.red.emissive.setHex(10097160),ft.red.emissiveIntensity=me?.62:0,me&&(ft.red.envMapIntensity=.4),dt.uBack.value=ce&&!te?(1-Ae)*.5:0;{let Re=Yt(F,[10,14,12],te),ze=Yt(Yt(G[1],[26,34,58],.5),[3,9,7],te);Ci.hills.forEach((De,Se)=>{De.visible=u.pos[1]<20,De.material.uniforms.f.value.setRGB(...Yt(Re,te?[2,6,5]:Re,1).map(_e=>_e/255)),De.material.uniforms.c.value.setRGB(...Yt(te?[2,6,5]:Re,ze,te?.5:[.27,.38,.5,.62][Se]).map(_e=>_e/255))})}Ct.set(0,0,-1).applyQuaternion(ct.quaternion),Ct.y=0,Ct.normalize().multiplyScalar(5e3).add(ct.position),Ct.y=ct.position.y,Ct.project(ct);let E=ct.position.y>20?-et:Ai((-Ct.y*.5+.5)*et,-et,et*1.4),S=[2,6,5],z=Yt(G[1],[1,3,3],te),le=Yt(G[2],S,te),re=Yt(F,S,te),ne=G[4]*(1-te),Te=u.h>12;Ct.set(Math.sin(P),u.se,Math.cos(P)).multiplyScalar(800).add(ct.position).project(ct);let ue=Ct.z<1?(Ct.x*.5+.5)*Bt:-Bt*2,ye=Ct.z<1?(-Ct.y*.5+.5)*et:E,Ie=ne>.25&&Ct.z<1&&u.pos[1]<20?A:0,We=et*.062;{let Re=Qs.u,ze=(Se,_e)=>Se.value.setRGB(..._e.map(Ge=>Ge/255));ze(Re.top,z),ze(Re.mid,le),ze(Re.ho,re),ze(Re.w,Yt(G[3],[255,186,138],.6)),Re.hy.value=E/et,Re.sun.value.set(ue/Bt,ye/et,Ie),Re.asp.value=Bt/et,Re.t.value=dt.uT.value,Re.cl.value=te||u.pos[1]>20?0:1,Re.st.value=Math.max(1-Fe(u.h,4.4,5.8),Fe(u.h,18.9,19.8))*.8,Re.inv.value.copy(ct.projectionMatrixInverse),Re.cw.value.copy(ct.matrixWorld);let De=ue>-Bt*.4&&ue<Bt*1.4?1:0;Mt.sun.set(ue/Bt,ye/et,Ie*De*(dn?.4:d==="top"?.56:.55)),ze(Mt.u.rc,Yt(G[5],[255,146,66],.75)),Mt.u.bl.value=te?1.5:u.pos[1]>20?.12:rt(.28,.38,ne),Mt.th.value=te?.42:.8,Mt.u.dof.value=Mt.lite||u.pos[1]>20?0:1,Mt.near.value=te?.8:d==="top"?2.3:d==="mind"?2.4:1.9,Mt.u.vg.value=te?.6:1,Mt.u.gr.value=te?.3:1,ns.visible=!te&&u.pos[1]<20&&d!=="mind",ns.children.forEach((Se,_e)=>{Se.position.x=Se.x0+Math.sin(dt.uT.value*.05+_e)*4,Se.material.opacity=(ce?.62:.3)*A,Se.material.color.setRGB(...Yt(re,G[3],.5).map(Ge=>Math.min(1,Ge/255*1.04)))})}let oe=d==="top"||d==="pehel";Qs.visible=!oe,uc.style.background=oe?`linear-gradient(to bottom, ${da(G[1])}, ${da(G[2])} 44%, ${da(G[3])} 72%)`:"none",ss.material.uniforms.c.value.setRGB(...Yt(G[3],[255,240,210],.4).map(Re=>Re/255))}else if(g){ft.red.clearcoat=1,ft.red.emissiveIntensity=0,it.fog.density=0,Dt.color.setHex(16753756),Dt.target.position.set(0,2,0),Dt.position.set(.6,-18,7),Dt.intensity=2.4,Ei.intensity=.3,Ei.color.setHex(9414360),Gn.color.setHex(10336511),oi.color.setHex(16757865),Gn.intensity=4,oi.intensity=3,_t.toneMappingExposure=1.1,ie(1,5),ns.visible=!1;let F=Fe(c,.1,.8);Pi.showFarmers(_),Pi.u.t.value=dt.uT.value;let j=F**3,P=[rt(.066,.25,j),rt(.078,.15,j),rt(.135,.13,j)];Pi.gu.hz.value.setRGB(...P),Ct.set(0,0,-1).applyQuaternion(ct.quaternion),Ct.y=0,Ct.normalize().multiplyScalar(3e3).add(ct.position),Ct.y=ct.position.y-40,Ct.project(ct);let q=Qs.u;q.top.value.setRGB(.008,.012,.035),q.mid.value.setRGB(.028,.038,.085),q.ho.value.setRGB(...P),q.hy.value=-Ct.y*.5+.5,q.sun.value.set(0,0,0),q.asp.value=Bt/et,q.t.value=dt.uT.value,q.cl.value=0,q.st.value=1,q.inv.value.copy(ct.projectionMatrixInverse),q.cw.value.copy(ct.matrixWorld),Mt.sun.z=0,Mt.u.bl.value=1.5,Mt.th.value=.22,Mt.u.dof.value=0,Mt.u.vg.value=.9,Mt.u.gr.value=.35}else{ns.visible=!1,ft.red.clearcoat=1,ft.red.roughness=.34,ft.red.emissiveIntensity=0;let F=x?u.lit*A:1;it.fog.density=0,Dt.color.set(16777215),Dt.target.position.set(0,0,-.6),Dt.position.set(x?-6:-7,20,x?7:12),Dt.intensity=x?.5*F:1.15,Ei.intensity=x?.03+.1*F:.5,Ei.color.set(16777215),_t.toneMappingExposure=10+(x?1:.98),ie(x?.05+.95*F*F:.82,x?2:3);let j=0;Gn.color.setHex(14674175),oi.color.setHex(16773602),Gn.intensity=x?1.6+1.6*F+j:0,oi.intensity=x?(1.3+1.6*F)*rt(1,.3+.7*Fe(F,0,.4),d==="pehel"?1:0):0,ya.material.uniforms.k.value=.35+.65*F;let P=50+(dn?u.mx:u.ox)*100;uc.style.background=x?`radial-gradient(ellipse 64vw 46vh at ${P}% ${dn?58:66}%,rgba(58,62,72,${(.62*F).toFixed(3)}),transparent 72%)`:"radial-gradient(ellipse 62vw 60vh at 50% 56%,#fff 12%,#f5f5f7 78%)"}let pe=f&&!te?Math.max(d==="top"?.75:0,Fe(u.h,18.2,19.4)):0;ft.lamp.emissiveIntensity=x||g?5:f?1.2+pe*9:0,mc.material.opacity=pe,mc.scale.set(d==="top"?1.5:2.6,d==="top"?.7:1.3,1),es.intensity=pe*(d==="top"?3:9),es.position.z=1.15+ai.position.z;let we=F=>$t?.4:Math.max(0,Math.sin(n*.003+F*1.57))**8;vd.forEach((F,j)=>{F.material.opacity=m?0:we(j)*(x?.55:.35)}),ft.amber.emissiveIntensity=.3+we(.5)*(m?.3:.9),_d.forEach(F=>{F.material.opacity=(m?.12:x?.55:u.pos[1]>20?.2:.4)*(1-u.ex)}),ss.visible=f&&!te&&u.pos[1]<20,ss.material.uniforms.a.value=.3,Ri.material.uniforms.c.value.setRGB(...Yt([255,255,255],G[5],.25).map(F=>F/255)),dt.uSee.value=te,dt.uScan.value=te?Math.exp(Tt(Fe(ee,.02,.24))*6.9)-.8:0,dt.uRow.value=te?Ji(ee,.16,.24,.42,.54):0,dt.uWeed.value=te?Tt(Ji(ee,.3,.4,.56,.66)):0,An.visible=!!te&&dt.uScan.value>1&&c>.16,An.visible&&(An.glow.material.opacity=Fe(c,.56,.7)*(.35+.25*Math.sin(n*.004))*te),Br(Zt.tleaf,An.position.x-.25,An.position.y+.29,An.position.z-.235,te&&!dn?Ji(c,.68,.76,.85,.93):0);let ve=d==="land"?Ji(c,.18,.26,.56,.62):0;xa[0].m.opacity=ve*.45,xa[1].m.opacity=ve*Tt(Fe(c,.26,.48)),xa.forEach(F=>F.visible=F.m.opacity>.01),Br(Zt.t61,-Sn/2,.7,-Sn/2,ve),Br(Zt.t23,-Sn/2*.5618,.7,-Sn/2*.5618,ve*Fe(c,.4,.48)),Hr.visible=d==="mind",Hr.material.uniforms.p.value=Tt(Fe(c,.06,.6));{let F=Tn.g.position,j=d==="mind"?Ji(c,.1,.2,.7,.85):0;Br(Zt.te1,0,1.2,.8,dn?0:j),Br(Zt.te2,0,.9,-2.7,dn?0:j)}Zt.scrim.style.opacity=d==="contact"?0:g?Fe(c,.82,.94)*.42:f&&!te?(d==="land"?rt(0,1,Fe(c,.66,.8)):1)*Fe(l.open,.5,1):0,Zt.scrim.className=d==="land"&&c<.62?"side":"",d==="land"&&c<.62&&(Zt.scrim.style.opacity=Ji(c,.12,.24,.52,.6)),Zt.black.style.opacity=0;let Le=xt("#iris"),Be=d==="sense"?1-Ji(c,.19,.26,.28,.37):1;if(Le.style.display=Be<.999&&!$t?"block":"none",Le.style.setProperty("--aperture",rt(4,80,Be).toFixed(2)+"vmax"),(f||g)&&!Mt.lite?(Mt.u.t.value=$t?0:n*.001,Mt.render(it,ct)):(_t.setRenderTarget(null),_t.render(it,ct)),!$t&&!document.hidden&&(ma+=e,ga++,ma>=1&&ga>=8)){let F=ga/ma;ma=ga=0,F<45&&!Mt.lite?(Mt.lite=!0,Ci.g.children.forEach(j=>{j.customDepthMaterial&&(j.castShadow=!1)})):F<42&&Wr>.55&&(Wr=Math.max(.55,Wr*.85),wc())}}var yc=0,is=null,Mc=xt("#play-day"),qr=xt("#pause-day"),Yr=!1;function rs(){cancelAnimationFrame(yc),is!==null&&(is=null,scrollTo({top:scrollY,behavior:"instant"})),Yr&&(Yr=!1,qr.hidden=!0,Mc.setAttribute("aria-pressed","false"))}Mc.addEventListener("click",()=>{if($t)return;rs(),Yr=!0,Mc.setAttribute("aria-pressed","true"),qr.hidden=!1,qr.focus({preventScroll:!0});let n=scrollY,e=performance.now();function t(i){if(!Yr)return;let s=Math.min(.15,(i-e)/1e3);e=i,n=Math.min(er,n+s*(er-nn.top.y)/100),scrollTo(0,n),n<er?yc=requestAnimationFrame(t):rs()}yc=requestAnimationFrame(t)});qr.addEventListener("click",rs);document.addEventListener("visibilitychange",()=>{document.hidden&&rs()});function Tc(n,e=!1){rs();let t=Ai(n,0,er);if($t||e){scrollTo({top:t,behavior:"instant"}),qt=scrollY;return}is=t,scrollTo({top:t,behavior:"smooth"})}pc.addEventListener("change",()=>{$t=pc.matches,rs(),qt=scrollY,Vr++});for(let n of["wheel","touchstart","pointerdown","keydown"])addEventListener(n,e=>{qr.contains(e.target)||rs()},{passive:!0});function bd(n){let e=nn[n]||nn.top;return n==="reach"||n==="spray"?e.y+e.h-et:n==="land"||n==="pehel"?e.y+.32*(e.h-et):e.y}function Ec(){let n=location.hash.slice(1);Tc(bd(n),!0)}tr('a[href^="#"]').forEach(n=>n.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=n.hash.slice(1);if(!nn[t])return;e.preventDefault(),location.hash!==n.hash&&history.pushState(null,"",n.hash);let i=bd(t);Tc(i);let s=t==="contact"?xt("#who"):document.getElementById(t);!s.hasAttribute("tabindex")&&s.tagName==="SECTION"&&(s.tabIndex=-1),s.focus({preventScroll:!0})}));addEventListener("popstate",Ec);{let n=xt("#who"),e=xt("#need"),t=xt("#place"),i=xt("#send"),s=xt("#sent"),r=xt("#form").dataset.tel,o=xt("#form").dataset.telText,a={farmer:["I farm in","and I want to",[["book a drone spray","Book my spray"],["buy a drone","Buy a drone"],["get my drone repaired","Fix my drone"],["hear first about Pehelwan","Tell me first"]],"your village"],dealer:["My shop is in","and I want to",[["sell Mama drones","Become a dealer"],["repair Mama drones","Become a service centre"]],"your town"],factory:["My site is in","and I need help with",[["moving heavy loads","Put it on my floor"],["cleaning floors and yards","Put it on my floor"]],"your city"],investor:["I am based in","and I want to see",[["the deck","Send me the deck"],["the machines","Show me the machines"]],"your city"],engineer:["I live in","and I build",[["drones","Let me build it"],["robot arms","Let me build it"],["motors and batteries","Let me build it"],["autonomy software","Let me build it"]],"your city"]},l=u=>{let f=document.createElement("span");f.style.cssText="position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit",f.textContent=u.tagName==="SELECT"?u.options[u.selectedIndex].text:u.value||u.placeholder,u.parentNode.append(f),u.style.width=Math.ceil(f.offsetWidth+(u.tagName==="SELECT"?30:8))+"px",f.remove()},h=()=>{i.textContent=a[n.value][2][e.selectedIndex][1],s.textContent="",l(e)},c=()=>{let u=a[n.value];xt("#j1").textContent=u[0],xt("#j2").textContent=u[1],e.replaceChildren(...u[2].map(f=>new Option(f[0]))),t.placeholder=u[3],h(),[n,t].forEach(l)};n.addEventListener("change",c),e.addEventListener("change",h),t.addEventListener("input",()=>l(t)),c(),e.selectedIndex=3,h(),document.fonts&&document.fonts.ready.then(()=>[n,e,t].forEach(l)),addEventListener("resize",()=>[n,e,t].forEach(l));let d=()=>`Hello Mama Robotics. I am ${n.options[n.selectedIndex].text}. ${xt("#j1").textContent} ${t.value.trim()} ${xt("#j2").textContent} ${e.value}.`;xt("#form").addEventListener("submit",u=>{if(u.preventDefault(),!t.value.trim()){s.textContent="Add your place so we know where to come.",t.focus();return}let f=d(),g=matchMedia("(pointer: coarse)").matches,x=()=>s.textContent=g?`Press send in your messages app, or call ${o}.`:`Message copied. Send it to ${o}, or call the same number.`;(navigator.clipboard?navigator.clipboard.writeText(f):Promise.reject()).then(x,()=>s.textContent=`Send this to ${o}: ${f}`),g&&(location.href=`sms:${r}?&body=${encodeURIComponent(f)}`)}),tr("[data-need]").forEach(u=>u.addEventListener("click",()=>{n.value=u.dataset.who||"farmer",c(),e.selectedIndex=+u.dataset.need,h()}))}history.scrollRestoration="manual";xd();Ec();qt=scrollY;var pd=nn.top.y;function Ma(){let n=Math.abs(scrollY-pd)<=1;xd(),n&&scrollTo(0,nn.top.y),pd=nn.top.y}addEventListener("resize",()=>{Ma(),_t&&wc()});var Sd=!1;for(let n of["wheel","pointerdown","touchstart","keydown"])addEventListener(n,()=>{Sd=!0},{once:!0,passive:!0});addEventListener("load",()=>{Ma(),Sd||Ec()});document.fonts.ready.then(Ma);new ResizeObserver(Ma).observe(document.body);Xr.classList.add("nogl");requestAnimationFrame(Md);requestAnimationFrame(()=>setTimeout(async()=>{try{await cv(),_t&&Xr.classList.remove("nogl")}catch(n){_t=null,console.warn("Using the film stills:",n.message)}},0));Sc.addEventListener("webglcontextlost",()=>{_t=null,Xr.classList.add("nogl")});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
